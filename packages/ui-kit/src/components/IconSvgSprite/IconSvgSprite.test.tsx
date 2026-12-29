import { cleanup, render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { IconSvgSprite } from './IconSvgSprite';
import styles from './IconSvgSprite.module.css';

afterEach(cleanup);

const getRoot = (container: HTMLElement) => {
  const root = container.firstElementChild;
  if (!(root instanceof HTMLDivElement)) {
    throw new Error('Корень IconSvgSprite не отрисован');
  }
  return root;
};

describe('IconSvgSprite', () => {
  it('по умолчанию size=s: --icon-size 1.5rem, viewBox 24 и {size} в ссылке', () => {
    const { container } = render(
      <IconSvgSprite iconUrl="/sprite.svg#a-{size}" />,
    );
    const root = getRoot(container);

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.getAttribute('aria-hidden')).toBe('true');
    expect(root.style.getPropertyValue('--icon-size')).toBe('1.5rem');
    expect(root.querySelector('svg')?.getAttribute('viewBox')).toBe(
      '0 0 24 24',
    );
    expect(root.querySelector('use')?.getAttribute('xlink:href')).toBe(
      '/sprite.svg#a-s',
    );
  });

  it('размер m и className потребителя рядом с классом модуля', () => {
    const { container } = render(
      <IconSvgSprite iconUrl="/sprite.svg#a" size="m" className="custom" />,
    );
    const root = getRoot(container);

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('custom')).toBe(true);
    expect(root.style.getPropertyValue('--icon-size')).toBe('2.25rem');
  });

  it('style потребителя перекрывает --icon-size и дополняет стили', () => {
    const { container } = render(
      <IconSvgSprite
        iconUrl="/sprite.svg#a"
        size="xs"
        style={{ '--icon-size': '40px', marginLeft: 4 } as CSSProperties}
      />,
    );
    const root = getRoot(container);

    expect(root.style.getPropertyValue('--icon-size')).toBe('40px');
    expect(root.style.marginLeft).toBe('4px');
  });

  it('цвет: из пропа, иначе — переменная по умолчанию', () => {
    const { container, rerender } = render(
      <IconSvgSprite iconUrl="/sprite.svg#a" />,
    );

    expect(container.querySelector('svg')?.getAttribute('color')).toBe(
      'var(--plasma-colors-primary)',
    );

    rerender(<IconSvgSprite iconUrl="/sprite.svg#a" color="currentColor" />);

    expect(container.querySelector('svg')?.getAttribute('color')).toBe(
      'currentColor',
    );
    expect(getRoot(container).hasAttribute('color')).toBe(false);
  });
});
