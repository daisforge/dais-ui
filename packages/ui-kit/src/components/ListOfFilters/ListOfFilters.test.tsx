import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { listOfFiltersClassNames as cls } from './classNames';
import { ListOfFilters } from './ListOfFilters';
import styles from './ListOfFilters.module.css';
import type { FilterChipEditorProps, Group } from './types';
import { useFiltersList } from './useFiltersList';

const originalScrollIntoView = HTMLElement.prototype.scrollIntoView;

beforeEach(() => {
  HTMLElement.prototype.scrollIntoView = vi.fn();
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
  HTMLElement.prototype.scrollIntoView = originalScrollIntoView;
  vi.unstubAllGlobals();
});

const choices = [
  { label: 'Число ноль', value: 0 },
  { label: 'Строка ноль', value: '0' },
  { label: 'Один', value: 1 },
];

const renderRangeEditor = ({ value }: FilterChipEditorProps) => (
  <output aria-label="Период">{JSON.stringify(value)}</output>
);
const renderLiveEditor = ({ value, onChange }: FilterChipEditorProps) => (
  <input
    aria-label="Текст"
    value={String(value)}
    onChange={(event) => onChange(event.target.value)}
  />
);

describe('Список применённых фильтров', () => {
  it('сохраняет чип со значением 0 при смене страницы вариантов', () => {
    function Example({ options }: { options: typeof choices }) {
      const { filterList, filterListOpened, clearAll } = useFiltersList({
        filters: { city: 0 },
        filtersInfo: { city: { label: 'Город', clearedValue: undefined } },
        options: { city: options },
        updateFilters: vi.fn(),
      });
      return (
        <ListOfFilters
          items={filterList}
          opened={filterListOpened}
          clearAll={clearAll}
        />
      );
    }

    const { rerender } = render(<Example options={choices} />);

    expect(screen.getByRole('combobox', { name: 'Число ноль' })).toBeDefined();
    expect(screen.queryByRole('combobox', { name: 'Строка ноль' })).toBeNull();

    rerender(<Example options={[{ label: 'Два', value: 2 }]} />);

    expect(screen.getByRole('combobox', { name: '0' })).toBeDefined();
  });

  it('в legacy сохраняет чип 0 без загруженной опции и скрывает его при сбросе в 0', () => {
    function Example({ clearedValue }: { clearedValue?: number }) {
      const { filterList, filterListOpened, clearAll } = useFiltersList({
        filters: { city: 0 },
        filtersInfo: { city: { label: 'Город', clearedValue } },
        options: { city: [] },
        updateFilters: vi.fn(),
      });
      return (
        <ListOfFilters
          items={filterList}
          opened={filterListOpened}
          clearAll={clearAll}
          chipPresentation="legacy"
        />
      );
    }
    const { rerender } = render(<Example />);
    expect(screen.getByText('0')).toBeDefined();
    rerender(<Example clearedValue={0} />);
    expect(screen.queryByText('0')).toBeNull();
  });

  it('не оставляет контейнер в закрытом legacy', () => {
    const { container } = render(
      <ListOfFilters
        chipPresentation="legacy"
        items={[]}
        opened={false}
        clearAll={vi.fn()}
      />,
    );

    expect(container.children).toHaveLength(0);
  });

  it('в legacy удаляет одно выбранное значение и сохраняет остальные', () => {
    const onChange = vi.fn();
    function Example() {
      const [filters, setFilters] = useState<Record<'city', unknown>>({
        city: ['moscow', 'kazan'],
      });
      const { filterList, clearAll } = useFiltersList({
        filters,
        filtersInfo: { city: { label: 'Город', clearedValue: [] } },
        options: {
          city: [
            { label: 'Москва', value: 'moscow' },
            { label: 'Казань', value: 'kazan' },
          ],
        },
        updateFilters: (key, value) => {
          onChange(key, value);
          setFilters({ [key]: value });
        },
      });
      return (
        <ListOfFilters
          chipPresentation="legacy"
          items={filterList}
          opened
          clearAll={clearAll}
        />
      );
    }

    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Москва' }));

    expect(onChange.mock.calls).toEqual([['city', ['kazan']]]);
    expect(screen.queryByRole('button', { name: 'Москва' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Казань' })).toBeDefined();
  });

  it('считает только отображённые значения ручной группы без метаданных чипа', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    const group: Group = {
      groupId: 'city',
      groupLabel: 'Город',
      items: [
        { id: 'moscow', label: 'Москва', onClick: vi.fn() },
        { id: 'kazan', label: 'Казань', onClick: vi.fn() },
      ],
    };
    const clearAll = vi.fn();
    const props = { items: [group], opened: true, clearAll };
    const { rerender } = render(
      <ListOfFilters {...props} maxLengthInGroup={1} />,
    );

    expect(
      screen.queryByRole('button', { name: 'Сбросить фильтры' }),
    ).toBeNull();

    rerender(<ListOfFilters {...props} />);
    const reset = screen.getByRole('button', { name: 'Сбросить фильтры' });
    expect(screen.getByText('Казань').compareDocumentPosition(reset)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(reset.querySelector('svg')).toBeNull();
    fireEvent.click(reset);
    expect(clearAll).toHaveBeenCalledOnce();

    rerender(<ListOfFilters {...props} showResetAllFiltersButton={false} />);
    expect(
      screen.queryByRole('button', { name: 'Сбросить фильтры' }),
    ).toBeNull();
  });

  it('по умолчанию открывает редактор множественного выбора и закрывает меню после последнего значения', async () => {
    const onChange = vi.fn();
    function Example() {
      const [filters, setFilters] = useState({ status: [0, '0'] as unknown });
      const { filterList, filterListOpened, clearAll } = useFiltersList({
        filters,
        filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
        options: { status: choices },
        updateFilters: (key, value) => {
          onChange(key, value);
          setFilters({ [key]: value });
        },
      });
      return (
        <ListOfFilters
          items={filterList}
          opened={filterListOpened}
          clearAll={clearAll}
        />
      );
    }
    const { container } = render(
      <>
        <button type="button">Ещё фильтры</button>
        <Example />
      </>,
    );
    expect(
      screen.queryByRole('button', { name: 'Сбросить фильтры' }),
    ).toBeNull();
    const more = screen.getByRole('button', { name: 'Ещё фильтры' });
    more.focus();
    const firstChip = screen.getByRole('combobox', { name: /Статус.*2/ });
    firstChip.focus();
    fireEvent.click(firstChip);
    expect(onChange).not.toHaveBeenCalled();
    const list = await screen.findByRole('tree');
    expect(
      within(list)
        .getByRole('treeitem', { name: 'Число ноль' })
        .getAttribute('aria-checked'),
    ).toBe('true');
    fireEvent.click(within(list).getByText('Строка ноль'));
    expect(onChange).toHaveBeenLastCalledWith('status', [0]);
    const chip = screen.getByRole('combobox', { name: 'Число ноль' });
    expect(document.activeElement).toBe(chip);
    fireEvent.keyDown(chip, { key: 'Escape', code: 'Escape' });
    expect(screen.queryByRole('tree')).toBeNull();
    expect(document.activeElement).toBe(chip);
    fireEvent.click(chip);
    fireEvent.click(
      within(await screen.findByRole('tree')).getByText('Число ноль'),
    );
    expect(onChange.mock.calls).toEqual([
      ['status', [0]],
      ['status', []],
    ]);
    expect(screen.queryByRole('tree')).toBeNull();
    expect(screen.queryByRole('combobox', { name: 'Число ноль' })).toBeNull();
    expect(document.activeElement).toBe(more);
    await waitFor(() =>
      expect(container.querySelector('.ext-container')).toBeNull(),
    );
    expect(document.activeElement).toBe(more);
  });

  it('открывает список за пределами полосы чипов внутри родительского диалога', async () => {
    const onClear = vi.fn();
    const onChange = vi.fn();
    const { container } = render(
      <div role="dialog" aria-label="Родительский диалог">
        <ListOfFilters
          chipPresentation="compact"
          opened
          clearAll={onClear}
          items={[
            {
              id: 'zero',
              label: 'Число ноль',
              onClick: onClear,
              chip: {
                onClear,
                select: {
                  options: choices,
                  value: 0,
                  onChange,
                  clearedValue: '',
                },
              },
            },
          ]}
        />
      </div>,
    );
    const modal = screen.getByRole('dialog', { name: 'Родительский диалог' });
    const chips = within(modal).getByRole('group', {
      name: 'Применённые фильтры',
    });
    expect(within(modal).queryByRole('tablist')).toBeNull();
    fireEvent.click(
      within(chips).getByRole('combobox', { name: 'Число ноль' }),
    );
    const list = await within(modal).findByRole('tree');
    expect(container.querySelector('.tabs-clip-scroll')?.contains(list)).toBe(
      false,
    );
    fireEvent.click(within(list).getByText('Строка ноль'));
    expect(onChange).toHaveBeenCalledWith('0');
    expect(within(modal).queryByRole('tree')).toBeNull();
  });

  it('не теряет выбранные значения вне загруженной страницы', async () => {
    const updateFilters = vi.fn();
    const renderList = (options: typeof choices) => {
      function Example() {
        const { filterList, clearAll } = useFiltersList({
          filters: { status: [0, 'другая страница'] },
          filtersInfo: { status: { label: 'Статус', clearedValue: [] } },
          options: { status: options },
          updateFilters,
        });
        return (
          <ListOfFilters
            chipPresentation="compact"
            items={filterList}
            opened
            clearAll={clearAll}
          />
        );
      }
      return <Example />;
    };
    render(renderList(choices.slice(0, 1)));
    fireEvent.click(screen.getByRole('combobox', { name: /Статус.*2/ }));
    const list = await screen.findByRole('tree');
    fireEvent.click(within(list).getByText('Число ноль'));
    expect(updateFilters.mock.calls).toEqual([['status', ['другая страница']]]);
  });

  it('подбирает подпись строкового ID по числовой опции и сохраняет типы выбора', async () => {
    const updateFilters = vi.fn();
    function Example() {
      const { filterList, clearAll } = useFiltersList({
        filters: { city: '42' },
        filtersInfo: { city: { label: 'Город', clearedValue: '' } },
        options: { city: [{ label: 'Москва', value: 42 }] },
        updateFilters,
      });
      return (
        <ListOfFilters
          chipPresentation="compact"
          items={filterList}
          opened
          clearAll={clearAll}
        />
      );
    }
    render(<Example />);
    fireEvent.click(screen.getByRole('combobox', { name: 'Москва' }));
    const option = await screen.findByRole('treeitem', { name: 'Москва' });
    expect(option.getAttribute('aria-selected')).toBe('true');
    expect(updateFilters).not.toHaveBeenCalled();

    fireEvent.click(option);
    expect(updateFilters.mock.calls).toEqual([['city', 42]]);
  });

  it.each([
    {
      scenario: 'снимает отметку, когда опция совпадает по строке',
      options: [{ label: 'Число 42', value: 42 }],
      chipLabel: 'Число 42',
      numberChecked: 'true',
      stringChecked: undefined,
      next: [],
    },
    {
      scenario: 'различает строку и число при точном совпадении',
      options: [
        { label: 'Число 42', value: 42 },
        { label: 'Строка 42', value: '42' },
      ],
      chipLabel: 'Строка 42',
      numberChecked: 'false',
      stringChecked: 'true',
      next: ['42', 42],
    },
  ])(
    '$scenario',
    async ({ options, chipLabel, numberChecked, stringChecked, next }) => {
      const updateFilters = vi.fn();
      function Example() {
        const { filterList, clearAll } = useFiltersList({
          filters: { city: ['42'] },
          filtersInfo: { city: { label: 'Город', clearedValue: [] } },
          options: { city: options },
          updateFilters,
        });
        return (
          <ListOfFilters
            chipPresentation="compact"
            items={filterList}
            opened
            clearAll={clearAll}
          />
        );
      }
      render(<Example />);
      fireEvent.click(screen.getByRole('combobox', { name: chipLabel }));
      const option = await screen.findByRole('treeitem', { name: 'Число 42' });
      expect(option.getAttribute('aria-checked')).toBe(numberChecked);
      const stringOption = screen.queryByRole('treeitem', {
        name: 'Строка 42',
      });
      expect(stringOption?.getAttribute('aria-checked')).toBe(stringChecked);
      expect(updateFilters).not.toHaveBeenCalled();

      fireEvent.click(option);
      expect(updateFilters.mock.calls).toEqual([['city', next]]);
    },
  );

  it('обновляет одиночный выбор через клавиатуру, сохраняя различие типов идентификаторов', async () => {
    const updateFilters = vi.fn();
    function Example() {
      const { filterList, clearAll } = useFiltersList({
        filters: { status: 0 },
        filtersInfo: {
          status: {
            label: 'Статус',
            clearedValue: '',
            compareWithClearedValue: (cleared, value) => cleared === value,
          },
        },
        options: { status: choices },
        updateFilters,
      });
      return (
        <ListOfFilters
          chipPresentation="compact"
          items={filterList}
          opened
          clearAll={clearAll}
        />
      );
    }
    render(<Example />);
    const trigger = screen.getByRole('combobox', { name: 'Число ноль' });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'ArrowDown', code: 'ArrowDown' });
    const list = await screen.findByRole('tree');
    const first = within(list).getByRole('treeitem', { name: 'Число ноль' });
    expect(first.getAttribute('aria-selected')).toBe('true');
    expect(trigger.getAttribute('aria-activedescendant')).toBe(first.id);
    expect(document.activeElement).toBe(trigger);
    fireEvent.keyDown(trigger, { key: 'ArrowDown', code: 'ArrowDown' });
    const second = within(list).getByRole('treeitem', { name: 'Строка ноль' });
    expect(trigger.getAttribute('aria-activedescendant')).toBe(second.id);
    fireEvent.keyDown(trigger, { key: 'Enter', code: 'Enter' });
    expect(updateFilters.mock.calls).toEqual([['status', '0']]);
    expect(screen.queryByRole('tree')).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it('показывает подпись всего диапазона без счётчика и передаёт значение в chipStyle', () => {
    const chipStyle = vi.fn(() => ({}));
    const onClear = vi.fn();
    function Example() {
      const { filterList, clearAll } = useFiltersList<string>({
        filters: { range: [1, 7] },
        filtersInfo: { range: { label: 'Период', clearedValue: [] } },
        options: {},
        chipOptions: {
          range: {
            renderLabel: () => '1–7 декабря',
            editor: renderRangeEditor,
          },
        },
        updateFilters: onClear,
      });
      return (
        <ListOfFilters
          chipPresentation="compact"
          items={filterList}
          opened
          clearAll={clearAll}
          chipStyle={chipStyle}
        />
      );
    }
    render(<Example />);
    expect(chipStyle.mock.calls).toEqual([
      [
        expect.objectContaining({ groupId: 'range' }),
        expect.objectContaining({ onClick: expect.any(Function) }),
      ],
    ]);
    fireEvent.click(
      screen.getByRole('button', { name: 'Сбросить фильтр «1–7 декабря»' }),
    );
    expect(onClear.mock.calls).toEqual([['range', []]]);
    fireEvent.click(screen.getByRole('button', { name: '1–7 декабря' }));
    expect(screen.getByLabelText('Период').textContent).toBe('[1,7]');
    expect(screen.queryByRole('tree')).toBeNull();
  });

  it('сохраняет ручные действия и очищает компактную группу одним вызовом', () => {
    const manual = vi.fn();
    const removeValue = vi.fn();
    const clearGroup = vi.fn();
    render(
      <ListOfFilters
        chipPresentation="compact"
        opened
        clearAll={vi.fn()}
        items={[
          { id: 'manual', label: 'Ручной', onClick: manual },
          {
            groupId: 'group',
            groupLabel: 'Группа',
            items: [{ id: 'one', label: 'Пункт', onClick: removeValue }],
            chip: { onClear: clearGroup },
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByText('Ручной'));
    fireEvent.click(
      screen.getByRole('button', { name: 'Сбросить фильтр «Пункт»' }),
    );
    expect(manual).toHaveBeenCalledTimes(1);
    expect(clearGroup).toHaveBeenCalledTimes(1);
    expect(removeValue).not.toHaveBeenCalled();
  });

  it('chipClassName получает аргументы chipStyle и добавляет класс тому же элементу', () => {
    const chipStyle = vi.fn(() => ({ color: 'rgb(255, 0, 0)' }));
    const chipClassName = vi.fn((_: unknown, item: unknown) =>
      item ? 'my-group-chip' : 'my-chip',
    );
    const group: Group = {
      groupId: 'group',
      groupLabel: 'Группа',
      items: [{ id: 'one', label: 'Пункт', onClick: vi.fn() }],
      chip: { onClear: vi.fn() },
    };
    const props = {
      opened: true,
      clearAll: vi.fn(),
      chipStyle,
      chipClassName,
    };
    const { rerender } = render(
      <ListOfFilters
        {...props}
        chipPresentation="compact"
        items={[{ id: 'manual', label: 'Ручной', onClick: vi.fn() }, group]}
      />,
    );
    const chipOf = (element: HTMLElement) =>
      element.closest<HTMLElement>('.list-of-filters__chip');

    // Чип без метаданных рисует Chip: chipStyle уходит в его style
    const manualChip = chipOf(screen.getByText('Ручной'));
    expect(manualChip?.classList).toContain('my-chip');
    expect(manualChip?.style.color).toBe('rgb(255, 0, 0)');
    // Чип поля в compact — Pill, на который chipStyle ложится через styled-components
    const fieldChip = chipOf(
      screen.getByRole('button', { name: 'Сбросить фильтр «Пункт»' }),
    );
    expect(fieldChip?.classList).toContain('my-group-chip');
    expect(chipClassName.mock.calls).toEqual(chipStyle.mock.calls);

    chipStyle.mockClear();
    chipClassName.mockClear();
    rerender(
      <ListOfFilters
        {...props}
        chipPresentation="legacy"
        items={[{ ...group, chip: undefined }]}
      />,
    );
    const valueChip = chipOf(screen.getByText('Пункт'));
    expect(valueChip?.classList).toContain('my-group-chip');
    expect(valueChip?.style.color).toBe('rgb(255, 0, 0)');
    expect(chipClassName.mock.calls).toEqual(chipStyle.mock.calls);
  });

  it('без chipClassName оставляет чипу только его класс', () => {
    render(
      <ListOfFilters
        chipPresentation="legacy"
        opened
        clearAll={vi.fn()}
        items={[{ id: 'manual', label: 'Ручной', onClick: vi.fn() }]}
      />,
    );

    expect(
      screen
        .getByText('Ручной')
        .closest('.list-of-filters__chip')
        ?.className.split(' ')
        .filter((name) => name.startsWith('list-of-filters')),
    ).toEqual(['list-of-filters__chip']);
  });

  it('рендерит счётчик компактного чипа в span внутри кнопки или span', () => {
    render(
      <ListOfFilters
        chipPresentation="compact"
        opened
        clearAll={vi.fn()}
        items={[
          {
            groupId: 'passive',
            groupLabel: 'Пассивная группа',
            items: [
              { id: 'one', label: 'Первый', onClick: vi.fn() },
              { id: 'two', label: 'Второй', onClick: vi.fn() },
            ],
            chip: { onClear: vi.fn(), count: 2 },
          },
          {
            groupId: 'select',
            groupLabel: 'Группа со списком',
            items: [
              { id: 'three', label: 'Третий', onClick: vi.fn() },
              { id: 'four', label: 'Четвёртый', onClick: vi.fn() },
            ],
            chip: {
              onClear: vi.fn(),
              count: 2,
              select: {
                options: [
                  { label: 'Третий', value: 'three' },
                  { label: 'Четвёртый', value: 'four' },
                ],
                value: ['three', 'four'],
                onChange: vi.fn(),
                clearedValue: [],
              },
            },
          },
        ]}
      />,
    );

    const counters = document.querySelectorAll(`.${cls.chipsGroupCount}`);
    expect(counters).toHaveLength(2);
    counters.forEach((counter) => {
      expect(counter.tagName).toBe('SPAN');
      expect(['BUTTON', 'SPAN']).toContain(counter.parentElement?.tagName);
    });
  });

  it('не применяет черновик при закрытии редактора и принимает действия из вложенного портала', async () => {
    const updateFilters = vi.fn();
    function Draft({ value, onChange, onClose }: FilterChipEditorProps) {
      const [draft, setDraft] = useState(String(value));
      const [portal, setPortal] = useState(false);
      return (
        <>
          <input
            aria-label="Черновик"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="button" onClick={() => setPortal(true)}>
            Показать вложенный список
          </button>
          {portal &&
            createPortal(
              <button
                type="button"
                onClick={() => {
                  setDraft('Выбрано в портале');
                  setPortal(false);
                }}
              >
                Выбрать
              </button>,
              document.body,
            )}
          <button
            type="button"
            onClick={() => {
              onChange(draft);
              onClose();
            }}
          >
            Применить
          </button>
        </>
      );
    }
    function Example() {
      const [value, setValue] = useState<unknown>('Применено');
      const { filterList, filterListOpened, clearAll } = useFiltersList<string>(
        {
          filters: { text: value },
          filtersInfo: { text: { label: 'Текст', clearedValue: '' } },
          options: {},
          chipOptions: { text: { editor: Draft } },
          updateFilters: (key, next) => {
            updateFilters(key, next);
            setValue(next);
          },
        },
      );
      return (
        <ListOfFilters
          chipPresentation="compact"
          items={filterList}
          opened={filterListOpened}
          clearAll={clearAll}
        />
      );
    }
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Применено' });
    fireEvent.click(trigger);
    const editor = await screen.findByRole('textbox', { name: 'Черновик' });
    fireEvent.change(editor, { target: { value: '' } });
    fireEvent.keyDown(editor, { key: 'Escape' });
    expect(updateFilters).not.toHaveBeenCalled();
    expect(await screen.findByRole('button', { name: 'Применено' })).toBe(
      trigger,
    );
    fireEvent.click(trigger);
    fireEvent.click(
      await screen.findByRole('button', { name: 'Показать вложенный список' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Выбрать' }));
    expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe(
      'Выбрано в портале',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Применить' }));
    expect(updateFilters.mock.calls).toEqual([['text', 'Выбрано в портале']]);
    expect(
      screen.getByRole('button', { name: 'Выбрано в портале' }),
    ).toBeDefined();
  });

  it.each([
    { scenario: 'очищается единственный фильтр', previous: '', next: '' },
    {
      scenario: 'другой фильтр изменился после открытия',
      previous: 'Прежнее значение',
      next: 'Независимое изменение',
    },
  ])(
    'сохраняет живой редактор при очистке, когда $scenario',
    async ({ previous, next }) => {
      function Example({ otherFilter }: { otherFilter: string }) {
        const [filters, setFilters] = useState<Record<string, unknown>>({
          text: 'Применено',
          other: otherFilter,
        });
        useEffect(() => {
          setFilters((current) => ({ ...current, other: otherFilter }));
        }, [otherFilter]);
        const { filterList, filterListOpened, clearAll } =
          useFiltersList<string>({
            filters,
            filtersInfo: {
              text: { label: 'Текст', clearedValue: '' },
              other: { label: 'Другой фильтр', clearedValue: '' },
            },
            options: {},
            chipOptions: {
              text: {
                keepEditorOnEmpty: true,
                editor: renderLiveEditor,
              },
            },
            updateFilters: (key, next) =>
              setFilters({ ...filters, [key]: next }),
          });
        return (
          <ListOfFilters
            chipPresentation="compact"
            items={filterList}
            opened={filterListOpened}
            clearAll={clearAll}
          />
        );
      }
      const { rerender } = render(<Example otherFilter={previous} />);
      fireEvent.click(screen.getByRole('button', { name: 'Применено' }));
      const input = await screen.findByRole('textbox', { name: 'Текст' });
      input.focus();
      rerender(<Example otherFilter={next} />);
      if (next) expect(screen.getByText(next)).toBeDefined();
      fireEvent.change(input, { target: { value: '' } });
      expect(screen.queryByRole('button', { name: 'Применено' })).toBeNull();
      expect(document.activeElement).toBe(input);
      fireEvent.change(input, { target: { value: 'Новый текст' } });
      expect(screen.getByRole('textbox', { name: 'Текст' })).toBe(input);
      expect(screen.getByText('Новый текст').closest('button')).not.toBeNull();
      if (previous) expect(screen.queryByText(previous)).toBeNull();
      if (next) expect(screen.getByText(next)).toBeDefined();
    },
  );
});

describe('ListOfFilters: стили на CSS Modules', () => {
  const group: Group = {
    groupId: 'status',
    groupLabel: 'Статус',
    items: [
      { id: 'one', label: 'Первый', onClick: vi.fn() },
      { id: 'two', label: 'Второй', onClick: vi.fn() },
      { id: 'three', label: 'Третий', onClick: vi.fn() },
    ],
  };
  const has = (element: Element | null | undefined, className: string) =>
    !!element?.classList.contains(className);

  it('compact: классы модуля рядом с публичными, переменные и extraCss контейнера', () => {
    const { container } = render(
      <ListOfFilters
        opened
        clearAll={vi.fn()}
        paddingInline={12}
        maxHeight={40}
        paddingTop={6}
        extraCss={{ backgroundColor: 'rgb(0, 0, 255)', marginTop: 0 }}
        items={[
          { id: 'city', label: 'Москва', onClick: vi.fn() },
          {
            ...group,
            chip: { onClear: vi.fn(), count: 3, label: 'Статус' },
          },
        ]}
      />,
    );

    const root = container.firstElementChild;
    expect(has(root, styles.compactRoot)).toBe(true);

    const box = container.querySelector<HTMLElement>(
      '.list-of-filters__container',
    );
    expect(has(box, styles.container)).toBe(true);
    // Контейнер остаётся Box
    expect(has(box, 'Box-root')).toBe(true);
    expect(box?.dataset['compact']).toBe('true');
    expect(
      box?.style.getPropertyValue('--list-of-filters-padding-inline'),
    ).toBe('12px');
    expect(box?.style.getPropertyValue('--list-of-filters-max-height')).toBe(
      '40px',
    );
    expect(box?.style.getPropertyValue('--list-of-filters-margin-top')).toBe(
      '6px',
    );
    // extraCss применяет sc-обёртка: значения видны в вычисленном стиле
    expect(getComputedStyle(box as HTMLElement).backgroundColor).toBe(
      'rgb(0, 0, 255)',
    );
    expect(getComputedStyle(box as HTMLElement).marginTop).toBe('0px');
    expect(box?.hasAttribute('$extraCss')).toBe(false);
    expect(box?.outerHTML).not.toContain('extracss');

    const tabs = container.querySelector('.list-of-filters__chips-container');
    expect(has(tabs, styles.tabs)).toBe(true);
    const clearBlock = container.querySelector<HTMLElement>(
      '.list-of-filters__clear-button-block',
    );
    expect(has(clearBlock, styles.clearButtonBlock)).toBe(true);
    expect(clearBlock?.dataset['compact']).toBe('true');

    // Каждый чип compact — в своём слоте Tabs
    expect(container.querySelectorAll(`.${styles.slot}`)).toHaveLength(2);
  });

  it('compact: части чипа поля и служебные пропсы не в DOM', () => {
    const chipStyle = vi.fn(() => ({ color: 'rgb(255, 0, 0)' }));
    render(
      <ListOfFilters
        opened
        clearAll={vi.fn()}
        chipStyle={chipStyle}
        chipClassName={() => 'my-chip'}
        items={[
          {
            ...group,
            chip: { onClear: vi.fn(), count: 3, renderEditor: () => null },
          },
        ]}
      />,
    );

    const clear = screen.getByRole('button', {
      name: 'Сбросить фильтр «Статус»',
    });
    const pill = clear.closest<HTMLElement>('.list-of-filters__chip');
    expect(has(pill, styles.pill)).toBe(true);
    expect(has(pill, 'list-of-filters__chip-group')).toBe(true);
    expect(has(pill, 'my-chip')).toBe(true);
    // chipStyle перекрывает цвет модуля через `&&` sc-обёртки
    expect(getComputedStyle(pill as HTMLElement).color).toBe('rgb(255, 0, 0)');
    // $chipStyle и data-hidden не доходят до DOM
    expect(pill?.getAttributeNames()).toEqual(['class']);

    expect(has(clear, styles.clear)).toBe(true);
    expect(
      has(clear.querySelector('.icon-root-container'), styles.clearIcon),
    ).toBe(true);

    const body = screen.getByRole('button', {
      name: /Статус/,
      expanded: false,
    });
    expect(has(body, styles.chipBody)).toBe(true);
    const label = within(body).getByTitle('Статус');
    expect(has(label, styles.chipLabel)).toBe(true);
    expect(has(label, 'list-of-filters__chip-group__label')).toBe(true);
    const count = within(body).getByText('3');
    expect(has(count, styles.chipCount)).toBe(true);
    expect(has(count, 'list-of-filters__chip-group__count')).toBe(true);
  });

  it('compact: чип без действий — пассивное тело, открытый редактор — поповер с классом модуля', async () => {
    render(
      <ListOfFilters
        opened
        clearAll={vi.fn()}
        items={[
          {
            id: 'passive',
            label: 'Без редактора',
            onClick: vi.fn(),
            chip: { onClear: vi.fn() },
          },
          {
            id: 'editor',
            label: 'С редактором',
            onClick: vi.fn(),
            chip: {
              onClear: vi.fn(),
              renderEditor: () => <span>Содержимое редактора</span>,
            },
          },
        ]}
      />,
    );

    expect(
      has(screen.getByText('Без редактора').parentElement, styles.passiveBody),
    ).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'С редактором' }));
    const content = await screen.findByText('Содержимое редактора');
    expect(content.closest(`.${styles.popover}`)).not.toBeNull();
  });

  it('скрытый на время редактирования чип помечен data-hidden', async () => {
    function Example() {
      const [filters, setFilters] = useState<Record<string, unknown>>({
        text: 'Применено',
      });
      const { filterList, filterListOpened, clearAll } = useFiltersList<string>(
        {
          filters,
          filtersInfo: { text: { label: 'Текст', clearedValue: '' } },
          options: {},
          chipOptions: {
            text: { keepEditorOnEmpty: true, editor: renderLiveEditor },
          },
          updateFilters: (key, next) => setFilters({ [key]: next }),
        },
      );
      return (
        <ListOfFilters
          items={filterList}
          opened={filterListOpened}
          clearAll={clearAll}
        />
      );
    }
    const { container } = render(<Example />);
    const chip = screen
      .getByRole('button', { name: 'Применено' })
      .closest<HTMLElement>('.list-of-filters__chip');
    expect(chip?.dataset['hidden']).toBeUndefined();

    fireEvent.click(screen.getByRole('button', { name: 'Применено' }));
    const input = await screen.findByRole('textbox', { name: 'Текст' });
    fireEvent.change(input, { target: { value: '' } });

    const hidden = container.querySelector<HTMLElement>('[data-hidden]');
    expect(has(hidden, styles.pill)).toBe(true);
    expect(hidden?.getAttribute('aria-hidden')).toBe('true');
  });

  it('legacy: группа, контейнер без data-compact, chipStyle в инлайн-стиле', () => {
    const { container } = render(
      <ListOfFilters
        chipPresentation="legacy"
        opened
        clearAll={vi.fn()}
        chipStyle={() => ({ color: 'rgb(255, 0, 0)' })}
        chipClassName={() => 'my-chip'}
        // Все значения видимы: подсказка «+N» требует matchMedia, которого нет в jsdom
        maxLengthInGroup={3}
        items={[group]}
      />,
    );

    const chipGroup = container.querySelector('.list-of-filters__chip-group');
    expect(has(chipGroup, styles.chipGroup)).toBe(true);
    const chip = screen
      .getByText('Первый')
      .closest<HTMLElement>('.list-of-filters__chip');
    expect(has(chip, 'my-chip')).toBe(true);
    expect(chip?.style.color).toBe('rgb(255, 0, 0)');
    expect(chip?.style.maxWidth).toBe('180px');

    const box = container.querySelector<HTMLElement>(
      '.list-of-filters__container',
    );
    expect(has(box, styles.container)).toBe(true);
    expect(box?.dataset['compact']).toBeUndefined();
    const clearBlock = container.querySelector<HTMLElement>(
      '.list-of-filters__clear-button-block',
    );
    expect(clearBlock?.dataset['compact']).toBeUndefined();
    // Обычного div-корня compact в legacy нет
    expect(container.querySelector(`.${styles.compactRoot}`)).toBeNull();
  });
});
