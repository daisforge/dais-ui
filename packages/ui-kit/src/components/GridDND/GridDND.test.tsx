import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import * as uiTokens from '@ui-kit/tokens';
import React from 'react';
import styled from 'styled-components';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { analyticalWidgetClassNames } from '../AnalyticalWidget/AnalyticalWidget.constants';
import { GridDND } from './GridDND';
import { GridDNDClassNames as cls } from './GridDND.constants';
import styles from './GridDND.module.css';
import { gridItemPlaceholderMixin } from './GridDND.placeholderMixin';
import type { GridDNDProps } from './GridDND.types';

/*
 * В jsdom нет ResizeObserver, а GridDND рендерит сетку только после того, как
 * измерит ширину контейнера, — заглушка сразу сообщает ненулевую ширину
 */
class ResizeObserverStub {
  constructor(private readonly callback: ResizeObserverCallback) {}

  observe() {
    this.callback(
      [{ contentRect: { width: 1200 } } as ResizeObserverEntry],
      // Колбэк GridDND читает только entries, второй аргумент ему не нужен
      this as unknown as ResizeObserver,
    );
  }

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

const items: GridDNDProps['items'] = [
  { id: 'first', type: 's' },
  { id: 'second', type: 'm' },
];

const renderGrid = async (props: Partial<GridDNDProps> = {}) => {
  const { container } = render(
    <GridDND items={items} {...props}>
      {(item) => <span>{`Виджет ${item.id}`}</span>}
    </GridDND>,
  );
  await screen.findByText('Виджет first');
  return container;
};

const getItems = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>(`.${cls.gridItem}`));

describe('GridDND', () => {
  it('ставит корню класс модуля и сохраняет containerStyle', async () => {
    const container = await renderGrid({ containerStyle: { padding: 8 } });
    const root = container.firstElementChild;

    expect(root?.classList.contains(styles.container)).toBe(true);
    expect(root instanceof HTMLElement && root.style.padding).toBe('8px');
  });

  it('элементы сетки получают публичный класс, класс модуля и классы react-grid-layout', async () => {
    const gridItems = getItems(await renderGrid());

    expect(gridItems).toHaveLength(2);
    for (const item of gridItems) {
      expect(item.classList.contains(cls.gridItem)).toBe(true);
      expect(item.classList.contains(styles.item)).toBe(true);
      expect(item.classList.contains('react-grid-item')).toBe(true);
    }
  });

  it('передаёт перетаскиваемость data-атрибутом, служебный проп не попадает в DOM', async () => {
    const [item] = getItems(await renderGrid());

    expect(item?.dataset['draggable']).toBe('true');
    expect(item?.hasAttribute('$isdraggable')).toBe(false);
    expect(item?.hasAttribute('isdraggable')).toBe(false);
  });

  it('без isDraggable элемент не помечен перетаскиваемым', async () => {
    const [item] = getItems(await renderGrid({ isDraggable: false }));

    expect(item?.hasAttribute('data-draggable')).toBe(false);
  });

  it('с dragActivationDelay элемент не перетаскивается до долгого нажатия', async () => {
    const [item] = getItems(await renderGrid({ dragActivationDelay: 300 }));

    expect(item?.hasAttribute('data-draggable')).toBe(false);
  });

  it('обёртка контента по умолчанию — класс модуля и класс ручки перетаскивания', async () => {
    await renderGrid();
    const content = screen.getByText('Виджет first').parentElement;

    expect(content?.classList.contains(styles.content)).toBe(true);
    expect(content?.classList.contains(cls.dragHandle)).toBe(true);
  });
});

describe('GridDND.module.css', () => {
  // Импорт модуля в тестах подменён, поэтому исходник читается с диска
  const cssSource = readFileSync(
    join(import.meta.dirname, 'GridDND.module.css'),
    'utf8',
  ).replace(/\/\*[\s\S]*?\*\//g, '');

  const tokenValues: Readonly<Record<string, unknown>> = uiTokens;

  /** token(name) — так же, как подставляет плагин сборки */
  const expandTokens = (value: string) =>
    value.replace(/token\((\w+)\)/g, (_call, name: string) => {
      const tokenValue = tokenValues[name];
      if (typeof tokenValue !== 'string') {
        throw new Error(`Нет токена ${name}`);
      }
      return tokenValue;
    });

  /** Объявления блока: свойство → значение без пробелов */
  const parseDeclarations = (block: string) =>
    Object.fromEntries(
      block
        .split(';')
        .map((declaration) => declaration.trim())
        .filter(Boolean)
        .map((declaration) => {
          const colon = declaration.indexOf(':');
          return [
            declaration.slice(0, colon).trim(),
            declaration.slice(colon + 1).replace(/\s+/g, ''),
          ];
        }),
    );

  /** Объявления миксина в том виде, в каком их вставил styled-components */
  const readMixinDeclarations = () => {
    const Probe = styled.div`
      ${gridItemPlaceholderMixin}
    `;
    const { container } = render(<Probe />);
    const probe = container.firstElementChild;
    if (!probe) throw new Error('Проба миксина не отрисована');

    const injectedCss = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent)
      .join('\n');
    const block = Array.from(probe.classList)
      .map(
        (name) =>
          new RegExp(`\\.${name}\\s*\\{([^}]*)\\}`).exec(injectedCss)?.[1],
      )
      .find(Boolean);
    if (!block) throw new Error('Нет CSS пробы миксина');
    return parseDeclarations(block);
  };

  it('стили плейсхолдера совпадают с gridItemPlaceholderMixin', () => {
    const block =
      /:global\(\.react-grid-item\.react-grid-placeholder\)\s*\{([^}]*)\}/.exec(
        cssSource,
      )?.[1];
    if (!block) throw new Error('Нет правила плейсхолдера');

    const { opacity, ...placeholder } = parseDeclarations(expandTokens(block));

    expect(opacity).toBe('1');
    expect(placeholder).toEqual(readMixinDeclarations());
  });

  it('публичный класс плейсхолдера совпадает с gridItemPlaceholderMixin', () => {
    const block = new RegExp(
      `:global\\(\\.${cls.placeholder}\\)\\s*\\{([^}]*)\\}`,
    ).exec(cssSource)?.[1];
    if (!block) throw new Error('Нет публичного класса плейсхолдера');

    expect(parseDeclarations(expandTokens(block))).toEqual(
      readMixinDeclarations(),
    );
  });

  it('имя класса topSlot совпадает с analyticalWidgetClassNames', () => {
    expect(cssSource).toContain(
      `:global(.${analyticalWidgetClassNames.topSlot})`,
    );
  });
});
