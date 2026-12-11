import { afterEach, describe, expect, it, vi } from 'vitest';
import { IconTrace, attachIconTrace, identifyIcon } from '../IconTrace';

const svg = '<svg xmlns="http://www.w3.org/2000/svg"/>';
const url = 'data:image/svg+xml,' + encodeURIComponent(svg);
// Браузерный сценарий проверяет растр, здесь отслеживаем источник и порядок чтения.
function rig() {
  const values = new WeakMap<HTMLCanvasElement, number>();
  const frames = new Map<number, FrameRequestCallback>();
  const scratches = new Set<HTMLCanvasElement>();
  let next = 0;
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    next += 1;
    frames.set(next, cb);
    return next;
  });
  vi.stubGlobal('cancelAnimationFrame', (handle: number) =>
    frames.delete(handle),
  );
  const read = vi.fn();
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
    function (this: HTMLCanvasElement, _type, options) {
      const canvas = this;
      if (options?.willReadFrequently) scratches.add(canvas);
      // Для теста достаточно операций контекста, которые использует трассировка.
      return {
        canvas,
        getTransform: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }),
        clearRect: () => values.delete(canvas),
        drawImage: (src: HTMLCanvasElement) =>
          values.set(canvas, values.get(src) ?? 255),
        getImageData: (
          _x: number,
          _y: number,
          width: number,
          height: number,
        ) => {
          read(canvas);
          return {
            data: Uint8ClampedArray.from(
              { length: width * height * 4 },
              (_, n) => (n % 4 === 3 ? (values.get(canvas) ?? 0) : 10),
            ),
          };
        },
      } as unknown as CanvasRenderingContext2D;
    },
  );
  const tile = (id: number, alpha: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    values.set(canvas, alpha);
    identifyIcon(canvas, id);
    return canvas;
  };
  const cell = document.createElement('canvas').getContext('2d')!;
  return {
    tile,
    read,
    scratches,
    values,
    draw: (trace: IconTrace, image: HTMLCanvasElement) =>
      trace.painted(cell, image, [0, 0, 1, 1], [1, 2]),
    frame: () => Array.from(frames.values()).forEach((fn) => fn(0)),
  };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('история спрайта TableCanvas', () => {
  it('держит первый растр и первое изменение после вытеснения событий и повторного чтения целого растра', () => {
    const trace = new IconTrace();
    const h = rig();
    const sprite = h.tile(7, 255);
    trace.resource(7, 's:a', 0, svg, url);
    trace.raster('first', 7, sprite);
    trace.raster('cache-hit', 7, sprite);
    h.draw(trace, sprite);
    expect(h.read).not.toHaveBeenCalled();
    h.frame();
    expect(typeof trace.resources.get(7)?.first).toBe('number');
    h.values.set(sprite, 0);
    h.draw(trace, sprite);
    h.frame();
    for (let i = 0; i < 2200; i += 1) trace.event('cache-hit', 7);
    h.values.set(sprite, 255);
    h.draw(trace, sprite);
    h.frame();
    expect(h.scratches.size).toBe(1);
    expect(h.read.mock.calls.every(([canvas]) => h.scratches.has(canvas))).toBe(
      true,
    );
    const r = trace.resources.get(7)!;
    expect(r.first).toBe(r.lastRead);
    expect(r.firstChangedRead?.pixels).not.toBe(r.first);
    expect(trace.report()).toMatchObject({
      dropped: { events: expect.any(Number) },
    });
    const { events } = trace.report();
    expect(events).toHaveLength(2048);
    trace.freeze();
    const before = JSON.stringify(trace.report());
    trace.raster('cache-hit', 7, sprite);
    expect(JSON.stringify(trace.report())).toBe(before);
  });

  it('сравнивает прогретый спрайт с эталоном и сохраняет существенную потерю альфы', async () => {
    const h = rig();
    vi.stubGlobal(
      'Image',
      class {
        decode() {
          return Promise.resolve();
        }
      },
    );
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const trace = new IconTrace();
    for (const [id, alpha] of [
      [1, 224],
      [2, 0],
    ] as const) {
      const sprite = h.tile(id, alpha);
      sprite.width = 2;
      sprite.height = 2;
      trace.resource(id, 's:test@2', 0, svg, url);
      trace.raster('cache-hit', id, sprite);
      h.draw(trace, sprite);
    }
    h.frame();
    await trace.readyReport();
    expect(trace.resources.get(1)?.alphaMismatch).toBeUndefined();
    const broken = trace.resources.get(2)!;
    expect(broken.first).toBe('creation-not-observed');
    expect(broken.controls?.sameImage.pixels).toBe('creation-not-observed');
    expect(broken.alphaMismatch).toMatchObject({
      pixels: broken.firstCacheSample,
      reference: broken.controls?.freshDecode.pixels,
      significantAlpha: 4,
    });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('связывает общий источник с создавшей его таблицей и явно отмечает непрослеженный прогрев', () => {
    const h = rig();
    const sprite = h.tile(15, 255);
    const first = new IconTrace('one'),
      second = new IconTrace('two');
    const releaseFirst = attachIconTrace(first);
    const releaseSecond = attachIconTrace(second);
    try {
      first.resource(15, 's:b', 0, svg, url);
      first.raster('first', 15, sprite);
      second.resource(15, 's:b', 0, svg, url);
      second.raster('cache-hit', 15, sprite);
      h.draw(second, sprite);
      h.frame();
      const shared = second.resources.get(15)!;
      expect(shared.first).toBe(shared.lastRead);
      expect(shared.creator).toBe(first.id);
      expect(first.id).not.toBe(second.id);
      second.resource(16, 's:c', 0, svg, url);
      const warm = h.tile(16, 255);
      second.raster('cache-hit', 16, warm);
      h.draw(second, warm);
      h.frame();
      expect(second.resources.get(16)?.first).toBe('creation-not-observed');
    } finally {
      releaseFirst();
      releaseSecond();
    }
  });
});
