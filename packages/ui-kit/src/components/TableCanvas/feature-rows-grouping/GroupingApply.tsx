import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { Divider } from '@ui-kit/components/Divider';
import { s } from '@ui-kit/constants';
import { useEffect } from 'react';

import { closeTableDropdown } from '../components/TableDropdown/TableDropdown';

export type GroupingApplyProps = {
  onApply: () => void;
  onDiscard: () => void;
  inSubmenu?: boolean;
};

export function GroupingApply({
  onApply,
  onDiscard,
  inSubmenu,
}: GroupingApplyProps) {
  // Plasma размонтирует содержимое при закрытии как списка, так и подменю.
  useEffect(() => {
    // После выбора мышью фокус может покинуть триггер с клавиатурным обработчиком Plasma.
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented)
        closeTableDropdown();
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      onDiscard();
    };
  }, [onDiscard]);
  if (inSubmenu) return null;
  return (
    <Box $css={{ display: 'grid', gap: s.x4 }}>
      <Divider />
      <Box
        $css={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: s.x4 }}
      >
        <Button size="xs" stretch view="secondary" onClick={closeTableDropdown}>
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
