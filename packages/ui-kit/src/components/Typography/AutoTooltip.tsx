import { forwardRef, useEffect, useState } from 'react';

import { Tooltip, type TooltipProps } from '../Tooltip';

// В FinAI 0.377.0 при монтировании с opened Popover может остаться
// за экраном. Открываем после привязки цели и портала.
export const AutoTooltip = forwardRef<
  HTMLDivElement,
  TooltipProps & { onScrollClose: () => void }
>(({ onDismiss, onScrollClose, ...props }, ref) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Tooltip
      {...props}
      // Закрытый Popover имеет нулевую высоту. Измеряем его при открытии до отрисовки кадра.
      ref={ready ? ref : undefined}
      opened={ready}
      onDismiss={(reason) => {
        if (reason === 'scroll') onScrollClose();
        onDismiss?.(reason);
      }}
    />
  );
});

AutoTooltip.displayName = 'AutoTooltip';
