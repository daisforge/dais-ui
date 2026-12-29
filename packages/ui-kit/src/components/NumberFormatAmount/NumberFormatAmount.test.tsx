import { cleanup, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { NumberFormatAmount } from './NumberFormatAmount';
import styles from './NumberFormatAmount.module.css';

afterEach(cleanup);

describe('NumberFormatAmount', () => {
  it('по умолчанию задаёт корню класс размера xs', () => {
    const { container } = render(<NumberFormatAmount placeholder="Сумма" />);
    const root = container.firstElementChild;

    expect(root?.classList.contains(styles.sizeXs)).toBe(true);
    expect(root?.classList.contains(styles.sizeS)).toBe(false);
    // Правило стилей ищет поле внутри .input-wrapper атома
    expect(
      root
        ?.querySelector('.input-wrapper')
        ?.contains(screen.getByPlaceholderText('Сумма')),
    ).toBe(true);
  });

  it('меняет класс корня по размеру', () => {
    const { container, rerender } = render(<NumberFormatAmount size="s" />);
    const root = container.firstElementChild;
    expect(root?.classList.contains(styles.sizeS)).toBe(true);
    expect(root?.classList.contains(styles.sizeXs)).toBe(false);

    rerender(<NumberFormatAmount size="xs" />);
    expect(root?.classList.contains(styles.sizeXs)).toBe(true);
    expect(root?.classList.contains(styles.sizeS)).toBe(false);
  });

  it('передаёт ref полю и добавляет класс потребителя к классу размера', () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <NumberFormatAmount ref={ref} className="custom-amount" value={1234} />,
    );
    const root = container.firstElementChild;

    expect(ref.current?.tagName).toBe('INPUT');
    expect(ref.current?.value).toBe('1 234');
    expect(root?.classList.contains('custom-amount')).toBe(true);
    expect(root?.classList.contains(styles.sizeXs)).toBe(true);
  });
});
