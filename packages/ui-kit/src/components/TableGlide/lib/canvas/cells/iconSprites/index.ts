// Re-export types
export type {
  ButtonIcon,
  IconDefinition,
  IconLoadCallback,
  IconSpriteOptions,
  IconSpriteStats,
  RegisterOptions,
  ResolvedIcon,
} from './types';

// Re-export utilities
export { createSvgDataUrl, getDpr, hashString } from './utils';

// Re-export the main class
export { IconSpriteManager } from './IconSpriteManager';

export {
  defaultIconManager,
  drawIcon,
  drawIconDirect,
  getIconImageDirect,
  getIconSprite,
  getIconSpriteStats,
  onAnyIconLoad,
  preloadIconSprites,
  registerIconDefinitions,
  resetIconSpriteCache,
} from './defaultIconManager';
