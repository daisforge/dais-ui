import { expect, within } from '@storybook/test';
import { useBreakpoint } from '@ui-kit/utils';
import type { EventBus } from '@ui-kit/utils/eventBus';
import { EventBusProvider } from '@ui-kit/utils/eventBus';
import { type PropsWithChildren, useState } from 'react';
import styled from 'styled-components';

export const KnowledgeButtonWrapper = styled.div({
  display: 'flex',
  marginRight: 8,
  '&:empty': { display: 'none' },
});

export const useKnowledgeStoryLayout = () => {
  const { down } = useBreakpoint();
  const compact = down('l');
  const compactSize = down('m') ? 'xxs' : 'xs';
  return { compact, size: compact ? compactSize : 's' } as const;
};

export const demoKnowledgeContentId = 'demo-app-page';

const createDemoBus = (): EventBus => {
  const handlers = new Set<NonNullable<Parameters<EventBus['subscribe']>[2]>>();

  return {
    emit(channel, topic, payload) {
      if (
        channel === 'USEFUL_KNOWLEDGE' &&
        topic === 'USEFUL_KNOWLEDGE_SERVICE' &&
        payload?.['action'] === 'CHECK_CONTENT'
      ) {
        handlers.forEach((handler) =>
          handler({
            topic,
            payload: {
              action: 'CONTENT_EXISTS',
              contentId: payload['contentId'],
              exists: payload['contentId'] === demoKnowledgeContentId,
            },
          }),
        );
      }
    },
    subscribe(_channel, _topic, handler) {
      if (handler) handlers.add(handler);
      return {
        unsubscribe: () => {
          if (handler) handlers.delete(handler);
        },
      };
    },
    removeChannel() {
      handlers.clear();
    },
  };
};

export const DemoKnowledgeProvider = ({ children }: PropsWithChildren) => {
  const [bus] = useState(createDemoBus);
  return <EventBusProvider busInstance={bus}>{children}</EventBusProvider>;
};

export const checkKnowledgeActionOrder = async (
  { canvasElement }: { canvasElement: HTMLElement },
  actionName = 'Действие',
) => {
  const canvas = within(canvasElement);
  const knowledge = await canvas.findByRole('button', {
    name: 'Полезно знать',
  });
  const action = canvas.getByRole('button', { name: actionName });
  await expect(knowledge.compareDocumentPosition(action)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
};
