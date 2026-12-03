import {
  KpiCard,
  type KpiCardProps,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

const layouts = {
  number: {},
  comparison: {
    compare: { base: 88, label: 'к прошлой неделе' },
    noChart: 'bars',
  },
  sparkline: {
    series: [
      { label: '10 ноя', value: 85 },
      { label: '17 ноя', value: 88 },
      { label: '24 ноя', value: 92 },
    ],
  },
  plan: { plan: 100, expected: 0.9 },
} satisfies Record<string, Partial<KpiCardProps>>;

export type LoadStatesExampleOptions = Pick<KpiCardProps, 'size'> & {
  layout: keyof typeof layouts;
};

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 's',
  layout = 'comparison',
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

  const props = { ...layouts[layout], title: 'Доля выполненных заявок', size };
  if (loadState !== 'ready') {
    return <KpiCard {...props} loadState={loadState} onRetry={retry} />;
  }

  return <KpiCard {...props} value={92} unit="%" />;
}
