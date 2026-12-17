import type { IconTrace } from '../cells/iconSprites/IconTrace';
import type { IconRendering } from '../cells/iconSprites/iconRendering';
import type { DrawBatcher } from './DrawBatcher';

export interface IconDrawOptions {
  trace?: IconTrace;
  iconRendering?: IconRendering;
}

export interface IconDrawFrame extends IconDrawOptions {
  colIndex: number;
  rowIndex: number;
  hover?: boolean;
}

/** Привязка живёт только во время синхронного paint ячейки или заголовка. */
export const iconDrawFrames = new WeakMap<DrawBatcher, IconDrawFrame>();
