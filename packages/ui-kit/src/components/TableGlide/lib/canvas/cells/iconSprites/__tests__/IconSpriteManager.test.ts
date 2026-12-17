import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { IconSpriteManager as Manager } from '../IconSpriteManager';

let IconSpriteManager: typeof Manager;

const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M1 1L15 15Z"/></svg>';

const FLAG = 'tableCanvas.iconRendering';

/** Спрайт создаётся после decode, уведомление слушателю приходит следом */
const loaded = (manager: Manager) =>
  new Promise<void>((resolve) => {
    manager.onLoad(() => resolve());
  });

describe('IconSpriteManager', () => {
  const drawImage = vi.fn();
  let getContext: ReturnType<typeof vi.spyOn>;
  let originalDecode: PropertyDescriptor | undefined;

  beforeEach(async () => {
    // Каждый тест моделирует новую загрузку страницы со своим режимом.
    vi.resetModules();
    ({ IconSpriteManager } = await import('../IconSpriteManager'));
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
    vi.restoreAllMocks();
    localStorage.clear();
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

  /** Создаёт спрайт и возвращает аргументы, с которыми запрошен его контекст */
  const contextArgs = async () => {
    const manager = new IconSpriteManager();
    const ready = loaded(manager);

    expect(manager.getSprite(svg, 14)).toBeNull();
    await ready;

    expect(getContext).toHaveBeenCalledTimes(1);
    return getContext.mock.calls[0];
  };

  it('по умолчанию создаёт контекст спрайта без дополнительных настроек', async () => {
    expect(await contextArgs()).toStrictEqual(['2d']);
  });

  it('с флагом sprite-cpu запрашивает оптимизацию чтения спрайта', async () => {
    localStorage.setItem(FLAG, 'sprite-cpu');

    expect(await contextArgs()).toStrictEqual([
      '2d',
      { willReadFrequently: true },
    ]);
  });

  it('другое значение флага не меняет способ отрисовки', async () => {
    localStorage.setItem(FLAG, 'decoded-svg');

    expect(await contextArgs()).toStrictEqual(['2d']);
  });

  it('создаёт спрайт как обычно, если хранилище недоступно', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError');
    });

    expect(await contextArgs()).toStrictEqual(['2d']);
    expect(drawImage).toHaveBeenCalledTimes(1);
  });

  it('сохраняет режим первого запроса при смене флага во время decode и для второго менеджера', async () => {
    localStorage.setItem(FLAG, 'sprite-cpu');
    const first = new IconSpriteManager();
    const ready = loaded(first);
    first.getSprite(svg, 14);
    // Обработчик выполненного промиса decode ещё не мог создать canvas.
    localStorage.removeItem(FLAG);
    await ready;

    const second = new IconSpriteManager();
    const next = loaded(second);
    second.getSprite(svg, 20);
    await next;

    expect(getContext.mock.calls).toEqual([
      ['2d', { willReadFrequently: true }],
      ['2d', { willReadFrequently: true }],
    ]);
  });

  it('читает флаг один раз на все спрайты', async () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem');
    const manager = new IconSpriteManager();

    let ready = loaded(manager);
    manager.getSprite(svg, 14);
    await ready;
    ready = loaded(manager);
    manager.getSprite(svg, 20);
    await ready;

    expect(getContext).toHaveBeenCalledTimes(2);
    expect(getItem).toHaveBeenCalledTimes(1);
    expect(getItem).toHaveBeenCalledWith(FLAG);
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
