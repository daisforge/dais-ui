/**
 * Визуальные тесты KpiCard: состояния, которых нет на снимках галерей.
 *
 * Галереи показывают S во всех вариантах и XS только с одним числом. Здесь
 * мини-графики XS трёх форм, шкала плана с темпом, компоновки S «крупное
 * число», «две полосы» и «крупная разница», неблагоприятное и нейтральное
 * сравнение, отрицательные значения, «Нет данных», обрезка заголовка и бейджа
 * периода, карточки без действия.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  KpiCard,
  type KpiCardProps,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { expect, within } from 'storybook/test';

const meta: Meta = {
  title: 'Charts/KpiCard/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const action = { label: 'Подробнее', onClick: () => {} };

const months = ['май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя'];
const toSeries = (values: readonly number[]) =>
  values.map((value, index) => ({ label: months[index] ?? '', value }));

const rising = toSeries([41, 44, 43, 47, 49, 52, 58]);
const falling = toSeries([72, 70, 71, 66, 63, 61, 57]);

const cards: { label: string; props: KpiCardProps }[] = [
  {
    label: 'XS · линия, рост во вред',
    props: {
      size: 'xs',
      title: 'Расходы на ИТ',
      subtitle: 'Ноябрь 2026',
      value: 58,
      unit: 'млн ₽',
      compare: { base: 52, label: 'к октябрю' },
      better: 'down',
      series: rising,
      sparkShape: 'line',
      accent: 'malachite',
      action,
    },
  },
  {
    label: 'XS · точки, рост на пользу',
    props: {
      size: 'xs',
      title: 'Новые клиенты',
      subtitle: 'Ноябрь 2026',
      value: 58,
      unit: 'тыс.',
      compare: { base: 52, label: 'к октябрю' },
      better: 'up',
      series: rising,
      sparkShape: 'dots',
      action,
    },
  },
  {
    label: 'XS · столбики без оценки',
    props: {
      size: 'xs',
      title: 'Обращения',
      subtitle: 'Ноябрь 2026',
      value: 57,
      unit: 'шт.',
      compare: { base: 61, label: 'к октябрю' },
      series: falling,
      sparkShape: 'columns',
      accent: 'orchid',
      action,
    },
  },
  {
    label: 'XS · план с отставанием от темпа',
    props: {
      size: 'xs',
      title: 'Подтверждённый эффект',
      value: 420,
      unit: 'млн ₽',
      plan: 700,
      expected: 0.85,
      better: 'up',
      action,
    },
  },
  {
    label: 'XS · нет данных',
    props: {
      size: 'xs',
      title: 'Закрыто вакансий',
      subtitle: 'Ноябрь 2026',
      value: null,
      unit: 'шт.',
      action,
    },
  },
  {
    label: 'XS · обрезка заголовка и бейджа',
    props: {
      size: 'xs',
      title: 'Средняя стоимость обслуживания одного клиента',
      periodLabel: 'Первое полугодие 2026',
      titleLines: 1,
      value: 1250.5,
      valueDigits: 1,
      unit: '₽',
    },
  },
  {
    label: 'S · крупное число',
    props: {
      title: 'Плановая численность',
      subtitle: 'План на 01.01.2027',
      value: 1318,
      unit: 'ПШЕ',
      note: '14 подразделений',
      layout: 'big',
      accent: 'orchid',
      action,
    },
  },
  {
    label: 'S · две полосы, снижение во вред',
    props: {
      title: 'Финансовый эффект',
      subtitle: 'Ноябрь 2026',
      value: 740,
      unit: 'млн ₽',
      compare: { base: 820, label: 'к БП 2026' },
      better: 'up',
      layout: 'bars',
      action,
    },
  },
  {
    label: 'S · крупная разница, рост во вред',
    props: {
      title: 'Операционные расходы',
      subtitle: 'Ноябрь 2026',
      value: 740,
      unit: 'млн ₽',
      compare: { base: 650, label: 'к БП 2026' },
      better: 'down',
      layout: 'delta',
      action,
    },
  },
  {
    label: 'S · отрицательные значения',
    props: {
      title: 'Операционный результат',
      subtitle: 'Ноябрь 2026',
      value: -12.4,
      valueDigits: 1,
      unit: 'млн ₽',
      compare: { base: -8.1, label: 'к октябрю' },
      better: 'up',
      action,
    },
  },
  {
    label: 'S · нет данных',
    props: {
      title: 'Финансовый эффект',
      subtitle: 'Ноябрь 2026',
      value: null,
      unit: 'млн ₽',
      compare: { base: 650, label: 'к БП 2026' },
      better: 'up',
      action,
    },
  },
  {
    label: 'S · план перевыполнен, без действия',
    props: {
      title: 'Подтверждённый эффект',
      subtitle: 'Ноябрь 2026',
      value: 760,
      unit: 'млн ₽',
      plan: 700,
      better: 'up',
      accent: 'yellow',
    },
  },
  {
    label: 'S · мини-график без оценки',
    props: {
      title: 'Обращения в поддержку',
      subtitle: 'Ноябрь 2026',
      value: 57,
      unit: 'тыс.',
      compare: { base: 61, label: 'к октябрю' },
      series: falling,
      accent: 'arctic',
      action,
    },
  },
  {
    label: 'S · обрезка заголовка и бейджа',
    props: {
      title: 'Средняя стоимость обслуживания одного клиента',
      periodLabel: 'Первое полугодие 2026',
      titleLines: 1,
      subtitle: 'Январь — июнь 2026',
      value: 1250,
      unit: '₽',
      note: 'По всем каналам обслуживания клиентов',
      action,
    },
  },
];

export const States: Story = {
  name: 'Варианты, оценки и краевые данные',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: 16,
      }}
    >
      {cards.map(({ label, props }) => (
        <div key={label}>
          <p style={{ margin: '0 0 4px' }}>{label}</p>
          <KpiCard {...props} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findAllByRole('article')).toHaveLength(
      cards.length,
    );
    await expect(canvas.getAllByText('Нет данных')).toHaveLength(2);
  },
};
