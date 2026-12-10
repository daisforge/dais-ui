import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type { ChartCardPropsWithLoadState } from '@ui-kit/components/Charts/model/cardLoadState';

/**
 * Настройки подсказки над столбцами.
 *
 * Свой тип, а не реэкспорт BarChartTooltipOptions: BarChart наружу не
 * отдаётся, и имя внутреннего графика не должно попадать в публичное API.
 * Карточка передаёт настройки в BarChart как есть, поэтому расхождение полей
 * поймает проверка типов.
 */
export interface PeriodPlanCardTooltipOptions {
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
  /** Заголовок для размера S. По умолчанию используется title. */
  shortTitle?: string;
  /** Единица измерения. */
  unit: string;
  /** Плановое значение на один период. */
  targetPerPeriod: number;
  /** Идентификатор текущего периода. */
  currentPeriodId: string;
  /** Периоды идут в порядке отображения и сравнения. */
  periods: readonly PeriodPlanPeriod[];
}

export const periodPlanCardSizes = ['s', 'm', 'l'] as const;
export type PeriodPlanCardSize = (typeof periodPlanCardSizes)[number];

export interface PeriodPlanCardAppearance {
  /** Показывать значения над столбцами. */
  labels: boolean;
}

export const initialPeriodPlanCardAppearance: PeriodPlanCardAppearance = {
  labels: false,
};

export interface PeriodPlanCardProps
  extends ChartCardBaseProps<PeriodPlanCardSize> {
  /** Данные показателя. */
  data: PeriodPlanData;
  /** Благоприятное направление отклонения от плана. Без него оценка нейтральная. */
  better?: 'up' | 'down';
  /** Компоновка карточки. @default 's' */
  size?: PeriodPlanCardSize;
  /** Цвет кнопки и фонового свечения без оценки текущего периода. @default 'blue' */
  accent?: ChartCardBaseProps<PeriodPlanCardSize>['accent'];
  /** Настройки столбцов графика. */
  appearance?: Partial<PeriodPlanCardAppearance>;
  /** Настройки подсказки над столбцами. false скрывает её. По умолчанию задержка 300 мс и плавное появление. */
  tooltip?: false | PeriodPlanCardTooltipOptions;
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
