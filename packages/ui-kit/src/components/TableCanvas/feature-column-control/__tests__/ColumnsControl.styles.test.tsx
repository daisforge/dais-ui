import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { KeyTextMap } from '../../feature-key-text/types';
import { DEFAULT_TABLE_TRANSITION_DELAY } from '../../styles/styles.constants';
import { ChangeAllButtonsBlock } from '../ChangeAllButtonsBlock';
import styles from '../ColumnsControl.module.css';
import { ColumnsList } from '../ColumnsList';
import { ConfirmOrResetBlock } from '../ConfirmOrResetBlock';
import { DragButton } from '../dnd/DragButton';
import type { ColumnsControlConfig } from '../types';

afterEach(cleanup);

const columnConfig = [
  { key: 'a', name: 'A' },
  { key: 'b', name: 'B' },
  { key: 'c', name: 'C' },
];

const config: ColumnsControlConfig = {
  enable: true,
  reorderingAside: true,
  pinning: true,
  hiding: true,
  switchDomMetadata: { className: 'consumer-switch' },
};

const renderList = (searchQuery = '') =>
  render(
    <ColumnsList
      searchQuery={searchQuery}
      columnsOrder={['a', 'b', 'c']}
      onColumnsReorder={vi.fn()}
      setPinnedCols={vi.fn()}
      setHiddenCols={vi.fn()}
      columnConfig={columnConfig}
      columnsControlConfig={config}
      colsWithKeyTextMap={new Map() as KeyTextMap}
      keyText="text"
      tableConfigKeyTextBoolean={false}
      disableHidingSet={new Set()}
      disablePinningSet={new Set()}
      pinnedColsSet={new Set()}
      hiddenColsSet={new Set()}
    />,
  );

const item = (container: HTMLElement, key: string) => {
  const found = container.querySelector<HTMLElement>(`.drag-item[id="${key}"]`);
  if (!found) throw new Error(`Нет строки ${key}`);
  return found;
};

const withoutServiceProps = (root: Element) =>
  [root, ...Array.from(root.querySelectorAll('*'))].flatMap((node) =>
    node.getAttributeNames().filter((name) => name.includes('$')),
  );

describe('ColumnsList: стили', () => {
  it('классы модуля рядом с публичными классами строк и классом потребителя', () => {
    const { container } = renderList();
    const list = container.firstElementChild;

    expect(list?.classList.contains(styles.dragContainer)).toBe(true);
    expect(list?.getAttribute('data-empty-search')).toBeNull();

    const row = item(container, 'a');
    expect(row.classList.contains(styles.dragItem)).toBe(true);
    expect(row.getAttribute('draggable')).toBe('true');
    expect(row.dataset['over']).toBeUndefined();

    const handle = row.querySelector<HTMLElement>('.drag-button');
    expect(handle?.classList.contains(styles.dragButton)).toBe(true);
    expect(row.querySelector(`.${styles.itemLabel}`)).not.toBeNull();
    const switchBox = row.querySelector<HTMLElement>('.consumer-switch');
    expect(switchBox?.classList.contains(styles.itemSwitch)).toBe(true);

    expect(withoutServiceProps(container)).toEqual([]);
  });

  it('перетаскивание помечает строку назначения и ручку перетаскиваемой', () => {
    const { container } = renderList();

    act(() => {
      fireEvent.dragStart(item(container, 'a'), {
        dataTransfer: { dropEffect: '' },
      });
    });
    act(() => {
      fireEvent.dragOver(item(container, 'c'), {
        dataTransfer: { dropEffect: '' },
      });
    });
    act(() => {
      fireEvent.dragOver(item(container, 'c'), {
        dataTransfer: { dropEffect: '' },
      });
    });

    expect(item(container, 'c').dataset['over']).toBe('bottom');
    expect(item(container, 'b').dataset['over']).toBeUndefined();
    expect(
      item(container, 'a').querySelector<HTMLElement>('.drag-button')?.dataset[
        'dragging'
      ],
    ).toBe('true');
    expect(withoutServiceProps(container)).toEqual([]);
  });

  it('пустой поиск помечает контейнер', () => {
    const { container } = renderList('нет такого');

    expect(container.firstElementChild?.getAttribute('data-empty-search')).toBe(
      'true',
    );
  });
});

describe('DragButton: стили', () => {
  it('состояния — data-атрибуты', () => {
    const { container, rerender } = render(
      <DragButton
        itemIsDragging={false}
        itemIsHovered
        onMouseEnter={vi.fn()}
        onMouseLeave={vi.fn()}
      />,
    );
    const handle = container.firstElementChild;
    if (!(handle instanceof HTMLElement)) throw new Error('Нет ручки');

    expect(handle.classList.contains('drag-button')).toBe(true);
    expect(handle.classList.contains(styles.dragButton)).toBe(true);
    expect(handle.dataset['hovered']).toBe('true');
    expect(handle.dataset['dragging']).toBeUndefined();

    rerender(
      <DragButton
        itemIsDragging
        itemIsHovered={false}
        onMouseEnter={vi.fn()}
        onMouseLeave={vi.fn()}
      />,
    );
    expect(handle.dataset['hovered']).toBeUndefined();
    expect(handle.dataset['dragging']).toBe('true');
  });
});

describe('Блоки кнопок панели: стили', () => {
  it('кнопки «для всех» и общий свитч', () => {
    const { container } = render(
      <ChangeAllButtonsBlock
        clearLocalPinned={vi.fn()}
        disabledClearPinnedButton={false}
        resetToDefaultOrder={vi.fn()}
        disableResetToDefaultOrderButton={false}
        allColumnsIsVisible
        allColumnsVisibilityChanger={vi.fn()}
        columnsControlConfig={config}
      />,
    );
    const block = container.firstElementChild;

    expect(block?.classList.contains(styles.changeAllButtons)).toBe(true);
    expect(block?.querySelector(`.${styles.showAllSwitch}`)).not.toBeNull();
  });

  it('кнопки «Отменить» и «Применить»', () => {
    const { container } = render(
      <ConfirmOrResetBlock
        confirmAllLocalChanging={vi.fn()}
        resetAllLocalChanging={vi.fn()}
      />,
    );

    expect(
      container.firstElementChild?.classList.contains(styles.confirmBlock),
    ).toBe(true);
  });
});

describe('CSS панели столбцов совпадает с константами', () => {
  it('длительность перехода отступов', () => {
    const css = readFileSync(
      join(import.meta.dirname, '../ColumnsControl.module.css'),
      'utf8',
    ).replace(/\/\*[\s\S]*?\*\//g, '');

    expect(
      css.split(
        `transition: margin ${DEFAULT_TABLE_TRANSITION_DELAY} ease-in-out;`,
      ),
    ).toHaveLength(3);
  });
});
