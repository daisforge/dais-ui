import { templatePalette } from '@ui-kit/components/Charts/constants/templatePalette';
import { TruncatedText } from '@ui-kit/components/Charts/shared/ChartText/TruncatedText';
import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
import { finite } from '@ui-kit/components/Charts/utils/finiteValue';
import { dataBlue } from '@ui-kit/tokens';
import { useEffect, useMemo, useState } from 'react';

import { getPairDigits, getPairReadout } from '../model/pairReadout';
import styles from '../TrendCard.module.css';
import type { TrendCardProps } from '../types';
import { Corner, pairCardChartHeight } from '../ui/CardLayout';
import { EmptyPlot } from '../ui/PlotFrame';
import { TrendLineChart } from '../ui/TrendLineChart';
import {
  formatNumber,
  periodHeading,
  sinceLabel,
  withUnitText,
} from '../utils/format';

type TrendPairCardProps = Extract<TrendCardProps, { variant: 'pair' }>;

/** Строка изменения под значением: цветная разница, обрезка с подсказкой ДС. */
function PairDetail({ status, tone }: { status: string; tone?: string }) {
  const popup = useChartTextTooltip<HTMLDivElement>(status);
  return (
    <div
      className="trend-pair-detail"
      ref={popup.ref}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
    >
      <span data-tone={tone}>{status}</span>
      {popup.tooltip}
    </div>
  );
}

type CssVariables = Record<`--${string}`, string>;

const seriesDotStyle = (color: string): CssVariables => ({
  '--trend-series-color': color,
});

const seriesKeys = [
  { key: 'first', at: 0 },
  { key: 'second', at: 1 },
] as const;

export function TrendPairCard({
  data,
  size = 's',
  action,
  valueDigits,
  better,
}: TrendPairCardProps) {
  const [hoveredId, setHoveredId] = useState<string>();
  const [pinnedId, setPinnedId] = useState<string>();
  const { rows, indexById } = useMemo(() => {
    const indexById = new Map<string, number>();
    const rows = data.points.map((point, index) => {
      indexById.set(point.id, index);
      return {
        pointId: point.id,
        dateLabel: point.label,
        first: finite(point.values[0]),
        second: finite(point.values[1]),
      };
    });
    return { rows, indexById };
  }, [data.points]);

  useEffect(() => {
    setHoveredId((id) =>
      id !== undefined && indexById.has(id) ? id : undefined,
    );
    setPinnedId((id) =>
      id !== undefined && indexById.has(id) ? id : undefined,
    );
  }, [indexById]);

  const series = useMemo(
    () =>
      seriesKeys.map(({ key, at }) => ({
        key,
        label: data.series[at].name,
        color: templatePalette[at] ?? dataBlue,
      })),
    [data.series],
  );
  const hoverIndex =
    hoveredId === undefined ? undefined : indexById.get(hoveredId);
  const pinIndex = pinnedId === undefined ? undefined : indexById.get(pinnedId);
  const selectedIndex = hoverIndex ?? pinIndex ?? rows.length - 1;
  const selected = rows[selectedIndex];
  const baseline = rows[0];
  // Период и база одной строкой над обоими рядами: подпись общая, а не к левому ряду
  const heading =
    selected &&
    [
      periodHeading(selected.dateLabel, data.year),
      baseline && baseline !== selected
        ? `изменение с\u00a0${sinceLabel(baseline.dateLabel, data.year)}`
        : '',
    ]
      .filter(Boolean)
      .join(', ');
  const digits = getPairDigits(
    seriesKeys.map(({ key }) => [
      selected?.[key] ?? null,
      baseline?.[key] ?? null,
    ]),
  );

  return (
    <div className="trend-pair-body">
      <div className="trend-pair-plot">
        {selected ? (
          <TrendLineChart
            title={data.title}
            data={rows}
            categoryKey="dateLabel"
            series={series}
            height={pairCardChartHeight[size]}
            lineWidth={2}
            fill={0}
            tickEvery={rows.length > 5 ? Math.ceil(rows.length / 5) : undefined}
            selectedIndex={selectedIndex}
            selectionText={[
              selected.dateLabel,
              ...series.map(({ key, label }) => {
                const value = selected[key];
                return `${label}, ${
                  value === null
                    ? 'нет значения'
                    : withUnitText(formatNumber(value, valueDigits), data.unit)
                }`;
              }),
            ].join(', ')}
            onHover={(index) =>
              setHoveredId(
                index === undefined ? undefined : rows[index]?.pointId,
              )
            }
            onSelect={(index) => setPinnedId(rows[index]?.pointId)}
            tail
          />
        ) : (
          <EmptyPlot height={pairCardChartHeight[size]}>Нет данных</EmptyPlot>
        )}
      </div>
      <div className="trend-pair-readout">
        {heading && (
          <div className="trend-pair-readout-head">
            <TruncatedText
              as="div"
              className="trend-pair-period"
              text={heading}
              lines={size === 'm' ? 2 : 1}
            />
          </div>
        )}
        <div className="trend-pair-series-list">
          {series.map(({ key, label, color }) => {
            const {
              primary,
              primaryUnit,
              primaryTone,
              status,
              title,
              detailTone,
            } = getPairReadout(
              selected?.[key] ?? null,
              baseline?.[key] ?? null,
              baseline?.dateLabel ?? '',
              data.unit,
              valueDigits,
              better,
              digits,
            );
            return (
              <div className="trend-pair-series" key={key}>
                <div className="trend-pair-series-name">
                  <span
                    className={styles.seriesDot}
                    aria-hidden="true"
                    style={seriesDotStyle(color)}
                  />
                  <TruncatedText text={label} />
                </div>
                <div className="trend-pair-value" data-tone={primaryTone}>
                  <TruncatedText
                    text={primary}
                    tooltip={title ?? withUnitText(primary, primaryUnit)}
                  />
                  {primaryUnit && (
                    <TruncatedText
                      as="small"
                      text={withUnitText('', primaryUnit)}
                    />
                  )}
                </div>
                <PairDetail status={status} tone={detailTone} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="trend-pair-open">
        <Corner action={action} />
      </div>
    </div>
  );
}
