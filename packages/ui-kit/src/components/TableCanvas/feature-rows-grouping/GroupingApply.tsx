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

export function GroupingApply({ onApply, onDiscard }: GroupingApplyProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  // Plasma размонтирует содержимое при закрытии как списка, так и подменю.
  useEffect(() => {
    // После выбора мышью фокус может покинуть триггер с клавиатурным обработчиком Plasma.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key === 'Escape') closeTableDropdown();
      // Plasma оставляет фокус на триггере при навигации стрелками и закрывает
      // меню по Tab. Даём перейти с этого триггера в собственный блок действий.
      if (
        event.key !== 'Tab' ||
        event.shiftKey ||
        !(event.target instanceof HTMLElement)
      )
        return;
      const listId = event.target.getAttribute('aria-controls');
      const menu =
        listId &&
        event.target.ownerDocument.getElementById(listId)?.parentElement;
      if (menu && menu.contains(cancelRef.current)) {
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
  }, [onDiscard]);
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
          onClick={closeTableDropdown}
        >
          Отменить
        </Button>
        <Button
          size="xs"
          stretch
          view="accent"
          onClick={() => {
            onApply();
            closeTableDropdown();
          }}
        >
          Применить
        </Button>
      </Box>
    </Box>
  );
}
