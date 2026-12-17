import { describe, expect, it } from 'vitest';

import type { ColumnGlideInstance } from '../../../type';
import { adaptColumn } from '../adaptColumn';

type Column = ColumnGlideInstance<Record<string, unknown>, unknown>;

describe('adaptColumn', () => {
  it('передаёт функцию текста для автоподбора canvas-ячейки', () => {
    const getAutoSizeCellText = (row: Record<string, unknown>) =>
      String(row['value']);
    const getAutoSizeCellExtraWidth = () => 36;
    const { column } = adaptColumn({
      column: {
        key: 'id',
        name: 'Название',
        getAutoSizeCellText,
        getAutoSizeCellExtraWidth,
      },
    });

    expect(column.getAutoSizeCellText?.({ value: 'Сумма' })).toBe('Сумма');
    expect(column.getAutoSizeCellExtraWidth?.({ value: 'Сумма' })).toBe(36);
  });

  it('передаёт в Glide строковое имя для измерения Canvas-заголовка', () => {
    const column: Column = {
      key: 'tribe-id',
      name: {} as Column['name'],
      nameAsString: 'Трайб',
      autoSizeHeaderExtraWidth: 30,
    };

    const { column: glideColumn } = adaptColumn({ column });

    expect(glideColumn.title).toBe('Трайб');
    expect(glideColumn.autoSizeHeaderExtraWidth).toBe(30);
  });

  it('использует строковое имя или ключ, если Canvas-заголовка нет', () => {
    expect(
      adaptColumn({ column: { key: 'id', name: 'Название' } }).column.title,
    ).toBe('Название');
    expect(
      adaptColumn({ column: { key: 'id', name: {} as Column['name'] } }).column
        .title,
    ).toBe('id');
  });
});
