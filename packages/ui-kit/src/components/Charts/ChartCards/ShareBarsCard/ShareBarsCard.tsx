import {
  formatShare,
  mutedPartColor,
  partLabel,
  prepareParts,
  visibleParts,
} from '@ui-kit/components/Charts/model/composition/parts';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import {
  CompositionCardFrame,
  CompositionCardStateFrame,
  partInteractions,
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
} from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { useCompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import {
  dataArctic,
  dataBlue,
  dataElectricBlue,
  dataFuchsia,
  dataOrange,
  dataOrchid,
  dataYellow,
} from '@ui-kit/tokens';
import {
  forwardRef,
  type NamedExoticComponent,
  type RefAttributes,
  useMemo,
} from 'react';

import { cls } from './classNames';
import { ActiveNote, Body, ChartColumn, Dot, Dots, Name } from './styled';
import type { ShareBarsCardInputProps, ShareBarsCardProps } from './types';
import { ShareBarsCardSkeleton } from './ui/ShareBarsCardSkeleton';
import { ShareList, ShareStrip } from './ui/ShareBarsPlots';

const palette = [
  dataBlue,
  dataOrchid,
  dataArctic,
  dataYellow,
  dataElectricBlue,
  dataFuchsia,
  dataOrange,
];

export const ShareBarsCard: NamedExoticComponent<
  ShareBarsCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, ShareBarsCardInputProps>((props, ref) => {
  if (isChartCardPending(props)) {
    const {
      className,
      data,
      headerSelect,
      periodLabel,
      size = 's',
      cardRadius,
      accent,
      cardGlow,
      loadState,
      onRetry,
    } = props;
    return (
      <CompositionCardStateFrame
        className={[cls.root, className].filter(Boolean).join(' ')}
        size={size}
        cardRadius={cardRadius}
        accent={accent}
        cardGlow={cardGlow}
        hasPeriod={Boolean(headerSelect || (periodLabel ?? data?.period))}
        loadState={loadState}
        onRetry={onRetry}
        ref={ref}
      >
        <ShareBarsCardSkeleton
          data={data}
          size={size}
          maxParts={props.maxParts}
        />
      </CompositionCardStateFrame>
    );
  }

  return <ReadyShareBarsCard {...props} ref={ref} />;
});

ShareBarsCard.displayName = 'ShareBarsCard';

const ReadyShareBarsCard = forwardRef<HTMLElement, ShareBarsCardProps>(
  (
    {
      data,
      periodLabel,
      headerSelect,
      action,
      size = 's',
      digits = 0,
      valueDigits,
      maxParts,
      initialSelection,
      cardRadius,
      accent,
      cardGlow,
      className,
    },
    ref,
  ) => {
    const max = visibleParts(maxParts);
    const parts = useMemo(
      () => prepareParts(data.items, palette, max, digits),
      [data.items, digits, max],
    );
    const selection = useCompositionSelection(parts, initialSelection);
    const { active, pinnedKey } = selection;
    const total = parts.reduce((sum, part) => sum + part.value, 0);
    const wide = size === 'm';
    const title = wide ? data.title : data.shortTitle ?? data.title;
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
      <CompositionCardFrame
        ref={ref}
        className={[cls.root, className].filter(Boolean).join(' ')}
        size={size}
        cardRadius={cardRadius}
        accent={accent}
        cardGlow={cardGlow}
        title={title}
        period={periodLabel ?? data.period}
        headerSelect={headerSelect}
      >
        {wide ? (
          <Columns>
            <ChartColumn>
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
      </CompositionCardFrame>
    );
  },
);
