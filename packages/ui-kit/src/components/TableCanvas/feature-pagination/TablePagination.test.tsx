import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { act, cleanup, render, screen } from '@testing-library/react';
import React, { type HTMLAttributes } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TABLE_BORDER_RADIUS } from '../styles/styles.constants';
import { TablePagination } from './TablePagination';
import styles from './TablePagination.module.css';

const observer = vi.hoisted(() => ({
  callback: null as ResizeObserverCallback | null,
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

vi.mock('../contexts', () => ({
  useRefTableContext: () => ({ current: null }),
}));
vi.mock('@ui-kit/utils', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@ui-kit/utils')>()),
  createSafeResizeObserver: (callback: ResizeObserverCallback) => {
    observer.callback = callback;
    return observer;
  },
}));
// Pagination заменён: проверяется, что ему передаётся, а не вёрстка sdds-finai
vi.mock('@ui-kit/components/Pagination', () => ({
  Pagination: ({
    className,
    'data-hide-quick-jump': hideQuickJump,
  }: HTMLAttributes<HTMLDivElement> & {
    'data-hide-quick-jump'?: boolean;
  }) => (
    <div
      data-testid="pagination"
      className={className}
      data-hide-quick-jump={hideQuickJump}
    />
  ),
}));

const emitWidth = (target: Element, width: number) => {
  const entry: ResizeObserverEntry = {
    target,
    contentRect: {
      x: 0,
      y: 0,
      width,
      height: 48,
      top: 0,
      right: width,
      bottom: 48,
      left: 0,
      toJSON: () => ({}),
    },
    borderBoxSize: [{ blockSize: 48, inlineSize: width }],
    contentBoxSize: [],
    devicePixelContentBoxSize: [],
  };
  act(() => observer.callback?.([entry], observer));
};

beforeEach(() => {
  observer.callback = null;
});
afterEach(cleanup);

describe('TablePagination', () => {
  it('ставит класс блока и склеивает класс Pagination с классом потребителя', () => {
    render(
      <TablePagination
        setPaginationHeight={vi.fn()}
        count={300}
        perPage={20}
        value={1}
        className="consumer"
      />,
    );
    const pagination = screen.getByTestId('pagination');
    const block = pagination.parentElement;

    expect(block?.classList.contains(styles.root)).toBe(true);
    expect(pagination.classList.contains(styles.pagination)).toBe(true);
    expect(pagination.classList.contains('consumer')).toBe(true);
    expect(pagination.dataset['hideQuickJump']).toBeUndefined();
  });

  it('без быстрого перехода на узкой таблице ставит data-hide-quick-jump', () => {
    render(
      <TablePagination
        setPaginationHeight={vi.fn()}
        count={300}
        perPage={20}
        value={8}
        responsiveSlots
      />,
    );
    const pagination = screen.getByTestId('pagination');
    const block = pagination.parentElement;
    if (!block) throw new Error('нет блока пагинации');

    emitWidth(block, 1000);
    expect(pagination.dataset['hideQuickJump']).toBeUndefined();

    emitWidth(block, 400);
    expect(pagination.dataset['hideQuickJump']).toBe('true');
  });

  it('скругление в CSS совпадает с TABLE_BORDER_RADIUS', () => {
    const css = readFileSync(
      join(import.meta.dirname, 'TablePagination.module.css'),
      'utf8',
    ).replace(/\/\*[\s\S]*?\*\//g, '');

    expect(css).toContain(
      `border-bottom-left-radius: ${TABLE_BORDER_RADIUS}px`,
    );
    expect(css).toContain(
      `border-bottom-right-radius: ${TABLE_BORDER_RADIUS}px`,
    );
  });
});
