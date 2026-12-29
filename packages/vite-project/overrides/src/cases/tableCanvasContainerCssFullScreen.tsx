import {
  type ColumnConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

import type { OverrideCase } from '../kit';

type Row = { id: number; name: string };

const columns: readonly ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID' },
  { key: 'name', name: 'Название' },
];
const rows: Row[] = [
  { id: 1, name: 'Первая' },
  { id: 2, name: 'Вторая' },
];

// Корневой контейнер таблицы: класс из tableCanvasClassNames
const TARGET = '.rdg-container-all';

export default {
  title: '`tableConfig.containerCss` с `margin` и полноэкранный режим',
  finding: 'I6',
  View: () => (
    <TableCanvas
      columnConfig={columns}
      rows={rows}
      tableConfig={{
        containerStyle: { height: 400 },
        // outline полноэкранный режим не задаёт: по нему видно, что
        // containerCss применён
        containerCss: { margin: '40px', outlineStyle: 'dashed' },
        fullScreenEnabled: { defaultOpened: true },
      }}
    />
  ),
  checks: [
    {
      name: 'outline из containerCss',
      target: TARGET,
      property: 'outline-style',
      expected: 'dashed',
    },
    {
      name: 'margin полноэкранного режима',
      target: TARGET,
      property: 'margin-top',
      expected: '16px',
    },
  ],
} satisfies OverrideCase;
