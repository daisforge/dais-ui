import { breakPoints } from '@ui-kit/constants';
import {
  IconAttentionTriangleFill,
  IconCloseCircleFill,
  IconDoneCircleFill,
  IconInfoCircleFill,
} from '@ui-kit/icons';
import image1280 from '@ui-kit/images/page-alert/new-year-1280.webp';
import image1920 from '@ui-kit/images/page-alert/new-year-1920.webp';
import {
  surfaceTransparentInfo,
  surfaceTransparentNegative,
  surfaceTransparentPositive,
  surfaceTransparentWarning,
  textAccent,
  textNegative,
  textPositive,
  textWarning,
} from '@ui-kit/tokens';
import type { ReactNode } from 'react';

import type { PageAlertImageSource, PageAlertView } from './types';

export const PAGE_ALERT_DEFAULT_VIEW: PageAlertView = 'info';

type StatusView = Exclude<PageAlertView, 'custom' | 'newYear'>;

export const PAGE_ALERT_BACKGROUNDS: Record<StatusView, string> = {
  info: surfaceTransparentInfo,
  positive: surfaceTransparentPositive,
  negative: surfaceTransparentNegative,
  warning: surfaceTransparentWarning,
};

/** Иконки статусных видов; у `custom` и `newYear` иконки нет. */
export const PAGE_ALERT_ICONS: Partial<Record<PageAlertView, ReactNode>> = {
  info: <IconInfoCircleFill size="s" color={textAccent} />,
  positive: <IconDoneCircleFill size="s" color={textPositive} />,
  negative: <IconCloseCircleFill size="s" color={textNegative} />,
  warning: <IconAttentionTriangleFill size="s" color={textWarning} />,
};

/** Негативные и предупреждающие алерты требуют внимания — их зачитывают сразу. */
export const PAGE_ALERT_ROLES: Record<PageAlertView, 'alert' | 'status'> = {
  info: 'status',
  positive: 'status',
  negative: 'alert',
  warning: 'alert',
  custom: 'status',
  newYear: 'status',
};

/**
 * Цвет неба новогодней иллюстрации: заливка за пределами картинки должна
 * совпадать с её краем пиксель в пиксель. Это цвет рисунка, а не темы, —
 * подходящего токена нет.
 */
export const PAGE_ALERT_NEW_YEAR_SKY = '#D2EDFF';

/** Заголовок `newYear` по умолчанию: переданный `title` его заменяет. */
export const PAGE_ALERT_NEW_YEAR_TITLE =
  'Команда FinAI поздравляет вас с Новым годом!';

/**
 * Тултип полного текста. Без ограничения Tooltip растягивается под текст в
 * одну строку: длинное описание выходит за окно, у страницы появляется
 * горизонтальная прокрутка, и экран дёргается. Значение — как у
 * ChartCardHeading.
 */
export const PAGE_ALERT_TOOLTIP_PROPS = {
  maxWidth: 'min(320px, calc(100vw - 24px))',
};

/**
 * Наибольшая ширина заголовка рядом с описанием — половина строки алерта
 * (без колонок кнопки закрытия). Заголовок короче виден целиком, описанию
 * всегда остаётся вторая половина.
 */
export const PAGE_ALERT_TITLE_MAX_WIDTH = '50cqw';

/** Ширина иллюстрации совпадает с максимальной шириной PageLayout. */
export const PAGE_ALERT_NEW_YEAR_MAX_WIDTH = `${breakPoints.xl}px`;

/**
 * Иллюстрации нарисованы под ширину 1280 и 1920 и экспортированы в ×2.
 * Переключение — посередине между ними: внутри диапазона края обрезаются
 * или открывают заливку не больше чем на 160px с каждой стороны.
 */
export const PAGE_ALERT_NEW_YEAR_SOURCES: PageAlertImageSource[] = [
  { media: '(min-width: 1600px)', srcSet: `${image1920} 2x` },
  { srcSet: `${image1280} 2x` },
];

/** Высота алерта по макету, px: высота корня, значение переменной и плитки снега. */
const PAGE_ALERT_HEIGHT = 48;

/** Значения переменной у открытого и закрытого алерта. */
export const PAGE_ALERT_OPENED_HEIGHT = `${PAGE_ALERT_HEIGHT}px`;
export const PAGE_ALERT_CLOSED_HEIGHT = '0px';

/** Анимация высоты при смене `opened` — как у TypographyWithCollapse. */
export const PAGE_ALERT_ANIMATION: KeyframeAnimationOptions = {
  duration: 300,
  easing: 'ease-in-out',
};

/** Высота плитки снега равна высоте алерта: слой сдвигается на неё за проход. */
export const PAGE_ALERT_SNOW_TILE_HEIGHT = PAGE_ALERT_HEIGHT;

/**
 * Сколько снег падает после показа, с. Дальше останавливается: постоянная
 * анимация нагружает CPU без аппаратного ускорения и трафик удалённых
 * рабочих столов.
 */
export const PAGE_ALERT_SNOW_TIME = 60;

export type PageAlertSnowLayer = {
  /** Ширина плитки, px. Разная у слоёв, чтобы узор не совпадал. */
  width: number;
  /** Снежинки плитки: [x, y, радиус], px. Не выходят за края плитки. */
  flakes: [number, number, number][];
  /** Время прохода плитки, с. Мелкий дальний снег падает медленнее. */
  duration: number;
  /** Покачивание по горизонтали, px. */
  sway: number;
  opacity: number;
};

/** Три слоя снега от дальнего к ближнему: размер, скорость и яркость дают глубину. */
export const PAGE_ALERT_SNOW_LAYERS: PageAlertSnowLayer[] = [
  {
    width: 96,
    flakes: [
      [12, 8, 1.5],
      [40, 30, 1.5],
      [66, 14, 1.5],
      [84, 40, 1.5],
      [28, 44, 1.5],
    ],
    duration: 8,
    sway: 2,
    opacity: 0.7,
  },
  {
    width: 150,
    flakes: [
      [20, 12, 2.2],
      [70, 36, 2.2],
      [110, 6, 2.2],
      [135, 26, 2.2],
    ],
    duration: 6,
    sway: 4,
    opacity: 0.85,
  },
  {
    width: 230,
    flakes: [
      [30, 20, 3],
      [120, 40, 3],
      [190, 8, 3],
    ],
    duration: 4.5,
    sway: 6,
    opacity: 1,
  },
];
