import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'playwright/test';

// Скриншотные тесты stories (stories.spec.ts). Запуск — npm run screenshot:test,
// внутри контейнера конфиг вызывает scripts/screenshots/run.js.
const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../..',
);
// Эталоны сравниваем только в зафиксированном Linux-образе с Chromium.
if (!fs.existsSync('/opt/screenshot-environment.json'))
  throw new Error(
    'Запускайте скриншотные тесты в Docker: npm run screenshot:test.',
  );
const artifacts =
  process.env.SCREENSHOT_ARTIFACTS_DIR ?? 'artifacts/screenshots/manual';
const port = Number(process.env.SCREENSHOT_PORT ?? 4400);
const chromiumArgs: string[] = JSON.parse(
  fs.readFileSync(
    path.join(root, 'scripts/screenshots/chromium-args.json'),
    'utf8',
  ),
);

export default defineConfig({
  testDir: '.',
  testMatch: 'stories.spec.ts',
  outputDir: path.join(artifacts, 'playwright'),
  // Один воркер с одной страницей на прогон, без повторов: упавший тест
  // не перезапускается, нестабильность видна сразу.
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 120_000,
  reporter: [
    ['list'],
    ['json', { outputFile: path.join(artifacts, 'playwright.json') }],
    ['junit', { outputFile: path.join(artifacts, 'junit.xml') }],
  ],
  use: {
    browserName: 'chromium',
    headless: true,
    baseURL: `http://127.0.0.1:${port}`,
    launchOptions: { args: chromiumArgs },
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    locale: 'ru-RU',
    timezoneId: 'UTC',
    contextOptions: { reducedMotion: 'no-preference' },
    colorScheme: 'light',
  },
  // run.js уже раздаёт стенд на этом порту; при прямом запуске сервер поднимет Playwright.
  webServer: {
    command: `node scripts/screenshots/serve.js --root dist/storybook --port ${port}`,
    cwd: root,
    url: `http://127.0.0.1:${port}/iframe.html`,
    reuseExistingServer: true,
  },
});
