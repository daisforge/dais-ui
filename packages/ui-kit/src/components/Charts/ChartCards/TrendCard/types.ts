import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type {
  ChartCardPendingState,
  ChartCardPropsWithLoadState,
} from '@ui-kit/components/Charts/model/cardLoadState';

/** Размеры карточки из галереи динамики. */
export const trendCardSizes = ['s', 'm', 'l'] as const;

/** S — компактная карточка, M — диаграмма и сводка рядом, L — диаграмма над сводкой. */
export type TrendCardSize = (typeof trendCardSizes)[number];

/** Ряд для сравнения. Цвет определяется позицией ряда в паре. */
export interface TrendPairSeries {
  name: string;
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
  unit: string;
  series: readonly [TrendPairSeries, TrendPairSeries];
  /** Первый период задаёт базу сравнения. Последний выбран по умолчанию. */
  points: readonly TrendPairPoint[];
  /**
   * Год периодов. Дополняет подпись над числом (например, «Май 2027») и
   * отображается в бейдже заголовка, если не заданы `periodLabel` и `headerSelect`.
   */
  year?: number;
}

/** Ряд с подписью у последней точки. */
export interface TrendEndSeries {
  /** Уникальный идентификатор ряда, сохраняется при перестановке. */
  id: string;
  label: string;
  values: readonly (number | null)[];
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
  /** Прогноз на будущий месяц в режиме provided. */
  forecast?: number | null;
}

/** Сравнение факта и плана с прогнозом до конца года. */
export type TrendForecastData = {
  title: string;
  year: number;
  unit: string;
  /** Номер текущего календарного месяца от 1 до 12. */
  currentMonth: number;
  actualLabel?: string;
} & (
  | {
      /** По умолчанию прогноз рассчитывается по тренду. */
      forecastMode?: 'trend';
      /** По одной записи на месяц без готового прогноза. */
      periods: readonly (TrendForecastPeriod & { forecast?: never })[];
    }
  | {
      /** Использует готовый прогноз из записей будущих месяцев. */
      forecastMode: 'provided';
      /** По одной записи на месяц, в произвольном порядке. */
      periods: readonly TrendForecastPeriod[];
    }
);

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

/** Общие настройки вариантов карточки динамики. */
export interface TrendCardOptions extends ChartCardBaseProps<TrendCardSize> {
  /** Компоновка карточки. @default 's' */
  size?: TrendCardSize;
  /** Статичная подпись периода. По умолчанию у календарных вариантов показывается год. */
  periodLabel?: string;
  /** Цвет кнопки и фонового свечения без оценки. По умолчанию синий. */
  accent?: ChartCardBaseProps<TrendCardSize>['accent'];
}

/** Карточка динамики. Поле variant определяет форму данных и способ сравнения. */
export type TrendCardProps = TrendCardOptions &
  (
    | {
        variant: 'pair';
        data: TrendPairData;
        /** Благоприятное направление изменения относительно первого периода. Без него оценка нейтральная. */
        better?: 'up' | 'down';
      }
    | {
        variant: 'ends';
        data: TrendEndLabelsData;
        /** Благоприятное направление изменения относительно начала периода. Без него оценка нейтральная. */
        better?: 'up' | 'down';
      }
    | {
        variant: 'forecast';
        data: TrendForecastData;
        /** Благоприятное направление отклонения от плана. Без него оценка нейтральная. */
        better?: 'up' | 'down';
      }
    | {
        variant: 'change';
        data: TrendCalendarData;
        /** Благоприятное направление изменения относительно января. Без него оценка нейтральная. */
        better?: 'up' | 'down';
        /** Конец отчётного окна от 1 до 12. По умолчанию последний месяц из данных. */
        currentMonth?: number;
      }
    | {
        variant: 'scale';
        data: TrendCalendarData;
        better?: never;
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
