import {
  ChartCardState,
  isChartCardPending,
} from '@ui-kit/utils/chartCardState/ChartCardState';

import { BaselineChangeCard } from './BaselineChangeCard';
import { EndLabelsCard } from './EndLabelsCard';
import { ForecastCard } from './ForecastCard';
import { PairCard } from './pairStyled';
import { RangeScaleCard } from './RangeScaleCard';
import { Card } from './styled';
import { TrendCardSkeleton } from './TrendCardSkeleton';
import { TrendPairCard } from './TrendPairCard';
import type { TrendCardInputProps } from './types';

export function TrendCard(props: TrendCardInputProps) {
  if (isChartCardPending(props)) {
    const {
      size = 's',
      variant = 'pair',
      cardRadius,
      accent,
      cardGlow,
      loadState,
      onRetry,
    } = props;
    const Frame = variant === 'pair' ? PairCard : Card;
    return (
      <Frame
        $size={size}
        $radius={cardRadius}
        $accent={accent}
        $glow={cardGlow}
        $solid={variant !== 'pair'}
        data-slot={size}
      >
        <ChartCardState loadState={loadState} onRetry={onRetry}>
          <TrendCardSkeleton {...props} />
        </ChartCardState>
      </Frame>
    );
  }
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
