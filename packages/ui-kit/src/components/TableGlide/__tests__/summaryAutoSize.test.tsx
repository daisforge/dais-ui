import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import type { CanvasCell } from '../lib/canvas/cells/types';
import { Canvas } from '../lib/canvas';
import { TableGlide } from '../TableGlide';

const readCell = vi.hoisted(() => vi.fn());

vi.mock('../styled', async (importOriginal) => {
  const { forwardRef } = await import('react');
  const MockEditor = forwardRef<
    HTMLDivElement,
    {
      getCellContent: (cell: [number, number]) => unknown;
      getCellContentForAutoSize?: (cell: [number, number]) => unknown;
    }
  >(({ getCellContent, getCellContentForAutoSize }, _ref) => (
    <>
      <button
        type="button"
        onClick={() => readCell(getCellContent([0, 0]), getCellContent([0, 1]))}
      >
        Прочитать ячейки
      </button>
      <button type="button" onClick={() => readCell(getCellContentForAutoSize?.([0, 0]))}>
        Измерить ячейку
      </button>
    </>
  ));
  return {
    ...(await importOriginal<typeof import('../styled')>()),
    StyledGlideDataEditor: MockEditor,
  };
});

it('измеряет текст без вызова renderCell', () => {
  const renderCell = vi.fn(() => <Canvas.Container />);
  const getAutoSizeCellText = vi.fn((row: { name: string }) => row.name);
  render(
    <TableGlide
      rows={[{ name: 'Длинный текст' }]}
      columns={[{
        id: 'name',
        title: 'Название',
        width: 100,
        renderCell,
        getAutoSizeCellText,
        getAutoSizeCellExtraWidth: () => 24,
      }]}
    />,
  );
  renderCell.mockClear();
  fireEvent.click(screen.getByRole('button', { name: 'Измерить ячейку' }));
  const cell = readCell.mock.calls[0]![0] as CanvasCell;
  expect(cell.data.getAutoSizeText?.()).toBe('Длинный текст');
  expect(cell.data.getAutoSizeExtraWidth?.()).toBe(24);
  expect(renderCell).not.toHaveBeenCalled();
});

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
});

afterEach(() => {
  readCell.mockClear();
  vi.restoreAllMocks();
});

it('передаёт в измерение обычную строку и не вызывает её функции для итоговой', () => {
  const getAutoSizeCellText = vi.fn((row: { name: string }) =>
    row.name.toUpperCase(),
  );
  const getAutoSizeCellExtraWidth = vi.fn(
    (row: { indent: number }) => row.indent,
  );
  render(
    <TableGlide
      rows={[{ name: 'Строка', indent: 12 }]}
      bottomSummaryRows={[{ total: 42 }]}
      columns={[
        {
          id: 'name',
          title: 'Название',
          width: 100,
          getAutoSizeCellText,
          getAutoSizeCellExtraWidth,
          renderCell: () => <Canvas.Container />,
          renderSummaryCell: () => <Canvas.Container />,
        },
      ]}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Прочитать ячейки' }));
  const [dataCell, summaryCell] = readCell.mock.calls[0] as [
    CanvasCell,
    CanvasCell,
  ];
  expect(dataCell.data.getAutoSizeText?.()).toBe('СТРОКА');
  expect(dataCell.data.getAutoSizeExtraWidth?.()).toBe(12);
  expect(summaryCell.data.getAutoSizeText).toBeUndefined();
  expect(summaryCell.data.getAutoSizeExtraWidth).toBeUndefined();
  expect(getAutoSizeCellText).toHaveBeenCalledTimes(1);
  expect(getAutoSizeCellExtraWidth).toHaveBeenCalledTimes(1);
});
