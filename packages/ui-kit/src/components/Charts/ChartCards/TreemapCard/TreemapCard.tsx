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
import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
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
  wideTotalsWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/summaryStyled';
import { useCompositionParts } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionParts';
import { useCompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import { useTextWidth } from '@ui-kit/components/Charts/shared/useTextWidth';
import {
  differenceUnit,
  formatNumber,
  formatSigned,
  withNonBreakingSpaces,
  withUnit,
} from '@ui-kit/components/Charts/utils/numberFormat';
import { s } from '@ui-kit/constants';
import {
  type ComponentProps,
  type FocusEvent,
  forwardRef,
  type MouseEvent,
  type NamedExoticComponent,
  type ReactNode,
  type RefAttributes,
  useMemo,
  useRef,
} from 'react';
import { Treemap, type TreemapNode } from 'recharts';

import { cls } from './classNames';
import {
  Plot,
  SkeletonMosaic,
  SkeletonTile,
  TileButton,
  TileName,
  TileRow,
} from './styled';
import type { TreemapCardInputProps, TreemapCardProps } from './types';

const tileGap = 3;

/**
 * Название для переноса по словам. Короткий предлог или союз держится
 * за следующее слово, пока пара помещается в ширину плитки, иначе пара
 * разрывается. Если и отдельное слово не помещается, возвращает undefined.
 */
function tileWords(
  name: string,
  fit: (word: string) => boolean,
): string | undefined {
  const words = withNonBreakingSpaces(name)
    .split(' ')
    .flatMap((token) => (fit(token) ? [token] : token.split('\u00a0')));
  return words.every(fit) ? words.join(' ') : undefined;
}

function TileLabel({
  text,
  lines,
  tooltip,
}: {
  text: string;
  lines: number;
  tooltip: string;
}) {
  const popup = useChartTextTooltip<HTMLSpanElement>(tooltip, { lines });
  return (
    <TileName
      ref={popup.ref}
      $lines={lines}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
    >
      {text}
      {popup.tooltip}
    </TileName>
  );
}
function GroupedTileButton({
  tooltip,
  children,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...props
}: ComponentProps<typeof TileButton> & { tooltip: string }) {
  const popup = useChartTextTooltip<HTMLButtonElement>(tooltip, {
    always: true,
  });
  return (
    <TileButton
      {...props}
      ref={popup.ref}
      onMouseEnter={(event: MouseEvent<HTMLButtonElement>) => {
        onMouseEnter?.(event);
        popup.onMouseEnter();
      }}
      onMouseLeave={(event: MouseEvent<HTMLButtonElement>) => {
        onMouseLeave?.(event);
        popup.onMouseLeave();
      }}
      onFocus={(event: FocusEvent<HTMLButtonElement>) => {
        onFocus?.(event);
        popup.onMouseEnter();
      }}
      onBlur={(event: FocusEvent<HTMLButtonElement>) => {
        onBlur?.(event);
        popup.onMouseLeave();
      }}
    >
      {children}
      {popup.tooltip}
    </TileButton>
  );
}

/** Строка текста плитки, отступы плитки по вертикали и горизонтали, px. */
const tileLine = 18;
const tilePaddingY = 6;
const tilePaddingX = 8;
/** Уже этой ширины название не помещается даже коротким началом с многоточием. */
const minNameTileWidth = 48;
/** Ширина плитки, при которой название и доля встают в одну строку. */
const minRowTileWidth = 88;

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

function useTreemapPlotWidth() {
  return Math.max(1, useCompositionBodyWidth() - wideTotalsWidth);
}

function TreemapSkeletonMosaic() {
  const plotWidth = useTreemapPlotWidth();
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
  const plotWidth = useTreemapPlotWidth();
  const plotHeight = useCompositionBodyHeight();
  const plot = useRef<HTMLDivElement>(null);
  const textWidth = useTextWidth(plot);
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
    const share = tileWidth >= 38 && tileHeight >= 22 && (
      <b>{formatShare(part.share, digits)}</b>
    );
    const textHeight = tileHeight - tilePaddingY * 2;
    const nameLines = Math.floor(
      (textHeight - (share ? tileLine : 0)) / tileLine,
    );
    const words = tileWords(
      part.name,
      (word) => textWidth(word) <= tileWidth - tilePaddingX * 2,
    );
    const name = (lines: number) => {
      // Название переносится только по словам: если слово не помещается
      // в ширину, название остаётся одной строкой с многоточием.
      const text =
        words && lines > 1 ? words : withNonBreakingSpaces(part.name);
      return part.members ? (
        <TileName $lines={lines}>{text}</TileName>
      ) : (
        <TileLabel text={text} lines={lines} tooltip={part.name} />
      );
    };
    let content: ReactNode = share;
    if (tileWidth >= minNameTileWidth && nameLines >= 1) {
      content = (
        <>
          {name(words ? nameLines : 1)}
          {share}
        </>
      );
    } else if (tileWidth >= minRowTileWidth && textHeight >= tileLine) {
      // Невысокой плитке хватает места на одну строку: название рядом с долей.
      content = (
        <TileRow>
          {name(1)}
          {share}
        </TileRow>
      );
    }
    const buttonProps = {
      type: 'button',
      'aria-label': partLabel(part, digits, unit, valueDigits),
      'aria-pressed': pinnedKey === part.key,
      $color: dimmed ? mutedPartColor(part.color) : part.color,
      $muted: dimmed || part.members !== undefined,
      ...partInteractions(selection, part.key, { hover: true }),
    } as const;

    return (
      <foreignObject
        x={x + (width - tileWidth) / 2}
        y={y + (height - tileHeight) / 2}
        width={tileWidth}
        height={tileHeight}
      >
        {part.members ? (
          <GroupedTileButton {...buttonProps} tooltip={partTooltip(part)}>
            {content}
          </GroupedTileButton>
        ) : (
          <TileButton {...buttonProps}>{content}</TileButton>
        )}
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
        <Plot ref={plot} $width={plotWidth} $height={plotHeight}>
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
