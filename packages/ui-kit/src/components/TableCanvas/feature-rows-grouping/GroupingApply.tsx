import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { Divider } from '@ui-kit/components/Divider';
import { s } from '@ui-kit/constants';
import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { closeTableDropdown } from '../components/TableDropdown/TableDropdown';

// У вложенного Dropdown Plasma есть только beforeList. Монтируем действия сразу
// после его прокручиваемого ul, как afterList у корневого Dropdown.
export function GroupingSubmenuFooter({ children }: { children: ReactNode }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const setMarker = useCallback((marker: HTMLLIElement | null) => {
    setContainer(marker?.closest('ul')?.parentElement ?? null);
  }, []);
  return (
    <>
      <li hidden ref={setMarker} />
      {container && createPortal(children, container)}
    </>
  );
}

type GroupingApplyProps = {
  onApply: () => void;
  onDiscard: () => void;
};

function getMenu(trigger: HTMLElement) {
  const id = trigger.getAttribute('aria-controls');
  return id ? trigger.ownerDocument.getElementById(id)?.parentElement : null;
}

export function GroupingApply({ onApply, onDiscard }: GroupingApplyProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  // Подменю Plasma находится внутри портала корневого списка. Его aria-controls
  // связывает один и тот же блок действий с кнопкой широкой или узкой панели.
  const getTrigger = useCallback(() => {
    const footer = cancelRef.current;
    if (!footer) return undefined;
    const doc = footer.ownerDocument;
    return Array.from(
      doc.querySelectorAll<HTMLElement>('[role="combobox"][aria-controls]'),
    ).find((trigger) => getMenu(trigger)?.contains(footer));
  }, []);
  const close = useCallback(() => {
    const trigger = getTrigger();
    closeTableDropdown();
    trigger?.focus();
  }, [getTrigger]);
  // Plasma размонтирует содержимое при закрытии как списка, так и подменю.
  useEffect(() => {
    // После выбора мышью фокус может покинуть триггер с клавиатурным обработчиком Plasma.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || !(event.target instanceof HTMLElement))
        return;
      if (event.key === 'Escape') {
        const trigger = getTrigger();
        if (
          !trigger ||
          (event.target !== document.body &&
            !trigger.contains(event.target) &&
            !getMenu(trigger)?.contains(event.target))
        )
          return;
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }
      // Plasma оставляет фокус на триггере при навигации стрелками и закрывает
      // меню по Tab. Даём перейти с этого триггера в собственный блок действий.
      if (event.key !== 'Tab' || event.shiftKey) return;
      if (getMenu(event.target)?.contains(cancelRef.current)) {
        event.preventDefault();
        event.stopPropagation();
        cancelRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      onDiscard();
    };
  }, [close, getTrigger, onDiscard]);
  return (
    <Box $css={{ display: 'grid', gap: s.x4, paddingTop: s.x4 }}>
      <Divider />
      <Box
        $css={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > button': { flex: '1 1 6rem' },
          gap: s.x4,
        }}
      >
        <Button
          ref={cancelRef}
          size="xs"
          stretch
          view="secondary"
          onClick={close}
        >
          Отменить
        </Button>
        <Button
          size="xs"
          stretch
          view="accent"
          onClick={() => {
            onApply();
            close();
          }}
        >
          Применить
        </Button>
      </Box>
    </Box>
  );
}
