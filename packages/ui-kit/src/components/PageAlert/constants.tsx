import {
  IconAttentionTriangleFill,
  IconCloseCircleFill,
  IconDoneCircleFill,
  IconInfoCircleFill,
} from '@ui-kit/icons';
import image1280 from '@ui-kit/images/page-alert/new-year-1280.webp';
import image1920 from '@ui-kit/images/page-alert/new-year-1920.webp';
import {
  textAccent,
  textNegative,
  textPositive,
  textWarning,
} from '@ui-kit/tokens';
import type { ReactNode } from 'react';

import type { PageAlertImageSource, PageAlertView } from './types';

export const PAGE_ALERT_DEFAULT_VIEW: PageAlertView = 'info';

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
 * Иллюстрации нарисованы под ширину 1280 и 1920 и экспортированы в ×2.
 * Переключение — посередине между ними: внутри диапазона края обрезаются
 * или открывают заливку не больше чем на 160px с каждой стороны.
 */
export const PAGE_ALERT_NEW_YEAR_SOURCES: PageAlertImageSource[] = [
  { media: '(min-width: 1600px)', srcSet: `${image1920} 2x` },
  { srcSet: `${image1280} 2x` },
];

/**
 * Значения переменной у открытого и закрытого алерта. Открытое — высота
 * алерта по макету, она же высота корня и плитки снега в PageAlert.module.css.
 */
export const PAGE_ALERT_OPENED_HEIGHT = '48px';
export const PAGE_ALERT_CLOSED_HEIGHT = '0px';

/** Анимация высоты при смене `opened` — как у TypographyWithCollapse. */
export const PAGE_ALERT_ANIMATION: KeyframeAnimationOptions = {
  duration: 300,
  easing: 'ease-in-out',
};

/** Слои снега от дальнего к ближнему; их вид задаёт PageAlert.module.css. */
export const PAGE_ALERT_SNOW_LAYERS = ['far', 'middle', 'near'] as const;
