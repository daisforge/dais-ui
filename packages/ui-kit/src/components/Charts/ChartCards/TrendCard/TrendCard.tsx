import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import { ChartCardState } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';

import { PairCard } from './pairStyled';
import { Card } from './styled';
import type { TrendCardInputProps } from './types';
import { TrendCardSkeleton } from './ui/TrendCardSkeleton';
import { BaselineChangeCard } from './variants/BaselineChangeCard';
import { EndLabelsCard } from './variants/EndLabelsCard';
import { ForecastCard } from './variants/ForecastCard';
import { RangeScaleCard } from './variants/RangeScaleCard';
import { TrendPairCard } from './variants/TrendPairCard';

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
