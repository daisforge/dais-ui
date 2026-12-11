import { cleanup, renderHook } from '@testing-library/react';
import { breakPoints } from '@ui-kit/constants';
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

  it('с пользовательским breakpointConfig шире последней границы возвращает xxl', () => {
    mockScreenWidth(2500);

    const { result } = renderBreakpoint({
      xs: 320,
      s: 600,
      m: 900,
      l: 1200,
      xl: 1600,
      xxl: 2000,
    });

    expect(result.current.breakpoint).toBe('xxl');
  });

  it.each([3000, 5000])(
    'на ширине %ipx не возвращает поле конфига вне Breakpoint',
    (width) => {
      mockScreenWidth(width);
      // Переменная с лишним полем проходит проверку типов BreakpointConfig
      const config = { ...breakPoints, wide: 4000 };

      expect(renderBreakpoint(config).result.current.breakpoint).toBe('xxl');
    },
  );

  it('определяет брейкпоинт по границам, а не по порядку ключей конфига', () => {
    mockScreenWidth(1500);

    const { result } = renderBreakpoint({
      xxl: 2560,
      xl: 1920,
      l: 1280,
      m: 960,
      s: 768,
      xs: 376,
    });

    expect(result.current.breakpoint).toBe('xl');
  });
});
