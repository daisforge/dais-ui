import { Plugin } from 'vite';

import {
  checkChunkPurity,
  checkEntryCycles,
  checkRestrictedImports,
  RestrictedImport,
} from './vite-df-ui-chunks.checks.ts';

const chartGroups = {
  BaseCharts: [
    'AreaChart',
    'BarChart',
    'ComposedChart',
    'LineChart',
    'PieChart',
    'ScatterChart',
  ],
  ChartCards: [
    'AreaPlanCard',
    'DonutCard',
    'KpiCard',
    'PeriodPlanCard',
    'ShareBarsCard',
    'TreemapCard',
    'TrendCard',
  ],
} as const;

const chartComponents = Object.entries(chartGroups).flatMap(([group, names]) =>
  names.map((name) => ({
    name,
    sourceDir: `components/Charts/${group}/${name}/`,
  })),
);

/**
 * modulePaths - должен заканчиваться на / чтобы исключить случайный перехват чужих чанков
 * @example modulePaths='packages/ui-kit/src/components/Table' во время
 * проверок пути будет перехватывать чанки modulePaths='packages/ui-kit/src/components/TableCanvas/'
 * так как проверка путей ведется через includes
 *
 * слэш в конце решает проблему и дает уникальность для каждого modulePath
 * */
export const MANUAL_UIKIT_COMP_CHUNKS = [
  // mixin chunks
  {
    chunkName: 'mixins',
    modulePaths: ['packages/ui-kit/src/mixins/'],
  },
  // components chunks
  // Общие контролы в отдельных чанках позволяют TableCanvas обходиться без
  // CSS старой таблицы. Это работает для ESM с tree shaking и отдельной точки
  // входа TableCanvas в CJS. Корневой index.cjs загружает также старую Table.
  {
    chunkName: 'Combobox',
    modulePaths: ['packages/ui-kit/src/components/Combobox/'],
  },
  {
    chunkName: 'Select',
    modulePaths: ['packages/ui-kit/src/components/Select/'],
  },
  {
    chunkName: 'Switch',
    modulePaths: ['packages/ui-kit/src/components/Switch/'],
  },
  {
    chunkName: 'Table',
    modulePaths: ['packages/ui-kit/src/components/Table/'],
  },
  {
    chunkName: 'TableCanvas',
    modulePaths: ['packages/ui-kit/src/components/TableCanvas/'],
  },
  {
    chunkName: 'TableTabs',
    modulePaths: ['packages/ui-kit/src/components/TableTabs/'],
  },
  {
    // Общий слой констант для TableCanvas и TableTabs. ОТДЕЛЬНЫЙ чанк, чтобы
    // оба брали константы отсюда, а не друг у друга (иначе меж-чанковый цикл).
    chunkName: 'TableCanvasSharedConstants',
    modulePaths: ['packages/ui-kit/src/components/TableCanvasSharedConstants/'],
  },
  {
    // Сгенерированные цвета состояний таблицы берёт и старая Table. Без
    // отдельного чанка Table загружала весь TableGlide вместе с его CSS.
    // Стоит ДО TableGlide: чанк выбирается по первому совпадению пути
    chunkName: 'TableStateColors',
    modulePaths: [
      'packages/ui-kit/src/components/TableGlide/theming/table-colors.generated.ts',
    ],
  },
  {
    chunkName: 'TableGlide',
    modulePaths: ['packages/ui-kit/src/components/TableGlide/'],
  },
  {
    chunkName: 'TableContract',
    modulePaths: ['packages/ui-kit/src/components/TableContract/'],
  },
  {
    chunkName: 'StoriesUtils',
    modulePaths: ['packages/ui-kit/src/components/StoriesUtils/'],
  },
  {
    chunkName: 'Stories',
    modulePaths: ['packages/ui-kit/src/components/Stories/'],
  },
  {
    chunkName: 'Box',
    modulePaths: ['packages/ui-kit/src/components/Box/'],
  },
  {
    chunkName: 'BlockGradientScroll',
    modulePaths: ['packages/ui-kit/src/components/BlockGradientScroll/'],
  },
  {
    chunkName: 'DrawerDF',
    modulePaths: ['packages/ui-kit/src/components/DrawerDF/'],
  },
  {
    chunkName: 'DatePicker',
    modulePaths: ['packages/ui-kit/src/components/DatePicker/'],
  },
  {
    chunkName: 'TimePicker',
    modulePaths: ['packages/ui-kit/src/components/TimePicker/'],
  },
  {
    chunkName: 'ModalDF',
    modulePaths: ['packages/ui-kit/src/components/ModalDF/'],
  },
  {
    chunkName: 'PopoverBeta',
    modulePaths: ['packages/ui-kit/src/components/PopoverBeta/'],
  },
  {
    chunkName: 'PopoverDF',
    modulePaths: ['packages/ui-kit/src/components/PopoverDF/'],
  },
  {
    chunkName: 'ModalDFConfirmation',
    modulePaths: ['packages/ui-kit/src/components/ModalDFConfirmation/'],
  },
  {
    chunkName: 'Popup',
    modulePaths: ['packages/ui-kit/src/components/Popup/'],
  },
  {
    chunkName: 'PopupDF',
    modulePaths: ['packages/ui-kit/src/components/PopupDF/'],
  },
  {
    chunkName: 'Collapse',
    modulePaths: ['packages/ui-kit/src/components/Collapse/'],
  },
  {
    chunkName: 'AiAgentPopover',
    modulePaths: ['packages/ui-kit/src/components/AiAgentPopover/'],
  },
  {
    chunkName: 'AiAgentPopup',
    modulePaths: ['packages/ui-kit/src/components/AiAgentPopup/'],
  },
  {
    chunkName: 'TourWidget',
    modulePaths: ['packages/ui-kit/src/components/TourWidget/'],
  },
  {
    chunkName: 'UsefulKnowledgeButton',
    modulePaths: ['packages/ui-kit/src/components/UsefulKnowledgeButton/'],
  },
  {
    chunkName: 'ApprovalCenter',
    modulePaths: ['packages/ui-kit/src/components/ApprovalCenter/'],
  },
  {
    chunkName: 'EmptyState',
    modulePaths: ['packages/ui-kit/src/components/EmptyState/'],
  },
  {
    chunkName: 'AnalyticalWidget',
    modulePaths: ['packages/ui-kit/src/components/AnalyticalWidget/'],
  },
  ...chartComponents.map(({ name, sourceDir }) => ({
    chunkName: name,
    modulePaths: [`packages/ui-kit/src/${sourceDir}`],
  })),
  {
    chunkName: 'baseChart',
    modulePaths: ['packages/ui-kit/src/components/Charts/shared/ChartFrame/'],
  },
  {
    chunkName: 'cartesianChart',
    modulePaths: [
      'packages/ui-kit/src/components/Charts/model/cartesian/',
      'packages/ui-kit/src/components/Charts/shared/CartesianPlot/',
    ],
  },
  {
    chunkName: 'chartColors',
    modulePaths: ['packages/ui-kit/src/components/Charts/constants/'],
  },
  {
    chunkName: 'chartCardState',
    modulePaths: [
      'packages/ui-kit/src/components/Charts/shared/ChartCardState/',
      'packages/ui-kit/src/components/Charts/model/isChartCardPending.ts',
    ],
  },
  {
    chunkName: 'chartUtils',
    modulePaths: [
      'packages/ui-kit/src/components/Charts/utils/',
      'packages/ui-kit/src/components/Charts/model/getPlanComparisonTone.ts',
    ],
  },
  {
    chunkName: 'chartPresentation',
    modulePaths: [
      'packages/ui-kit/src/components/Charts/shared/styles/',
      'packages/ui-kit/src/components/Charts/shared/PointGlow/',
      'packages/ui-kit/src/components/Charts/shared/useTemplateColors.ts',
      'packages/ui-kit/src/components/Charts/shared/useStretchSize.ts',
      'packages/ui-kit/src/components/Charts/shared/useTextWidth.ts',
      'packages/ui-kit/src/components/Charts/shared/ChartCardArrow.tsx',
    ],
  },
  {
    // Заголовок, бейдж периода и подсказка ДС у обрезанного текста всех карточек.
    chunkName: 'chartCardText',
    modulePaths: ['packages/ui-kit/src/components/Charts/shared/ChartText/'],
  },
  {
    chunkName: 'compositionChart',
    modulePaths: [
      'packages/ui-kit/src/components/Charts/model/composition/',
      'packages/ui-kit/src/components/Charts/shared/CompositionCard/',
    ],
  },
  {
    chunkName: 'chartPeriodSelect',
    modulePaths: [
      'packages/ui-kit/src/components/Charts/shared/ChartPeriodSelect/',
    ],
  },
  {
    chunkName: 'Autocomplete',
    modulePaths: ['packages/ui-kit/src/components/Autocomplete/'],
  },
  {
    chunkName: 'AutocompleteSearch',
    modulePaths: ['packages/ui-kit/src/components/AutocompleteSearch/'],
  },
  {
    chunkName: 'TextArea',
    modulePaths: ['packages/ui-kit/src/components/TextArea/'],
  },
  {
    chunkName: 'TextField',
    modulePaths: ['packages/ui-kit/src/components/TextField/'],
  },
  {
    chunkName: 'Mask',
    modulePaths: ['packages/ui-kit/src/components/Mask/'],
  },
  {
    chunkName: 'NumberFormat',
    modulePaths: ['packages/ui-kit/src/components/NumberFormat/'],
  },
  {
    chunkName: 'NumberFormatAmount',
    modulePaths: ['packages/ui-kit/src/components/NumberFormatAmount/'],
  },

  {
    chunkName: 'ListOfFilters',
    modulePaths: ['packages/ui-kit/src/components/ListOfFilters/'],
  },
  {
    chunkName: 'LeftPanel',
    modulePaths: ['packages/ui-kit/src/components/LeftPanel/'],
  },
  {
    chunkName: 'BlockTitle',
    modulePaths: ['packages/ui-kit/src/components/BlockTitle/'],
  },
  {
    chunkName: 'IconSvgSprite',
    modulePaths: ['packages/ui-kit/src/components/IconSvgSprite/'],
  },
  {
    chunkName: 'SplitView',
    modulePaths: ['packages/ui-kit/src/components/SplitView/'],
  },
  {
    chunkName: 'Widget',
    modulePaths: ['packages/ui-kit/src/components/Widget/'],
  },
  {
    chunkName: 'GridDND',
    modulePaths: ['packages/ui-kit/src/components/GridDND/'],
  },
  {
    chunkName: 'IconButton',
    modulePaths: ['packages/ui-kit/src/components/IconButton/'],
  },
  {
    chunkName: 'PageAlert',
    modulePaths: ['packages/ui-kit/src/components/PageAlert/'],
  },
  {
    chunkName: 'PageLoader',
    modulePaths: ['packages/ui-kit/src/components/PageLoader/'],
  },
  {
    chunkName: 'TypographyWithCollapse',
    modulePaths: ['packages/ui-kit/src/components/TypographyWithCollapse/'],
  },
  // Typography и Tooltip используются почти везде. Без своих чанков Rollup
  // клал их в AiAgentPopup, и любой импорт Typography загружал AiAgentPopup
  {
    chunkName: 'Typography',
    modulePaths: ['packages/ui-kit/src/components/Typography/'],
  },
  {
    chunkName: 'Tooltip',
    modulePaths: ['packages/ui-kit/src/components/Tooltip/'],
  },
  {
    chunkName: 'PageTitle',
    modulePaths: ['packages/ui-kit/src/components/PageTitle/'],
  },
  {
    chunkName: 'Notification',
    modulePaths: ['packages/ui-kit/src/components/Notification/'],
  },
  // form components chunks
  {
    chunkName: 'FormAutocomplete',
    modulePaths: ['packages/ui-kit/src/formComponents/FormAutocomplete/'],
  },
  {
    chunkName: 'FormCombobox',
    modulePaths: ['packages/ui-kit/src/formComponents/FormCombobox/'],
  },
  {
    chunkName: 'FormMask',
    modulePaths: ['packages/ui-kit/src/formComponents/FormMask/'],
  },
  {
    chunkName: 'FormSelect',
    modulePaths: ['packages/ui-kit/src/formComponents/FormSelect/'],
  },
  {
    chunkName: 'FormSwitch',
    modulePaths: ['packages/ui-kit/src/formComponents/FormSwitch/'],
  },
  {
    chunkName: 'FormCheckbox',
    modulePaths: ['packages/ui-kit/src/formComponents/FormCheckbox/'],
  },
  {
    chunkName: 'FormTextArea',
    modulePaths: ['packages/ui-kit/src/formComponents/FormTextArea/'],
  },
  {
    chunkName: 'FormTextField',
    modulePaths: ['packages/ui-kit/src/formComponents/FormTextField/'],
  },
  {
    chunkName: 'FormNumberFormat',
    modulePaths: ['packages/ui-kit/src/formComponents/FormNumberFormat/'],
  },
  {
    chunkName: 'FormDatePickers',
    modulePaths: ['packages/ui-kit/src/formComponents/FormDatePickers/'],
  },
  {
    chunkName: 'FormRadioGroupBox',
    modulePaths: ['packages/ui-kit/src/formComponents/FormRadioGroupBox/'],
  },
  {
    chunkName: 'FormUtils',
    modulePaths: ['packages/ui-kit/src/formComponents/utils/'],
  },
  {
    chunkName: 'FormSegments',
    modulePaths: ['packages/ui-kit/src/formComponents/FormSegments/'],
  },
  {
    chunkName: 'MassActions',
    modulePaths: ['packages/ui-kit/src/components/MassActions/'],
  },
  {
    chunkName: 'MassActionsStatic',
    modulePaths: ['packages/ui-kit/src/components/MassActionsStatic/'],
  },
  // constants chunks
  {
    chunkName: 'constants',
    modulePaths: ['packages/ui-kit/src/constants/'],
  },
  // layouts chunks
  {
    chunkName: 'Container',
    modulePaths: ['packages/ui-kit/src/layouts/Container/'],
  },
  {
    chunkName: 'ErrorPage',
    modulePaths: ['packages/ui-kit/src/layouts/ErrorPage/'],
  },
  {
    chunkName: 'FiltersActions',
    modulePaths: ['packages/ui-kit/src/layouts/FiltersActions/'],
  },
  {
    chunkName: 'Layout',
    modulePaths: ['packages/ui-kit/src/layouts/Layout/'],
  },
  {
    chunkName: 'PageLayout',
    modulePaths: ['packages/ui-kit/src/layouts/PageLayout/'],
  },
  // shared
  {
    chunkName: 'sharedUiSearch',
    modulePaths: ['packages/ui-kit/src/shared/ui/Search/'],
  },
  {
    // Используют Table и standalone MassActions
    chunkName: 'sharedUiAnimatedCounter',
    modulePaths: ['packages/ui-kit/src/shared/ui/AnimatedCounter/'],
  },
  {
    chunkName: 'sharedUtilsInputs',
    modulePaths: ['packages/ui-kit/src/shared/utils/inputs/'],
  },
  {
    chunkName: 'sharedUtilsDebug',
    modulePaths: ['packages/ui-kit/src/shared/utils/debug/'],
  },
  {
    chunkName: 'sharedUtilsCopy',
    modulePaths: ['packages/ui-kit/src/shared/utils/copy/'],
  },
  {
    // Используют TableCanvas и TableGlide. Без своего чанка лежал в TableGlide
    chunkName: 'sharedUtilsSearch',
    modulePaths: ['packages/ui-kit/src/shared/utils/search/'],
  },
  {
    // Общая сборка resizable-конфига атомарного Popup: используют PopupDF
    // и AiAgentPopup, отдельный чанк, чтобы они не тянули друг друга
    chunkName: 'sharedUtilsResizable',
    modulePaths: ['packages/ui-kit/src/shared/utils/resizable/'],
  },
  // utils chunk
  {
    chunkName: 'utils',
    modulePaths: ['packages/ui-kit/src/utils/'],
  },
  // Утилитарные классы: свой чанк, чтобы их CSS не загружали точки входа,
  // которым нужен только чанк styles (Notification). Стоит ДО styles: чанк
  // выбирается по первому совпадению пути
  {
    chunkName: 'styleUtilities',
    modulePaths: ['packages/ui-kit/src/styles/utilities/'],
  },
  // styles chunk
  {
    chunkName: 'styles',
    modulePaths: ['packages/ui-kit/src/styles/'],
  },
] as const;

/** Нежелательный чанк.
 * Что подпадает под этот чанк - мы устраняем с помощью "отметить пакет как external deps"
 * это делается в {@link  [ui-kit/vite.config.ts](../packages/ui-kit/vite.config.ts)} в config.rolldownOptions.external
 */
export const VENDOR_CHUNK = [
  {
    chunkName: 'vendor',
    modulePaths: ['node_modules'],
  },
] as const;

export const ALL_MANUAL_UIKIT_CHUNKS = [
  ...MANUAL_UIKIT_COMP_CHUNKS,
  ...VENDOR_CHUNK,
] as const;

const LEGACY_TABLE_ENTRIES = ['components/Table/', 'components/TableContract/'];
const GLIDE_TABLE_ENTRIES = [
  'components/TableGlide/',
  'components/TableCanvas/',
];
const GRID_DND_ENTRIES = ['components/GridDND/'];

/**
 * Тяжёлые чанки и CSS из node_modules: какие точки входа могут их загружать.
 * Остальные точки входа получат ошибку сборки с путём, по которому загрузка
 * произошла. Корневая точка входа index разрешена всегда.
 */
export const RESTRICTED_IMPORTS: readonly RestrictedImport[] = [
  {
    target: 'recharts',
    allowedEntries: chartComponents.map(({ sourceDir }) => sourceDir),
    reason: 'движок визуализации графиков и аналитических карточек',
  },
  {
    target: 'Table',
    allowedEntries: LEGACY_TABLE_ENTRIES,
    reason: 'старая таблица на react-data-grid',
  },
  {
    target: 'react-data-grid/lib/styles.css',
    allowedEntries: LEGACY_TABLE_ENTRIES,
    reason:
      'CSS старой таблицы, при повторной загрузке дублируется на странице',
  },
  {
    target: 'TableGlide',
    allowedEntries: GLIDE_TABLE_ENTRIES,
    reason: 'таблица на glide-data-grid',
  },
  {
    target: '@daisforge/glide-data-grid/dist/index.css',
    allowedEntries: GLIDE_TABLE_ENTRIES,
    reason: 'CSS glide-data-grid',
  },
  {
    target: 'GridDND',
    allowedEntries: GRID_DND_ENTRIES,
    reason: 'сетка с drag-and-drop',
  },
  {
    target: 'react-grid-layout/css/styles.css',
    allowedEntries: GRID_DND_ENTRIES,
    reason: 'CSS react-grid-layout',
  },
];

type ChunkingContext = {
  getModuleInfo: (id: string) => {
    readonly isEntry: boolean;
    readonly importers: readonly string[];
    readonly dynamicImporters: readonly string[];
  } | null;
};

/** Модуль не нужен ни одному ручному чанку: его место выбирает Rolldown */
const NO_OWNER = null;
/** Модуль нужен нескольким ручным чанкам: ему нужен свой ручной чанк */
const SHARED = Symbol('shared');

/**
 * Ручные чанки как output.codeSplitting (manualChunks в Rolldown устарел).
 *
 * Модуль из modulePaths чанка попадает в этот чанк. Модуль без своего чанка
 * попадает в ручной чанк, только если он нужен ровно одному ручному чанку, —
 * как приватный хелпер у Rollup. Нужен нескольким — остаётся в автоматическом
 * чанке, а проверка в generateBundle потребует завести для него свой чанк.
 * Импортёры без ручного чанка (точки входа) не учитываются, как и у Rollup.
 * Точки входа и модули, загружаемые через import(), в чужие чанки не попадают.
 *
 * Почему не includeDependenciesRecursively (значение по умолчанию): Rolldown
 * затягивает зависимости в первую же группу, которая до них дошла, даже если у
 * зависимости есть своя группа. Тогда utils, constants и обёртки вроде
 * components/Image попадают в чанки Table или AiAgentPopover, и импорт любого
 * компонента грузит чужой чанк. Rollup сначала раздавал явные назначения,
 * поэтому с manualChunks такого не было.
 *
 * При совпадении нескольких чанков по modulePaths модуль забирает чанк с
 * меньшим индексом — тот же порядок, что был у manualChunks.
 */
export const createCodeSplitting = (
  chunks: readonly {
    readonly chunkName: string;
    readonly modulePaths: readonly string[];
  }[],
) => {
  const explicitChunk = (id: string) =>
    chunks.find(({ modulePaths }) => modulePaths.some((p) => id.includes(p)))
      ?.chunkName;
  // Граф одинаков для всех вызовов name в одном проходе нарезки
  const owners = new WeakMap<
    ChunkingContext,
    Map<string, string | typeof SHARED | typeof NO_OWNER>
  >();

  const ownerOf = (
    id: string,
    ctx: ChunkingContext,
    memo: Map<string, string | typeof SHARED | typeof NO_OWNER>,
  ): string | typeof SHARED | typeof NO_OWNER => {
    const cached = memo.get(id);
    if (cached !== undefined) return cached;
    const info = ctx.getModuleInfo(id);
    // Точка входа не входит в ручной чанк, даже свой: Rolldown тогда сливает
    // чанк с точкой входа, и соседние чанки импортируют внутренние модули из
    // неё — точка входа экспортирует их под короткими именами (t, n, r).
    // Без этого она остаётся фасадом, как при manualChunks в Rollup
    if (info?.isEntry) return NO_OWNER;
    const explicit = explicitChunk(id);
    if (explicit) return explicit;
    if (!info || info.dynamicImporters.length) return NO_OWNER;
    // Защита от циклов: импортёр, который ещё вычисляется, не учитывается
    memo.set(id, NO_OWNER);
    const found = new Set<string>();
    let shared = false;
    info.importers.forEach((importer) => {
      const owner = ownerOf(importer, ctx, memo);
      if (owner === SHARED) shared = true;
      else if (owner !== NO_OWNER) found.add(owner);
    });
    let result: string | typeof SHARED | typeof NO_OWNER = NO_OWNER;
    if (shared || found.size > 1) result = SHARED;
    else if (found.size === 1) result = [...found][0] ?? NO_OWNER;
    memo.set(id, result);
    return result;
  };

  return {
    includeDependenciesRecursively: false,
    groups: [
      {
        name: (id: string, ctx: ChunkingContext) => {
          let memo = owners.get(ctx);
          if (!memo) {
            memo = new Map();
            owners.set(ctx, memo);
          }
          const owner = ownerOf(id, ctx, memo);
          return typeof owner === 'string' ? owner : null;
        },
      },
    ],
  };
};

/**
 * Rolldown не разрешает includeDependenciesRecursively: false при 'strict',
 * который lib-режим Vite задаёт по умолчанию. С 'allow-extension' точка входа
 * может дополнительно экспортировать внутренние привязки под короткими именами
 * для соседних чанков. Публичные экспорты и .d.ts не меняются
 */
export const PRESERVE_ENTRY_SIGNATURES = 'allow-extension';

export function viteDFUIChunks(): Plugin {
  return {
    name: 'vite-df-ui-chunks',
    generateBundle({ format }, bundle) {
      const errors = [
        ...checkChunkPurity({
          bundle,
          manualChunks: MANUAL_UIKIT_COMP_CHUNKS,
          getModuleInfo: (id) => this.getModuleInfo(id),
        }),
        ...checkRestrictedImports(
          { bundle, manualChunks: MANUAL_UIKIT_COMP_CHUNKS },
          RESTRICTED_IMPORTS,
        ),
        ...checkEntryCycles({ bundle }),
      ];
      if (errors.length) {
        this.error(
          `Граф чанков (${format}) нарушает правила изоляции:\n- ${errors.join(
            '\n- ',
          )}`,
        );
      }
    },
    config(_config) {
      return {
        build: {
          rolldownOptions: {
            preserveEntrySignatures: PRESERVE_ENTRY_SIGNATURES,
            output: {
              codeSplitting: createCodeSplitting(ALL_MANUAL_UIKIT_CHUNKS),
            },
          },
        },
      };
    },
  };
}
