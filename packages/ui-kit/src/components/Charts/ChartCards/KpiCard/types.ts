import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type { ChartCardPropsWithLoadState } from '@ui-kit/components/Charts/model/cardLoadState';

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
export interface KpiCardProps extends ChartCardBaseProps<KpiSize> {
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
  /** База и подпись для сравнения. */
  compare?: KpiCompare;
  /** Благоприятное направление для сравнения и плана. Для плана по умолчанию up, для сравнения без настройки цвет нейтральный. */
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
  /** Интенсивность фонового свечения от 0 до 1. По умолчанию 0.35 со значением, 0 при загрузке, ошибке и отсутствии значения. */
  cardGlow?: number;
  /** Выбирать цвет акцента по оценке результата. @default false */
  toneColor?: boolean;
  /** Интенсивность свечения графика от 0 до 1. @default 0.35 */
  chartGlow?: number;
  /** Свечение под круглой кнопкой S от 0 до 1. @default 0.6 */
  buttonGlow?: number;
  /** Свечение последней точки графика S от 0 до 1. @default 0.15 */
  pointGlow?: number;
  /** Непрозрачность заливки под линией от 0 до 1. @default 0.15 */
  fill?: number;
  /** Ширина карточки в пикселях. @default 250 */
  width?: number;
  /** Анимировать число и график при появлении. @default false */
  motion?: boolean;
  /** Компоновка S без графика. Вариантам bars и delta нужна база. @default 'plain' */
  noChart?: KpiNoChart;
}

/** Пропсы карточки показателя для всех состояний загрузки. */
export type KpiCardInputProps = ChartCardPropsWithLoadState<
  KpiCardProps,
  'title' | 'value'
>;
