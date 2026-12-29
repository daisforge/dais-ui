// Примеры и точки импорта готовим до расчёта SHA-256. Получателю не нужен TypeScript.
import path from 'node:path';

import ts from 'typescript';

export const UI_PACKAGE = '@daisforge/ui';

// Сверяемся с реальными точками входа. Одноимённый тип Group в UI Kit
// не заменяет React-компонент Group из Plasma.
export function readEntries(root, components) {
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
  // TypeScript раскрывает реэкспорты до исходного символа. У двух разных
  // Table имена совпадают, а символы разные. Обёртки определяет индекс MCP.
  const kit = new Map();
  const plasma = new Set();
  const entries = Object.fromEntries(
    files.map(([suffix, file]) => {
      const symbol = checker.getSymbolAtLocation(program.getSourceFile(file));
      const names = new Map();
      for (const item of checker.getExportsOfModule(symbol)) {
        const target =
          item.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(item)
            : item;
        if (suffix === '') kit.set(item.name, target);
        if (
          suffix === '@salutejs/sdds-finai' &&
          (kit.get(item.name) === target ||
            components[item.name]?.type === 'wrapper')
        )
          plasma.add(item.name);
        names.set(
          item.name,
          target.flags & ts.SymbolFlags.Value ? 'value' : 'type',
        );
      }
      if (!names.size) throw new Error(`Нет экспортов в ${file}`);
      return [suffix, names];
    }),
  );
  return { ...entries, plasma, components };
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
function imports(text, entries) {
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
          // Тип XProps следует за компонентом X. У самостоятельной Table
          // и у Table из Plasma разные свойства, а обёртки переносим вместе с типами.
          (suffix === '' &&
            [name, name.replace(/Props$/, '')].some(
              (item) =>
                Object.hasOwn(entries.components, item) &&
                !entries.plasma.has(item),
            )) ||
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
      const main = statement(local, UI_PACKAGE + suffix);
      return external.length
        ? `${main};\n${statement(external, source)}`
        : main;
    },
  );
}

// Кроме компонента, пример может брать из beta-пространства имён другие
// экспорты. В UI Kit у них свои имена.
const betaMembers = [['popoverTokens', 'popoverBetaTokens']];
const betaNamespace =
  /import\s+\*\s+as\s+Beta\s+from\s+(['"])@salutejs\/sdds-finai\/beta\1/g;
const betaMember = (name) => new RegExp(`\\bBeta\\.${name}\\b`, 'g');

// В beta-снимке встречаются namespace, прямой импорт и JSX. Исходный заголовок
// в metadata нужен для поиска, публичное имя и тип берём из индекса этой версии.
function betaPage(content, name, publicName) {
  const withoutCaution = content.replace(
    /^(#\s+\w+(?:\s+\w+)?)\s+:::caution\s+Импорт beta-компонентов[\s\S]*?:::\s*/,
    '$1\n\n',
  );
  const withImports = withoutCaution
    // Каждый пример импортирует только то, что использует сам.
    .replace(/```[\s\S]*?```/g, (block) => {
      const used = betaMembers
        .filter(([member]) => betaMember(member).test(block))
        .map(([, publicMember]) => publicMember);
      return block.replace(
        betaNamespace,
        `import { ${[publicName, ...used].join(', ')} } from $1${UI_PACKAGE}$1`,
      );
    })
    .replace(betaNamespace, `import { ${publicName} } from $1${UI_PACKAGE}$1`)
    .replace(
      /from\s+(['"])@salutejs\/sdds-finai\/beta\1/g,
      `from $1${UI_PACKAGE}$1`,
    )
    .replace(new RegExp(`\\b(?:Beta\\.)?${name}\\b`, 'g'), publicName);
  return betaMembers.reduce(
    (text, [member, publicMember]) =>
      text.replace(betaMember(member), publicMember),
    withImports,
  );
}

export function prepareImports(files, entries) {
  const { atoms, api } = files;
  const pages = atoms.map(({ metadata, pageContent: original }) => {
    let pageContent = original;
    const { text: name } = metadata.heading;
    const beta = metadata.category === 'beta';
    const publicName = beta ? `${name}Beta` : name;
    const ui = { publicName, importNames: [] };
    if (
      entries[''].get(publicName) === 'value' &&
      (beta || entries.plasma.has(publicName))
    )
      ui.importNames = [publicName];
    // Страница типографики показывает отдельные варианты текста. У локального
    // компонента Typography другой API с обязательным выбором варианта.
    if (name === 'Typography')
      ui.importNames = ['BodyM', 'DsplL', 'H1', 'TextL'];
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
      pageContent = betaPage(pageContent, name, publicName);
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
      return example.includes('@salutejs/')
        ? imports(example, entries)
        : example;
    },
  );
}
