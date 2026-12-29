import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import {
  BLOCK_GRADIENT_VAR_BOTTOM,
  BLOCK_GRADIENT_VAR_LEFT,
  BLOCK_GRADIENT_VAR_RIGHT,
} from '@ui-kit/mixins/blockGradientScroll';
import {
  BLOCK_GRADIENT_SCROLL_HEIGHT,
  BLOCK_GRADIENT_SCROLL_HEIGHT_MOBILE,
  BLOCK_GRADIENT_SCROLL_TIMELINE,
  BlockGradientScrollColorMap,
} from '@ui-kit/mixins/blockGradientScroll/constants';
import React, { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { BlockGradientScroll } from './BlockGradientScroll';
import styles from './BlockGradientScroll.module.css';
import { cls } from './constans';

// В jsdom нет ResizeObserver, а компонент подписывается на него при монтировании
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const getRoot = (container: HTMLElement) =>
  container.querySelector<HTMLElement>(`.${cls.container}`);

/** Текст всех стилей, которые styled-components вставил в document */
const getInjectedCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map((style) => style.textContent)
    .join('\n');

/** Классы корня, кроме своих и модуля, — классы styled-components */
const getScClasses = (root: HTMLElement | null) =>
  Array.from(root?.classList ?? []).filter(
    (name) => name !== cls.container && name !== styles.root,
  );

// Импорт CSS-модуля в тестах подменён и стили в jsdom не попадают, поэтому
// значения сверяются с исходником модуля
const moduleCss = readFileSync(
  join(import.meta.dirname, 'BlockGradientScroll.module.css'),
  'utf8',
);

/** Убирает переносы и лишние пробелы, которые расставил prettier */
const normalize = (value: string) =>
  value.replace(/\s+/g, ' ').replace(/\(\s/g, '(').replace(/\s\)/g, ')');

describe('BlockGradientScroll', () => {
  it('ставит публичный класс, класс модуля и className потребителя', () => {
    const { container } = render(
      <BlockGradientScroll className="custom-box">Контент</BlockGradientScroll>,
    );

    const root = getRoot(container);
    expect(root?.classList.contains(styles.root)).toBe(true);
    expect(root?.classList.contains('custom-box')).toBe(true);
    expect(root?.textContent).toBe('Контент');
  });

  it('передаёт variant data-атрибутом, по умолчанию white', () => {
    const { container, rerender } = render(
      <BlockGradientScroll>Контент</BlockGradientScroll>,
    );
    expect(getRoot(container)?.dataset['variant']).toBe('white');

    rerender(<BlockGradientScroll variant="gray">Контент</BlockGradientScroll>);
    expect(getRoot(container)?.dataset['variant']).toBe('gray');
  });

  it('не передаёт служебные пропсы в DOM', () => {
    const { container } = render(
      <BlockGradientScroll variant="gray" $css={{ color: 'red' }} />,
    );

    const root = getRoot(container);
    expect(root?.hasAttribute('variant')).toBe(false);
    expect(root?.hasAttribute('$variant')).toBe(false);
    expect(root?.hasAttribute('$css')).toBe(false);
  });

  it('применяет $css к корню', () => {
    const { container } = render(
      <BlockGradientScroll $css={{ maxHeight: '200px', overflowY: 'auto' }} />,
    );

    const root = getRoot(container);
    expect(getScClasses(root).length).toBeGreaterThan(0);
    if (!root) throw new Error('Нет корня');
    expect(getComputedStyle(root).maxHeight).toBe('200px');
    expect(getComputedStyle(root).overflowY).toBe('auto');
  });

  it('как в sc-версии, сброс padding перекрывает padding из $css', () => {
    const { container } = render(
      <BlockGradientScroll $css="padding: 20px; max-height: 200px;" />,
    );

    const root = getRoot(container);
    if (!root) throw new Error('Нет корня');
    expect(getComputedStyle(root).maxHeight).toBe('200px');
    expect(getComputedStyle(root).paddingTop).toBe('0px');

    // $css и сброс — в одном правиле с одним классом, сброс идёт после $css
    const css = getInjectedCss();
    expect(
      getScClasses(root).some((name) =>
        new RegExp(
          `\\.${name}\\s*\\{[^}]*padding:\\s*20px;[^}]*padding:\\s*0;`,
        ).test(css),
      ),
    ).toBe(true);
  });

  it('padding из style попадает в переменные градиента', () => {
    const { container } = render(
      <BlockGradientScroll
        style={{ paddingLeft: 24, paddingRight: 16, paddingBottom: 8 }}
      />,
    );

    const root = getRoot(container);
    expect(root?.style.getPropertyValue(BLOCK_GRADIENT_VAR_LEFT)).toBe('24px');
    expect(root?.style.getPropertyValue(BLOCK_GRADIENT_VAR_RIGHT)).toBe('16px');
    expect(root?.style.getPropertyValue(BLOCK_GRADIENT_VAR_BOTTOM)).toBe('8px');
  });

  it('пробрасывает ref на корень', () => {
    const objectRef = createRef<HTMLDivElement>();
    const { container, unmount } = render(
      <BlockGradientScroll ref={objectRef} />,
    );
    expect(objectRef.current).toBe(getRoot(container));
    unmount();

    const callbackRef = vi.fn();
    const { container: second } = render(
      <BlockGradientScroll ref={callbackRef} />,
    );
    expect(callbackRef).toHaveBeenCalledWith(getRoot(second));
  });

  describe('модуль совпадает с константами миксина', () => {
    const css = normalize(moduleCss);

    it.each([
      ['light', 'white'],
      ['light', 'gray'],
      ['dark', 'white'],
      ['dark', 'gray'],
    ] as const)('градиент %s / %s', (theme, variant) => {
      expect(css).toContain(
        normalize(`background: ${BlockGradientScrollColorMap[theme][variant]}`),
      );
    });

    it('высоты, шкала прокрутки и переменные отступов', () => {
      expect(css).toContain(`height: ${BLOCK_GRADIENT_SCROLL_HEIGHT}px;`);
      expect(css).toContain(`margin-top: -${BLOCK_GRADIENT_SCROLL_HEIGHT}px;`);
      expect(css).toContain(
        `height: ${BLOCK_GRADIENT_SCROLL_HEIGHT_MOBILE}px;`,
      );
      expect(css).toContain(
        `scroll-timeline: ${BLOCK_GRADIENT_SCROLL_TIMELINE} block;`,
      );
      expect(css).toContain(
        `animation-timeline: ${BLOCK_GRADIENT_SCROLL_TIMELINE};`,
      );
      for (const name of [
        BLOCK_GRADIENT_VAR_LEFT,
        BLOCK_GRADIENT_VAR_RIGHT,
        BLOCK_GRADIENT_VAR_BOTTOM,
      ]) {
        expect(css).toContain(`var(${name}, 0px)`);
      }
    });
  });
});
