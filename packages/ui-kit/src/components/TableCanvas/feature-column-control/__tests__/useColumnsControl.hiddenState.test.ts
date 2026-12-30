import { act, renderHook } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

import type { KeyTextMap } from '../../feature-key-text/types';
import type { ColumnsControlConfig } from '../types';
import { useColumnsControl } from '../useColumnsControl';

const pair = { keyKey: 'name_key', textKey: 'name' };
const keyTextMap: KeyTextMap = new Map([
  [pair.keyKey, pair],
  [pair.textKey, pair],
]);

const renderControl = (config: ColumnsControlConfig, keyText = false) =>
  renderHook(() =>
    useColumnsControl({
      tableConfigColumnsControl: config,
      tableConfigKeyTextBoolean: keyText,
      colsWithKeyTextMap: keyText ? keyTextMap : new Map(),
      columnsGroupingIsActive: false,
    }),
  );

type ExternalProps = { map?: KeyTextMap; hiding?: boolean };

/** Состояние потребителя и таблица в одном хуке, как в реальном использовании. */
const renderWithExternalState = (
  initialHidden: string[],
  config: Omit<ColumnsControlConfig, 'hiddenState'> = { enable: true },
  keyText = false,
) =>
  renderHook(
    ({ map, hiding }: ExternalProps = {}) => {
      const hiddenState = useState(initialHidden);
      const control = useColumnsControl({
        tableConfigColumnsControl: {
          ...config,
          ...(hiding === undefined ? {} : { hiding }),
          hiddenState,
        },
        tableConfigKeyTextBoolean: keyText,
        colsWithKeyTextMap: map ?? (keyText ? keyTextMap : new Map()),
        columnsGroupingIsActive: false,
      });
      return { hiddenState, control };
    },
    { initialProps: {} as ExternalProps },
  );

describe('useColumnsControl: hiddenState', () => {
  it('без hiddenState работает hiddenDefault и внутреннее состояние', () => {
    const { result } = renderControl({ enable: true, hiddenDefault: ['a'] });
    expect(result.current.hiddenCols).toEqual(['a']);

    act(() => result.current.setHiddenCols((prev) => [...prev, 'b']));
    expect(result.current.hiddenCols).toEqual(['a', 'b']);
  });

  it('с hiddenState значение берётся из него, hiddenDefault не читается', () => {
    const { result } = renderWithExternalState(['b'], {
      enable: true,
      hiddenDefault: ['a'],
    });
    expect(result.current.control.hiddenCols).toEqual(['b']);
  });

  it('без пар key/text сеттер таблицы и есть сеттер потребителя', () => {
    const { result } = renderWithExternalState(['a']);
    expect(result.current.control.setHiddenCols).toBe(
      result.current.hiddenState[1],
    );

    act(() =>
      result.current.control.setHiddenCols((prev) =>
        prev.filter((k) => k !== 'a'),
      ),
    );
    expect(result.current.hiddenState[0]).toEqual([]);
    expect(result.current.control.hiddenCols).toEqual([]);
  });

  it('при hiding: false скрытие выключено, hiddenState не применяется', () => {
    const { result } = renderWithExternalState(['a'], {
      enable: true,
      hiding: false,
    });
    expect(result.current.control.hiddenCols).toEqual([]);
  });

  it('при hiding: false hiddenDefault тоже не применяется', () => {
    const { result } = renderControl({
      enable: true,
      hiding: false,
      hiddenDefault: ['a'],
    });
    expect(result.current.hiddenCols).toEqual([]);
  });

  it('исходный ключ столбца с парой key/text скрывает оба столбца пары', () => {
    const { result } = renderWithExternalState(
      ['name'],
      { enable: true },
      true,
    );
    expect(result.current.control.hiddenCols).toEqual(['name_key', 'name']);
  });

  it('свитч сайдбара показывает столбец, переданный исходным ключом пары', () => {
    const { result } = renderWithExternalState(
      ['name', 'a'],
      { enable: true },
      true,
    );

    // Так свитч в ColumnsList убирает столбец с парой key/text.
    act(() =>
      result.current.control.setHiddenCols((prev) =>
        prev.filter((k) => k !== pair.keyKey && k !== pair.textKey),
      ),
    );
    expect(result.current.control.hiddenCols).toEqual(['a']);
  });

  it('свитч сайдбара пишет в значение только исходный ключ пары', () => {
    const { result } = renderWithExternalState(['a'], { enable: true }, true);

    // Так свитч в ColumnsList скрывает столбец с парой key/text.
    act(() =>
      result.current.control.setHiddenCols((prev) => [
        ...prev,
        pair.keyKey,
        pair.textKey,
      ]),
    );
    expect(result.current.hiddenState[0]).toEqual(['a', 'name']);
    expect(result.current.control.hiddenCols).toEqual([
      'a',
      'name_key',
      'name',
    ]);
  });

  it('потребитель снимает скрытие пары одним исходным ключом', () => {
    const { result } = renderWithExternalState(['a'], { enable: true }, true);

    act(() =>
      result.current.control.setHiddenCols((prev) => [
        ...prev,
        pair.keyKey,
        pair.textKey,
      ]),
    );
    // Как в примере из документации к hiddenState.
    act(() =>
      result.current.hiddenState[1]((prev) =>
        prev.filter((key) => key !== 'name'),
      ),
    );
    expect(result.current.control.hiddenCols).toEqual(['a']);
  });

  it('скрытие пары, засеянное из onConfirm.hidden, снимается одним исходным ключом', () => {
    // onConfirm.hidden отдаёт оба ключа пары, продукт сохранил их как есть.
    const { result } = renderWithExternalState(
      ['a', pair.keyKey, pair.textKey],
      { enable: true },
      true,
    );
    expect(result.current.control.hiddenCols).toEqual([
      'a',
      pair.keyKey,
      pair.textKey,
    ]);

    act(() =>
      result.current.hiddenState[1]((prev) =>
        prev.filter((key) => key !== pair.textKey),
      ),
    );
    expect(result.current.hiddenState[0]).toEqual(['a', pair.keyKey]);
    expect(result.current.control.hiddenCols).toEqual(['a']);
  });

  it('одинокий второй ключ пары не скрывает пару и уходит при записи из таблицы', () => {
    const { result } = renderWithExternalState(
      [pair.keyKey],
      { enable: true },
      true,
    );
    expect(result.current.control.hiddenCols).toEqual([]);

    act(() => result.current.control.setHiddenCols((prev) => [...prev, 'a']));
    expect(result.current.hiddenState[0]).toEqual(['a']);
    expect(result.current.control.hiddenCols).toEqual(['a']);
  });

  it('с двумя парами показ одной пары не скрывает другую', () => {
    const dept = { keyKey: 'dept_code', textKey: 'dept' };
    const twoPairs: KeyTextMap = new Map([
      ...keyTextMap,
      [dept.keyKey, dept],
      [dept.textKey, dept],
    ]);
    // Свой ключ dept продукт записал сам, пару name засеял из onConfirm.hidden
    // и снял исходным ключом, остался одинокий name_key.
    const { result, rerender } = renderWithExternalState(
      [dept.textKey, pair.keyKey],
      { enable: true },
      true,
    );
    rerender({ map: twoPairs });
    expect(result.current.control.hiddenCols).toEqual([
      dept.keyKey,
      dept.textKey,
    ]);

    // Пользователь показывает «dept» свитчем.
    act(() =>
      result.current.control.setHiddenCols((prev) =>
        prev.filter((key) => key !== dept.keyKey && key !== dept.textKey),
      ),
    );
    expect(result.current.hiddenState[0]).toEqual([]);
    expect(result.current.control.hiddenCols).toEqual([]);
  });

  it('hiddenDefault по-прежнему скрывает пару любым её ключом', () => {
    const { result } = renderControl(
      { enable: true, hiddenDefault: [pair.keyKey] },
      true,
    );
    expect(result.current.hiddenCols).toEqual([pair.keyKey, pair.textKey]);
  });

  it('значение сеттером без функции тоже сводится к исходному ключу', () => {
    const { result } = renderWithExternalState([], { enable: true }, true);

    act(() => result.current.control.setHiddenCols(['name_key', 'name']));
    expect(result.current.hiddenState[0]).toEqual(['name']);
  });

  it('при enable: false скрытие тоже выключено', () => {
    const { result } = renderWithExternalState(['a'], { enable: false });
    expect(result.current.control.hiddenCols).toEqual([]);
  });

  it('hiding можно выключить и включить на лету, значение сохраняется', () => {
    const { result, rerender } = renderWithExternalState(['a']);
    expect(result.current.control.hiddenCols).toEqual(['a']);

    rerender({ hiding: false });
    expect(result.current.control.hiddenCols).toEqual([]);
    expect(result.current.hiddenState[0]).toEqual(['a']);

    rerender({ hiding: true });
    expect(result.current.control.hiddenCols).toEqual(['a']);
  });

  it('с парами key/text ссылка на сеттер не меняется при новой карте пар', () => {
    const { result, rerender } = renderWithExternalState(
      ['name'],
      { enable: true },
      true,
    );
    const before = result.current.control.setHiddenCols;

    rerender({ map: new Map(keyTextMap) });
    expect(result.current.control.setHiddenCols).toBe(before);
  });

  it('с парами key/text обновление без изменений не меняет значение', () => {
    const { result } = renderWithExternalState(
      ['name', 'a'],
      { enable: true },
      true,
    );
    const before = result.current.hiddenState[0];

    act(() => result.current.control.setHiddenCols((prev) => prev));
    expect(result.current.hiddenState[0]).toBe(before);

    act(() =>
      result.current.control.setHiddenCols((prev) =>
        prev.filter((key) => key !== 'missing'),
      ),
    );
    expect(result.current.hiddenState[0]).toBe(before);
  });

  it('при неизменном значении ссылка на hiddenCols не меняется', () => {
    const { result, rerender } = renderWithExternalState(
      ['name'],
      { enable: true },
      true,
    );
    const before = result.current.control.hiddenCols;
    rerender();
    expect(result.current.control.hiddenCols).toBe(before);
  });
});

describe('выбор механизма переноса в шапке', () => {
  it('сохраняет прежнюю перестановку без явного reorderingHeader', () => {
    const { result } = renderControl({ enable: true });
    expect(result.current.dragConfig).toBeUndefined();
    expect(result.current.reorderInHeaderIsActive).toBe(true);
  });
  it('сохраняет прежний механизм и сброс порядка при явном true', () => {
    const { result } = renderControl({
      enable: true,
      reorderingHeader: true,
      reorderingAside: false,
    });
    expect(result.current.dragConfig).toBeUndefined();
    expect(result.current.reorderInHeaderIsActive).toBe(true);
    expect(result.current.columnsControlConfig.reorderingHeader).toBe(true);
  });
  it('активирует только новый механизм при передаче объекта', () => {
    const { result } = renderControl({
      enable: true,
      reorderingHeader: { enable: true },
      reorderingAside: false,
    });
    expect(result.current.dragConfig).toBeDefined();
    expect(result.current.reorderInHeaderIsActive).toBe(false);
    expect(result.current.reorderIsActive).toBe(true);
  });
  it('при внешнем управлении отключает обе встроенные перестановки', () => {
    const { result } = renderControl({
      enable: true,
      reorderingHeader: { onDrop: () => undefined },
    });
    expect(result.current.reorderInHeaderIsActive).toBe(false);
    expect(result.current.reorderIsActive).toBe(false);
    expect(result.current.columnsControlConfig.reorderingAside).toBe(false);
  });
});
