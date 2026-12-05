import fs from 'node:fs';
import path from 'node:path';

import type { ExportedDeclarations, Node } from 'ts-morph';

import { getProject, UI_KIT_SRC } from './tsProject.js';

const ROOT_BARREL_PATH = path.join(UI_KIT_SRC, 'index.ts');
export const CHARTS_DIR = path.join(UI_KIT_SRC, 'components', 'Charts');
const ROOT_IMPORT_PATH = '@daisforge/ui';

let cachedRootExportedDecls:
  | ReadonlyMap<string, ExportedDeclarations[]>
  | undefined;

/**
 * packages/ui-kit/src/index.ts реэкспортирует почти всё единым плоским
 * барелем через `export * from './components/X'` — но не всё: например
 * `export { TableCanvas } from './components/TableCanvas'` — ИМЕНОВАННЫЙ
 * реэкспорт, из-за которого внутренние помощники TableCanvas (Canvas,
 * CellEditorCombobox, SplitIconButton...) и все его типы (ColumnConfig и
 * подобные) недоступны по плоскому пути, хотя физически существуют и
 * используются в реальном коде через сабпас. Спрашиваем сам баррель
 * (getExportedDeclarations следует по цепочкам `export *`), а не хардкодим
 * список исключений.
 */
function getRootExportedDecls(): ReadonlyMap<string, ExportedDeclarations[]> {
  if (!cachedRootExportedDecls) {
    const barrel = getProject().getSourceFileOrThrow(ROOT_BARREL_PATH);
    cachedRootExportedDecls = barrel.getExportedDeclarations();
  }
  return cachedRootExportedDecls;
}

/** Экспортирует ли корневой баррель имя — без сверки файла декларации. */
export function isRootExportName(name: string): boolean {
  return getRootExportedDecls().has(name);
}

let cachedRootExportNames: Map<Node, string[]> | undefined;

/** Публичные имена декларации, включая переименованные реэкспорты из SDDS. */
export function getRootExportNames(decl: Node): readonly string[] {
  if (!cachedRootExportNames) {
    const exportNames = new Map<Node, string[]>();
    getRootExportedDecls().forEach((decls, name) => {
      decls.forEach((node) => {
        const names = exportNames.get(node) ?? [];
        names.push(name);
        exportNames.set(node, names);
      });
    });
    cachedRootExportNames = exportNames;
  }
  return cachedRootExportNames.get(decl) ?? [];
}

/**
 * TableCanvas активно переиспользует общие имена (ColumnConfig, Item и
 * т.п.) — по всему ui-kit есть и другие сущности с теми же именами (у
 * легаси-`Table`, например, свой ColumnConfig). Поэтому недостаточно
 * проверить, что имя ЕСТЬ среди корневых экспортов — нужно убедиться, что
 * корень экспортирует ИМЕННО эту декларацию (сравниваем файл), иначе
 * `import { ColumnConfig } from '@daisforge/ui'` может резолвиться в
 * совершенно другой (несовместимый) тип с тем же именем.
 */
function isExportedFromRoot(name: string, sourceFilePath: string): boolean {
  const decls = getRootExportedDecls().get(name);
  return (
    decls?.some((d) => d.getSourceFile().getFilePath() === sourceFilePath) ??
    false
  );
}

interface ComponentFolder {
  group: string;
  folderName: string;
  sourceDir: string;
}

export function findBarrelPath(dir: string): string | undefined {
  return ['index.ts', 'index.tsx']
    .map((filename) => path.join(dir, filename))
    .find((file) => fs.existsSync(file));
}

/** У графиков подпуть вложен в Charts, а ключ типа использует имя компонента. */
export function deriveGroupAndFolder(
  absoluteFilePath: string,
): ComponentFolder | undefined {
  const parts = path.relative(UI_KIT_SRC, absoluteFilePath).split(path.sep);
  const [group, firstFolder] = parts;
  if (!group || !firstFolder || group.startsWith('..')) return undefined;

  let depth = 2;
  if (path.join(UI_KIT_SRC, group, firstFolder) === CHARTS_DIR) {
    for (let candidate = parts.length - 1; candidate > 2; candidate -= 1) {
      if (findBarrelPath(path.join(UI_KIT_SRC, ...parts.slice(0, candidate)))) {
        depth = candidate;
        break;
      }
    }
  }
  return {
    group,
    folderName: parts[depth - 1] ?? firstFolder,
    sourceDir: parts.slice(0, depth).join('/'),
  };
}

/**
 * @param exportedName Имя, под которым сущность (компонент или тип) реально
 *   экспортируется — то, что пойдёт в `import { exportedName } from ...`.
 * @param sourceFilePath Путь к файлу, где сущность объявлена — для сущностей,
 *   не реэкспортированных из корня, используется, чтобы вычислить сабпас.
 *   Для чистых реэкспортов атомов (`export { Badge } from '@salutejs/...'`)
 *   этот путь указывает в node_modules — но такие сущности всегда
 *   реэкспортированы из корня (их локальный баррель — часть цепочки
 *   `export *` до корня), поэтому сабпас-ветка для них не задействуется.
 */
export function resolveImportPath(
  exportedName: string,
  sourceFilePath: string,
): { importPath: string; importStatement: string } | undefined {
  const resolved = resolveTypeImport(exportedName, sourceFilePath);
  if (!resolved.importPath || !resolved.importStatement) return undefined;
  return {
    importPath: resolved.importPath,
    importStatement: resolved.importStatement,
  };
}

let cachedPublicFolders: ReadonlyMap<string, ComponentFolder> | undefined;

/**
 * Папки, из которых корневой баррель реально что-то экспортирует, — то есть
 * настоящие точки входа библиотеки. У пакета нет `exports`-мапы, поэтому
 * ФИЗИЧЕСКИ резолвится любой сабпас до собранного файла, включая сугубо
 * внутренние (`@daisforge/ui/components/TableGlide` — низкоуровневая обвязка
 * glide-data-grid, из корня не экспортируется вовсе). Отправлять туда агента
 * нельзя: строка соберётся, но это импорт из потрохов библиотеки. Поэтому
 * "публичность" папки определяется по корневому баррелю, а не по факту
 * существования файла.
 */
function getPublicFolders(): ReadonlyMap<string, ComponentFolder> {
  if (!cachedPublicFolders) {
    const folders = new Map<string, ComponentFolder>();
    getRootExportedDecls().forEach((decls) => {
      decls.forEach((decl) => {
        const folder = deriveGroupAndFolder(decl.getSourceFile().getFilePath());
        if (folder) folders.set(`${folder.group}/${folder.folderName}`, folder);
      });
    });
    cachedPublicFolders = folders;
  }
  return cachedPublicFolders;
}

/**
 * Тот же вопрос, что и `isExportedFromRoot`, но к баррелю ПАПКИ компонента
 * (`components/TableCanvas/index.ts`) — он и стоит за сабпасом
 * `@daisforge/ui/components/TableCanvas`. Сравниваем не только имя, но и файл
 * декларации: в TableCanvas полно тёзок (`ColumnConfig` у него свой,
 * отдельный от легаси-`Table`).
 */
function isExportedFromFolderBarrel(
  sourceDir: string,
  name: string,
  sourceFilePath: string,
): boolean {
  const dir = path.join(UI_KIT_SRC, sourceDir);
  const project = getProject();
  const barrel =
    project.getSourceFile(path.join(dir, 'index.ts')) ??
    project.getSourceFile(path.join(dir, 'index.tsx'));
  if (!barrel) return false;

  return (
    barrel
      .getExportedDeclarations()
      .get(name)
      ?.some((d) => d.getSourceFile().getFilePath() === sourceFilePath) ?? false
  );
}

/**
 * Один и тот же тип часто реэкспортируют несколько барелей: `CellContent`
 * объявлен в `TableGlide` (внутренняя папка) и реэкспортирован из
 * `TableCanvas` (публичная). Правильный ответ агенту — публичный сабпас, а не
 * тот, где тип физически объявлен. Ищем среди публичных папок, начиная с той,
 * где объявление лежит; порядок остальных фиксирован алфавитом, чтобы индекс
 * не «дрожал» между сборками.
 */
function findPublicExportSite(
  name: string,
  sourceFilePath: string,
): ComponentFolder | undefined {
  const publicFolders = getPublicFolders();
  const own = deriveGroupAndFolder(sourceFilePath);
  const ownKey = own ? `${own.group}/${own.folderName}` : undefined;

  const ordered = [
    ...(ownKey && publicFolders.has(ownKey) ? [ownKey] : []),
    ...[...publicFolders.keys()].filter((folder) => folder !== ownKey).sort(),
  ];

  const hit = ordered.find((key) => {
    const folder = publicFolders.get(key);
    return Boolean(
      folder &&
        isExportedFromFolderBarrel(folder.sourceDir, name, sourceFilePath),
    );
  });
  if (!hit) return undefined;

  return publicFolders.get(hit);
}

export interface ResolvedTypeImport {
  importPath?: string;
  importStatement?: string;
  /** true — тип объявлен в ui-kit, но наружу не экспортирован ниоткуда. */
  internal?: true;
  importNotice?: string;
}

/**
 * Подтверждённая публичная точка экспорта. Используется и для компонентов:
 * наличие декларации в node_modules не означает реэкспорт из корня ui-kit.
 * Среди типов также много сугубо внутренних —
 * особенно после транзитивного раскрытия, которое доходит до вспомогательных
 * `ColumnDefaultOmitted`/`ContentFormat` в недрах TableCanvas. Отдать на них
 * синтезированный `import { ContentFormat } from '@daisforge/ui/components/
 * TableCanvas'` — это выдать агенту строку, которая не соберётся; уж лучше
 * честно сказать, что тип внутренний, и показать само определение.
 */
export function resolveTypeImport(
  name: string,
  sourceFilePath: string,
): ResolvedTypeImport {
  if (isExportedFromRoot(name, sourceFilePath)) {
    return {
      importPath: ROOT_IMPORT_PATH,
      importStatement: `import { ${name} } from '${ROOT_IMPORT_PATH}';`,
    };
  }

  const site = findPublicExportSite(name, sourceFilePath);
  if (site) {
    const importPath = `${ROOT_IMPORT_PATH}/${site.sourceDir}`;
    return {
      importPath,
      importStatement: `import { ${name} } from '${importPath}';`,
    };
  }

  return {
    internal: true,
    importNotice:
      `Тип "${name}" не экспортируется из публичной точки входа — импортировать его нельзя. ` +
      'Определение приведено для понимания структуры: опишите нужную форму ' +
      'по месту либо возьмите её из типа, который экспортирован.',
  };
}

/** Совпадения имён недостаточно: FiltersActions.DotsIconButton — другой компонент. */
export function isRootCompoundAlias(
  parent: string,
  part: string,
  alias: string,
): boolean {
  const parentDecl = getRootExportedDecls().get(parent)?.[0];
  const aliasDecl = getRootExportedDecls().get(alias)?.[0];
  if (!parentDecl || !aliasDecl) return false;
  const partType = parentDecl
    .getType()
    .getProperty(part)
    ?.getTypeAtLocation(parentDecl);
  return partType?.compilerType === aliasDecl.getType().compilerType;
}
