import {
  PeriodPlanCard,
  type PeriodPlanCardProps,
} from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<PeriodPlanCardProps, 'size'>;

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
    return <PeriodPlanCard size={size} loadState={loadState} onRetry={retry} />;
  }

  return (
    <PeriodPlanCard
      size={size}
      data={{
        title: 'Отгружено заказов',
        unit: 'шт.',
        targetPerPeriod: 80,
        currentPeriodId: '2026-03',
        periods: [
          { id: '2026-01', label: 'Янв', actual: 73 },
          { id: '2026-02', label: 'Фев', actual: 89 },
          { id: '2026-03', label: 'Мар', actual: 86 },
        ],
      }}
    />
  );
}
