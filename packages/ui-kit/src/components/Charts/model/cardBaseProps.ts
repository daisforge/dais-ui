import type { ChartCardAccent } from '../constants/chartCardAccents';
import type { ChartCardAction } from '../shared/ChartCardArrow';
import type { ChartPeriodSelectProps } from '../shared/ChartPeriodSelect/types';
import type { ChartCardLoadOptions } from './cardLoadState';

/** Настройки подсказки, которая появляется при обрезке заголовка карточки. */
export interface ChartCardTitleTooltipProps {
  /** Текст подсказки. По умолчанию используется полный заголовок карточки. */
  text?: string;
  /** Задержка появления после наведения, мс.
   * @default 500
   */
  mouseEnterDelay?: number;
  /** Задержка скрытия после ухода указателя, мс.
   * @default 0
   */
  mouseLeaveDelay?: number;
}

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
  /**
   * Максимальное число строк заголовка. Принимает целое число от 1.
   * Для недопустимых значений используются две строки.
   * @default 2
   */
  titleLines?: number;
  /** Текст и задержки подсказки для обрезанного заголовка. */
  titleTooltipProps?: ChartCardTitleTooltipProps;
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
