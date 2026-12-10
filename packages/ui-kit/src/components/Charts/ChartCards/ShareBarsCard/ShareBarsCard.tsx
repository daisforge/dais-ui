import {
  type CompositionPart,
  formatShare,
  mutedPartColor,
  partLabel,
  visibleParts,
} from '@ui-kit/components/Charts/model/composition/parts';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import { ChartCardState } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import {
  CompositionCardFrame,
  partInteractions,
  useCompositionBodyWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardFrame';
import {
  CompositionArrow,
  PartDot,
} from '@ui-kit/components/Charts/shared/CompositionCard/styled';
import {
  Caption,
  Columns,
  Note,
  Totals,
  Value,
  widePlotWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { useCompositionParts } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionParts';
import { useCompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import {
  forwardRef,
  type NamedExoticComponent,
  type RefAttributes,
} from 'react';

import { cls } from './classNames';
import { ActiveNote, Body, ChartColumn, Dot, Dots, Name } from './styled';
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
      title={size === 's' ? data?.shortTitle ?? data?.title : data?.title}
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
  const { unit, previousTotal, comparisonLabel } = data;
  const diff = previousTotal === undefined ? NaN : total - previousTotal;
  const comparison =
    Number.isFinite(diff) && parts.length > 0
      ? [
          withUnit(formatSigned(diff, valueDigits), differenceUnit(unit)),
          comparisonLabel,
        ]
          .filter(Boolean)
          .join(' ')
      : null;
  const value = (
    <Value $wide={wide} $percent={Boolean(unit?.startsWith('%'))}>
      {formatNumber(wide ? total : active?.value ?? total, valueDigits)}
      {unit && <small>{unit}</small>}
    </Value>
  );
  return (
    <>
      {wide ? (
        <Columns>
          <ChartColumn $width={plotWidth}>
            {parts.length > 0 ? (
              <ShareList
                parts={parts}
                selection={selection}
                digits={digits}
                valueDigits={valueDigits}
                unit={unit}
              />
            ) : (
              <Caption role="status">Нет данных</Caption>
            )}
          </ChartColumn>
          <Totals>
            <Caption>Всего{data.period && ` ${data.period}`}</Caption>
            {value}
            {comparison && <Caption>{comparison}</Caption>}
          </Totals>
        </Columns>
      ) : (
        <Body>
          {value}
          {active && (
            <Note>
              <ActiveNote>
                <span>{active.name}</span>
                <b>{formatShare(active.share, digits)}</b>
              </ActiveNote>
            </Note>
          )}
          {!active && comparison && <Note>{comparison}</Note>}
          {parts.length === 0 && <Note role="status">Нет данных</Note>}
          {parts.length > 0 && (
            <>
              <ShareStrip parts={parts} selection={selection} />
              <Dots>
                {parts.map((part) => {
                  const chosen = active?.key === part.key;
                  return (
                    <Dot
                      key={part.key}
                      type="button"
                      title={part.members?.join(', ') ?? part.name}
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
                      <Name>{part.name}</Name>
                      <b>{formatShare(part.share, digits)}</b>
                    </Dot>
                  );
                })}
              </Dots>
            </>
          )}
        </Body>
      )}
      <CompositionArrow action={action} />
    </>
  );
}
