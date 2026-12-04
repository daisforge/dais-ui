// Пример страницы проверяющего «Проверка инициатив»: с чего начать проверку, свод по группам
// с выбором показателя, эффект по драйверу, заявленный рост против истории. Данные выдуманные.
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { ShareBarsCard } from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import React, { useState } from 'react';

import { showTemplateAction } from '../showTemplateAction';
import { MultiFilter, SingleFilter } from './Filters';
import type { Columns, WidgetSize } from './Grid';
import { DashboardPage } from './Page';

const open = showTemplateAction;
const action = { label: 'Подробнее', onClick: open };

const periods = [
  { value: '2027', label: '2027' },
  { value: '2026', label: '2026' },
];
const drivers = [
  { value: 'conversion', label: 'Конверсия' },
  { value: 'check', label: 'Средний чек' },
  { value: 'retention', label: 'Удержание' },
];
const groups = [
  { value: 'a', label: 'Группа А' },
  { value: 'b', label: 'Группа Б' },
  { value: 'c', label: 'Группа В' },
];

const byRequest = {
  title: 'Заявленный эффект по заявкам',
  shortTitle: 'Эффект по заявкам',
  period: '2027',
  unit: 'млн ₽',
  items: [
    { id: 'd', name: 'Заявка Д', value: 85 },
    { id: 'g', name: 'Заявка Г', value: 67 },
    { id: 'v', name: 'Заявка В', value: 47 },
    { id: 'b', name: 'Заявка Б', value: 29 },
    { id: 'a', name: 'Заявка А', value: 16 },
    { id: 'e', name: 'Заявка Е', value: 9 },
    { id: 'zh', name: 'Заявка Ж', value: 6 },
  ],
};

// Свод по группам: показатель меняется селектом в шапке карточки
const byGroup = {
  effect: {
    title: 'Эффект по группам',
    shortTitle: 'Эффект',
    unit: 'млн ₽',
    items: [
      { id: 'a', name: 'Группа А', value: 48 },
      { id: 'b', name: 'Группа Б', value: 31 },
      { id: 'c', name: 'Группа В', value: 12 },
    ],
  },
  costs: {
    title: 'Расходы по группам',
    shortTitle: 'Расходы',
    unit: 'млн ₽',
    items: [
      { id: 'a', name: 'Группа А', value: 21 },
      { id: 'b', name: 'Группа Б', value: 14 },
      { id: 'c', name: 'Группа В', value: 7 },
    ],
  },
  people: {
    title: 'Численность по группам',
    shortTitle: 'Численность',
    unit: 'чел.',
    items: [
      { id: 'a', name: 'Группа А', value: 120 },
      { id: 'b', name: 'Группа Б', value: 85 },
      { id: 'c', name: 'Группа В', value: 40 },
    ],
  },
};
type Metric = keyof typeof byGroup;
const metricOptions = [
  { value: 'effect', label: 'Эффект' },
  { value: 'costs', label: 'Расходы' },
  { value: 'people', label: 'Численность' },
];

function GroupSummary() {
  const [metric, setMetric] = useState<Metric>('effect');
  return (
    <ShareBarsCard
      size="m"
      data={{ ...byGroup[metric], period: '2027' }}
      headerSelect={{
        label: 'Показатель свода по группам',
        value: metric,
        options: metricOptions,
        onChange: (value) => setMetric(value as Metric),
      }}
      accent="orchid"
      action={action}
    />
  );
}

// Порядок как в примере гайда «Сетка»: два M и два S
const order: Record<Columns, string[]> = {
  4: ['start', 'groups', 'driver', 'growth'],
  3: ['start', 'driver', 'groups', 'growth'],
  2: ['start', 'groups', 'driver', 'growth'],
};

const sizes: Record<string, WidgetSize> = {
  start: 'm',
  groups: 'm',
  driver: 's',
  growth: 's',
};

function Widget({ id }: { id: string }) {
  switch (id) {
    case 'start':
      return (
        <ShareBarsCard
          size="m"
          data={byRequest}
          initialSelection="first"
          action={action}
        />
      );
    case 'driver':
      return (
        <KpiCard
          size="s"
          title="Эффект по драйверу"
          subtitle="Заявка Д"
          value={30}
          unit="%"
          note="у остальных заявок до 0,3%"
          accent="arctic"
          onOpen={open}
        />
      );
    case 'growth':
      return (
        <KpiCard
          size="s"
          title="Рост против истории"
          subtitle="Факт рос на 3,5% в год"
          value={144}
          unit="млн ₽"
          compare={{ base: 111, label: 'к факту 2026' }}
          accent="blue"
          onOpen={open}
        />
      );
    case 'groups':
      return <GroupSummary />;
    default:
      return null;
  }
}

export function CheckerPage() {
  return (
    <DashboardPage
      title="Проверка инициатив"
      filters={
        <>
          <SingleFilter
            label="Период"
            options={periods}
            initial="2027"
            width={168}
          />
          <SingleFilter
            label="Драйвер"
            options={drivers}
            initial="conversion"
            width={244}
            shrink
          />
          <MultiFilter label="Группа" options={groups} width={176} />
        </>
      }
      grid={{ order, sizes, render: (id) => <Widget id={id} /> }}
    />
  );
}
