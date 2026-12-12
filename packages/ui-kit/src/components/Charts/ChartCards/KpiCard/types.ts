import type { ChartCardAccent } from '@ui-kit/components/Charts/constants/chartCardAccents';
import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import type { ChartCardPropsWithLoadState } from '@ui-kit/components/Charts/model/cardLoadState';

export type KpiCardSize = 'xs' | 's';

export type KpiCardLayout = 'plain' | 'big' | 'bars' | 'delta';

export type KpiCardSparkShape = 'columns' | 'dots' | 'line';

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
export interface KpiCardProps extends ChartCardBaseProps<KpiCardSize> {
  /** Размер карточки. @default 's' */
  size?: KpiCardSize;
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
  /** Благоприятное направление для сравнения и плана. Без него оценка нейтральная. */
  better?: 'up' | 'down';
  /** История показателя. Для мини-графика нужны хотя бы три точки. */
  series?: readonly KpiPoint[];
  /** Вид мини-графика в XS. @default 'line' */
  sparkShape?: KpiCardSparkShape;
  /** Плановое значение для шкалы исполнения. */
  plan?: number;
  /**
   * Плановая доля на отчётную дату от 0 до 1. Рисует на шкале отметку темпа,
   * добавляет темп в подпись и учитывается в цветовой оценке.
   * Не рекомендуется: отметка спорит с точкой текущего значения, а докуда
   * дошло исполнение, шкала показывает и без неё.
   */
  expected?: number;
  /** Подпись под числом в S. В XS используется, если нет subtitle. */
  note?: string;
  /** Цвет карточки без оценки результата. @default 'blue' */
  accent?: ChartCardAccent;
  /** Компоновка S без мини-графика и шкалы плана. Вариантам bars и delta нужна база. @default 'plain' */
  layout?: KpiCardLayout;
}

/** Пропсы карточки показателя для всех состояний загрузки. */
export type KpiCardInputProps = ChartCardPropsWithLoadState<
  KpiCardProps,
  'title' | 'value'
>;
