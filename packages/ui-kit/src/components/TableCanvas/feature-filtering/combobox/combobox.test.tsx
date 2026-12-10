import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ComboboxX } from './combobox';

const options = [
  { text: 'Первый', value: 'a' },
  { text: 'Второй', value: 'b' },
];

describe('Множественный фильтр заголовка', () => {
  it('показывает первый пункт при пустом выборе и записывает выбор только по клику', () => {
    const onChange = vi.fn();
    render(
      <ComboboxX
        mode="multiple"
        value={[]}
        options={options}
        onChange={onChange}
      />,
    );
    expect(screen.getByRole('textbox')).toBeDefined();
    expect(screen.getByRole('checkbox', { name: 'Выбрать всё' })).toBeDefined();
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText('Первый'));
    expect(onChange.mock.calls).toEqual([[['a']]]);
  });

  it('позволяет выбрать вариант с клавиатуры без верхнего слота', () => {
    const onChange = vi.fn();
    render(
      <ComboboxX
        mode="multiple"
        value={[]}
        options={options}
        listControls="slots"
        onChange={onChange}
      />,
    );
    const first = screen.getByRole('option', { name: 'Первый' });
    const second = screen.getByRole('option', { name: 'Второй' });
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(second);
    fireEvent.keyDown(second, { key: 'Enter' });
    expect(onChange.mock.calls).toEqual([[['b']]]);
  });

  it('сохраняет JSX верхнего слота между штатными элементами по умолчанию', () => {
    render(
      <ComboboxX
        mode="multiple"
        value={[]}
        options={options}
        beforeList={<span>Подсказка</span>}
        onChange={vi.fn()}
      />,
    );
    const hint = screen.getByText('Подсказка');
    expect(screen.getByRole('textbox').compareDocumentPosition(hint)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(hint.compareDocumentPosition(screen.getByText('Выбрать всё'))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('передаёт пустые элементы в автоматическом режиме и выводит каждый штатный элемент один раз', () => {
    const beforeList = vi.fn(() => <span>Подсказка</span>);
    render(
      <ComboboxX
        mode="multiple"
        value={[]}
        options={options}
        beforeList={beforeList}
        onChange={vi.fn()}
      />,
    );
    expect(beforeList).toHaveBeenCalledWith({ search: null, selectAll: null });
    expect(screen.getAllByRole('textbox')).toHaveLength(1);
    expect(
      screen.getAllByRole('checkbox', { name: 'Выбрать всё' }),
    ).toHaveLength(1);
  });

  it('при массовом выборе добавляет загруженные варианты к ранее выбранным значениям', () => {
    const onChange = vi.fn();
    render(
      <ComboboxX
        mode="multiple"
        options={options}
        value={['remote']}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'Выбрать всё' }));
    expect(onChange.mock.calls).toEqual([[['remote', 'a', 'b']]]);
  });

  it('при снятии массового выбора сохраняет значения за пределами текущих вариантов', () => {
    const onChange = vi.fn();
    render(
      <ComboboxX
        mode="multiple"
        options={options}
        value={['a', 'b', 'remote']}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'Выбрать всё' }));
    expect(onChange.mock.calls).toEqual([[['remote']]]);
  });

  it.each([
    { value: [], checked: false, mixed: false },
    { value: ['a'], checked: false, mixed: true },
    { value: ['a', 'b'], checked: true, mixed: false },
  ])('показывает массовый выбор для $value', ({ value, checked, mixed }) => {
    render(
      <ComboboxX
        mode="multiple"
        options={options}
        value={value}
        listControls="slots"
        beforeList={({ selectAll }) => selectAll}
        onChange={vi.fn()}
      />,
    );
    const checkbox = screen.getByRole<HTMLInputElement>('checkbox', {
      name: 'Выбрать всё',
    });
    expect(checkbox.checked).toBe(checked);
    expect(checkbox.indeterminate).toBe(mixed);
  });
});
