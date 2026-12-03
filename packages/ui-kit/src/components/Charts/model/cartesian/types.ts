/** Значения рядов в одной категории. */
export interface CartesianChartDatum {
  /** Уникальный идентификатор категории. Подписи могут повторяться. */
  id: string;
  /** Короткая подпись категории на оси X. */
  label: string;
  /** Полная подпись категории в подсказке. */
  fullLabel?: string;
  /** Значения по ключам рядов. null и undefined обозначают пропуск. */
  values: Readonly<Record<string, number | null | undefined>>;
}

/** Описание ряда декартова графика. */
export interface CartesianChartSeries {
  /** Уникальный ключ ряда в data[].values. */
  key: string;
  /** Название ряда в легенде и подсказке. */
  label: string;
  /** Цвет ряда. По умолчанию используется палитра данных SDDS. */
  color?: string;
}

/** Форма линии между соседними точками. */
export type CartesianChartCurve = 'linear' | 'monotone' | 'step' | 'natural';

/** Предустановки высоты графика s (180 px), m (240 px) и l (320 px). */
export type CartesianChartSize = 's' | 'm' | 'l';

/** Параметры линий и границ областей. */
export interface CartesianCurveOptions {
  /** Форма кривой. @default 'monotone' */
  curve?: CartesianChartCurve;
  /** Толщина линии в пикселях. @default 3 */
  strokeWidth?: number;
  /** Показывать метки точек ряда. @default false */
  showDots?: boolean;
  /** Соединять соседние значения через пропуски. @default false */
  connectNulls?: boolean;
}

/** Настройки ряда с линией. Переопределяют общие настройки графика. */
export interface CartesianCurveSeries
  extends CartesianChartSeries,
    CartesianCurveOptions {
  /** Шаблон пунктира SVG, например "4 3". По умолчанию линия сплошная. */
  dash?: string;
}

/** Общие настройки декартовых графиков с осью категорий. */
export interface CartesianChartOptions {
  /** Категории в порядке отображения. */
  data: readonly CartesianChartDatum[];
  /** CSS-класс корневого элемента. */
  className?: string;
  /** Доступное название графика. */
  ariaLabel?: string;
  /** Предустановка высоты. @default 'm' */
  size?: CartesianChartSize;
  /** Высота в пикселях или единицах CSS. Переопределяет size. */
  height?: number | string;
  /** Показывать сетку. @default true */
  showGrid?: boolean;
  /** Направление линий сетки. soft включает редкие вертикальные линии в широком графике. @default 'soft' */
  gridDirection?: 'soft' | 'horizontal' | 'vertical' | 'both';
  /** Показывать ось категорий. @default true */
  showXAxis?: boolean;
  /** Показывать числовую ось. @default true */
  showYAxis?: boolean;
  /** Сторона числовой оси. @default 'left' */
  yAxisSide?: 'left' | 'right';
  /** Показывать подсказку со значениями при наведении и с клавиатуры. @default true */
  showTooltip?: boolean;
  /** Показывать легенду. @default false */
  showLegend?: boolean;
  /** Положение легенды. @default 'bottom' */
  legendPosition?: 'top' | 'bottom';
  /** Анимировать появление рядов с учётом настроек уменьшения движения. @default false */
  motion?: boolean;
  /** Длительность анимации в миллисекундах. @default 450 */
  animationDuration?: number;
  /** Форматирование чисел на оси. По умолчанию используется локаль ru-RU. */
  formatValue?: (value: number) => string;
  /** Форматирование чисел в подсказке. По умолчанию используется formatValue. */
  formatTooltipValue?: (value: number) => string;
}
