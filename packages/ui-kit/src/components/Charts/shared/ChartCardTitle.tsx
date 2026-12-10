import type { ChartCardBaseProps } from '@ui-kit/components/Charts/model/cardBaseProps';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import styled from 'styled-components';

const TitleSlot = styled.div`
  flex: 1;
  min-width: 0;

  h3,
  h4 {
    width: 100%;
    min-width: 0;
    margin: 0;
    letter-spacing: normal;
    overflow-wrap: anywhere;
  }
`;

interface ChartCardTitleProps
  extends Pick<ChartCardBaseProps, 'titleLines' | 'titleTooltipProps'> {
  title: string;
  fullTitle?: string;
  id?: string;
  level?: 3 | 4;
  compact?: boolean;
}

export function ChartCardTitle({
  title,
  fullTitle = title,
  id,
  level = 4,
  compact = false,
  titleLines = 2,
  titleTooltipProps,
}: ChartCardTitleProps) {
  const { text = fullTitle, ...tooltipProps } = titleTooltipProps ?? {};
  const lines =
    Number.isInteger(titleLines) && titleLines >= 1 ? titleLines : 2;

  return (
    <TitleSlot>
      <TypographyWithAutoTooltip
        as={level === 3 ? 'h3' : 'h4'}
        id={id}
        variant={compact ? 'BodyS' : 'BodyM'}
        bold
        lines={lines}
        tooltipText={text}
        tooltipProps={{
          ...tooltipProps,
          maxWidth: 'min(320px, calc(100vw - 24px))',
        }}
      >
        {title}
      </TypographyWithAutoTooltip>
    </TitleSlot>
  );
}
