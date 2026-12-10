import { describe, expect, it } from 'vitest';

import {
  layoutRingLabels,
  resolveDonutLayout,
  ringLabelGap,
  ringMidAngles,
} from './layout';

describe('раскладка кольца', () => {
  it('считает середины дуг от 12 часов по часовой стрелке с зазорами', () => {
    expect(ringMidAngles([0.5, 0.5], 0)).toEqual([0, -180]);
    const [first, second] = ringMidAngles([0.75, 0.25], 10);
    // Первая дуга начинается на половину зазора левее 12 часов
    expect(first).toBeCloseTo(85 - (0.75 * 340) / 2);
    expect(second).toBeCloseTo(85 - 0.75 * 340 - 10 - (0.25 * 340) / 2);
  });

  it('ставит каждую подпись на одном расстоянии от дуги', () => {
    const radius = 69;
    const halfHeight = 4;
    const { labels } = layoutRingLabels({
      labels: [0.25, 0.234, 0.211, 0.188, 0.117].map((fraction, index) => ({
        key: String(index),
        fraction,
        width: 34,
      })),
      size: 186,
      radius,
      gap: 3,
      bodyWidth: 218,
      textHalfHeight: halfHeight,
    });

    for (const { x, y, dirX, width } of labels.values()) {
      const dirY = (y - 93) / Math.hypot(x - 93, y - 93);
      // Ближайший к кольцу край подписи по направлению к центру
      const nearest =
        Math.hypot(x - 93, y - 93) -
        (width / 2) * Math.abs(dirX) -
        halfHeight * Math.abs(dirY);
      expect(nearest).toBeCloseTo(radius + ringLabelGap);
    }
  });

  it('ставит кольцо с подписями посередине ширины графика', () => {
    const { offset, labels } = layoutRingLabels({
      labels: [
        { key: 'a', fraction: 0.5, width: 40 },
        { key: 'b', fraction: 0.5, width: 20 },
      ],
      size: 186,
      radius: 69,
      gap: 0,
      bodyWidth: 260,
      textHalfHeight: 4,
    });
    const boxes = [...labels.values()].map(({ x, width }) => [
      x + offset - width / 2,
      x + offset + width / 2,
    ]);
    const left = Math.min(...boxes.map(([start = 0]) => start));
    const right = Math.max(...boxes.map(([, end = 0]) => end));
    expect(left).toBeCloseTo(260 - right, 0);
  });

  it('в M рисует кольцо во всю высоту графика без подписей у дуг', () => {
    const caps = resolveDonutLayout({ size: 'm', layout: 'caps' });
    const list = resolveDonutLayout({ size: 'm', layout: 'list' });
    expect(caps.radius).toBe(list.radius);
    expect(caps.thickness).toBe(list.thickness);
  });
});
