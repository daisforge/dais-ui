import { act, fireEvent, render, screen } from '@testing-library/react';
import {
  type EventBus,
  type EventBusEventHandler,
  type EventBusEventPayload,
  EventBusProvider,
} from '@ui-kit/utils/eventBus';
import { type ComponentProps, createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { UsefulKnowledgeButton } from './UsefulKnowledgeButton';
import styles from './UsefulKnowledgeButton.module.css';

const label = 'Полезно знать';
const channel = 'USEFUL_KNOWLEDGE';
const topic = 'USEFUL_KNOWLEDGE_SERVICE';
const contentId = 'test-app-page';

const createBus = (reply?: EventBusEventPayload) => {
  const subscriptions = new Map<string, Set<EventBusEventHandler>>();
  const unsubscribe = vi.fn();
  const emit = vi.fn(
    (
      channelName: string,
      eventTopic?: string,
      payload?: EventBusEventPayload,
    ) => {
      const handlers = subscriptions.get(
        JSON.stringify([channelName, eventTopic]),
      );
      handlers?.forEach((handler) => handler({ topic: eventTopic, payload }));
      if (payload?.['action'] === 'CHECK_CONTENT' && reply) {
        handlers?.forEach((handler) =>
          handler({ topic: eventTopic, payload: reply }),
        );
      }
    },
  );

  const bus: EventBus = {
    emit,
    subscribe(channelName, eventTopic, handler) {
      const key = JSON.stringify([channelName, eventTopic]);
      const handlers =
        subscriptions.get(key) ?? new Set<EventBusEventHandler>();
      subscriptions.set(key, handlers);
      if (handler) handlers.add(handler);
      return {
        unsubscribe: () => {
          if (handler) handlers.delete(handler);
          unsubscribe(channelName, eventTopic);
        },
      };
    },
    removeChannel: vi.fn(),
  };

  return { bus, emit, unsubscribe };
};

const renderButton = (bus: EventBus) => {
  const renderPage = (
    props: Partial<ComponentProps<typeof UsefulKnowledgeButton>> = {},
  ) => (
    <EventBusProvider busInstance={bus}>
      <UsefulKnowledgeButton contentId={contentId} {...props} />
    </EventBusProvider>
  );

  return { ...render(renderPage()), renderPage };
};

describe('UsefulKnowledgeButton', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('показывает кнопку после синхронного ответа и отправляет запрос на открытие', () => {
    const { bus, emit } = createBus({
      action: 'CONTENT_EXISTS',
      contentId,
      exists: true,
    });
    renderButton(bus);

    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(emit.mock.calls).toEqual([
      [channel, topic, { action: 'CHECK_CONTENT', contentId }],
      [channel, topic, { action: 'OPEN_MODAL', contentId }],
    ]);
  });

  it.each([
    {
      scenario: 'контента нет',
      reply: { action: 'CONTENT_EXISTS', contentId, exists: false },
    },
    {
      scenario: 'ответ про другую страницу',
      reply: {
        action: 'CONTENT_EXISTS',
        contentId: 'test-app-other-page',
        exists: true,
      },
    },
    { scenario: 'пришло только эхо запроса', reply: undefined },
  ])('скрывает кнопку, когда $scenario', ({ reply }) => {
    const { bus, emit } = createBus(reply);
    renderButton(bus);

    expect(screen.queryByRole('button', { name: label })).toBeNull();
    expect(emit).toHaveBeenCalledTimes(1);
  });

  it('проверяет новый идентификатор и снимает подписку при размонтировании', () => {
    const { bus, emit, unsubscribe } = createBus({
      action: 'CONTENT_EXISTS',
      contentId,
      exists: true,
    });
    const { rerender, renderPage, unmount } = renderButton(bus);

    rerender(renderPage({ contentId: 'test-app-other-page' }));
    expect(screen.queryByRole('button', { name: label })).toBeNull();
    expect(emit).toHaveBeenNthCalledWith(2, channel, topic, {
      action: 'CHECK_CONTENT',
      contentId: 'test-app-other-page',
    });

    unmount();
    expect(unsubscribe.mock.calls).toEqual([
      [channel, topic],
      [channel, topic],
    ]);
  });

  it('различает кнопки с разными идентификаторами на общем топике', () => {
    const { bus, emit } = createBus({
      action: 'CONTENT_EXISTS',
      contentId,
      exists: true,
    });
    render(
      <EventBusProvider busInstance={bus}>
        <UsefulKnowledgeButton contentId={contentId} />
        <UsefulKnowledgeButton contentId="test-app-other-page" />
      </EventBusProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(emit).toHaveBeenLastCalledWith(channel, topic, {
      action: 'OPEN_MODAL',
      contentId,
    });
  });

  it('скрывает кнопку без провайдера шины', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      render(<UsefulKnowledgeButton contentId={contentId} />);

      expect(screen.queryByRole('button')).toBeNull();
      expect(warn).toHaveBeenCalledWith(
        'UsefulKnowledgeButton: требуется EventBusProvider.',
      );
    } finally {
      warn.mockRestore();
    }
  });

  it('открывает контент по Enter и пробелу без повторов при удержании клавиши', () => {
    const { bus, emit } = createBus({
      action: 'CONTENT_EXISTS',
      contentId,
      exists: true,
    });
    const onClick = vi.fn();
    const { rerender, renderPage } = renderButton(bus);
    rerender(renderPage({ onClick }));

    const button = screen.getByRole('button', { name: label });
    fireEvent.keyDown(button, { key: 'Enter' });
    fireEvent.keyDown(button, { key: 'Enter', repeat: true });
    fireEvent.keyDown(button, { key: ' ' });
    fireEvent.keyDown(button, { key: 'a' });

    const request = [channel, topic, { action: 'OPEN_MODAL', contentId }];
    expect(emit.mock.calls.slice(1)).toEqual([request, request]);
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it.each([
    { compact: false, tagName: 'A' },
    { compact: true, tagName: 'BUTTON' },
  ])(
    'пробрасывает атрибуты и ref (compact: $compact)',
    async ({ compact, tagName }) => {
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      const { bus, emit } = createBus({
        action: 'CONTENT_EXISTS',
        contentId,
        exists: true,
      });
      const ref = createRef<HTMLElement>();
      const onClick = vi.fn((event) => {
        expect(emit).toHaveBeenCalledTimes(1);
        event.preventDefault();
      });
      const onKeyDown = vi.fn();

      await act(async () => {
        render(
          <EventBusProvider busInstance={bus}>
            <UsefulKnowledgeButton
              ref={ref}
              contentId={contentId}
              compact={compact}
              aria-label="Памятка"
              data-test-id="custom-tooltip-button"
              className="custom-class"
              style={{ opacity: 0.6 }}
              onClick={onClick}
              onKeyDown={onKeyDown}
            />
          </EventBusProvider>,
        );
      });

      const button = screen.getByRole('button', { name: 'Памятка' });
      expect(ref.current).toBe(button);
      expect(button.tagName).toBe(tagName);
      expect(button.getAttribute('data-test-id')).toBe('custom-tooltip-button');
      expect(button.classList.contains('custom-class')).toBe(true);
      expect(button).toHaveProperty('style.opacity', '0.6');
      fireEvent.keyDown(button, { key: 'Tab' });
      expect(onKeyDown).toHaveBeenCalledTimes(1);
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(emit).toHaveBeenCalledTimes(1);
    },
  );

  it.each([false, true])(
    'задаёт боковые отступы без изменения атрибутов кнопки (compact: %s)',
    async (compact) => {
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      const { bus } = createBus({
        action: 'CONTENT_EXISTS',
        contentId,
        exists: true,
      });
      const { container, rerender, renderPage } = renderButton(bus);

      await act(async () => {
        rerender(renderPage({ compact, marginRight: 8, marginLeft: '12px' }));
      });

      const button = screen.getByRole('button', { name: label });
      const root = container.firstElementChild;
      if (!root) throw new Error('Кнопка должна отрисовать корневой элемент');

      expect(root === button).toBe(!compact);
      const { marginRight, marginLeft } = getComputedStyle(root);
      expect({ marginRight, marginLeft }).toEqual({
        marginRight: '8px',
        marginLeft: '12px',
      });
      expect(button.hasAttribute('marginRight')).toBe(false);
      expect(button.hasAttribute('marginLeft')).toBe(false);
      if (compact) {
        expect(getComputedStyle(button).marginRight).not.toBe('8px');
        expect(getComputedStyle(button).marginLeft).not.toBe('12px');
      }
    },
  );

  it.each([false, true])(
    'не открывает контент у disabled-кнопки (compact: %s)',
    async (compact) => {
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      const { bus, emit } = createBus({
        action: 'CONTENT_EXISTS',
        contentId,
        exists: true,
      });
      const onClick = vi.fn();
      const { rerender, renderPage } = renderButton(bus);

      await act(async () => {
        rerender(renderPage({ compact, disabled: true, onClick }));
      });

      const button = screen.getByRole('button', { name: label });
      fireEvent.click(button);
      fireEvent.keyDown(button, { key: 'Enter' });
      expect(onClick).not.toHaveBeenCalled();
      expect(emit).toHaveBeenCalledTimes(1);
    },
  );

  it('переключает компактный вид без повторного запроса', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const { bus, emit } = createBus({
      action: 'CONTENT_EXISTS',
      contentId,
      exists: true,
    });
    const { rerender, renderPage } = renderButton(bus);
    const normalButton = screen.getByRole('button', { name: label });
    const testId = normalButton.getAttribute('data-test-id');

    await act(async () => {
      rerender(renderPage({ compact: true }));
    });

    const compactButton = screen.getByRole('button', { name: label });
    expect(compactButton.getAttribute('aria-label')).toBe(label);
    expect(testId).toBe('button-useful-knowledge');
    expect(compactButton.getAttribute('data-test-id')).toBe(testId);
    expect(emit).toHaveBeenCalledTimes(1);
  });

  it.each([
    { label: 'по умолчанию', size: undefined, dataSize: 's' },
    { label: 'xs', size: 'xs', dataSize: 'xs' },
    { label: 'xxs', size: 'xxs', dataSize: 'xxs' },
  ] as const)(
    'задаёт высоту компактной кнопки для размера $label',
    async ({ size, dataSize }) => {
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      const { bus, emit } = createBus({
        action: 'CONTENT_EXISTS',
        contentId,
        exists: true,
      });
      const { rerender, renderPage } = renderButton(bus);

      await act(async () => {
        rerender(renderPage({ compact: true, size, className: 'custom' }));
      });

      // Высоту по data-size задаёт CSS-модуль, класс потребителя добавляется к нему
      const button = screen.getByRole('button', { name: label });
      expect(button.dataset['size']).toBe(dataSize);
      expect(button.classList).toContain(styles.compactButton);
      expect(button.classList).toContain('custom');
      expect(emit).toHaveBeenCalledTimes(1);
    },
  );

  it('сливает style потребителя с отступами, и style перекрывает отступ', () => {
    const { bus } = createBus({
      action: 'CONTENT_EXISTS',
      contentId,
      exists: true,
    });
    const { rerender, renderPage } = renderButton(bus);

    rerender(
      renderPage({
        marginRight: 8,
        marginLeft: 4,
        style: { opacity: 0.6, marginLeft: '2px' },
      }),
    );

    const { style } = screen.getByRole('button', { name: label });
    expect({
      opacity: style.opacity,
      marginRight: style.marginRight,
      marginLeft: style.marginLeft,
    }).toEqual({ opacity: '0.6', marginRight: '8px', marginLeft: '2px' });
  });
});
