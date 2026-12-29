import { expect, it } from 'vitest';

import { updateOrderWithKeyText } from '../handlers';

it('не смешивает пары с одинаковой конкатенацией ключей', () => {
  const keys = ['bc', 'c'];
  updateOrderWithKeyText({
    orderArrayForChanging: keys,
    keyText: 'keyText',
    colsWithKeyTextMap: new Map([
      ['bc', { keyKey: 'a', textKey: 'bc' }],
      ['c', { keyKey: 'ab', textKey: 'c' }],
    ]),
  });
  expect(keys).toEqual(['a', 'bc', 'ab', 'c']);
});

it('добавление ключа первой пары сохраняет колонку перед развёрнутой второй парой', () => {
  const keys = ['b', 'x', 'd', 'c'];
  updateOrderWithKeyText({
    orderArrayForChanging: keys,
    keyText: 'keyText',
    colsWithKeyTextMap: new Map([
      ['b', { keyKey: 'a', textKey: 'b' }],
      ['d', { keyKey: 'c', textKey: 'd' }],
    ]),
  });
  expect(keys).toEqual(['a', 'b', 'x', 'c', 'd']);
});

it('в режиме textKey сохраняет колонку между парами при добавлении текста и развороте второй пары', () => {
  const keys = ['a', 'x', 'c', 'd'];
  updateOrderWithKeyText({
    orderArrayForChanging: keys,
    keyText: 'textKey',
    colsWithKeyTextMap: new Map([
      ['a', { keyKey: 'a', textKey: 'b' }],
      ['c', { keyKey: 'c', textKey: 'd' }],
    ]),
  });
  expect(keys).toEqual(['b', 'a', 'x', 'd', 'c']);
});
