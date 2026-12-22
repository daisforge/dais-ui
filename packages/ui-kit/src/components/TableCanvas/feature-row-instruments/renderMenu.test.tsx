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
  render(
    <>
      <div ref={portalRef} />
      <RowInstrumentsMenu
        items={[parent]}
        dropdownProps={{ onItemSelect, listWidth: 280 }}
        portalRef={portalRef}
        onOpenChange={vi.fn()}
      >
        <button type="button">Действия строки</button>
      </RowInstrumentsMenu>
    </>,
  );
  return { onItemSelect, portalRef };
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
  fireEvent.click(await screen.findByRole('option', { name: 'Действия' }));
  const child = await screen.findByRole('option', { name: 'Изменить' });
  expect(screen.queryByText('Удалить')).toBeNull();
  fireEvent.click(child);
  expect(onItemSelect.mock.lastCall?.[0]).toBe(visible);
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
  for (const key of [
    'Enter',
    'ArrowRight',
    'ArrowRight',
    'ArrowDown',
    'Enter',
  ]) {
    fireEvent.keyDown(button, { key, code: key });
  }
  expect(onItemSelect).toHaveBeenCalledTimes(1);
  expect(onItemSelect.mock.lastCall?.[0]).toBe(second);
});
