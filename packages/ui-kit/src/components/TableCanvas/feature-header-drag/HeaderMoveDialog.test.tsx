import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { HeaderMoveDialog } from './HeaderMoveDialog';

// Проверяем переходы диалога отдельно от портала и позиционирования Combobox.
vi.mock('@ui-kit/components/Combobox', () => ({
  Combobox: ({
    label,
    items,
    value,
    onChange,
    disabled,
  }: {
    label: string;
    items: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
  }) => (
    <select
      aria-label={label}
      disabled={disabled}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {items.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  ),
}));

const prototype = HTMLDialogElement.prototype;
const initial = ['showModal', 'close'].map((key) => ({
  key,
  value: Object.getOwnPropertyDescriptor(prototype, key),
}));
afterEach(() => {
  cleanup();
  for (const { key, value } of initial) {
    if (value) Object.defineProperty(prototype, key, value);
    else Reflect.deleteProperty(prototype, key);
  }
});

function setup() {
  const columns = [
    { key: 'a', name: 'А' },
    { key: 'b', name: 'Б' },
    { key: 'c', name: 'В' },
  ];
  const save = vi.fn();
  const drop = vi.fn();
  const reject = vi.fn();
  const close = vi.fn();
  const input = {
    columns: columns.map(({ key }, index) => ({ key, index })),
    bounds: () => ({ x: 0, y: 0, width: 110, height: 33 }),
  };
  const view = (allowed: string[]) => (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
    >
      <HeaderMoveDialog
        columns={columns}
        custom
        input={input}
        groups={new Map()}
        close={close}
        announce={vi.fn()}
        drag={{
          canDrag: (key) => allowed.includes(key),
          resolveDrag: ({ key }) => ({
            leafKeys: [key],
            resolve: (_hit, _candidate, area) =>
              area?.kind === 'outside'
                ? {
                    outside: true,
                    action: 'hide',
                    label: 'Скрыть',
                    drop: () => drop(key),
                  }
                : { rejected: true, reason: 'Запрещено', drop: reject },
          }),
        }}
      />
    </form>
  );
  // В jsdom нет нативных методов модального диалога.
  Object.defineProperties(prototype, {
    showModal: {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = true;
      },
    },
    close: {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = false;
      },
    },
  });
  const { rerender } = render(view(['a', 'b']));
  const submit = () => fireEvent.click(screen.getByText('Переместить'));
  const outside = () =>
    fireEvent.change(screen.getByLabelText(/Позиция/), {
      target: { value: 'outside' },
    });
  return {
    save,
    drop,
    reject,
    close,
    submit,
    outside,
    allow: (keys: string[]) => rerender(view(keys)),
  };
}
it('отказ и подтверждение внешнего действия не отправляют форму потребителя', () => {
  const { save, drop, reject, submit, outside } = setup();
  submit();
  expect(reject).toHaveBeenCalledOnce();
  expect(save).not.toHaveBeenCalled();
  outside();
  submit();
  expect(drop).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Подтвердить'));
  expect(drop).toHaveBeenCalledWith('a');
  expect(save).not.toHaveBeenCalled();
});
it('после изменения разрешений действует видимый источник с новым подтверждением', () => {
  const { allow, drop, submit, outside } = setup();
  outside();
  submit();
  allow(['c']);
  expect(screen.queryByText('Подтвердить')).toBeNull();
  outside();
  submit();
  expect(drop).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Подтвердить'));
  expect(drop).toHaveBeenCalledWith('c');
});

it('отмена не отправляет внешнюю форму и не применяет действие', () => {
  const { save, drop, close } = setup();
  fireEvent.click(screen.getByText('Отмена'));
  expect(close).toHaveBeenCalledOnce();
  expect(save).not.toHaveBeenCalled();
  expect(drop).not.toHaveBeenCalled();
});
it('можно выбрать источник после временной блокировки всех ручек', () => {
  const { allow, drop, submit, outside } = setup();
  allow([]);
  expect(screen.getByText('Нет доступных заголовков.')).toBeTruthy();
  allow(['c']);
  outside();
  submit();
  fireEvent.click(screen.getByText('Подтвердить'));
  expect(drop).toHaveBeenCalledWith('c');
});

it('удержание Enter не подтверждает действие за пределами таблицы', () => {
  const { drop, submit, outside } = setup();
  outside();
  submit();
  const confirm = screen.getByText('Подтвердить');
  expect(fireEvent.keyDown(confirm, { key: 'Enter', repeat: true })).toBe(
    false,
  );
  expect(drop).not.toHaveBeenCalled();
  expect(fireEvent.keyDown(confirm, { key: 'Enter' })).toBe(true);
  fireEvent.click(confirm);
  expect(drop).toHaveBeenCalledOnce();
});
