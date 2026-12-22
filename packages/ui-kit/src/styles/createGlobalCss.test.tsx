import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { createGlobalCss } from './createGlobalCss';

const First = createGlobalCss('.first { color: red; }', 'First');
const Second = createGlobalCss('.second { color: blue; }', 'Second');
const Scoped = createGlobalCss<{ selector: string }>(
  ({ selector }) => (selector ? `${selector} { margin: 0; }` : ''),
  'Scoped',
);

const globalStyles = () =>
  Array.from(
    document.head.querySelectorAll('style[data-dais-ui-global]'),
    (element) => element.textContent,
  );

afterEach(cleanup);

describe('createGlobalCss', () => {
  it('вставляет CSS в head при монтировании и убирает при размонтировании', () => {
    const { unmount } = render(<First />);
    expect(globalStyles()).toEqual(['.first { color: red; }']);
    expect(
      document.head.querySelector('style[data-dais-ui-global="First"]'),
    ).not.toBeNull();

    unmount();
    expect(globalStyles()).toEqual([]);
  });

  it('место определения — по первому монтированию, как у styled-components', () => {
    const first = render(<First />);
    const second = render(<Second />);
    expect(globalStyles()).toEqual([
      '.first { color: red; }',
      '.second { color: blue; }',
    ]);

    // Повторно смонтированный First встаёт на прежнее место, перед Second
    first.unmount();
    render(<First />);
    expect(globalStyles()).toEqual([
      '.first { color: red; }',
      '.second { color: blue; }',
    ]);
    second.unmount();
  });

  it('новый CSS из пропсов заменяет прежний, пустой — не вставляется', () => {
    const { rerender } = render(<Scoped selector=".mf" />);
    expect(globalStyles()).toEqual(['.mf { margin: 0; }']);

    rerender(<Scoped selector=".other" />);
    expect(globalStyles()).toEqual(['.other { margin: 0; }']);

    rerender(<Scoped selector="" />);
    expect(globalStyles()).toEqual([]);
  });

  it('два экземпляра одного определения держат по своему элементу', () => {
    const one = render(<First />);
    render(<First />);
    expect(globalStyles()).toHaveLength(2);

    one.unmount();
    expect(globalStyles()).toEqual(['.first { color: red; }']);
  });
});
