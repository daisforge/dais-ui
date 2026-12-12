import { fireEvent, render, screen } from '@testing-library/react';
import { Dropdown } from '@ui-kit/components/Dropdown';
import { expect, it, vi } from 'vitest';

import { TableDropdown } from '../components/TableDropdown';
import { GroupingApply } from './GroupingApply';

vi.mock('../contexts', () => ({
  useHeaderContext: () => ({ rowSize: 'medium' }),
  useRefTableGlobalContainerContext: () => undefined,
}));

it.each([
  { action: 'Применить', hover: false },
  { action: 'Отменить', hover: false },
  { action: 'Escape', hover: false },
  { action: 'Отменить', hover: true },
])(
  '$action (hover=$hover) закрывает только меню группировки и возвращает фокус на его кнопку',
  async ({ action, hover }) => {
    const apply = vi.fn();
    render(
      <Dropdown
        items={[]}
        afterList={
          <TableDropdown
            trigger={hover ? 'hover' : 'click'}
            items={[]}
            afterList={<GroupingApply onApply={apply} onDiscard={() => {}} />}
          >
            <button type="button" aria-label="Группировать">
              Группировать
            </button>
          </TableDropdown>
        }
      >
        <button type="button" aria-label="Внешнее меню">
          Внешнее меню
        </button>
      </Dropdown>,
    );
    const outer = screen.getByRole('combobox', { name: 'Внешнее меню' });
    fireEvent.click(outer);
    const inner = await screen.findByRole('combobox', { name: 'Группировать' });
    if (hover) {
      fireEvent.mouseEnter(inner.parentElement ?? inner);
      await screen.findByText('Отменить');
      // В jsdom нет PointerEvent. Plasma определяет мышь по pointerType последнего pointerdown.
      fireEvent(
        inner,
        Object.assign(new Event('pointerdown', { bubbles: true }), {
          pointerType: 'mouse',
        }),
      );
      fireEvent.mouseDown(inner);
    }
    fireEvent.click(inner);
    await screen.findByText('Отменить');
    if (action === 'Escape') {
      fireEvent.keyDown(screen.getByText('Отменить'), {
        key: 'Escape',
        code: 'Escape',
      });
    } else {
      fireEvent.click(screen.getByText(action));
    }
    expect(outer.getAttribute('aria-expanded')).toBe('true');
    expect(inner.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(inner);
    expect(apply).toHaveBeenCalledTimes(action === 'Применить' ? 1 : 0);
  },
);
