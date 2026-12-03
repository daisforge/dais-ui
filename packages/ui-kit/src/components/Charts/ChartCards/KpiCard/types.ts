import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type {
  ChartCardLoadOptions,
  ChartCardPropsWithLoadState,
} from '@ui-kit/components/Charts/model/cardLoadState';
import type { ChartPeriodSelectProps } from '@ui-kit/components/Charts/shared/ChartPeriodSelect/types';

export type KpiSize = 'xs' | 's';

export type KpiNoChart = 'plain' | 'big' | 'bars' | 'delta';

export type KpiSparkShape = 'columns' | 'dots' | 'line';

export type KpiAccent = ChartCardAccent;

export interface KpiPoint {
  /** Подпись точки. */
  label: string;
  /** Значение за период. */
  value: number;
}

export interface KpiCompare {
  /** Значение, с которым сравнивается показатель. */
  base: number;
  /** Подпись сравнения, например «к октябрю». */
  label: string;
}

/** Карточка показателя с числом, сравнением, рядом значений или выполнением плана. */
export interface KpiCardProps extends ChartCardLoadOptions {
  /** CSS-класс карточки. */
  className?: string;
  /** Размер карточки. @default 's' */
  size?: KpiSize;
  /** Заголовок показателя. */
  title: string;
  /** Подпись периода или разреза. */
  subtitle?: string;
  /** Значение показателя. null отображается как «Нет данных». */
  value: number | null;
  /** Единица измерения. */
  unit?: string;
  /** Точное число знаков после запятой у значений и абсолютной разницы, от 0 до 20. Если задано, имеет приоритет над digits. */
  valueDigits?: number;
  /** Число знаков после запятой от 0 до 20. @default 0 */
  digits?: number;
  /** База и подпись для сравнения. */
  compare?: KpiCompare;
  /** Направление положительного изменения. */
  better?: 'up' | 'down';
  /** История показателя. Для мини-графика нужны хотя бы три точки. */
  series?: readonly KpiPoint[];
  /** Вид мини-графика в XS. @default 'line' */
  sparkShape?: KpiSparkShape;
  /** Плановое значение для шкалы исполнения. */
  plan?: number;
  /** Плановая доля на отчётную дату от 0 до 1. */
  expected?: number;
  /** Подпись под числом в S. В XS используется, если нет subtitle. */
  note?: string;
  /** Цвет карточки из палитры данных SDDS. @default 'blue' */
  accent?: KpiAccent;
  /** Интенсивность фонового свечения от 0 до 1. По умолчанию равна glow, а в загрузке, ошибке и без значения — 0. */
  cardGlow?: number;
  /** Выбирать цвет акцента по оценке результата. @default false */
  toneColor?: boolean;
  /**
   * Подпись периода в шапке, если не задан periodLabel.
   * @deprecated Используйте periodLabel.
   */
  period?: string;
  /** Подпись периода в шапке. По умолчанию используется period. */
  periodLabel?: string;
  /** Управляемый выбор набора данных. Заменяет подпись периода и её обработчик. */
  headerSelect?: ChartPeriodSelectProps;
  /** Свечение графика и фона карточки от 0 до 1. Для фона можно отдельно задать cardGlow. @default 0.35 */
  glow?: number;
  /** Свечение под круглой кнопкой S от 0 до 1. @default 0.6 */
  buttonGlow?: number;
  /** Свечение последней точки графика S от 0 до 1. @default 0.15 */
  pointGlow?: number;
  /** Непрозрачность заливки под линией от 0 до 1. @default 0.15 */
  fill?: number;
  /** Радиус карточки в пикселях. @default 20 */
  cardRadius?: number;
  /** Ширина карточки в пикселях. @default 250 */
  width?: number;
  /** Анимировать число и график при появлении. @default false */
  motion?: boolean;
  /** Компоновка S без графика. Вариантам bars и delta нужна база. @default 'plain' */
  noChart?: KpiNoChart;
  /** Действие круглой кнопки «Подробнее». */
  onOpen?: () => void;
  /** Действие при нажатии на период в шапке S. */
  onPeriodClick?: () => void;
}

/** Пропсы карточки показателя для всех состояний загрузки. */
export type KpiCardInputProps = ChartCardPropsWithLoadState<
  KpiCardProps,
  'title' | 'value'
>;
