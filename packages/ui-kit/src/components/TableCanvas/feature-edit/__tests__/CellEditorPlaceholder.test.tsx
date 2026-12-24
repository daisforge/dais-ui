import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_EDIT_CELL_PLACEHOLDER } from '../../constants';
import { CellEditorCombobox } from '../CellEditorCombobox';
import { CellEditorNumberFormat } from '../CellEditorNumberFormat';
import { CellEditorTextArea } from '../CellEditorTextArea';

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

describe('редакторы ячеек: плейсхолдер по умолчанию', () => {
  afterEach(cleanup);

  it('inputString: без placeholder показывает «Введите значение»', () => {
    const { container } = render(
      <CellEditorTextArea
        cellHeight={40}
        cellWidth={200}
        value=""
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBe(
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );
  });

  it('inputString: заданный placeholder важнее значения по умолчанию', () => {
    const { container } = render(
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
  });

  it('inputString: в readOnly-просмотре плейсхолдер не показывается', () => {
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

  it('inputString: readOnly скрывает даже заданный placeholder', () => {
    const { container } = render(
      <CellEditorTextArea
        readOnly
        cellHeight={40}
        cellWidth={200}
        value=""
        placeholder="Свой текст"
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(container.querySelector('textarea'))).toBeNull();
  });

  it('select: без placeholder показывает «Введите значение»', () => {
    const { getByTestId } = render(
      <CellEditorCombobox
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        items={[]}
      />,
    );

    expect(getPlaceholder(getByTestId('combobox'))).toBe(
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );
  });

  it('select: заданный placeholder важнее значения по умолчанию', () => {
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

  it('select: в readOnly-просмотре плейсхолдер не показывается', () => {
    const { container, queryByTestId } = render(
      <CellEditorCombobox
        readOnly
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        items={[]}
      />,
    );

    expect(queryByTestId('combobox')).toBeNull();
    expect(getPlaceholder(container.querySelector('textarea'))).toBeNull();
  });

  it('select: readOnly скрывает даже заданный placeholder', () => {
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

  it('inputNumber: без placeholder показывает «Введите значение»', () => {
    const { getByTestId } = render(
      <CellEditorNumberFormat
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        value=""
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(getByTestId('number-format'))).toBe(
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );
  });

  it('inputNumber: заданный placeholder важнее значения по умолчанию', () => {
    const { getByTestId } = render(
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
  });

  it('inputNumber: в readOnly-просмотре плейсхолдер не показывается', () => {
    const { getByTestId } = render(
      <CellEditorNumberFormat
        readOnly
        autoFocusType="none"
        cellWidth={200}
        cellHeight={40}
        value=""
        onChange={() => undefined}
      />,
    );

    expect(getPlaceholder(getByTestId('number-format'))).toBeNull();
  });

  it('inputNumber: readOnly скрывает даже заданный placeholder', () => {
    const { getByTestId } = render(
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

    expect(getPlaceholder(getByTestId('number-format'))).toBeNull();
  });
});
