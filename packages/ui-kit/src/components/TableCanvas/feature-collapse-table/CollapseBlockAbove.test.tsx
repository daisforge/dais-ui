import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import {
  COLLAPSE_DECOR_DELAY,
  COLLAPSE_DECOR_FADE,
  DURATION,
} from '@ui-kit/components/TableCanvasSharedConstants';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { HEIGHT_CONTROL_BLOCK } from '../styles/getReservedTableHeight';
import { TABLE_BORDER_RADIUS } from '../styles/styles.constants';
import { getControlBlockHeight } from '../widgets/control-block/control-block.constants';
import { CollapseBlockAbove } from './CollapseBlockAbove';
import styles from './CollapseBlockAbove.module.css';
import { TitleBlock } from './TitleBlock';
import titleStyles from './TitleBlock.module.css';

const collapse = vi.hoisted(() => ({
  value: {
    isCollapsed: false,
    enableCollapse: false,
    titleText: 'Реестр задач' as string | undefined,
    titleRender: undefined as React.ReactNode,
  },
}));

vi.mock('../contexts', () => ({
  useTableCollapse: () => collapse.value,
}));

afterEach(cleanup);

beforeEach(() => {
  collapse.value = {
    isCollapsed: false,
    enableCollapse: false,
    titleText: 'Реестр задач',
    titleRender: undefined,
  };
});

const rootOf = (container: HTMLElement) => {
  const root = container.firstElementChild;
  if (!(root instanceof HTMLElement)) throw new Error('блок не отрисован');
  return root;
};

const readCss = (file: string) =>
  readFileSync(join(import.meta.dirname, file), 'utf8').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  );

describe('CollapseBlockAbove', () => {
  it('переводит пропсы в data-атрибуты и переменную высоты', () => {
    collapse.value.isCollapsed = true;
    const { container } = render(
      <CollapseBlockAbove activeView="rows" $borderTopRounded size="xs" />,
    );
    const root = rootOf(container);

    expect(root.classList.contains(styles.root)).toBe(true);
    // Box сохраняет свой класс рядом с классом модуля
    expect(root.classList.contains('Box-root')).toBe(true);
    expect(root.dataset).toMatchObject({
      view: 'rows',
      borderTopRounded: 'true',
      collapsed: 'true',
    });
    expect(root.style.getPropertyValue('--table-collapse-block-height')).toBe(
      `${getControlBlockHeight('xs')}px`,
    );
    expect(
      root.getAttributeNames().filter((name) => name.includes('$')),
    ).toEqual([]);
  });

  it('без флагов не ставит атрибуты и рисует заголовок нужного размера', () => {
    const { container, getByText } = render(
      <CollapseBlockAbove activeView="cards" $borderTopRounded={false} />,
    );
    const root = rootOf(container);

    expect(root.dataset['view']).toBe('cards');
    expect(root.dataset['borderTopRounded']).toBeUndefined();
    expect(root.dataset['collapsed']).toBeUndefined();
    const title = getByText('Реестр задач');
    expect(title.classList.contains(styles.title)).toBe(true);
    expect(title.dataset['size']).toBe('m');
  });

  it('ничего не рисует без коллапсинга и заголовка', () => {
    collapse.value.titleText = undefined;
    const { container } = render(
      <CollapseBlockAbove activeView="rows" $borderTopRounded />,
    );

    expect(container.firstElementChild).toBeNull();
  });
});

describe('TitleBlock', () => {
  it('переводит пропсы в data-атрибуты', () => {
    const { container, getByText } = render(
      <TitleBlock
        activeView="rows"
        $borderTopRounded
        text="Заголовок"
        size="xs"
      />,
    );
    const root = rootOf(container);

    expect(root.classList.contains(titleStyles.root)).toBe(true);
    expect(root.dataset).toMatchObject({
      view: 'rows',
      borderTopRounded: 'true',
    });
    const text = getByText('Заголовок');
    expect(text.classList.contains(titleStyles.text)).toBe(true);
    expect(text.dataset['size']).toBe('xs');
  });
});

describe('стили сворачивания совпадают с константами', () => {
  it('CollapseBlockAbove.module.css', () => {
    const css = readCss('CollapseBlockAbove.module.css');
    const radius = `${TABLE_BORDER_RADIUS}px`;

    expect(css).toContain(`border-top-left-radius: ${radius}`);
    expect(css).toContain(`border-bottom-left-radius: ${radius}`);
    // Без сворачивания декор переключается сразу, при сворачивании — с задержкой
    for (const delay of [0, COLLAPSE_DECOR_DELAY]) {
      expect(css).toContain(`all ${DURATION}s ease`);
      expect(css).toContain(`border-radius 0s linear ${delay}s`);
      expect(css).toContain(
        `border-bottom-color ${COLLAPSE_DECOR_FADE}s ease ${delay}s`,
      );
    }
  });

  it('TitleBlock.module.css', () => {
    const css = readCss('TitleBlock.module.css');

    expect(css).toContain(`height: ${HEIGHT_CONTROL_BLOCK}px`);
    expect(css).toContain(`max-height: ${HEIGHT_CONTROL_BLOCK}px`);
    expect(css).toContain(`border-top-left-radius: ${TABLE_BORDER_RADIUS}px`);
  });
});
