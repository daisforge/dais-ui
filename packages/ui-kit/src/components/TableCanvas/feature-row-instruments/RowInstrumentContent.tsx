import { useLayoutEffect, useRef } from 'react';

import type { RowInstrument, RowInstrumentContentProps } from './types';

type Props = RowInstrumentContentProps & {
  renderContent: NonNullable<RowInstrument['renderContent']>;
};

export function RowInstrumentContent({
  renderContent,
  close,
  portalRef,
}: Props) {
  // Запоздалое завершение сохранения не должно закрыть новое окно той же строки.
  const mounted = useRef(true);
  useLayoutEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  return renderContent({
    close: () => {
      if (mounted.current) close();
    },
    portalRef,
  });
}
