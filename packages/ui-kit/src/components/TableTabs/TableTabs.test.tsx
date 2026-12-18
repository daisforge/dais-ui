import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  COLLAPSE_DECOR_DELAY,
  DURATION,
} from '@ui-kit/components/TableCanvasSharedConstants';
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { TableTabs } from './TableTabs';
import { tableTabsClassNames } from './TableTabs.classNames';
import {
  TABLE_BORDER_RADIUS,
  TABS_CONTAINER_PADDING,
  TABS_HEIGHT_XS,
} from './TableTabs.constants';
import styles from './TableTabs.module.css';

vi.stubGlobal(
  'ResizeObserver',
  class {
    observe = vi.fn();

    unobserve = vi.fn();

    disconnect = vi.fn();
  },
);

const TABS = [{ tabId: 'one', label: 'Первая' }];

const renderTabs = (props: Partial<Parameters<typeof TableTabs>[0]> = {}) => {
  const { container } = render(
    <TableTabs tabs={TABS} activeTabIdState={['one', vi.fn()]} {...props} />,
  );
  const root = container.querySelector<HTMLElement>(
    `.${tableTabsClassNames.tabsAndPanelsContainer}`,
  );
  if (!root) throw new Error('контейнер табов не отрисован');
  return root;
};

// Tabs из sdds-finai прокручивает список при монтировании, а в jsdom scrollTo нет
const originalScrollTo = HTMLElement.prototype.scrollTo;

describe('TableTabs: контейнер табов и панелей', () => {
  beforeAll(() => {
    HTMLElement.prototype.scrollTo = vi.fn();
  });
  afterAll(() => {
    HTMLElement.prototype.scrollTo = originalScrollTo;
  });
  afterEach(cleanup);

  it('принимает класс и стили на тот же элемент, что и tabsAndPanelsContainerCss', () => {
    const root = renderTabs({
      tabsAndPanelsContainerClassName: 'my-tabs',
      tabsAndPanelsContainerStyle: { marginTop: '12px' },
      tabsAndPanelsContainerCss: { cursor: 'wait' },
    });

    expect(root.classList).toContain('my-tabs');
    expect(root.style.marginTop).toBe('12px');
    expect(getComputedStyle(root).cursor).toBe('wait');
  });

  it('без новых пропсов не добавляет класс и инлайн-стили', () => {
    const root = renderTabs();

    expect(root.classList).not.toContain('undefined');
    expect(root.getAttribute('style')).toBeNull();
  });
});

const query = (root: ParentNode, selector: string) => {
  const element = root.querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`не найден ${selector}`);
  return element;
};

describe('TableTabs: стили на CSS Modules', () => {
  beforeAll(() => {
    HTMLElement.prototype.scrollTo = vi.fn();
  });
  afterAll(() => {
    HTMLElement.prototype.scrollTo = originalScrollTo;
  });
  afterEach(cleanup);

  it('ставит классы модуля рядом с публичными классами', () => {
    const root = renderTabs({
      children: (
        <TableTabs.TabPanel tabId="one" className="my-panel">
          Панель
        </TableTabs.TabPanel>
      ),
    });

    expect(root.classList).toContain(styles.tabsAndPanelsContainer);
    const tabsContainer = query(root, `.${tableTabsClassNames.tabsContainer}`);
    expect(tabsContainer.classList).toContain(styles.tabsContainer);
    const panel = query(root, `.${tableTabsClassNames.tabPanel}`);
    expect(panel.classList).toContain(styles.tabPanel);
    expect(panel.classList).toContain('my-panel');
  });

  it('без коллапсинга и размера не ставит data-атрибуты вариантов', () => {
    const root = renderTabs();
    const tabsContainer = query(root, `.${tableTabsClassNames.tabsContainer}`);

    expect(root.hasAttribute('data-collapsed')).toBe(false);
    expect(tabsContainer.hasAttribute('data-collapsing')).toBe(false);
    expect(tabsContainer.hasAttribute('data-size')).toBe(false);
    expect(root.querySelector(`.${styles.collapseBlock}`)).toBeNull();
  });

  it('передаёт коллапсинг и размер data-атрибутами', () => {
    const root = renderTabs({
      size: 'xs',
      collapsing: { enabled: true, defaultCollapsed: true },
    });
    const tabsContainer = query(root, `.${tableTabsClassNames.tabsContainer}`);
    const collapseBlock = query(root, `.${styles.collapseBlock}`);
    const content = query(root, `.${styles.collapsibleContent}`);

    expect(root.hasAttribute('data-collapsed')).toBe(true);
    expect(content.hasAttribute('data-collapsed')).toBe(true);
    expect(collapseBlock.hasAttribute('data-collapsed')).toBe(true);
    expect(collapseBlock.dataset['size']).toBe('xs');
    expect(tabsContainer.dataset['size']).toBe('xs');
    expect(tabsContainer.hasAttribute('data-collapsing')).toBe(true);

    fireEvent.click(screen.getByText('Развернуть'));

    expect(root.hasAttribute('data-collapsed')).toBe(false);
    expect(content.hasAttribute('data-collapsed')).toBe(false);
    expect(collapseBlock.hasAttribute('data-collapsed')).toBe(false);
    expect(tabsContainer.hasAttribute('data-collapsing')).toBe(true);
  });

  it('не пропускает служебные $-пропсы в DOM', () => {
    const root = renderTabs({
      size: 'xs',
      collapsing: { enabled: true, rightSlot: <span>слот</span> },
      rightSlot: <span>справа</span>,
      tabsAndPanelsContainerCss: { cursor: 'wait' },
      children: <TableTabs.TabPanel tabId="one">Панель</TableTabs.TabPanel>,
    });

    const attributes = [
      root,
      ...Array.from(root.querySelectorAll('*')),
    ].flatMap((el) => el.getAttributeNames());
    expect(attributes.filter((name) => name.startsWith('$'))).toEqual([]);
    expect(root.querySelectorAll(`.${styles.rightSlot}`)).toHaveLength(2);
  });

  it('tabsAndPanelsContainerCss по-прежнему достаёт до вложенных частей', () => {
    const root = renderTabs({
      tabsAndPanelsContainerCss: {
        '& .rdg__tabs-container': { cursor: 'help' },
      },
    });

    const tabsContainer = query(root, `.${tableTabsClassNames.tabsContainer}`);
    expect(getComputedStyle(tabsContainer).cursor).toBe('help');
  });

  it('скрытая панель с unmountOnClose=false остаётся в DOM с display: none', () => {
    const root = renderTabs({
      children: (
        <TableTabs.TabPanel tabId="two" unmountOnClose={false}>
          Скрытая
        </TableTabs.TabPanel>
      ),
    });

    const panel = query(root, `.${tableTabsClassNames.tabPanelHided}`);
    expect(panel.classList).toContain(styles.tabPanel);
    expect(panel.style.display).toBe('none');
  });
});

describe('TableTabs.module.css', () => {
  // В vitest CSS-модули не применяются, поэтому числа сверяются по исходнику
  const cssSource = readFileSync(
    join(import.meta.dirname, 'TableTabs.module.css'),
    'utf8',
  ).replace(/\/\*[\s\S]*?\*\//g, '');

  it('повторяет размеры из констант', () => {
    expect(cssSource).toContain(`height: ${TABS_HEIGHT_XS}px;`);
    expect(cssSource).toContain(`max-height: ${TABS_HEIGHT_XS}px;`);
    expect(cssSource).toContain(`padding-inline: ${TABS_CONTAINER_PADDING}px;`);
    expect(cssSource).toContain(
      `padding-inline: 10px ${TABS_CONTAINER_PADDING}px;`,
    );
    expect(cssSource).toContain(`border-radius: ${TABLE_BORDER_RADIUS}px;`);
    expect(cssSource).toContain(
      `border-radius: ${TABLE_BORDER_RADIUS}px ${TABLE_BORDER_RADIUS}px 0px 0px;`,
    );
    expect(cssSource).toContain(
      `border-radius: 0px 0px ${TABLE_BORDER_RADIUS}px ${TABLE_BORDER_RADIUS}px;`,
    );
  });

  it('повторяет тайминги из констант', () => {
    expect(cssSource).toContain(`height ${DURATION}s ease,`);
    expect(cssSource).toContain(`max-height ${DURATION}s ease;`);
    expect(cssSource).toContain(
      `border-radius 0s linear ${COLLAPSE_DECOR_DELAY}s,`,
    );
    expect(cssSource).toContain(
      `border-bottom-width 0s linear ${COLLAPSE_DECOR_DELAY}s;`,
    );
  });
});
