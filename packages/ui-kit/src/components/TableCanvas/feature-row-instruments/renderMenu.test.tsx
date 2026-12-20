import { fireEvent, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { expect, it, vi } from 'vitest';

import { RowInstrumentsMenu } from './renderMenu';

vi.mock('../contexts', () => ({
  useHeaderContext: () => ({ rowSize: 'small' }),
}));

it('скрывает вложенные пункты и передаёт исходный пункт обработчику меню', async () => {
  const onItemSelect = vi.fn();
  const visible = { value: 'edit', label: 'Изменить' };
  const hidden = { value: 'remove', label: 'Удалить', hidden: true };
  const parent = {
    value: 'actions',
    label: 'Действия',
    items: [visible, hidden],
  };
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
