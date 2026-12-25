import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_EDIT_CELL_PLACEHOLDER } from '../../constants';
import {
  CellEditorCombobox,
  CellEditorComboboxInternal,
} from '../CellEditorCombobox';
import {
  CellEditorNumberFormat,
  CellEditorNumberFormatInternal,
} from '../CellEditorNumberFormat';
import {
  CellEditorTextArea,
  CellEditorTextAreaInternal,
} from '../CellEditorTextArea';

vi.mock('@ui-kit/components/Combobox', async () => {
  const { createElement, forwardRef } = await import('react');
  return {
    Combobox: forwardRef<HTMLInputElement, { placeholder?: string }>(
      (props, ref) =>
        createElement('input', {
          ref,
          placeholder: props.placeholder,
          'data-testid': 'combobox',
        }),
    ),
  };
});

vi.mock('@ui-kit/components/NumberFormat', async () => {
  const { createElement, forwardRef } = await import('react');
  return {
    NumberFormat: forwardRef<HTMLInputElement, { placeholder?: string }>(
      (props, ref) =>
        createElement('input', {
          ref,
          placeholder: props.placeholder,
          'data-testid': 'number-format',
        }),
    ),
  };
});

const getPlaceholder = (element: Element | null) =>
  element?.getAttribute('placeholder');

const theme = {
  rowSize: 'big' as const,
  cellHorizontalPadding: 8,
  cellVerticalPadding: 4,
};

type TextAreaInternalProps = Parameters<typeof CellEditorTextAreaInternal>[0];
type NumberFormatInternalProps = Parameters<
  typeof CellEditorNumberFormatInternal
>[0];
type ComboboxInternalProps = Parameters<typeof CellEditorComboboxInternal>[0];

const renderTextAreaInternal = (
  editingCell: Record<string, unknown>,
  readOnly = false,
  emptyCellPlaceholder: boolean | string = true,
) =>
  render(
    <CellEditorTextAreaInternal
      {...({
        row: { name: '' },
        column: { key: 'name', name: 'Имя', editingCell },
        onRowChange: vi.fn(),
        emptyCellPlaceholder,
        readOnly,
        cellHeight: 40,
        cellWidth: 200,
        disableLeftOffset: undefined,
        theme,
        contentAlign: 'left',
      } as unknown as TextAreaInternalProps)}
    />,
  );

const renderNumberFormatInternal = (
  editingCell: Record<string, unknown>,
  readOnly = false,
  emptyCellPlaceholder: boolean | string = true,
) =>
  render(
    <CellEditorNumberFormatInternal
      {...({
        row: { amount: '' },
        column: {
          key: 'amount',
          name: 'Сумма',
          contentFormat: 'number',
          editingCell,
        },
        onRowChange: vi.fn(),
        emptyCellPlaceholder,
        readOnly,
        cellHeight: 40,
        cellWidth: 200,
        disableLeftOffset: undefined,
        formatOptions: 'number',
        theme,
        contentAlign: 'right',
      } as unknown as NumberFormatInternalProps)}
    />,
  );

const renderComboboxInternal = (
  editingCell: Record<string, unknown>,
  readOnly = false,
  emptyCellPlaceholder: boolean | string = true,
) =>
  render(
    <CellEditorComboboxInternal
      {...({
        row: { block: '' },
        column: {
          key: 'block',
          name: 'Блок',
          editingCell,
        },
        onRowChange: vi.fn(),
        emptyCellPlaceholder,
        readOnly,
        cellHeight: 40,
        cellWidth: 200,
        disableLeftOffset: undefined,
        theme,
        verticalAlign: 'center',
        cellY: 0,
      } as unknown as ComboboxInternalProps)}
    />,
  );

describe('экспортируемые редакторы: прежние значения placeholder', () => {
  afterEach(cleanup);

  it('inputString без placeholder не подставляет текст по умолчанию', () => {
    const { container } = render(
      <CellEditorTextArea
        cellHeight={40}
        cellWidth={200}
        value=""
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBeNull();
  });

  it('inputString сохраняет заданный placeholder, включая readOnly', () => {
    const { container, rerender } = render(
      <CellEditorTextArea
        cellHeight={40}
        cellWidth={200}
        value=""
        placeholder="Свой текст"
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBe(
      'Свой текст',
    );

    rerender(
      <CellEditorTextArea
        readOnly
        cellHeight={40}
        cellWidth={200}
        value=""
        placeholder="Свой текст"
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBe(
      'Свой текст',
    );
  });

  it('inputString в readOnly без placeholder остаётся без подсказки', () => {
    const { container } = render(
      <CellEditorTextArea
        readOnly
        cellHeight={40}
        cellWidth={200}
        value=""
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBeNull();
  });

  it('select без placeholder не подставляет текст по умолчанию', () => {
    const { getByTestId } = render(
      <CellEditorCombobox
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        items={[]}
      />,
    );

    expect(getPlaceholder(getByTestId('combobox'))).toBeNull();
  });

  it('select сохраняет заданный placeholder', () => {
    const { getByTestId } = render(
      <CellEditorCombobox
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        items={[]}
        placeholder="Свой текст"
      />,
    );

    expect(getPlaceholder(getByTestId('combobox'))).toBe('Свой текст');
  });

  it('select в readOnly не показывает подсказку и остаётся прежним', () => {
    const { container, queryByTestId } = render(
      <CellEditorCombobox
        readOnly
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        items={[]}
        placeholder="Свой текст"
      />,
    );

    expect(queryByTestId('combobox')).toBeNull();
    expect(getPlaceholder(container.querySelector('textarea'))).toBeNull();
  });

  it('inputNumber без placeholder оставляет прежнюю пустую подсказку', () => {
    const { getByTestId } = render(
      <CellEditorNumberFormat
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        value=""
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(getByTestId('number-format'))).toBe('');
  });

  it('inputNumber сохраняет заданный placeholder, включая readOnly', () => {
    const { getByTestId, rerender } = render(
      <CellEditorNumberFormat
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        value=""
        placeholder="Свой текст"
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(getByTestId('number-format'))).toBe('Свой текст');

    rerender(
      <CellEditorNumberFormat
        readOnly
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        value=""
        placeholder="Свой текст"
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(getByTestId('number-format'))).toBe('Свой текст');
  });
});

describe('редакторы TableCanvas: плейсхолдер по умолчанию', () => {
  afterEach(cleanup);

  it.each([
    [false, undefined, null],
    [false, 'Колонка', null],
    ['Таблица', undefined, 'Таблица'],
    ['Таблица', 'Колонка', 'Колонка'],
    [true, '', ''],
  ] as const)(
    'inputString: таблица %s, колонка %s',
    (setting, placeholder, expected) => {
      const { container } = renderTextAreaInternal(
        { component: 'inputString', placeholder },
        false,
        setting,
      );
      expect(getPlaceholder(container.querySelector('textarea'))).toBe(
        expected,
      );
    },
  );

  it('inputString показывает «Введите значение», если он не задан', () => {
    const { container } = renderTextAreaInternal({
      component: 'inputString',
    });

    expect(getPlaceholder(container.querySelector('textarea'))).toBe(
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );
  });

  it('inputString учитывает заданный placeholder и его пустую строку', () => {
    const { container, rerender } = render(
      <CellEditorTextAreaInternal
        {...({
          row: { name: '' },
          column: {
            key: 'name',
            name: 'Имя',
            editingCell: {
              component: 'inputString',
              inputProps: { placeholder: 'Свой текст' },
            },
          },
          onRowChange: vi.fn(),
          emptyCellPlaceholder: true,
          readOnly: false,
          cellHeight: 40,
          cellWidth: 200,
          disableLeftOffset: undefined,
          theme,
          contentAlign: 'left',
        } as unknown as TextAreaInternalProps)}
      />,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBe(
      'Свой текст',
    );

    rerender(
      <CellEditorTextAreaInternal
        {...({
          row: { name: '' },
          column: {
            key: 'name',
            name: 'Имя',
            editingCell: {
              component: 'inputString',
              inputProps: { placeholder: '' },
            },
          },
          onRowChange: vi.fn(),
          emptyCellPlaceholder: true,
          readOnly: false,
          cellHeight: 40,
          cellWidth: 200,
          disableLeftOffset: undefined,
          theme,
          contentAlign: 'left',
        } as unknown as TextAreaInternalProps)}
      />,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBe('');
  });

  it('inputString в readOnly без явного placeholder не показывает подсказку', () => {
    const { container } = renderTextAreaInternal(
      { component: 'inputString' },
      true,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBeNull();
  });

  it('inputString в readOnly сохраняет явно заданный placeholder', () => {
    const { container } = renderTextAreaInternal(
      {
        component: 'inputString',
        inputProps: { placeholder: 'Свой текст' },
      },
      true,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBe(
      'Свой текст',
    );
  });

  it('select показывает «Введите значение» и учитывает свой placeholder', () => {
    const { getByTestId, rerender } = render(
      <CellEditorComboboxInternal
        {...({
          row: { block: '' },
          column: {
            key: 'block',
            name: 'Блок',
            editingCell: {
              component: 'select',
              options: { type: 'constant', options: [] },
              selectProps: { autoFocusType: 'none' },
            },
          },
          onRowChange: vi.fn(),
          emptyCellPlaceholder: true,
          readOnly: false,
          cellHeight: 40,
          cellWidth: 200,
          disableLeftOffset: undefined,
          theme,
          verticalAlign: 'center',
          cellY: 0,
        } as unknown as ComboboxInternalProps)}
      />,
    );

    expect(getPlaceholder(getByTestId('combobox'))).toBe(
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );

    rerender(
      <CellEditorComboboxInternal
        {...({
          row: { block: '' },
          column: {
            key: 'block',
            name: 'Блок',
            editingCell: {
              component: 'select',
              options: { type: 'constant', options: [] },
              selectProps: {
                autoFocusType: 'none',
                placeholder: 'Выберите значение',
              },
            },
          },
          onRowChange: vi.fn(),
          emptyCellPlaceholder: true,
          readOnly: false,
          cellHeight: 40,
          cellWidth: 200,
          disableLeftOffset: undefined,
          theme,
          verticalAlign: 'center',
          cellY: 0,
        } as unknown as ComboboxInternalProps)}
      />,
    );

    expect(getPlaceholder(getByTestId('combobox'))).toBe('Выберите значение');
  });

  it('inputNumber показывает «Введите значение» и учитывает свой placeholder', () => {
    const { getByTestId } = renderNumberFormatInternal({
      component: 'inputNumber',
    });

    expect(getPlaceholder(getByTestId('number-format'))).toBe(
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );
  });

  it('inputNumber передаёт заданный placeholder, включая readOnly', () => {
    const { getByTestId } = renderNumberFormatInternal(
      {
        component: 'inputNumber',
        inputProps: { placeholder: 'Свой текст' },
      },
      true,
    );

    expect(getPlaceholder(getByTestId('number-format'))).toBe('Свой текст');
  });

  it('inputNumber в readOnly без явного placeholder оставляет пустую подсказку', () => {
    const { getByTestId } = renderNumberFormatInternal(
      { component: 'inputNumber' },
      true,
    );

    expect(getPlaceholder(getByTestId('number-format'))).toBe('');
  });
});

// Проверяет, что внутренние рендеры не тащат значения по умолчанию в
// экспортируемые редакторы. Совместимость важнее единого helper-а.
describe('TableCanvas не меняет контракт экспортируемых редакторов', () => {
  afterEach(cleanup);

  it('select остаётся без подсказки в readOnly', () => {
    const { container, queryByTestId } = renderComboboxInternal(
      {
        component: 'select',
        options: { type: 'constant', options: [] },
        selectProps: { autoFocusType: 'none', placeholder: 'Свой текст' },
      },
      true,
    );

    expect(queryByTestId('combobox')).toBeNull();
    expect(getPlaceholder(container.querySelector('textarea'))).toBeNull();
  });
});
