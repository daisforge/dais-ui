import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

import {
  deriveGroupAndFolder,
  resolveTypeImport,
} from '../dist/indexer/resolveImportPath.js';
import { getProject, UI_KIT_SRC } from '../dist/indexer/tsProject.js';
import { toToolResult } from '../dist/toolResponse.js';
import { getChartGuide } from '../dist/tools/getChartGuide.js';
import { getComponent } from '../dist/tools/getComponent.js';
import { getComponentExamples } from '../dist/tools/getComponentExamples.js';
import { getComponentProps } from '../dist/tools/getComponentProps.js';
import { getFeatureExamples } from '../dist/tools/getFeatureExamples.js';
import { getType } from '../dist/tools/getType.js';
import { RESPONSE_BUDGET_CHARS } from '../dist/tools/truncate.js';
import { auditContracts } from '../dist/validate/auditContracts.js';
import { checkIndexCompleteness } from '../dist/validate/checkCompleteness.js';
import {
  assessDiagnostics,
  generateProbe,
  parseTscOutput,
  validateIndex,
} from '../dist/validate/validateIndex.js';

const index = JSON.parse(
  fs.readFileSync(
    new URL('../data/component-index.json', import.meta.url),
    'utf8',
  ),
);
const props = (name, part) => {
  const result = getComponentProps(index, { name, part });
  assert.equal(result.error, undefined);
  return [...result.props, ...(result.inheritedProps || [])];
};

const chartCardSizes = {
  AreaPlanCard: ['l', 'm', 's'],
  DonutCard: ['m', 's'],
  KpiCard: ['s', 'xs'],
  PeriodPlanCard: ['l', 'm', 's'],
  ShareBarsCard: ['m', 's'],
  TreemapCard: ['m'],
  TrendCard: ['l', 'm', 's'],
};

test('MCP индексирует семь карточек с публичными импортами без базовых графиков', () => {
  const overview = getChartGuide(index);
  const names = Object.keys(chartCardSizes);
  assert.deepEqual(overview.cards.map(({ name }) => name).sort(), names);
  assert.deepEqual(
    Object.values(index.components)
      .filter(({ category }) => category === 'Charts')
      .map(({ name }) => name)
      .sort(),
    names,
  );
  for (const { name, sizes, chooseWhen } of overview.cards) {
    const component = index.components[name];
    const sourceDir = `packages/ui-kit/src/components/Charts/ChartCards/${name}`;
    assert.equal(component.group, 'components', name);
    assert.equal(component.folderName, name);
    assert.equal(component.importPath, '@daisforge/ui', name);
    assert.equal(component.sourceFile, `${sourceDir}/${name}.tsx`, name);
    assert.deepEqual([...sizes].sort(), chartCardSizes[name], name);
    assert.ok(chooseWhen?.trim(), name);
    assert.equal(chooseWhen, component.chooseWhen, name);

    const { props, propsTypeName } = getComponentProps(index, { name });
    for (const field of [
      'className',
      'size',
      'action',
      'headerSelect',
      'periodLabel',
      'accent',
      'valueDigits',
      'loadState',
      'onRetry',
    ]) {
      assert.equal(
        props.find((prop) => prop.name === field)?.required,
        false,
        `${name}.${field}`,
      );
    }
    for (const field of ['cardGlow', 'cardRadius']) {
      assert.ok(!props.some((prop) => prop.name === field), `${name}.${field}`);
    }
    assert.equal(propsTypeName, `${name}InputProps`);
    const type = index.types[propsTypeName];
    assert.equal(type?.importPath, '@daisforge/ui', name);
    assert.equal(type.sourceFile, `${sourceDir}/types.ts`, name);

    const { titles } = getComponentExamples(index, { name });
    assert.deepEqual(titles, getComponent(index, { name }).exampleTitles);
    assert.equal(
      new Set(titles.map((title) => title.toLowerCase())).size,
      titles.length,
      name,
    );
  }
  for (const name of [
    'AreaChart',
    'BarChart',
    'ComposedChart',
    'LineChart',
    'PieChart',
    'ScatterChart',
  ]) {
    assert.equal(index.components[name], undefined, name);
  }
});

test('режимы карточек совпадают с фичами и отдают готовый JSX и типы', () => {
  const { cards } = getChartGuide(index);
  const expectedModes = {
    AreaPlanCard: ['gap', 'pace'],
    TrendCard: ['change', 'ends', 'forecast', 'pair', 'scale'],
  };
  for (const { name, modes } of cards) {
    const chart = index.components[name];
    const features = index.features.filter(
      ({ component }) => component === name,
    );
    if (!modes) {
      assert.equal(expectedModes[name], undefined, name);
      assert.equal(chart.chartModes.prop, undefined, name);
      assert.equal(chart.chartModes.modes.length, 1, name);
      assert.equal(features.length, 0, name);
      const response = getChartGuide(index, { card: name });
      assert.match(response.example.code, new RegExp(`<${name}\\b`), name);
      assert.equal(
        chart.examples.find(({ type }) => type === 'full-code')?.code,
        response.example.code,
        name,
      );
      continue;
    }
    assert.deepEqual([...modes].sort(), expectedModes[name], name);
    assert.equal(chart.chartModes.prop, 'variant', name);
    assert.deepEqual(
      features.map(({ feature }) => feature).sort(),
      [...modes].sort(),
      name,
    );
    for (const mode of modes) {
      const label = `${name}/${mode}`;
      const response = getChartGuide(index, { card: name, mode });
      const { example, props, types } = response;
      const variant = props.find((prop) => prop.name === 'variant');
      const data = props.find((prop) => prop.name === 'data');
      assert.equal(variant?.type, JSON.stringify(mode), label);
      assert.equal(variant?.required, true, label);
      assert.equal(data?.required, true, label);
      assert.ok(types[data.type], label);
      assert.ok(
        Object.values(types).every((definition) => definition.trim()),
        label,
      );
      const feature = getFeatureExamples(index, {
        component: name,
        feature: mode,
        title: example.title,
      });
      assert.equal(feature.example.type, 'full-code', label);
      assert.equal(example.code, feature.example.code, label);
      assert.match(example.code, new RegExp(`<${name}\\b`), label);
      assert.ok(example.code.includes(`variant="${mode}"`), label);
      assert.match(example.code, /from ['"]@daisforge\/ui['"]/u, label);
      assert.ok(response.notes.length > 0, label);
    }
  }

  const pair = getChartGuide(index, { card: 'TrendCard', mode: 'pair' });
  assert.match(pair.types.TrendPairData, /TrendPairPoint/u);
  assert.ok(
    pair.types.TrendPairPoint,
    'В ответе нет типа точки, на который ссылается TrendPairData',
  );
  assert.equal(pair.types.ChartCardAccent, undefined);
});

test('руководства описывают только доступные карточки и режимы и помещаются в бюджет', () => {
  const response = getChartGuide(index);
  const { selection, grid, cards } = response;
  const byName = new Map(cards.map((card) => [card.name, card]));
  const sections = selection.split(/(?=^#{2,6} )/mu).flatMap((section) => {
    const name = /^#{2,6} [^\n]*\b([A-Z]\w+Card)\b/u.exec(section)?.[1];
    if (!name) return [];
    const modes = [
      ...section.matchAll(/^- \*\*[^*\r\n]+\*\* \(\x60(\w+)\x60\)/gmu),
    ].map((match) => match[1]);
    return [[name, modes.sort()]];
  });
  const expectedSections = cards.map(({ name, modes = [] }) => [
    name,
    [...modes].sort(),
  ]);
  assert.deepEqual(sections.sort(), expectedSections.sort());
  const { commonProps } = getChartGuide(index, { section: 'common' });
  for (const guide of [selection, grid, commonProps]) {
    const references = [...guide.matchAll(/\b([A-Z]\w+Card)\b/gu)];
    assert.ok(references.length > 0);
    for (const [, name] of references) assert.ok(byName.has(name), name);
  }

  const json = JSON.stringify(response, null, 2);
  assert.ok(
    json.length <= 20_000,
    `Обзор: ${json.length} символов, лимит 20 000`,
  );
  assert.ok(
    json.length <= RESPONSE_BUDGET_CHARS * 0.9,
    'Нужен запас в 10% бюджета для гайдов',
  );
  assert.deepEqual(
    JSON.parse(toToolResult(response).content[0].text),
    JSON.parse(json),
  );
});

test('размеры в grid.md совпадают с типами карточек', () => {
  const { grid, cards } = getChartGuide(index);
  const section = grid
    .split(/^## /mu)
    .find((part) => part.split(/\r?\n/u, 1)[0] === 'Размеры карточек');
  assert.ok(section, 'В grid.md отсутствует раздел «Размеры карточек»');
  const rows = section
    .split(/\r?\n/u)
    .filter((line) => line.startsWith('|'))
    .slice(2);
  const sizesByCard = new Map();
  for (const row of rows) {
    const [, names, sizes] = row.split('|').map((cell) => cell.trim());
    assert.ok(names && sizes, row);
    for (const name of names.split(', ')) {
      assert.ok(!sizesByCard.has(name), `${name} встречается в таблице дважды`);
      sizesByCard.set(name, sizes.toLowerCase().split(', ').sort());
    }
  }
  assert.deepEqual(
    [...sizesByCard.keys()].sort(),
    cards.map(({ name }) => name).sort(),
  );
  for (const { name, sizes } of cards) {
    assert.deepEqual(sizesByCard.get(name), [...sizes].sort(), name);
  }
});

test('grid.md режется на 6 частей для focus-layout.mdx', () => {
  const { grid } = getChartGuide(index);
  // focus-layout.mdx деструктурирует ровно шесть частей руководства.
  assert.equal(
    grid.split(/(?=^### |^## Если состав экрана отличается)/m).length,
    6,
  );
});

test('ответы руководства по карточкам и режимам помещаются в бюджет', () => {
  const { cards } = getChartGuide(index);
  const limit = RESPONSE_BUDGET_CHARS * 0.9;
  for (const { name, modes } of cards) {
    for (const mode of [undefined, ...(modes ?? [])]) {
      const response = getChartGuide(index, { card: name, mode });
      const size = JSON.stringify(response, null, 2).length;
      const label = mode ? `${name}/${mode}` : name;
      assert.ok(size <= limit, `${label}: ${size} символов, лимит ${limit}`);
      // Карточка с режимами без mode отдаёт выбор режима, а не API.
      if (response.props) assert.ok(response.commonBrief?.trim(), label);
    }
  }
});

test('настройки карточек и правила текста помещаются в бюджет ответа', () => {
  const common = getChartGuide(index, { section: 'common' });
  assert.equal(common.commonProps, index.charts.commonPropsGuide);
  const size = JSON.stringify(common, null, 2).length;
  const limit = RESPONSE_BUDGET_CHARS * 0.9;
  assert.ok(size <= limit, `${size} символов, лимит ${limit}`);
  if (common.textRules) {
    assert.doesNotMatch(common.textRules.text, /\{\{|</u);
  }
});

test('общий раздел поддерживает индекс без новых полей руководства', () => {
  const dataVersionNotice = 'Используется прежний индекс';
  const { selectionGuide, gridGuide, searchTerms } = index.charts;
  const legacyIndex = {
    ...index,
    charts: { selectionGuide, gridGuide, searchTerms },
    dataVersionNotice,
  };
  assert.deepEqual(getChartGuide(legacyIndex, { section: 'common' }), {
    commonProps: '',
    dataVersionNotice,
  });
});

test('MCP сохраняет вложенную папку TrendCard и корневой импорт публичного типа', () => {
  const project = getProject();
  const source = (name) =>
    project
      .getSourceFileOrThrow(
        `${UI_KIT_SRC}/components/Charts/ChartCards/${name}/types.ts`,
      )
      .getFilePath();

  const trendSource = source('TrendCard');
  assert.deepEqual(deriveGroupAndFolder(trendSource), {
    group: 'components',
    folderName: 'TrendCard',
    sourceDir: 'components/Charts/ChartCards/TrendCard',
  });
  assert.equal(
    resolveTypeImport('TrendCardSize', trendSource).importPath,
    '@daisforge/ui',
  );
  assert.equal(
    resolveTypeImport('TrendCardSize', source('AreaPlanCard')).internal,
    true,
  );
});

test('MCP указывает корневой импорт общих типов карточек', () => {
  for (const name of [
    'AreaPlanCardOptions',
    'BaseCompositionCardProps',
    'ChartCardAction',
    'ChartCardBaseProps',
    'ChartCardLoadOptions',
    'ChartCardPendingState',
    'ChartCardPropsWithLoadState',
    'ChartPeriodSelectProps',
    'TrendCardOptions',
  ]) {
    const result = getType(index, { name });
    assert.equal(result.importPath, '@daisforge/ui', name);
    assert.equal(result.internal, undefined, name);
  }
});

test('пример прогноза по заголовку использует переданные прогнозные значения', () => {
  const component = 'TrendCard';
  const response = getFeatureExamples(index, {
    component,
    feature: 'forecast',
    title: 'Факт и прогноз пунктиром',
  });
  assert.equal(response.error, undefined);
  assert.match(response.example.code, /forecastMode:\s*['"]provided['"]/);
});

test('InputProps карточек экспортируются из корня и не помечены внутренними', () => {
  for (const name of ['TrendCard', 'AreaPlanCard']) {
    const inputType = getType(index, { name: `${name}InputProps` });
    assert.equal(inputType.error, undefined);
    assert.equal(inputType.importPath, '@daisforge/ui');
    assert.equal(inputType.internal, undefined);
    assert.match(inputType.definition, /ChartCardPropsWithLoadState/);
  }
});

test('каталог не предлагает непубличный DataEditor и классы движка Canvas', () => {
  [
    'DataEditor',
    'CanvasNode',
    'CanvasText',
    'CanvasContainer',
    'CanvasAvatar',
  ].forEach((name) => assert.equal(index.components[name], undefined, name));
});

// Провайдер лежит вне папок компонентов, его путь задан в discoverComponents
// вручную: после переноса папки карточка пропала бы без ошибки.
test('каталог содержит PlatformNavigationProvider из utils', () => {
  const provider = index.components.PlatformNavigationProvider;
  assert.ok(provider, 'проверьте путь провайдера в discoverComponents');
  assert.equal(provider.group, 'utils');
  assert.equal(provider.folderName, 'platformNavigation');
  assert.equal(provider.importPath, '@daisforge/ui');
  assert.equal(
    provider.sourceFile,
    'packages/ui-kit/src/utils/platformNavigation/PlatformNavigationProvider.tsx',
  );
  assert.equal(provider.category, 'Utils');
  assert.ok(provider.minimalUsage?.includes('<PlatformNavigationProvider'));
});

test('Canvas сохраняет публичный импорт и типизированные JSX-части', () => {
  const canvas = getComponent(index, { name: 'Canvas' });
  assert.equal(canvas.apiKind, 'namespace');
  assert.match(
    canvas.importStatement,
    /@daisforge\/ui\/components\/TableCanvas/,
  );
  ['Text', 'Button', 'Container', 'Avatar', 'Mark'].forEach((part) =>
    assert.ok(canvas.compoundParts.includes(part), part),
  );
  assert.match(canvas.minimalUsage, /<Canvas\.Container/);
  assert.ok(props('Canvas', 'Text').some((prop) => prop.name === 'children'));
  assert.ok(props('Canvas', 'Button').some((prop) => prop.name === 'onClick'));
  assert.deepEqual(props('Canvas'), []);
});

test('TableContract получает собственный inline-контракт вместо пропсов кнопки', () => {
  const fields = props('TableContract');
  assert.equal(fields.find((prop) => prop.name === 'fetcher')?.required, true);
  assert.ok(fields.some((prop) => prop.name === 'onRowMutationError'));
  assert.ok(!fields.some((prop) => prop.name === 'as'));
});

test('footer не наследует управление модальным окном', () => {
  const footer = index.components.ModalDFConfirmationFooter;
  assert.equal(footer.atomicBase, undefined);
  assert.ok(props(footer.name).some((prop) => prop.name === 'rightBlock'));
  ['opened', 'closeOnEsc', 'focusTrapSelectors'].forEach((name) =>
    assert.ok(!props(footer.name).some((prop) => prop.name === name), name),
  );
});

test('поля react-hook-form сохраняют обязательный name в ответе MCP', () => {
  const forms = [
    'FormAutocomplete',
    'FormCheckbox',
    'FormCombobox',
    'FormDatePicker',
    'FormDatePickerRange',
    'FormMask',
    'FormNumberFormat',
    'FormRadioGroup',
    'FormSegmentGroup',
    'FormSelect',
    'FormSwitch',
    'FormTextArea',
    'FormTextField',
  ];
  for (const name of forms) {
    const prop = props(name).find((field) => field.name === 'name');
    assert.equal(prop?.required, true, `${name}.name`);
  }
});

test('публичные props SDDS из документации сохраняются, даже если совпадают с DOM', () => {
  const expected = {
    Button: ['disabled'],
    IconButton: ['disabled'],
    Tabs: ['disabled'],
    TextField: ['label', 'placeholder', 'required', 'readOnly'],
    Checkbox: ['checked', 'value', 'name'],
    Radiobox: ['checked', 'value', 'name'],
    Select: ['label', 'placeholder'],
    Combobox: ['label', 'placeholder'],
    DatePicker: ['label', 'placeholder'],
    Autocomplete: ['label'],
    Dropdown: ['disabled'],
    Drawer: ['width', 'height'],
    Note: ['width', 'height'],
    Tour: ['open'],
    Avatar: ['name'],
  };
  for (const [component, names] of Object.entries(expected)) {
    const fields = props(component);
    for (const name of names) {
      const field = fields.find((prop) => prop.name === name);
      assert.equal(field?.required, false, `${component}.${name}`);
      assert.equal(field.inheritedFrom, component, `${component}.${name}`);
      assert.notEqual(field.type, 'unknown', `${component}.${name}`);
    }
  }
  assert.match(
    props('TextField').find((field) => field.name === 'placeholder')
      .description,
    /[А-Яа-яЁё]/,
  );
});

test('styled Box сохраняет необязательные CSS-пропсы', () => {
  const fields = props('Box');
  ['background', 'padding', '$css'].forEach((name) =>
    assert.equal(
      fields.find((prop) => prop.name === name)?.required,
      false,
      name,
    ),
  );
});

test('индекс сохраняет документацию, generic-API и обязательные пропсы таблицы', () => {
  assert.deepEqual(checkIndexCompleteness(index).failures, []);
  assert.ok(
    props('TableCanvas').some((prop) => prop.name === 'rows' && prop.required),
  );
  assert.ok(
    props('TableCanvas').some(
      (prop) => prop.name === 'columnConfig' && prop.required,
    ),
  );
  assert.ok(index.components.FormTextField);
  assert.ok(
    index.features.some(
      (feature) =>
        feature.component === 'TableCanvas' && feature.feature === 'Editing',
    ),
  );
});

test('парсер не теряет диагностики вне пробника и продолжения сообщений', () => {
  const errors = parseTscOutput(
    'src/other.ts(3,2): error TS2322: broken\n  Details\nerror TS18003: config failure\n',
  );
  assert.equal(errors.length, 2);
  assert.equal(errors[0].message, 'broken\n  Details');
  assert.equal(errors[1].code, 'TS18003');
});

test('ошибка запуска или нераспознанный отказ компилятора не дают зелёный статус', () => {
  assert.equal(assessDiagnostics([], null, 'ENOENT').ok, false);
  assert.equal(assessDiagnostics([], 1).ok, false);
  assert.equal(assessDiagnostics([], 0).ok, true);
});

test('пробник проверяет импорт даже у компонента без пропсов', () => {
  const result = generateProbe({
    Empty: { name: 'Empty', importPath: '@daisforge/ui', props: [] },
  });
  assert.equal(result.coveredComponents, 1);
  assert.match(result.code, /import \{ Empty as/);
});

test(
  'валидатор ловит подмены импорта, типа, required и потерю полей, включая открытые контракты',
  { timeout: 300_000 },
  () => {
    // Сначала oracle обязан принять настоящий индекс: иначе общий ложный отказ
    // мог бы замаскировать отсутствие проверки конкретной подмены.
    assert.deepEqual(auditContracts(index).issues, []);
    const broken = structuredClone(index);
    broken.components.MissingMcpExport = {
      ...broken.components.TableContract,
      name: 'MissingMcpExport',
      importPath: '@daisforge/ui',
      props: [],
    };
    broken.components.TableContract.props.push({
      name: 'nonexistentMcpProp',
      type: 'string',
      required: false,
      description: '',
    });
    const fetcher = broken.components.TableContract.props.find(
      (prop) => prop.name === 'fetcher',
    );
    assert.ok(fetcher);
    fetcher.required = false;
    broken.components.Canvas.compoundParts =
      broken.components.Canvas.compoundParts.filter(
        (part) => part.name !== 'Image',
      );
    broken.components.Canvas.compoundParts.push({
      name: 'MissingMcpPart',
      props: [],
    });
    broken.components.TableContract.props =
      broken.components.TableContract.props.filter(
        (p) => p.name !== 'stylesBeforeLoad',
      );
    broken.components.FormTextField.props =
      broken.components.FormTextField.props.filter((p) => p.name !== 'name');
    broken.components.Button.inheritedProps =
      broken.components.Button.inheritedProps.filter(
        (p) => p.name !== 'disabled',
      );
    fetcher.type = 'number';
    const chips = broken.components.AnalyticalWidget.compoundParts.find(
      (p) => p.name === 'Chips',
    );
    chips.props = chips.props.filter((p) => p.name !== 'chips');
    chips.props.find((p) => p.name === 'opened').required = false;
    broken.components.DrawerDF.compoundParts
      .find((p) => p.name === 'Content')
      .props.find((p) => p.name === 'fixedWidth').type = 'number';
    broken.components.DrawerDF.compoundParts
      .find((p) => p.name === 'Content')
      .props.push({
        name: 'inventedOpenProp',
        type: 'string',
        required: false,
        description: '',
      });
    const report = validateIndex(broken);
    assert.equal(report.compilerFailure, undefined, report.compilerFailure);
    assert.equal(report.ok, false);
    for (const [component, part, prop, kind] of [
      ['Canvas', 'Image', undefined, 'contract'],
      ['FormTextField', undefined, 'name', 'missing-prop'],
      ['Button', undefined, 'disabled', 'missing-prop'],
      ['TableContract', undefined, 'stylesBeforeLoad', 'missing-prop'],
      ['TableContract', undefined, 'fetcher', 'type'],
      ['DrawerDF', 'Content', 'inventedOpenProp', 'unexpected-prop'],
      ['AnalyticalWidget', 'Chips', 'chips', 'missing-prop'],
      ['AnalyticalWidget', 'Chips', 'opened', 'required'],
      ['DrawerDF', 'Content', 'fixedWidth', 'type'],
    ]) {
      assert.ok(
        report.errors.some(
          (e) =>
            e.check?.component === component &&
            e.check?.part === part &&
            e.check?.prop === prop &&
            e.check?.kind === kind,
        ),
        `${component}.${part ?? ''}.${prop}: ${kind}`,
      );
    }
    assert.ok(
      report.errors.some(
        (error) =>
          error.check?.kind === 'import' &&
          error.check.component === 'MissingMcpExport',
      ),
    );
    assert.ok(
      report.errors.some(
        (error) =>
          error.check?.kind === 'exists' &&
          error.check.prop === 'nonexistentMcpProp',
      ),
    );
    assert.ok(
      report.errors.some(
        (error) =>
          error.check?.kind === 'required' && error.check.prop === 'fetcher',
      ),
    );
    assert.ok(
      report.errors.some((error) => error.check?.part === 'MissingMcpPart'),
    );
  },
);

test('одноимённый экспорт не подменяет другую compound-часть', () => {
  const direct = index.components.FiltersActionsDotsIconButton;
  assert.equal(direct.compoundPartOf, undefined);
  assert.ok(
    !props(direct.name).some((prop) => prop.name === 'iconOrientation'),
  );
  assert.ok(
    props('FiltersActions', 'DotsIconButton').some(
      (prop) => prop.name === 'iconOrientation',
    ),
  );
});

test('новый открытый контракт не становится автоматическим исключением', () => {
  const diagnostic = {
    code: 'TS2344',
    message: 'false',
    check: { kind: 'open-contract', component: 'NewUnknownComponent' },
  };
  assert.equal(assessDiagnostics([diagnostic], 2).ok, false);
});

test('Canvas.icon не выдаётся за JSX-компонент', () => {
  assert.ok(
    !index.components.Canvas.compoundParts.some((part) => part.name === 'icon'),
  );
});

test('minimalUsage рендерится без родителя: даты, кортежи и обёртки', () => {
  const usage = (name) => index.components[name].minimalUsage;
  // `{}` вместо даты роняет календарь на value.getTime().
  assert.match(usage('CalendarBase'), /value=\{new Date\(\)\}/);
  assert.match(
    usage('CalendarBaseRange'),
    /value=\{\[new Date\(\), new Date\(\)\]\}/,
  );
  // Элемент сегмента без SegmentProvider бросает ошибку контекста.
  assert.match(usage('SegmentItem'), /^<SegmentProvider[\s\S]*<SegmentItem /);
  assert.match(usage('StoriesPreview'), /^<Stories>/);
  // Строка вместо ReactElement роняет Tooltip beta на target.props.
  assert.match(usage('TooltipBeta'), /target=\{<span>Контент<\/span>\}/);
});

test('индекс не принимает реэкспорт типа за компонент', () => {
  // export type { TextCellEntry as TextCellEntryType }
  assert.equal(index.components.TextCellEntryType, undefined);
  assert.ok(index.components.TextCellEntry);
  assert.equal(index.components.TableGlideInstance.role, 'internal');
});

test('Segment открывает группу и объясняет выбор через провайдер', () => {
  const group = getComponent(index, { name: 'Segment' });
  assert.equal(group.name, 'SegmentGroup');
  assert.match(group.chooseWhen, /SegmentProvider/);
  assert.match(group.gotchas.join(' '), /hasBackground.*белой/u);
  assert.doesNotMatch(group.chooseWhen, /value\/onChange/);
  assert.deepEqual(props('segment'), props('SegmentGroup'));
  for (const name of [
    'Segment',
    'SegmentGroup',
    'SegmentItem',
    'SegmentProvider',
  ]) {
    const card = getComponent(index, { name });
    assert.match(card.minimalUsage, /<SegmentGroup hasBackground/);
    assert.match(card.minimalUsage, /<SegmentItem [^>]*view="secondary"/);
    const { example, titles } = getComponentExamples(index, { name });
    assert.match(example.code, /selected=\{\[section\]\}/);
    assert.match(example.code, /onChangeSelected=\{setSection\}/);
    assert.equal(example.code.match(/view="secondary"/g)?.length, 2);
    assert.match(example.code, /<SegmentGroup hasBackground/);
    const withoutBackground = getComponentExamples(index, {
      name,
      title: titles[1],
    });
    assert.equal(
      withoutBackground.example.exportName,
      'SegmentWithoutBackground',
    );
    assert.doesNotMatch(withoutBackground.example.code, /hasBackground/);
  }
});

test('FiltersActions рекомендует белый выбор в подсказке и примерах с сегментами', () => {
  const name = 'FiltersActions';
  const { gotchas, minimalUsage } = getComponent(index, { name });
  assert.match(
    minimalUsage,
    /<SegmentProvider[\s\S]*<FiltersActions\s+mainBlock=/u,
  );
  assert.match(minimalUsage, /<SegmentGroup hasBackground/u);
  assert.match(
    minimalUsage,
    /<FiltersActions\.SegmentItem [^>]*view="secondary"/u,
  );
  assert.match(gotchas.join(' '), /view="secondary"/);
  assert.match(gotchas.join(' '), /hasBackground/);
  const view = props(name, 'SegmentItem').find((p) => p.name === 'view');
  const wrapper = getProject()
    .getSourceFileOrThrow(
      `${UI_KIT_SRC}/layouts/FiltersActions/components/Segments.tsx`,
    )
    .getVariableDeclarationOrThrow('FiltersActionsSegmentItem');
  const defaultView = wrapper.getText().match(/\bview:\s*['"](\w+)['"]/u);
  assert.ok(defaultView, 'Нет значения view в attrs обёртки');
  assert.equal(view.default, `'${defaultView[1]}'`);
  assert.match(view.description, /view="secondary"/);
  const { titles } = getComponentExamples(index, { name });
  const segments = titles.flatMap((title) => {
    const { example } = getComponentExamples(index, { name, title });
    assert.doesNotMatch(
      example.code,
      /\[meta-info\]|DemoKnowledgeProvider/u,
      title,
    );
    return example.code.match(/<FiltersActions\.SegmentItem\b[^>]*>/g) ?? [];
  });
  assert.ok(segments.length >= 2);
  for (const segment of segments) assert.match(segment, /view="secondary"/);
});

test('MCP отдаёт обе панели FiltersActions вместе с провайдером сегментов', () => {
  for (const title of ['FilterActionsStory', 'SimpleFiltersActionsStory']) {
    const { example } = getComponentExamples(index, {
      name: 'FiltersActions',
      title,
    });
    const { code } = example;
    assert.doesNotMatch(code, /обрезано/u, title);
    assert.match(code, /<SegmentGroup hasBackground/u, title);
    assert.match(
      code,
      /<SegmentProvider\b[\s\S]*<SegmentGroup\b[\s\S]*<FiltersActions\.SegmentItem\b[\s\S]*<\/SegmentGroup>[\s\S]*<\/SegmentProvider>/u,
      title,
    );
    assert.ok(
      code.match(/<FiltersActions\.SegmentItem\b/gu)?.length >= 2,
      title,
    );
  }
});

test('пример без адаптивности связывает поиск с чипами и сбросом', () => {
  const { example } = getComponentExamples(index, {
    name: 'FiltersActions',
    title: 'SimpleFiltersActionsStory',
  });
  assert.match(example.code, /useFiltersList\(/u);
  assert.match(example.code, /<FiltersActions\.ListOfFilters\b/u);
  assert.match(example.code, /clearAll=\{clearAll\}/u);
  assert.match(example.code, /chipPresentation="compact"/u);
});

test('MCP отдаёт код кнопки «Полезно знать» в FiltersActions', () => {
  const { example } = getComponentExamples(index, {
    name: 'FiltersActions',
    title: 'WithUsefulKnowledge',
  });
  assert.match(example.code, /<FiltersActions\.UsefulKnowledgeButton\b/u);
  assert.match(example.code, /contentId="my-tasks-list"/u);
  assert.match(example.code, /EventBusProvider/u);
});

test('SegmentItem указывает значение view по умолчанию из темы SDDS', () => {
  const view = props('SegmentItem').find((p) => p.name === 'view');
  assert.match(view.type, /"secondary"/);
  assert.match(view.type, /"none"/);
  assert.equal(view.default, "'none'");
  assert.match(view.description, /view="secondary"/);
});
