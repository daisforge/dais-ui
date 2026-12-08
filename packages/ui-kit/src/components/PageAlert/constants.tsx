import {
  IconAttentionTriangleFill,
  IconCloseCircleFill,
  IconDoneCircleFill,
  IconInfoCircleFill,
} from '@ui-kit/icons';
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

import type { PageAlertView } from './types';

export const PAGE_ALERT_DEFAULT_VIEW: PageAlertView = 'info';

type StatusView = Exclude<PageAlertView, 'custom'>;

export const PAGE_ALERT_BACKGROUNDS: Record<StatusView, string> = {
  info: surfaceTransparentInfo,
  positive: surfaceTransparentPositive,
  negative: surfaceTransparentNegative,
  warning: surfaceTransparentWarning,
};

export const PAGE_ALERT_ICONS: Record<StatusView, ReactNode> = {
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
};
