import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ApprovalCenter } from './ApprovalCenter';
import {
  ApprovalCenterCustomTab,
  ApprovalCenterProps,
  HistoryItem,
  LifeCycleItem,
} from './ApprovalCenter.types';

const originalScrollTo = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'scrollTo',
);

// jsdom не реализует прокрутку и ResizeObserver, которые используют Tabs и Steps
beforeEach(() => {
  Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
    configurable: true,
    value: vi.fn(),
  });
  vi.stubGlobal(
    'ResizeObserver',
    vi.fn(() => ({
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: vi.fn(),
    })),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  if (originalScrollTo) {
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', originalScrollTo);
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollTo');
  }
});

const draftStep: LifeCycleItem = {
  status: 'WAIT',
  title: 'Черновик',
  actionTitle: 'В ожидании',
};

const lifeCycle: LifeCycleItem[] = [draftStep];

const approvedItem: HistoryItem = {
  status: 'SUCCESSFUL',
  actionTitle: 'Иван Петров согласовал заявку',
  actionDate: '2026-06-30T09:12:00.000Z',
};

const history: HistoryItem[] = [approvedItem];

const documentsTab: ApprovalCenterCustomTab = {
  key: 'documents',
  title: 'Документы',
  content: 'Список документов',
};

const renderApprovalCenter = (props: Partial<ApprovalCenterProps> = {}) =>
  render(
    <ApprovalCenter
      tabs={{ active: 'LIFE_CYCLE', available: ['LIFE_CYCLE', 'HISTORY'] }}
      lifeCycle={lifeCycle}
      history={history}
      {...props}
    />,
  );

const getTabNames = () =>
  screen.getAllByRole('tab').map((tab) => tab.textContent);

describe('ApprovalCenter', () => {
  describe('вкладки', () => {
    it('без titles и customTabs показывает встроенные вкладки с прежними названиями', () => {
      renderApprovalCenter();

      expect(getTabNames()).toEqual(['Жизненный цикл', 'История изменений']);
      expect(screen.getByText('Черновик')).toBeDefined();
      expect(screen.queryByText('Иван Петров согласовал заявку')).toBeNull();
    });

    it('переключает вкладку по клику', () => {
      renderApprovalCenter();

      fireEvent.click(screen.getByRole('tab', { name: 'История изменений' }));

      expect(screen.getByText('Иван Петров согласовал заявку')).toBeDefined();
      expect(screen.queryByText('Черновик')).toBeNull();
    });

    it('переименовывает встроенные вкладки через tabs.titles', () => {
      renderApprovalCenter({
        tabs: {
          active: 'LIFE_CYCLE',
          available: ['LIFE_CYCLE', 'HISTORY'],
          titles: {
            LIFE_CYCLE: 'Маршрут согласования',
            HISTORY: 'История согласования',
          },
        },
      });

      expect(getTabNames()).toEqual([
        'Маршрут согласования',
        'История согласования',
      ]);
    });

    it('оставляет название по умолчанию у вкладки, не указанной в tabs.titles', () => {
      renderApprovalCenter({
        tabs: {
          active: 'LIFE_CYCLE',
          available: ['LIFE_CYCLE', 'HISTORY'],
          titles: { HISTORY: 'История согласования' },
        },
      });

      expect(getTabNames()).toEqual(['Жизненный цикл', 'История согласования']);
    });

    it('показывает собственную вкладку в порядке из available и её содержимое', () => {
      renderApprovalCenter({
        tabs: {
          active: 'LIFE_CYCLE',
          available: ['HISTORY', 'documents', 'LIFE_CYCLE'],
        },
        customTabs: [documentsTab],
      });

      expect(getTabNames()).toEqual([
        'История изменений',
        'Документы',
        'Жизненный цикл',
      ]);

      fireEvent.click(screen.getByRole('tab', { name: 'Документы' }));

      expect(screen.getByText('Список документов')).toBeDefined();
      expect(screen.queryByText('Черновик')).toBeNull();
    });

    it('скрывает встроенную вкладку, которой нет в available', () => {
      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE', 'documents'] },
        customTabs: [documentsTab],
      });

      expect(getTabNames()).toEqual(['Жизненный цикл', 'Документы']);
    });

    it('открывает собственную вкладку, указанную в active', () => {
      renderApprovalCenter({
        tabs: { active: 'documents', available: ['LIFE_CYCLE', 'documents'] },
        customTabs: [documentsTab],
      });

      expect(screen.getByText('Список документов')).toBeDefined();
    });

    it('открывает первую доступную вкладку, если active нет в available', () => {
      renderApprovalCenter({
        tabs: { active: 'HISTORY', available: ['documents', 'LIFE_CYCLE'] },
        customTabs: [documentsTab],
      });

      expect(screen.getByText('Список документов')).toBeDefined();
    });

    it('не показывает вкладку, ключа которой нет в customTabs', () => {
      renderApprovalCenter({
        tabs: {
          active: 'LIFE_CYCLE',
          available: ['LIFE_CYCLE', 'HISTORY', 'unknown'],
        },
        customTabs: [documentsTab],
      });

      expect(getTabNames()).toEqual(['Жизненный цикл', 'История изменений']);
    });

    it('с одной доступной вкладкой не показывает шапку и рендерит содержимое этой вкладки', () => {
      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['documents'] },
        customTabs: [documentsTab],
      });

      expect(screen.queryAllByRole('tab')).toHaveLength(0);
      expect(screen.getByText('Список документов')).toBeDefined();
    });

    it('применяет className и $css, когда шапка вкладок не показывается', () => {
      const { container } = renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE'] },
        className: 'custom-approval-center',
        $css: 'outline: 3px solid red;',
      });

      const root = container.firstElementChild as HTMLElement;

      expect(root.classList.contains('custom-approval-center')).toBe(true);
      expect(getComputedStyle(root).outline).toBe('3px solid red');
    });
  });

  describe('история', () => {
    const renderHistory = (items: HistoryItem[]) =>
      renderApprovalCenter({
        tabs: { active: 'HISTORY', available: ['HISTORY'] },
        history: items,
      });

    it('пункт без content рендерится без аккордеона', () => {
      renderHistory(history);

      expect(screen.getByText('Иван Петров согласовал заявку')).toBeDefined();
      expect(screen.queryAllByRole('tab')).toHaveLength(0);
    });

    it('пункт с content становится аккордеоном, свёрнутым по умолчанию, и раскрывается по клику', () => {
      renderHistory([{ ...approvedItem, content: 'Название услуги изменено' }]);

      const header = screen.getByRole('tab', {
        name: /Иван Петров согласовал заявку/,
      });

      expect(header.getAttribute('aria-expanded')).toBe('false');

      fireEvent.click(header);

      expect(header.getAttribute('aria-expanded')).toBe('true');
      expect(screen.getByText('Название услуги изменено')).toBeDefined();
    });

    it('пункт с open раскрыт при первом рендере', () => {
      renderHistory([
        { ...approvedItem, content: 'Название услуги изменено', open: true },
      ]);

      const header = screen.getByRole('tab', {
        name: /Иван Петров согласовал заявку/,
      });

      expect(header.getAttribute('aria-expanded')).toBe('true');
    });
  });

  describe('жизненный цикл', () => {
    it('вызывает onClick кнопки шага', () => {
      const onClick = vi.fn();

      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE'] },
        lifeCycle: [
          {
            ...draftStep,
            buttons: [{ text: 'Добавить', contentLeft: null, onClick }],
          },
        ],
      });

      fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
