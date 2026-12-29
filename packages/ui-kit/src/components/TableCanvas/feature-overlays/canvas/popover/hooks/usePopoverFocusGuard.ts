import type { RefObject } from 'react';
import { useLayoutEffect, useState } from 'react';

import { getFloatingContainer } from '../../core/utils/floatingContainer';

/**
 * Не даёт Popover забрать фокус у таблицы при открытии. PopoverBeta ставит
 * фокус на свой контейнер: вокруг Popover мелькает рамка фокуса, а стрелки в
 * таблице перестают работать. Сразу возвращаем фокус туда, где он был.
 *
 * Возвращаем только один раз, до первого нажатия внутри Popover: дальше фокус
 * ведёт пользователь, например, чтобы Ctrl+C копировал выделенный текст.
 * При закрытии с фокусом внутри фокус тоже возвращается на место. Так же при
 * закрытии по Tab: PopoverBeta не запирает фокус и закрывается, когда Tab
 * уводит его с последнего элемента.
 */
export function usePopoverFocusGuard(
  popoverRef: RefObject<HTMLElement | null>,
) {
  // Запоминаем при первом рендере: PopoverBeta переносит фокус раньше наших эффектов.
  const [previousFocus] = useState<Element | null>(() =>
    typeof document === 'undefined' ? null : document.activeElement,
  );

  useLayoutEffect(() => {
    let armed = true;
    // Последним нажатием был Tab с фокусом внутри Popover.
    let tabbedFromInside = false;
    const getContainer = () => getFloatingContainer(popoverRef.current);

    const canTakeFocus = (element: unknown): element is HTMLElement =>
      element instanceof HTMLElement &&
      element !== document.body &&
      element.isConnected;

    // from: откуда фокус пришёл на контейнер. Он точнее запомненного при
    // рендере, когда один Popover сменяется другим: прежний уже удалён и успел
    // вернуть фокус в таблицу.
    const restore = (container: HTMLElement, from?: unknown) => {
      if (canTakeFocus(from) && !container.contains(from)) {
        from.focus({ preventScroll: true });
      } else if (canTakeFocus(previousFocus)) {
        previousFocus.focus({ preventScroll: true });
      } else {
        container.blur();
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      const container = getContainer();
      // Tab перевёл фокус на соседний элемент Popover: фокус не ушёл.
      if (
        container &&
        event.target instanceof Node &&
        container.contains(event.target)
      ) {
        tabbedFromInside = false;
      }
      if (!armed) return;
      if (!container || event.target !== container) return;
      const from = event.relatedTarget;
      if (from instanceof Node && container.contains(from)) return;
      armed = false;
      restore(container, from);
    };

    // Нажатие внутри Popover: дальше фокус ведёт пользователь.
    const handlePointerDown = (event: PointerEvent) => {
      tabbedFromInside = false;
      const container = getContainer();
      if (
        container &&
        event.target instanceof Node &&
        container.contains(event.target)
      ) {
        armed = false;
      }
    };

    // Любое другое действие после Tab отменяет отметку: если Popover потом
    // закроется по другой причине, фокус у пользователя не забираем.
    const handleKeyDown = (event: KeyboardEvent) => {
      const container = getContainer();
      tabbedFromInside =
        event.key === 'Tab' &&
        !!container &&
        container.contains(document.activeElement);
    };

    document.addEventListener('focusin', handleFocusIn, true);
    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleKeyDown, true);

    // Фокус мог уйти на контейнер ещё до подписки.
    const container = getContainer();
    if (container && document.activeElement === container) {
      armed = false;
      restore(container);
    }

    return () => {
      document.removeEventListener('focusin', handleFocusIn, true);
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown, true);
      // Закрываемся с фокусом внутри (кнопка «Закрыть», Esc после Tab) или
      // из-за того, что Tab увёл фокус из Popover: иначе фокус уйдёт на body
      // или на элемент за таблицей, и таблица перестанет отвечать на
      // клавиатуру.
      const current = getContainer();
      if (!current) return;
      const active = document.activeElement;
      if (current.contains(active)) {
        restore(current);
      } else if (tabbedFromInside) {
        restore(current);
        // Элемент за таблицей остаётся в документе, и React после коммита
        // вернёт фокус на него. Повторяем возврат, когда коммит завершён.
        queueMicrotask(() => {
          if (document.activeElement === active) restore(current);
        });
      }
    };
  }, [popoverRef, previousFocus]);
}
