import React from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, TableCanvas } from '@ui-kit/components/TableCanvas';
import { IconAttentionTriangleFill } from '@ui-kit/icons';
import { GlobalStyle } from '@ui-kit/styles';
import { textWarning } from '@ui-kit/tokens/color';

const rows = Array.from({ length: 10 }, (_, n) => ({
  id: String(n),
  name: 'Строка ' + n,
  subRows: [{ id: n + '-1', name: 'Подстрока' }],
}));

const status = () => (
  <Canvas.Container direction="row" gap={4}>
    <Canvas.Badge
      view="warning"
      size="m"
      transparent
      text="Ожидает решения"
      leftIcon={<IconAttentionTriangleFill size="xs" color={textWarning} />}
    />
    <Canvas.Badge view="default" size="m" transparent text="+2" />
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
    renderCell: status,
    subRow: { renderSubRowCell: status },
  },
];
function Example() {
  const [loading, setLoading] = React.useState(true);
  const expandedIdsState = React.useState(new Set<string>());
  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <GlobalStyle theme="light" />
      <TableCanvas
        rows={loading ? [] : rows}
        columnConfig={columns}
        tableConfig={{
          isLoading: loading,
          subRows: {
            getSubRows: (row) => row.subRows,
            rowKeyGetter: (row) => row.id,
            expandedIdsState,
          },
          rowSize: { default: 'medium' },
          containerStyle: { height: '500px' },
        }}
      />
    </>
  );
}
createRoot(document.getElementById('root')!).render(<Example />);
