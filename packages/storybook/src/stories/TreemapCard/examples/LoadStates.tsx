import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export function LoadStatesExample({
  initialLoadState = 'loading',
}: {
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
    return <TreemapCard loadState={loadState} onRetry={retry} />;
  }

  return (
    <TreemapCard
      data={{
        title: 'Обращения по каналам',
        unit: 'шт.',
        items: [
          { id: 'chat', name: 'Чат', value: 540 },
          { id: 'phone', name: 'Телефон', value: 300 },
          { id: 'email', name: 'Почта', value: 180 },
          { id: 'portal', name: 'Портал', value: 120 },
        ],
      }}
    />
  );
}
