import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { SegmentProvider } from '@ui-kit/components/Segment';
import { DEFAULT_TABLE_TRANSITION } from '@ui-kit/constants/tableVisuals';
import React, { createRef, Suspense } from 'react';
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import circleStyles from './components/Circle.module.css';
import filtersButtonStyles from './components/FiltersButton.module.css';
import { RedDot } from './components/RedDot';
import tabsStyles from './components/Tabs.module.css';
import { FiltersActionsTooltip } from './components/Tooltip';
import tooltipStyles from './components/Tooltip.module.css';
import { FiltersActions } from './FiltersActions';
import styles from './FiltersActions.module.css';

// Заглушка ленивого ListOfFilters: тесту обёртки нужны только её пропсы
vi.mock('@ui-kit/components/ListOfFilters/ListOfFilters.lazy', () => ({
  default: ({ paddingTop }: { paddingTop?: number }) => (
    <div data-testid="list-of-filters" data-padding-top={paddingTop} />
  ),
}));

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// Выбранный TabItem прокручивает к себе Tabs, а scrollTo у элементов в jsdom нет
beforeAll(() => {
  Object.defineProperty(Element.prototype, 'scrollTo', {
    configurable: true,
    value: () => {},
  });
});

// Атомы sdds-finai читают matchMedia и ResizeObserver, которых нет в jsdom
beforeEach(() => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const getByCls = (container: HTMLElement, className: string) => {
  const element = container.querySelector<HTMLElement>(`.${className}`);
  if (!element) throw new Error(`Нет элемента .${className}`);
  return element;
};

// Импорт модуля в тестах подменён, поэтому исходник читается с диска
const readCss = (path: string) =>
  readFileSync(join(import.meta.dirname, path), 'utf8').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  );

describe('FiltersActions: каркас', () => {
  it('классы модуля стоят рядом с className из containerProps и mainBlockProps', () => {
    const { container } = render(
      <FiltersActions
        containerProps={{ className: 'custom-container' }}
        mainBlockProps={{ className: 'custom-main' }}
        mainBlock={<span>фильтры</span>}
        activeButtonsBlock={<button type="button">Создать</button>}
      />,
    );

    const root = getByCls(container, styles.container);
    expect(root.classList.contains('custom-container')).toBe(true);
    // Контейнер остаётся Box: его публичный класс не пропал
    expect(root.classList.contains('Box-root')).toBe(true);

    const card = root.firstElementChild;
    expect(card?.classList.contains(styles.card)).toBe(true);

    const mainBlock = getByCls(container, styles.mainBlock);
    expect(mainBlock.classList.contains('custom-main')).toBe(true);
    expect(card?.contains(mainBlock)).toBe(true);

    const buttonsBlock = getByCls(container, styles.buttonsBlock);
    expect(buttonsBlock.classList.contains(styles.card)).toBe(true);
    expect(mainBlock.contains(buttonsBlock)).toBe(true);
  });

  it('без activeButtonsBlock блок кнопок не рендерится', () => {
    const { container } = render(<FiltersActions mainBlock="фильтры" />);

    expect(container.querySelector(`.${styles.buttonsBlock}`)).toBeNull();
  });

  it('ref и $css из mainBlockProps работают, ширины детей из mainBlockElementsWidth применяются', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <FiltersActions
        mainBlockElementsWidth="200px 30%"
        mainBlockProps={{ ref, $css: { paddingLeft: '5px' } }}
        mainBlock={
          <>
            <div data-testid="first" />
            <div data-testid="second" />
          </>
        }
      />,
    );

    const mainBlock = getByCls(container, styles.mainBlock);
    expect(ref.current).toBe(mainBlock);
    expect(getComputedStyle(mainBlock).paddingLeft).toBe('5px');
    expect(mainBlock.hasAttribute('$css')).toBe(false);
    expect(getComputedStyle(screen.getByTestId('first')).width).toBe('200px');
    expect(getComputedStyle(screen.getByTestId('second')).width).toBe('30%');
  });

  it('$css из containerProps применяется к контейнеру', () => {
    const { container } = render(
      <FiltersActions containerProps={{ $css: { paddingTop: '7px' } }} />,
    );

    expect(
      getComputedStyle(getByCls(container, styles.container)).paddingTop,
    ).toBe('7px');
  });
});

describe('FiltersActions: публичные styled-части', () => {
  it('FiltersButton: класс модуля рядом с className, точка-индикатор по redSquare', () => {
    const { rerender } = render(
      <FiltersActions.FiltersButton className="custom-button" />,
    );

    const button = screen.getByRole('button', { name: 'Ещё фильтры' });
    expect(button.classList.contains(filtersButtonStyles.root)).toBe(true);
    expect(button.classList.contains('custom-button')).toBe(true);

    const getDot = () => getByCls(button, circleStyles.circle);
    expect(getDot().hasAttribute('data-visible')).toBe(false);

    rerender(<FiltersActions.FiltersButton redSquare />);
    expect(getDot().hasAttribute('data-visible')).toBe(true);
  });

  it('Tabs: класс модуля рядом с className, $css применяется', () => {
    const { container } = render(
      <FiltersActions.Tabs className="custom-tabs" $css={{ marginTop: '3px' }}>
        <FiltersActions.TabItem selected>Таб</FiltersActions.TabItem>
      </FiltersActions.Tabs>,
    );

    const tabs = getByCls(container, tabsStyles.tabs);
    expect(tabs.classList.contains('custom-tabs')).toBe(true);
    expect(getComputedStyle(tabs).marginTop).toBe('3px');
    expect(tabs.hasAttribute('$css')).toBe(false);
  });

  it('$css у TabItem, SegmentItem и ResetAllFiltersButton применяется', () => {
    render(
      <SegmentProvider>
        <FiltersActions.TabItem $css={{ paddingTop: '11px' }}>
          Таб
        </FiltersActions.TabItem>
        <FiltersActions.SegmentItem
          value="segment"
          label="Сегмент"
          $css={{ paddingTop: '12px' }}
        />
        <FiltersActions.ResetAllFiltersButton
          isVisible
          $css={{ paddingTop: '13px' }}
        />
      </SegmentProvider>,
    );

    expect(
      getComputedStyle(screen.getByRole('tab', { name: 'Таб' })).paddingTop,
    ).toBe('11px');
    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Сегмент' }))
        .paddingTop,
    ).toBe('12px');
    // LinkButton без href — <a> без роли ссылки
    const resetButton = screen.getByText('Сбросить фильтры').closest('a');
    if (!resetButton) throw new Error('Нет кнопки сброса');
    expect(getComputedStyle(resetButton).paddingTop).toBe('13px');
  });

  it('ListOfFilters: paddingTop всегда 8, как в sc-версии с .attrs', async () => {
    render(
      <Suspense fallback={null}>
        <FiltersActions.ListOfFilters
          opened
          items={[]}
          clearAll={() => {}}
          paddingTop={20}
        />
      </Suspense>,
    );

    const list = await screen.findByTestId('list-of-filters');
    expect(list.dataset['paddingTop']).toBe('8');
  });
});

describe('RedDot и точка кнопки фильтров', () => {
  it('visible — data-атрибут, offset — CSS-переменная в пикселях для числа', () => {
    const { container, rerender } = render(<RedDot />);

    const dot = getByCls(container, circleStyles.circle);
    expect(dot.hasAttribute('data-visible')).toBe(false);
    expect(dot.getAttribute('style')).toBeNull();

    rerender(<RedDot visible offset={4} />);
    expect(dot.hasAttribute('data-visible')).toBe(true);
    expect(dot.style.getPropertyValue('--filters-actions-circle-offset')).toBe(
      '4px',
    );

    rerender(<RedDot visible offset="10%" />);
    expect(dot.style.getPropertyValue('--filters-actions-circle-offset')).toBe(
      '10%',
    );
  });

  it('transition в CSS совпадает с DEFAULT_TABLE_TRANSITION', () => {
    expect(readCss('components/Circle.module.css')).toContain(
      `transition: ${DEFAULT_TABLE_TRANSITION};`,
    );
  });
});

describe('FiltersActionsTooltip', () => {
  it('содержимое тултипа получает класс модуля', () => {
    render(
      <FiltersActionsTooltip opened groupLabel="Город" items={['Москва']}>
        <span>+1</span>
      </FiltersActionsTooltip>,
    );

    const content = screen.getByText('Город').parentElement;
    expect(content?.classList.contains(tooltipStyles.content)).toBe(true);
  });
});
