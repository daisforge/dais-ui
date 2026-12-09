import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { GlideProps } from '@ui-kit/components/TableGlide';
import { type SetStateAction, useCallback, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { EMPTY_SELECTION } from '../TableGlide/hooks/selection/gridSelection';
import type { GridSelection } from './index';
import { TableCanvas } from './TableCanvas';

const firstSelection: GridSelection = {
  ...EMPTY_SELECTION,
  current: {
    cell: [0, 0],
    range: { x: 0, y: 0, width: 1, height: 1 },
    rangeStack: [],
  },
};
const explicitSelection: GridSelection = {
  ...EMPTY_SELECTION,
  current: {
    cell: [0, 1],
    range: { x: 0, y: 1, width: 1, height: 1 },
    rangeStack: [],
  },
};

vi.mock('./widgets/control-block/ControlBlock.lazy', () => ({
  ControlBlockLazy: () => null,
}));

vi.mock('../TableGlide/styled', async (importOriginal) => {
  const { forwardRef } = await import('react');
  const Editor = forwardRef<HTMLDivElement, GlideProps>((props, _ref) => (
    <div>
      <output aria-label="Активная ячейка">
        {JSON.stringify(props.gridSelection?.current?.cell ?? null)}
      </output>
      <button
        type="button"
        onClick={() => props.onGridSelectionChange?.(firstSelection)}
      >
        Выделить первую ячейку
      </button>
    </div>
  ));
  Editor.displayName = 'TestEditor';

  return {
    ...(await importOriginal<typeof import('../TableGlide/styled')>()),
    StyledGlideDataEditor: Editor,
  };
});

const rows = [{ name: 'Первая строка' }, { name: 'Вторая строка' }];
const columns = [{ key: 'name', name: 'Название', width: 120 }];

function Table({
  page = 1,
  overlay = false,
  controlled = true,
  onSet,
  onChange,
}: {
  page?: number;
  overlay?: boolean;
  controlled?: boolean;
  onSet: (selection: SetStateAction<GridSelection>) => void;
  onChange: (selection: GridSelection) => void;
}) {
  const [selection, setSelection] = useState(EMPTY_SELECTION);
  const setControlledSelection = useCallback(
    (next: SetStateAction<GridSelection>) => {
      onSet(next);
      setSelection(next);
    },
    [onSet],
  );
  return (
    <>
      <button type="button" onClick={() => setSelection(explicitSelection)}>
        Выделить вторую ячейку извне
      </button>
      <TableCanvas
        rows={rows}
        columnConfig={columns}
        tableConfig={{
          loadingOverlay: { mode: 'replace', active: overlay },
          pagination: { value: page, perPage: 10, count: 40 },
          cellsSelection: {
            state: controlled ? [selection, setControlledSelection] : undefined,
            onChange,
          },
        }}
      />
    </>
  );
}

const label = 'Активная ячейка';

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  vi.stubGlobal(
    'ResizeObserver',
    vi.fn(() => ({
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: vi.fn(),
    })),
  );
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Выделение TableCanvas с заменяющим оверлеем', () => {
  it.each([true, false])(
    'один раз сообщает о сбросе при смене страницы под оверлеем, controlled=%s',
    (controlled) => {
      const onSet = vi.fn();
      const onChange = vi.fn();
      const show = (overlay = false, page = 1) => (
        <Table
          overlay={overlay}
          page={page}
          controlled={controlled}
          onSet={onSet}
          onChange={onChange}
        />
      );
      const { rerender } = render(show());
      fireEvent.click(
        screen.getByRole('button', { name: 'Выделить первую ячейку' }),
      );
      expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
      onSet.mockClear();
      onChange.mockClear();

      rerender(show(true));
      expect(screen.queryByLabelText(label)).toBeNull();
      expect(screen.getByText('Загрузка таблицы')).toBeTruthy();
      expect(onChange).not.toHaveBeenCalled();
      rerender(show(true, 2));
      expect(screen.queryByLabelText(label)).toBeNull();
      expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
      expect(onSet.mock.calls).toEqual(controlled ? [[EMPTY_SELECTION]] : []);

      rerender(show(false, 3));
      expect(screen.getByLabelText(label).textContent).toBe('null');
      rerender(show(false, 3));
      expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
      expect(onSet.mock.calls).toEqual(controlled ? [[EMPTY_SELECTION]] : []);
    },
  );

  it('при закрытии восстанавливает внешний выбор, заданный после смены страницы под оверлеем', () => {
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table overlay={overlay} page={page} onSet={onSet} onChange={onChange} />
    );
    const { rerender } = render(show());
    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить первую ячейку' }),
    );
    expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
    rerender(show(true));
    rerender(show(true, 2));
    expect(screen.queryByLabelText(label)).toBeNull();
    onSet.mockClear();
    onChange.mockClear();

    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить вторую ячейку извне' }),
    );
    rerender(show(false, 2));
    expect(screen.getByLabelText(label).textContent).toBe('[0,1]');
    rerender(show(false, 2));
    expect(onSet).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('сбрасывает внешний выбор ровно один раз при новой странице одновременно с закрытием', () => {
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table overlay={overlay} page={page} onSet={onSet} onChange={onChange} />
    );
    const { rerender } = render(show());
    rerender(show(true));
    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить вторую ячейку извне' }),
    );
    expect(screen.queryByLabelText(label)).toBeNull();
    expect(onSet).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();

    rerender(show(false, 2));
    expect(screen.getByLabelText(label).textContent).toBe('null');
    expect(onSet.mock.calls).toEqual([[EMPTY_SELECTION]]);
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
    rerender(show(false, 2));
    expect(onSet.mock.calls).toEqual([[EMPTY_SELECTION]]);
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
  });

  it('сообщает об одном сбросе неконтролируемого выбора, если страница изменилась при закрытии', () => {
    const onSet = vi.fn();
    const onChange = vi.fn();
    const show = (overlay = false, page = 1) => (
      <Table
        controlled={false}
        overlay={overlay}
        page={page}
        onSet={onSet}
        onChange={onChange}
      />
    );
    const { rerender } = render(show());
    fireEvent.click(
      screen.getByRole('button', { name: 'Выделить первую ячейку' }),
    );
    expect(screen.getByLabelText(label).textContent).toBe('[0,0]');
    onChange.mockClear();

    rerender(show(true));
    expect(screen.queryByLabelText(label)).toBeNull();
    expect(onChange).not.toHaveBeenCalled();

    rerender(show(false, 2));
    expect(screen.getByLabelText(label).textContent).toBe('null');
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
    rerender(show(false, 2));
    expect(onChange.mock.calls).toEqual([[EMPTY_SELECTION]]);
    expect(onSet).not.toHaveBeenCalled();
  });
});
