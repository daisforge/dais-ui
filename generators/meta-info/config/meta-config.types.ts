/*
 * meta-config.types.ts — типы для meta-config.json
 *
 * Этот файл не импортируется скриптом напрямую.
 * Он нужен для документации структуры конфига и подсказок в IDE.
 */

/**
 * Тип компонента относительно атомарных (@salutejs/sdds-finai).
 *
 * - wrapper     — обёртка над атомарным компонентом (DrawerDF -> Drawer)
 * - composition — композиция из нескольких атомарных/обёрток (Layout, EmptyState)
 * - standalone  — самостоятельный, не связан с атомарными (TableCanvas)
 */
export type ComponentType = 'wrapper' | 'composition' | 'standalone';

/**
 * Область применения компонента.
 *
 * - general  — универсальный, для всех команд (по умолчанию)
 * - internal — создан для конкретной команды, не предлагать как общее решение
 */
export type ComponentScope = 'general' | 'internal';

/**
 * Категория компонента в Storybook.
 * Берётся из <Meta title="Категория/Компонент" /> в MDX,
 * но может быть задана явно в конфиге.
 */
export type ComponentCategory =
  | 'Atoms'
  | 'Organisms'
  | 'Layout Organisms'
  | 'Формы'
  | 'Графики';

/**
 * Маппинг Story-компонента на реальный тип из исходников.
 *
 * Ключ — имя Story-компонента из Storybook (например StoryTableCanvasConfigComp).
 * Это имя используется в MDX: <CustomArgTypes of={StoryTableCanvasConfigComp} />.
 * Ключи должны совпадать с тем, что написано в MDX — их нельзя переименовать.
 */
export interface ArgTypesMapping {
  [storyComponentName: string]: {
    /** Путь к файлу с типом относительно корня проекта */
    filePath: string;
    /** Имя типа/интерфейса в файле */
    typeName: string;
  };
}

/** Самостоятельный пример, путь считается от папки компонента или фичи. */
export interface ConsumerExampleConfig {
  file: string;
  title: string;
}

/** Конфигурация простого компонента (минимальный набор полей) */
export interface SimpleComponentConfig {
  name: string;

  /** wrapper | composition | standalone */
  type?: ComponentType;

  /** general (по умолчанию) | internal */
  scope?: ComponentScope;

  /** Пояснение scope: "Создан для команды AI-агента" */
  scopeNote?: string;

  /** Категория в Storybook */
  category?: ComponentCategory;

  /** Краткое описание компонента */
  description?: string;

  /** Подсказка агенту: чем отличается от похожих компонентов */
  hint?: string;

  /**
   * 2-4 синонима задачи (ru/en) для поиска в search_components — формулировка
   * задачи, а не имени компонента: Calendar -> ["выбор даты", "date range", "календарь"].
   */
  keywords?: string[];

  /** Автономные примеры для потребителя вместо внутреннего кода демонстрационного стенда. */
  examples?: ConsumerExampleConfig[];

  /**
   * Дополнительные примеры: файлы читаются как `examples`, но добавляются
   * перед примерами из stories и не заменяют их (consumerExamples не выставляется).
   */
  extraExamples?: ConsumerExampleConfig[];

  /** Самодостаточное JSX-выражение для get_component, использующее публичный импорт компонента. */
  minimalUsage?: string;

  /**
   * Оверрайд роли экспорта относительно папки (primary/part/internal) —
   * curated wins over heuristic, см. packages/mcp-server/src/indexer/classifyRole.ts
   * (TASKS.md T11). Нужен только для случаев, не покрытых механическим
   * списком структурных слотов (например FiltersActionsTabs/FiltersActionsTabItem).
   */
  role?: 'primary' | 'part' | 'internal';

  /**
   * Имя компонента, который заменяет этот при `hint`/`description`,
   * детектящихся как `legacy` (см. detectLegacy в mergeMeta.ts). Обязателен
   * для каждого legacy-компонента (TASKS.md T9).
   */
  supersededBy?: string;

  /**
   * Одна строка: при каких условиях брать именно ЭТОТ компонент из группы
   * конкурирующих (Table/TableCanvas/TableGlide/..., Select/FormSelect и
   * т.п.) — заполняется у КАЖДОГО члена группы, не только у рекомендуемого
   * (TASKS.md T9).
   */
  chooseWhen?: string;

  /**
   * 1-3 строки антипаттернов — только там, где ошибка реально частая
   * (обязательные пары компонентов, взаимоисключающие пропсы, компонент вне
   * Portal и т.п.). Не заполняется для всех подряд (TASKS.md T9).
   */
  gotchas?: string[];
}

/** Конфигурация сложного компонента (TableCanvas и подобные) */
export interface ComplexComponentConfig extends SimpleComponentConfig {
  /** Путь к корневому MDX-файлу документации (относительно storiesBase) */
  rootDocs?: string;

  /** Настройки API */
  api?: {
    /** Папка с API stories (относительно storiesBase) */
    dir: string;
    /** Маппинг Story-компонентов на реальные типы */
    argTypesMapping?: ArgTypesMapping;
  };

  /** Подпапки-фичи. Объект задаёт потребительские примеры вместо stories. */
  features?: (
    | string
    | {
        dir: string;
        /** Точный заголовок раздела корневой документации фичи. */
        docsHeading?: string;
        examples: ConsumerExampleConfig[];
      }
  )[];

  /** Подпапки, которые НЕ являются фичами — пропускаются */
  exclude?: string[];
}

/** Запись в массиве components: строка (автодетект) или объект */
export type ComponentEntry =
  | string
  | SimpleComponentConfig
  | ComplexComponentConfig;

/**
 * Standalone-страница (не компонент): отдельный MDX вне storiesBase.
 * Например интро «Установка и использование» (storybook-intro/intro.mdx).
 * Парсится в docs и попадает в output.pages.
 */
export interface PageConfig {
  /** Заголовок-ключ страницы в output.pages (обычно совпадает с Meta title) */
  title: string;
  /** Путь к MDX относительно КОРНЯ проекта */
  mdx: string;
  /** Категория для группировки (опционально) */
  category?: string;
  /** Краткое описание для AI-агента (опционально) */
  description?: string;
}

type ChartTextRulesSource = { file: string } & (
  | { sections: string[]; exclude?: never }
  | { sections?: never; exclude?: string[] }
);

interface ChartTextRulesConfig {
  notice: string;
  variables?: Record<string, string>;
  /** Пути к MDX относительно корня репозитория */
  sources: ChartTextRulesSource[];
}

/**
 * Раздел «Графики»: тексты гайдов для инструмента get_chart_guide.
 * Попадает в выходной JSON полем верхнего уровня `charts` с текстами файлов.
 */
export interface ChartsConfig {
  /** Гайд «Как выбрать график», путь относительно storiesBase */
  selectionGuide: string;
  /** Гайд «Сетка дашборда», путь относительно storiesBase */
  gridGuide: string;
  /** Гайд «Общие настройки карточек», путь относительно storiesBase */
  commonPropsGuide: string;
  /** Разделы редполитики для правил оформления текста карточек */
  textRules?: ChartTextRulesConfig;
  /** Основы слов, по которым поиск подсказывает get_chart_guide: слово запроса подходит, если начинается с основы */
  searchTerms: string[];
}

/** Корневая структура meta-config.json */
export interface MetaConfig {
  /** Папка для выходного JSON (относительно корня проекта) */
  outputDir: string;

  /**
   * Имя единого выходного файла (режим single).
   * @default "components-meta.json"
   */
  outputFile?: string;

  /**
   * Имя подпапки для по-файлового вывода (режим --split): один файл на компонент.
   * Путь: <outputDir>/<componentsDir>/<ComponentName>.json
   * @default "components"
   */
  componentsDir?: string;

  /** Базовая папка stories (относительно корня проекта) */
  storiesBase: string;

  /** Текст инструкции для AI-агента (попадёт в выходной JSON) */
  instructions: string;

  /** Базовый URL Storybook-инстанса (без trailing slash) */
  storybookBaseUrl?: string;

  /** Гайды по выбору графика и сетке дашборда */
  charts?: ChartsConfig;

  /** Standalone-страницы вне storiesBase (интро, установка/использование) */
  pages?: PageConfig[];

  /** Список компонентов для обработки */
  components: ComponentEntry[];
}
