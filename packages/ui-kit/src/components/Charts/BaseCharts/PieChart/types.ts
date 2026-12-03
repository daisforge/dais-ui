/** Категория круговой диаграммы. */
export interface PieChartDatum {
  /** Уникальный идентификатор категории. */
  id: string;
  /** Название категории в легенде, подписи и подсказке. */
  label: string;
  /** Неотрицательное значение. null обозначает пропуск. */
  value: number | null;
  /** Цвет сектора. По умолчанию используется палитра данных SDDS. */
  color?: string;
}

/** Что подписывать у секторов. */
export type PieChartLabels = 'none' | 'category' | 'value' | 'percent';

/** Настройки круговой или кольцевой диаграммы. */
export interface PieChartProps {
  /** Категории в порядке отображения. */
  data: readonly PieChartDatum[];
  /** CSS-класс корневого элемента. */
  className?: string;
  /** Доступное название графика. */
  ariaLabel?: string;
  /**
   * Высота графика в пикселях или в единицах CSS.
   * @default 240
   */
  height?: number | string;
  /**
   * Радиус отверстия как доля внешнего радиуса от 0 до 0,95.
   * @default 0
   */
  hole?: number;
  /**
   * Зазор между секторами в градусах. При большом числе секторов зазор уменьшается.
   * @default 0
   */
  gap?: number;
  /**
   * Радиус скругления углов сектора в пикселях.
   * @default 0
   */
  cornerRadius?: number;
  /**
   * Подписи у секторов: название, значение, процент или без подписи.
   * @default 'none'
   */
  labels?: PieChartLabels;
  /**
   * Легенда с цветами категорий.
   * @default true
   */
  showLegend?: boolean;
  /**
   * Подсказка со значением категории.
   * @default true
   */
  showTooltip?: boolean;
  /**
   * Анимация появления и обновления секторов с учётом системной настройки уменьшения движения.
   * @default false
   */
  motion?: boolean;
  /** Форматирование значений в подписях. По умолчанию применяется локаль ru-RU. */
  formatValue?: (value: number) => string;
  /** Форматирование значений в подсказке. По умолчанию используется formatValue. */
  formatTooltipValue?: (value: number) => string;
}
