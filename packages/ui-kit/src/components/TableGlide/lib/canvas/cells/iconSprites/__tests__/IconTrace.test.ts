import { describe, expect, it } from 'vitest';
import { IconTrace, attachIconTrace } from '../IconTrace';

const svg = '<svg xmlns="http://www.w3.org/2000/svg"/>';
const url = 'data:image/svg+xml,' + encodeURIComponent(svg);
const tile = (alpha: number) =>
  ({
    width: 1,
    height: 1,
    getContext: () => ({
      getImageData: () => ({ data: Uint8ClampedArray.of(10, 20, 30, alpha) }),
    }),
  } as unknown as HTMLCanvasElement);

describe('история спрайта TableCanvas', () => {
  it('держит первый растр и первое изменение после вытеснения событий и повторного чтения целого растра', () => {
    const trace = new IconTrace();
    trace.resource(7, 's:a', 0, svg, url);
    trace.raster('first', 7, tile(255));
    trace.raster('cache-hit', 7, tile(0));
    for (let i = 0; i < 2200; i += 1) trace.event('cache-hit', 7);
    trace.raster('cache-hit', 7, tile(255));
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
    trace.raster('cache-hit', 7, tile(32));
    expect(JSON.stringify(trace.report())).toBe(before);
  });

  it('связывает общий источник с создавшей его таблицей и явно отмечает непрослеженный прогрев', () => {
    const first = new IconTrace('one'),
      second = new IconTrace('two');
    const releaseFirst = attachIconTrace(first);
    const releaseSecond = attachIconTrace(second);
    try {
      first.resource(15, 's:b', 0, svg, url);
      first.raster('first', 15, tile(255));
      second.resource(15, 's:b', 0, svg, url);
      second.raster('cache-hit', 15, tile(255));
      const shared = second.resources.get(15)!;
      expect(shared.first).toBe(shared.lastRead);
      expect(shared.creator).toBe(first.id);
      expect(first.id).not.toBe(second.id);
      second.resource(16, 's:c', 0, svg, url);
      second.raster('cache-hit', 16, tile(255));
      expect(second.resources.get(16)?.first).toBe('creation-not-observed');
    } finally {
      releaseFirst();
      releaseSecond();
    }
  });
});
