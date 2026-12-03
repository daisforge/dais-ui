import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { FiltersActionsTooltip } from '../Tooltip';

// Popover из Plasma читает matchMedia, которого нет в jsdom.
beforeEach(() => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('FiltersActionsTooltip', () => {
  it('повторяющиеся подписи рендерятся без предупреждения о key', () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);

    render(
      <FiltersActionsTooltip
        opened
        groupLabel="Город"
        items={['Москва', 'Москва']}
      >
        <span>+2</span>
      </FiltersActionsTooltip>,
    );

    const missingKeyWarnings = consoleError.mock.calls.filter(([message]) =>
      String(message).includes('unique "key"'),
    );

    expect(screen.getAllByText('Москва')).toHaveLength(2);
    expect(missingKeyWarnings).toHaveLength(0);
  });
});
