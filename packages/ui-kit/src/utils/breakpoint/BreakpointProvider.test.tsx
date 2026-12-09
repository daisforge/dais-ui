import { cleanup, renderHook } from '@testing-library/react';
import { PropsWithChildren } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BreakpointProvider } from './BreakpointProvider';
import { BreakpointConfig } from './types';
import { useBreakpoint } from './useBreakpoint';

// jsdom не реализует matchMedia: эмулируем экран заданной ширины для запросов `(max-width: Npx)`
const mockScreenWidth = (width: number) => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => {
      const maxWidth = Number(/max-width:\s*(\d+)px/.exec(query)?.[1]);
      return {
        matches: width <= maxWidth,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      };
    }),
  );
};

const renderBreakpoint = (breakpointConfig?: BreakpointConfig) =>
  renderHook(() => useBreakpoint(), {
    wrapper: ({ children }: PropsWithChildren) => (
      <BreakpointProvider breakpointConfig={breakpointConfig}>
        {children}
      </BreakpointProvider>
    ),
  });

describe('BreakpointProvider', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it.each([
    [320, 'xs'],
    [1500, 'xl'],
    [2560, 'xxl'],
  ])('на ширине %ipx возвращает %s', (width, expected) => {
    mockScreenWidth(width);

    expect(renderBreakpoint().result.current.breakpoint).toBe(expected);
  });

  it('на экране шире xxl возвращает xxl, а не значение по умолчанию', () => {
    mockScreenWidth(3000);

    const { result } = renderBreakpoint();

    expect(result.current.breakpoint).toBe('xxl');
    expect(result.current.up('xl')).toBe(true);
  });

  it('с пользовательским breakpointConfig шире всех границ возвращает самый крупный брейкпоинт', () => {
    mockScreenWidth(5000);

    const { result } = renderBreakpoint({
      xs: 320,
      s: 600,
      m: 900,
      l: 4000,
      xl: 1600,
      xxl: 2000,
    });

    expect(result.current.breakpoint).toBe('l');
  });
});
