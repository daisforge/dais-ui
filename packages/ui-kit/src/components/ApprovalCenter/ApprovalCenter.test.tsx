import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ApprovalCenter } from './ApprovalCenter';
import {
  ApprovalCenterProps,
  HistoryItem,
  LifeCycleItem,
} from './ApprovalCenter.types';

const originalScrollTo = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'scrollTo',
);

// jsdom не реализует прокрутку и ResizeObserver, которые используют Tabs и Steps
beforeEach(() => {
  Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
    configurable: true,
    value: vi.fn(),
  });
  vi.stubGlobal(
    'ResizeObserver',
    vi.fn(() => ({
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: vi.fn(),
    })),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  if (originalScrollTo) {
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', originalScrollTo);
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollTo');
  }
});

const draftStep: LifeCycleItem = {
  status: 'WAIT',
  title: 'Черновик',
  actionTitle: 'В ожидании',
};

const lifeCycle: LifeCycleItem[] = [draftStep];

const approvedItem: HistoryItem = {
  status: 'SUCCESSFUL',
  actionTitle: 'Иван Петров согласовал заявку',
  actionDate: '2026-06-30T09:12:00.000Z',
};

const history: HistoryItem[] = [approvedItem];

const renderApprovalCenter = (props: Partial<ApprovalCenterProps> = {}) =>
  render(
    <ApprovalCenter
      tabs={{ active: 'LIFE_CYCLE', available: ['LIFE_CYCLE', 'HISTORY'] }}
      lifeCycle={lifeCycle}
      history={history}
      {...props}
    />,
  );

describe('ApprovalCenter', () => {
  describe('вкладки', () => {
    it('применяет className и $css, когда шапка вкладок не показывается', () => {
      const { container } = renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE'] },
        className: 'custom-approval-center',
        $css: 'outline: 3px solid red;',
      });

      const root = container.firstElementChild as HTMLElement;

      expect(root.classList.contains('custom-approval-center')).toBe(true);
      expect(getComputedStyle(root).outline).toBe('3px solid red');
    });
  });

  describe('жизненный цикл', () => {
    it('вызывает onClick кнопки шага', () => {
      const onClick = vi.fn();

      renderApprovalCenter({
        tabs: { active: 'LIFE_CYCLE', available: ['LIFE_CYCLE'] },
        lifeCycle: [
          {
            ...draftStep,
            buttons: [{ text: 'Добавить', contentLeft: null, onClick }],
          },
        ],
      });

      fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
