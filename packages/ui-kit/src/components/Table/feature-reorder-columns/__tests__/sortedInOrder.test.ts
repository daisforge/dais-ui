import { expect, it } from 'vitest';

import type { KeyText } from '../../feature-key-text/types';
import { sortedInOrder } from '../handlers';

function restoreOrder(keyText: KeyText, orderDefault: string[]) {
  const pair = { keyKey: 'a', textKey: 'b' };
  return sortedInOrder({
    columnConfig: [
      { key: 'b', name: 'Текст', keyText: { key: 'a', name: 'Ключ' } },
      { key: 'x', name: 'Город' },
      { key: 'y', name: 'Продажи' },
    ],
    tableConfigDefaultOrder: orderDefault,
    selectingRowsIsActive: false,
    rowsGroupingIsActive: false,
    showRowInstruments: false,
    colsWithKeyTextMap: new Map([
      ['a', pair],
      ['b', pair],
    ]),
    keyText,
  });
}

it('в режиме key восстанавливает позицию ключа из orderDefault', () => {
  expect(restoreOrder('key', ['a', 'x', 'y'])).toEqual(['a', 'x', 'y']);
});

it.each(['key', 'text', 'keyText', 'textKey'] as const)(
  'сохраняет место пары между колонками в режиме %s при сохранении только ключа или текста',
  (mode) => {
    const pair = {
      key: ['a'],
      text: ['b'],
      keyText: ['a', 'b'],
      textKey: ['b', 'a'],
    }[mode];
    const expected = ['x', ...pair, 'y'];
    expect(restoreOrder(mode, ['x', 'a', 'y'])).toEqual(expected);
    expect(restoreOrder(mode, ['x', 'b', 'y'])).toEqual(expected);
  },
);

it('добавляет пару в конец, если в orderDefault нет ни ключа, ни текста', () => {
  expect(restoreOrder('keyText', ['y', 'x'])).toEqual(['y', 'x', 'a', 'b']);
});

it('в режиме textKey сохраняет обе пары, если для первой передан только ключ', () => {
  const first = { keyKey: 'a', textKey: 'b' };
  const second = { keyKey: 'c', textKey: 'd' };
  const order = sortedInOrder({
    columnConfig: [
      { key: 'b', name: 'Текст 1', keyText: { key: 'a', name: 'Ключ 1' } },
      { key: 'd', name: 'Текст 2', keyText: { key: 'c', name: 'Ключ 2' } },
    ],
    tableConfigDefaultOrder: ['a', 'c', 'd'],
    selectingRowsIsActive: false,
    rowsGroupingIsActive: false,
    showRowInstruments: false,
    colsWithKeyTextMap: new Map([
      ['a', first],
      ['b', first],
      ['c', second],
      ['d', second],
    ]),
    keyText: 'textKey',
  });
  expect(order).toEqual(['b', 'a', 'd', 'c']);
});
