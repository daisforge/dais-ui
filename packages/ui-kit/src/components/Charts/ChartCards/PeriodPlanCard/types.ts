import type { BarChartTooltipOptions } from '@ui-kit/components/Charts/BaseCharts/BarChart';
import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type { ChartCardPropsWithLoadState } from '@ui-kit/components/Charts/model/cardLoadState';

// Тип входит в публичный PeriodPlanCardProps, а сам BarChart наружу не отдаётся.
export type { BarChartTooltipOptions };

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

export interface PeriodPlanCardProps
  extends ChartCardBaseProps<PeriodPlanSize> {
  /** Данные показателя. */
  data: PeriodPlanData;
  /** Компоновка карточки. @default 's' */
  size?: PeriodPlanSize;
  /** Цвет кнопки действия и фонового свечения. По умолчанию кнопка использует цвет акцента темы, а свечение синее. */
  accent?: ChartCardBaseProps<PeriodPlanSize>['accent'];
  /** Интенсивность фонового свечения от 0 до 1. По умолчанию 0.35 с кнопкой действия и 0 без неё. */
  cardGlow?: number;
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
