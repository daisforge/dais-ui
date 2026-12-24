import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { Divider } from '@ui-kit/components/Divider';
import { s } from '@ui-kit/constants';
import {
  ReactNode,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

import { TableDropdownTriggerContext } from '../components/TableDropdown/TableDropdown';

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
  const getTrigger = useContext(TableDropdownTriggerContext);
  const close = useCallback(() => {
    const trigger = getTrigger();
    onDiscard();
    if (trigger?.getAttribute('aria-expanded') === 'true') {
      // Plasma обрабатывает Escape на своём триггере при открытии и кликом, и наведением.
      trigger.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'Escape',
          code: 'Escape',
          bubbles: true,
          cancelable: true,
        }),
      );
      trigger.focus();
    }
  }, [getTrigger, onDiscard]);
  useLayoutEffect(() => {
    // После выбора мышью фокус может покинуть триггер с клавиатурным обработчиком Plasma.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || !(event.target instanceof HTMLElement))
        return;
      if (event.key === 'Escape') {
        const trigger = getTrigger();
        if (
          !trigger ||
          // На самом триггере Escape уже обрабатывает Plasma.
          event.target === trigger ||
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
      if (event.target === getTrigger()) {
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
