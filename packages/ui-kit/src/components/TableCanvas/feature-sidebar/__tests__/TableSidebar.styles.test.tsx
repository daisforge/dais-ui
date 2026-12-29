import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DURATION, TABLE_BORDER_RADIUS } from '../../styles/styles.constants';
import type { SidebarTab } from '../../widgets/control-block/types';
import {
  BOTTOM_SHEET_AVAILABLE_HEIGHT,
  MIN_CANVAS_HEIGHT_WITH_BOTTOM_SHEET,
  SIDEBAR_DURATION,
  SIDEBAR_TABS_WIDTH,
} from '../constants';
import { BottomSheet } from '../ui/BottomSheet';
import bottomSheetStyles from '../ui/BottomSheet.module.css';
import { TableSidebar } from '../ui/TableSidebar';
import styles from '../ui/TableSidebar.module.css';

vi.mock('../../components/TableTooltip', () => ({
  TableTooltip: ({ children }: PropsWithChildren) => children,
}));

const readCss = (file: string) =>
  readFileSync(join(import.meta.dirname, '../ui', file), 'utf8').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  );

const tabs: SidebarTab[] = [
  {
    id: 'reports',
    label: 'Отчёты',
    icon: <span>R</span>,
    content: <div>Отчёты</div>,
    domMetadata: {
      className: 'consumer-tab',
      dataAttributes: { 'data-testid': 'reports-tab' },
    },
  },
];

const originalScrollTo = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'scrollTo',
);

const element = (root: ParentNode, selector: string) => {
  const found = root.querySelector<HTMLElement>(selector);
  if (!found) throw new Error(`Нет элемента ${selector}`);
  return found;
};

describe('TableSidebar: стили', () => {
  beforeEach(() => {
    // jsdom не реализует прокрутку DOM, которую вызывают готовые Tabs
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
      configurable: true,
      value: vi.fn(),
    });
  });
  afterEach(() => {
    cleanup();
    if (originalScrollTo) {
      Object.defineProperty(
        HTMLElement.prototype,
        'scrollTo',
        originalScrollTo,
      );
    } else {
      Reflect.deleteProperty(HTMLElement.prototype, 'scrollTo');
    }
  });

  it('открытая панель: классы модуля, data-атрибуты и ширина в переменной', () => {
    const { container } = render(
      <TableSidebar
        side="left"
        sidebarState={{ isOpen: true, width: 350, toggle: vi.fn() }}
        preserveMinimumWidth
        $borderRightTopRadiusRounded
        sidebarTabs={tabs}
        activeTabId="reports"
      />,
    );
    const root = element(container, '[data-table-sidebar]');

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.dataset).toMatchObject({
      tableSidebar: 'left',
      open: 'true',
      preserveMinWidth: 'true',
      roundTop: 'true',
    });
    expect(root.dataset['roundBottom']).toBeUndefined();
    expect(root.style.getPropertyValue('--table-sidebar-content-width')).toBe(
      '350px',
    );

    const [togglePanel, content] = Array.from(root.children);
    expect(togglePanel?.classList.contains(styles.togglePanel)).toBe(true);
    expect(togglePanel?.getAttribute('data-side')).toBe('left');
    expect(togglePanel?.getAttribute('data-open')).toBe('true');
    expect(content?.classList.contains(styles.content)).toBe(true);
    expect(content?.getAttribute('data-open')).toBe('true');

    const layout = element(
      root,
      '.rdg-table-sidebar-layout__sidebar-content > div',
    );
    expect(layout.classList.contains(styles.layout)).toBe(true);
    expect(layout.children[0]?.classList.contains(styles.layoutHeader)).toBe(
      true,
    );
    expect(
      layout.children[0]?.children[0]?.classList.contains(styles.title),
    ).toBe(true);
    expect(layout.children[1]?.classList.contains(styles.layoutContent)).toBe(
      true,
    );

    const tab = element(root, '[data-testid="reports-tab"]');
    expect(tab.classList.contains(styles.tabItem)).toBe(true);
    expect(tab.classList.contains('consumer-tab')).toBe(true);
  });

  it('закрытая панель без data-open, служебные пропсы не попадают в DOM', () => {
    const { container } = render(
      <TableSidebar
        sidebarState={{ isOpen: false, width: '35%', toggle: vi.fn() }}
        $borderRightBottomRadiusRounded
        sidebarTabs={tabs}
        activeTabId={null}
      />,
    );
    const root = element(container, '[data-table-sidebar]');

    expect(root.dataset['tableSidebar']).toBe('right');
    expect(root.dataset['open']).toBeUndefined();
    expect(root.dataset['preserveMinWidth']).toBeUndefined();
    expect(root.dataset['roundBottom']).toBe('true');
    expect(root.style.getPropertyValue('--table-sidebar-content-width')).toBe(
      '35%',
    );
    for (const node of [root, ...Array.from(root.querySelectorAll('*'))]) {
      expect(
        node
          .getAttributeNames()
          .filter((name) => name.includes('$') || name === 'isopen'),
      ).toEqual([]);
      expect(node.getAttribute('data-open')).toBeNull();
    }
  });
});

describe('BottomSheet: стили', () => {
  afterEach(cleanup);

  it('варианты — data-атрибуты, высоты — переменные', () => {
    const { container } = render(
      <BottomSheet height="auto" maxHeight={200} roundLeft content="Журнал" />,
    );
    const sheet = element(container, '.rdg-table-bottom-sheet');

    expect(sheet.classList.contains(bottomSheetStyles.bottomSheet)).toBe(true);
    expect(sheet.dataset).toMatchObject({
      autoHeight: 'true',
      roundLeft: 'true',
    });
    expect(sheet.dataset['roundRight']).toBeUndefined();
    expect(sheet.style.getPropertyValue('--rdg-bottom-sheet-height')).toBe(
      'auto',
    );
    expect(sheet.style.getPropertyValue('--rdg-bottom-sheet-max-height')).toBe(
      `min(200px, ${BOTTOM_SHEET_AVAILABLE_HEIGHT})`,
    );
    expect(
      sheet.getAttributeNames().filter((name) => name.includes('$')),
    ).toEqual([]);
  });

  it('фиксированная высота без data-атрибутов вариантов', () => {
    const { container } = render(<BottomSheet height={120} content="Журнал" />);
    const sheet = element(container, '.rdg-table-bottom-sheet');

    expect(sheet.dataset['autoHeight']).toBeUndefined();
    expect(sheet.dataset['roundLeft']).toBeUndefined();
    expect(sheet.dataset['roundRight']).toBeUndefined();
    expect(BOTTOM_SHEET_AVAILABLE_HEIGHT).toBe(
      `max(0px, calc(100% - ${MIN_CANVAS_HEIGHT_WITH_BOTTOM_SHEET}px))`,
    );
  });
});

describe('CSS сайдбара и нижней панели совпадает с константами', () => {
  const sidebarCss = readCss('TableSidebar.module.css');
  const bottomSheetCss = readCss('BottomSheet.module.css');

  it('ширина полосы вкладок', () => {
    expect(sidebarCss).toContain(
      `--table-sidebar-toggle-panel-width: ${SIDEBAR_TABS_WIDTH}px;`,
    );
    expect(sidebarCss).toContain(
      `var(--table-sidebar-toggle-panel-width, ${SIDEBAR_TABS_WIDTH}px)`,
    );
  });

  it('длительность переходов', () => {
    const duration = `${SIDEBAR_DURATION}s`;
    expect(sidebarCss).toContain(`width ${duration} ease`);
    expect(sidebarCss).toContain(`min-width ${duration} ease;`);
    expect(sidebarCss).toContain(`transform ${duration} ease`);
    expect(sidebarCss).toContain(`padding-inline ${duration} ease`);
    expect(sidebarCss).toContain(`transition-delay: ${duration}`);
    expect(sidebarCss).toContain(`visibility 0s linear ${duration}`);
    expect(bottomSheetCss).toContain(`transition: height ${DURATION}s ease`);
  });

  it('скругление внешних углов', () => {
    const radius = `radius: ${TABLE_BORDER_RADIUS}px;`;
    expect(sidebarCss.split(radius)).toHaveLength(5);
    expect(bottomSheetCss.split(radius)).toHaveLength(3);
  });
});
