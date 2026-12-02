export interface PeriodPlanPeriod {
  /** Уникальный идентификатор периода. */
  id: string;
  /** Короткая подпись на оси графика. */
  label: string;
  /** Полная подпись в карточке и подсказке. По умолчанию используется label. */
  fullLabel?: string;
  /** Фактическое значение. null обозначает отсутствие факта. */
  actual: number | null;
}

export interface PeriodPlanData {
  /** Заголовок карточки. */
  title: string;
  /**
   * Подпись общего периода, если у карточки не задан periodLabel.
   * @deprecated Используйте periodLabel в пропсах карточки.
   */
  periodLabel?: string;
  /** Единица измерения. */
  unit: string;
  /** Плановое значение на один период. */
  targetPerPeriod: number;
  /** Идентификатор текущего периода. */
  currentPeriodId: string;
  /** Периоды идут в порядке отображения и сравнения. */
  periods: readonly PeriodPlanPeriod[];
  /** Направление положительного отклонения от плана. */
  better?: 'up' | 'down';
}

export const periodPlanSizes = ['s', 'm', 'l'] as const;
export type PeriodPlanSize = (typeof periodPlanSizes)[number];

export interface PeriodPlanAppearance {
  /** Ширина столбца в процентах от ширины периода. */
  bandFill: number;
  /** Скругление столбца в пикселях. */
  radius: number;
  /** Непрозрачность невыбранных столбцов от 0 до 1. */
  muted: number;
  /** Показывать значения над столбцами. */
  labels: boolean;
}

export const initialPeriodPlanAppearance: PeriodPlanAppearance = {
  bandFill: 64,
  radius: 8,
  muted: 0.28,
  labels: false,
};

export interface PeriodPlanHeaderSelect {
  /** Подпись селекта. */
  label: string;
  /** Выбранное значение. */
  value: string;
  /** Варианты выбора общего периода. */
  options: readonly { value: string; label: string }[];
  /** Вызывается при выборе варианта. */
  onChange: (value: string) => void;
}

export interface PeriodPlanAction {
  /** Доступное имя кнопки с иконкой. */
  label: string;
  /** Вызывается при нажатии кнопки. */
  onClick: () => void;
}

export interface PeriodPlanCardProps {
  /** Данные показателя. */
  data: PeriodPlanData;
  /** Компоновка карточки. */
  size: PeriodPlanSize;
  /** Подпись общего периода в шапке. По умолчанию используется data.periodLabel. */
  periodLabel?: string;
  /** Управляемый селект общего периода в шапке. */
  headerSelect?: PeriodPlanHeaderSelect;
  /** Действие в правом нижнем углу карточки. */
  action?: PeriodPlanAction;
  /** Скругление карточки в пикселях. По умолчанию 20. */
  cardRadius?: number;
  /** Настройки столбцов графика. */
  appearance?: Partial<PeriodPlanAppearance>;
  /** Управляемый выбор периода по идентификатору. */
  selectedPeriodId?: string;
  /** Вызывается при выборе периода на графике и при возврате к текущему. */
  onSelectedPeriodChange?: (id: string) => void;
}
