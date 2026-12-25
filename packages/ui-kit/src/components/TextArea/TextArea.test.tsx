import { cleanup, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TextArea } from './TextArea';
import styles from './TextArea.module.css';

// Атом подписывается на ResizeObserver, которого нет в jsdom
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();

      unobserve = vi.fn();

      disconnect = vi.fn();
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** Корень атома помечен data-root, внутри лежит textarea */
const getRoot = () => screen.getByRole('textbox').closest('[data-root]');

const noop = () => undefined;

describe('TextArea', () => {
  it('без contentRight и onClear не добавляет модификатор', () => {
    render(<TextArea value="текст" onChange={noop} />);

    expect(getRoot()?.classList.contains(styles.hasManyIcons)).toBe(false);
  });

  it('с одним contentRight не добавляет модификатор', () => {
    render(
      <TextArea value="текст" onChange={noop} contentRight={<span>i</span>} />,
    );

    expect(getRoot()?.classList.contains(styles.hasManyIcons)).toBe(false);
  });

  it('с contentRight и onClear добавляет модификатор на корень', () => {
    render(
      <TextArea
        value="текст"
        onChange={noop}
        onClear={noop}
        contentRight={<span>i</span>}
      />,
    );

    expect(getRoot()?.classList.contains(styles.hasManyIcons)).toBe(true);
    // Отступ модификатор задаёт textarea с классом атома
    expect(
      screen
        .getByRole('textbox')
        .classList.contains('textarea-has-right-content'),
    ).toBe(true);
  });

  it('не передаёт hasManyIcons в DOM', () => {
    render(
      <TextArea
        value="текст"
        onChange={noop}
        onClear={noop}
        contentRight={<span>i</span>}
      />,
    );

    expect(screen.getByRole('textbox').hasAttribute('hasManyIcons')).toBe(
      false,
    );
    expect(screen.getByRole('textbox').hasAttribute('hasmanyicons')).toBe(
      false,
    );
    expect(getRoot()?.hasAttribute('hasManyIcons')).toBe(false);
    expect(getRoot()?.hasAttribute('hasmanyicons')).toBe(false);
  });

  it('добавляет className потребителя к своим классам, а не заменяет их', () => {
    render(
      <TextArea
        value="текст"
        onChange={noop}
        onClear={noop}
        contentRight={<span>i</span>}
        className="custom-textarea"
      />,
    );

    const root = getRoot();
    expect(root?.classList.contains('custom-textarea')).toBe(true);
    expect(root?.classList.contains(styles.hasManyIcons)).toBe(true);
  });

  it('передаёт ref в textarea', () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<TextArea ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('textbox'));
  });
});
