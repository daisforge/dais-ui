import { describe, expect, it } from 'vitest';

import {
  fitDonutLayout,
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

  it('ставит центр кольца посередине графика, даже когда подписи разной ширины', () => {
    const place = (bodyWidth: number) =>
      layoutRingLabels({
        labels: [
          { key: 'a', fraction: 0.25, width: 20 },
          { key: 'b', fraction: 0.25, width: 20 },
          { key: 'c', fraction: 0.25, width: 20 },
          { key: 'd', fraction: 0.25, width: 60 },
        ],
        size: 186,
        radius: 69,
        gap: 0,
        bodyWidth,
        textHalfHeight: 4,
      });
    const edges = (bodyWidth: number) => {
      const { offset, labels } = place(bodyWidth);
      const boxes = [...labels.values()].map(({ x, width }) => [
        x + offset - width / 2,
        x + offset + width / 2,
      ]);
      return {
        centre: 93 + offset,
        left: Math.min(...boxes.map(([start = 0]) => start)),
        right: Math.max(...boxes.map(([, end = 0]) => end)),
      };
    };

    const wide = edges(320);
    expect(wide.centre).toBeCloseTo(160, 0);
    expect(wide.left).toBeGreaterThan(0);
    expect(wide.right).toBeLessThan(320);

    // В узком графике широкая подпись слева упирается в край, и кольцо
    // сдвигается ровно настолько, чтобы она осталась внутри.
    const narrow = edges(190);
    expect(narrow.left).toBeCloseTo(0, 0);
    expect(narrow.right).toBeLessThanOrEqual(190);
  });

  it('в M рисует кольцо во всю высоту графика без подписей у дуг', () => {
    const caps = resolveDonutLayout({ size: 'm', layout: 'caps' });
    const list = resolveDonutLayout({ size: 'm', layout: 'list' });
    expect(caps.radius).toBe(list.radius);
    expect(caps.thickness).toBe(list.thickness);
  });

  describe('кольцо растянутой карточки', () => {
    const caps = resolveDonutLayout({ size: 's' });
    const wide = resolveDonutLayout({ size: 'm' });
    const list = resolveDonutLayout({ size: 's', layout: 'list' });

    it('без добавки высоты оставляет кольцо прежним', () => {
      expect(fitDonutLayout(caps, 186, 218)).toEqual(caps);
      expect(fitDonutLayout(wide, 186, 478)).toEqual(wide);
      expect(fitDonutLayout(list, 186, 218)).toEqual(list);
    });

    it('в S растёт по меньшей стороне добавки, поля под подписи прежние', () => {
      // Ряд 280: график выше на 30, ячейка шире на 50
      expect(fitDonutLayout(caps, 216, 268)).toEqual({
        ...caps,
        chartSize: 216,
        radius: 69 + 15,
      });
      // Ячейка 250: по ширине расти некуда, кольцо прежнее, но центр
      // посередине новой высоты
      expect(fitDonutLayout(caps, 216, 219)).toEqual({
        ...caps,
        chartSize: 216,
        radius: 69,
      });
    });

    it('в M растёт по высоте, толщина дуг прежняя', () => {
      expect(fitDonutLayout(wide, 216, 578)).toEqual({
        ...wide,
        chartSize: 216,
        radius: 89 + 15,
      });
    });

    it('в S со списком кольцо рядом с итогом растёт, пока итогу хватает ширины', () => {
      expect(fitDonutLayout(list, 216, 268)).toEqual({
        ...list,
        chartSize: 80 + 30,
        radius: 36 + 15,
      });
      expect(fitDonutLayout(list, 216, 228)).toEqual({
        ...list,
        chartSize: 80 + 10,
        radius: 36 + 5,
      });
    });
  });
});
