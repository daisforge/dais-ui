import { cleanup, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Switch } from './Switch';
import styles from './Switch.module.css';

afterEach(cleanup);

/** Корень атома — label, внутри которого лежит input */
const getRoot = () => screen.getByRole('switch').closest('label');

describe('Switch', () => {
  it('без hasBackground рендерит корень без подложки', () => {
    render(<Switch label="Опция" />);

    const root = getRoot();
    expect(root?.classList.contains(styles.root)).toBe(true);
    expect(root?.classList.contains(styles.withBackground)).toBe(false);
  });

  it('с hasBackground добавляет класс подложки', () => {
    render(<Switch label="Опция" hasBackground />);

    expect(getRoot()?.classList.contains(styles.withBackground)).toBe(true);
  });

  it('не передаёт hasBackground в DOM', () => {
    render(<Switch label="Опция" hasBackground />);

    expect(screen.getByRole('switch').hasAttribute('hasBackground')).toBe(
      false,
    );
    expect(getRoot()?.hasAttribute('hasBackground')).toBe(false);
  });

  it('добавляет className потребителя к своим классам, а не заменяет их', () => {
    render(<Switch label="Опция" hasBackground className="custom-switch" />);

    const root = getRoot();
    expect(root?.classList.contains('custom-switch')).toBe(true);
    expect(root?.classList.contains(styles.root)).toBe(true);
    expect(root?.classList.contains(styles.withBackground)).toBe(true);
  });

  it('передаёт ref в input', () => {
    const ref = createRef<HTMLInputElement>();
    render(<Switch label="Опция" ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('switch'));
  });
});
