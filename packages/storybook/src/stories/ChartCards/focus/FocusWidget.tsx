import {
  AreaPlanCard,
  type AreaPlanCardSize,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import {
  KpiCard,
  type KpiCardProps,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { PeriodPlanCard } from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import { ShareBarsCard } from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import { TrendCard } from '@ui-kit/components/Charts/ChartCards/TrendCard';
import { useState } from 'react';

import { areaDemoData, areaPreviousData } from '../../AreaPlanCard/data';
import {
  compositionScenarios,
  useCompositionPeriod,
} from '../../DonutCard/compositionData';
import { rangesByScenario } from '../../PeriodPlanCard/data';
import {
  baselineChangeDatasets,
  forecastDatasets,
  previousBaselineChangeValues,
  previousForecastDatasets,
  trendPairPeriodLabels,
  trendSamples,
} from '../../TrendCard/demo-data';
import { showTemplateAction } from '../showTemplateAction';
import { kpiBudgetPair, kpiProgressPair, kpiReports } from './kpiData';

type KpiReportId = keyof typeof kpiReports;

export type FocusWidgetId =
  | KpiReportId
  | 'kpi-pair'
  | 'kpi-dots'
  | 'focus-m'
  | 'line-m'
  | 'area-m'
  | 'ring-m'
  | 'shares-m'
  | 'focus-s'
  | 'line-s'
  | 'area-s'
  | 'ring-s'
  | 'shares-s'
  | 'area-l'
  | 'shares-m2'
  | 'ring-m2'
  | 'line-s2';

const action = { label: 'Подробнее', onClick: showTemplateAction };
const years = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
];

function useReportYear() {
  const [year, setYear] = useState('2026');
  return {
    current: year === '2026',
    headerSelect: {
      label: 'Год отчёта',
      value: year,
      options: years,
      onChange: setYear,
    },
  };
}

function KpiStack({ cards }: { cards: [KpiCardProps, KpiCardProps] }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        height: '100%',
      }}
    >
      {cards.map((card) => (
        <KpiCard key={card.title} {...card} size="xs" action={action} stretch />
      ))}
    </div>
  );
}

function KpiReport({ id }: { id: KpiReportId }) {
  const [period, setPeriod] = useState('current');
  const reports = kpiReports[id];
  const data = period === 'current' ? reports.current : reports.alternate;
  const budget = id === 'kpi-budget';
  return (
    <KpiCard
      {...data}
      size="s"
      action={action}
      stretch
      headerSelect={{
        label: `Период для показателя «${data.title}»`,
        value: period,
        options: [
          { value: 'current', label: budget ? 'Год' : 'Месяц' },
          { value: 'alternate', label: budget ? 'Месяц' : 'Квартал' },
        ],
        onChange: setPeriod,
      }}
    />
  );
}

const salesRanges = rangesByScenario.sales;
const salesOptions = salesRanges.map(({ label, value }) => ({ label, value }));

function SalesFocus({ size }: { size: 's' | 'm' }) {
  const [year, setYear] = useState(salesRanges[0].value);
  const range =
    salesRanges.find(({ value }) => value === year) ?? salesRanges[0];
  return (
    <PeriodPlanCard
      data={range.data}
      better="up"
      periodLabel={range.label}
      size={size}
      stretch
      headerSelect={{
        label: 'Год продаж',
        value: range.value,
        options: salesOptions,
        onChange: setYear,
      }}
      action={action}
    />
  );
}

function AreaFocus({ size }: { size: AreaPlanCardSize }) {
  const { current, headerSelect } = useReportYear();
  const sample = current ? areaDemoData.ok : areaPreviousData.ok;
  return size === 's' ? (
    <AreaPlanCard
      variant="gap"
      data={sample.gap}
      size={size}
      stretch
      headerSelect={headerSelect}
      action={action}
    />
  ) : (
    <AreaPlanCard
      variant="pace"
      data={sample.pace}
      size={size}
      stretch
      wholeDeviation
      headerSelect={headerSelect}
      action={action}
    />
  );
}

const { balances } = trendSamples;
const halfMonth = balances.points.slice(0, 16);
const balancesToMidMonth = { ...balances, points: halfMonth };
const balancePeriods = [
  { value: 'full', label: trendPairPeriodLabels.balances },
  { value: 'half', label: `По ${halfMonth[halfMonth.length - 1]?.label}` },
];

function BalanceFocus() {
  const [period, setPeriod] = useState('full');
  return (
    <TrendCard
      variant="pair"
      data={period === 'full' ? balances : balancesToMidMonth}
      size="m"
      stretch
      headerSelect={{
        label: 'Период остатков',
        value: period,
        options: balancePeriods,
        onChange: setPeriod,
      }}
      action={action}
    />
  );
}

const previousChange = {
  ...baselineChangeDatasets.original,
  year: 2025,
  months: previousBaselineChangeValues.original.map((value, index) => ({
    month: index + 1,
    value,
  })),
};

function SalesTrendFocus({ variant }: { variant: 'forecast' | 'change' }) {
  const { current, headerSelect } = useReportYear();
  return variant === 'forecast' ? (
    <TrendCard
      variant={variant}
      data={
        current ? forecastDatasets.original : previousForecastDatasets.original
      }
      size="s"
      stretch
      headerSelect={headerSelect}
      action={action}
    />
  ) : (
    <TrendCard
      variant={variant}
      data={current ? baselineChangeDatasets.original : previousChange}
      size="s"
      stretch
      headerSelect={headerSelect}
      action={action}
    />
  );
}

function CompositionFocus({
  size,
  variant,
}: {
  size: 's' | 'm';
  variant: 'caps' | 'list' | 'shares' | 'treemap';
}) {
  const { data, periodLabel, headerSelect } = useCompositionPeriod(
    compositionScenarios.expenses,
  );
  const props = { size, headerSelect, periodLabel, action, stretch: true };
  if (variant === 'treemap') {
    return (
      <TreemapCard
        data={data}
        headerSelect={headerSelect}
        action={action}
        stretch
      />
    );
  }
  return variant === 'shares' ? (
    <ShareBarsCard {...props} data={{ ...data, period: periodLabel }} />
  ) : (
    <DonutCard {...props} data={data} layout={variant} />
  );
}

// Виджеты стоят в ячейках сетки: со stretch карточка заполняет ячейку по ширине и высоте.
export function FocusWidget({ id }: { id: FocusWidgetId }) {
  switch (id) {
    case 'kpi-pair':
      return <KpiStack cards={kpiBudgetPair} />;
    case 'kpi-dots':
      return <KpiStack cards={kpiProgressPair} />;
    case 'kpi-people':
    case 'kpi-it':
    case 'kpi-budget':
      return <KpiReport id={id} />;
    case 'focus-s':
      return <SalesFocus size="s" />;
    case 'focus-m':
      return <SalesFocus size="m" />;
    case 'area-s':
      return <AreaFocus size="s" />;
    case 'area-m':
      return <AreaFocus size="m" />;
    case 'area-l':
      return <AreaFocus size="l" />;
    case 'line-m':
      return <BalanceFocus />;
    case 'line-s':
      return <SalesTrendFocus variant="forecast" />;
    case 'line-s2':
      return <SalesTrendFocus variant="change" />;
    case 'ring-s':
      return <CompositionFocus size="s" variant="caps" />;
    case 'ring-m':
      return <CompositionFocus size="m" variant="caps" />;
    case 'ring-m2':
      return <CompositionFocus size="m" variant="list" />;
    case 'shares-s':
      return <CompositionFocus size="s" variant="shares" />;
    case 'shares-m':
      return <CompositionFocus size="m" variant="shares" />;
    case 'shares-m2':
      return <CompositionFocus size="m" variant="treemap" />;
    default: {
      const unknownId: never = id;
      throw new Error(`Неизвестный виджет «${unknownId}»`);
    }
  }
}
