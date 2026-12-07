import { type EventBus, useEventBus } from '@ui-kit/utils/eventBus';
import { useCallback, useEffect, useState } from 'react';

import { actions, channel, serviceTopic } from './constants';

interface Confirmation {
  eventBus: EventBus;
  contentId: string;
}

export const useUsefulKnowledgeContent = (contentId: string) => {
  const eventBus = useEventBus();
  const [confirmation, setConfirmation] = useState<Confirmation>();

  useEffect(() => {
    setConfirmation(undefined);

    // Сервис может ответить синхронно, поэтому сначала подписываемся.
    const subscription = eventBus.subscribe(
      channel,
      serviceTopic,
      ({ payload }) => {
        if (
          payload?.['action'] !== actions.contentExists ||
          payload['contentId'] !== contentId
        ) {
          return;
        }

        setConfirmation(
          payload['exists'] === true ? { eventBus, contentId } : undefined,
        );
      },
    );

    eventBus.emit(channel, serviceTopic, {
      action: actions.checkContent,
      contentId,
    });

    return () => subscription.unsubscribe();
  }, [eventBus, contentId]);

  const openModal = useCallback(() => {
    eventBus.emit(channel, serviceTopic, {
      action: actions.openModal,
      contentId,
    });
  }, [eventBus, contentId]);

  // При смене страницы прежний ответ теряет силу уже во время рендера.
  const visible =
    confirmation?.eventBus === eventBus && confirmation.contentId === contentId;

  return { visible, openModal };
};
