import React, { useEffect, useMemo, useState } from 'react';

import { BreakpointContext } from './BreackpointContext';
import { DEFAULT_BREAKPOINT, DEFAULT_BREAKPOINT_CONFIG } from './const';
import { MediaProvider } from './MediaProvider';
import { Breakpoint, BreakpointProviderProps } from './types';

export const BreakpointProvider: React.FC<BreakpointProviderProps> = ({
  children,
  breakpointConfig = DEFAULT_BREAKPOINT_CONFIG,
}) => {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>(DEFAULT_BREAKPOINT);

  // Подписка на изменение ширины экрана с помощью matchMedia (срабатывает только при пересечении определенных границ)
  useEffect(() => {
    const mediaQueryLists = Object.entries(breakpointConfig).map(
      ([key, value]) => ({
        key: key as Breakpoint,
        mql: window.matchMedia(`(max-width: ${value}px)`),
      }),
    );

    // Шире самой крупной границы не совпадает ни один max-width: экран относится
    // к самому крупному брейкпоинту, как и в media.up/only из utils.ts
    const largestBreakpoint = mediaQueryLists.reduce<Breakpoint>(
      (largest, { key }) =>
        breakpointConfig[key] > breakpointConfig[largest] ? key : largest,
      DEFAULT_BREAKPOINT,
    );

    const handleBreakpointChange = () => {
      const newBreakpoint =
        mediaQueryLists.find(({ mql }) => mql.matches)?.key ??
        largestBreakpoint;
      setBreakpoint(newBreakpoint);
    };

    handleBreakpointChange();

    mediaQueryLists.forEach(({ mql }) => {
      mql.addEventListener('change', handleBreakpointChange);
    });

    return () => {
      mediaQueryLists.forEach(({ mql }) => {
        mql.removeEventListener('change', handleBreakpointChange);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const providerValue = useMemo(
    () => ({ breakpoint, breakpointConfig }),
    [breakpoint, breakpointConfig],
  );

  return (
    <BreakpointContext.Provider value={providerValue}>
      <MediaProvider breakpointConfig={breakpointConfig}>
        {children}
      </MediaProvider>
    </BreakpointContext.Provider>
  );
};
