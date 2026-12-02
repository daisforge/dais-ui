import type { CompositionCardData } from '@ui-kit/components/DonutCard';
import type { ComponentType } from 'react';

export type CompositionExample<Props> = {
  label: string;
  data: CompositionCardData;
  props: Props;
};

export function CompositionShowcase<Props extends object>({
  card: Card,
  examples,
}: {
  card: ComponentType<Props & { data: CompositionCardData }>;
  examples: ReadonlyArray<CompositionExample<Props>>;
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {examples.map(({ label, data, props }) => (
        <figure key={label} style={{ margin: 0 }}>
          <figcaption style={{ marginBottom: 8 }}>{label}</figcaption>
          <Card {...props} data={data} />
        </figure>
      ))}
    </div>
  );
}
