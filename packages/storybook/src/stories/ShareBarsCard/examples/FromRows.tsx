import {
  type CompositionCardData,
  ShareBarsCard,
} from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';

// Строки таблицы: число обращений по каналу.
const rows = [
  { channel: 'chat', title: 'Чат', tickets: 482 },
  { channel: 'phone', title: 'Телефон', tickets: 351 },
  { channel: 'email', title: 'Почта', tickets: 214 },
  { channel: 'app', title: 'Приложение', tickets: 168 },
];

const data: CompositionCardData = {
  title: 'Обращения по каналам',
  unit: 'шт.',
  items: rows.map((row) => ({
    id: row.channel,
    name: row.title,
    value: row.tickets,
  })),
};

export default function Example() {
  return <ShareBarsCard size="m" data={data} periodLabel="Ноябрь 2026" />;
}
