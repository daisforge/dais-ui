import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';

/** Значение одной категории состава. */
export interface CompositionCardItem {
  /** Идентификатор категории. Повторные значения с одинаковым id суммируются. */
  id: string;
  /** Название категории. */
  name: string;
  /** Положительное конечное значение категории. */
  value: number;
  /** Цвет категории. По умолчанию используется палитра SDDS. */
  color?: string;
}

/** Данные для карточек состава целого. */
export interface CompositionCardData {
  /** Заголовок карточки. */
  title: string;
  /** Заголовок для размера S. По умолчанию используется title. */
  shortTitle?: string;
  /** Период в подписи итога TreemapCard и ShareBarsCard размера M и в шапке, если не задан periodLabel. */
  period?: string;
  /** Единица измерения значений. */
  unit?: string;
  /** Категории для диаграммы. */
  items: readonly CompositionCardItem[];
  /** Итог предыдущего периода для сравнения в карточке полос долей или мозаике. */
  previousTotal?: number;
  /** Подпись после изменения итога, например «к 2025». */
  comparisonLabel?: string;
}

export interface BaseCompositionCardProps
  extends ChartCardBaseProps<'s' | 'm'> {
  /** Заголовок, период и категории карточки. */
  data: CompositionCardData;
  /** Подпись периода в шапке. По умолчанию используется data.period. */
  periodLabel?: string;
  /**
   * S — 250 × 250 px, M — 510 × 250 px.
   * @default 's'
   */
  size?: 's' | 'm';
  /**
   * Число знаков после запятой у процентов.
   * @default 0
   */
  shareDigits?: 0 | 1;
  /**
   * Предел числа категорий вместе с «Прочим», от 2 до 6.
   * @default 5
   */
  maxParts?: number;
}
