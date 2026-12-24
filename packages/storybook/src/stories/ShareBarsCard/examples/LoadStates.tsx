import {
  ShareBarsCard,
  type ShareBarsCardProps,
} from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<ShareBarsCardProps, 'size'>;

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 'm',
}: Partial<LoadStatesExampleOptions> & {
  initialLoadState?: ChartCardLoadState;
}) {
  const [loadState, setLoadState] =
    useState<ChartCardLoadState>(initialLoadState);

  const retry = useCallback(async () => {
    setLoadState('loading');
    // Имитируем задержку запроса с успешным ответом.
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setLoadState('ready');
  }, []);

  if (loadState !== 'ready') {
    return <ShareBarsCard size={size} loadState={loadState} onRetry={retry} />;
  }

  return (
    <ShareBarsCard
      size={size}
      data={{
        title: 'Заказы по регионам',
        unit: 'шт.',
        items: [
          { id: 'central', name: 'Центр', value: 64 },
          { id: 'north-west', name: 'Северо-Запад', value: 58 },
          { id: 'south', name: 'Юг', value: 42 },
        ],
      }}
    />
  );
}
