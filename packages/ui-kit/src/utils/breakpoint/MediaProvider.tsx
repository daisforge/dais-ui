import React, { FC } from 'react';
import { ThemeProvider } from 'styled-components';

import { DEFAULT_BREAKPOINT_CONFIG } from './const';
import { MediaProviderProps } from './types';
import { mediaUtils } from './utils';

/**
 * Кладёт медиазапросы `media` в тему styled-components (`theme.media`).
 *
 * @deprecated Для логики в React используйте `BreakpointProvider` и
 * `useBreakpoint`, для стилей — `breakP` из `@daisforge/ui` в своём
 * `@media`. Будет удалён в следующей major-версии.
 */
export const MediaProvider: FC<MediaProviderProps> = ({
  breakpointConfig = DEFAULT_BREAKPOINT_CONFIG,
  children,
}) => (
  <ThemeProvider
    theme={{
      media: mediaUtils(breakpointConfig),
    }}
  >
    {children}
  </ThemeProvider>
);
