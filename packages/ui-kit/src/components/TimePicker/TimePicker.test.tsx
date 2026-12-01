import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TimePicker, timePickerClasses, timePickerTokens } from './index';

vi.mock('@ui-kit/icons', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@ui-kit/icons')>()),
  IconLockOutline: ({ size }: { size?: string }) => (
    <svg data-testid="lock-icon" data-size={size} />
  ),
}));

afterEach(cleanup);

describe('TimePicker: редактирование сегментов времени', () => {
  it('сохраняет секунды при очистке минут и передаёт пустой сегмент в onChange', () => {
    const onChange = vi.fn();
    render(<TimePicker columnsQuantity={3} onChange={onChange} />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    fireEvent.change(input, { target: { value: '12:34:56' } });
    fireEvent.change(input, { target: { value: '12::56' } });

    expect(input.value).toBe('12::56');
    expect(onChange).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.objectContaining({
        timeValues: { hour: 12, minute: null, second: 56 },
      }),
    );
  });

  it('добавляет разделитель после полного значения часов', () => {
    render(<TimePicker columnsQuantity={2} />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    fireEvent.change(input, { target: { value: '12' } });

    expect(input.value).toBe('12:');
  });

  it.each([
    ['Backspace', 3, 2],
    ['Delete', 2, 3],
  ] as const)(
    '%s переносит курсор через разделитель к удаляемой цифре',
    (key, cursorBefore, cursorAfter) => {
      render(<TimePicker columnsQuantity={2} value="12:34" />);
      const input = screen.getByRole<HTMLInputElement>('textbox');
      act(() => input.focus());
      input.setSelectionRange(cursorBefore, cursorBefore);

      fireEvent.keyDown(input, { key });

      expect(input.selectionStart).toBe(cursorAfter);
      expect(input.selectionEnd).toBe(cursorAfter);
    },
  );
});

describe('TimePicker: иконка замка', () => {
  const customRight = <span data-testid="custom-right" />;

  it('при disabled показывает замок вместо contentRight', () => {
    render(<TimePicker contentRight={customRight} disabled />);

    expect(screen.getByTestId('lock-icon')).toBeDefined();
    expect(screen.queryByTestId('custom-right')).toBeNull();
  });

  it('размер замка зависит от size, как у TextField', () => {
    render(<TimePicker size="xs" disabled />);

    expect(screen.getByTestId('lock-icon').getAttribute('data-size')).toBe(
      'xs',
    );
  });

  it('без disabled замка нет, contentRight остаётся', () => {
    render(<TimePicker contentRight={customRight} />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
    expect(screen.getByTestId('custom-right')).toBeDefined();
  });

  it('при readonly замка нет, как у TextField', () => {
    render(<TimePicker readonly />);

    expect(screen.queryByTestId('lock-icon')).toBeNull();
  });
});

describe('TimePicker: экспорты', () => {
  it('timePickerClasses и timePickerTokens доступны как значения', () => {
    expect(timePickerClasses).toEqual(expect.any(Object));
    expect(timePickerTokens).toEqual(expect.any(Object));
  });
});
