import {
  type CompositionPart,
  formatShare,
  mutedPartColor,
  partLabel,
  partTooltip,
  visibleParts,
} from '@ui-kit/components/Charts/model/composition/parts';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import {
  CardSkeletonBlock,
  ChartCardState,
} from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState';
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
  withNonBreakingSpaces,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { s } from '@ui-kit/constants';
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

const tileGap = 3;

export const TreemapCard: NamedExoticComponent<
  TreemapCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, TreemapCardInputProps>((props, ref) => {
  const { className, data, headerSelect, periodLabel, accent, stretch } = props;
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
      size="m"
      title={data?.title}
      period={periodLabel ?? data?.period}
      headerSelect={headerSelect}
      accent={accent}
      loadState={props.loadState}
      stretch={stretch}
    >
      {pending ? (
        <ChartCardState loadState={props.loadState} onRetry={props.onRetry}>
          <Columns>
            <TreemapSkeletonMosaic />
            <Totals data-chart-placeholder="total">
              <CardSkeletonBlock width="72%" height={s.x20} />
            </Totals>
          </Columns>
        </ChartCardState>
      ) : (
        <ReadyTreemapCard {...props} parts={parts} />
      )}
    </CompositionCardFrame>
  );
});

TreemapCard.displayName = 'TreemapCard';

function TreemapSkeletonMosaic() {
  const plotWidth = widePlotWidth(useCompositionBodyWidth());
  return (
    <SkeletonMosaic data-chart-placeholder="treemap" $width={plotWidth}>
      <SkeletonTile width="100%" height="100%" $area="a" />
      <SkeletonTile width="100%" height="100%" $area="b" />
      <SkeletonTile width="100%" height="100%" $area="c" />
    </SkeletonMosaic>
  );
}

function ReadyTreemapCard({
  data,
  action,
  shareDigits: digits = 0,
  valueDigits,
  initialSelection,
  parts,
}: TreemapCardProps & { parts: CompositionPart[] }) {
  // Доли сохраняют геометрию даже при переполнении суммы исходных значений.
  const tree = useMemo(
    () => parts.map(({ fraction }) => ({ fraction })),
    [parts],
  );
  const selection = useCompositionSelection(parts, initialSelection);
  const plotWidth = widePlotWidth(useCompositionBodyWidth());
  const plotHeight = useCompositionBodyHeight();
  const { active, pinnedKey } = selection;
  const total = parts.reduce((sum, part) => sum + part.value, 0);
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
          aria-label={partLabel(part, digits, unit, valueDigits)}
          aria-pressed={pinnedKey === part.key}
          $color={dimmed ? mutedPartColor(part.color) : part.color}
          $muted={dimmed || part.members !== undefined}
          {...partInteractions(selection, part.key, { hover: true })}
        >
          {tileWidth >= 48 && tileHeight >= 42 && (
            <TruncatedText
              text={part.name}
              tooltip={partTooltip(part)}
              alwaysTooltip={Boolean(part.members)}
            />
          )}
          {tileWidth >= 38 && tileHeight >= 22 && (
            <b>{formatShare(part.share, digits)}</b>
          )}
        </TileButton>
      </foreignObject>
    );
  };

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
      <Columns>
        <Plot $width={plotWidth} $height={plotHeight}>
          <Treemap
            width={plotWidth}
            height={plotHeight}
            data={tree}
            dataKey="fraction"
            aspectRatio={1.2}
            content={tile}
            isAnimationActive={false}
          />
        </Plot>
        <Totals>
          {/* Период уже в бейдже шапки, в итоге его не повторяем. */}
          <Caption>{active?.name ?? 'Всего'}</Caption>
          <Value $wide $percent={Boolean(unit?.startsWith('%'))}>
            {formatNumber(active?.value ?? total, valueDigits)}
            {unit && <small>{unit}</small>}
          </Value>
          {active ? (
            <>
              <Caption>
                <b>{formatShare(active.share, digits)}</b> от{'\u00a0'}итога
              </Caption>
              <Note>
                из{'\u00a0'}
                {withUnit(formatNumber(total, valueDigits), unit ?? '')}
              </Note>
            </>
          ) : (
            comparison && <Caption>{comparison}</Caption>
          )}
        </Totals>
      </Columns>
      <CompositionArrow action={action} />
    </>
  );
}
