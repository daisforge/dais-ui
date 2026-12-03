import {
  formatShare,
  mutedPartColor,
  partLabel,
  prepareParts,
} from '@ui-kit/components/Charts/model/composition/parts';
import { isChartCardPending } from '@ui-kit/components/Charts/model/isChartCardPending';
import {
  CompositionCardFrame,
  CompositionCardStateFrame,
  partInteractions,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardFrame';
import {
  CompositionArrow,
  compositionWidths,
  Empty,
  PartDot,
} from '@ui-kit/components/Charts/shared/CompositionCard/styled';
import { useCompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import { formatNumber } from '@ui-kit/components/Charts/utils/numberFormat';
import {
  dataArctic,
  dataArcticMinor,
  dataBlue,
  dataBlueMild,
  dataBlueMinor,
  dataElectricBlue,
  dataElectricBlueMinor,
  dataFuchsia,
  dataFuchsiaMinor,
  dataGreen,
  dataGreenMinor,
  dataMalachite,
  dataMalachiteMinor,
  dataOrange,
  dataOrangeMinor,
  dataOrchid,
  dataOrchidMinor,
  dataPink,
  dataRed,
  dataRedMinor,
  dataSpring,
  dataYellow,
  dataYellowDark,
  dataYellowMinor,
} from '@ui-kit/tokens';
import {
  forwardRef,
  type NamedExoticComponent,
  type RefAttributes,
  useMemo,
  useRef,
} from 'react';
import type { PieLabelRenderProps } from 'recharts';

import { cls } from './classNames';
import { resolveDonutLayout } from './layout';
import {
  Bubble,
  Caption,
  ChartBody,
  CompactHeader,
  CompactLegend,
  KeyboardButton,
  Legend,
  LegendItem,
  Name,
  Percentage,
  RowLayout,
  Share,
  Sum,
  Value,
} from './styled';
import type { DonutCardInputProps, DonutCardProps } from './types';
import { DonutCardSkeleton } from './ui/DonutCardSkeleton';
import { Ring } from './ui/Ring';
import { RingReadout } from './ui/RingReadout';
import { useTextWidth } from './utils/textWidth';

const palette = [
  dataBlue,
  dataOrchid,
  dataFuchsiaMinor,
  dataSpring,
  dataArctic,
  dataBlueMild,
  dataMalachiteMinor,
  dataYellowMinor,
  dataYellow,
  dataElectricBlue,
  dataFuchsia,
  dataOrange,
  dataMalachite,
  dataPink,
  dataBlueMinor,
  dataOrchidMinor,
  dataArcticMinor,
  dataOrangeMinor,
  dataElectricBlueMinor,
  dataRedMinor,
  dataGreenMinor,
  dataRed,
  dataYellowDark,
  dataGreen,
];

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

function labelAnchor(horizontal: number) {
  if (horizontal > 0.3) return 'start';
  if (horizontal < -0.3) return 'end';
  return 'middle';
}

const anchorOffsets = { start: 0, middle: 0.5, end: 1 };
const bubbleOffsets = { start: -4, middle: 0, end: 4 };

export const DonutCard: NamedExoticComponent<
  DonutCardInputProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, DonutCardInputProps>((props, ref) => {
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
        ring
        hasPeriod={Boolean(headerSelect || (periodLabel ?? data?.period))}
        loadState={loadState}
        onRetry={onRetry}
        ref={ref}
      >
        <DonutCardSkeleton
          data={data}
          size={size}
          layout={props.layout}
          maxParts={props.maxParts}
        />
      </CompositionCardStateFrame>
    );
  }

  return <ReadyDonutCard {...props} ref={ref} />;
});

DonutCard.displayName = 'DonutCard';

const ReadyDonutCard = forwardRef<HTMLElement, DonutCardProps>(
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
      layout,
      cardRadius,
      accent,
      cardGlow,
      className,
    },
    ref,
  ) => {
    const { compact, caps, smallList, max, chartSize, radius, thickness } =
      resolveDonutLayout({ size, layout, maxParts });
    const parts = useMemo(
      () => prepareParts(data.items, palette, max, digits),
      [data.items, digits, max],
    );
    const selection = useCompositionSelection(parts, undefined, 90);
    const { active, pinnedKey } = selection;
    const total = parts.reduce((sum, part) => sum + part.value, 0);
    const title = compact ? data.shortTitle ?? data.title : data.title;
    const body = useRef<HTMLDivElement>(null);
    const textWidth = useTextWidth(body);

    const drawLabel = ({ payload, midAngle, cx, cy }: PieLabelRenderProps) => {
      const part = parts.find(({ key }) => key === payload?.key);
      if (!part) return <g />;
      const angle = ((90 - Number(midAngle)) * Math.PI) / 180;
      const horizontal = Math.sin(angle);
      const vertical = Math.cos(angle);
      const anchor = labelAnchor(horizontal);
      const centerX = Number(cx);
      const centerY = Number(cy);
      const labelX = centerX + (radius + 7) * horizontal;
      const labelY = centerY - (radius + 10) * vertical;
      const share = formatShare(part.share, digits);
      const shareWidth = textWidth(share);
      const left = shareWidth * anchorOffsets[anchor];
      const bodyWidth = compositionWidths[size] - 32;
      const labelEdge = compact ? bodyWidth : chartSize + 12;
      const interaction = {
        onMouseEnter: () => selection.hover(part.key),
        onMouseLeave: selection.leave,
        onClick: () => selection.toggle(part.key),
      };
      const chosen = active?.key === part.key;
      const percent = part.share >= (compact ? 4 : 3) && (
        <Percentage
          x={clamp(labelX, left - 8, labelEdge - (shareWidth - left))}
          y={labelY}
          textAnchor={anchor}
          dominantBaseline="central"
          $hidden={chosen}
          {...interaction}
        >
          {share}
        </Percentage>
      );
      if (!chosen) return <g>{percent}</g>;
      const boldShareWidth = textWidth(share, 12, 600);
      const maxNameWidth = labelEdge - (compact ? 40 : 0) - boldShareWidth - 22;
      let { name } = part;
      if (textWidth(name) > maxNameWidth) {
        while (name && textWidth(`${name}…`) > maxNameWidth)
          name = name.slice(0, -1);
        name = `${name.trimEnd()}…`;
      }
      const width = textWidth(name) + boldShareWidth + 22;
      const height = 24;
      const start =
        labelX - width * anchorOffsets[anchor] + bubbleOffsets[anchor];
      const rightEdge = (y: number) =>
        compact && y + height > chartSize - 40 ? labelEdge - 40 : labelEdge;
      let y = clamp(labelY - height / 2, 0, chartSize - height);
      let x = clamp(start, 0, rightEdge(y) - width);
      if (
        Math.hypot(
          clamp(centerX, x, x + width) - centerX,
          clamp(centerY, y, y + height) - centerY,
        ) <
        radius - thickness + 2
      ) {
        y = labelY < centerY ? 0 : chartSize - height;
        x = clamp(start, 0, rightEdge(y) - width);
      }
      return (
        <g>
          {percent}
          <Bubble {...interaction}>
            <rect x={x} y={y} width={width} height={height} rx={8} />
            <text x={x + 8} y={y + 16}>
              {name}
              <tspan dx={6} fontWeight={600}>
                {share}
              </tspan>
            </text>
          </Bubble>
        </g>
      );
    };

    const centerPart = !caps && !compact ? active : undefined;
    const center = !smallList && (
      <RingReadout
        size={chartSize}
        hole={radius - thickness}
        active={centerPart}
        total={total}
        unit={data.unit}
        digits={digits}
        valueDigits={valueDigits}
        measure={textWidth}
      />
    );
    const ring = (
      <Ring
        parts={parts}
        size={chartSize}
        radius={radius}
        thickness={thickness}
        spacing={smallList ? 3 : 4}
        selection={selection}
        center={center}
        label={caps ? drawLabel : undefined}
      />
    );
    const compactShareWidth = smallList
      ? Math.max(
          0,
          ...parts.map((part) =>
            textWidth(formatShare(part.share, digits), 14, 600),
          ),
        ) + 2
      : undefined;
    const percentUnit = data.unit?.trim() === '%' ? '%' : '';
    const legend = () =>
      parts.map((part) => {
        const chosen = active?.key === part.key;
        const name = (
          <Name $active={chosen} $compact={compact}>
            {part.name}
          </Name>
        );
        const share = (
          <Share $width={compactShareWidth}>
            {formatShare(part.share, digits)}
          </Share>
        );
        return (
          <LegendItem
            key={part.key}
            type="button"
            title={part.members?.join(', ') ?? part.name}
            aria-label={partLabel(part, digits, data.unit, valueDigits)}
            aria-pressed={pinnedKey === part.key}
            $active={chosen}
            $sums={!compact && !caps}
            $compact={compact}
            {...partInteractions(selection, part.key)}
          >
            <PartDot
              $color={
                active && !chosen ? mutedPartColor(part.color) : part.color
              }
            />
            {compact ? (
              <>
                {share}
                {name}
              </>
            ) : (
              <>
                {name}
                {share}
              </>
            )}
            {!compact && !caps && (
              <Sum>
                {formatNumber(part.value, valueDigits)}
                {percentUnit}
              </Sum>
            )}
          </LegendItem>
        );
      });

    const hasParts = parts.length > 0;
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
        ring
      >
        <ChartBody ref={body}>
          {!hasParts && <Empty role="status">Нет данных для отображения</Empty>}
          {hasParts && !compact && (
            <RowLayout $gap={caps ? 16 : 20}>
              {ring}
              <Legend
                $top={
                  caps
                    ? Math.max(
                        0,
                        Math.min(
                          (chartSize - parts.length * 20) / 2,
                          chartSize - 36 - parts.length * 20,
                        ),
                      )
                    : undefined
                }
                $bottom={
                  caps
                    ? undefined
                    : Math.max(0, parts.length * 22 + 72 - chartSize)
                }
              >
                {legend()}
              </Legend>
            </RowLayout>
          )}
          {hasParts && compact && caps && (
            <>
              {ring}
              {parts.map((part) => (
                <KeyboardButton
                  type="button"
                  key={part.key}
                  aria-pressed={pinnedKey === part.key}
                  {...partInteractions(selection, part.key)}
                >
                  {partLabel(part, digits, data.unit, valueDigits)}
                </KeyboardButton>
              ))}
            </>
          )}
          {hasParts && smallList && (
            <>
              <CompactHeader>
                {ring}
                <div>
                  <Caption>Всего</Caption>
                  <Value>
                    {formatNumber(total, valueDigits)}
                    {percentUnit}
                  </Value>
                  {data.unit && !percentUnit && <Caption>{data.unit}</Caption>}
                </div>
              </CompactHeader>
              <CompactLegend>{legend()}</CompactLegend>
            </>
          )}
          {hasParts && <CompositionArrow action={action} />}
        </ChartBody>
      </CompositionCardFrame>
    );
  },
);
