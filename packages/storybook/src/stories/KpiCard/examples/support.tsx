import { KpiCard, type KpiPoint } from '@daisforge/ui';
import { useId, useRef, useState } from 'react';

const supportRequests: readonly KpiPoint[] = [
  { label: 'авг', value: 91 },
  { label: 'сен', value: 94 },
  { label: 'окт', value: 89 },
  { label: 'ноя', value: 96 },
];

export function SupportIndicator() {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [period, setPeriod] = useState<'Октябрь' | 'Ноябрь'>('Ноябрь');
  const november = period === 'Ноябрь';

  return (
    <>
      <KpiCard
        title="Заявки в поддержку"
        subtitle="2026 год"
        value={november ? 96 : 89}
        unit="шт."
        period={period}
        compare={
          november
            ? { base: 89, label: 'к октябрю' }
            : { base: 94, label: 'к сентябрю' }
        }
        better="down"
        series={november ? supportRequests : supportRequests.slice(0, 3)}
        toneColor
        onOpen={() => dialog.current?.showModal()}
        onPeriodClick={() => setPeriod(november ? 'Октябрь' : 'Ноябрь')}
      />
      <dialog ref={dialog} aria-labelledby={titleId}>
        <h2 id={titleId}>Заявки в поддержку</h2>
        <p>{period === 'Ноябрь' ? '96 заявок' : '89 заявок'}</p>
        <form method="dialog">
          <button type="submit">Закрыть отчёт</button>
        </form>
      </dialog>
    </>
  );
}
