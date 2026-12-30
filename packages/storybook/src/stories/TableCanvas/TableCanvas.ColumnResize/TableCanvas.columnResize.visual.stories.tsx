import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import type { DataEditorRef } from '@ui-kit/components/TableCanvas/TableGlideInstance/type';
import { createRef, useMemo, useState } from 'react';

import { gridReady } from '../visual-helpers';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Column Resize/Управляемые ширины',
  // Сценарий нужен только для браузерной регрессии и не должен отображаться
  // в каталоге историй для потребителей.
  tags: ['!autodocs', '!dev'],
};
export default meta;

type Row = { a: string; b: string; c: string };
type ResizeEventCounts = { start: number; resize: number; end: number };
const tableRef = createRef<DataEditorRef>();
let resizeEventCounts: ResizeEventCounts = { start: 0, resize: 0, end: 0 };
let resetControlledWidths = () => {};
// В режиме `all` Glide включает асинхронное пакетное измерение после 1024 строк.
const rows: Row[] = Array.from({ length: 1200 }, (_, index) => ({
  a: 'A',
  b: 'Значение второй колонки',
  c:
    index === 1199
      ? 'Третий столбец с длинным текстом за пределами видимой области'
      : 'Третий столбец',
}));

function ControlledColumns() {
  const [widths, setWidths] = useState([320, 320, 320]);
  resetControlledWidths = () => {
    resizeEventCounts = { start: 0, resize: 0, end: 0 };
    setWidths([320, 320, 320]);
  };
  const columns = useMemo<ColumnConfig<Row>[]>(
    () =>
      (['a', 'b', 'c'] as const).map((key, index) => ({
        key,
        name: key.toUpperCase(),
        width: widths[index],
      })),
    [widths],
  );
  return (
    <>
      <output aria-label="Ширины колонок">{JSON.stringify(widths)}</output>
      <TableCanvas
        refTable={tableRef}
        rows={rows}
        columnConfig={columns}
        tableConfig={{
          containerStyle: { height: 200, width: 1100 },
          autoSizeColumnScope: 'all',
          autoSizeSelectedColumns: true,
          resizableColumn: true,
          onColumnResizeStart: () => {
            resizeEventCounts.start += 1;
          },
          onColumnResizeEnd: () => {
            resizeEventCounts.end += 1;
          },
          onColumnResize: (column, width) => {
            resizeEventCounts.resize += 1;
            const index = columns.findIndex((item) => item.key === column.id);
            setWidths((current) =>
              current.map((value, i) => (i === index ? width : value)),
            );
          },
        }}
      />
    </>
  );
}

export const AutoSizeControlledColumns: StoryObj = {
  name: 'Автоподбор трёх выбранных колонок с управляемыми ширинами',
  render: () => <ControlledColumns />,
  play: async ({ canvasElement }) => {
    await gridReady(tableRef);
    const bounds = (index: number) => {
      const value = tableRef.current?.getBounds(index, -1);
      if (!value) throw new Error('Геометрия колонки недоступна');
      return value;
    };
    const previewWindow = canvasElement.ownerDocument.defaultView as
      | (Window & {
          __tableCanvasAutoSizeGeometry?: () => {
            boundaryX: number;
            lastBoundaryX: number;
            centerY: number;
            widths: number[];
            startX: number;
            endX: number;
            cellY: number;
            events: ResizeEventCounts;
          };
          __tableCanvasResetControlledWidths?: () => void;
        })
      | null;
    if (!previewWindow) throw new Error('Окно Storybook недоступно');
    previewWindow.__tableCanvasAutoSizeGeometry = () => {
      const middle = bounds(1);
      const firstHeader = tableRef.current?.getBounds(0, -1);
      const lastHeader = tableRef.current?.getBounds(2, -1);
      if (!firstHeader || !lastHeader)
        throw new Error('Заголовки таблицы недоступны');
      return {
        boundaryX: middle.x + middle.width,
        lastBoundaryX: lastHeader.x + lastHeader.width,
        centerY: middle.y + middle.height / 2,
        widths: [bounds(0).width, middle.width, bounds(2).width],
        startX: firstHeader.x + firstHeader.width / 2,
        endX: lastHeader.x + lastHeader.width / 2,
        cellY: firstHeader.y + firstHeader.height / 2,
        events: { ...resizeEventCounts },
      };
    };
    previewWindow.__tableCanvasResetControlledWidths = resetControlledWidths;
  },
};
