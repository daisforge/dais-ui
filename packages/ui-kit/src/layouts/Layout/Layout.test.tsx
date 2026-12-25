import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { breakP } from '@ui-kit/constants/breakPoints';
import { spacing8x, spacing12x, spacing16x } from '@ui-kit/tokens';
import { media } from '@ui-kit/utils/breakpoint';
import React, { type CSSProperties } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Layout } from './Layout';
import { cls } from './Layout.classNames';
import { LAYOUT_SPACING, LAYOUT_VARIANTS } from './Layout.constants';
import styles from './Layout.module.css';
import { LayoutProps } from './Layout.types';

afterEach(cleanup);

const renderLayout = (props: Partial<LayoutProps> = {}) => {
  render(
    <Layout
      headerSlot={<span>Шапка</span>}
      mainSlot={[<span key="a">Первая</span>, <span key="b">Вторая</span>]}
      {...props}
    />,
  );
  const header = screen.getByText('Шапка').parentElement;
  const first = screen.getByText('Первая').parentElement;
  const second = screen.getByText('Вторая').parentElement;
  const container = first?.parentElement;
  const root = header?.parentElement;
  if (!header || !first || !second || !container || !root) {
    throw new Error('Неожиданная структура Layout');
  }
  return { root, header, container, first, second };
};

// Импорт CSS-модуля в тестах подменён, поэтому исходник читается с диска
const cssSource = readFileSync(
  join(import.meta.dirname, 'Layout.module.css'),
  'utf8',
);

describe('Layout', () => {
  it('ставит классы модуля рядом с публичными', () => {
    const { root, header, container, first, second } = renderLayout();

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains(cls.root)).toBe(true);
    expect(header.classList.contains(styles.header)).toBe(true);
    expect(header.classList.contains(cls.header)).toBe(true);
    expect(container.classList.contains(styles.container)).toBe(true);
    expect(container.classList.contains(cls.main)).toBe(true);
    for (const item of [first, second]) {
      expect(item.classList.contains(styles.item)).toBe(true);
      expect(item.classList.contains(cls.item)).toBe(true);
      expect(item.classList.contains(cls.centeredItem)).toBe(false);
    }
  });

  it('по умолчанию не задаёт инлайн-стилей и флагов отступов', () => {
    const { root, container } = renderLayout();

    expect(root.getAttribute('style')).toBeNull();
    for (const name of [
      'customVertical',
      'marginLeft',
      'marginRight',
      'paddingTop',
      'paddingBottom',
      'paddingLeft',
      'paddingRight',
    ]) {
      expect(root.dataset[name]).toBeUndefined();
    }
    expect(container.dataset['variant']).toBe('V1_1');
  });

  it('не передаёт служебные пропсы в DOM', () => {
    const { root, container } = renderLayout({
      variant: 'V2_1',
      marginTop: '1px',
      customSpacing: { gutter: '2px' },
    });

    for (const element of [root, container]) {
      const names = element.getAttributeNames();
      expect(names.some((name) => name.startsWith('$'))).toBe(false);
      expect(names).not.toContain('variant');
      expect(names).not.toContain('customspacing');
      expect(names).not.toContain('margintop');
    }
  });

  it('остаётся Box: базовые стили Box применяются', () => {
    const { root, header, container, first } = renderLayout();

    for (const element of [root, header, container, first]) {
      expect(getComputedStyle(element).boxSizing).toBe('border-box');
    }
  });

  it('передаёт прямые пропсы в CSS-переменные и флаги', () => {
    const { root } = renderLayout({
      marginTop: '1px',
      marginBottom: '2px',
      marginLeft: '3px',
      marginRight: '4px',
      paddingTop: '5px',
      paddingBottom: '6px',
      paddingLeft: '7px',
      paddingRight: '8px',
    });

    const expected = {
      '--layout-margin-top': '1px',
      '--layout-margin-bottom': '2px',
      '--layout-margin-left': '3px',
      '--layout-margin-right': '4px',
      '--layout-padding-top': '5px',
      '--layout-padding-bottom': '6px',
      '--layout-padding-left': '7px',
      '--layout-padding-right': '8px',
    };
    for (const [name, value] of Object.entries(expected)) {
      expect(root.style.getPropertyValue(name)).toBe(value);
    }
    for (const name of [
      'marginLeft',
      'marginRight',
      'paddingTop',
      'paddingBottom',
      'paddingLeft',
      'paddingRight',
    ]) {
      expect(root.dataset[name]).toBe('');
    }
    // Вертикальный адаптив для прямых пропсов снимает инлайн-переменная
    expect(root.dataset['customVertical']).toBeUndefined();
  });

  it('передаёт customSpacing в CSS-переменные', () => {
    const { root } = renderLayout({
      customSpacing: {
        horizontal: '10px',
        vertical: '20px',
        gutter: '30px',
        headerHeight: '40px',
      },
    });

    expect(root.style.getPropertyValue('--layout-margin-horizontal')).toBe(
      '10px',
    );
    expect(root.style.getPropertyValue('--layout-margin-top')).toBe('20px');
    expect(root.style.getPropertyValue('--layout-margin-bottom')).toBe('20px');
    expect(root.style.getPropertyValue('--layout-gutter')).toBe('30px');
    expect(root.style.getPropertyValue('--layout-header-height')).toBe('40px');
    expect(root.dataset['customVertical']).toBe('');
  });

  it('customSpacing.vertical объектом отключает адаптив обоих отступов', () => {
    const { root } = renderLayout({
      customSpacing: { vertical: { top: '11px' } },
    });

    expect(root.style.getPropertyValue('--layout-margin-top')).toBe('11px');
    expect(root.style.getPropertyValue('--layout-margin-bottom')).toBe('');
    expect(root.dataset['customVertical']).toBe('');
  });

  it('прямые пропсы приоритетнее customSpacing', () => {
    const { root } = renderLayout({
      customSpacing: { vertical: { top: '11px', bottom: '12px' } },
      marginTop: '1px',
    });

    expect(root.style.getPropertyValue('--layout-margin-top')).toBe('1px');
    expect(root.style.getPropertyValue('--layout-margin-bottom')).toBe('12px');
  });

  it('style потребителя сохраняется и перекрывает переменные Layout', () => {
    const style: CSSProperties & Record<`--${string}`, string> = {
      color: 'red',
      '--layout-margin-top': '9px',
    };
    const { root } = renderLayout({ marginTop: '1px', style });

    expect(root.style.color).toBe('red');
    expect(root.style.getPropertyValue('--layout-margin-top')).toBe('9px');
  });

  it('classes строкой попадает только на корень', () => {
    const { root, header, container } = renderLayout({ classes: 'custom' });

    expect(root.classList.contains('custom')).toBe(true);
    expect(header.classList.contains('custom')).toBe(false);
    expect(container.classList.contains('custom')).toBe(false);
  });

  it('classes объектом попадает на свои части', () => {
    const { root, header, container, first } = renderLayout({
      classes: { root: 'r', header: 'h', main: 'm', item: 'i' },
    });

    expect(root.classList.contains('r')).toBe(true);
    expect(header.classList.contains('h')).toBe(true);
    expect(container.classList.contains('m')).toBe(true);
    expect(first.classList.contains('i')).toBe(true);
  });

  it('в V5_1 вторая ячейка получает класс centeredItem', () => {
    const { container, first, second } = renderLayout({ variant: 'V5_1' });

    expect(container.dataset['variant']).toBe('V5_1');
    expect(first.classList.contains(cls.centeredItem)).toBe(false);
    expect(second.classList.contains(cls.centeredItem)).toBe(true);
    expect(second.classList.contains(styles.item)).toBe(true);
  });

  describe('CSS-модуль совпадает с константами', () => {
    const tokenNames: Record<string, string> = {
      spacing8x,
      spacing12x,
      spacing16x,
    };
    const tokenOf = (value: string) => {
      const name = Object.keys(tokenNames).find(
        (key) => tokenNames[key] === value,
      );
      return name ? `token(${name})` : value;
    };

    it('значения по умолчанию — LAYOUT_SPACING.XL', () => {
      const { XL } = LAYOUT_SPACING;
      const expected = {
        '--layout-margin-horizontal': XL.horizontal,
        '--layout-margin-top': tokenOf(XL.vertical.top),
        '--layout-margin-bottom': tokenOf(XL.vertical.bottom),
        '--layout-gutter': tokenOf(XL.gutter),
        '--layout-header-height': XL.headerHeight,
      };
      for (const [name, value] of Object.entries(expected)) {
        expect(cssSource).toContain(`${name}: ${value};`);
      }
    });

    it('у каждого варианта, кроме V1_1, есть правило', () => {
      const variants = Object.values(LAYOUT_VARIANTS);
      for (const variant of variants) {
        if (variant === 'V1_1') continue;
        expect(cssSource).toContain(`[data-variant='${variant}']`);
      }
      const inCss = [...cssSource.matchAll(/data-variant='(\w+)'/g)].map(
        ([, name]) => name,
      );
      for (const name of inCss) {
        expect(variants).toContain(name);
      }
    });

    it('медиазапросы совпадают с media.down/only из sc-версии', () => {
      // Подстановка breakP() — как в postcss-ui-kit-tokens
      const resolve = (query: string) =>
        query
          .replace(
            /calc\(breakP\((\w+)\) \+ 1px\)/g,
            (_, key: keyof typeof breakP) => `${breakP[key] + 1}px`,
          )
          .replace(
            /breakP\((\w+)\)/g,
            (_, key: keyof typeof breakP) => `${breakP[key]}px`,
          );
      const queries = new Set(
        [...cssSource.matchAll(/@media ([^{]+?)\s*\{/g)].map(([, query]) =>
          resolve(query ?? ''),
        ),
      );
      const fromMedia = (css: string) => /@media ([^{]+?)\s*\{/.exec(css)?.[1];

      expect(queries).toEqual(
        new Set([
          fromMedia(media.down('xl')('')),
          fromMedia(media.only('xl')('')),
        ]),
      );
    });
  });
});
