import { describe, expect, it } from 'vitest';

import { SKELETON_ROW_KEY } from '../feature-infinity-scroll';
import { DETAIL_PANEL_KEYS } from '../feature-row-detail/constants';
import { getActionableRow, getRowInstrumentsIdentity, isSameRow } from './rows';

describe('Действия строки', () => {
  it('сохраняет прикладные поля плоской записи, совпадающие с именами полей дерева', () => {
    const row = {
      id: 1,
      level: 'gold',
      parent: 'A',
      customProps: { active: true },
      treeId: 'data',
    };
    expect(getActionableRow([row], 0)).toStrictEqual(row);
  });

  it('доступны только у строк с данными', () => {
    const row = { id: 1 };
    const rows = [
      row,
      { [SKELETON_ROW_KEY]: true },
      { [DETAIL_PANEL_KEYS.IS_DETAIL_PANEL_ROW]: true },
      { groupKey: 'group', childRows: [row], childGroups: [] },
    ];

    expect(getActionableRow(rows, 0)).toBe(row);
    expect(getActionableRow(rows, 1)).toBeUndefined();
    expect(getActionableRow(rows, 2)).toBeUndefined();
    expect(getActionableRow(rows, 3)).toBe(rows[3]);
    expect(getActionableRow(rows, 3, true)).toBeUndefined();
    expect(getActionableRow(rows, 4)).toBeUndefined();
  });

  it('сохраняет идентичность записи при обновлении объекта с тем же ключом', () => {
    const row = { name: 'Строка', code: 'A' };
    const next = { ...row, name: 'Новое имя' };
    const getKey = (item: typeof row) => item.code;
    const previous = getRowInstrumentsIdentity(row, 0, getKey);
    const updated = getRowInstrumentsIdentity(next, 0, getKey);
    const replaced = getRowInstrumentsIdentity(
      { ...next, code: 'B' },
      0,
      getKey,
    );

    expect(isSameRow(previous, updated)).toBe(true);
    expect(isSameRow(previous, replaced)).toBe(false);
  });

  it('различает замену строки на том же индексе, когда у строки нет ключа', () => {
    const row = { name: 'Строка' };
    const previous = getRowInstrumentsIdentity(row, 0);
    const identical = getRowInstrumentsIdentity(row, 0);
    const replaced = getRowInstrumentsIdentity({ ...row }, 0);

    expect(previous.rowKey).toBe(0);
    expect(isSameRow(previous, identical)).toBe(true);
    expect(isSameRow(previous, replaced)).toBe(false);
  });
});
