import {
  type CompositionPart,
  formatShare,
  mutedPartColor,
  partLabel,
  partTooltip,
  visibleParts,
} from '@ui-kit/components/Charts/model/composition/parts';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import { ChartCardState } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import { TruncatedText } from '@ui-kit/components/Charts/shared/ChartText/TruncatedText';
import {
  CompositionCardFrame,
  partInteractions,
  useCompositionBodyHeight,
  useCompositionBodyWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardFrame';
import {
  CompositionArrow,
  Empty,
  PartDot,
} from '@ui-kit/components/Charts/shared/CompositionCard/styled';
import {
  Caption,
  Columns,
  Note,
  Value,
  widePlotWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { useCompositionParts } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionParts';
import { useCompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withNonBreakingSpaces,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import {
  forwardRef,
  type NamedExoticComponent,
  type RefAttributes,
} from 'react';

import { cls } from './classNames';
import {
  ActiveNote,
  Body,
  ChartColumn,
  Dot,
  Dots,
  legendColumns,
  legendRowGap,
  Name,
  rowPitch,
  WideTotals,
} from './styled';
import type { ShareBarsCardInputProps, ShareBarsCardProps } from './types';
import { ShareBarsCardSkeleton } from './ui/ShareBarsCardSkeleton';
import { ShareList, ShareStrip } from './ui/ShareBarsPlots';

export const ShareBarsCard: NamedExoticComponent<
  ShareBarsCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, ShareBarsCardInputProps>((props, ref) => {
  const {
    className,
    data,
    headerSelect,
    periodLabel,
    accent,
    size = 's',
    stretch,
  } = props;
  const pending = isChartCardPending(props);
  const parts = useCompositionParts(
    pending ? undefined : props.data.items,
    visibleParts(props.maxParts),
    props.shareDigits ?? 0,
  );
  return (
    <CompositionCardFrame
      ref={ref}
      className={[cls.root, className].filter(Boolean).join(' ')}
      size={size}
      title={size === 's' ? (data?.shortTitle ?? data?.title) : data?.title}
      fullTitle={data?.title}
      titleLines={props.titleLines}
      titleTooltipProps={props.titleTooltipProps}
      period={periodLabel ?? data?.period}
      headerSelect={headerSelect}
      accent={accent}
      loadState={props.loadState}
      stretch={stretch}
    >
      {pending ? (
        <ChartCardState loadState={props.loadState} onRetry={props.onRetry}>
          <ShareBarsCardSkeleton
            data={data}
            size={size}
            maxParts={props.maxParts}
          />
        </ChartCardState>
      ) : (
        <ReadyShareBarsCard {...props} parts={parts} />
      )}
    </CompositionCardFrame>
  );
});

ShareBarsCard.displayName = 'ShareBarsCard';

function ReadyShareBarsCard({
  data,
  action,
  size = 's',
  shareDigits: digits = 0,
  valueDigits,
  initialSelection,
  parts,
}: ShareBarsCardProps & { parts: CompositionPart[] }) {
  const selection = useCompositionSelection(parts, initialSelection);
  const { active, pinnedKey } = selection;
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const wide = size === 'm';
  const plotWidth = widePlotWidth(useCompositionBodyWidth());
  const bodyHeight = useCompositionBodyHeight();
  const pitch = rowPitch(parts.length, bodyHeight);
  // Строки полос стоят по центру по высоте. Подпись «Всего» (строка 18 px)
  // встаёт на одну линию с первой строкой: итог начинается вровень с графиком.
  const totalsOffset = Math.max(
    0,
    (bodyHeight - parts.length * pitch) / 2 + (pitch - 18) / 2,
  );
  const { unit, previousTotal, comparisonLabel } = data;
  const diff = previousTotal === undefined ? NaN : total - previousTotal;
  const comparison =
    Number.isFinite(diff) && parts.length > 0
      ? withNonBreakingSpaces(
          [
            withUnit(formatSigned(diff, valueDigits), differenceUnit(unit)),
            comparisonLabel,
          ]
            .filter(Boolean)
            .join(' '),
        )
      : null;
  const value = (
    <Value $wide={wide} $percent={Boolean(unit?.startsWith('%'))}>
      {formatNumber(wide ? total : (active?.value ?? total), valueDigits)}
      {unit && <small>{unit}</small>}
    </Value>
  );
  if (parts.length === 0) {
    // Без категорий нулевой итог ничего не сообщает: только текст, как у остальных карточек.
    return (
      <>
        <Empty role="status">Нет данных</Empty>
        <CompositionArrow action={action} />
      </>
    );
  }
  return (
    <>
      {wide ? (
        <Columns>
          <ChartColumn $width={plotWidth}>
            <ShareList
              parts={parts}
              selection={selection}
              digits={digits}
              valueDigits={valueDigits}
              unit={unit}
              pitch={pitch}
            />
          </ChartColumn>
          <WideTotals $offset={totalsOffset}>
            <Caption>Всего</Caption>
            {value}
            {comparison && <Caption>{comparison}</Caption>}
          </WideTotals>
        </Columns>
      ) : (
        <Body>
          {value}
          {active && (
            <Note>
              <ActiveNote>
                <span>{withNonBreakingSpaces(active.name)}</span>
                <b>{formatShare(active.share, digits)}</b>
              </ActiveNote>
            </Note>
          )}
          {!active && comparison && <Note>{comparison}</Note>}
          <ShareStrip parts={parts} selection={selection} />
          <Dots
            $arrow={Boolean(action)}
            $columns={legendColumns(parts.length, bodyHeight)}
            $rowGap={legendRowGap(parts.length, bodyHeight)}
          >
            {parts.map((part) => {
              const chosen = active?.key === part.key;
              return (
                <Dot
                  key={part.key}
                  type="button"
                  aria-label={partLabel(part, digits, unit, valueDigits)}
                  aria-pressed={pinnedKey === part.key}
                  $active={chosen}
                  {...partInteractions(selection, part.key)}
                >
                  <PartDot
                    $color={
                      active && !chosen
                        ? mutedPartColor(part.color)
                        : part.color
                    }
                  />
                  <TruncatedText
                    as={Name}
                    text={part.name}
                    tooltip={partTooltip(part)}
                    alwaysTooltip={Boolean(part.members)}
                  />
                  <b>{formatShare(part.share, digits)}</b>
                </Dot>
              );
            })}
          </Dots>
        </Body>
      )}
      <CompositionArrow action={action} />
    </>
  );
}
