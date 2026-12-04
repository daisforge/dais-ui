import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { CheckerPage } from './page/checker';
import { OverviewPage } from './page/overview';
import { OwnerPage } from './page/owner';

// Пример страницы дашборда: место под шапку платформы, PageTitle, FiltersActions и GridDND
// одной колонкой по центру. Поля фильтров меняют значение, но данные карточек не пересчитывают:
// выбранные значения хранит экран и передаёт в карточки данные по ним.
const meta = {
  title: 'Графики/Аналитические шаблоны/Компоновка/Страница дашборда',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Owner: Story = {
  name: 'Владелец продукта',
  render: () => <OwnerPage />,
};

export const Checker: Story = {
  name: 'Проверяющий',
  render: () => <CheckerPage />,
};

export const Overview: Story = {
  name: 'Полная страница',
  render: () => <OverviewPage />,
};
