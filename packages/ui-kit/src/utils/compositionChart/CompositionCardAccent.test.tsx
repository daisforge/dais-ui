import { render, screen } from '@testing-library/react';
import { DonutCard } from '@ui-kit/components/DonutCard';
import { ShareBarsCard } from '@ui-kit/components/ShareBarsCard';
import { dataBlue, onLightDataOrchid } from '@ui-kit/tokens';
import { expect, it } from 'vitest';

const data = {
  title: 'Расходы',
  items: [{ id: 'travel', name: 'Поездки', value: 10 }],
};

it.each([
  ['DonutCard', DonutCard],
  ['ShareBarsCard', ShareBarsCard],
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
    expectAccent(onLightDataOrchid);

    for (const loadState of ['loading', 'error'] as const) {
      rerender(<Card loadState={loadState} accent="orchid" />);
      expectAccent(onLightDataOrchid);
    }
  },
);
