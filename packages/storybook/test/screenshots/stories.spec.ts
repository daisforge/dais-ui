import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  type Browser,
  type BrowserContext,
  type Page,
  test,
} from 'playwright/test';

import { beginVisit, captureStory, type ScreenshotParameters } from './capture';
import { checkFinishedAnimations } from './checkFinishedAnimations';
import {
  checkPersistedColumnOrder,
  persistedOrderStorageKey,
  persistedOrderStoryId,
  restoredColumnOrder,
} from './checkPersistedColumnOrder';
import { checkSnapshot } from './compare';
import { computedStylesEnabled, recordComputedStyles } from './computedStyles';
import { recordDomContract } from './domContract';

// Скриншоты stories собранного Storybook. Одна страница iframe.html на весь
// прогон воркера: stories переключаются через канал превью, без перезагрузки.

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../..',
);
const storybookDir =
  process.env.SCREENSHOT_STORYBOOK_DIR ?? path.join(root, 'dist/storybook');
const baselines = path.join(root, 'packages/storybook/__snapshots__');
const mode = process.env.SCREENSHOT_MODE ?? 'compare';
const artifacts =
  process.env.SCREENSHOT_ARTIFACTS_DIR ?? 'artifacts/screenshots/manual';
const staging = process.env.SCREENSHOT_STAGING_DIR ?? '/staging';
// Для разбора утечек состояния между stories: file — новая страница на каждый
// story-файл. Передаётся из окружения: SCREENSHOT_PAGE_PER=file npm run screenshot:test.
// story — превью загружается заново перед каждой story: так снимаются
// вычисленные стили (npm run computed-styles:capture), чтобы порталы и CSS
// прежних stories не попадали в запись текущей.
const pagePer =
  process.env.SCREENSHOT_PAGE_PER === 'file' ||
  process.env.SCREENSHOT_PAGE_PER === 'story'
    ? process.env.SCREENSHOT_PAGE_PER
    : 'worker';
// Без учёта регистра, как --testPathPattern у прежнего раннера на Jest:
// `screenshot:test -- tablecanvas` находит TableCanvas
const filter = process.env.SCREENSHOT_FILTER
  ? new RegExp(process.env.SCREENSHOT_FILTER, 'i')
  : undefined;

interface IndexEntry {
  id: string;
  type: string;
  importPath: string;
  tags?: string[];
}

// Stories с тегом test, без API-историй; фильтр — регулярное выражение
// пути story-файла.
const index: { entries: Record<string, IndexEntry> } = JSON.parse(
  fs.readFileSync(path.join(storybookDir, 'index.json'), 'utf8'),
);
const files = new Map<string, string[]>();
Object.values(index.entries).forEach((entry) => {
  if (
    entry.type !== 'story' ||
    !entry.tags?.includes('test') ||
    entry.importPath.includes('/API/') ||
    (filter && !filter.test(entry.importPath))
  )
    return;
  files.set(entry.importPath, [
    ...(files.get(entry.importPath) ?? []),
    entry.id,
  ]);
});
if (!files.size) throw new Error('No stories match SCREENSHOT_FILTER');

const record = (id: string, data: object) => {
  fs.mkdirSync(path.join(artifacts, 'stories'), { recursive: true });
  fs.writeFileSync(
    path.join(artifacts, 'stories', `${id}.json`),
    JSON.stringify({ id, ...data }, null, 2),
  );
};

/** Выполняется в браузере: параметры screenshot из story, до её показа. */
async function readParametersInPage(
  storyId: string,
): Promise<ScreenshotParameters> {
  const preview = (
    window as Window & {
      __STORYBOOK_PREVIEW__?: {
        ready(): Promise<void>;
        storyStoreValue?: {
          loadStory(input: { storyId: string }): Promise<{
            parameters?: { screenshot?: ScreenshotParameters };
          }>;
        };
      };
    }
  ).__STORYBOOK_PREVIEW__;
  if (!preview) throw new Error('Storybook preview is unavailable');
  await preview.ready();
  const story = await preview.storyStoreValue?.loadStory({ storyId });
  return story?.parameters?.screenshot ?? {};
}

/**
 * Выполняется в браузере: переключает story через канал превью, как это делает
 * менеджер Storybook, и ждёт окончания render и play.
 */
async function visitInPage(storyId: string) {
  interface Channel {
    on(event: string, listener: (payload: unknown) => void): void;
    off(event: string, listener: (payload: unknown) => void): void;
    emit(event: string, payload: unknown): void;
  }
  const storybook = window as Window & {
    __STORYBOOK_ADDONS_CHANNEL__?: Channel;
    __STORYBOOK_MODULE_CORE_EVENTS__?: Record<string, string>;
  };
  const channel = storybook.__STORYBOOK_ADDONS_CHANNEL__;
  if (!channel) throw new Error('Storybook channel is unavailable');
  // Storybook узнаёт тестовый прогон по user agent и ставит анимации на паузу
  // вместо ожидания их окончания. Эталоны сняты в этом режиме.
  const { userAgent } = navigator;
  if (!userAgent.includes('StorybookTestRunner'))
    Object.defineProperty(navigator, 'userAgent', {
      get: () => `${userAgent} (StorybookTestRunner)`,
      configurable: true,
    });
  const events = storybook.__STORYBOOK_MODULE_CORE_EVENTS__;
  const finished = events?.STORY_FINISHED ?? events?.STORY_RENDERED;
  if (!finished) throw new Error('Storybook core events are unavailable');
  const message = (payload: unknown): string => {
    const value = Array.isArray(payload) ? payload[0] : payload;
    if (value && typeof value === 'object') {
      if ('message' in value) return String(value.message);
      if ('description' in value) return String(value.description);
    }
    return String(value);
  };
  await new Promise<void>((resolve, reject) => {
    const listeners: Record<string, (payload: unknown) => void> = {};
    const done = (error?: string) => {
      Object.entries(listeners).forEach(([event, listener]) =>
        channel.off(event, listener),
      );
      if (error === undefined) resolve();
      else reject(new Error(error));
    };
    listeners[finished] = () => done();
    listeners.storyUnchanged = () => done();
    listeners.storyErrored = (payload) => done(message(payload));
    listeners.storyThrewException = (payload) => done(message(payload));
    listeners.playFunctionThrewException = (payload) => done(message(payload));
    listeners.unhandledErrorsWhilePlaying = (payload) => done(message(payload));
    listeners.storyMissing = (id) => {
      if (id === storyId)
        done('The story was missing when trying to access it.');
    };
    Object.entries(listeners).forEach(([event, listener]) =>
      channel.on(event, listener),
    );
    channel.emit('setCurrentStory', { storyId, viewMode: 'story' });
  });
}

type ContextOptions = Parameters<Browser['newContext']>[0];

interface StorybookPage {
  file: string;
  context: BrowserContext;
  page: Page;
  resources: string[];
  browserErrors: { type: string; message: string }[];
  openMs: number;
  /** Сколько stories уже показано на странице. */
  visited: number;
  /** После story с freshPage страница больше не используется. */
  retired: boolean;
}
let current: StorybookPage | undefined;
const inspectedBrowsers = new WeakSet<Browser>();

/**
 * Chromium в образе разрешает генерический monospace в WenQuanYi Zen Hei Mono,
 * а после первого снимка за пределами viewport (captureBeyondViewport) — в
 * Liberation Mono, до конца жизни страницы. Такой снимок Playwright делает для
 * stories выше экрана, и шрифт зависел бы от того, были ли они раньше на
 * странице. Переводим новую страницу в итоговое состояние сразу и проверяем
 * шрифт, чтобы смена поведения Chromium не прошла незаметно.
 */
async function settleMonospaceFont(context: BrowserContext, page: Page) {
  const session = await context.newCDPSession(page);
  try {
    await session.send('Page.captureScreenshot', {
      captureBeyondViewport: true,
    });
    // Чтение размеров пересчитывает раскладку: без неё шрифты узла пусты.
    await page.evaluate(() => {
      const probe = document.createElement('code');
      probe.id = 'screenshot-monospace-probe';
      probe.textContent = 'monospace';
      document.body.appendChild(probe);
      probe.getBoundingClientRect();
    });
    await session.send('DOM.enable');
    await session.send('CSS.enable');
    const { root } = await session.send('DOM.getDocument', { depth: 0 });
    const { nodeId } = await session.send('DOM.querySelector', {
      nodeId: root.nodeId,
      selector: '#screenshot-monospace-probe',
    });
    const { fonts } = await session.send('CSS.getPlatformFontsForNode', {
      nodeId,
    });
    const families = fonts.map((font) => font.familyName).join(', ');
    if (families !== 'Liberation Mono')
      throw new Error(
        `Unexpected monospace font after settling: ${families || 'none'}`,
      );
  } finally {
    await page.evaluate(() =>
      document.getElementById('screenshot-monospace-probe')?.remove(),
    );
    await session.detach();
  }
}

// Новая страница с iframe.html. Ошибки ресурсов и браузера собираются для отчёта.
async function openStorybook(
  browser: Browser,
  file: string,
  options: ContextOptions,
): Promise<StorybookPage> {
  await current?.context.close();
  const started = performance.now();
  const context = await browser.newContext({
    ...options,
    // Сценарии copy/paste используют настоящий браузерный буфер обмена.
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await context.newPage();
  const opened: StorybookPage = {
    file,
    context,
    page,
    resources: [],
    browserErrors: [],
    openMs: 0,
    visited: 0,
    retired: false,
  };
  page.on('pageerror', (error) =>
    opened.browserErrors.push({
      type: 'pageerror',
      message: error.stack ?? error.message,
    }),
  );
  page.on('console', (consoleMessage) => {
    if (consoleMessage.type() === 'error')
      opened.browserErrors.push({
        type: 'console',
        message: consoleMessage.text(),
      });
  });
  page.on('requestfailed', (request) => {
    if (['image', 'font'].includes(request.resourceType()))
      opened.resources.push(request.url());
  });
  page.on('response', (response) => {
    if (
      response.status() >= 400 &&
      ['image', 'font'].includes(response.request().resourceType())
    )
      opened.resources.push(response.url());
  });
  await page.goto('/iframe.html', { waitUntil: 'load' });
  await settleMonospaceFont(context, page);
  opened.openMs = Math.round(performance.now() - started);
  current = opened;
  return opened;
}

/**
 * Загружает превью заново на той же странице: DOM и состояние модулей прежних
 * stories пропадают, а кеш контекста остаётся — это быстрее новой страницы.
 */
async function reloadStorybook(opened: StorybookPage) {
  const started = performance.now();
  await opened.page.goto('/iframe.html', { waitUntil: 'load' });
  await settleMonospaceFont(opened.context, opened.page);
  opened.openMs = Math.round(performance.now() - started);
  opened.visited = 0;
}

/** Страница для story: прежняя, если её можно переиспользовать, иначе новая. */
async function storybookPage(
  browser: Browser,
  file: string,
  id: string,
  options: ContextOptions,
): Promise<{ opened: StorybookPage; params: ScreenshotParameters }> {
  let opened =
    current && !current.retired && (pagePer !== 'file' || current.file === file)
      ? current
      : await openStorybook(browser, file, options);
  if (pagePer === 'story' && opened.visited > 0) await reloadStorybook(opened);
  const params = await opened.page.evaluate(readParametersInPage, id);
  if (params.freshPage && opened.visited > 0)
    opened = await openStorybook(browser, file, options);
  return { opened, params };
}

test.afterAll(async () => {
  await current?.context.close();
  current = undefined;
});

async function preVisit(
  browser: Browser,
  opened: StorybookPage,
  id: string,
  params: ScreenshotParameters,
) {
  const { page } = opened;
  beginVisit(artifacts, id);
  // Задаём на каждой story: страница общая, режим предыдущей не должен остаться.
  // До рендера, чтобы story с первого кадра видела prefers-reduced-motion.
  await page.emulateMedia({
    reducedMotion: params.reducedMotion ? 'reduce' : 'no-preference',
  });
  // Страница общая для stories всего прогона: хранилища и прокрутку предыдущей
  // story сбрасываем, чтобы снимок не зависел от порядка stories.
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
    window.scrollTo(0, 0);
  });
  if (id === persistedOrderStoryId) {
    // Снимок показывает сохранённый порядок и доступный сброс.
    await page.evaluate(
      ({ key, order }) => localStorage.setItem(key, JSON.stringify(order)),
      { key: persistedOrderStorageKey, order: restoredColumnOrder },
    );
  }
  // Один раз на браузер проверяем программный рендерер: другой GPU может изменить пиксели.
  if (!inspectedBrowsers.has(browser)) {
    const session = await browser.newBrowserCDPSession();
    try {
      const info = await session.send('SystemInfo.getInfo');
      if (
        !info.gpu.devices.some((device) =>
          /SwiftShader/i.test(device.deviceString),
        )
      )
        throw new Error('Canonical SwiftShader renderer is unavailable');
      fs.mkdirSync(artifacts, { recursive: true });
      fs.writeFileSync(
        path.join(artifacts, 'runtime-browser.json'),
        JSON.stringify({ version: browser.version(), ...info }, null, 2),
      );
      // Один раз на браузер проверяем, что захват не теряет animationend.
      await checkFinishedAnimations(browser);
      inspectedBrowsers.add(browser);
    } finally {
      await session.detach();
    }
  }
  // Убираем настоящий указатель заранее, чтобы новая Canvas-таблица
  // не получила случайное состояние наведения.
  await page.mouse.move(0, 0);
  // Ошибки ресурсов и браузера собираются на каждую story заново.
  opened.resources = [];
  opened.browserErrors = [];
  // DOM-таблица пересчитывает размеры внутри ResizeObserver: переход ширины мешает
  // стабильному расчёту. Отключаем переходы только в DOM-таблицах до play.
  // Canvas использует transitionend для размеров, поэтому её переходы сохраняем.
  await page.evaluate(() => {
    if (document.getElementById('screenshot-motion')) return;
    const style = document.createElement('style');
    style.id = 'screenshot-motion';
    style.textContent =
      '.rdg-container-all:has(.rdg), .rdg-container-all:has(.rdg) *, .rdg-container-all:has(.rdg) *::before, .rdg-container-all:has(.rdg) *::after { transition: none !important; }';
    document.head.appendChild(style);
  });
  // Загружаем шрифты до рендера: Canvas сразу должен измерять текст нужным шрифтом.
  await page.evaluate(async () => {
    const samples = ['SB Sans Text', 'SB Sans Display'].flatMap((family) =>
      [100, 300, 400, 500, 600, 700].map(
        (weight) => `${weight} 16px "${family}"`,
      ),
    );
    for (const sample of samples) {
      const loaded = await document.fonts.load(sample, 'Тест Test');
      if (!loaded.length)
        throw new Error(`Required font is missing: ${sample}`);
    }
    await document.fonts.ready;
  });
}

async function postVisit(
  browser: Browser,
  opened: StorybookPage,
  id: string,
  params: ScreenshotParameters,
) {
  const { page } = opened;
  const requiredResourceErrors = () =>
    opened.resources.filter(
      (url) =>
        !params.allowedResourceErrors?.some((allowed) => url.includes(allowed)),
    );
  const failedBeforeCapture = requiredResourceErrors();
  if (failedBeforeCapture.length)
    throw new Error(
      `Required resources failed: ${failedBeforeCapture.join(', ')}`,
    );
  // skip отключает только PNG-проверку; render и play уже выполнены.
  if (params.skip) {
    if (!params.skipReason)
      throw new Error(`screenshot.skip requires skipReason: ${id}`);
    // DOM-контракт пропущенной story не снимаем: её состояние не
    // зафиксировано, как и для PNG.
    // Вычисленные стили снимаем и у неё: для таких stories это единственное
    // сравнение со старой сборкой.
    if (computedStylesEnabled)
      await recordComputedStyles(page, artifacts, id, true);
    record(id, { status: 'skipped', skipReason: params.skipReason });
    return;
  }
  const dir = path.join(artifacts, id);
  const started = Date.now();
  if (id === persistedOrderStoryId) {
    // Новый контекст начинает сценарий с пустого localStorage и позволяет
    // перезагружать страницу, не трогая страницу прогона.
    const scenario = await browser.newContext({
      viewport: { width: 1280, height: 720 },
    });
    try {
      const storyUrl = new URL(
        `iframe.html?id=${encodeURIComponent(persistedOrderStoryId)}&viewMode=story`,
        page.url(),
      ).toString();
      await checkPersistedColumnOrder(await scenario.newPage(), storyUrl);
    } finally {
      await scenario.close();
    }
  }
  let captureDurationMs = 0;
  // DOM-контракт снимаем после захвата, когда анимации завершены, и при любом
  // его исходе: «did not stabilize» и отличие PNG не должны оставлять story
  // без записи, иначе нестабильность скриншотов подменяла бы проверку DOM.
  const image = await captureStory(page, params, dir).finally(async () => {
    captureDurationMs = Date.now() - started;
    await recordDomContract(page, artifacts, id);
    // После DOM-контракта: снятие стилей останавливает анимации story.
    if (computedStylesEnabled)
      await recordComputedStyles(page, artifacts, id, false);
  });
  const failed = requiredResourceErrors();
  if (failed.length)
    throw new Error(`Required resources failed: ${failed.join(', ')}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'actual.png'), image);
  // Обновление сначала пишет в staging; эталоны переносятся после полного прогона.
  if (mode === 'update')
    fs.writeFileSync(path.join(staging, `${id}.png`), image);
  else checkSnapshot(image, path.join(baselines, `${id}.png`), dir);
  record(id, {
    status: mode === 'update' ? 'updated' : 'passed',
    browser: browser.version(),
    durationMs: Date.now() - started,
    captureDurationMs,
    capture: params.capture ?? 'root',
  });
}

files.forEach((ids, file) => {
  test.describe(file, () => {
    ids.forEach((id) => {
      test(id, async ({ browser }, testInfo) => {
        const {
          viewport,
          deviceScaleFactor,
          locale,
          timezoneId,
          contextOptions,
          colorScheme,
          baseURL,
        } = testInfo.project.use;
        // Страницу создаём сами, чтобы она жила дольше одного теста:
        // параметры контекста берём из конфига явно.
        const { opened, params } = await storybookPage(browser, file, id, {
          ...contextOptions,
          viewport,
          deviceScaleFactor,
          locale,
          timezoneId,
          colorScheme,
          baseURL,
        });
        const { openMs } = opened;
        opened.openMs = 0;
        opened.visited += 1;
        if (params.freshPage) opened.retired = true;
        const started = Date.now();
        try {
          await preVisit(browser, opened, id, params);
          const visitStarted = Date.now();
          await opened.page.evaluate(visitInPage, id);
          const visitMs = Date.now() - visitStarted;
          await postVisit(browser, opened, id, params);
          testInfo.annotations.push({
            type: 'timing',
            description: JSON.stringify({ openMs, visitMs }),
          });
        } catch (error) {
          // Снимок страницы помогает понять сбой; исходную ошибку сохраняем.
          const dir = path.join(artifacts, id);
          fs.mkdirSync(dir, { recursive: true });
          await opened.page
            .screenshot({
              path: path.join(dir, 'failure-page.png'),
              timeout: 10_000,
            })
            .catch(() => {});
          record(id, {
            status: 'failed',
            error: String(error),
            resourceErrors: opened.resources,
            browserErrors: opened.browserErrors,
            durationMs: Date.now() - started,
          });
          throw error;
        }
      });
    });
  });
});
