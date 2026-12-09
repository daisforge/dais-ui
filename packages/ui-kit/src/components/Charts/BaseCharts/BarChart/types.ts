/** Значения рядов в одной категории. */
export interface BarChartDatum {
  /** Уникальный идентификатор категории. Сохраняет выбор при перестановке данных. */
  id: string;
  /** Подпись под столбцом. */
  label: string;
  /** Полная подпись для подсказки и доступного названия. */
  fullLabel?: string;
  /** Столбцы категории рисуются штриховкой. */
  isFuture?: boolean;
  /** Значения по ключам рядов. null и undefined обозначают пропуск. */
  values: Readonly<Record<string, number | null | undefined>>;
}

/** Описание ряда столбцов. */
export interface BarChartSeries {
  /** Уникальный ключ ряда в values. */
  key: string;
  /** Название ряда в подсказке и доступном названии. */
  label: string;
  /** Название ряда для будущих категорий. По умолчанию используется label. */
  futureLabel?: string;
  /** Цвет столбцов. По умолчанию используется палитра данных SDDS. */
  color?: string;
}

/** Горизонтальная линия ориентира. */
export interface BarChartReference {
  /** Значение ориентира на числовой оси. */
  value: number;
  /** Название ориентира. Вместе с ним отображается значение. */
  label?: string;
}

/** Настройки подсказки над данными столбчатого графика. */
export interface BarChartTooltipOptions {
  /**
   * Задержка визуальной подсказки при наведении или при переходе с клавиатуры, в миллисекундах.
   * @default 300
   */
  showDelay?: number;
  /**
   * Плавное появление визуальной подсказки с учётом системной настройки уменьшения движения.
   * @default true
   */
  animated?: boolean;
}

export interface BarChartProps {
  /** Категории в порядке отображения. */
  data: readonly BarChartDatum[];
  /** Ряды в порядке отображения внутри каждой категории. */
  series: readonly BarChartSeries[];
  /** CSS-класс корневого элемента. */
  className?: string;
  /** Доступное название графика. */
  ariaLabel?: string;
  /**
   * Высота графика в пикселях или в единицах CSS.
   * @default 240
   */
  height?: number | string;
  /** Текущая категория. Её подпись выделяется независимо от выбора. */
  currentId?: string;
  /** Управляемый выбор категории. null сбрасывает выбор. */
  selectedId?: string | null;
  /** Начальный выбор в неуправляемом режиме. */
  defaultSelectedId?: string | null;
  /** Вызывается при выборе категории мышью или с клавиатуры. */
  onSelect?: (id: string) => void;
  /** Вызывается при переходе стрелкой за край видимого диапазона категорий. */
  onBoundaryNavigate?: (direction: -1 | 1) => void;
  /** Горизонтальная линия с отметками на концах. */
  reference?: BarChartReference;
  /**
   * Радиус скругления столбцов в пикселях.
   * @default 4
   */
  barRadius?: number;
  /** Ширина столбца в пикселях или ширина группы в процентах от полосы категории. */
  barWidth?: number | `${number}%`;
  /** Максимальная ширина столбца в пикселях. По умолчанию без ограничения. */
  maxBarSize?: number;
  /**
   * Минимальная высота столбца в пикселях, в том числе для нулевого значения.
   * @default 0
   */
  minPointSize?: number;
  /**
   * Непрозрачность остальных категорий, когда одна выбрана.
   * @default 0.45
   */
  mutedOpacity?: number;
  /** Цвет остальных категорий, когда одна выбрана. По умолчанию сохраняется цвет ряда. */
  mutedColor?: string;
  /** Интенсивность свечения выбранного столбца от 0 до 1. По умолчанию 0. */
  selectedGlow?: number;
  /**
   * Подписи значений у столбцов.
   * @default false
   */
  showValueLabels?: boolean;
  /**
   * Горизонтальная сетка.
   * @default true
   */
  showGrid?: boolean;
  /**
   * Подписи числовой оси.
   * @default true
   */
  showYAxis?: boolean;
  /**
   * Подсказка при наведении. В графике без выбора категории
   * значения также доступны при переходе клавишей Tab и стрелками.
   * @default true
   */
  showTooltip?: boolean;
  /** Настройки подсказки над данными. false скрывает её, сохраняя наведение и навигацию. */
  tooltip?: false | BarChartTooltipOptions;
  /** Форматирование значений. По умолчанию применяется локаль ru-RU. */
  formatValue?: (value: number) => string;
  /** Форматирование значений в подсказке. По умолчанию используется formatValue. */
  formatTooltipValue?: (value: number) => string;
}
