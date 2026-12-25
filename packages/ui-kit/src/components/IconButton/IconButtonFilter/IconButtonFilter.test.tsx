import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import circleStyles from './Circle.module.css';
import {
  IconButtonFilter,
  iconButtonFilterClassNames,
} from './IconButtonFilter';
import styles from './IconButtonFilter.module.css';

afterEach(cleanup);

const items = [{ value: 'a', label: 'Пункт' }];

const getCircle = (button: HTMLElement) => {
  const circle = button.querySelector(`.${circleStyles.circle}`);
  if (!circle) throw new Error('Кнопка должна отрисовать индикатор');
  return circle;
};

describe('IconButtonFilter', () => {
  it('задаёт кнопке класс позиционирования для индикатора', () => {
    render(<IconButtonFilter aria-label="Фильтр" />);

    const button = screen.getByRole('button', { name: 'Фильтр' });
    expect(button.classList).toContain(styles.button);
  });

  it.each([
    { redSquare: true, visible: true },
    { redSquare: false, visible: false },
    { redSquare: undefined, visible: false },
  ])(
    'показывает индикатор по redSquare ($redSquare)',
    ({ redSquare, visible }) => {
      render(<IconButtonFilter aria-label="Фильтр" redSquare={redSquare} />);

      const circle = getCircle(screen.getByRole('button', { name: 'Фильтр' }));
      expect(circle.hasAttribute('data-visible')).toBe(visible);
    },
  );

  it('не передаёт redSquare в DOM и не пишет предупреждений', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      render(<IconButtonFilter aria-label="Фильтр" redSquare />);

      const button = screen.getByRole('button', { name: 'Фильтр' });
      expect(button.hasAttribute('redSquare')).toBe(false);
      expect(button.hasAttribute('redsquare')).toBe(false);
      expect(error).not.toHaveBeenCalled();
    } finally {
      error.mockRestore();
    }
  });

  it('без dropdownProps рендерит только кнопку, className не применяется', () => {
    const { container } = render(
      <IconButtonFilter aria-label="Фильтр" className="custom" />,
    );

    const button = screen.getByRole('button', { name: 'Фильтр' });
    expect(container.firstElementChild).toBe(button);
    expect(document.querySelector('.custom')).toBeNull();
    expect(
      document.querySelector(`.${iconButtonFilterClassNames.root}`),
    ).toBeNull();
  });

  it('с dropdownProps отдаёт className и класс корня списку Dropdown', () => {
    render(
      <IconButtonFilter
        aria-label="Фильтр"
        className="custom"
        dropdownProps={{ items }}
      />,
    );

    const button = screen.getByRole('combobox', { name: 'Фильтр' });
    expect(button.classList).toContain(styles.button);
    expect(button.classList).not.toContain('custom');

    fireEvent.click(button);
    const root = document.querySelector(`.${iconButtonFilterClassNames.root}`);
    expect(root?.classList).toContain('custom');
    expect(root?.contains(screen.getByText('Пункт'))).toBe(true);
  });
});
