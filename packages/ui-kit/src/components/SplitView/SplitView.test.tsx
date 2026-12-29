import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import { PAGE_ALERT_HEIGHT_VAR } from '@ui-kit/constants/pageAlert';
import React, { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SplitView } from './SplitView';
import {
  splitViewClassNames as cls,
  splitViewConstants as c,
} from './SplitView.constants';
import styles from './SplitView.module.css';
import type { SplitViewProps } from './SplitView.type';
import { SPLIT_VIEW_HEADER_HEIGHT_VAR } from './utils';

// В jsdom нет ResizeObserver, а SplitView подписывается на него при монтировании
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

const renderSplitView = (props: Partial<SplitViewProps> = {}) => {
  const { container } = render(
    <SplitView
      mainContent="Основной контент"
      sidebar={{ content: 'Sidebar', isOpened: true }}
      {...props}
    />,
  );
  const root = container.querySelector<HTMLElement>(`.${cls.container}`);
  if (!root) throw new Error('Нет корня SplitView');
  return root;
};

// Импорт CSS-модуля в тестах подменён и стили в jsdom не попадают, поэтому
// значения сверяются с исходником модуля
const moduleCss = readFileSync(
  join(import.meta.dirname, 'SplitView.module.css'),
  'utf8',
);

describe('SplitView', () => {
  it('ставит публичный класс, класс модуля и className потребителя', () => {
    const root = renderSplitView({ className: 'custom-split' });

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('custom-split')).toBe(true);
    expect(root.querySelector(`.${cls.mainBlock}`)?.textContent).toBe(
      'Основной контент',
    );
    expect(root.querySelector(`.${cls.separatorButton}`)).not.toBeNull();
    expect(root.querySelector(`.${cls.sidebarBlock}`)?.textContent).toBe(
      'Sidebar',
    );
  });

  it('задаёт ширины колонок CSS-переменными и сохраняет style потребителя', () => {
    const root = renderSplitView({
      sidebar: { content: 'Sidebar', isOpened: true, defaultWidthPercent: 40 },
      style: { color: 'red' },
    });

    expect(root.style.getPropertyValue(c.mainWidthVar)).toBe('60fr');
    expect(root.style.getPropertyValue(c.sidebarWidthVar)).toBe(
      `minmax(${c.sidebarWidths.minWidthPx}px, 40fr)`,
    );
    expect(root.style.getPropertyValue(c.separatorWidthVar)).toBe(
      `${c.separatorDefaultWidth}px`,
    );
    expect(root.style.color).toBe('red');
  });

  it('с закрытым sidebar отдаёт ширину main и отступ слева', () => {
    const root = renderSplitView({
      sidebar: { content: 'Sidebar', isOpened: false, paddingLeftOnClosed: 16 },
    });

    expect(root.style.getPropertyValue(c.mainWidthVar)).toBe('100fr');
    expect(root.style.getPropertyValue(c.sidebarWidthVar)).toBe(
      'minmax(0px, 0fr)',
    );
    expect(root.style.getPropertyValue(c.separatorWidthVar)).toBe('16px');
    expect(root.dataset['sidebarClosed']).toBe('true');
  });

  it('передаёт headerHeight CSS-переменной, без пропа её нет', () => {
    const withHeader = renderSplitView({ headerHeight: 56 });
    expect(
      withHeader.style.getPropertyValue(SPLIT_VIEW_HEADER_HEIGHT_VAR),
    ).toBe('56px');
    cleanup();

    const withoutHeader = renderSplitView();
    expect(
      withoutHeader.style.getPropertyValue(SPLIT_VIEW_HEADER_HEIGHT_VAR),
    ).toBe('');
  });

  it('отмечает insidePageLayout и закрытый sidebar data-атрибутами', () => {
    const root = renderSplitView();
    expect(root.hasAttribute('data-inside-page-layout')).toBe(false);
    expect(root.hasAttribute('data-sidebar-closed')).toBe(false);
    cleanup();

    const inside = renderSplitView({ insidePageLayout: true });
    expect(inside.dataset['insidePageLayout']).toBe('true');
  });

  it('не передаёт служебные пропсы в DOM', () => {
    const root = renderSplitView({
      $css: { color: 'red' },
      headerHeight: 56,
      insidePageLayout: true,
    });

    for (const name of [
      '$css',
      '$headerheight',
      '$insidepagelayout',
      '$sidebarisclosed',
      'headerheight',
      'insidepagelayout',
    ]) {
      expect(root.hasAttribute(name)).toBe(false);
    }
  });

  it('применяет $css к корню', () => {
    const root = renderSplitView({
      $css: { marginRight: '10px', minHeight: '300px' },
    });

    expect(getComputedStyle(root).marginRight).toBe('10px');
    expect(getComputedStyle(root).minHeight).toBe('300px');
  });

  it('пробрасывает refContainer на корень', () => {
    const ref = createRef<HTMLDivElement>();
    const root = renderSplitView({ refContainer: ref });
    expect(ref.current).toBe(root);
  });

  it('модуль читает переменные и классы, которые задаёт компонент', () => {
    for (const name of [
      c.mainWidthVar,
      c.separatorWidthVar,
      c.sidebarWidthVar,
      c.sidebarWidthInPxVar,
      SPLIT_VIEW_HEADER_HEIGHT_VAR,
    ]) {
      expect(moduleCss).toContain(`var(${name}`);
    }
    expect(moduleCss).toContain(`var(${PAGE_ALERT_HEIGHT_VAR}, 0px)`);
    expect(moduleCss).toContain(
      `margin-left: ${c.gapBetweenBlocksDefaultWidth}px;`,
    );
    expect(moduleCss).toContain(`width: ${c.separatorButtonDefaultWidth}px;`);

    for (const name of [
      cls.mainBlock,
      cls.separator,
      cls.separatorButton,
      cls.sidebarBlock,
      cls.sidebarBlockIsResizing,
      cls.sidebarIsClosingOrClosedOrOpening,
    ]) {
      expect(moduleCss).toContain(`:global(.${name})`);
    }
  });
});
