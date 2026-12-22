import { render } from '@testing-library/react';
import { createRef } from 'react';
import { expect, it, vi } from 'vitest';

import { RowInstrumentContent } from './RowInstrumentContent';
import type { RowInstrumentContentProps } from './types';

it('завершение сохранения из прошлого окна не закрывает новое окно той же строки', () => {
  const close = vi.fn();
  const portalRef = createRef<HTMLDivElement>();
  const renderContent = vi.fn((_props: RowInstrumentContentProps) => null);
  const content = (
    <RowInstrumentContent
      close={close}
      portalRef={portalRef}
      renderContent={renderContent}
    />
  );
  const { rerender } = render(content);
  const finishPreviousSave = renderContent.mock.lastCall?.[0].close;
  if (!finishPreviousSave) throw new Error('Не получен обработчик закрытия');

  rerender(null);
  rerender(content);
  finishPreviousSave();
  expect(close).not.toHaveBeenCalled();
  renderContent.mock.lastCall?.[0].close();
  expect(close).toHaveBeenCalledTimes(1);
});
