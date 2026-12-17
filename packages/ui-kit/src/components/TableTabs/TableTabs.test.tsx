import { cleanup, render } from '@testing-library/react';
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
