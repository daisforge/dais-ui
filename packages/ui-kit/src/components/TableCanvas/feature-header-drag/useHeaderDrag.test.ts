import { act, renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import { useHeaderDrag } from './useHeaderDrag';

const columns = [
  { key: 'city', name: 'Город' },
  {
    key: 'finance',
    name: 'Финансы',
    children: [
      { key: 'plan', name: 'План' },
      { key: 'fact', name: 'Факт' },
    ],
  },
  { key: 'team', name: 'Команда' },
];

it('сохраняет порядок внутри ветви при переносе родителя и обновлении данных', () => {
  const onMove = vi.fn();
  const { result, rerender } = renderHook(
    ({ enabled, name }) =>
      useHeaderDrag([{ key: 'city', name }, ...columns.slice(1)], {
        enabled,
        onMove,
      }),
    { initialProps: { enabled: true, name: 'Город' } },
  );
  const drag = () => result.current.experimental?.headerDrag;
  expect(drag()?.canDrop('plan', 'team', 'after')).toBe(true);
  expect(drag()?.canDrop('finance', 'city', 'before')).toBe(true);
  expect(drag()?.canDrop('finance', 'plan', 'after')).toBe(false);
  expect(drag()?.canDrop('plan', 'fact', 'before')).toBe(false);
  expect(drag()?.canDrop('plan', 'fact', 'after')).toBe(true);
  expect(onMove).not.toHaveBeenCalled();
  act(() => drag()?.onDrop('plan', 'fact', 'after'));
  act(() => drag()?.onDrop('finance', 'city', 'before'));
  rerender({ enabled: false, name: 'Регион' });
  expect(drag()).toBeUndefined();
  const leaves = result.current.columnConfigWithGroupsInfo.columnConfig;
  expect(leaves.map((c) => c.key)).toEqual(['fact', 'plan', 'city', 'team']);
  expect(leaves[0]?.[COLUMN_GROUPS_SYMBOL]).toEqual(['finance']);
  expect(leaves[2]?.name).toBe('Регион');
  expect(columns[1]?.children?.[0]?.key).toBe('plan');
  expect(onMove).toHaveBeenCalledTimes(2);
});

it('учитывает запреты потомка, список разрешённых сторон и дополнительное правило', () => {
  const { result } = renderHook(() =>
    useHeaderDrag(columns, {
      disabledKeys: ['plan'],
      rules: { team: { before: ['city'] } },
      canDrop: (move) => move.sourceKey !== 'city',
    }),
  );
  const drag = result.current.experimental?.headerDrag;
  expect(drag?.canDrag('finance')).toBe(false);
  expect(drag?.canDrag('plan')).toBe(false);
  expect(drag?.canDrag('unknown')).toBe(false);
  expect(drag?.canDrop('team', 'city', 'after')).toBe(false);
  expect(drag?.canDrop('team', 'city', 'before')).toBe(true);
  expect(drag?.canDrop('city', 'team', 'after')).toBe(false);
});

it('без конфигурации сохраняет порядок и не передаёт обработчики движку', () => {
  const { result } = renderHook(() => useHeaderDrag(columns));
  expect(
    result.current.columnConfigWithGroupsInfo.columnConfig.map((c) => c.key),
  ).toEqual(['city', 'plan', 'fact', 'team']);
  expect(result.current.experimental).toBeUndefined();
});

it('переносит лист между чужими колонками с его исходным путём и различает повторяющиеся части группы', () => {
  const data = [
    { key: 'money', name: 'Финансы', children: columns.slice(1, 2) },
    {
      key: 'audience',
      name: 'Аудитория',
      children: [
        { key: 'visits', name: 'Визиты' },
        { key: 'score', name: 'Оценка' },
      ],
    },
  ];
  const { result } = renderHook(() => useHeaderDrag(data, {}));
  const leaves = () => result.current.columnConfigWithGroupsInfo.columnConfig;
  const drag = () => result.current.experimental?.headerDrag;
  expect(drag()?.canDrop('score', 'fact', 'before')).toBe(true);
  act(() => drag()?.onDrop('score', 'fact', 'before'));
  expect(leaves().map((c) => [c.key, c[COLUMN_GROUPS_SYMBOL]])).toEqual([
    ['plan', ['money', 'finance']],
    ['score', ['audience']],
    ['fact', ['money', 'finance']],
    ['visits', ['audience']],
  ]);
  expect(drag()?.canDrop('audience', 'money', 'before', 'score', 'plan')).toBe(
    true,
  );
  act(() => drag()?.onDrop('audience', 'money', 'before', 'score', 'plan'));
  expect(leaves().map((c) => c.key)).toEqual([
    'score',
    'plan',
    'fact',
    'visits',
  ]);
  act(() => drag()?.onDrop('score', 'visits', 'after'));
  expect(leaves().map((c) => c.key)).toEqual([
    'plan',
    'fact',
    'visits',
    'score',
  ]);
});
