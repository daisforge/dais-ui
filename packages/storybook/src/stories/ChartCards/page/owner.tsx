// Пример страницы владельца продукта «Мои инициативы»: где потеряны баллы, балл заявки,
// сравнение с похожими инициативами парой XS. Данные выдуманные.
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { ShareBarsCard } from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import React from 'react';

import { showTemplateAction } from '../showTemplateAction';
import { SingleFilter } from './Filters';
import type { Columns, WidgetSize } from './Grid';
import { DashboardPage } from './Page';

const open = showTemplateAction;
const action = { label: 'Подробнее', onClick: open };

const initiatives = [
  { value: 'sales', label: 'Развитие продаж' },
  { value: 'channel', label: 'Новый канал' },
  { value: 'office', label: 'Цифровой офис' },
];

// Из чего складывается балл: из 6 возможных потеряно 2,57
const lostPoints = {
  title: 'Где потеряны баллы',
  shortTitle: 'Потерянные баллы',
  unit: 'балла',
  items: [
    { id: 'effect', name: 'Эффект', value: 1.57 },
    { id: 'goal', name: 'Связь с целью', value: 0.5 },
    { id: 'registry', name: 'Реестр ПО', value: 0.5 },
  ],
};

const order: Record<Columns, string[]> = {
  4: ['lost', 'score', 'similar'],
  3: ['lost', 'score', 'similar'],
  2: ['lost', 'score', 'similar'],
};

const sizes: Record<string, WidgetSize> = {
  lost: 'm',
  score: 's',
  similar: 's',
};

function Widget({ id }: { id: string }) {
  switch (id) {
    case 'score':
      return (
        <KpiCard
          size="s"
          title="Балл заявки"
          subtitle="Развитие продаж"
          value={3.43}
          valueDigits={2}
          note="из 6"
          accent="blue"
          onOpen={open}
        />
      );
    case 'lost':
      return (
        <ShareBarsCard
          size="m"
          data={lostPoints}
          valueDigits={2}
          initialSelection="first"
          action={action}
        />
      );
    case 'similar':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <KpiCard
            size="xs"
            title="Балл среди похожих"
            subtitle="Похожие инициативы"
            value={3.43}
            valueDigits={2}
            compare={{ base: 3.9, label: 'к похожим' }}
            better="up"
            onOpen={open}
          />
          <KpiCard
            size="xs"
            title="Расходы к эффекту"
            subtitle="Похожие инициативы"
            value={50}
            unit="%"
            compare={{ base: 42, label: 'к похожим' }}
            better="down"
            accent="orchid"
            onOpen={open}
          />
        </div>
      );
    default:
      return null;
  }
}

export function OwnerPage() {
  return (
    <DashboardPage
      title="Мои инициативы"
      status="На согласовании: штаб"
      filters={
        <SingleFilter
          label="Инициатива"
          options={initiatives}
          initial="sales"
          width={280}
          shrink
        />
      }
      grid={{ order, sizes, render: (id) => <Widget id={id} /> }}
    />
  );
}
