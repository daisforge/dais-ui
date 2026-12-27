import { expect, it, vi } from 'vitest';

import { keyboardDecision, keyboardHeaders } from './keyboard';

const input = {
  columns: ['a', 'b', 'c'].map((key, index) => ({ key, index })),
  bounds: (index: number) => ({ x: index * 120, y: 0, width: 120, height: 33 }),
};
const headers = keyboardHeaders(
  input,
  [
    { key: 'a', name: 'План', path: ['money'] },
    { key: 'b', name: 'Факт', path: ['money'] },
    { key: 'c', name: 'Город', path: [] },
  ],
  new Map([['money', { name: 'Деньги' }]]),
);

it('описывает видимые части группы и их листовые заголовки', () => {
  expect(headers.map((h) => h.title)).toEqual([
    'Деньги',
    'Деньги / План',
    'Деньги / Факт',
    'Город',
  ]);
});
it('различает фрагменты группы по первому видимому листу в каждом', () => {
  const split = keyboardHeaders(
    input,
    [
      { key: 'a', name: 'План', path: ['g'] },
      { key: 'b', name: 'Город', path: [] },
      { key: 'c', name: 'Факт', path: ['g'] },
    ],
    new Map([['g', { name: 'Продажи' }]]),
  );
  expect(
    split.filter((h) => h.key === 'g').map((h) => [h.title, h.leafKey]),
  ).toEqual([
    ['Продажи — План', 'a'],
    ['Продажи — Факт', 'c'],
  ]);
});

it('даёт разные названия одноимённым метрикам и пустой части пары', () => {
  const list = keyboardHeaders(
    input,
    [
      { key: 'a', name: 'Значение', path: ['g'] },
      { key: 'b', name: '  ', path: [] },
      { key: 'c', name: 'Значение', path: ['g'] },
    ],
    new Map([['g', { name: 'Год' }]]),
  );
  expect(new Set(list.map((h) => h.title)).size).toBe(list.length);
  expect(list.find((h) => h.key === 'b')?.title).toBe('Колонка 2');
  expect(list.filter((h) => h.row === -1).map((h) => h.title)).toEqual([
    'Год / Значение (1)',
    'Колонка 2',
    'Год / Значение (3)',
  ]);
});

it('применяет те же правила выбора верхнего края, что и при переносе мышью', () => {
  const source = headers[1];
  const target = headers[3];
  if (!source || !target) throw new Error('Нет заголовка');
  const drop = vi.fn();
  const resolve = vi.fn(() => ({ line: { edge: 'top' as const }, drop }));
  const drag = {
    canDrag: () => true,
    resolveDrag: () => ({ leafKeys: ['a'], resolve }),
  };
  keyboardDecision(drag, input, source, target, 'top')?.drop();
  expect(resolve).toHaveBeenCalledWith(
    expect.objectContaining({ key: 'c' }),
    undefined,
    { kind: 'header', edges: ['top'] },
  );
  expect(drop).toHaveBeenCalledTimes(1);
  expect(
    keyboardDecision(
      { ...drag, canDrag: () => false },
      input,
      source,
      target,
      'top',
    ),
  ).toBeNull();
});

it('не применяет действие справа от цели при выборе позиции перед ней', () => {
  const source = headers[1];
  const target = headers[3];
  if (!source || !target) throw new Error('Нет заголовка');
  const drop = vi.fn();
  const drag = {
    canDrag: () => true,
    resolveDrag: () => ({
      leafKeys: ['a'],
      resolve: () => ({ line: { edge: 'right' as const }, drop }),
    }),
  };
  expect(keyboardDecision(drag, input, source, target, 'before')).toBeNull();
  keyboardDecision(drag, input, source, target, 'after')?.drop();
  expect(drop).toHaveBeenCalledTimes(1);
});

it('подтверждение зависит от действия и состава, даже если подписи одинаковые', () => {
  const source = headers[1];
  const target = headers[3];
  if (!source || !target) throw new Error('Нет заголовка');
  const key = (action: string, leafKeys: string[]) => {
    const drag = {
      canDrag: () => true,
      resolveDrag: () => ({
        leafKeys,
        resolve: () => ({
          outside: true,
          label: 'За пределами таблицы',
          action,
          drop: vi.fn(),
        }),
      }),
    };
    const result = keyboardDecision(drag, input, source, target, 'outside');
    return result && 'confirmationKey' in result
      ? result.confirmationKey
      : undefined;
  };
  expect(key('hide', ['a'])).toBeDefined();
  expect(key('hide', ['a'])).not.toBe(key('delete', ['a']));
  expect(key('hide', ['a'])).not.toBe(key('hide', ['a', 'b']));
  expect(key('hide', ['a'])).toBe(key('hide', ['a']));
});

it('не добавляет пустые уровни шапки к названию листа', () => {
  const list = keyboardHeaders(
    input,
    [
      { key: 'a', name: 'Трайб', path: ['blank', 'empty'] },
      { key: 'b', name: '', path: ['blank', 'empty'] },
    ],
    new Map([
      ['blank', { name: ' ' }],
      ['empty', { name: '' }],
    ]),
  );
  expect(list.map((h) => h.title)).toEqual([
    'Группа 1',
    'Группа 2',
    'Трайб',
    'Колонка 2',
  ]);
});

it('различает фрагменты через пропущенную служебную колонку', () => {
  const parts = keyboardHeaders(
    {
      ...input,
      columns: [
        { key: 'a', index: 0 },
        { key: 'b', index: 2 },
      ],
    },
    [
      { key: 'a', path: ['G'] },
      { key: 'b', path: ['G'] },
    ],
    new Map(),
  );
  expect(parts.filter((h) => h.key === 'G').map((h) => h.leafKey)).toEqual([
    'a',
    'b',
  ]);
});

it('сохраняет наведение на лист, а обычную вставку проецирует на уровень захвата', () => {
  const group = headers[0];
  const leaf = headers[2];
  if (!group || !leaf) throw new Error('Нет группы');
  const resolve = vi.fn(() => null);
  const drag = {
    canDrag: () => true,
    resolveDrag: () => ({ leafKeys: ['c'], resolve }),
  };
  keyboardDecision(drag, input, group, leaf, 'after');
  expect(resolve).toHaveBeenCalledWith(
    expect.objectContaining({ key: 'b' }),
    expect.objectContaining({ key: 'money', leafKey: 'b' }),
    expect.anything(),
  );
  keyboardDecision(drag, input, leaf, group, 'before');
  expect(resolve).toHaveBeenLastCalledWith(
    expect.objectContaining({ key: 'money' }),
    expect.objectContaining({ key: 'a' }),
    expect.anything(),
  );
});

it('не подменяет выбранную границу другой опорой с той же стороны', () => {
  const source = headers[1];
  const target = headers[2];
  if (!source || !target) throw new Error('Нет заголовка');
  const drag = {
    canDrag: () => true,
    resolveDrag: () => ({
      leafKeys: ['a'],
      resolve: () => ({
        line: {
          anchor: { first: 'c', last: 'c', row: -1 },
          edge: 'left' as const,
        },
        drop: vi.fn(),
      }),
    }),
  };
  expect(keyboardDecision(drag, input, source, target, 'before')).toBeNull();
});
