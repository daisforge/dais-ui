import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { act, cleanup, render } from '@testing-library/react';
import React, { type ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { PopoverInTable } from '../components/PopoverContainer';
import styles from '../components/PopoverContainer.module.css';
import {
  FILTER_POPOVER_PADDING,
  POPOVER_CONTENT_BORDER_RADIUS,
} from '../constants';
import {
  type TablePopoverContextValue,
  TablePopoverProvider,
  useTablePopover,
} from '../context';
import { useTablePopoverState } from '../hooks/useTablePopoverState';

vi.mock('../../contexts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../contexts')>()),
  useTableResizeObserver: () => undefined,
}));
// Окно и содержимое фильтра заменены: проверяем только свою разметку.
vi.mock('@ui-kit/components/PopoverBeta', () => ({
  PopoverBeta: ({
    className,
    target,
    children,
  }: {
    className?: string;
    target: ReactNode;
    children: ReactNode;
  }) => (
    <div data-testid="popover" className={className}>
      {target}
      {children}
    </div>
  ),
}));
vi.mock(
  '../../feature-filtering/header-filter-button/column-filter-content',
  () => ({ ColumnFilterContent: () => null }),
);

// Окно фильтра следит за своим размером; в jsdom ResizeObserver нет.
vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}

    disconnect() {}
  },
);

let api: TablePopoverContextValue | null = null;

const Table = () => {
  const value = useTablePopoverState();
  return (
    <TablePopoverProvider value={value}>
      <PopoverInTable />
      <Probe />
    </TablePopoverProvider>
  );
};

const Probe = () => {
  api = useTablePopover();
  return null;
};

afterEach(() => {
  cleanup();
  api = null;
});

describe('PopoverContainer.module.css', () => {
  // Импорт модуля в тестах подменён, поэтому исходник читается с диска
  const css = readFileSync(
    join(import.meta.dirname, '../components/PopoverContainer.module.css'),
    'utf8',
  ).replace(/\/\*[\s\S]*?\*\//g, '');

  it('отступ и скругление окна фильтра совпадают с константами', () => {
    const content = css.slice(css.indexOf('.content {'));
    expect(content).toContain(`padding: ${FILTER_POPOVER_PADDING}px;`);
    expect(content).toContain(
      `border-radius: ${POPOVER_CONTENT_BORDER_RADIUS}px;`,
    );
  });
});

describe('PopoverInTable: якорь и окно фильтра', () => {
  it('свой контент: якорь с положением и размером в переменных, клики проходят', () => {
    const { container } = render(<Table />);
    act(() => {
      api?.open({
        position: { x: 10, y: 20 },
        anchorSize: { width: 30, height: 40 },
        contentType: 'custom',
        render: () => <span data-testid="custom" />,
      });
    });
    const anchor = container.querySelector<HTMLElement>(`.${styles.anchor}`);

    expect(anchor).not.toBeNull();
    expect(anchor?.dataset['passThrough']).toBe('true');
    expect(anchor?.style.getPropertyValue('--popover-anchor-x')).toBe('10px');
    expect(anchor?.style.getPropertyValue('--popover-anchor-y')).toBe('20px');
    expect(anchor?.style.getPropertyValue('--popover-anchor-width')).toBe(
      '30px',
    );
    expect(anchor?.style.getPropertyValue('--popover-anchor-height')).toBe(
      '40px',
    );
    expect(anchor?.querySelector('[data-testid="custom"]')).not.toBeNull();
    // Служебные пропсы sc-версии не доходят до DOM
    expect(anchor?.outerHTML).not.toMatch(/\$|passthrough=/i);
  });

  it('фильтр: окно, скрытый target и контент со своими классами', () => {
    const { container, getByTestId } = render(<Table />);
    act(() => {
      api?.open({
        position: { x: 0, y: 0 },
        contentType: 'filter',
        contentData: {
          columnConfig: { key: 'a', filtering: { component: 'custom' } },
        },
      });
    });
    const anchor = container.querySelector<HTMLElement>(`.${styles.anchor}`);
    const popover = getByTestId('popover');

    // Без размера якорь занимает 1px
    expect(anchor?.style.getPropertyValue('--popover-anchor-width')).toBe(
      '1px',
    );
    expect(popover.classList.contains(styles.popover)).toBe(true);
    const trigger = popover.querySelector<HTMLElement>(
      '[data-popover-trigger]',
    );
    expect(trigger?.classList.contains(styles.hiddenTrigger)).toBe(true);
    const content = popover.querySelector<HTMLElement>(`.${styles.content}`);
    expect(content?.dataset['customFilter']).toBe('true');
  });
});
