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

import { ListOfFilters } from './ListOfFilters';
import type { FilterChipEditorProps } from './types';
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
  it('сохраняет множественный режим при одном значении и закрывает меню после последнего', async () => {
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
    const { container } = render(<Example />);
    fireEvent.click(screen.getByRole('combobox', { name: /Статус.*2/ }));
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
    await waitFor(() =>
      expect(document.activeElement).toBe(container.firstElementChild),
    );
  });

  it('открывает список за пределами полосы чипов внутри родительского диалога', async () => {
    const onClear = vi.fn();
    const onChange = vi.fn();
    const { container } = render(
      <div role="dialog" aria-label="Родительский диалог">
        <ListOfFilters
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
    fireEvent.click(screen.getByRole('combobox', { name: 'Число ноль' }));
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
        return <ListOfFilters items={filterList} opened clearAll={clearAll} />;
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
      return <ListOfFilters items={filterList} opened clearAll={clearAll} />;
    }
    render(<Example />);
    fireEvent.click(screen.getByRole('combobox', { name: 'Москва' }));
    const option = await screen.findByRole('treeitem', { name: 'Москва' });
    expect(option.getAttribute('aria-selected')).toBe('false');
    expect(updateFilters).not.toHaveBeenCalled();

    fireEvent.click(option);
    expect(updateFilters.mock.calls).toEqual([['city', 42]]);
  });

  it('обновляет одиночный выбор через клавиатуру, сохраняя различие типов идентификаторов', async () => {
    const updateFilters = vi.fn();
    function Example() {
      const { filterList, clearAll } = useFiltersList({
        filters: { status: 0 },
        filtersInfo: { status: { label: 'Статус', clearedValue: '' } },
        options: { status: choices },
        updateFilters,
      });
      return <ListOfFilters items={filterList} opened clearAll={clearAll} />;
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
