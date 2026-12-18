import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TextFieldSearch } from './TextFieldSearch';
import styles from './TextFieldSearch.module.css';

afterEach(cleanup);

describe('TextFieldSearch', () => {
  it('задаёт корню класс поиска и плейсхолдер «Поиск» по умолчанию', () => {
    const { container } = render(<TextFieldSearch />);
    const root = container.firstElementChild;

    expect(root?.classList.contains(styles.root)).toBe(true);
    // Правила стилей ищут .input-wrapper атома внутри корня
    expect(
      root
        ?.querySelector('.input-wrapper')
        ?.contains(screen.getByPlaceholderText('Поиск')),
    ).toBe(true);
  });

  it('добавляет класс потребителя к классу поиска и передаёт ref полю', () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <TextFieldSearch ref={ref} className="custom-search" />,
    );
    const root = container.firstElementChild;

    expect(ref.current?.tagName).toBe('INPUT');
    expect(root?.classList.contains('custom-search')).toBe(true);
    expect(root?.classList.contains(styles.root)).toBe(true);
  });

  it('ставит readonly на корень, где его проверяет селектор :not([readonly])', () => {
    const { container, rerender } = render(<TextFieldSearch />);
    const root = container.firstElementChild;
    expect(root?.hasAttribute('readonly')).toBe(false);

    rerender(<TextFieldSearch readOnly />);
    expect(root?.hasAttribute('readonly')).toBe(true);
  });

  it('вызывает onClear по крестику', () => {
    const onClear = vi.fn();
    render(
      <TextFieldSearch value="запрос" onChange={vi.fn()} onClear={onClear} />,
    );

    fireEvent.click(screen.getByRole('button'));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('вызывает устаревший handlerClear, если onClear не передан', () => {
    const handlerClear = vi.fn();
    render(
      <TextFieldSearch
        value="запрос"
        onChange={vi.fn()}
        handlerClear={handlerClear}
      />,
    );

    fireEvent.click(screen.getByRole('button'));
    expect(handlerClear).toHaveBeenCalledTimes(1);
  });

  it('предпочитает onClear, если переданы оба колбэка', () => {
    const onClear = vi.fn();
    const handlerClear = vi.fn();
    render(
      <TextFieldSearch
        value="запрос"
        onChange={vi.fn()}
        onClear={onClear}
        handlerClear={handlerClear}
      />,
    );

    fireEvent.click(screen.getByRole('button'));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(handlerClear).not.toHaveBeenCalled();
  });
});
