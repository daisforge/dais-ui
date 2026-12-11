import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { IconSpriteManager } from '../IconSpriteManager';

const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M1 1L15 15Z"/></svg>';

/** Спрайт создаётся после decode, уведомление слушателю приходит следом */
const loaded = (manager: IconSpriteManager) =>
  new Promise<void>((resolve) => {
    manager.onLoad(() => resolve());
  });

describe('IconSpriteManager', () => {
  const drawImage = vi.fn();
  let getContext: ReturnType<typeof vi.spyOn>;
  let originalDecode: PropertyDescriptor | undefined;

  beforeEach(() => {
    drawImage.mockClear();
    getContext = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue({
        drawImage,
      } as unknown as CanvasRenderingContext2D);
    // В jsdom у Image нет decode, а без него спрайт не создаётся.
    originalDecode = Object.getOwnPropertyDescriptor(
      HTMLImageElement.prototype,
      'decode',
    );
    Object.defineProperty(HTMLImageElement.prototype, 'decode', {
      value: () => Promise.resolve(),
      configurable: true,
    });
  });

  afterEach(() => {
    getContext.mockRestore();
    if (originalDecode) {
      Object.defineProperty(
        HTMLImageElement.prototype,
        'decode',
        originalDecode,
      );
    } else {
      Reflect.deleteProperty(HTMLImageElement.prototype, 'decode');
    }
  });

  it('рисует спрайт на canvas с программной отрисовкой', async () => {
    const manager = new IconSpriteManager();
    const ready = loaded(manager);

    expect(manager.getSprite(svg, 14)).toBeNull();
    await ready;

    expect(getContext).toHaveBeenCalledTimes(1);
    expect(getContext).toHaveBeenCalledWith('2d', {
      willReadFrequently: true,
    });
  });

  it('отдаёт из кэша спрайт нужного размера с нарисованной иконкой', async () => {
    const manager = new IconSpriteManager();
    const ready = loaded(manager);

    manager.getSprite(svg, 14);
    await ready;

    const sprite = manager.getSprite(svg, 14);
    const side = 14 * Math.ceil(window.devicePixelRatio);
    expect(sprite).toBeInstanceOf(HTMLCanvasElement);
    expect([sprite?.width, sprite?.height]).toEqual([side, side]);
    expect(drawImage).toHaveBeenCalledTimes(1);
    expect(drawImage).toHaveBeenCalledWith(
      expect.any(HTMLImageElement),
      0,
      0,
      side,
      side,
    );
    // Повторный запрос не создаёт второй canvas.
    expect(getContext).toHaveBeenCalledTimes(1);
  });
});
