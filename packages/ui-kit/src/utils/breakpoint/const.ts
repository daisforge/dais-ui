import { breakPoints } from '@ui-kit/constants';

import { Breakpoint, BreakpointConfig } from './types';

export const DEFAULT_BREAKPOINT: Breakpoint = 'xl';

export const DEFAULT_BREAKPOINT_CONFIG: BreakpointConfig = breakPoints;

// Порядок — по возрастанию границ, как в mapToRange из utils.ts. Брейкпоинт
// экрана — первый, чей max-width совпал, а всё шире последней границы
// относится к LARGEST_BREAKPOINT. Поля конфига вне этого списка не учитываются.
export const BREAKPOINT_KEYS: readonly Breakpoint[] = [
  'xs',
  's',
  'm',
  'l',
  'xl',
  'xxl',
];

export const LARGEST_BREAKPOINT: Breakpoint = 'xxl';
