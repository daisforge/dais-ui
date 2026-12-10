import fs from 'node:fs';
import path from 'node:path';

import type { Symbol as TsSymbol } from 'ts-morph';
import { Node, SymbolFlags } from 'ts-morph';

import type { ComponentGroup } from '../types.js';
import {
  CHARTS_DIR,
  findBarrelPath,
  isRootExportName,
  resolveImportPath,
} from './resolveImportPath.js';
import { getProject, UI_KIT_SRC } from './tsProject.js';

export interface ComponentEntry {
  name: string;
  dir: string;
  group: ComponentGroup;
  barrelPath: string;
  folderName: string;
}

const GROUPS: ComponentGroup[] = ['components', 'formComponents', 'layouts'];
const NAVIGATION_PROVIDER = 'PlatformNavigationProvider';

// Папки, физически лежащие рядом с компонентами, но не являющиеся ими —
// внутренние Storybook-хелперы и т.п. Небольшой явный список, а не эвристика,
// потому что их экспорты (PascalCase функции) неотличимы от реальных
// компонентов по одним только флагам символа.
const EXCLUDED_DIRS = new Set(['StoriesUtils']);

/**
 * Отдельные PascalCase value-экспорты внутри иначе легитимных барреля
 * компонентов, которые сами компонентами не являются — внутренние классы
 * canvas-рендеринга (TableGlide), API-классы (TableContract), React.Context/
 * внутренний класс-держатель рефов (Tabs, TableTabs) и объекты с именами
 * CSS-классов (GridDND, Layout). Они случайно удовлетворяют тем же флагам
 * символа (Variable/Function/Class), что и настоящие компоненты — по
 * аналогии с EXCLUDED_DIRS, явный список, а не эвристика: попытка отличить
 * их структурно через `T extends JSXElementConstructor<any>` дала 80+
 * ложных срабатываний на настоящих компонентах (FormTextField, Select,
 * PageLayout...) — тайпчекер слишком часто не резолвит такую форму для
 * generic/forwardRef-обёрток, так что как сигнал она непригодна.
 */
const EXCLUDED_NAMES = new Set([
  // TableGlide/lib/canvas — внутренние примитивы canvas-рендеринга
  'CanvasAbsoluteContainer',
  'CanvasHoverController',
  'CanvasLeaf',
  'CanvasRegistry',
  'CanvasRoot',
  'DrawBatcher',
  'CanvasChevron',
  'CellCanvasRoot',
  'FlexBox',
  'FlexElement',
  'RootFlexBox',
  // TableContract/api — API-классы, не компоненты
  'DataViewApi',
  'EditingApi',
  // React.Context и внутренний класс-держатель рефов, а не компоненты
  'TableTabsContext',
  'TabsContext',
  'TabItemRefs',
  // Объекты с именами CSS-классов
  'GridDNDClassNames',
  'LayoutDfClassNames',
  // Класс диапазона выделения из glide-data-grid, не компонент
  'CompactSelection',
]);

function isAllCaps(name: string): boolean {
  return /^[A-Z0-9_]+$/.test(name);
}

function childDirs(dir: string): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !EXCLUDED_DIRS.has(entry.name))
    .map((entry) => path.join(dir, entry.name));
}

// В Charts компоненты лежат во вложенных группах. Сам баррель отмечает
// границу компонента, поэтому в его внутренние папки не заходим.
function findChartFolders(dir: string): string[] {
  if (findBarrelPath(dir)) return [dir];
  return childDirs(dir).flatMap(findChartFolders);
}

/**
 * `export type { TextCellEntry as TextCellEntryType }` переименовывает
 * компонент, но экспортирует только тип: значения под этим именем нет.
 */
function isTypeOnlyReexport(symbol: TsSymbol): boolean {
  let current: TsSymbol | undefined = symbol;
  while (current?.isAlias()) {
    const typeOnly = current
      .getDeclarations()
      .some(
        (decl) =>
          Node.isExportSpecifier(decl) &&
          (decl.isTypeOnly() || decl.getExportDeclaration().isTypeOnly()),
      );
    if (typeOnly) return true;
    current = current.getImmediatelyAliasedSymbol();
  }
  return false;
}

/** PascalCase-значение (не тип, не хук, не ALL_CAPS-константа, не enum). */
function isComponentLikeSymbol(symbol: TsSymbol): boolean {
  const name = symbol.getName();
  if (!/^[A-Z]/.test(name) || isAllCaps(name)) return false;
  if (isTypeOnlyReexport(symbol)) return false;

  const real = symbol.isAlias()
    ? (symbol.getAliasedSymbol() ?? symbol)
    : symbol;
  const decl = real.getDeclarations()[0];
  // Классы движка Canvas не являются React class components.
  if (decl && Node.isClassDeclaration(decl)) {
    const instance = decl.getType();
    if (!instance.getProperty('render') || !instance.getProperty('setState'))
      return false;
  }
  if (!decl || !resolveImportPath(name, decl.getSourceFile().getFilePath()))
    return false;
  const flags = real.getFlags();
  const isValueLike = Boolean(
    flags & (SymbolFlags.Variable | SymbolFlags.Function | SymbolFlags.Class),
  );
  const isEnum = Boolean(flags & SymbolFlags.Enum);

  return isValueLike && !isEnum;
}

/**
 * Обходит packages/ui-kit/src/{components,formComponents,layouts}, включая
 * вложенные группы графиков, и добавляет PlatformNavigationProvider из utils.
 * Одна папка может
 * содержать НЕСКОЛЬКО компонентов (FormDatePickers → FormDatePicker +
 * FormDatePickerRange; Segment → SegmentGroup/SegmentItem/...; IconButton →
 * IconButton/IconButtonDots/IconButtonFilter) — поэтому не полагаемся на
 * совпадение "имя папки == имя компонента", а перечисляем реальные
 * PascalCase value-экспорты barrel-файла.
 */
export function discoverComponents(): ComponentEntry[] {
  const project = getProject();
  const entries: ComponentEntry[] = [];

  for (const group of GROUPS) {
    const groupDir = path.join(UI_KIT_SRC, group);
    if (!fs.existsSync(groupDir)) continue;
    const folders = childDirs(groupDir).flatMap((dir) =>
      dir === CHARTS_DIR ? findChartFolders(dir) : [dir],
    );
    if (group === 'components') {
      // Вложенные графики сохраняют алфавитный порядок обхода компонентов.
      folders.sort((a, b) =>
        path.basename(a).localeCompare(path.basename(b), 'en'),
      );
    }

    for (const compDir of folders) {
      const folderName = path.basename(compDir);
      const barrelPath = findBarrelPath(compDir);
      if (!barrelPath) continue;
      // Внутри Charts есть и внутренние строительные блоки карточек (базовые
      // графики): у них свои баррели, но из корня библиотеки они не
      // экспортируются, и предлагать их агенту нельзя.
      const insideCharts =
        compDir.startsWith(`${CHARTS_DIR}${path.sep}`) &&
        compDir !== CHARTS_DIR;

      const barrelSourceFile = project.getSourceFileOrThrow(barrelPath);
      const seen = new Set<string>();

      for (const symbol of barrelSourceFile.getExportSymbols()) {
        const name = symbol.getName();
        if (seen.has(name) || EXCLUDED_NAMES.has(name)) continue;
        if (!isComponentLikeSymbol(symbol)) continue;
        if (insideCharts && !isRootExportName(name)) continue;
        seen.add(name);
        entries.push({ name, dir: compDir, group, barrelPath, folderName });
      }
    }
  }

  // Утилиты обходить целиком нельзя: там хелперы и хуки, а не компоненты.
  // Провайдер навигации — исключение: он лежит рядом со своими хуками и
  // экспортируется из корня.
  const navigationDir = path.join(UI_KIT_SRC, 'utils', 'platformNavigation');
  const navigationBarrel = findBarrelPath(navigationDir);
  if (navigationBarrel && isRootExportName(NAVIGATION_PROVIDER)) {
    entries.push({
      name: NAVIGATION_PROVIDER,
      dir: navigationDir,
      group: 'utils',
      barrelPath: navigationBarrel,
      folderName: 'platformNavigation',
    });
  }

  return entries;
}
