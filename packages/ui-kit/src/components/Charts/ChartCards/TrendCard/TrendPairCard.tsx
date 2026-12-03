import { dataBlue, dataOrchid } from '@ui-kit/tokens';
import {
  differenceUnit,
  relativeChange,
} from '@ui-kit/utils/chartNumberFormat';
import { useEffect, useMemo, useState } from 'react';

import { CardHeading, pairCardChartHeight } from './CardLayout';
import { formatNumber, formatSigned, withUnitText } from './format';
import { PairCard, SeriesDot } from './pairStyled';
import { Corner, EmptyPlot } from './styled';
import { finite, TrendLineChart } from './TrendLineChart';
import type { TrendCardProps, TrendCardSize } from './types';

type TrendPairCardProps = Extract<TrendCardProps, { variant: 'pair' }>;

const seriesKeys = [
  { key: 'first', at: 0, defaultColor: dataBlue },
  { key: 'second', at: 1, defaultColor: dataOrchid },
] as const;

function roundToTenth(value: number) {
  return Math.abs(value) <= Number.MAX_VALUE / 10
    ? Math.round(value * 10) / 10
    : value;
}

function readout(
  value: number | null,
  base: number | null,
  baseLabel: string,
  unit: string,
  size: TrendCardSize,
  valueDigits: number | undefined,
) {
  if (value === null) return { primary: '—', status: 'Нет значения' };
  const current = formatNumber(value, valueDigits);
  if (base === null)
    return { primary: current, primaryUnit: unit, status: 'Нет базы' };
  const delta = value - base;
  if (!Number.isFinite(delta))
    return {
      primary: current,
      primaryUnit: unit,
      status: 'Разница недоступна',
    };

  const absolute = formatSigned(
    valueDigits === undefined ? roundToTenth(delta) : delta,
    valueDigits,
  );
  const deltaUnit = differenceUnit(unit);
  const detail = withUnitText(absolute, deltaUnit);
  const percent = relativeChange(delta, base);
  const relative =
    percent === null ? null : `${formatSigned(roundToTenth(percent))}%`;
  const tone = delta >= 0 ? 'positive' : 'negative';
  const unavailable = base === 0 ? 'Нулевая база' : 'Процент недоступен';

  if (size === 'l') {
    return {
      primary: current,
      primaryUnit: unit,
      status: relative === null ? detail : `${relative} · ${detail}`,
      context: relative === null ? ` · ${unavailable}` : '',
      detailTone: delta === 0 ? undefined : tone,
    };
  }

  const context = baseLabel ? ` с\u00a0${baseLabel}` : '';
  if (relative === null) {
    return {
      primary: absolute,
      primaryUnit: deltaUnit,
      status: unavailable,
      title: detail + context,
      primaryTone: tone,
    };
  }

  return {
    primary: relative,
    status: detail,
    context,
    detailTone: tone,
  };
}

export function TrendPairCard({
  data,
  size = 's',
  headerSelect,
  periodLabel,
  action,
  cardRadius,
  accent,
  cardGlow,
  valueDigits,
  appearance,
  motion,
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
      seriesKeys.map(({ key, at, defaultColor }) => ({
        key,
        label: data.series[at].name,
        color: data.series[at].color ?? defaultColor,
      })),
    [data.series],
  );
  const hoverIndex =
    hoveredId === undefined ? undefined : indexById.get(hoveredId);
  const pinIndex = pinnedId === undefined ? undefined : indexById.get(pinnedId);
  const selectedIndex = hoverIndex ?? pinIndex ?? rows.length - 1;
  const selected = rows[selectedIndex];
  const baseline = rows[0];
  const title = size === 's' ? data.shortTitle ?? data.title : data.title;

  return (
    <PairCard
      $size={size}
      $radius={cardRadius}
      $accent={accent}
      $glow={cardGlow}
      $hasPeriodSelect={headerSelect !== undefined}
      data-slot={size}
      aria-label={data.title}
    >
      <CardHeading
        title={title}
        fullTitle={data.title}
        period={periodLabel ?? data.period}
        headerSelect={headerSelect}
      />
      <div className="trend-pair-body">
        <div className="trend-pair-plot">
          {selected ? (
            <TrendLineChart
              title={data.title}
              data={rows}
              categoryKey="dateLabel"
              series={series}
              height={pairCardChartHeight[size]}
              appearance={{
                ...appearance,
                stroke: appearance?.stroke ?? 2,
                curve: appearance?.curve ?? 'straight',
                fill: 0,
                ticks: 'skip',
              }}
              motion={motion}
              tickEvery={
                rows.length > 5 ? Math.ceil(rows.length / 5) : undefined
              }
              selectedIndex={selectedIndex}
              onHover={(index) =>
                setHoveredId(
                  index === undefined ? undefined : rows[index]?.pointId,
                )
              }
              onSelect={(index) => setPinnedId(rows[index]?.pointId)}
              tail
            />
          ) : (
            <EmptyPlot $height={pairCardChartHeight[size]}>
              Нет данных
            </EmptyPlot>
          )}
        </div>
        <div className="trend-pair-readout">
          {selected && (
            <div className="trend-pair-readout-head">
              <div className="trend-pair-period" title={selected.dateLabel}>
                {selected.dateLabel}
              </div>
              {size === 'l' && baseline?.dateLabel && (
                <div
                  className="trend-pair-baseline"
                  title={`Изменение с ${baseline.dateLabel}`}
                >
                  Изменение с&nbsp;{baseline.dateLabel}
                </div>
              )}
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
                context = '',
                detailTone,
              } = readout(
                selected?.[key] ?? null,
                baseline?.[key] ?? null,
                baseline?.dateLabel ?? '',
                data.unit,
                size,
                valueDigits,
              );
              return (
                <div className="trend-pair-series" key={key}>
                  <div className="trend-pair-series-name" title={label}>
                    <SeriesDot aria-hidden="true" $color={color} />
                    <span>{label}</span>
                  </div>
                  <div
                    className="trend-pair-value"
                    data-tone={primaryTone}
                    title={title ?? withUnitText(primary, primaryUnit)}
                  >
                    <span>{primary}</span>
                    {primaryUnit && (
                      <small>{withUnitText('', primaryUnit)}</small>
                    )}
                  </div>
                  <div className="trend-pair-detail" title={status + context}>
                    <span data-tone={detailTone}>{status}</span>
                    {size !== 's' && context}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="trend-pair-open">
          <Corner action={action} />
        </div>
      </div>
    </PairCard>
  );
}
