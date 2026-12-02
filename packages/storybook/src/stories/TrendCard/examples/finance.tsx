import { TrendCard, type TrendPairData } from '@daisforge/ui';

const balances: TrendPairData = {
  title: 'Остатки на счетах',
  unit: 'млн ₽',
  series: [{ name: 'Розница' }, { name: 'Бизнес' }],
  points: [
    { id: '2026-10-01', label: '1 окт', values: [54, 47] },
    { id: '2026-10-08', label: '8 окт', values: [51, 49] },
    { id: '2026-10-15', label: '15 окт', values: [56, 45] },
    { id: '2026-10-22', label: '22 окт', values: [58, 52] },
  ],
};

export function FinanceTrends() {
  const action = {
    label: 'Подробнее',
    onClick: () => window.alert('Нажата стрелка шаблона'),
  };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <TrendCard
        variant="pair"
        data={balances}
        periodLabel="Октябрь"
        size="m"
        action={action}
      />
      <TrendCard
        variant="forecast"
        periodLabel="2026"
        size="s"
        action={action}
        data={{
          title: 'Продажи',
          year: 2026,
          unit: 'млн ₽',
          currentMonth: 10,
          periods: [
            { month: 5, actual: 61, plan: 65 },
            { month: 6, actual: 70, plan: 65 },
            { month: 7, actual: 66, plan: 65 },
            { month: 8, actual: 64, plan: 70 },
            { month: 9, actual: 74, plan: 70 },
            { month: 10, actual: 79, plan: 75 },
            { month: 11, plan: 75 },
            { month: 12, plan: 80 },
          ],
        }}
      />
    </div>
  );
}
