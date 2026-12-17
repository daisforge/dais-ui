import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { AutocompleteSearch } from './AutocompleteSearch';
import styles from './AutocompleteSearch.module.css';

afterEach(cleanup);

const suggestions = [{ label: 'Алексей' }, { label: 'Александр' }];

describe('AutocompleteSearch', () => {
  it('ставит класс поиска на корень поля с .input-wrapper внутри и плейсхолдер «Поиск»', () => {
    const { container } = render(<AutocompleteSearch />);
    const input = screen.getByPlaceholderText('Поиск');
    const root = container.querySelector(`.${styles.root}`);

    // Правило фона ищет .input-wrapper атома внутри элемента с классом поиска
    expect(root?.querySelector('.input-wrapper')?.contains(input)).toBe(true);
  });

  it('добавляет класс потребителя к классу поиска на том же элементе', () => {
    const { container } = render(
      <AutocompleteSearch className="custom-search" />,
    );
    const root = container.querySelector(`.${styles.root}`);

    expect(root?.classList.contains('custom-search')).toBe(true);
  });

  it('показывает строку «Найдено» с классом модуля перед списком', () => {
    const props = {
      value: 'Ал',
      onChange: vi.fn(),
      suggestions,
      beforeListTotal: true,
      beforeListTotalEntity: 'людей',
    };
    const { rerender } = render(<AutocompleteSearch {...props} />);

    fireEvent.focus(screen.getByRole('combobox'));
    // Число подсказок компонент узнаёт из renderList, поэтому строка
    // появляется со следующего рендера — так было и в sc-версии
    rerender(<AutocompleteSearch {...props} />);

    const beforeList = screen.getByText('Найдено людей: 2');
    expect(beforeList.classList.contains(styles.beforeList)).toBe(true);
  });

  it('вызывает onClear по крестику, а без него — устаревший handlerClear', () => {
    const onClear = vi.fn();
    const handlerClear = vi.fn();
    const { rerender } = render(
      <AutocompleteSearch
        value="запрос"
        onChange={vi.fn()}
        onClear={onClear}
        handlerClear={handlerClear}
      />,
    );

    fireEvent.click(screen.getByRole('button'));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(handlerClear).not.toHaveBeenCalled();

    rerender(
      <AutocompleteSearch
        value="запрос"
        onChange={vi.fn()}
        handlerClear={handlerClear}
      />,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(handlerClear).toHaveBeenCalledTimes(1);
  });
});
