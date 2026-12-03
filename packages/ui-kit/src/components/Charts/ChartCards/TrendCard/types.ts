import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type {
  ChartCardLoadOptions,
  ChartCardPendingState,
  ChartCardPropsWithLoadState,
} from '@ui-kit/components/Charts/model/cardLoadState';
import type { ChartCardAction } from '@ui-kit/components/Charts/shared/ChartCardArrow';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';

/** Размеры карточки из галереи динамики. */
export const trendCardSizes = ['s', 'm', 'l'] as const;

/** S — компактная карточка, M — диаграмма и сводка рядом, L — диаграмма над сводкой. */
export type TrendCardSize = (typeof trendCardSizes)[number];

/** Оформление линий в карточке. */
export interface TrendCardAppearance {
  /** Тип кривой. По умолчанию straight у pair и smooth у остальных вариантов. */
  curve?: 'straight' | 'smooth';
  /** Толщина линии в px. По умолчанию 2 у pair и 2.5 у остальных вариантов. */
  stroke?: number;
  /** Непрозрачность заливки под линией от 0 до 1. По умолчанию 0.1. */
  fill?: number;
  /** Интенсивность свечения выбранной точки от 0 до 1. По умолчанию 0.5. */
  glow?: number;
  /** Как разрежать подписи месяцев. По умолчанию quarters. */
  ticks?: 'skip' | 'quarters';
}

/** Ряд для сравнения. Цвет по умолчанию берётся из палитры темы. */
export interface TrendPairSeries {
  name: string;
  color?: string;
}

/** Два значения в одном периоде. */
export interface TrendPairPoint {
  /** Стабильный уникальный ключ. Подписи могут совпадать. */
  id: string;
  label: string;
  values: readonly [number | null, number | null];
}

/** Сравнение двух рядов по периодам в порядке массива. */
export interface TrendPairData {
  title: string;
  shortTitle?: string;
  /**
   * Подпись периода в шапке, если у карточки не задан periodLabel.
   * @deprecated Используйте periodLabel в пропсах карточки.
   */
  period?: string;
  unit: string;
  series: readonly [TrendPairSeries, TrendPairSeries];
  /** Первый период задаёт базу сравнения. Последний выбран по умолчанию. */
  points: readonly TrendPairPoint[];
}

/** Ряд с подписью у последней точки. */
export interface TrendEndSeries {
  /** Уникальный идентификатор ряда, сохраняется при перестановке. */
  id: string;
  label: string;
  values: readonly (number | null)[];
  color?: string;
}

/** Сравнение нескольких рядов без отдельной легенды. */
export interface TrendEndLabelsData {
  title: string;
  shortTitle?: string;
  year: number;
  unit: string;
  /** Первый период задаёт базу сравнения, последний считается текущим. */
  periods: readonly string[];
  series: readonly TrendEndSeries[];
  totalLabel?: string;
  shareLabel?: string;
  comparisonLabel?: string;
}

/** Факт, план и внешний прогноз на календарный месяц. */
export interface TrendForecastPeriod {
  /** Номер календарного месяца от 1 до 12. */
  month: number;
  actual?: number | null;
  plan?: number | null;
  forecast?: number | null;
}

/** Сравнение факта и плана с прогнозом до конца года. */
export interface TrendForecastData {
  title: string;
  year: number;
  unit: string;
  /** Номер текущего календарного месяца от 1 до 12. */
  currentMonth: number;
  /** По одной записи на месяц, в произвольном порядке. */
  periods: readonly TrendForecastPeriod[];
  /** По умолчанию прогноз рассчитывается по тренду. */
  forecastMode?: 'trend' | 'provided';
  actualLabel?: string;
}

/** Значение показателя за календарный месяц. */
export interface TrendCalendarMonth {
  /** Номер календарного месяца от 1 до 12. */
  month: number;
  value: number | null;
}

/** Ряд, который можно сравнить с январём или показать со шкалой по данным. */
export interface TrendCalendarData {
  title: string;
  shortTitle?: string;
  year: number;
  unit: string;
  label: string;
  /** Пропущенный месяц равнозначен значению null. */
  months: readonly TrendCalendarMonth[];
}

interface TrendCardOptions extends ChartCardLoadOptions {
  /** Компоновка. По умолчанию s. */
  size?: TrendCardSize;
  /** Точное число знаков после запятой у значений, подписей графика и абсолютных разниц, от 0 до 20. По умолчанию точность зависит от варианта и подписи. */
  valueDigits?: number;
  /** Управляемый выбор общего периода в шапке. По умолчанию подпись статична. */
  headerSelect?: ChartPeriodSelectProps;
  /** Статичная подпись в шапке. По умолчанию используется период из данных. */
  periodLabel?: string;
  /** Действие стрелки в правом нижнем углу. Кнопка видна при переданном действии. */
  action?: ChartCardAction;
  /** Цвет кнопки действия и фонового свечения. По умолчанию синий, у change зависит от направления изменения. */
  accent?: ChartCardAccent;
  /** Интенсивность фонового свечения от 0 до 1. @default 0.35 */
  cardGlow?: number;
  /** Скругление карточки в px. По умолчанию 20. */
  cardRadius?: number;
  /** Настройки отображения линий. */
  appearance?: TrendCardAppearance;
  /** Анимировать появление линий. По умолчанию true. */
  motion?: boolean;
}

/** Карточка динамики. Поле variant определяет форму данных и способ сравнения. */
export type TrendCardProps = TrendCardOptions &
  (
    | { variant: 'pair'; data: TrendPairData }
    | { variant: 'ends'; data: TrendEndLabelsData }
    | { variant: 'forecast'; data: TrendForecastData }
    | {
        variant: 'change' | 'scale';
        data: TrendCalendarData;
        /** Конец отчётного окна от 1 до 12. По умолчанию последний месяц из данных. */
        currentMonth?: number;
      }
  );

/** Пропсы карточки динамики для всех состояний загрузки. */
export type TrendCardInputProps =
  | ChartCardPropsWithLoadState<TrendCardProps, 'data' | 'variant'>
  | (TrendCardOptions &
      ChartCardPendingState & {
        variant?: TrendCardProps['variant'];
        data?: undefined;
      });
