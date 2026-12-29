import { describe, expect, it } from 'vitest';

import { getRowInstrumentsPlacement } from './geometry';

function createScroller() {
  const scroller = document.createElement('div');
  Object.defineProperties(scroller, {
    clientWidth: { value: 300 },
    clientHeight: { value: 180 },
    offsetWidth: { value: 320 },
    scrollLeft: { value: 140 },
    scrollTop: { value: 200 },
    getBoundingClientRect: {
      value: () => DOMRect.fromRect({ x: 100, y: 40, width: 320, height: 200 }),
    },
  });
  return scroller;
}

describe('Геометрия панели действий строки', () => {
  it('учитывает вертикальный скроллбар и обрезает панель между шапкой и итогами', () => {
    const placement = getRowInstrumentsPlacement(
      createScroller(),
      { x: 120, y: 55, width: 80, height: 77 },
      { x: 120, y: 40, width: 80, height: 40 },
      { x: 120, y: 106, width: 80, height: 36 },
      undefined,
    );

    expect(placement).toEqual({
      x: 440,
      y: 240,
      height: 26,
      maxWidth: 300,
      rightInset: 0,
      rowTop: -25,
      rowHeight: 76,
    });
  });

  it('у короткой таблицы привязывает панель к краю последней колонки', () => {
    const placement = getRowInstrumentsPlacement(
      createScroller(),
      { x: 110, y: 90, width: 80, height: 41 },
      undefined,
      undefined,
      { x: 235, y: 90, width: 85, height: 41 },
    );

    expect(placement).toEqual({
      x: 360,
      y: 250,
      height: 40,
      maxWidth: 220,
      rightInset: 1,
      rowTop: 0,
      rowHeight: 40,
    });
  });

  it('обрезает обычную строку под закреплённой и сохраняет панель самой закреплённой строки', () => {
    const scroller = createScroller();
    const row = { x: 120, y: 88, width: 80, height: 37 };
    const header = { x: 120, y: 40, width: 80, height: 40 };

    const regular = getRowInstrumentsPlacement(
      scroller,
      row,
      header,
      undefined,
      undefined,
      (_x, y) => y >= 106,
    );
    const sticky = getRowInstrumentsPlacement(
      scroller,
      { ...row, y: 80, height: 27 },
      header,
      undefined,
      undefined,
      (_x, y) => y < 106,
    );

    expect(regular?.y).toBeGreaterThanOrEqual(266);
    expect(regular?.y).toBeLessThan(266.25);
    expect(sticky).toEqual({
      x: 440,
      y: 240,
      height: 26,
      maxWidth: 300,
      rightInset: 0,
      rowTop: 0,
      rowHeight: 26,
    });
  });

  it('скрывает панель полностью перекрытой строки', () => {
    const placement = getRowInstrumentsPlacement(
      createScroller(),
      { x: 120, y: 45, width: 80, height: 25 },
      { x: 120, y: 40, width: 80, height: 40 },
      undefined,
      undefined,
    );

    expect(placement).toBeUndefined();
  });
});
