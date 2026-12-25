import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { StyledClearBtn, StyledSearchBlock } from './Search';
import styles from './Search.module.css';

const moduleCss = readFileSync(
  join(import.meta.dirname, 'Search.module.css'),
  'utf8',
);

afterEach(cleanup);

describe('Search', () => {
  it('поле: класс модуля рядом с className, ref и пропсы доходят до поля', () => {
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    const { container } = render(
      <StyledSearchBlock
        ref={ref}
        className="custom-search"
        placeholder="Найти колонку"
        value=""
        onChange={onChange}
      />,
    );

    const root = container.querySelector(`.${styles.searchBlock}`);
    expect(root?.classList.contains('custom-search')).toBe(true);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.placeholder).toBe('Найти колонку');
    if (!ref.current) throw new Error('Нет поля ввода');
    fireEvent.change(ref.current, { target: { value: 'дата' } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('кнопка очистки: класс модуля рядом с className, ref и обработчик', () => {
    const ref = createRef<HTMLButtonElement>();
    const onClick = vi.fn();
    render(
      <StyledClearBtn
        ref={ref}
        className="custom-clear"
        aria-label="Очистить поиск"
        onClick={onClick}
      >
        ×
      </StyledClearBtn>,
    );

    const button = screen.getByRole('button', { name: 'Очистить поиск' });
    expect(button).toBe(ref.current);
    expect(button.classList.contains(styles.clearBtn)).toBe(true);
    expect(button.classList.contains('custom-clear')).toBe(true);
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('правила перекрывают атомы удвоенным классом', () => {
    expect(moduleCss).toMatch(
      /\.searchBlock\.searchBlock :global\(\.input-wrapper\) \{/,
    );
    expect(moduleCss).toMatch(/\.clearBtn\.clearBtn \{/);
  });
});
