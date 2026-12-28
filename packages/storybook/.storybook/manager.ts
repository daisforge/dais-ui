import { addons } from 'storybook/manager-api';
import type {
  API_PreparedIndexEntry,
  API_StatusObject,
} from 'storybook/internal/types';
import theme from './theme';

// Страница со ссылкой на публичный Storybook нужна только в копиях, например во
// внутреннем контуре. Адрес целиком внесён в PRESERVED_TOKENS
// (scripts/white-label/rename-artifact.mjs) — меняйте вместе.
const isPublicStorybook =
  window.location.hostname ===
  new URL('https://daisforge.github.io/dais-ui/').hostname;

addons.setConfig({
  theme,
  sidebar: {
    filters: {
      patterns: (
        item: API_PreparedIndexEntry & {
          status: Record<string, API_StatusObject | null>;
        }
      ): boolean => {
        const tags = item.tags ?? [];
        if (isPublicStorybook && tags.includes('hideOnPublicStorybook')) {
          return false;
        }
        return !tags.includes('hideInSidebar');
      },
    },
  },
});
