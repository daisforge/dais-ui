import { fireEvent, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { expect, it, vi } from 'vitest';

import { RowInstrumentsMenu } from './renderMenu';
import type { RowInstrumentMenuItem } from './types';

vi.mock('../contexts', () => ({
  useHeaderContext: () => ({ rowSize: 'small' }),
}));

function renderMenu(parent: RowInstrumentMenuItem) {
  const onItemSelect = vi.fn();
  const portalRef = createRef<HTMLDivElement>();
  const menu = (item: RowInstrumentMenuItem) => (
    <>
      <div ref={portalRef} />
      <RowInstrumentsMenu
        items={[item]}
        dropdownProps={{ onItemSelect, listWidth: 280 }}
        portalRef={portalRef}
        onOpenChange={vi.fn()}
      >
        <button type="button">Действия строки</button>
      </RowInstrumentsMenu>
    </>
  );
  const { rerender } = render(menu(parent));
  return {
    onItemSelect,
    portalRef,
    update: (item: RowInstrumentMenuItem) => rerender(menu(item)),
  };
}

it('скрывает вложенные пункты и передаёт исходный пункт обработчику меню', async () => {
  const visible = { value: 'edit', label: 'Изменить' };
  const hidden = { value: 'remove', label: 'Удалить', hidden: true };
  const parent = {
    value: 'actions',
    label: 'Действия',
    items: [visible, hidden],
  };
  const { onItemSelect, portalRef } = renderMenu(parent);
  fireEvent.click(screen.getByRole('combobox'));
  const menu = await screen.findByRole('tree');
  expect(portalRef.current?.contains(menu)).toBe(true);
  const list = menu.parentElement;
  if (!list) throw new Error('Не найдена обёртка списка');
  expect(getComputedStyle(list).width).toBe('280px');
  fireEvent.click(await screen.findByRole('treeitem', { name: 'Действия' }));
  expect(onItemSelect).not.toHaveBeenCalled();
  const child = await screen.findByRole('treeitem', { name: 'Изменить' });
  expect(screen.queryByText('Удалить')).toBeNull();
  fireEvent.click(child);
  expect(onItemSelect).toHaveBeenCalledTimes(1);
  expect(onItemSelect.mock.lastCall?.[0]).toBe(visible);
});

it('не раскрывает отключённую ветку и убирает открытые команды при её отключении', async () => {
  const child = { value: 'edit', label: 'Изменить' };
  const parent = { value: 'group', label: 'Группа', items: [child] };
  const disabled = { ...parent, disabled: true };
  const { update, onItemSelect } = renderMenu(disabled);
  fireEvent.click(screen.getByRole('combobox'));
  const group = () => screen.getByRole('treeitem', { name: 'Группа' });
  const openGroup = () => fireEvent.click(group());
  await screen.findByRole('treeitem', { name: 'Группа' });
  expect(group().hasAttribute('aria-controls')).toBe(false);
  openGroup();
  expect(screen.queryByText(child.label)).toBeNull();
  update(parent);
  openGroup();
  await screen.findByText(child.label);
  update(disabled);
  expect(screen.queryByText(child.label)).toBeNull();
  expect(onItemSelect).not.toHaveBeenCalled();
});

it('группа со скрытыми дочерними пунктами не превращается в команду', async () => {
  const { onItemSelect } = renderMenu({
    value: 'group',
    label: 'Группа',
    items: [{ value: 'delete', label: 'Удалить', hidden: true }],
  });
  fireEvent.click(screen.getByRole('combobox'));
  fireEvent.click(await screen.findByRole('treeitem', { name: 'Группа' }));
  expect(onItemSelect).not.toHaveBeenCalled();
});

it('выбирает второй пункт с клавиатуры в подменю с числовым значением', ({
  onTestFinished,
}) => {
  // jsdom не реализует прокрутку активного пункта Dropdown.
  const original = HTMLElement.prototype.scrollIntoView;
  HTMLElement.prototype.scrollIntoView = vi.fn();
  onTestFinished(() => {
    HTMLElement.prototype.scrollIntoView = original;
  });
  const second = { value: 3, label: 'Второй' };
  const parent = {
    value: 1,
    label: 'Действия',
    items: [{ value: 2, label: 'Первый' }, second],
  };
  const { onItemSelect } = renderMenu(parent);
  const button = screen.getByRole('combobox');
  for (const key of ['Enter', 'Enter', 'ArrowRight', 'ArrowDown', 'Enter']) {
    fireEvent.keyDown(button, { key, code: key });
  }
  expect(onItemSelect).toHaveBeenCalledTimes(1);
  expect(onItemSelect.mock.lastCall?.[0]).toBe(second);
});
