// Пример полной страницы по раскладке «Главный график» из гайда «Сетка» на демо-данных шаблонов.
// Период выбирается фильтром страницы, поэтому выбора периода в шапках карточек нет.
import { AreaPlanCard } from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { PeriodPlanCard } from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import { ShareBarsCard } from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import { TrendCard } from '@ui-kit/components/Charts/ChartCards/TrendCard';
import React from 'react';

import { areaDemoData } from '../../AreaPlanCard/data';
import { expenses } from '../../DonutCard/compositionData';
import { rangesByScenario } from '../../PeriodPlanCard/data';
import { forecastDatasets } from '../../TrendCard/demo-data';
import { kpiBudgetPair, kpiReports } from '../focus/kpiData';
import { showTemplateAction } from '../showTemplateAction';
import { MultiFilter, SingleFilter } from './Filters';
import type { Columns, WidgetSize } from './Grid';
import { DashboardPage } from './Page';

const open = showTemplateAction;
const action = { label: 'Подробнее', onClick: open };

const periods = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
];
const groups = [
  { value: 'a', label: 'Группа А' },
  { value: 'b', label: 'Группа Б' },
  { value: 'c', label: 'Группа В' },
];

// «Главный график» из гайда «Сетка»
const order: Record<Columns, string[]> = {
  4: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
  3: ['l1', 's1', 's2', 's3', 'm1', 's4', 'm2'],
  2: ['l1', 's1', 's2', 's3', 's4', 'm1', 'm2'],
};
const sizes: Record<string, WidgetSize> = { l1: 'l', m1: 'm', m2: 'm' };

const sales = rangesByScenario.sales[0];

function Widget({ id }: { id: string }) {
  switch (id) {
    case 'l1':
      return (
        <AreaPlanCard
          variant="pace"
          data={areaDemoData.ok.pace}
          size="l"
          wholeDeviation
          action={action}
        />
      );
    case 's1':
      return (
        <KpiCard {...kpiReports['kpi-people'].current} size="s" onOpen={open} />
      );
    case 's2':
      return (
        <KpiCard {...kpiReports['kpi-it'].current} size="s" onOpen={open} />
      );
    case 's3':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {kpiBudgetPair.map((card) => (
            <KpiCard {...card} key={card.title} size="xs" onOpen={open} />
          ))}
        </div>
      );
    case 's4':
      return (
        <TrendCard
          variant="forecast"
          data={forecastDatasets.alternate}
          size="s"
          action={action}
        />
      );
    case 'm1':
      return (
        <PeriodPlanCard
          data={sales.data}
          periodLabel={sales.label}
          size="m"
          action={action}
        />
      );
    case 'm2':
      return (
        <ShareBarsCard
          size="m"
          data={{ ...expenses, period: '2026' }}
          accent="orchid"
          action={action}
        />
      );
    default:
      return null;
  }
}

export function OverviewPage() {
  return (
    <DashboardPage
      title="Обзор показателей"
      filters={
        <>
          <SingleFilter
            label="Период"
            options={periods}
            initial="2026"
            width={168}
          />
          <MultiFilter label="Группа" options={groups} width={200} />
        </>
      }
      grid={{ order, sizes, render: (id) => <Widget id={id} /> }}
    />
  );
}
