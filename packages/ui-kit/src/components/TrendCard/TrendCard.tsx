import { BaselineChangeCard } from './BaselineChangeCard';
import { EndLabelsCard } from './EndLabelsCard';
import { ForecastCard } from './ForecastCard';
import { RangeScaleCard } from './RangeScaleCard';
import { TrendPairCard } from './TrendPairCard';
import type { TrendCardProps } from './types';

export function TrendCard(props: TrendCardProps) {
  const { variant } = props;
  switch (variant) {
    case 'pair':
      return <TrendPairCard {...props} />;
    case 'ends':
      return <EndLabelsCard {...props} />;
    case 'forecast':
      return <ForecastCard {...props} />;
    case 'change':
      return <BaselineChangeCard {...props} />;
    case 'scale':
      return <RangeScaleCard {...props} />;
  }
}
