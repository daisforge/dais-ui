import fs from 'node:fs';
import path from 'node:path';

import type { Page } from 'playwright';

import { sameVisualPixels } from './compare';

export interface ScreenshotParameters {
  skip?: boolean;
  skipReason?: string;
  keepState?: boolean;
  capture?: 'root' | 'page';
  /** Ожидаемые ошибки ресурсов в примерах запасного состояния: подстроки URL. */
  allowedResourceErrors?: string[];
  /**
   * Снимать на новой странице: story меняет состояние, которое переживает
   * переключение stories (модули, глобальные обработчики). Следующая story тоже
   * начнёт с новой страницы. Причина — в комментарии рядом с параметром.
   */
  freshPage?: boolean;
  /**
   * Снимать с `prefers-reduced-motion: reduce`: story запускает JS-анимации,
   * которые захват не завершает (Recharts). Причина — в комментарии рядом с
   * параметром.
   */
  reducedMotion?: boolean;
}

// Повторное посещение story (дубль id или повтор после сбоя) завершаем ошибкой,
// чтобы повтор не скрывал нестабильность.
export function beginVisit(artifacts: string, id: string) {
  const folder = path.join(artifacts, 'stories');
  const file = path.join(folder, `${id}.json`);
  if (fs.existsSync(file))
    throw new Error(
      `Repeated story visit rejected (automatic retry or duplicate id): ${id}`,
    );
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ id, status: 'running' }));
}

/** Ждём три попарно одинаковых кадра в общем бюджете времени, без перезапуска story. */
async function stableCapture(
  capture: (
    timeoutMs: number,
    remainingMs: () => number,
  ) => Promise<Uint8Array>,
  options: {
    timeoutMs?: number;
    intervalMs?: number;
    onUnstable?: (frames: Uint8Array[]) => void;
  } = {},
): Promise<Uint8Array> {
  const timeoutMs = options.timeoutMs ?? 10000;
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0)
    throw new Error('Screenshot timeoutMs must be a positive finite number');
  const deadline = performance.now() + timeoutMs;
  const remainingMs = () => {
    const remaining = deadline - performance.now();
    if (remaining <= 0)
      throw Object.assign(new Error('Screenshot capture budget exhausted'), {
        name: 'TimeoutError',
      });
    return remaining;
  };
  const frames: Uint8Array[] = [];
  while (performance.now() < deadline) {
    let frame: Uint8Array;
    try {
      frame = await capture(remainingMs(), remainingMs);
    } catch (error) {
      options.onUnstable?.(frames);
      // Тайм-аут узнаём по имени: его бросают и Playwright, и remainingMs выше.
      if (
        error &&
        typeof error === 'object' &&
        'name' in error &&
        error.name === 'TimeoutError'
      )
        throw new Error(
          `Screenshot did not stabilize: capture exceeded the ${timeoutMs} ms deadline. ${
            'message' in error ? String(error.message) : ''
          }`,
          { cause: error },
        );
      throw error;
    }
    frames.push(frame);
    if (frames.length > 3) frames.shift();
    if (performance.now() >= deadline) break;
    const [first, second, third] = frames;
    // Сравниваем все три пары: небольшие изменения цвета между соседними кадрами
    // не должны накопиться в заметную разницу между первым и третьим.
    if (
      first &&
      second &&
      third &&
      sameVisualPixels(first, second) &&
      sameVisualPixels(second, third) &&
      sameVisualPixels(first, third) &&
      performance.now() < deadline
    )
      return frame;
    const delay = Math.min(
      options.intervalMs ?? 100,
      deadline - performance.now(),
    );
    if (delay > 0)
      await new Promise((resolve) => {
        setTimeout(resolve, delay);
      });
  }
  options.onUnstable?.(frames);
  throw new Error(
    `Screenshot did not stabilize: expected 3 visually identical RGBA frames within ${timeoutMs} ms.`,
  );
}

/** Таймер и отмена RAF находятся в браузере: таймаут в Node оставил бы RAF работающими. */
export async function prepareScreenshotFrame(page: Page, timeoutMs: number) {
  const completed = await page.evaluate(async (budgetMs) => {
    const started = performance.now();
    // Каждое ожидание кадра ограничено общим бюджетом: если браузер не отдаёт
    // кадр, RAF отменяется и подготовка завершается TimeoutError, а не зависает.
    const nextFrame = () =>
      new Promise<boolean>((resolve) => {
        const remaining = budgetMs - (performance.now() - started);
        if (remaining <= 0) {
          resolve(false);
          return;
        }
        let raf = 0;
        const timer = setTimeout(() => {
          cancelAnimationFrame(raf);
          resolve(false);
        }, remaining);
        raf = requestAnimationFrame(() => {
          clearTimeout(timer);
          resolve(performance.now() - started < budgetMs);
        });
      });
    // Storybook 9+ в тестовом окружении (user agent StorybookTestRunner) после
    // рендера ставит анимации на паузу в конечном кадре: стиль pauseAnimations
    // разворачивает их (animation-direction: reverse) и отключает transition.
    // finish() у развёрнутой анимации дал бы начальный кадр, а Canvas без
    // переходов не получает transitionend. Снимаем паузу: дальше анимации
    // завершаются, как без неё.
    document.head.querySelectorAll('style').forEach((style) => {
      if (
        style.textContent?.includes('animation-play-state: paused !important')
      )
        style.remove();
    });
    const filled: Animation[] = [];
    document.getAnimations().forEach((animation) => {
      const timing = animation.effect?.getComputedTiming();
      const endTime = timing?.endTime;
      if (typeof endTime !== 'number' || !Number.isFinite(endTime)) return;
      animation.finish();
      if (timing?.fill === 'forwards' || timing?.fill === 'both')
        filled.push(animation);
    });
    if (filled.length) {
      // animationend и finish браузер отправляет при следующем обновлении анимаций,
      // перед колбэками RAF. Отмена в той же задаче заменила бы animationend на
      // animationcancel, и компоненты, которые размонтируются по animationend
      // (например, StoriesViewer при закрытии), остались бы в DOM.
      if (!(await nextFrame())) return false;
      // Завершённая анимация с fill: forwards/both остаётся активной и держит
      // элемент в отдельном композитном слое. Текст в таком слое растеризуется
      // по-разному от перерисовки к перерисовке. Переносим итоговые значения
      // в inline-стиль и снимаем анимацию: кадр тот же, слой не нужен.
      // Псевдоэлементам inline-стиль не задать, их оставляем как есть.
      filled.forEach((animation) => {
        const effect = animation.effect as KeyframeEffect | null;
        // Обработчик завершения мог удалить элемент или перезапустить анимацию.
        if (
          animation.playState !== 'finished' ||
          !effect?.target?.isConnected ||
          effect.pseudoElement
        )
          return;
        try {
          animation.commitStyles();
          animation.cancel();
        } catch {
          // Элемент без отрисовки (display: none) не принимает commitStyles.
        }
      });
    }
    // Перерисовываем видимую область грида, чтобы проверять и повторную отрисовку фото.
    // Выделение, наведение и данные при этом не меняем.
    const repaint = (
      window as Window & { tableCanvasScreenshotRepaint?: () => number }
    ).tableCanvasScreenshotRepaint;
    const grids = repaint?.() ?? 0;
    if (!grids && document.querySelector('.gdg-table'))
      throw new Error('Canvas snapshot repaint instrumentation is missing');
    return (await nextFrame()) && nextFrame();
  }, timeoutMs);
  if (!completed)
    throw Object.assign(
      new Error('Canvas preparation exceeded capture budget'),
      {
        name: 'TimeoutError',
      },
    );
}

export async function captureStory(
  page: Page,
  params: ScreenshotParameters,
  artifactDir: string,
) {
  // Перед захватом ждём сеть, загрузку изображений и готовность шрифтов.
  // Только явно разрешённые ошибки ресурсов исключаются из этих проверок.
  await page.waitForLoadState('networkidle', { timeout: 10000 });
  const allowed = params.allowedResourceErrors ?? [];
  await page.waitForFunction(
    (ignored) =>
      Array.from(document.images).every(
        (image) =>
          ignored.some((url) => image.src.includes(url)) || image.complete,
      ),
    allowed,
    { timeout: 10000 },
  );
  await page.evaluate(async (ignored) => {
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images)
        .filter((image) => !ignored.some((url) => image.src.includes(url)))
        .map(async (image) => {
          // Загруженное изображение браузер отрисует сам. decode() здесь не
          // вызываем: при GPU-растеризации он запускает повторную растеризацию
          // уменьшенной картинки примерно через 100 мс, и снимок попадает то
          // до неё, то после.
          if (image.complete && image.naturalWidth > 0) return;
          if (!image.complete)
            await new Promise<void>((resolve, reject) => {
              image.addEventListener('load', () => resolve(), { once: true });
              image.addEventListener(
                'error',
                () => reject(new Error(`Image failed: ${image.src}`)),
                { once: true },
              );
            });
          else throw new Error(`Image failed: ${image.src}`);
        }),
    );
  }, allowed);
  if (!params.keepState) await page.mouse.move(0, 0);
  const options = {
    animations: 'disabled' as const,
    caret: 'hide' as const,
    scale: 'css' as const,
  };
  const screenshot =
    params.capture === 'page'
      ? (timeout: number) =>
          page.screenshot({ ...options, fullPage: true, timeout })
      : (timeout: number) =>
          page.locator('#storybook-root').screenshot({ ...options, timeout });
  return stableCapture(
    async (timeout, remainingMs) => {
      await prepareScreenshotFrame(page, timeout);
      // Подготовка и RAF расходуют общий бюджет захвата и сравнения кадров.
      // Передаём оставшееся время: старый timeout или 0 позволили бы превысить лимит.
      return screenshot(remainingMs());
    },
    {
      onUnstable: (frames) => {
        fs.mkdirSync(artifactDir, { recursive: true });
        frames.forEach((frame, i) =>
          fs.writeFileSync(path.join(artifactDir, `unstable-${i}.png`), frame),
        );
      },
    },
  );
}
