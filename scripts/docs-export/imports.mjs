// Примеры и точки импорта готовим до расчёта SHA-256. Получателю не нужен TypeScript.
import path from 'node:path';

import ts from 'typescript';

import { readEnvName } from '../white-label/brand.mjs';

export function docPackage(env) {
  // В релизе переменная передаётся явно. Пустое значение означает ошибку настройки.
  return env.ALT_LIB_PACKAGE_NAME === undefined
    ? '@daisforge/ui'
    : readEnvName('ALT_LIB_PACKAGE_NAME', env);
}

// Сверяемся с реальными точками входа. Одноимённый тип Group в UI Kit
// не заменяет React-компонент Group из Plasma.
export function readEntries(root) {
  const config = ts.getParsedCommandLineOfConfigFile(
    path.join(root, 'packages/ui-kit/tsconfig.lib.json'),
    { noEmit: true, skipLibCheck: true },
    ts.sys,
  );
  const files = ['', '/icons', '/tokens'].map((suffix) => [
    suffix,
    path.join(root, 'packages/ui-kit/src', suffix, 'index.ts'),
  ]);
  const vendor = ts.resolveModuleName(
    '@salutejs/sdds-finai',
    files[0][1],
    config.options,
    ts.sys,
  );
  if (!vendor.resolvedModule) throw new Error('Не найдены типы sdds-finai');
  files.push(['@salutejs/sdds-finai', vendor.resolvedModule.resolvedFileName]);
  const program = ts.createProgram(
    files.map(([, file]) => file),
    config.options,
  );
  const checker = program.getTypeChecker();
  return Object.fromEntries(
    files.map(([suffix, file]) => {
      const symbol = checker.getSymbolAtLocation(program.getSourceFile(file));
      const names = new Map();
      for (const item of checker.getExportsOfModule(symbol)) {
        const target =
          item.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(item)
            : item;
        names.set(
          item.name,
          target.flags & ts.SymbolFlags.Value ? 'value' : 'type',
        );
      }
      if (!names.size) throw new Error(`Нет экспортов в ${file}`);
      return [suffix, names];
    }),
  );
}

const paths = new Map([
  ['@salutejs/sdds-finai', ''],
  ['@salutejs/sdds-serv', ''],
  ['@salutejs/plasma-icons', '/icons'],
  ['@salutejs/sdds-themes/tokens', '/tokens'],
]);

// Подсказка из Show code должна ссылаться на существующий экспорт,
// даже если сам пример в Storybook запускается с другими импортами.
function checkExamples(text, entries) {
  for (const [, bindings, suffix = ''] of text.matchAll(
    /\bimport\s+(?:type\s+)?\{([^{};]+)\}\s+from\s+['"]@daisforge\/ui(\/icons|\/tokens)?['"]/g,
  )) {
    for (const spec of bindings.split(',')) {
      const name = spec
        .trim()
        .replace(/^type\s+/, '')
        .split(/\s+as\s+/)[0];
      if (name && !entries[suffix].has(name))
        throw new Error(
          `В примере нет экспорта ${name} из @daisforge/ui${suffix}`,
        );
    }
  }
}

// Снимок содержит Markdown с фрагментами TSX и однострочными примерами.
// Меняем только именованные импорты известных пакетов. Текст о происхождении
// свойств, инструкции установки сторонних пакетов и их подпути остаются прежними.
function imports(text, lib, entries) {
  return text.replace(
    /\bimport\s+(type\s+)?\{([^{};]+)\}\s+from\s+(['"])(@salutejs\/[\w./-]+)\3/g,
    (original, type, bindings, quote, source) => {
      const suffix = paths.get(source);
      if (suffix === undefined) return original;
      const local = [];
      const external = [];
      for (const spec of bindings
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)) {
        const match = /^(type\s+)?([\w$]+)(?:\s+as\s+[\w$]+)?$/.exec(spec);
        if (!match) throw new Error(`Проверьте синтаксис импорта из ${source}`);
        const [, typeOnly, name] = match;
        const kind = entries[suffix].get(name);
        if (
          !kind ||
          (kind === 'type' &&
            !type &&
            !typeOnly &&
            entries[source]?.get(name) !== 'type')
        ) {
          external.push(spec);
        } else {
          local.push(
            kind === 'type' && !type && !typeOnly ? `type ${spec}` : spec,
          );
        }
      }
      if (!local.length) return original;
      const statement = (names, pkg) =>
        `import ${type || ''}{ ${names.join(', ')} } from ${quote}${pkg}${quote}`;
      const main = statement(local, lib + suffix);
      return external.length
        ? `${main};\n${statement(external, source)}`
        : main;
    },
  );
}

// В beta-снимке встречаются namespace, прямой импорт и JSX. Исходный заголовок
// в metadata нужен для поиска, публичное имя и тип берём из индекса этой версии.
function betaPage(content, name, publicName, lib) {
  const withoutCaution = content.replace(
    /^(#\s+\w+(?:\s+\w+)?)\s+:::caution\s+Импорт beta-компонентов[\s\S]*?:::\s*/,
    '$1\n\n',
  );
  return withoutCaution
    .replace(
      /import\s+\*\s+as\s+Beta\s+from\s+(['"])@salutejs\/sdds-finai\/beta\1/g,
      `import { ${publicName} } from $1${lib}$1`,
    )
    .replace(/from\s+(['"])@salutejs\/sdds-finai\/beta\1/g, `from $1${lib}$1`)
    .replace(new RegExp(`\\b(?:Beta\\.)?${name}\\b`, 'g'), publicName);
}

export function prepareImports(files, lib, entries) {
  const { atoms, api } = files;
  const pages = atoms.map(({ metadata, pageContent: original }) => {
    let pageContent = original;
    const { text: name } = metadata.heading;
    const beta = metadata.category === 'beta';
    const publicName = beta ? `${name}Beta` : name;
    const ui = { publicName, importNames: [] };
    if (entries[''].get(publicName) === 'value') ui.importNames = [publicName];
    if (name === 'Skeleton')
      ui.importNames = ['LineSkeleton', 'RectSkeleton', 'TextSkeleton'];
    if (name === 'Segment')
      ui.importNames = ['SegmentGroup', 'SegmentItem', 'SegmentProvider'];
    if (ui.importNames.some((part) => entries[''].get(part) !== 'value'))
      throw new Error(`Проверьте экспорты для ${name}`);
    if (beta) {
      ui.propsType = api[publicName]?.propsTypeName;
      if (!ui.importNames.length || !entries[''].has(ui.propsType))
        throw new Error(`Не найден публичный beta-экспорт для ${name}`);
      pageContent = betaPage(pageContent, name, publicName, lib);
      if (/\bBeta\.\w|BetaBeta\b|@salutejs\/sdds-finai\/beta/.test(pageContent))
        throw new Error(`Проверьте пример beta-компонента ${name}`);
    }
    return { metadata: { ...metadata, ui }, pageContent };
  });
  return JSON.parse(
    JSON.stringify({ ...files, atoms: pages }),
    (key, value) => {
      if (
        typeof value !== 'string' ||
        /^(url|storybookUrl|inheritedPackage)$/.test(key)
      )
        return value;
      const example = value
        .replace(
          /(['"])@ui-kit\/(?=(?:components\/\w+|icons|tokens|constants|utils)\1)/g,
          '$1@daisforge/ui/',
        )
        .replace(/(['"])@df-storybook\/data\/tableData\1/g, '$1./tableData$1');
      if (example.includes('@daisforge/ui')) checkExamples(example, entries);
      const text = example.replace(
        /(?<![\w./-])@daisforge\/ui(?![\w.-])/g,
        lib,
      );
      return text.includes('@salutejs/') ? imports(text, lib, entries) : text;
    },
  );
}
