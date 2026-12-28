#!/usr/bin/env node
/**
 * Переносит stories атомарных компонентов из репозитория Plasma
 * (packages/sdds-finai) в packages/storybook/sdds-finai, чтобы дерево
 * Storybook sdds-finai было в нашем Storybook — той версии пакета, которая
 * установлена у нас.
 *
 * В Plasma stories импортируют исходники компонентов относительными путями.
 * У нас исходников нет, есть npm-пакет, поэтому импорты переписываются:
 *
 *   ./Button, ../Counter/Counter  → @salutejs/sdds-finai (или …/beta);
 *   ./Button.config               → @sdds-finai-dist/components/Button/Button.config
 *                                   (алиас на dist пакета: конфиги в нём есть,
 *                                   но закрыты картой exports);
 *   имя вне публичных экспортов   → тот же алиас на файл компонента в dist;
 *   вспомогательные файлы         → копируются рядом, импорт не меняется
 *                                   (см. SUPPORT_FILES);
 *   .storybook/themes             → наш модуль (см. REPLACED_MODULES);
 *   Button, TextField и др.       → модуль ui-kit, если @daisforge/ui
 *                                   экспортирует этот компонент (см.
 *                                   readUiKitExports).
 *
 * Stories компонентов, которые ui-kit заменяет своими с другим API, не
 * переносятся (EXCLUDED_STORIES).
 *
 * В meta каждой story добавляются теги (STORY_TAGS), а параметры и декораторы
 * оборачиваются функциями из нашего модуля packages/storybook/src/utils/
 * sddsFinaiStories.ts — в нём описано, чем эти stories у нас отличаются от
 * оригинала.
 *
 * Папка назначения при каждом запуске приводится к новому набору файлов, всё
 * лишнее из неё удаляется: руками в ней ничего не правят, все отличия от
 * оригинала живут в этом скрипте. Если что-то
 * переписать не удалось, скрипт падает со списком «файл → импорт» и ничего не
 * записывает.
 *
 * Запуск:
 *   node scripts/sdds-stories/sync.mjs              — синхронизация
 *   node scripts/sdds-stories/sync.mjs --check      — stories в git совпадают
 *                                                     с перенесёнными заново
 *                                                     из Plasma (нужна сеть)
 *   node scripts/sdds-stories/sync.mjs --dry-run [--version <x>]
 *                                                   — прогон без записи, можно
 *                                                     на другом теге
 *
 *   PLASMA_DIR=<путь> — взять исходники из локального клона Plasma (нужен тег
 *                       версии), а не скачивать с GitHub.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import ts from 'typescript';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(HERE, '..', '..');

export const PLASMA_REPO_URL = 'https://github.com/salute-developers/plasma';
export const PACKAGE_NAME = '@salutejs/sdds-finai';
export const SB_UTILS_NAME = '@salutejs/plasma-sb-utils';
export const DIST_ALIAS = '@sdds-finai-dist';
export const OUT_DIR = path.join('packages', 'storybook', 'sdds-finai');
export const MANIFEST_NAME = 'manifest.json';

/** Каталог пакета в репозитории Plasma и каталог sb-utils рядом с ним. */
const PLASMA_PACKAGE_DIR = 'packages/sdds-finai';
const PLASMA_SB_UTILS_MANIFEST = 'utils/plasma-sb-utils/package.json';
/** Что забираем из репозитория Plasma (шаблоны sparse-checkout). */
const PLASMA_PATHS = [
  `/${PLASMA_PACKAGE_DIR}/src/`,
  `/${PLASMA_PACKAGE_DIR}/.storybook/`,
  `/${PLASMA_PACKAGE_DIR}/LICENSE.txt`,
  `/${PLASMA_PACKAGE_DIR}/package.json`,
  `/${PLASMA_SB_UTILS_MANIFEST}`,
];

/** Теги, которые получает каждая перенесённая story. */
export const STORY_TAGS = [
  // В Storybook sdds-finai Docs-страниц у компонентов нет
  '!autodocs',
  // Скриншотные тесты берут stories с тегом test — чужие компоненты в них не идут
  '!test',
];

/**
 * Наш модуль с поведением stories sdds-finai в нашем Storybook: параметры и
 * декораторы meta, темы для страниц токенов. Путь — от папки назначения.
 * Скрипт только подключает его; что именно он делает, описано в самом модуле.
 */
export const STORY_MODULE = '../src/utils/sddsFinaiStories';
const META_PARAMETERS = 'sddsParameters';
const META_DECORATORS = 'sddsDecorators';

/**
 * Модули Plasma, вместо которых подключается наш: импорт переписывается на
 * STORY_MODULE, имена остаются прежними — наш модуль обязан их экспортировать
 * (это сверяет findBrokenImports).
 */
export const REPLACED_MODULES = [
  // Таблица тем их Storybook привязана к их тулбару (тема и tenant отдельно)
  /^\.storybook\/themes$/,
];

/**
 * Вспомогательные файлы, которые stories импортируют относительным путём и
 * которых нет в npm-пакете: копируются как есть, их импорты переписываются по
 * тем же правилам. Пути — от каталога пакета в Plasma, без расширения.
 * Новый вид такого файла в будущей версии — повод добавить шаблон сюда.
 */
export const SUPPORT_FILES = [
  // Стили страниц токенов лежат рядом со stories
  /^src\/components\/.+\.styles$/,
  // Обёртки над sb-utils и переключатель черновых конфигов
  /^src\/helpers(\/[A-Za-z]+)?$/,
];

/**
 * Компоненты stories берут из ui-kit, а не из sdds-finai: так раздел Atoms
 * показывает то, что получит потребитель @daisforge/ui, а код story — импорт,
 * который он напишет. Имя переписывается на модуль ui-kit, если ui-kit
 * экспортирует:
 *   - тот же атом — реэкспорт, в том числе под другим именем (Popover из beta
 *     → PopoverBeta);
 *   - своё значение с именем атома основной точки входа — обёртку (замок у
 *     disabled и readOnly, крестик onClear, наш вид Notification).
 * Атомы, которых в ui-kit нет, и одноимённые типы остаются из sdds-finai.
 * Карту строит readUiKitExports по packages/ui-kit/src/index.ts — новая
 * обёртка или реэкспорт подхватываются без правки скрипта. Обёртка с другим
 * API, чем у атома, сломает его story: такой раздел исключается целиком
 * (EXCLUDED_STORIES).
 */
export const UI_KIT_DIR = path.join('packages', 'ui-kit');
const UI_KIT_ALIAS = '@ui-kit';

const BETA_ENTRY = `${PACKAGE_NAME}/beta`;
const PLASMA_NEW_HOPE = '@salutejs/plasma-new-hope/styled-components';

/**
 * Пакеты, из которых stories берут атомы не относительным путём. Их импорты
 * тоже переписываются на ui-kit; из plasma-new-hope — только на обёртки:
 * реэкспорты ui-kit — компоненты sdds-finai, а не plasma-new-hope.
 */
const ATOM_PACKAGES = new Set([PACKAGE_NAME, BETA_ENTRY, PLASMA_NEW_HOPE]);

/**
 * Stories, которые не переносятся. Пути — от каталога пакета в Plasma. Шаблон,
 * которому не соответствует ни одна story, — ошибка: исключение устарело.
 */
export const EXCLUDED_STORIES = [
  // Table из @daisforge/ui — наша таблица на react-data-grid, а не атом
  /^src\/components\/Table\//,
  // EmptyState из @daisforge/ui — свой компонент с другим API
  /^src\/components\/EmptyState\//,
];

// Обёртки, имя которых отличается от имени атома.
const WRAPPER_ATOM_KEYS = new Map([['TooltipBeta', `${BETA_ENTRY}:Tooltip`]]);

const CONFIG_RE = /^src\/components\/.+\.config(\.draft)?$/;
const COMPONENT_RE = /^src\/components\//;
const BETA_RE = /^src\/components\/_beta\//;
/** Логотип и favicon чужого Storybook нам не нужны. */
const SKIPPED_IMAGES = new Set(['favicon.png', 'logo.png']);
const IMAGES_DIR = '.storybook/public/images';

const GENERATED_NOTICE =
  'Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync';

export class SyncError extends Error {
  constructor(message) {
    super(message);
    this.name = 'SyncError';
  }
}

const toPosix = (p) => p.split(path.sep).join('/');

// ---------------------------------------------------------------------------
// Переписывание одного модуля
// ---------------------------------------------------------------------------

const scriptKindOf = (file) =>
  file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;

/** Путь импорта от каталога пакета: 'src/components/Button/Button'. */
const resolveTarget = (file, specifier) =>
  path.posix.normalize(
    path.posix.join(path.posix.dirname(file), specifier.replace(/\?.*$/, '')),
  );

const MODULE_SUFFIXES = ['.ts', '.tsx', '/index.ts', '/index.tsx'];

/**
 * Находит файл модуля в исходниках Plasma.
 * @returns {string | null} путь от каталога пакета с расширением
 */
const resolveModuleFile = (target, source) => {
  if (source.exists(target)) return target;
  for (const suffix of MODULE_SUFFIXES) {
    if (source.exists(target + suffix)) return target + suffix;
  }
  return null;
};

const isSupportFile = (target) => SUPPORT_FILES.some((re) => re.test(target));
const isReplacedModule = (target) =>
  REPLACED_MODULES.some((re) => re.test(target));

/** Путь импорта нашего модуля из перенесённого файла. */
const storyModuleSpecifier = (file) =>
  path.posix.relative(
    path.posix.join('/out', path.posix.dirname(file)),
    path.posix.join('/out', STORY_MODULE),
  );

const stripSrc = (p) => p.replace(/^src\//, '');
const stripExtension = (p) => p.replace(/\.tsx?$/, '');

const importedName = (el) => (el.propertyName ?? el.name).text;

/** Имя импорта: { imported, local, isTypeOnly }. */
const toItem = (el) => ({
  imported: importedName(el),
  local: el.name.text,
  isTypeOnly: el.isTypeOnly,
});

/** Текст одного импорта с теми же модификаторами `type` и псевдонимами. */
const printImport = (typeOnly, items, specifier) => {
  const names = items
    .map(({ imported, local, isTypeOnly }) => {
      const name = imported === local ? local : `${imported} as ${local}`;
      return `${isTypeOnly ? 'type ' : ''}${name}`;
    })
    .join(', ');
  return `import ${typeOnly ? 'type ' : ''}{ ${names} } from '${specifier}';`;
};

/**
 * Модуль и имя в ui-kit для атома `name` из точки входа `entry` или null.
 * @returns {{ module: string, name: string, own: boolean } | null}
 */
const uiKitImportOf = (pkg, entry, name) => {
  if (entry === PLASMA_NEW_HOPE) {
    const hit = pkg.uiKit.get(`${PACKAGE_NAME}:${name}`);
    return hit?.own ? hit : null;
  }
  return pkg.uiKit.get(`${entry}:${name}`) ?? null;
};

/**
 * Делит имена импорта атомов: что есть в ui-kit, а что остаётся в пакете.
 * @returns {{ atom: ts.ImportSpecifier[], lines: string[] }} lines — импорты
 *   из ui-kit, по одному на модуль, в порядке первого имени
 */
const splitUiKitImports = (typeOnly, elements, entry, pkg) => {
  const atom = [];
  const byModule = new Map();
  for (const el of elements) {
    const hit = uiKitImportOf(pkg, entry, importedName(el));
    if (!hit) {
      atom.push(el);
      continue;
    }
    const item = { ...toItem(el), imported: hit.name };
    byModule.set(hit.module, [...(byModule.get(hit.module) ?? []), item]);
  }
  const lines = [...byModule].map(([module, items]) =>
    printImport(typeOnly, items, module),
  );
  return { atom, lines };
};

/**
 * Куда переписать импорт компонента: имена расходятся по точкам входа пакета,
 * а те, которых в публичных экспортах нет, идут напрямую в dist.
 * @returns {{ text: string } | { error: string }}
 */
const rewriteComponentImport = (node, target, context) => {
  const { source, pkg } = context;
  const clause = node.importClause;
  const bindings = clause?.namedBindings;
  if (!clause || clause.name || !bindings || !ts.isNamedImports(bindings)) {
    return {
      error:
        'ожидался импорт вида { A, B } — default, namespace и импорт без имён не поддержаны',
    };
  }
  const moduleFile = resolveModuleFile(target, source);
  if (!moduleFile) return { error: 'модуль не найден в исходниках Plasma' };

  const isBeta = BETA_RE.test(target);
  const entry = isBeta ? BETA_ENTRY : PACKAGE_NAME;
  const exported = isBeta ? pkg.betaExports : pkg.publicExports;

  const fromEntry = [];
  const fromDist = [];
  const { atom, lines: uiKitLines } = splitUiKitImports(
    clause.isTypeOnly,
    bindings.elements,
    entry,
    pkg,
  );
  for (const el of atom) {
    (exported.has(importedName(el)) ? fromEntry : fromDist).push(el);
  }

  const lines = [];
  if (fromEntry.length > 0) {
    lines.push(printImport(clause.isTypeOnly, fromEntry.map(toItem), entry));
  }
  lines.push(...uiKitLines);
  if (fromDist.length > 0) {
    const distModule = stripExtension(stripSrc(moduleFile));
    const names = fromDist.map((el) => (el.propertyName ?? el.name).text);
    if (isBeta) {
      return {
        error: `нет в экспортах ${entry}: ${names.join(', ')}`,
      };
    }
    if (!pkg.distHas(distModule)) {
      return {
        error: `нет в экспортах ${entry} и в dist пакета: ${names.join(', ')}`,
      };
    }
    lines.push(
      printImport(
        clause.isTypeOnly,
        fromDist.map(toItem),
        `${DIST_ALIAS}/${distModule}`,
      ),
    );
  }
  return { text: lines.join('\n') };
};

/**
 * Объект meta: `export default { … }` или `export default meta`, где meta —
 * переменная верхнего уровня с объектным литералом.
 */
const findMetaObject = (sourceFile) => {
  const unwrap = (expr) => {
    let current = expr;
    while (
      current &&
      (ts.isAsExpression(current) ||
        ts.isSatisfiesExpression(current) ||
        ts.isParenthesizedExpression(current))
    ) {
      current = current.expression;
    }
    return current;
  };

  const assignment = sourceFile.statements.find(
    (st) => ts.isExportAssignment(st) && !st.isExportEquals,
  );
  if (!assignment) return null;
  let expr = unwrap(assignment.expression);
  if (expr && ts.isIdentifier(expr)) {
    const name = expr.text;
    expr = undefined;
    for (const st of sourceFile.statements) {
      if (!ts.isVariableStatement(st)) continue;
      const declaration = st.declarationList.declarations.find(
        (d) => ts.isIdentifier(d.name) && d.name.text === name,
      );
      if (declaration) expr = unwrap(declaration.initializer);
    }
  }
  return expr && ts.isObjectLiteralExpression(expr) ? expr : null;
};

const propertyName = (prop) =>
  prop.name && (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name))
    ? prop.name.text
    : null;

/**
 * Правки meta: теги, параметры и декораторы stories sdds-finai. Новые свойства
 * идут последними — так они сильнее `...META` из sb-utils. Чтобы не затереть
 * то, что META уже задал, его параметры и декораторы передаются в наши
 * функции, а те дополняют их своими.
 * @returns {{ edits: object[] } | { error: string }}
 */
const metaEdits = (meta, text) => {
  const edits = [];
  const appended = [];

  const tagsText = STORY_TAGS.map((tag) => `'${tag}'`).join(', ');
  const tags = meta.properties.find((p) => propertyName(p) === 'tags');
  if (!tags) {
    appended.push(`tags: [${tagsText}]`);
  } else if (
    ts.isPropertyAssignment(tags) &&
    ts.isArrayLiteralExpression(tags.initializer)
  ) {
    const { elements } = tags.initializer;
    const separator =
      elements.length > 0 && !elements.hasTrailingComma ? ', ' : '';
    edits.push({
      start: elements.end,
      end: elements.end,
      text: `${separator}${tagsText}`,
    });
  } else {
    return { error: 'tags в meta — не массив-литерал' };
  }

  const spreads = meta.properties
    .filter((p) => ts.isSpreadAssignment(p))
    .map((p) => `(${p.expression.getText()})`);
  for (const [name, fn] of [
    ['parameters', META_PARAMETERS],
    ['decorators', META_DECORATORS],
  ]) {
    const existing = meta.properties.find((p) => propertyName(p) === name);
    if (!existing) {
      const inherited = spreads.map((spread) => `${spread}.${name}`);
      appended.push(`${name}: ${fn}(${inherited.join(', ')})`);
    } else if (ts.isPropertyAssignment(existing)) {
      const { initializer } = existing;
      edits.push({
        start: initializer.getStart(),
        end: initializer.end,
        text: `${fn}(${initializer.getText()})`,
      });
    } else {
      return { error: `${name} в meta — не обычное свойство` };
    }
  }

  const last = meta.properties[meta.properties.length - 1];
  if (!last) {
    edits.push({
      start: meta.end - 1,
      end: meta.end - 1,
      text: ` ${appended.join(', ')} `,
    });
  } else if (appended.length > 0) {
    const lineStart = text.lastIndexOf('\n', last.getStart()) + 1;
    const indent = /^[ \t]*/.exec(text.slice(lineStart))[0];
    const comma = meta.properties.hasTrailingComma ? '' : ',';
    edits.push({
      start: meta.properties.end,
      end: meta.properties.end,
      text: comma + appended.map((prop) => `\n${indent}${prop},`).join(''),
    });
  }
  return { edits };
};

const stringLiteralValue = (node) =>
  ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)
    ? node.text
    : null;

/** Имена экспортированных stories: `export const A`, `export { A, B }`. */
const exportedStoryNames = (sourceFile) => {
  const names = [];
  for (const st of sourceFile.statements) {
    if (ts.isExportDeclaration(st) && !st.moduleSpecifier && st.exportClause) {
      if (ts.isNamedExports(st.exportClause)) {
        names.push(...st.exportClause.elements.map((el) => el.name.text));
      }
    } else if (
      ts.isVariableStatement(st) &&
      st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    ) {
      for (const d of st.declarationList.declarations) {
        if (ts.isIdentifier(d.name)) names.push(d.name.text);
      }
    }
  }
  return names;
};

/**
 * Переписывает импорты одного TS-модуля.
 *
 * @param {object} args
 * @param {string} args.file — путь от каталога пакета Plasma (posix)
 * @param {string} args.text — исходный текст
 * @param {boolean} args.isStory — добавить теги в meta и собрать сведения о stories
 * @param {{
 *   source: { exists(p: string): boolean },
 *   pkg: {
 *     publicExports: Set<string>,
 *     betaExports: Set<string>,
 *     distHas(module: string): boolean,
 *   },
 * }} args.context
 * @returns {{
 *   text: string,
 *   supportFiles: string[],
 *   errors: string[],
 *   title: string | null,
 *   stories: string[],
 * }}
 */
export function transformModule({ file, text, isStory, context }) {
  const sourceFile = ts.createSourceFile(
    file,
    text,
    ts.ScriptTarget.Latest,
    true,
    scriptKindOf(file),
  );
  const edits = [];
  const supportFiles = [];
  const errors = [];
  const fail = (specifier, reason) =>
    errors.push(`${file} → '${specifier}': ${reason}`);

  for (const st of sourceFile.statements) {
    if (ts.isExportDeclaration(st) && st.moduleSpecifier) {
      const specifier = st.moduleSpecifier.text;
      if (specifier.startsWith('.')) {
        fail(specifier, 'реэкспорт по относительному пути не поддержан');
      }
      continue;
    }
    if (!ts.isImportDeclaration(st)) continue;
    const specifier = st.moduleSpecifier.text;
    if (!specifier.startsWith('.')) {
      const bindings = st.importClause?.namedBindings;
      if (
        ATOM_PACKAGES.has(specifier) &&
        !st.importClause.name &&
        bindings &&
        ts.isNamedImports(bindings)
      ) {
        const { isTypeOnly } = st.importClause;
        const { atom, lines } = splitUiKitImports(
          isTypeOnly,
          bindings.elements,
          specifier,
          context.pkg,
        );
        if (lines.length > 0) {
          if (atom.length > 0) {
            lines.unshift(printImport(isTypeOnly, atom.map(toItem), specifier));
          }
          edits.push({
            start: st.getStart(),
            end: st.end,
            text: lines.join('\n'),
          });
        }
      }
      continue;
    }

    const target = resolveTarget(file, specifier);
    if (target.startsWith('..')) {
      fail(specifier, 'путь выходит за пределы пакета');
      continue;
    }

    if (CONFIG_RE.test(target)) {
      const distModule = stripSrc(target);
      if (!context.pkg.distHas(distModule)) {
        fail(specifier, 'конфига нет в dist установленного пакета');
        continue;
      }
      edits.push({
        start: st.moduleSpecifier.getStart(),
        end: st.moduleSpecifier.end,
        text: `'${DIST_ALIAS}/${distModule}'`,
      });
      continue;
    }

    if (isReplacedModule(target)) {
      edits.push({
        start: st.moduleSpecifier.getStart(),
        end: st.moduleSpecifier.end,
        text: `'${storyModuleSpecifier(file)}'`,
      });
      continue;
    }

    if (isSupportFile(target)) {
      const moduleFile = resolveModuleFile(target, context.source);
      if (!moduleFile) {
        fail(specifier, 'файл не найден в исходниках Plasma');
        continue;
      }
      supportFiles.push(moduleFile);
      continue;
    }

    if (COMPONENT_RE.test(target)) {
      const result = rewriteComponentImport(st, target, context);
      if ('error' in result) {
        fail(specifier, result.error);
        continue;
      }
      edits.push({ start: st.getStart(), end: st.end, text: result.text });
      continue;
    }

    fail(
      specifier,
      'неизвестный вид относительного импорта — добавьте правило или шаблон в SUPPORT_FILES',
    );
  }

  // import('./x') и require('./x') статический разбор выше не видит
  const visit = (node) => {
    if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) &&
          node.expression.text === 'require'))
    ) {
      const [arg] = node.arguments;
      const specifier = arg ? stringLiteralValue(arg) : null;
      if (specifier?.startsWith('.')) {
        fail(
          specifier,
          'динамический импорт по относительному пути не поддержан',
        );
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);

  let title = null;
  let stories = [];
  if (isStory) {
    const meta = findMetaObject(sourceFile);
    if (!meta) {
      errors.push(
        `${file}: не найден объект meta (export default { … } или переменная с объектом)`,
      );
    } else {
      const titleProp = meta.properties.find(
        (p) => propertyName(p) === 'title' && ts.isPropertyAssignment(p),
      );
      title = titleProp ? stringLiteralValue(titleProp.initializer) : null;
      if (!title) errors.push(`${file}: у meta нет строкового title`);
      const result = metaEdits(meta, text);
      if ('error' in result) {
        errors.push(`${file}: ${result.error}`);
      } else {
        edits.push(...result.edits);
      }
    }
    stories = exportedStoryNames(sourceFile);
  }

  let result = text;
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    result = result.slice(0, edit.start) + edit.text + result.slice(edit.end);
  }
  if (isStory) {
    result = `import { ${META_DECORATORS}, ${META_PARAMETERS} } from '${storyModuleSpecifier(file)}';\n${result}`;
  }
  return { text: result, supportFiles, errors, title, stories };
}

// ---------------------------------------------------------------------------
// Сборка набора файлов
// ---------------------------------------------------------------------------

const walk = (dir, base = dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory()
      ? walk(full, base)
      : [toPosix(path.relative(base, full))];
  });

/**
 * Собирает итоговый набор файлов в памяти.
 *
 * @param {object} args
 * @param {string} args.sourceDir — каталог пакета sdds-finai в исходниках Plasma
 * @param {object} args.pkg — сведения об установленном пакете (см. transformModule)
 * @returns {{
 *   files: Map<string, string | Buffer>,
 *   errors: string[],
 *   titles: string[],
 *   storyCount: number,
 * }}
 */
export function buildOutput({ sourceDir, pkg }) {
  const source = {
    exists: (p) => {
      const full = path.join(sourceDir, p);
      return fs.existsSync(full) && fs.statSync(full).isFile();
    },
  };
  const read = (p) => fs.readFileSync(path.join(sourceDir, p), 'utf8');
  const context = { source, pkg };

  const files = new Map();
  const errors = [];
  const titles = [];
  let storyCount = 0;

  const allStoryFiles = walk(path.join(sourceDir, 'src'))
    .filter((f) => f.endsWith('.stories.tsx'))
    .map((f) => `src/${f}`)
    .sort();
  const isExcluded = (f) => EXCLUDED_STORIES.some((re) => re.test(f));
  const storyFiles = allStoryFiles.filter((f) => !isExcluded(f));
  for (const re of EXCLUDED_STORIES) {
    if (!allStoryFiles.some((f) => re.test(f))) {
      errors.push(
        `исключение ${re} не находит ни одной story — уберите его из EXCLUDED_STORIES`,
      );
    }
  }
  if (storyFiles.length === 0) {
    errors.push('в src не найдено ни одного *.stories.tsx');
  }

  const queue = storyFiles.map((file) => ({ file, isStory: true }));
  const seen = new Set(queue.map((item) => item.file));
  const enqueue = (file) => {
    if (seen.has(file)) return;
    seen.add(file);
    queue.push({ file });
  };

  while (queue.length > 0) {
    const { file, isStory = false } = queue.shift();
    const text = read(file);
    if (/\.tsx?$/.test(file)) {
      const result = transformModule({ file, text, isStory, context });
      errors.push(...result.errors);
      result.supportFiles.forEach(enqueue);
      if (isStory) {
        if (result.title) titles.push(result.title);
        storyCount += result.stories.length;
      }
      files.set(file, `// ${GENERATED_NOTICE}\n${result.text}`);
    } else {
      files.set(file, text);
    }
  }

  if (source.exists('LICENSE.txt')) {
    files.set('LICENSE.txt', read('LICENSE.txt'));
  } else {
    errors.push('в пакете Plasma нет LICENSE.txt — проверьте лицензию');
  }

  const imagesDir = path.join(sourceDir, IMAGES_DIR);
  if (fs.existsSync(imagesDir)) {
    for (const name of fs.readdirSync(imagesDir).sort()) {
      if (SKIPPED_IMAGES.has(name)) continue;
      files.set(
        `${IMAGES_DIR}/${name}`,
        fs.readFileSync(path.join(imagesDir, name)),
      );
    }
  }

  return { files, errors, titles: titles.sort(), storyCount };
}

// ---------------------------------------------------------------------------
// Проверка импортов по установленным пакетам
// ---------------------------------------------------------------------------

/**
 * Проверяет, что каждый импорт перенесённых файлов находит модуль и экспорт в
 * установленных пакетах: sdds-finai, его dist, plasma-sb-utils, иконки.
 *
 * Полной проверки типов здесь нет намеренно: Plasma сама исключает stories из
 * typecheck, и под любым tsconfig в них остаётся сотня ошибок типизации
 * argTypes. А отсутствующий экспорт — это story, которая не откроется в
 * браузере, и после обновления пакетов поймать нужно именно его.
 *
 * Файлы берутся из памяти: проверка идёт до записи на диск.
 *
 * @param {object} args
 * @param {Map<string, string | Buffer>} args.files — пути от папки назначения
 * @param {string} args.outDir — абсолютный путь папки назначения
 * @param {string} args.repoRoot
 * @returns {string[]} ошибки вида «файл → импорт: причина»
 */
export function findBrokenImports({ files, outDir, repoRoot }) {
  const virtual = new Map();
  for (const [file, content] of files) {
    if (/\.tsx?$/.test(file)) {
      // TypeScript запрашивает файлы с прямыми слешами и на Windows.
      virtual.set(toPosix(path.join(outDir, file)), String(content));
    }
  }
  const options = {
    noEmit: true,
    skipLibCheck: true,
    allowJs: false,
    jsx: ts.JsxEmit.React,
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    esModuleInterop: true,
    types: [],
    baseUrl: repoRoot,
    // Типы dist лежат в types/ пакета с теми же путями, что и модули
    paths: {
      [`${DIST_ALIAS}/*`]: [`node_modules/${PACKAGE_NAME}/types/*`],
      // Компоненты ui-kit — его исходники, как в tsconfig.base.json
      '@ui-kit/*': ['packages/ui-kit/src/*'],
    },
  };
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile, getSourceFile } = host;
  host.fileExists = (file) => virtual.has(file) || fileExists(file);
  host.readFile = (file) => virtual.get(file) ?? readFile(file);
  host.getSourceFile = (file, languageVersion, ...rest) =>
    virtual.has(file)
      ? ts.createSourceFile(file, virtual.get(file), languageVersion, true)
      : getSourceFile(file, languageVersion, ...rest);

  const program = ts.createProgram([...virtual.keys()], options, host);
  const checker = program.getTypeChecker();
  const errors = [];

  for (const file of virtual.keys()) {
    const sourceFile = program.getSourceFile(file);
    const name = toPosix(path.relative(outDir, file));
    for (const st of sourceFile.statements) {
      if (!ts.isImportDeclaration(st)) continue;
      const specifier = st.moduleSpecifier.text;
      const moduleSymbol = checker.getSymbolAtLocation(st.moduleSpecifier);
      if (!moduleSymbol) {
        errors.push(`${name} → '${specifier}': модуль не найден`);
        continue;
      }
      const bindings = st.importClause?.namedBindings;
      if (!bindings || !ts.isNamedImports(bindings)) continue;
      const exported = new Set(
        checker.getExportsOfModule(moduleSymbol).map((s) => s.name),
      );
      const missing = bindings.elements
        .map((el) => (el.propertyName ?? el.name).text)
        .filter((imported) => !exported.has(imported));
      if (missing.length > 0) {
        errors.push(
          `${name} → '${specifier}': нет экспорта ${missing.join(', ')}`,
        );
      }
    }
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Установленный пакет
// ---------------------------------------------------------------------------

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

/** Имена, экспортируемые d.ts-файлом (значения и типы, включая `export *`). */
const exportsOfDts = (file) => {
  const program = ts.createProgram([file], {
    skipLibCheck: true,
    noEmit: true,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
  });
  const checker = program.getTypeChecker();
  const symbol = checker.getSymbolAtLocation(program.getSourceFile(file));
  if (!symbol) throw new SyncError(`Не удалось прочитать экспорты ${file}`);
  return new Set(checker.getExportsOfModule(symbol).map((s) => s.name));
};

/**
 * Что из атомов sdds-finai экспортирует ui-kit (см. описание UI_KIT_DIR).
 *
 * Сверяет символы, а не имена: реэкспорт под другим именем (PopoverBeta)
 * находится, а одноимённый тип ui-kit (Group из ListOfFilters) атом не
 * подменяет.
 *
 * @param {object} args
 * @param {string} args.indexFile — точка входа ui-kit (src/index.ts)
 * @param {string} args.uiKitSrc — каталог исходников ui-kit: значения,
 *   объявленные в нём, — обёртки
 * @param {ts.CompilerOptions} args.compilerOptions — как у сборки ui-kit, с
 *   его алиасами
 * @param {Record<string, string>} args.atomEntries — точка входа sdds-finai →
 *   её d.ts
 * @returns {Map<string, { module: string, name: string, own: boolean }>}
 *   ключ — `${точка входа}:${имя атома}`
 */
export function readUiKitExports({
  indexFile,
  uiKitSrc,
  compilerOptions,
  atomEntries,
}) {
  const program = ts.createProgram([indexFile, ...Object.values(atomEntries)], {
    ...compilerOptions,
    noEmit: true,
    skipLibCheck: true,
  });
  const checker = program.getTypeChecker();
  const moduleOf = (file) => {
    const sourceFile = program.getSourceFile(file);
    const symbol = sourceFile && checker.getSymbolAtLocation(sourceFile);
    if (!symbol) throw new SyncError(`Не удалось прочитать экспорты ${file}`);
    return symbol;
  };
  const target = (symbol) =>
    symbol.flags & ts.SymbolFlags.Alias
      ? checker.getAliasedSymbol(symbol)
      : symbol;

  const atomsBySymbol = new Map();
  for (const [entry, file] of Object.entries(atomEntries)) {
    for (const symbol of checker.getExportsOfModule(moduleOf(file))) {
      const key = target(symbol);
      const names = atomsBySymbol.get(key) ?? [];
      atomsBySymbol.set(key, [...names, { entry, name: symbol.name }]);
    }
  }

  // Модуль ui-kit для имени — тот, из которого его реэкспортирует index.ts
  const index = program.getSourceFile(indexFile);
  const moduleByName = new Map();
  for (const st of index.statements) {
    if (!ts.isExportDeclaration(st) || !st.moduleSpecifier) continue;
    const specifier = st.moduleSpecifier.text;
    if (!specifier.startsWith('./')) continue;
    const module = `${UI_KIT_ALIAS}/${specifier.slice(2)}`;
    const names =
      st.exportClause && ts.isNamedExports(st.exportClause)
        ? st.exportClause.elements.map((el) => el.name.text)
        : checker
            .getExportsOfModule(checker.getSymbolAtLocation(st.moduleSpecifier))
            .map((s) => s.name);
    for (const name of names) {
      if (!moduleByName.has(name)) moduleByName.set(name, module);
    }
  }

  const isOwn = (symbol) =>
    Boolean(symbol.flags & ts.SymbolFlags.Value) &&
    (symbol.declarations ?? []).some((d) =>
      path.resolve(d.getSourceFile().fileName).startsWith(uiKitSrc + path.sep),
    );

  const result = new Map();
  for (const symbol of checker.getExportsOfModule(moduleOf(indexFile))) {
    const module = moduleByName.get(symbol.name);
    if (!module) continue;
    const resolved = target(symbol);
    const atoms = atomsBySymbol.get(resolved);
    if (atoms) {
      for (const { entry, name } of atoms) {
        const key = `${entry}:${name}`;
        // Если атом реэкспортирован под несколькими именами, берём его имя
        if (!result.has(key) || symbol.name === name) {
          result.set(key, { module, name: symbol.name, own: false });
        }
      }
    } else if (isOwn(resolved)) {
      const key =
        WRAPPER_ATOM_KEYS.get(symbol.name) ?? `${PACKAGE_NAME}:${symbol.name}`;
      if (!result.has(key)) {
        result.set(key, { module, name: symbol.name, own: true });
      }
    }
  }
  return result;
}

/** Параметры компилятора сборки ui-kit: с ними index.ts находит свои алиасы. */
const uiKitCompilerOptions = (repoRoot) => {
  const file = path.join(repoRoot, UI_KIT_DIR, 'tsconfig.lib.json');
  const parsed = ts.getParsedCommandLineOfConfigFile(file, undefined, {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
      throw new SyncError(
        `Не удалось прочитать ${file}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`,
      );
    },
  });
  return parsed.options;
};

/** Сведения об установленном @salutejs/sdds-finai и о том, что из него отдаёт ui-kit. */
export function readInstalledPackage(repoRoot = REPO_ROOT) {
  const dir = path.join(repoRoot, 'node_modules', ...PACKAGE_NAME.split('/'));
  const manifestFile = path.join(dir, 'package.json');
  if (!fs.existsSync(manifestFile)) {
    throw new SyncError(
      `${PACKAGE_NAME} не установлен — выполните npm install`,
    );
  }
  const manifest = readJson(manifestFile);
  const typesOf = (entry) => {
    const types = manifest.exports?.[entry]?.types;
    if (!types) {
      throw new SyncError(
        `В package.json ${PACKAGE_NAME} нет exports['${entry}'].types — ` +
          `изменилась структура пакета, обновите скрипт`,
      );
    }
    return path.join(dir, types);
  };
  // Алиас DIST_ALIAS в .storybook/main.ts смотрит в этот же каталог
  const distDir = path.join(dir, 'dist', 'styled-components', 'es');
  const uiKitSrc = path.join(repoRoot, UI_KIT_DIR, 'src');
  return {
    version: manifest.version,
    publicExports: exportsOfDts(typesOf('.')),
    betaExports: exportsOfDts(typesOf('./beta')),
    distHas: (module) => fs.existsSync(path.join(distDir, `${module}.js`)),
    uiKit: readUiKitExports({
      indexFile: path.join(uiKitSrc, 'index.ts'),
      uiKitSrc,
      compilerOptions: uiKitCompilerOptions(repoRoot),
      atomEntries: {
        [PACKAGE_NAME]: typesOf('.'),
        [BETA_ENTRY]: typesOf('./beta'),
      },
    }),
  };
}

const installedVersion = (repoRoot, name) => {
  const file = path.join(
    repoRoot,
    'node_modules',
    ...name.split('/'),
    'package.json',
  );
  return fs.existsSync(file) ? readJson(file).version : null;
};

// ---------------------------------------------------------------------------
// Исходники Plasma
// ---------------------------------------------------------------------------

const git = (args, options = {}) =>
  execFileSync('git', args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    ...options,
  }).trim();

const tagOf = (version) => `${PACKAGE_NAME}@${version}`;

/**
 * Кладёт нужные каталоги Plasma версии `version` во временную папку.
 * @returns {{ dir: string, commit: string, cleanup(): void }}
 */
export function fetchPlasmaSource(version, { plasmaDir } = {}) {
  const tag = tagOf(version);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sdds-stories-'));
  const cleanup = () => fs.rmSync(dir, { recursive: true, force: true });
  try {
    let commit;
    if (plasmaDir) {
      // Локальный клон только читаем: архив нужного коммита распаковывается
      // во временную папку, рабочее дерево клона не трогается.
      try {
        commit = git(['rev-parse', `refs/tags/${tag}^{commit}`], {
          cwd: plasmaDir,
        });
      } catch {
        throw new SyncError(
          `В ${plasmaDir} нет тега ${tag}. Обновите клон (git fetch --tags) ` +
            `или запустите без PLASMA_DIR.`,
        );
      }
      const archive = execFileSync(
        'git',
        [
          'archive',
          '--format=tar',
          commit,
          ...PLASMA_PATHS.map((p) => p.replace(/^\/|\/$/g, '')),
        ],
        { cwd: plasmaDir, maxBuffer: 1024 * 1024 * 512 },
      );
      execFileSync('tar', ['-x', '-C', dir], { input: archive });
    } else {
      // Частичный клон одного коммита: только нужные каталоги, без истории
      git(['init', '-q', dir]);
      const inDir = { cwd: dir };
      git(['remote', 'add', 'origin', `${PLASMA_REPO_URL}.git`], inDir);
      git(['sparse-checkout', 'set', '--no-cone', ...PLASMA_PATHS], inDir);
      try {
        git(
          [
            'fetch',
            '-q',
            '--depth',
            '1',
            '--filter=blob:none',
            'origin',
            `refs/tags/${tag}`,
          ],
          inDir,
        );
      } catch (error) {
        const reason = String(error.stderr ?? error.message).trim();
        // Версии sdds-finai идут с пропусками: тега может просто не быть
        const hint = /couldn't find remote ref/.test(reason)
          ? `Такой версии в репозитории нет — проверьте номер: npm view ${PACKAGE_NAME} versions.`
          : `Нет доступа к GitHub — укажите локальный клон: PLASMA_DIR=<путь>.`;
        throw new SyncError(
          `Не удалось получить тег ${tag} из ${PLASMA_REPO_URL}: ${reason}\n${hint}`,
        );
      }
      commit = git(['rev-parse', 'FETCH_HEAD^{commit}'], inDir);
      git(['checkout', '-q', commit], inDir);
    }
    return { dir, commit, cleanup };
  } catch (error) {
    cleanup();
    throw error;
  }
}

// ---------------------------------------------------------------------------
// Манифест, запись, сводка
// ---------------------------------------------------------------------------

const readManifest = (outDir) => {
  const file = path.join(outDir, MANIFEST_NAME);
  return fs.existsSync(file) ? readJson(file) : null;
};

/** Чем новый набор отличается от того, что лежит в папке сейчас. */
export function diffOutput({ files, titles }, outDir) {
  const previous = readManifest(outDir);
  const previousFiles = new Set(previous?.files ?? []);
  const added = [];
  const changed = [];
  for (const [file, content] of files) {
    const full = path.join(outDir, file);
    if (!previousFiles.has(file) || !fs.existsSync(full)) {
      added.push(file);
    } else if (!Buffer.from(content).equals(fs.readFileSync(full))) {
      changed.push(file);
    }
  }
  const removed = [...previousFiles].filter((file) => !files.has(file));
  const previousTitles = new Set(previous?.titles ?? []);
  const currentTitles = new Set(titles);
  return {
    previousVersion: previous?.version ?? null,
    added,
    changed,
    removed,
    addedTitles: titles.filter((t) => !previousTitles.has(t)),
    removedTitles: [...previousTitles].filter((t) => !currentTitles.has(t)),
  };
}

const removeEmptyDirs = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) removeEmptyDirs(path.join(dir, entry.name));
  }
  if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
};

const writeIfChanged = (full, content) => {
  const next = Buffer.from(content);
  if (fs.existsSync(full) && next.equals(fs.readFileSync(full))) return;
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, next);
};

/**
 * Приводит папку назначения к новому набору: в ней остаются только его файлы.
 *
 * Трогаются лишь файлы, которые изменились или исчезли. Если стереть папку и
 * записать её заново, запущенный dev-сервер Storybook увидит пропажу всех
 * stories разом и перестаёт отдавать индекс до перезапуска.
 */
export function writeOutput({ files, manifest }, outDir) {
  if (fs.existsSync(outDir)) {
    const hasManifest = fs.existsSync(path.join(outDir, MANIFEST_NAME));
    // Лишние файлы удаляем, поэтому убеждаемся, что папка действительно наша
    if (!hasManifest && fs.readdirSync(outDir).length > 0) {
      throw new SyncError(
        `${outDir} не пуста и в ней нет ${MANIFEST_NAME} — не похоже на ` +
          `результат этого скрипта, удалять из неё файлы не буду.`,
      );
    }
    for (const file of walk(outDir)) {
      if (!files.has(file) && file !== MANIFEST_NAME) {
        fs.rmSync(path.join(outDir, file));
      }
    }
  }
  for (const [file, content] of files) {
    writeIfChanged(path.join(outDir, file), content);
  }
  writeIfChanged(path.join(outDir, MANIFEST_NAME), manifestText(manifest));
  removeEmptyDirs(outDir);
}

const manifestText = (manifest) => `${JSON.stringify(manifest, null, 2)}\n`;

/**
 * Чем папка назначения отличается от набора, перенесённого заново: файлы,
 * которые синхронизация добавила бы, изменила или удалила, и манифест.
 */
export function findStaleFiles({ files, manifest }, outDir) {
  const diff = diffOutput({ files, titles: manifest.titles }, outDir);
  const extra = fs.existsSync(outDir)
    ? walk(outDir).filter((file) => file !== MANIFEST_NAME && !files.has(file))
    : [];
  const manifestFile = path.join(outDir, MANIFEST_NAME);
  const manifestStale =
    !fs.existsSync(manifestFile) ||
    fs.readFileSync(manifestFile, 'utf8') !== manifestText(manifest);
  return {
    added: diff.added,
    changed: [...diff.changed, ...(manifestStale ? [MANIFEST_NAME] : [])],
    removed: [...new Set([...diff.removed, ...extra])].sort(),
  };
}

const formatList = (label, items, limit = 20) => {
  if (items.length === 0) return [];
  const shown = items.slice(0, limit).map((item) => `    ${item}`);
  const rest =
    items.length > limit ? [`    … и ещё ${items.length - limit}`] : [];
  return [`  ${label}: ${items.length}`, ...shown, ...rest];
};

export function formatSummary({ manifest, diff, dryRun }) {
  const from =
    diff.previousVersion && diff.previousVersion !== manifest.version
      ? `${diff.previousVersion} → `
      : '';
  return [
    `${dryRun ? 'Пробный прогон, файлы не записаны. ' : ''}` +
      `Stories ${PACKAGE_NAME}: ${from}${manifest.version} (${manifest.commit.slice(0, 10)})`,
    `  разделов: ${manifest.titles.length}, stories: ${manifest.stories}, файлов: ${manifest.files.length}`,
    ...formatList('добавлено файлов', diff.added),
    ...formatList('изменено файлов', diff.changed),
    ...formatList('удалено файлов', diff.removed),
    ...formatList('новые разделы', diff.addedTitles),
    ...formatList('исчезнувшие разделы', diff.removedTitles),
    ...(diff.added.length + diff.changed.length + diff.removed.length === 0
      ? ['  изменений нет']
      : []),
  ].join('\n');
}

// ---------------------------------------------------------------------------
// Команды
// ---------------------------------------------------------------------------

/**
 * `--check`: stories в git соответствуют установленным пакетам и правилам
 * переноса. Сначала без сети сверяет версии в манифесте, затем переносит
 * stories заново во временную папку и сравнивает с файлами в git — так видны
 * и обновление пакета, и правка правил в этом скрипте без синхронизации.
 *
 * @param {object} [args]
 * @param {() => { files: Map<string, string | Buffer>, manifest: object }} [args.rebuild]
 *   — перенос заново; по умолчанию пробный прогон sync
 */
export function check({
  repoRoot = REPO_ROOT,
  plasmaDir = process.env.PLASMA_DIR,
  rebuild = () => sync({ repoRoot, dryRun: true, plasmaDir }),
} = {}) {
  const outDir = path.join(repoRoot, OUT_DIR);
  const manifest = readManifest(outDir);
  if (!manifest) {
    throw new SyncError(
      `Нет ${path.join(OUT_DIR, MANIFEST_NAME)} — выполните npm run sdds-stories:sync`,
    );
  }
  const problems = [];
  const version = installedVersion(repoRoot, PACKAGE_NAME);
  if (manifest.version !== version) {
    problems.push(
      `stories перенесены из ${PACKAGE_NAME}@${manifest.version}, а установлен ${version}`,
    );
  }
  const sbUtils = installedVersion(repoRoot, SB_UTILS_NAME);
  if (manifest.sbUtils !== sbUtils) {
    problems.push(
      `stories рассчитаны на ${SB_UTILS_NAME}@${manifest.sbUtils}, а установлен ${sbUtils}`,
    );
  }
  const missing = manifest.files.filter(
    (file) => !fs.existsSync(path.join(outDir, file)),
  );
  if (missing.length > 0) {
    problems.push(`нет файлов из манифеста: ${missing.slice(0, 5).join(', ')}`);
  }
  if (problems.length === 0) {
    const stale = findStaleFiles(rebuild(), outDir);
    for (const [label, items] of [
      ['синхронизация добавила бы', stale.added],
      ['изменила бы', stale.changed],
      ['удалила бы', stale.removed],
    ]) {
      if (items.length > 0) {
        const shown = items.slice(0, 10).join(', ');
        const rest = items.length > 10 ? ` и ещё ${items.length - 10}` : '';
        problems.push(`${label} (${items.length}): ${shown}${rest}`);
      }
    }
  }
  if (problems.length > 0) {
    throw new SyncError(
      `Stories sdds-finai в git расходятся с установленными пакетами или правилами переноса:\n${problems
        .map((p) => `  - ${p}`)
        .join(
          '\n',
        )}\nВыполните npm run sdds-stories:sync и закоммитьте результат.`,
    );
  }
  return manifest;
}

export function sync({
  repoRoot = REPO_ROOT,
  version,
  dryRun = false,
  plasmaDir = process.env.PLASMA_DIR,
} = {}) {
  const pkg = readInstalledPackage(repoRoot);
  const targetVersion = version ?? pkg.version;
  if (!dryRun && targetVersion !== pkg.version) {
    throw new SyncError(
      `--version ${targetVersion} отличается от установленной ${pkg.version}: ` +
        `stories должны соответствовать пакету. Для пробы добавьте --dry-run.`,
    );
  }
  const notes = [];
  if (targetVersion !== pkg.version) {
    notes.push(
      `Экспорты сверены с установленной версией ${pkg.version}, а не с ${targetVersion}: ` +
        `точный результат будет после установки пакета.`,
    );
  }

  const plasma = fetchPlasmaSource(targetVersion, { plasmaDir });
  try {
    const sourceDir = path.join(plasma.dir, PLASMA_PACKAGE_DIR);
    const sourceVersion = readJson(
      path.join(sourceDir, 'package.json'),
    ).version;
    if (sourceVersion !== targetVersion) {
      throw new SyncError(
        `В теге ${tagOf(targetVersion)} лежит версия ${sourceVersion} — тег не тот.`,
      );
    }

    const sbUtils = readJson(
      path.join(plasma.dir, PLASMA_SB_UTILS_MANIFEST),
    ).version;
    const installedSbUtils = installedVersion(repoRoot, SB_UTILS_NAME);
    if (sbUtils !== installedSbUtils) {
      const message =
        `Stories версии ${targetVersion} написаны под ${SB_UTILS_NAME}@${sbUtils}, ` +
        `а установлен ${installedSbUtils ?? 'никакой'}. Выполните:\n` +
        `  npm install --save-exact -D ${SB_UTILS_NAME}@${sbUtils}`;
      if (!dryRun) throw new SyncError(message);
      notes.push(message);
    }

    const output = buildOutput({ sourceDir, pkg });
    if (output.errors.length > 0) {
      throw new SyncError(
        `Не удалось перенести stories ${PACKAGE_NAME}@${targetVersion} ` +
          `(${output.errors.length}), файлы не записаны:\n${output.errors
            .map((e) => `  - ${e}`)
            .join(
              '\n',
            )}\nПравила переписывания — в scripts/sdds-stories/sync.mjs.`,
      );
    }

    const outDir = path.join(repoRoot, OUT_DIR);
    const brokenImports = findBrokenImports({
      files: output.files,
      outDir,
      repoRoot,
    });
    if (brokenImports.length > 0) {
      throw new SyncError(
        `Stories ${PACKAGE_NAME}@${targetVersion} импортируют то, чего нет в ` +
          `установленных пакетах (${brokenImports.length}), файлы не записаны:\n${brokenImports
            .map((e) => `  - ${e}`)
            .join(
              '\n',
            )}\nПроверьте версии ${PACKAGE_NAME}, ${SB_UTILS_NAME} и @salutejs/plasma-icons.`,
      );
    }

    const manifest = {
      notice: GENERATED_NOTICE,
      source: PLASMA_REPO_URL,
      package: PACKAGE_NAME,
      version: targetVersion,
      commit: plasma.commit,
      sbUtils,
      stories: output.storyCount,
      titles: output.titles,
      files: [...output.files.keys()].sort(),
    };
    const diff = diffOutput(output, outDir);
    if (!dryRun) writeOutput({ files: output.files, manifest }, outDir);
    return { manifest, files: output.files, diff, notes, dryRun };
  } finally {
    plasma.cleanup();
  }
}

export function parseArgs(argv) {
  const options = { check: false, dryRun: false, version: undefined };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--check') options.check = true;
    else if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--version') {
      i += 1;
      options.version = argv[i];
      if (!options.version) throw new SyncError('После --version нужна версия');
    } else throw new SyncError(`Неизвестный аргумент: ${arg}`);
  }
  if (options.check && (options.dryRun || options.version)) {
    throw new SyncError('--check не сочетается с --dry-run и --version');
  }
  return options;
}

function main() {
  try {
    const options = parseArgs(process.argv.slice(2));
    if (options.check) {
      const manifest = check();
      console.log(
        `Stories sdds-finai соответствуют ${PACKAGE_NAME}@${manifest.version} ` +
          `и правилам переноса.`,
      );
      return;
    }
    const result = sync({ version: options.version, dryRun: options.dryRun });
    console.log(formatSummary(result));
    result.notes.forEach((note) => console.log(`\n${note}`));
  } catch (error) {
    if (error instanceof SyncError) {
      console.error(error.message);
      process.exit(1);
    }
    throw error;
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main();
}
