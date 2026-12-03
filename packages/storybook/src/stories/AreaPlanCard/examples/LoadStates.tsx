import {
  AreaPlanCard,
  type AreaPlanCardProps,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<AreaPlanCardProps, 'size'> & {
  variant: AreaPlanCardProps['variant'] | 'unknown';
};

const data = {
  title: 'Выпуск продукции',
  year: 2026,
  unit: 'тыс. шт.',
  currentMonth: 3,
  annualPlan: 360,
  periods: [
    { month: 1, actual: 31, plan: 30 },
    { month: 2, actual: 28, plan: 30 },
    { month: 3, actual: 36, plan: 32 },
  ],
};
const examples = {
  gap: { variant: 'gap', data },
  pace: { variant: 'pace', data },
} satisfies Record<
  AreaPlanCardProps['variant'],
  Omit<AreaPlanCardProps, 'size'>
>;

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 'm',
  variant = 'gap',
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
    const pending = { size, loadState, onRetry: retry };
    return variant === 'unknown' ? (
      <AreaPlanCard {...pending} />
    ) : (
      <AreaPlanCard {...examples[variant]} {...pending} />
    );
  }

  return (
    <AreaPlanCard
      {...examples[variant === 'unknown' ? 'gap' : variant]}
      size={size}
    />
  );
}
