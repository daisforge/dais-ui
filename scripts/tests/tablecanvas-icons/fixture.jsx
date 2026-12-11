import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { GlobalStyle } from '@ui-kit/styles';
import { IconAttentionTriangleFill } from '@ui-kit/icons';
import { textWarning } from '@ui-kit/tokens/color';

const query = new URLSearchParams(location.search);
const delayed = location.pathname === '/skeleton/';
const exampleRows = [
  { id: 'p', name: 'Parent', subRows: [{ id: 'c', name: 'Child' }] },
];
const scrollRows = Array.from({ length: 100 }, (_, i) => ({
  id: 'row-' + i,
  name: 'Строка ' + i,
}));
const getSubRows = (row) => row.subRows;
const rowKeyGetter = (row) => row.id;
const badge = () => (
  <Canvas.Container direction="row" gap={4} alignItems="center">
    <Canvas.Badge
      size="m"
      transparent
      view="warning"
      text="Статус"
      leftIcon={<IconAttentionTriangleFill size="xs" color={textWarning} />}
    />
    <Canvas.Badge size="m" transparent view="default" text="+2" />
  </Canvas.Container>
);
const columns = [
  {
    key: 'name',
    name: 'Иерархия',
    width: 440,
    subRow: { isColumnWithArrow: true, parentKeyAsDefault: true },
  },
  {
    key: 'status',
    name: 'Статус',
    width: 300,
    renderCell: ({ row }) =>
      query.has('scroll') && row.id !== 'row-0' ? null : badge(),
    renderSubRowCell: badge,
    subRow: { renderSubRowCell: badge },
  },
];

function TableExample({ index }) {
  const [rows, setRows] = useState(
    delayed ? null : query.has('scroll') ? scrollRows : exampleRows,
  );
  const expandedIdsState = useState(new Set(['p']));
  useEffect(() => {
    if (!delayed) return;
    const controller = new AbortController();
    async function loadRows() {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      const response = await fetch('/rows', { signal: controller.signal });
      if (!response.ok) throw Error('HTTP ' + response.status);
      const data = await response.json();
      await document.fonts.ready;
      if (!controller.signal.aborted) setRows(data);
    }
    loadRows().catch((error) => {
      if (!controller.signal.aborted) throw error;
    });
    return () => controller.abort();
  }, []);
  return (
    <section data-probe-table={index} data-loading={rows === null}>
      <TableCanvas
        rows={rows ?? []}
        columnConfig={columns}
        tableConfig={{
          debug: query.has('debug')
            ? { icons: true, label: 'fixture-' + index }
            : undefined,
          iconRendering: query.has('direct') ? 'decoded-svg' : undefined,
          isLoading: rows === null,
          subRows: { getSubRows, rowKeyGetter, expandedIdsState },
          rowSize: { default: 'medium' },
          containerStyle: { height: '500px' },
        }}
      />
    </section>
  );
}
const root = createRoot(document.getElementById('root'));
window.unmountTableFixture = () => root.unmount();
root.render(
  <>
    <GlobalStyle theme="light" />
    <TableExample index={0} />
    {query.get('tables') === '2' && <TableExample index={1} />}
  </>,
);
