import type { ChartCardAccent } from '../constants/chartCardAccents';
import type { ChartCardAction } from '../shared/ChartCardArrow';
import type { ChartPeriodSelectProps } from '../shared/ChartPeriodSelect/types';
import type { ChartCardLoadOptions } from './cardLoadState';

/** Общие пропсы аналитических карточек. Компоненты направляют ref на корневой article. */
export interface ChartCardBaseProps<
  Size extends string = 'xs' | 's' | 'm' | 'l',
> extends ChartCardLoadOptions {
  /** CSS-класс корневого элемента. */
  className?: string;
  /** Размер карточки. Доступные размеры и значение по умолчанию зависят от компонента. */
  size?: Size;
  /** Действие стрелки с доступным названием. */
  action?: ChartCardAction;
  /** Управляемый выбор набора данных в шапке. */
  headerSelect?: ChartPeriodSelectProps;
  /** Статичная подпись периода в шапке. Пустая строка скрывает подпись. */
  periodLabel?: string;
  /** Цвет кнопки действия и фонового свечения. По умолчанию зависит от карточки. */
  accent?: ChartCardAccent;
  /** Точное число знаков после запятой у значений и абсолютного отклонения, от 0 до 20. Точность по умолчанию зависит от карточки. */
  valueDigits?: number;
  /**
   * Растягивать карточку на ширину и высоту контейнера, например ячейки сетки
   * дашборда. Карточка не становится ниже своего размера, а в контейнере без
   * заданной высоты остаётся высоты размера. Добавку места получает график,
   * текст и отступы не масштабируются.
   * @default false
   */
  stretch?: boolean;
}
