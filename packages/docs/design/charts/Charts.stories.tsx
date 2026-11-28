import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { ThemeBox, chartPageParameters } from './kit/ChartStage';
import { KpiCard } from './lab/kpi';
import { demos } from './KpiCard/demos';
import { FocusCompactBeside } from './lab/focus';
import { focusData, focusLook } from './Bars/demos';

/*
 * Страница-вход группы «Графики»: галерея видов набора живыми примерами.
 * Каждый вид добавляет сюда одну плитку: название как в боковой панели и пример в светлой теме.
 */

const meta: Meta = {
  title: 'Графики/Обзор',
  tags: ['!autodocs', '!dev'],
  parameters: chartPageParameters,
};

export default meta;

const Tile = ({ name, children }: { name: string; children: ReactNode }) => (
  <ThemeBox>
    <div className="charts-gallery-tile">
      <p>{name}</p>
      {children}
    </div>
  </ThemeBox>
);

export const Gallery: StoryObj = {
  name: 'Галерея видов',
  render: () => (
    <div className="charts-gallery">
      <Tile name="Карточка с числом">
        <KpiCard {...demos.spark} theme="light" variant="trend" />
      </Tile>
      <Tile name="Столбцы">
        <FocusCompactBeside place="under" look={focusLook('light')} data={focusData} />
      </Tile>
    </div>
  ),
};
