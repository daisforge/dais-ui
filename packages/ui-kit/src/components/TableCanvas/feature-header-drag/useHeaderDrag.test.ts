import { act, renderHook } from '@testing-library/react';
import { useState } from 'react';
import { expect, expectTypeOf, it, vi } from 'vitest';

import { COLUMN_GROUPS_SYMBOL } from '../feature-columns-grouping/columnGroupSymbol';
import { useLastLvlColumnConfig } from '../feature-columns-grouping/useLastLvlColumnConfig';
import { keyboardDecision, keyboardHeaders } from './keyboard';
import { createHeaderModel } from './model';
import type { HeaderDragConfig, HeaderDragLocation } from './types';
import { formatHeaderDragCount, useHeaderDrag } from './useHeaderDrag';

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
  {
    key: 'audience',
    name: 'Аудитория',
    children: [
      { key: 'visits', name: 'Визиты' },
      { key: 'score', name: 'Оценка' },
    ],
  },
];

const point = (key: string, leafKey = key, xRatio = 0.1) => ({
  key,
  leafKey,
  row: key === leafKey ? -1 : -2,
  x: 0,
  y: 0,
  width: 150,
  height: 33,
  xRatio,
  yRatio: 0.5,
});

function setup(
  initial?: HeaderDragConfig,
  pinned: string[] = [],
  sticky: string[] = [],
  hidden: string[] = [],
  initialOrder?: string[],
) {
  const hook = renderHook(
    ({ config }) => {
      const { columnConfig } = useLastLvlColumnConfig(columns);
      const [order, setOrder] = useState(
        () => initialOrder ?? columnConfig.map((c) => c.key),
      );
      const { experimental, panel } = useHeaderDrag({
        columns: columnConfig,
        config,
        order,
        setOrder,
        pairs: new Map(),
        pinned,
        loading: false,
        sticky,
        hidden,
      });
      return { drag: experimental?.headerDrag, order, panel };
    },
    { initialProps: { config: initial } },
  );
  function start(key: string, leaf = key) {
    return hook.result.current.drag?.resolveDrag?.(point(key, leaf));
  }
  function move(
    source: string,
    target: string,
    first = source,
    last = target,
    ratio = 0.1,
  ) {
    const location = point(target, last, ratio);
    const action = start(source, first)?.resolve(location, location);
    act(() => {
      action?.drop();
    });
    return action;
  }
  return { ...hook, start, move };
}

it('сохраняет порядок внутри ветви после её переноса и отключения жеста', () => {
  const onMove = vi.fn();
  const { result, move, rerender } = setup({ onMove });
  expect(move('plan', 'fact')).toBeNull();
  move('plan', 'fact', 'plan', 'fact', 0.9);
  expect(move('finance', 'city', 'plan')?.indicator).toBe('branch');
  rerender({ config: { enable: false } });
  expect(result.current.drag).toBeUndefined();
  expect(result.current.order).toEqual([
    'fact',
    'plan',
    'city',
    'visits',
    'score',
  ]);
  expect(columns[1]?.children?.[0]?.key).toBe('plan');
  expect(onMove).toHaveBeenCalledTimes(2);
  expect(onMove.mock.lastCall?.[0].nextOrder).toEqual(result.current.order);
});

it('учитывает блокировку потомка и одинаковые правила мест в панели и шапке', () => {
  const { result, move, rerender } = setup({
    disabledKeys: ['plan'],
    rules: { score: { before: ['city'] } },
    canDrop: (m) => m.sourceKey !== 'city',
  });
  const { panel, drag, order } = result.current;
  expect(drag?.canDrag('finance')).toBe(false);
  expect(drag?.canDrag('plan')).toBe(false);
  expect(drag?.canDrag('fact')).toBe(true);
  expect(drag?.canDrag('unknown')).toBe(false);
  expect(panel?.plan(order, 'score', 'city', 'after')).toBeUndefined();
  expect(panel?.plan(order, 'city', 'visits', 'after')).toBeUndefined();
  const next = panel?.plan(order, 'score', 'city', 'before');
  expect(move('score', 'city', 'score', 'city', 0.9)).toBeNull();
  move('score', 'city');
  expect(result.current.order).toEqual(next?.next);

  rerender({ config: { disabledKeys: ['finance'] } });
  const updated = result.current.drag;
  expect(updated?.canDrag('finance')).toBe(false);
  expect(updated?.canDrag('plan')).toBe(true);
  expect(updated?.canDrag('fact')).toBe(true);
});

it('передаёт обработчику отказ для вставки внутрь и не обходит canDrop', () => {
  const onDrop = vi.fn();
  const { start } = setup({
    onDrop,
    canDrop: ({ side }) => side !== 'inside',
    resolveTarget: ({ hit: { header: hover } }) =>
      hover ? { kind: 'header', header: hover, side: 'inside' } : null,
  });
  const drag = start('finance', 'plan');
  expect(drag?.resolve(point('audience', 'visits'), undefined)).toBeNull();
  expect(onDrop).not.toHaveBeenCalled();
});

it('не возвращает старую цель после смены правил или владельца переноса', () => {
  const { start, rerender } = setup({});
  const drag = start('city');
  const hover = point('visits');
  expect(drag?.resolve(hover, hover)?.side).toBe('before');
  rerender({ config: { canDrop: () => false } });
  expect(drag?.resolve(hover, hover)).toBeNull();
  rerender({ config: { onDrop: vi.fn() } });
  expect(drag?.resolve(hover, hover)).toBeNull();
});

it('без конфигурации не передаёт обработчики движку', () => {
  const { result } = setup();
  expect(result.current.drag).toBeUndefined();
  expect(result.current.panel).toBeUndefined();
});

it('различает фрагменты разорванной группы по листу под мышью', () => {
  const { result, move } = setup({});
  move('score', 'fact');
  expect(result.current.order).toEqual([
    'city',
    'plan',
    'score',
    'fact',
    'visits',
  ]);
  move('audience', 'finance', 'score', 'plan');
  expect(result.current.order).toEqual([
    'city',
    'score',
    'plan',
    'fact',
    'visits',
  ]);
  move('score', 'visits', 'score', 'visits', 0.8);
  expect(result.current.order).toEqual([
    'city',
    'plan',
    'fact',
    'visits',
    'score',
  ]);
});

it('вычисляет состав один раз, исключает чужие листья и не переносит оставшегося ребёнка', () => {
  const resolveDrag = vi.fn(() => ({ leafKeys: ['plan'] }));
  const { start, result, rerender } = setup({ resolveDrag });
  const item = start('finance', 'fact');
  const hover = point('audience', 'score', 0.9);
  item?.resolve(hover, hover);
  const operation = item?.resolve(hover, hover);
  expect(resolveDrag).toHaveBeenCalledTimes(1);
  expect(item?.leafKeys).toEqual(['plan']);
  act(() => {
    operation?.drop();
  });
  expect(result.current.order).toEqual([
    'city',
    'fact',
    'visits',
    'score',
    'plan',
  ]);
  rerender({ config: { resolveDrag: () => ({ leafKeys: ['missing'] }) } });
  expect(start('finance', 'fact')).toBeNull();
});

it('разрешает вложение по реальной цели только приложению и не меняет порядок до подтверждения', () => {
  const onDrop = vi.fn();
  const { start, result } = setup({
    onDrop,
    resolveDrag: () => 'header',
    resolveTarget: ({ hit: { header: hover } }) =>
      hover ? { kind: 'header', header: hover, side: 'inside' } : null,
  });
  const plan = start('finance', 'fact');
  expect(plan?.headerOnly).toBe(true);
  expect(result.current.panel).toBeUndefined();
  const action = plan?.resolve(point('audience', 'visits'), undefined);
  expect(action?.side).toBe('inside');
  expect(onDrop).not.toHaveBeenCalled();
  action?.drop();
  expect(onDrop).toHaveBeenCalledTimes(1);
  expect(onDrop.mock.lastCall?.[0].item.source.key).toBe('finance');
  expect(result.current.order).toEqual([
    'city',
    'plan',
    'fact',
    'visits',
    'score',
  ]);
});

it('отказ resolveTarget и вложение в собственное поддерево не дают цели', () => {
  const { start } = setup({
    onDrop: vi.fn(),
    resolveTarget: ({ hit: { header: hover } }) =>
      hover?.key === 'finance'
        ? { kind: 'header', header: hover, side: 'inside' }
        : null,
  });
  expect(
    start('finance', 'plan')?.resolve(point('finance', 'fact'), undefined),
  ).toBeNull();
  expect(start('city')?.resolve(point('score'), point('score'))).toBeNull();
});

it('захватывает соседей за любую ручку и не показывает цель между ними', () => {
  const { start, move, result } = setup({ linkedColumns: [['plan', 'fact']] });
  expect(start('fact')?.leafKeys).toEqual(['plan', 'fact']);
  expect(start('fact')?.previewRow).toBe(-2);
  expect(move('score', 'fact')).toBeNull();
  expect(move('score', 'plan', 'score', 'plan', 0.9)).toBeNull();
  expect(move('fact', 'city', 'fact', 'city', 0.9)).toBeNull();
  move('fact', 'city');
  expect(result.current.order).toEqual([
    'plan',
    'fact',
    'city',
    'visits',
    'score',
  ]);
});
it('различает запрет ручки и запрет перемещения участника', () => {
  const linkedColumns = [['plan', 'fact']];
  const { start, rerender } = setup({
    linkedColumns,
    canDrag: (key) => key !== 'plan',
  });
  expect(start('plan')).toBeNull();
  expect(start('fact')?.leafKeys).toEqual(['plan', 'fact']);
  rerender({ config: { linkedColumns, disabledKeys: ['plan'] } });
  expect(start('fact')).toBeNull();
  rerender({ config: { linkedColumns: [['plan', 'score']] } });
  expect(start('score')).toBeNull();
});
it('может приглушить весь уровень, сохранив один заголовок, и принять верхний край без ячейки', () => {
  const onDrop = vi.fn();
  const { start, result } = setup({
    resolveDrag: () => ({
      preview: 'header',
      dimmed: [{ from: 'finance', to: 'audience', scope: 'level' }],
    }),
    resolveTarget: ({ hit }) =>
      hit.edges.includes('top')
        ? {
            kind: 'custom',
            action: 'create',
            line: { edge: 'top', span: 'table' },
          }
        : null,
    onDrop,
  });
  const drag = start('finance', 'plan');
  expect(drag?.dimmed).toMatchObject([
    { first: 'plan', last: 'score', row: -2, scope: 'level' },
  ]);
  expect(drag?.previewKeys).toEqual(['plan', 'fact']);
  const target = drag?.resolve(undefined, undefined, {
    kind: 'header',
    edges: ['top'],
  });
  expect(target?.line).toMatchObject({ edge: 'top', span: 'table' });
  expect(onDrop).not.toHaveBeenCalled();
  target?.drop();
  expect(onDrop.mock.lastCall?.[0].target.action).toBe('create');
  expect(result.current.order[0]).toBe('city');
});
it('принимает внешний сброс только явно и не вызывает его над данными', () => {
  const onDrop = vi.fn();
  const { start } = setup({
    onDrop,
    resolveTarget: () => ({ kind: 'outside', action: 'hide' }),
  });
  const drag = start('city');
  expect(drag?.resolve(point('plan'), point('plan'))).toBeNull();
  expect(
    drag?.resolve(undefined, undefined, { kind: 'body', edges: [] }),
  ).toBeNull();
  drag?.resolve(undefined, undefined, { kind: 'outside', edges: [] })?.drop();
  expect(onDrop).toHaveBeenCalledTimes(1);
});

it('ограничивает стык в панели и сохраняет порядок пары при переносе из списка', () => {
  const { result } = setup({ linkedColumns: [['plan', 'fact']] });
  const { panel, order } = result.current;
  expect(panel?.plan(order, 'score', 'fact', 'before')).toBeUndefined();
  expect(panel?.plan(order, 'plan', 'score', 'after')?.next).toEqual([
    'city',
    'visits',
    'score',
    'plan',
    'fact',
  ]);
});

it('принимает диапазон строки и произвольную опору только с внешним применением', () => {
  const config = {
    onDrop: vi.fn(),
    resolveDrag: () => ({
      leafKeys: ['plan', 'fact'],
      preview: ['city'],
      dimmed: [],
    }),
    resolveTarget: () => ({
      kind: 'custom',
      action: 'below',
      anchor: 'audience',
      line: { edge: 'bottom', span: { from: 'visits', to: 'score' } },
    }),
  } satisfies HeaderDragConfig;
  // @ts-expect-error Проверяем также защиту на случай вызова из JavaScript без onDrop.
  const { start, rerender } = setup({ ...config, onDrop: undefined });
  const target = point('visits');
  expect(start('plan')?.resolve(target, target)).toBeNull();
  rerender({ config });
  const drag = start('plan');
  expect(drag?.previewKeys).toEqual(['city']);
  expect(drag?.dimmed).toEqual([]);
  expect(drag?.resolve(target, target)?.line).toMatchObject({
    anchor: { first: 'visits', last: 'score', row: -2 },
    edge: 'bottom',
    span: { first: 'visits', last: 'score' },
  });
});

it('не обещает перенос, если часть захваченного блока входит в группу назначения', () => {
  const { start } = setup({ linkedColumns: [['fact', 'visits']] });
  const target = point('audience', 'score', 0.9);
  expect(start('finance', 'plan')?.resolve(target, target)).toBeNull();
});
it('отменяет перенос при изменении связок до отпускания', () => {
  const { start, rerender } = setup({});
  const plan = start('plan');
  const target = point('score', 'score', 0.9);
  expect(plan?.resolve(target, target)).toBeTruthy();
  rerender({ config: { linkedColumns: [['plan', 'fact']] } });
  expect(plan?.resolve(target, target)).toBeNull();
});

it('не даёт вставить третью колонку на стык новой связки в процессе жеста', () => {
  const { start, rerender } = setup({});
  const plan = start('score');
  const target = point('fact');
  expect(plan?.resolve(target, target)).toBeTruthy();
  rerender({ config: { linkedColumns: [['plan', 'fact']] } });
  expect(plan?.resolve(target, target)).toBeNull();
});
it('принимает копию реального заголовка, но не подмену состава группы', () => {
  const onDrop = vi.fn();
  const { move, rerender } = setup({
    onDrop,
    resolveTarget: ({ hit: { header: hover } }) =>
      hover ? { kind: 'header', header: { ...hover }, side: 'after' } : null,
  });
  move('city', 'score');
  rerender({
    config: {
      onDrop,
      resolveTarget: ({ hit: { header: hover } }) =>
        hover
          ? {
              kind: 'header',
              header: { ...hover, leafKeys: ['plan'] },
              side: 'after',
            }
          : null,
    },
  });
  expect(move('city', 'score')).toBeNull();
  expect(onDrop).toHaveBeenCalledTimes(1);
});

it('закрепление участника блокирует всю связку, открепление в черновике открывает перенос', () => {
  const { result, start } = setup({ linkedColumns: [['plan', 'fact']] }, [
    'plan',
  ]);
  const { drag, panel, order } = result.current;
  expect(drag?.canDrag('fact')).toBe(false);
  expect(start('fact')).toBeNull();
  expect(panel?.canDrag('fact')).toBe(false);
  expect(panel?.canDrag('fact', [])).toBe(true);
  expect(panel?.plan(order, 'fact', 'score', 'after', [])?.next).toEqual([
    'city',
    'visits',
    'score',
    'plan',
    'fact',
  ]);
});

it('sticky-колонку нельзя унести через соседнюю ручку или через список', () => {
  const { result, start } = setup(
    { linkedColumns: [['plan', 'fact']] },
    [],
    ['plan'],
  );
  expect(start('fact')).toBeNull();
  expect(result.current.panel?.canDrag('fact', [])).toBe(false);
});

it('сообщает причину отказа только при отпускании и не вызывает onDrop', () => {
  const onReject = vi.fn();
  const onDrop = vi.fn();
  const { start } = setup({
    resolveTarget: () => ({ kind: 'reject', reason: 'Уже есть группа' }),
    onReject,
    onDrop,
  });
  const drag = start('city');
  const hit = point('fact');
  drag?.resolve(hit, hit);
  const target = drag?.resolve(hit, hit);
  expect(target?.rejected).toBe(true);
  expect(onReject).not.toHaveBeenCalled();
  target?.drop();
  expect(onReject).toHaveBeenCalledTimes(1);
  expect(onReject.mock.lastCall?.[0].reason).toBe('Уже есть группа');
  expect(onDrop).not.toHaveBeenCalled();
});

it('принимает только явно разрешённое внешнее действие с подписью', () => {
  const { start } = setup({
    resolveTarget: () => ({
      kind: 'outside',
      action: 'remove',
      label: 'Скрыть колонку',
    }),
    onDrop: vi.fn(),
  });
  expect(
    start('city')?.resolve(undefined, undefined, { kind: 'outside', edges: [] })
      ?.label,
  ).toBe('Скрыть колонку');
});

it('сдвигает видимую границу к началу связки и сохраняет скрытого соседа в полном порядке', () => {
  const { start, move, result } = setup(
    { linkedColumns: [['plan', 'fact']] },
    [],
    [],
    ['plan'],
  );
  expect(start('fact')?.leafKeys).toEqual(['plan', 'fact']);
  expect(start('fact')?.dimmed?.[0]?.first).toBe('fact');
  expect(move('score', 'fact')?.side).toBe('before');
  expect(result.current.order).toEqual([
    'city',
    'score',
    'plan',
    'fact',
    'visits',
  ]);
});
it('учитывает восстановленный порядок связки независимо от исходного дерева', () => {
  const { start, move, result } = setup(
    { linkedColumns: [['city', 'score']] },
    [],
    [],
    [],
    ['plan', 'fact', 'score', 'city', 'visits'],
  );
  expect(start('city')?.leafKeys).toEqual(['score', 'city']);
  move('city', 'plan');
  expect(result.current.order).toEqual([
    'score',
    'city',
    'plan',
    'fact',
    'visits',
  ]);
});
it('не разрешает перенос разорванной связки из сохранённого порядка', () => {
  const { start } = setup(
    { linkedColumns: [['plan', 'fact']] },
    [],
    [],
    [],
    ['plan', 'city', 'fact', 'visits', 'score'],
  );
  expect(start('fact')).toBeNull();
});

it('объединяет видимую группу через скрытый разделитель, не захватывая сам разделитель', () => {
  const { start, move, result } = setup(
    {},
    [],
    [],
    ['city'],
    ['plan', 'city', 'fact', 'visits', 'score'],
  );
  expect(start('finance', 'plan')?.leafKeys).toEqual(['plan', 'fact']);
  expect(start('finance', 'fact')?.leafKeys).toEqual(['plan', 'fact']);
  move('finance', 'audience', 'plan', 'score', 0.9);
  expect(result.current.order).toEqual([
    'city',
    'visits',
    'score',
    'plan',
    'fact',
  ]);
});

it('не открывает окно повторно после временного отключения переноса', () => {
  const h = renderHook(
    ({ enabled }) => {
      const { columnConfig } = useLastLvlColumnConfig(columns);
      return useHeaderDrag({
        columns: columnConfig,
        config: { enable: enabled },
        order: [],
        setOrder: vi.fn(),
        pairs: new Map(),
        pinned: [],
        loading: false,
      });
    },
    { initialProps: { enabled: true } },
  );
  act(() =>
    h.result.current.experimental?.headerDrag?.onKeyboardMove?.({
      columns: [],
      bounds: () => undefined,
    }),
  );
  expect(h.result.current.keyboard).toBeDefined();
  h.rerender({ enabled: false });
  h.rerender({ enabled: true });
  expect(h.result.current.keyboard).toBeUndefined();
});

it.each(['key', 'text', 'keyText', 'textKey'] as const)(
  'нормализует состав и запреты пары в режиме %s',
  (mode) => {
    const pair = { keyKey: 'code', textKey: 'city' };
    const pairs = new Map([
      ['code', pair],
      ['city', pair],
    ]);
    const expected = {
      key: ['code'],
      text: ['city'],
      keyText: ['code', 'city'],
      textKey: ['city', 'code'],
    }[mode];
    const h = renderHook(
      ({ disabledKeys }: { disabledKeys: string[] }) => {
        const { columnConfig } = useLastLvlColumnConfig(columns);
        const order = [...expected, 'plan', 'fact', 'visits', 'score'];
        return useHeaderDrag({
          columns: columnConfig,
          config: { disabledKeys },
          order,
          setOrder: vi.fn(),
          pairs,
          pinned: [],
          loading: false,
          sticky: [],
          hidden: [],
          keyText: mode,
        }).experimental?.headerDrag;
      },
      { initialProps: { disabledKeys: [] as string[] } },
    );
    for (const key of expected)
      expect(h.result.current?.resolveDrag?.(point(key))?.leafKeys).toEqual(
        expected,
      );
    h.rerender({ disabledKeys: ['code'] });
    for (const key of expected)
      expect(h.result.current?.canDrag(key)).toBe(false);
  },
);

it.each(['plan', 'fact'])(
  'обе ручки видимой группы через закреплённый разделитель берут всю ветвь (%s)',
  (leaf) => {
    const { start, move, result } = setup(
      {},
      ['city'],
      [],
      [],
      ['plan', 'city', 'fact', 'visits', 'score'],
    );
    expect(start('finance', leaf)?.leafKeys).toEqual(['plan', 'fact']);
    move('finance', 'audience', leaf, 'visits', 0.9);
    expect(result.current.order).toEqual([
      'city',
      'visits',
      'score',
      'plan',
      'fact',
    ]);
  },
);

it.each(['hidden', 'pinned'])(
  'не меняет порядок у визуально пустого стыка (%s)',
  (kind) => {
    const onMove = vi.fn();
    const { move, result } = setup(
      { onMove },
      kind === 'pinned' ? ['plan'] : [],
      [],
      kind === 'hidden' ? ['plan'] : [],
    );
    expect(move('city', 'fact')).toBeNull();
    expect(move('fact', 'city', 'fact', 'city', 0.9)).toBeNull();
    expect(onMove).not.toHaveBeenCalled();
    expect(result.current.order).toEqual([
      'city',
      'plan',
      'fact',
      'visits',
      'score',
    ]);
  },
);

it.each(['before', 'after'] as const)(
  'нельзя поставить связку относительно её участника даже при onDrop (%s)',
  (side) => {
    const onDrop = vi.fn();
    const { move } = setup({
      linkedColumns: [['plan', 'fact']],
      onDrop,
      resolveTarget: ({ hit: { header: hover } }) =>
        hover ? { kind: 'header', header: hover, side } : null,
    });
    expect(move('fact', 'plan')).toBeNull();
    expect(move('plan', 'fact')).toBeNull();
    expect(onDrop).not.toHaveBeenCalled();
    expect(move('plan', 'score')?.side).toBe(side);
    expect(onDrop).toHaveBeenCalledTimes(1);
  },
);

it('не даёт вставлять блок относительно пересекающейся группы через внешний обработчик', () => {
  const onDrop = vi.fn();
  const { move } = setup({
    linkedColumns: [['fact', 'visits']],
    onDrop,
    resolveTarget: ({ hit: { header: hover } }) =>
      hover ? { kind: 'header', header: hover, side: 'after' } : null,
  });
  expect(move('finance', 'audience', 'plan', 'score')).toBeNull();
  expect(onDrop).not.toHaveBeenCalled();
});

it('не разрешает захват или снимок только скрытых листьев', () => {
  const { start, rerender } = setup(
    { resolveDrag: () => ({ leafKeys: ['fact'] }) },
    [],
    [],
    ['fact'],
  );
  expect(start('city')).toBeNull();
  rerender({ config: { resolveDrag: () => ({ preview: ['fact'] }) } });
  expect(start('city')).toBeNull();
  rerender({ config: { resolveDrag: () => ({ leafKeys: ['plan', 'fact'] }) } });
  expect(start('city')?.leafKeys).toEqual(['plan', 'fact']);
});

it.each(['sticky', 'pinned'])(
  'не принимает недоступную опору и границы пользовательской линии (%s)',
  (kind) => {
    const onDrop = vi.fn();
    const { move, rerender } = setup(
      {
        onDrop,
        resolveTarget: () => ({
          kind: 'custom',
          action: 'outsideBlock',
          anchor: 'city',
          line: { edge: 'right' },
        }),
      },
      kind === 'pinned' ? ['city'] : [],
      kind === 'sticky' ? ['city'] : [],
    );
    expect(move('plan', 'score')).toBeNull();
    rerender({
      config: {
        onDrop,
        resolveTarget: () => ({
          kind: 'custom',
          action: 'move',
          anchor: 'score',
          line: { edge: 'bottom', span: { from: 'city', to: 'score' } },
        }),
      },
    });
    expect(move('plan', 'score')).toBeNull();
    expect(onDrop).not.toHaveBeenCalled();
  },
);

it('перепроверяет изменившееся правило один раз и отменяет устаревший захват', () => {
  const { start, rerender } = setup({
    resolveDrag: () => ({ leafKeys: ['plan'] }),
  });
  const drag = start('finance', 'plan');
  const target = point('audience', 'score', 0.9);
  const same = vi.fn(() => ({ leafKeys: ['plan'] }));
  rerender({ config: { resolveDrag: same } });
  expect(drag?.resolve(target, target)).toBeTruthy();
  expect(drag?.resolve(target, target)).toBeTruthy();
  expect(same).toHaveBeenCalledTimes(1);
  rerender({ config: { resolveDrag: () => ({ leafKeys: ['fact'] }) } });
  expect(drag?.resolve(target, target)).toBeNull();
  rerender({ config: { resolveDrag: same } });
  expect(drag?.resolve(target, target)).toBeNull();
});

it('отзыв захвата блокирует сброс снаружи и стандартную вставку', () => {
  const onDrop = vi.fn();
  const { start, rerender } = setup({
    onDrop,
    resolveDrag: () => ({ leafKeys: ['city'] }),
  });
  const plan = start('city');
  rerender({
    config: {
      onDrop,
      resolveDrag: () => null,
      resolveTarget: () => ({ kind: 'outside', action: 'remove' }),
    },
  });
  expect(
    plan?.resolve(undefined, undefined, { kind: 'outside', edges: [] }),
  ).toBeNull();
  expect(onDrop).not.toHaveBeenCalled();
});

it('подъём из родителя с общей опорой требует явного действия приложения', () => {
  const onDrop = vi.fn();
  const { move, rerender } = setup({
    onDrop,
    resolveTarget: ({ hit: { header: hover } }) =>
      hover ? { kind: 'header', header: hover, side: 'before' } : null,
  });
  expect(move('plan', 'finance', 'plan', 'fact')).toBeNull();
  expect(onDrop).not.toHaveBeenCalled();
  rerender({
    config: {
      onDrop,
      resolveTarget: () => ({
        kind: 'custom',
        action: 'liftToRoot',
        anchor: 'finance',
        line: { edge: 'left', span: 'branch' },
      }),
    },
  });
  move('plan', 'finance', 'plan', 'fact');
  expect(onDrop).toHaveBeenCalledTimes(1);
  expect(onDrop.mock.lastCall?.[0].target.action).toBe('liftToRoot');
});

it.each(['before', 'after'] as const)(
  'совмещает линию и вставку %s группы со скрытым краем связки',
  (side) => {
    const data = [
      ['x', 'X'],
      ['a', 'G'],
      ['b', 'G'],
      ['c', 'H'],
      ['d', 'H'],
    ] as const;
    const columns = (side === 'after' ? data : [...data].reverse()).map(
      ([key, group]) => ({
        key,
        [COLUMN_GROUPS_SYMBOL]: [group],
      }),
    );
    const model = createHeaderModel(
      columns,
      { linkedColumns: [['b', 'c']] },
      new Map(),
      [],
      ['b'],
    );
    const source = model.locate('X', 'x');
    const header = model.locate('G', 'a');
    if (!source || !header) throw new Error('Нет группы');
    const item = model.capture(source)?.item;
    if (!item) throw new Error('Нет захвата');
    const target = model.standard(item, header, side);
    if (!target) throw new Error('Стык доступен');
    const order = columns.map((c) => c.key);
    const move = model.move(order, item, target, 'header');
    expect(move?.next).toEqual(
      side === 'after' ? ['a', 'x', 'b', 'c', 'd'] : ['d', 'c', 'b', 'x', 'a'],
    );
  },
);

it('не вкладывает источник в текущую группу или в группу с участником связки', () => {
  const onDrop = vi.fn();
  const { move } = setup({
    onDrop,
    linkedColumns: [['fact', 'visits']],
    resolveTarget: ({ hit: { header: hover } }) =>
      hover ? { kind: 'header', header: hover, side: 'inside' } : null,
  });
  expect(move('plan', 'finance', 'plan', 'fact')).toBeNull();
  expect(move('finance', 'audience', 'plan', 'score')).toBeNull();
  expect(onDrop).not.toHaveBeenCalled();
  expect(move('city', 'audience', 'city', 'score')?.side).toBe('inside');
  expect(onDrop).toHaveBeenCalledTimes(1);
});

it('закреплённый скрытый лист группы не сдвигает видимую точку вставки', () => {
  const data = [
    ['a', 'G'],
    ['c', 'H'],
    ['b', 'G'],
    ['x', 'X'],
  ] as const;
  const columns = data.map(([key, group]) => ({
    key,
    [COLUMN_GROUPS_SYMBOL]: [group],
  }));
  const model = createHeaderModel(columns, {}, new Map(), ['b'], ['b']);
  const source = model.locate('X', 'x');
  const header = model.locate('G', 'a');
  if (!source || !header) throw new Error('Нет группы');
  const item = model.capture(source)?.item;
  if (!item) throw new Error('Нет захвата');
  const target = model.standard(item, header, 'before');
  if (!target) throw new Error('Стык доступен');
  expect(
    model.move(['a', 'c', 'b', 'x'], item, target, 'header')?.next,
  ).toEqual(['x', 'a', 'c', 'b']);
});

it.each([true, false])(
  'отклоняет пересечение двух пар одной связкой (штатные пары %s)',
  (native) => {
    const keys = ['a', 'b', 'c', 'd', 'x'];
    const ab = { keyKey: 'a', textKey: 'b' };
    const cd = { keyKey: 'c', textKey: 'd' };
    const pairs = native
      ? new Map([
          ['a', ab],
          ['b', ab],
          ['c', cd],
          ['d', cd],
        ])
      : new Map<string, typeof ab>();
    const links = native
      ? []
      : [
          ['a', 'b'],
          ['c', 'd'],
        ];
    const model = (link: string[]) =>
      createHeaderModel(
        keys.map((key) => ({ key })),
        { linkedColumns: [...links, link] },
        pairs,
      );
    const invalid = model(['b', 'c']);
    expect(keys.map((key) => invalid.canDrag(key))).toEqual([
      false,
      false,
      false,
      false,
      true,
    ]);
    const duplicate = model(['b', 'a']);
    expect(duplicate.canDrag('a')).toBe(true);
    expect(duplicate.blocks.get('b')).toEqual(['a', 'b']);
  },
);

it('не принимает ключ группы за её лист при указании фрагмента', () => {
  const model = createHeaderModel(
    [
      { key: 'a', [COLUMN_GROUPS_SYMBOL]: ['G'] },
      { key: 'x' },
      { key: 'b', [COLUMN_GROUPS_SYMBOL]: ['G'] },
    ],
    {},
    new Map(),
  );
  expect(model.locate('G', 'G')).toBeUndefined();
  expect(model.locate('G', 'b')?.leafKeys).toEqual(['b']);
});

it('не вставляет ветвь у видимого края группы с внутренней sticky-колонкой', () => {
  const keys = ['x', 'a', 's', 'b'];
  const model = createHeaderModel(
    keys.map((key) => ({
      key,
      [COLUMN_GROUPS_SYMBOL]: [key === 'x' ? 'X' : 'G'],
    })),
    {},
    new Map(),
    [],
    [],
    ['s'],
  );
  const source = model.locate('X', 'x');
  const target = model.locate('G', 'b');
  if (!source || !target) throw new Error('Нет группы');
  const item = model.capture(source)?.item;
  if (!item) throw new Error('Нет захвата');
  expect(model.standard(item, target, 'after')).toBeNull();
});

it('Alt+M переносит ветвь после последнего листа соседней группы, но не через внутренний стык', () => {
  const { result } = setup({});
  const { drag, order } = result.current;
  const input = {
    columns: order.map((key, index) => ({ key, index })),
    bounds: (index: number) => ({
      x: index * 100,
      y: 0,
      width: 100,
      height: 32,
    }),
  };
  const entries = keyboardHeaders(
    input,
    [
      { key: 'city', path: [] },
      { key: 'plan', path: ['finance'] },
      { key: 'fact', path: ['finance'] },
      { key: 'visits', path: ['audience'] },
      { key: 'score', path: ['audience'] },
    ],
    new Map(),
  );
  const source = entries.find((h) => h.key === 'finance');
  const first = entries.find((h) => h.key === 'visits');
  const last = entries.find((h) => h.key === 'score');
  if (!drag || !source || !first || !last) throw new Error('Нет заголовка');
  expect(keyboardDecision(drag, input, source, first, 'after')).toBeNull();
  act(() => keyboardDecision(drag, input, source, last, 'after')?.drop());
  expect(result.current.order).toEqual([
    'city',
    'visits',
    'score',
    'plan',
    'fact',
  ]);
});

it.each([
  [20, '20 колонок'],
  [21, '21 колонка'],
  [22, '22 колонки'],
  [112, '112 колонок'],
] as const)('форматирует число листьев %i', (count, label) => {
  expect(formatHeaderDragCount(count)).toBe(label);
});
it('сохраняет обработчик ручек при равных настройках и при открытии Alt+M', () => {
  const keys = ['a', 'b', 'c'];
  const columns = keys.map((key) => ({ key }));
  const pairs = new Map();
  const pinned: string[] = [];
  const h = renderHook(
    ({ blocked }) =>
      useHeaderDrag({
        columns,
        order: keys,
        config: { disabledKeys: [blocked], linkedColumns: [['a', 'b']] },
        setOrder: vi.fn(),
        pinned,
        pairs,
        loading: false,
      }),
    { initialProps: { blocked: 'c' } },
  );
  const drag = h.result.current.experimental?.headerDrag;
  h.rerender({ blocked: 'c' });
  expect(h.result.current.experimental?.headerDrag?.canDrag).toBe(
    drag?.canDrag,
  );
  act(() => drag?.onKeyboardMove?.({ columns: [], bounds: () => undefined }));
  expect(h.result.current.experimental?.headerDrag?.canDrag).toBe(
    drag?.canDrag,
  );
  h.rerender({ blocked: 'a' });
  expect(h.result.current.experimental?.headerDrag?.canDrag('b')).toBe(false);
});

it('собирает несмежные листья перед целью внутри исходного диапазона', () => {
  const { start, move, result } = setup({
    resolveDrag: () => ({ leafKeys: ['city', 'score'] }),
  });
  const plan = start('city');
  expect(plan?.resolve(point('score'), point('score'))).toBeNull();
  expect(move('city', 'fact')?.side).toBe('before');
  expect(result.current.order).toEqual([
    'plan',
    'city',
    'score',
    'fact',
    'visits',
  ]);
});

it('разрешает только одного владельца порядка', () => {
  expectTypeOf<{
    onDrop: () => void;
    onMove: () => void;
  }>().not.toMatchTypeOf<HeaderDragConfig>();
  expectTypeOf<{ onMove: () => void }>().toMatchTypeOf<HeaderDragConfig>();
  expectTypeOf<{ onDrop: () => void }>().toMatchTypeOf<HeaderDragConfig>();
});

it('без onDrop разрешает только перестановку листьев и отказ', () => {
  type HeaderOnly = { resolveDrag: () => 'header' };
  type Outside = { resolveTarget: () => { kind: 'outside'; action: string } };
  type Custom = {
    resolveTarget: () => {
      kind: 'custom';
      action: string;
      line: { edge: 'top' };
    };
  };
  type Inside = {
    resolveTarget: () => {
      kind: 'header';
      header: HeaderDragLocation;
      side: 'inside';
    };
  };
  expectTypeOf<HeaderOnly>().not.toMatchTypeOf<HeaderDragConfig>();
  expectTypeOf<Outside>().not.toMatchTypeOf<HeaderDragConfig>();
  expectTypeOf<Custom>().not.toMatchTypeOf<HeaderDragConfig>();
  expectTypeOf<Inside>().not.toMatchTypeOf<HeaderDragConfig>();
  expectTypeOf<
    HeaderOnly & Outside & { onMove: () => void }
  >().not.toMatchTypeOf<HeaderDragConfig>();
  expectTypeOf<
    (HeaderOnly | Outside | Custom | Inside) & { onDrop: () => void }
  >().toMatchTypeOf<HeaderDragConfig>();
  expectTypeOf<{
    onMove: () => void;
    resolveDrag: () => { preview: 'header' };
    resolveTarget: () => { kind: 'reject'; reason: string };
  }>().toMatchTypeOf<HeaderDragConfig>();
});

it('пропускает скрытые промежутки при проверке непрерывности выбора', () => {
  const { move } = setup(
    { resolveDrag: () => ({ leafKeys: ['city', 'fact'] }) },
    [],
    [],
    ['plan'],
  );
  expect(move('city', 'visits')).toBeNull();
});
