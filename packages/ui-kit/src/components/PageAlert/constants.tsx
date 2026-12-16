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

/** Значения переменной у открытого и закрытого алерта. */
export const PAGE_ALERT_OPENED_HEIGHT = '48px';
export const PAGE_ALERT_CLOSED_HEIGHT = '0px';

/** Анимация высоты при смене `opened` — как у TypographyWithCollapse. */
export const PAGE_ALERT_ANIMATION: KeyframeAnimationOptions = {
  duration: 300,
  easing: 'ease-in-out',
};
