import { KpiCard } from '@daisforge/ui';

export function FinanceIndicators() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <KpiCard
        size="xs"
        title="Плановая численность"
        subtitle="На 1 января 2027"
        value={1318}
        unit="ПШЕ"
        accent="orchid"
        onOpen={() => window.alert('Нажата стрелка шаблона')}
      />
      <KpiCard
        title="Финансовый эффект"
        subtitle="Ноябрь 2026"
        value={740}
        unit="млн ₽"
        compare={{ base: 650, label: 'к бюджету 2026' }}
        better="up"
        noChart="bars"
        onOpen={() => window.alert('Нажата стрелка шаблона')}
      />
      <KpiCard
        title="Подтверждённый эффект"
        value={650}
        unit="млн ₽"
        periodLabel="Год"
        plan={700}
        expected={0.9}
        accent="electric-blue"
        onOpen={() => window.alert('Нажата стрелка шаблона')}
      />
    </div>
  );
}
