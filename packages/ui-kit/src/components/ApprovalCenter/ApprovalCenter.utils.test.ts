import { describe, expect, it } from 'vitest';

import { HistoryAction } from './ApprovalCenter.types';
import { withHistoryActionKeys } from './ApprovalCenter.utils';

const changedAction: HistoryAction = {
  status: 'SUCCESSFUL',
  title: 'Заявка изменена',
  time: '11:12',
  actionDate: '2026-06-30T11:12:00.000Z',
};

describe('withHistoryActionKeys', () => {
  it('даёт уникальные ключи смешанному списку записей с id и без id', () => {
    const keys = withHistoryActionKeys([
      changedAction,
      changedAction,
      // id совпадает с ключом, который раньше получал повтор записи без id
      { ...changedAction, id: '11:12-Заявка изменена-1' },
      { ...changedAction, id: 'x' },
      { ...changedAction, id: 'x' },
      // id совпадает с ключом, который получает повтор id `x`
      { ...changedAction, id: 'x#1' },
    ]).map(({ key }) => key);

    expect(new Set(keys).size).toBe(keys.length);
  });
});
