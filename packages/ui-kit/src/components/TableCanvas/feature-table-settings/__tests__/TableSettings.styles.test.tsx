import { cleanup, render, screen } from '@testing-library/react';
import { IconRefresh } from '@ui-kit/icons';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { FeatureItem } from '../../widgets/control-block/types';
import styles from '../TableSettings.module.css';
import { TableSettingsBlock } from '../TableSettingsBlock';
import {
  DEFAULT_TABS_INFO,
  TableSettingsWithTabs,
} from '../TableSettingsWithTabs';

vi.mock('../../contexts', () => ({
  useHeaderContext: () => ({ rowSize: 'medium' }),
}));

// Пункты списка рисуем сразу: проверяем галочку выбранного пункта без портала
vi.mock('../../components/TableDropdown', () => ({
  TableDropdown: ({
    children,
    items,
  }: {
    children: ReactNode;
    items: { value: string; label: string; contentLeft?: ReactNode }[];
  }) => (
    <div>
      {children}
      <ul>
        {items.map((item) => (
          <li key={item.value} data-option={item.value}>
            {item.contentLeft}
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  ),
}));

afterEach(cleanup);

const button = (value: string): FeatureItem => ({
  value,
  label: value,
  Icon: () => null,
  onClick: vi.fn(),
  details: {
    type: 'button',
    label: `Кнопка ${value}`,
    icon: <IconRefresh />,
    onClick: vi.fn(),
  },
});

const switchFeature: FeatureItem = {
  value: 'favorite',
  label: 'В избранном',
  Icon: () => null,
  onClick: vi.fn(),
  details: {
    type: 'switch',
    label: 'В избранном',
    checked: true,
    onChange: vi.fn(),
    className: 'consumer-switch',
    'data-testid': 'switch-row',
  },
};

const selectFeature: FeatureItem = {
  value: 'status',
  label: 'Статус',
  Icon: () => null,
  onClick: vi.fn(),
  details: {
    type: 'select',
    label: 'Статус отчёта',
    icon: <IconRefresh />,
    value: 'active',
    options: [
      { value: 'active', label: 'Активный' },
      { value: 'inactive', label: 'Неактивный' },
    ],
    onChange: vi.fn(),
    className: 'consumer-select',
    'data-testid': 'select-row',
  },
};

describe('TableSettingsBlock: стили', () => {
  it('сетка кнопок помечает нечётное число', () => {
    const { container, rerender } = render(
      <TableSettingsBlock features={[button('a'), button('b'), button('c')]} />,
    );
    const settings = container.firstElementChild;
    expect(settings?.classList.contains(styles.settings)).toBe(true);
    const grid = container.querySelector<HTMLElement>(`.${styles.buttonsGrid}`);
    expect(grid?.dataset['odd']).toBe('true');

    rerender(<TableSettingsBlock features={[button('a'), button('b')]} />);
    expect(
      container.querySelector<HTMLElement>(`.${styles.buttonsGrid}`)?.dataset[
        'odd'
      ],
    ).toBeUndefined();
  });

  it('строки свитча и селекта: класс модуля рядом с классом потребителя', () => {
    render(<TableSettingsBlock features={[switchFeature, selectFeature]} />);

    const switchRow = screen.getByTestId('switch-row');
    expect(switchRow.classList.contains(styles.switchRow)).toBe(true);
    expect(switchRow.classList.contains('consumer-switch')).toBe(true);

    const selectRow = screen.getByTestId('select-row');
    expect(selectRow.classList.contains(styles.selectRow)).toBe(true);
    expect(selectRow.classList.contains('consumer-select')).toBe(true);

    const dropdownContainer = selectRow.querySelector<HTMLElement>(
      `.${styles.dropdownContainer}`,
    );
    expect(dropdownContainer).not.toBeNull();
    expect(
      dropdownContainer?.getAttributeNames().filter((n) => n.includes('$')),
    ).toEqual([]);
    expect(
      selectRow
        .querySelector('button')
        ?.classList.contains(styles.dropdownTarget),
    ).toBe(true);
  });

  it('галочка видна только у выбранного пункта', () => {
    const { container } = render(
      <TableSettingsBlock features={[selectFeature]} />,
    );
    const check = (value: string) =>
      container.querySelector<HTMLElement>(
        `[data-option="${value}"] .${styles.optionCheck}`,
      );

    expect(check('active')?.dataset['selected']).toBe('true');
    expect(check('inactive')?.dataset['selected']).toBeUndefined();
  });
});

describe('TableSettingsWithTabs: стили', () => {
  beforeEach(() => {
    // jsdom не реализует прокрутку DOM и ResizeObserver, их вызывают
    // готовые Tabs
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
      configurable: true,
      value: vi.fn(),
    });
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
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollTo');
    vi.unstubAllGlobals();
  });

  it('контейнер вкладок и контент вкладки получают классы модуля', () => {
    const tabsInfo = {
      general: {
        ...DEFAULT_TABS_INFO.general,
        id: 'general',
        show: true,
        titleRightSlot: null,
      },
      filtering: {
        ...DEFAULT_TABS_INFO.filtering,
        id: 'filtering',
        show: false,
        titleRightSlot: null,
      },
      columns: {
        ...DEFAULT_TABS_INFO.columns,
        id: 'columns',
        show: true,
        titleRightSlot: null,
      },
    };
    const { container } = render(
      <TableSettingsWithTabs
        defaultTabsInfo={tabsInfo}
        generalSettings={[switchFeature]}
        columnsContent={<div>Столбцы</div>}
        activeSettingsTabId="general"
        setActiveSettingsTabId={vi.fn()}
      />,
    );

    expect(container.children[0]?.classList.contains(styles.tabs)).toBe(true);
    expect(container.children[1]?.classList.contains(styles.tabContent)).toBe(
      true,
    );
  });
});
