import { Button } from '@ui-kit/components/Button';
import {
  type ColumnOrColumnGroupConfig,
  TableCanvas,
} from '@ui-kit/components/TableCanvas';
import React, { useState } from 'react';

export function PivotDemo() {
  type Column = ColumnOrColumnGroupConfig<Record<string, string>>;
  const [yearFirst, setYearFirst] = useState(true);
  const [tribeFirst, setTribeFirst] = useState(false);
  const [detached, setDetached] = useState(false);
  const [pending, setPending] = useState<{
    description: string;
    apply: () => void;
  }>();
  const [message, setMessage] = useState('');
  const rows = React.useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        org: `Офис ${i + 1}`,
        region: i % 2 ? 'Север' : 'Юг',
        tribe: `T-${i + 1}`,
        text: i % 2 ? 'Сервис' : 'Развитие',
        measure: 'План',
        y25q1: String(100 + i),
        y25q2: String(200 + i),
        y26q1: String(300 + i),
        y26q2: String(400 + i),
      })),
    [],
  );
  const { columns, levels } = React.useMemo(() => {
    const stack = (key: string, names: string[], children: Column[]) =>
      names.reduceRight<Column[]>(
        (nested, name, i) => [{ key: key + i, name, children: nested }],
        children,
      );
    const region = { key: 'region', name: 'Регион', width: 125 };
    const org = { key: 'org', name: 'Офис', width: 125 };
    const organization = stack(
      'orgLevel',
      ['Организация'],
      detached ? [org] : [org, region],
    );
    const tribe = stack(
      'pair',
      [''],
      [
        { key: 'tribe', name: 'Трайб', width: 130 },
        { key: 'text', name: '', width: 125 },
      ],
    );
    const left = tribeFirst
      ? [...tribe, ...organization]
      : [...organization, ...tribe];
    if (detached) left.push(...stack('attribute', [''], [region]));

    const axes = yearFirst ? ['Год', 'Квартал'] : ['Квартал', 'Год'];
    const levels = axes.map((name, i) => ({
      key: `label${i}`,
      name,
      values: new Set<string>(),
    }));
    const columns: Column[] = [
      ...stack('empty', ['', '', '', ''], left),
      ...stack(
        'label',
        [...axes, 'Активно', 'Синонимы', 'Описание'],
        [{ key: 'measure', name: 'Показатель', width: 180 }],
      ),
    ];
    const years = ['2025', '2026'];
    const quarters = ['Q1', 'Q2'];
    for (const outer of yearFirst ? years : quarters) {
      const key = `axis${outer}`;
      levels[0]?.values.add(key);
      const children: Column[] = [];
      for (const inner of yearFirst ? quarters : years) {
        const year = yearFirst ? outer : inner;
        const quarter = yearFirst ? inner : outer;
        const metric = `y${year.slice(-2)}${quarter.toLowerCase()}`;
        levels[1]?.values.add(`${metric}level0`);
        children.push(
          ...stack(
            `${metric}level`,
            [inner, '✓', '', ''],
            [{ key: metric, name: 'Значение', width: 145 }],
          ),
        );
      }
      columns.push({ key, name: outer, children });
    }
    return { columns, levels };
  }, [yearFirst, tribeFirst, detached]);

  return (
    <div style={{ margin: 16, font: '14px Arial, sans-serif' }}>
      <p>
        Потяните «Трайб» к «Организации», «Регион» к «Показателю» или верхний
        уровень оси под нижний. Чтобы вернуть «Регион», перенесите его на
        «Организацию». Доступен и Alt + M.
      </p>
      <TableCanvas
        rows={rows}
        columnConfig={columns}
        tableConfig={{
          rowMarkers: { startIndex: 1 },
          containerStyle: { height: 480 },
          columnsControl: {
            enable: true,
            hiding: false,
            pinning: false,
            reorderingAside: false,
            reorderingHeader: {
              enable: !pending,
              linkedColumns: [['tribe', 'text']],
              canDrag: (key) =>
                key === 'tribe' ||
                key === 'region' ||
                levels.some((level) => level.key === key),
              resolveDrag: (source) => {
                const level = levels.find((l) => l.key === source.key);
                if (!level) return {};
                return {
                  preview: 'header',
                  dimmed: [
                    {
                      from: level.key,
                      to: Array.from(level.values).at(-1) ?? level.key,
                      scope: 'level',
                    },
                  ],
                };
              },
              resolveTarget: ({ item, hit: { header: hover }, pointer }) => {
                if (!hover) return null;
                const key = item.source.key;
                if (key === 'tribe') {
                  if (hover.key !== 'orgLevel0' && hover.key !== 'org')
                    return null;
                  return {
                    kind: 'custom',
                    action: 'pair',
                    anchor: 'orgLevel0',
                    line: {
                      edge: tribeFirst ? 'right' : 'left',
                      span: 'branch',
                    },
                  };
                }
                if (key === 'region') {
                  if (detached && hover.key === 'orgLevel0')
                    return { kind: 'header', header: hover, side: 'inside' };
                  if (!detached && hover.key === 'measure')
                    return {
                      kind: 'custom',
                      action: 'detach',
                      anchor: hover.key,
                      line: { edge: 'left', span: 'cell' },
                    };
                  return null;
                }
                const index = levels.findIndex(
                  (l) => l.key === hover.key || l.values.has(hover.key),
                );
                const level = levels[index];
                if (
                  !level ||
                  key === level.key ||
                  pointer.yRatio < 0.5 !== (index === 0)
                )
                  return null;
                return {
                  kind: 'custom',
                  action: 'axes',
                  anchor: level.key,
                  line: {
                    edge: index === 0 ? 'top' : 'bottom',
                    span: {
                      from: level.key,
                      to: Array.from(level.values).at(-1) ?? level.key,
                    },
                  },
                };
              },
              onDrop: ({ item }) => {
                setMessage('');
                if (item.source.key === 'tribe') {
                  setPending({
                    description: 'Переместить «Трайб» вместе с текстом',
                    apply: () => setTribeFirst(!tribeFirst),
                  });
                } else if (item.source.key === 'region') {
                  setPending({
                    description: detached
                      ? 'Вернуть «Регион» в «Организацию»'
                      : 'Отделить «Регион»',
                    apply: () => setDetached(!detached),
                  });
                } else {
                  setPending({
                    description: 'Поменять местами год и квартал',
                    apply: () => setYearFirst(!yearFirst),
                  });
                }
              },
            },
          },
        }}
      />
      <div
        role="status"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginTop: 12,
        }}
      >
        {pending ? (
          <>
            {pending.description}?
            <Button
              size="xs"
              onClick={() => {
                pending.apply();
                setMessage('Изменения применены.');
                setPending(undefined);
              }}
            >
              Применить
            </Button>
            <Button
              size="xs"
              view="secondary"
              onClick={() => {
                setMessage('Перенос отменён.');
                setPending(undefined);
              }}
            >
              Отмена
            </Button>
          </>
        ) : (
          message
        )}
      </div>
    </div>
  );
}
