import type { BarChartTooltipOptions } from '@ui-kit/components/Charts/BaseCharts/BarChart';
import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type {
  ChartCardLoadOptions,
  ChartCardPropsWithLoadState,
} from '@ui-kit/components/Charts/model/cardLoadState';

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

export interface PeriodPlanCardProps extends ChartCardLoadOptions {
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
  /** Цвет кнопки действия и фонового свечения. По умолчанию кнопка использует цвет акцента темы, а свечение синее. */
  accent?: ChartCardAccent;
  /** Интенсивность фонового свечения от 0 до 1. По умолчанию 0.35 с кнопкой действия и 0 без неё. */
  cardGlow?: number;
  /** Скругление карточки в пикселях. По умолчанию 20. */
  cardRadius?: number;
  /** Число знаков после запятой у факта, плана и абсолютного отклонения (0–20). По умолчанию до двух знаков. */
  valueDigits?: number;
  /** Настройки столбцов графика. */
  appearance?: Partial<PeriodPlanAppearance>;
  /** Настройки подсказки над столбцами. false скрывает её. По умолчанию задержка 300 мс и плавное появление. */
  tooltip?: false | BarChartTooltipOptions;
  /** Управляемый выбор периода по идентификатору. */
  selectedPeriodId?: string;
  /** Вызывается при выборе периода на графике и при возврате к текущему. */
  onSelectedPeriodChange?: (id: string) => void;
}

/** Пропсы карточки исполнения плана для всех состояний загрузки. */
export type PeriodPlanCardInputProps = ChartCardPropsWithLoadState<
  PeriodPlanCardProps,
  'data'
>;
