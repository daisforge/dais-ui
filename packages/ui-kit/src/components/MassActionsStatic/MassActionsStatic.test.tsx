import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { MassActionsStatic } from './MassActionsStatic';
import styles from './MassActionsStatic.module.css';

afterEach(cleanup);

const getRoot = (container: HTMLElement) => {
  const root = container.firstElementChild;
  if (!(root instanceof HTMLDivElement)) {
    throw new Error('Корень MassActionsStatic не отрисован');
  }
  return root;
};

describe('MassActionsStatic', () => {
  it('по умолчанию: absolute, виден, с переходом; дети внутри', () => {
    const { container } = render(
      <MassActionsStatic>
        <span>Действие</span>
      </MassActionsStatic>,
    );
    const root = getRoot(container);

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.dataset['position']).toBe('absolute');
    expect(root.hasAttribute('data-visible')).toBe(true);
    expect(root.hasAttribute('data-animate')).toBe(true);
    expect(root.textContent).toBe('Действие');
  });

  it('className и style потребителя сохраняются рядом с классом модуля', () => {
    const { container } = render(
      <MassActionsStatic className="custom" style={{ zIndex: 5 }}>
        x
      </MassActionsStatic>,
    );
    const root = getRoot(container);

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('custom')).toBe(true);
    expect(root.style.zIndex).toBe('5');
  });

  it('show=false и animate=false снимают data-visible и data-animate', () => {
    const { container } = render(
      <MassActionsStatic show={false} animate={false} position="static">
        x
      </MassActionsStatic>,
    );
    const root = getRoot(container);

    expect(root.hasAttribute('data-visible')).toBe(false);
    expect(root.hasAttribute('data-animate')).toBe(false);
    expect(root.dataset['position']).toBe('static');
  });

  it('show=true оставляет компонент видимым, position=relative — в data-position', () => {
    const { container } = render(
      <MassActionsStatic show position="relative">
        x
      </MassActionsStatic>,
    );
    const root = getRoot(container);

    expect(root.hasAttribute('data-visible')).toBe(true);
    expect(root.dataset['position']).toBe('relative');
  });

  it('служебные пропсы не попадают в DOM', () => {
    const { container } = render(
      <MassActionsStatic show position="static" animate>
        x
      </MassActionsStatic>,
    );
    const root = getRoot(container);

    for (const attr of ['show', 'position', 'animate']) {
      expect(root.hasAttribute(attr)).toBe(false);
    }
  });
});
