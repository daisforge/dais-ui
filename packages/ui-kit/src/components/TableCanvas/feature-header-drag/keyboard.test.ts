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
