import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

import {
  deriveGroupAndFolder,
  resolveTypeImport,
} from '../dist/indexer/resolveImportPath.js';
import { getProject, UI_KIT_SRC } from '../dist/indexer/tsProject.js';
import { getComponent } from '../dist/tools/getComponent.js';
import { getComponentExamples } from '../dist/tools/getComponentExamples.js';
import { getComponentProps } from '../dist/tools/getComponentProps.js';
import { getDocumentation } from '../dist/tools/getDocumentation.js';
import { getFeatureExamples } from '../dist/tools/getFeatureExamples.js';
import { getType } from '../dist/tools/getType.js';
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

test('MCP индексирует базовые графики и карточки из папки Charts', () => {
  const { components } = JSON.parse(
    fs.readFileSync(
      new URL(
        '../../../generators/meta-info/config/meta-config.json',
        import.meta.url,
      ),
      'utf8',
    ),
  );
  const charts = components.filter(({ category }) =>
    category?.startsWith('Графики/'),
  );
  assert.ok(charts.length);
  for (const { name, category } of charts) {
    const component = index.components[name];
    assert.equal(component?.group, 'components', name);
    assert.equal(component.folderName, name);
    assert.equal(component.importPath, '@daisforge/ui', name);
    const sourceDir = path.posix.dirname(component.sourceFile);
    assert.ok(
      sourceDir.startsWith('packages/ui-kit/src/components/Charts/'),
      name,
    );
    assert.equal(component.sourceFile, `${sourceDir}/${name}.tsx`);

    if (category === 'Графики/Аналитические шаблоны') {
      const { props, propsTypeName, propVariants } = getComponentProps(index, {
        name,
      });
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
        assert.ok(
          !props.some((prop) => prop.name === field),
          `${name}.${field}`,
        );
      }
      assert.equal(propsTypeName, `${name}InputProps`);
      const type = index.types[propsTypeName];
      assert.equal(type?.importPath, '@daisforge/ui', name);
      assert.equal(type.sourceFile, `${sourceDir}/types.ts`);
      assert.ok(propVariants?.length, name);
    } else {
      const { titles } = getComponentExamples(index, { name });
      assert.deepEqual(titles, getComponent(index, { name }).exampleTitles);
      assert.equal(
        new Set(titles.map((title) => title.toLowerCase())).size,
        titles.length,
      );
      for (const [ordinal, title] of titles.entries()) {
        const { example } = getComponentExamples(index, { name, title });
        assert.deepEqual(example, component.examples[ordinal], title);
        if (example.type === 'usage') {
          assert.doesNotMatch(example.sourceFile, /\\/);
          assert.ok(
            fs.existsSync(
              new URL(`../../../${example.sourceFile}`, import.meta.url),
            ),
          );
        }
      }
      const examples = component.examples.map(({ code }) => code);
      assert.ok(
        [component.docs, ...examples]
          .join('\n')
          .includes(sourceDir.replace('packages/ui-kit/src', '@daisforge/ui')),
        name,
      );
    }
  }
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

test('выбор аналитического шаблона доступен отдельной страницей MCP', () => {
  const name = 'Графики/Аналитические шаблоны/Docs';
  assert.ok(getDocumentation(index).pages.includes(name));
  let page = getDocumentation(index, { name });
  let content = page.text;
  while (page.nextOffset !== undefined) {
    page = getDocumentation(index, { name, offset: page.nextOffset });
    content += page.text;
  }
  assert.match(content, /selectedPeriodId/);

  const { storybookUrl } = index.guides.pages[name];
  const paths = Array.from(content.matchAll(/\]\(([^)]+)\)/g), ([, href]) => {
    const path = new URL(href, storybookUrl).searchParams.get('path') ?? '';
    assert.match(
      path,
      /^\/(?:docs|story)\/графики-аналитические-шаблоны-/u,
      href,
    );
    return path;
  });
  for (const component of [
    'TrendCard',
    'PeriodPlanCard',
    'AreaPlanCard',
    'DonutCard',
    'ShareBarsCard',
    'TreemapCard',
    'KpiCard',
  ]) {
    const suffix = `-${component.toLowerCase()}--docs`;
    assert.ok(
      paths.some((path) => path.startsWith('/docs/') && path.endsWith(suffix)),
      component,
    );
    assert.ok(getDocumentation(index, { name: component }).text, component);
  }
});

test('варианты TrendCard возвращают автономные примеры, прогноз доступен по заголовку', () => {
  const component = 'TrendCard';
  for (const feature of ['pair', 'ends', 'forecast', 'scale', 'change']) {
    const response = getFeatureExamples(index, { component, feature });
    assert.equal(response.error, undefined);
    assert.equal(response.titles.length, 1, feature);
    assert.match(response.example.code, /from ['"]@daisforge\/ui['"]/, feature);
    assert.ok(response.example.code.includes(`variant="${feature}"`), feature);
  }
  const response = getFeatureExamples(index, {
    component,
    feature: 'forecast',
    title: 'Факт и прогноз пунктиром',
  });
  assert.equal(response.error, undefined);
  assert.match(response.example.code, /forecastMode:\s*['"]provided['"]/);
});

test('TrendCard и AreaPlanCard сохраняют связь варианта, данных и состояния загрузки', () => {
  for (const [name, mappings] of [
    [
      'TrendCard',
      [
        ['"pair"', 'TrendPairData'],
        ['"ends"', 'TrendEndLabelsData'],
        ['"forecast"', 'TrendForecastData'],
        ['"change"', 'TrendCalendarData'],
        ['"scale"', 'TrendCalendarData'],
      ],
    ],
    [
      'AreaPlanCard',
      [
        ['"gap"', 'GapAreaData'],
        ['"pace"', 'PaceAreaData'],
      ],
    ],
  ]) {
    const result = getComponentProps(index, { name });
    const variants = result.propVariants;
    assert.ok(variants, name);
    assert.equal(variants.length, 2 * mappings.length + 1, name);
    assert.ok(
      result.props.some((prop) => prop.name === 'data' && !prop.required),
    );
    for (const [variant, data] of mappings) {
      assert.ok(
        variants.some(
          (branch) =>
            branch.includes(`data: ${data};`) &&
            branch.includes(`variant: ${variant}`) &&
            branch.includes('loadState?: ChartCardLoadState'),
        ),
        `${name} ${variant}: обязательные данные`,
      );
      assert.ok(
        variants.some(
          (branch) =>
            branch.includes(`data?: ${data} | undefined;`) &&
            branch.includes(`variant?: ${variant} | undefined`) &&
            branch.includes('loadState: "error" | "loading"'),
        ),
        `${name} ${variant}: данные при загрузке или ошибке`,
      );
    }
    assert.ok(
      variants.some(
        (branch) =>
          branch.includes('data?: undefined;') &&
          branch.includes('loadState: "error" | "loading"'),
      ),
      `${name}: загрузка или ошибка без данных`,
    );
    assert.ok(variants.every((branch) => !branch.includes('size')));
    const exclusiveField =
      name === 'TrendCard' ? 'currentMonth' : 'wholeDeviation';
    const allowedVariants =
      name === 'TrendCard' ? ['"change"', '"scale"'] : ['"pace"'];
    const exclusiveBranches = variants.filter((branch) =>
      branch.includes(exclusiveField),
    );
    assert.equal(exclusiveBranches.length, 2 * allowedVariants.length, name);
    for (const variant of allowedVariants) {
      assert.equal(
        exclusiveBranches.filter((branch) => branch.includes(variant)).length,
        2,
        `${name} ${variant}: ${exclusiveField} есть в готовом состоянии и при загрузке`,
      );
    }
    assert.deepEqual(result.documentation, {
      tool: 'get_documentation',
      arguments: { name, section: 'api' },
    });

    const inputType = getType(index, { name: `${name}InputProps` });
    assert.equal(inputType.error, undefined);
    assert.equal(inputType.importPath, '@daisforge/ui');
    assert.equal(inputType.internal, undefined);
    assert.match(inputType.definition, /ChartCardPropsWithLoadState/);
    assert.deepEqual(inputType.documentation, result.documentation);
    assert.ok(
      getDocumentation(index, result.documentation.arguments).text.includes(
        `### ${name}InputProps`,
      ),
    );
  }
});

test('MCP сохраняет обычный ответ для компонента без ветвления', () => {
  const result = getComponentProps(index, { name: 'DrawerDF' });
  assert.equal(result.propVariants, undefined);
  assert.equal(result.documentation, undefined);
  assert.ok(result.props.some((prop) => prop.name === 'opened'));
});

test('пропуск объёмных ветвей Select явно отмечен и сохраняет плоские пропсы', () => {
  const result = getComponentProps(index, { name: 'Select' });
  assert.equal(result.propVariantsOmitted, true);
  assert.equal(result.propVariants, undefined);
  assert.match(result.warning, /Сочетания полей не раскрыты/);
  assert.match(result.warning, /JSX-сигнатурах Select из "@daisforge\/ui"/);
  assert.ok(result.inheritedProps.some((prop) => prop.name === 'label'));
});

test('промах в индексе не выдаётся за непубличный тип', () => {
  const result = getType(index, { name: 'TrendPairDataWithTypo' });
  assert.match(result.error, /TrendPairData/);
  assert.doesNotMatch(result.error, /тип внутренний/);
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

test('MCP возвращает JSON-пример и схему ответа TableContract', () => {
  const name = 'TableContract';
  const storyDir = new URL(
    '../../storybook/src/stories/TableContract/',
    import.meta.url,
  );
  const readJson = (filename) =>
    JSON.parse(fs.readFileSync(new URL(filename, storyDir), 'utf8'));

  let page = getDocumentation(index, { name });
  let content = page.text;
  while (page.nextOffset !== undefined) {
    page = getDocumentation(index, { name, offset: page.nextOffset });
    content += page.text;
  }
  assert.doesNotMatch(content, /<Source[^>]*code=\{JSON\.stringify/);
  const blocks = Array.from(
    content.matchAll(/^```json\n([\s\S]*?)^```$/gm),
    ([, json]) => JSON.parse(json),
  );
  assert.ok(
    blocks.some(
      (value) =>
        JSON.stringify(value) ===
        JSON.stringify(readJson('examples.json').simple),
    ),
  );
  assert.deepEqual(blocks.at(-1), readJson('types.schema.json'));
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
