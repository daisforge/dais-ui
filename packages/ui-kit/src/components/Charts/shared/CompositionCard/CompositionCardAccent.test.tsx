import { render, screen } from '@testing-library/react';
import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { ShareBarsCard } from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import { dataBlue, dataOrchid } from '@ui-kit/tokens';
import { expect, it } from 'vitest';

const data = {
  title: 'Расходы',
  items: [{ id: 'travel', name: 'Поездки', value: 10 }],
};

it.each([
  ['DonutCard', DonutCard],
  ['ShareBarsCard', ShareBarsCard],
  ['TreemapCard', TreemapCard],
] as const)(
  '%s использует синий акцент по умолчанию и сохраняет выбранный акцент в состояниях загрузки и ошибки',
  (_, Card) => {
    const expectAccent = (token: string) => {
      const accent = getComputedStyle(screen.getByRole('article'))
        .getPropertyValue('--composition-accent')
        .replace(/\s/g, '');
      expect(accent).toBe(token.replace(/\s/g, ''));
    };

    const { rerender } = render(<Card data={data} />);
    expectAccent(dataBlue);

    rerender(<Card data={data} accent="orchid" />);
    expectAccent(dataOrchid);

    for (const loadState of ['loading', 'error'] as const) {
      rerender(<Card loadState={loadState} accent="orchid" />);
      expectAccent(dataOrchid);
    }
  },
);
