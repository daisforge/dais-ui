import { describe, expect, it } from 'vitest';

import { type LinePoint, lineStartLabelBaseline } from './lineStartLabel';

/** Линия по точкам в середине полос шириной 20 px, первая полоса от x = 0. */
const line = (...ys: (number | null)[]): LinePoint[] =>
  ys.map((y, index) => ({ x: 10 + index * 20, y }));

const box = { anchor: 0, left: 0, width: 30, top: 0, bottom: 200 };

describe('lineStartLabelBaseline', () => {
  it('ставит подпись под планом, если факт выше, и отступает от низшей точки под текстом', () => {
    // План растёт от 150 к 130, факт над ним
    const plan = line(150, 140, 130);
    const fact = line(140, 120, 110);
    expect(lineStartLabelBaseline({ ...box, lines: [plan, fact] })).toBe(
      150 + 5 + 1 + 9,
    );
  });

  it('ставит подпись над планом, если факт ниже, с зазором от линии, растущей под текстом', () => {
    const plan = line(100, 80, 60);
    const fact = line(120, 110, 100);
    // Под правым краем текста (x = 30) план уже на высоте 80
    expect(lineStartLabelBaseline({ ...box, lines: [plan, fact] })).toBe(
      80 - 5 - 1,
    );
  });

  it('переносит подпись на другую сторону, если с нужной не хватает места', () => {
    const plan = line(190, 185, 180);
    const fact = line(170, 160, 150);
    expect(lineStartLabelBaseline({ ...box, lines: [plan, fact] })).toBe(
      160 - 5 - 1,
    );
  });

  it('у нулевой линии отклонения ставит подпись с той стороны, куда отклонение не ушло', () => {
    const zero = [
      { x: 0, y: 100 },
      { x: 240, y: 100 },
    ];
    const up = [{ x: 0, y: 100 }, ...line(80, 60)];
    const down = [{ x: 0, y: 100 }, ...line(120, 140)];
    expect(lineStartLabelBaseline({ ...box, lines: [zero, up] })).toBe(115);
    expect(lineStartLabelBaseline({ ...box, lines: [zero, down] })).toBe(94);
  });

  it('пропускает разрывы линий и не берёт отрезки через пропуск', () => {
    const plan = line(100, null, 20);
    expect(lineStartLabelBaseline({ ...box, lines: [plan] })).toBe(94);
  });
});
