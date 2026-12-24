import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  expectTypeOf,
  it,
  vi,
} from 'vitest';

import { ApprovalCenter } from './ApprovalCenter';
import {
  ApprovalCenterCustomTab,
  ApprovalCenterProps,
  ApprovalCenterTabs,
  HistoryItem,
  LifeCycleItem,
  TabVariant,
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
    // Vitest 4+ вызывает реализацию мока через new, поэтому нужен класс, а не стрелочная функция
    vi.fn(
      class {
        observe = vi.fn();

        unobserve = vi.fn();

        disconnect = vi.fn();
      },
    ),
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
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

const CommentField = () => <input aria-label="Комментарий" />;

const commentsTab: ApprovalCenterCustomTab = {
  key: 'comments',
  title: 'Комментарии',
  content: 'Список комментариев',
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

    it('показывает собственные вкладки после встроенных в порядке customTabs и их содержимое', () => {
      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['HISTORY', 'LIFE_CYCLE'] },
        customTabs: [documentsTab, commentsTab],
      });

      expect(getTabNames()).toEqual([
        'История изменений',
        'Жизненный цикл',
        'Документы',
        'Комментарии',
      ]);

      fireEvent.click(screen.getByRole('tab', { name: 'Документы' }));

      expect(screen.getByText('Список документов')).toBeDefined();
      expect(screen.queryByText('Черновик')).toBeNull();
    });

    it('не переносит состояние между собственными вкладками с одним компонентом', () => {
      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE'] },
        customTabs: [
          { key: 'contract', title: 'Договор', content: <CommentField /> },
          { key: 'invoice', title: 'Счёт', content: <CommentField /> },
        ],
      });

      fireEvent.click(screen.getByRole('tab', { name: 'Договор' }));
      fireEvent.change(screen.getByRole('textbox', { name: 'Комментарий' }), {
        target: { value: 'Комментарий к договору' },
      });
      fireEvent.click(screen.getByRole('tab', { name: 'Счёт' }));

      expect(
        screen.getByRole('textbox', { name: 'Комментарий' }),
      ).toBeDefined();
      expect(screen.queryByDisplayValue('Комментарий к договору')).toBeNull();
    });

    it('скрывает встроенную вкладку, которой нет в available', () => {
      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE'] },
        customTabs: [documentsTab],
      });

      expect(getTabNames()).toEqual(['Жизненный цикл', 'Документы']);
    });

    it('открывает первую доступную вкладку, если active нет в available', () => {
      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['HISTORY'] },
        customTabs: [documentsTab],
      });

      expect(screen.getByText('Иван Петров согласовал заявку')).toBeDefined();
    });

    it('с одной доступной вкладкой не показывает шапку и рендерит содержимое этой вкладки', () => {
      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['HISTORY'] },
      });

      expect(screen.queryAllByRole('tab')).toHaveLength(0);
      expect(screen.getByText('Иван Петров согласовал заявку')).toBeDefined();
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

    // Совместимость проверяет tsc (typecheck-tests): этот код компилировался до добавления своих вкладок
    it('тип ApprovalCenterTabs читается так же, как до добавления своих вкладок', () => {
      const tabs: ApprovalCenterTabs = {
        active: 'LIFE_CYCLE',
        available: ['LIFE_CYCLE', 'HISTORY'],
      };

      expectTypeOf(tabs.active).toEqualTypeOf<'LIFE_CYCLE'>();
      expectTypeOf(tabs.available[0]).toEqualTypeOf<TabVariant>();

      tabs.available.reverse();

      expect(tabs.available).toEqual(['HISTORY', 'LIFE_CYCLE']);
    });
  });

  describe('история', () => {
    const renderHistory = (items: HistoryItem[]) =>
      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['HISTORY'] },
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

    // Раскрывает первую запись, меняет записи местами и возвращает aria-expanded заголовков
    const getExpandedAfterSwap = (first: HistoryItem, second: HistoryItem) => {
      const historyTabs: ApprovalCenterTabs = {
        active: 'LIFE_CYCLE',
        available: ['HISTORY'],
      };
      const getHeaders = () =>
        screen.getAllByRole('tab', { name: /Иван Петров согласовал заявку/ });

      const { rerender } = render(
        <ApprovalCenter tabs={historyTabs} history={[first, second]} />,
      );

      // getAllByRole бросает ошибку, если ничего не нашёл, поэтому первый элемент есть
      fireEvent.click(getHeaders()[0] as HTMLElement);

      rerender(<ApprovalCenter tabs={historyTabs} history={[second, first]} />);

      return getHeaders().map((header) => header.getAttribute('aria-expanded'));
    };

    it('раскрытый пункт остаётся у своего события, если одноимённые записи в одну минуту поменять местами', () => {
      expect(
        getExpandedAfterSwap(
          { ...approvedItem, id: 'first', content: 'Первое изменение' },
          { ...approvedItem, id: 'second', content: 'Второе изменение' },
        ),
      ).toEqual(['false', 'true']);
    });

    it('без id раскрытый пункт остаётся у своего события, если время записей различается в секундах', () => {
      expect(
        getExpandedAfterSwap(
          {
            ...approvedItem,
            actionDate: '2026-06-30T09:12:00.000Z',
            content: 'Первое изменение',
          },
          {
            ...approvedItem,
            actionDate: '2026-06-30T09:12:30.000Z',
            content: 'Второе изменение',
          },
        ),
      ).toEqual(['false', 'true']);
    });

    it('без id одинаковые записи рендерятся без дублей ключей', () => {
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => undefined);

      renderHistory([approvedItem, approvedItem]);

      const duplicateKeyWarnings = consoleError.mock.calls.filter(([message]) =>
        String(message).includes('same key'),
      );

      expect(screen.getAllByText('Иван Петров согласовал заявку')).toHaveLength(
        2,
      );
      expect(duplicateKeyWarnings).toHaveLength(0);
    });
  });

  describe('жизненный цикл', () => {
    // React предупреждает о key один раз на компонент, поэтому тест идёт
    // первым из тех, что рендерят кнопки шага
    it('кнопки шага и этапов рендерятся без предупреждения о key', () => {
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => undefined);
      const buttons = [
        { text: 'Добавить', contentLeft: null, onClick: vi.fn() },
        { text: 'Удалить', contentLeft: null, onClick: vi.fn() },
      ];

      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE'] },
        lifeCycle: [
          { ...draftStep, buttons },
          {
            ...draftStep,
            title: 'Согласование',
            stages: [{ status: 'WAIT', title: 'Юрист' }],
            buttons,
          },
        ],
      });

      const missingKeyWarnings = consoleError.mock.calls.filter(([message]) =>
        String(message).includes('unique "key"'),
      );

      expect(screen.getAllByRole('button', { name: 'Добавить' })).toHaveLength(
        2,
      );
      expect(missingKeyWarnings).toHaveLength(0);
    });

    it('кнопки шага с одинаковым или пустым text рендерятся без дублей ключей', () => {
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => undefined);

      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE'] },
        lifeCycle: [
          {
            ...draftStep,
            buttons: [
              { text: 'Скачать', contentLeft: null, onClick: vi.fn() },
              { text: 'Скачать', contentLeft: null, onClick: vi.fn() },
              { text: '', contentLeft: null, onClick: vi.fn() },
              { text: '', contentLeft: null, onClick: vi.fn() },
            ],
          },
        ],
      });

      const duplicateKeyWarnings = consoleError.mock.calls.filter(([message]) =>
        String(message).includes('same key'),
      );

      expect(screen.getAllByRole('button', { name: 'Скачать' })).toHaveLength(
        2,
      );
      expect(duplicateKeyWarnings).toHaveLength(0);
    });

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
