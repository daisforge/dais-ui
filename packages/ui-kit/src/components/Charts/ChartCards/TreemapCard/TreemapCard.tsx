import {
  formatShare,
  mutedPartColor,
  partLabel,
  prepareParts,
  visibleParts,
} from '@ui-kit/components/Charts/model/composition/parts';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import { CardSkeletonBlock } from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
import {
  CompositionCardFrame,
  CompositionCardStateFrame,
  partInteractions,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardFrame';
import {
  chartBodyHeight,
  CompositionArrow,
  Empty,
} from '@ui-kit/components/Charts/shared/CompositionCard/styled';
import {
  Caption,
  Columns,
  Note,
  Totals,
  Value,
  wideCompositionPlotWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { useCompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { s } from '@ui-kit/constants';
import { dataArctic, dataBlue, dataOrchid, dataYellow } from '@ui-kit/tokens';
import {
  forwardRef,
  type NamedExoticComponent,
  type RefAttributes,
  useMemo,
} from 'react';
import { Treemap, type TreemapNode } from 'recharts';

import { cls } from './classNames';
import { Plot, SkeletonMosaic, SkeletonTile, TileButton } from './styled';
import type { TreemapCardInputProps, TreemapCardProps } from './types';

const palette = [dataBlue, dataOrchid, dataArctic, dataYellow];
const tileGap = 3;

export const TreemapCard: NamedExoticComponent<
  TreemapCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, TreemapCardInputProps>((props, ref) => {
  if (isChartCardPending(props)) {
    const {
      className,
      data,
      headerSelect,
      periodLabel,
      cardRadius,
      accent,
      cardGlow,
      loadState,
      onRetry,
    } = props;

    return (
      <CompositionCardStateFrame
        className={[cls.root, className].filter(Boolean).join(' ')}
        size="m"
        cardRadius={cardRadius}
        accent={accent}
        cardGlow={cardGlow}
        hasPeriod={Boolean(headerSelect || (periodLabel ?? data?.period))}
        loadState={loadState}
        onRetry={onRetry}
        ref={ref}
      >
        <Columns>
          <SkeletonMosaic data-chart-placeholder="treemap">
            <SkeletonTile width="100%" height="100%" $area="a" />
            <SkeletonTile width="100%" height="100%" $area="b" />
            <SkeletonTile width="100%" height="100%" $area="c" />
          </SkeletonMosaic>
          <Totals data-chart-placeholder="total">
            <CardSkeletonBlock width="72%" height={s.x20} />
          </Totals>
        </Columns>
      </CompositionCardStateFrame>
    );
  }

  return <ReadyTreemapCard {...props} ref={ref} />;
});

TreemapCard.displayName = 'TreemapCard';

const ReadyTreemapCard = forwardRef<HTMLElement, TreemapCardProps>(
  (
    {
      data,
      periodLabel,
      headerSelect,
      action,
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
    // Доли сохраняют геометрию даже при переполнении суммы исходных значений.
    const tree = useMemo(
      () => parts.map(({ fraction }) => ({ fraction })),
      [parts],
    );
    const selection = useCompositionSelection(parts, initialSelection);
    const { active, pinnedKey } = selection;
    const total = parts.reduce((sum, part) => sum + part.value, 0);
    const { unit, previousTotal, comparisonLabel } = data;
    const selectedPeriod = headerSelect?.options.find(
      ({ value }) => value === headerSelect.value,
    )?.label;
    const period = periodLabel ?? selectedPeriod ?? data.period;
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

    const tile = ({ depth, index, x, y, width, height }: TreemapNode) => {
      const part = parts[index];
      if (depth !== 1 || !part) return <g />;
      const tileWidth = Math.max(1, width - tileGap);
      const tileHeight = Math.max(1, height - tileGap);
      const dimmed = active !== undefined && active.key !== part.key;
      return (
        <foreignObject
          x={x + (width - tileWidth) / 2}
          y={y + (height - tileHeight) / 2}
          width={tileWidth}
          height={tileHeight}
        >
          <TileButton
            type="button"
            title={part.members?.join(', ') ?? part.name}
            aria-label={partLabel(part, digits, unit, valueDigits)}
            aria-pressed={pinnedKey === part.key}
            $color={dimmed ? mutedPartColor(part.color) : part.color}
            $muted={dimmed || part.members !== undefined}
            {...partInteractions(selection, part.key)}
          >
            {tileWidth >= 48 && tileHeight >= 42 && <span>{part.name}</span>}
            {tileWidth >= 38 && tileHeight >= 22 && (
              <b>{formatShare(part.share, digits)}</b>
            )}
          </TileButton>
        </foreignObject>
      );
    };

    return (
      <CompositionCardFrame
        ref={ref}
        className={[cls.root, className].filter(Boolean).join(' ')}
        title={data.title}
        size="m"
        cardRadius={cardRadius}
        accent={accent}
        cardGlow={cardGlow}
        period={periodLabel ?? data.period}
        headerSelect={headerSelect}
      >
        <Columns>
          <Plot>
            {parts.length > 0 ? (
              <Treemap
                width={wideCompositionPlotWidth}
                height={chartBodyHeight}
                data={tree}
                dataKey="fraction"
                aspectRatio={1.2}
                content={tile}
                isAnimationActive={false}
              />
            ) : (
              <Empty role="status">Нет данных</Empty>
            )}
          </Plot>
          <Totals>
            <Caption>
              {active?.name ?? (period ? `Всего ${period}` : 'Всего')}
            </Caption>
            <Value $wide $percent={Boolean(unit?.startsWith('%'))}>
              {formatNumber(active?.value ?? total, valueDigits)}
              {unit && <small>{unit}</small>}
            </Value>
            {active ? (
              <>
                <Caption>
                  <b>{formatShare(active.share, digits)}</b> от итога
                </Caption>
                <Note>
                  из {withUnit(formatNumber(total, valueDigits), unit ?? '')}
                </Note>
              </>
            ) : (
              comparison && <Caption>{comparison}</Caption>
            )}
          </Totals>
        </Columns>
        <CompositionArrow action={action} />
      </CompositionCardFrame>
    );
  },
);
