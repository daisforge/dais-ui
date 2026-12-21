import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { NoRowsFallback } from './no-rows-fallback';
import styles from './no-rows-fallback.module.css';

afterEach(cleanup);

describe('NoRowsFallback', () => {
  it('ставит класс модуля и сохраняет классы img и text', () => {
    const { container } = render(<NoRowsFallback text="Пусто" />);
    const root = container.firstElementChild;

    expect(root?.classList.contains(styles.container)).toBe(true);
    expect(screen.getByRole('img').closest('.img')).not.toBeNull();
    expect(screen.getByText('Пусто').closest('.text')).not.toBeNull();
  });
});
