import type { TooltipProps as SddsTooltipProps } from '@salutejs/sdds-finai';
import { cleanup, render } from '@testing-library/react';
import { type ComponentProps, createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TooltipBeta } from '../TooltipBeta';
import type { TooltipProps } from './index';
import { Tooltip } from './Tooltip';

const { regular, beta } = vi.hoisted(() => ({
  regular: vi.fn(() => null),
  beta: vi.fn(() => null),
}));

vi.mock('@salutejs/sdds-finai', async () => ({
  Tooltip: (await import('react')).forwardRef(regular),
}));
vi.mock('@salutejs/sdds-finai/beta', async () => ({
  Tooltip: (await import('react')).forwardRef(beta),
}));

describe('Закрытие подсказок при прокрутке', () => {
  it('позволяет обёрткам вызвать onDismiss без причины', () => {
    const onDismiss = vi.fn();
    const props: TooltipProps = { text: 'Текст', onDismiss };
    const componentProps: ComponentProps<typeof Tooltip> = props;
    props.onDismiss?.();
    componentProps.onDismiss?.();
    expect(onDismiss).toHaveBeenCalledTimes(2);
  });

  it('принимает пропсы FinAI и обработчик с обязательной причиной', () => {
    const onDismiss = vi.fn<(reason: 'esc' | 'scroll') => void>();
    const props: SddsTooltipProps = { text: 'Текст', onDismiss };
    render(<Tooltip {...props} />);
    expect(regular).toHaveBeenCalledWith(
      expect.objectContaining({ onDismiss }),
      null,
    );
    const handler: TooltipProps['onDismiss'] = onDismiss;
    handler?.('scroll');
    expect(onDismiss).toHaveBeenCalledWith('scroll');
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it.each([undefined, false, true])(
    'передаёт closeOnScroll=%s и ref в обе версии',
    (value) => {
      const ref = createRef<HTMLDivElement>();
      const props =
        value === undefined
          ? {}
          : { closeOnScroll: value, closeOnScrollThreshold: 17 };
      render(
        <>
          <Tooltip
            {...props}
            ref={ref}
            text="Текст"
            target={<button type="button">Цель</button>}
          />
          <TooltipBeta
            {...props}
            ref={ref}
            target={<button type="button">Цель</button>}
          >
            Текст
          </TooltipBeta>
        </>,
      );
      for (const atom of [regular, beta]) {
        expect(atom).toHaveBeenCalledWith(
          expect.objectContaining({ ...props, closeOnScroll: value ?? true }),
          ref,
        );
        if (value === undefined) {
          expect(atom).not.toHaveBeenCalledWith(
            expect.objectContaining({
              closeOnScrollThreshold: expect.anything(),
            }),
            ref,
          );
        }
      }
    },
  );
});
