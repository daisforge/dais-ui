import type { DonutCardProps } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import type { ComponentType } from 'react';

import { showTemplateAction } from '../ChartCards/showTemplateAction';
import {
  type CompositionPeriods,
  useCompositionPeriod,
} from './compositionData';

export type CompositionExample<Props> = {
  label: string;
  versions: CompositionPeriods;
  props: Props;
};

type Card<Props> = ComponentType<
  Props &
    Pick<DonutCardProps, 'action' | 'data' | 'headerSelect' | 'periodLabel'>
>;

function CompositionShowcaseItem<Props extends object>({
  card: Card,
  example: { label, versions, props },
  totalPeriod,
}: {
  card: Card<Props>;
  example: CompositionExample<Props>;
  totalPeriod: boolean;
}) {
  const { data, periodLabel, headerSelect } = useCompositionPeriod(versions);

  return (
    <figure style={{ margin: 0 }}>
      <figcaption style={{ marginBottom: 8 }}>{label}</figcaption>
      <Card
        {...props}
        data={totalPeriod ? { ...data, period: periodLabel } : data}
        periodLabel={periodLabel}
        headerSelect={headerSelect}
        action={{ label: 'Подробнее', onClick: showTemplateAction }}
      />
    </figure>
  );
}

export function CompositionShowcase<Props extends object>({
  card,
  examples,
  totalPeriod = false,
}: {
  card: Card<Props>;
  examples: ReadonlyArray<CompositionExample<Props>>;
  totalPeriod?: boolean;
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {examples.map((example) => (
        <CompositionShowcaseItem
          key={example.label}
          card={card}
          example={example}
          totalPeriod={totalPeriod}
        />
      ))}
    </div>
  );
}
