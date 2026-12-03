/** Координаты и необязательный размер точки. */
export interface ScatterChartDatum {
  /** Координата по оси X. null обозначает пропуск. */
  x: number | null;
  /** Координата по оси Y. null обозначает пропуск. */
  y: number | null;
  /** Неотрицательное значение для размера маркера. Без него применяется минимальная площадь. */
  z?: number | null;
  /** Ключ серии, определяющей цвет точки. */
  seriesKey?: string;
}

/** Описание серии точек. */
export interface ScatterChartSeries {
  /** Уникальный ключ, который задаётся в data[].seriesKey. */
  key: string;
  /** Название серии в легенде и подсказке. */
  label: string;
  /** Цвет серии. По умолчанию используется палитра данных SDDS. */
  color?: string;
}

/** Название и форматирование координаты. */
export interface ScatterChartAxis {
  /** Название координаты в подсказке и заголовок видимой оси. По умолчанию используются X, Y, Z в подсказке. */
  label?: string;
  /** Форматирование в подписях и подсказке. По умолчанию применяется локаль ru-RU. */
  formatValue?: (value: number) => string;
}

/** Форма маркеров точек. */
export type ScatterChartShape =
  | 'circle'
  | 'cross'
  | 'diamond'
  | 'square'
  | 'star'
  | 'triangle';

/** Настройки точечной или пузырьковой диаграммы. */
export interface ScatterChartProps {
  /** Точки числовой диаграммы. */
  data: readonly ScatterChartDatum[];
  /** Названия и цвета серий. Без описания названием серии служит её ключ. */
  series?: readonly ScatterChartSeries[];
  /** CSS-класс корневого элемента. */
  className?: string;
  /** Доступное название графика. */
  ariaLabel?: string;
  /**
   * Высота графика в пикселях или в единицах CSS.
   * @default 240
   */
  height?: number | string;
  /** Название и форматирование оси X. */
  xAxis?: ScatterChartAxis;
  /** Название и форматирование оси Y. */
  yAxis?: ScatterChartAxis;
  /** Название и форматирование размера точки. Ось Z не рисуется. */
  zAxis?: ScatterChartAxis;
  /** Цвет точек без серии. По умолчанию используется палитра данных SDDS. */
  color?: string;
  /**
   * Форма маркера.
   * @default 'circle'
   */
  shape?: ScatterChartShape;
  /**
   * Непрозрачность заливки маркеров от 0 до 1.
   * @default 0.8
   */
  opacity?: number;
  /**
   * Площадь маркера при нулевом или пропущенном z в квадратных пикселях.
   * @default 25
   */
  minPointArea?: number;
  /**
   * Площадь маркера при максимальном z в квадратных пикселях.
   * @default 320
   */
  maxPointArea?: number;
  /**
   * Подписи координаты z у маркеров.
   * @default false
   */
  showValueLabels?: boolean;
  /**
   * Сетка по числовым осям.
   * @default true
   */
  showGrid?: boolean;
  /**
   * Подписи оси X.
   * @default true
   */
  showXAxis?: boolean;
  /**
   * Подписи оси Y.
   * @default true
   */
  showYAxis?: boolean;
  /**
   * Легенда с цветами серий.
   * @default false
   */
  showLegend?: boolean;
  /**
   * Подсказка с координатами точки.
   * @default true
   */
  showTooltip?: boolean;
  /**
   * Анимация появления и обновления точек с учётом системной настройки уменьшения движения.
   * @default false
   */
  motion?: boolean;
}
