/* eslint-disable no-console -- Скрипт Node.js сообщает ошибки и итог прогона в терминал. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

import { collectAtomHashedClasses } from '../dom-contract/atoms.mjs';
import { writeHtmlReport } from './report.js';
import { serveStatic } from './serve.js';

// Точка входа готового Docker-контейнера: раздаёт Storybook, запускает проверки
// и собирает отчёт. Перенос эталонов в проект выполняет docker.js на хосте.
const require = createRequire(import.meta.url);
const mode = process.env.SCREENSHOT_MODE;
if (!['compare', 'update'].includes(mode))
  throw new Error('Invalid SCREENSHOT_MODE');

// Пути внутри контейнера заданы Dockerfile и docker-compose.screenshots.yml.
// /artifacts и /staging смонтированы с хоста; каталог эталонов доступен только для чтения.
const artifacts = process.env.SCREENSHOT_ARTIFACTS_DIR;
const environment = JSON.parse(
  fs.readFileSync('/opt/screenshot-environment.json', 'utf8'),
);
const baselines = '/app/packages/storybook/__snapshots__';
const manifest = path.join(baselines, 'environment.json');
const acceptedStatuses = ['skipped', mode === 'update' ? 'updated' : 'passed'];

// Сохраняем параметры текущего окружения даже при отказе до запуска браузера.
fs.mkdirSync(artifacts, { recursive: true });
fs.writeFileSync(
  path.join(artifacts, 'environment.json'),
  JSON.stringify(environment, null, 2),
);
// Сравнение и частичное обновление допустимы только в окружении исходных эталонов.
// При его смене полный update создаёт согласованный набор PNG и новый environment.json.
if (
  mode === 'compare' ||
  (mode === 'update' && process.env.SCREENSHOT_FILTER)
) {
  if (
    !fs.existsSync(manifest) ||
    JSON.stringify(JSON.parse(fs.readFileSync(manifest, 'utf8'))) !==
      JSON.stringify(environment)
  ) {
    fs.writeFileSync(
      path.join(artifacts, 'preflight.json'),
      JSON.stringify(
        {
          error: 'Baseline environment is missing or incompatible',
          expected: fs.existsSync(manifest)
            ? JSON.parse(fs.readFileSync(manifest, 'utf8'))
            : null,
          actual: environment,
        },
        null,
        2,
      ),
    );
    throw new Error(
      'Baseline environment is missing or incompatible. Run a FULL screenshot:update in the pinned Docker image.',
    );
  }
}
// Проверка DOM-контракта (scripts/dom-contract) идёт вне контейнера, без
// node_modules: список хешированных классов атомов, который строится по
// установленному sdds-finai, кладём рядом с записями stories.
fs.writeFileSync(
  path.join(artifacts, 'dom-contract-atoms.json'),
  JSON.stringify(collectAtomHashedClasses('node_modules')),
);
// Раздаём собранный стенд внутри контейнера; внешний доступ к сети тестам не нужен.
// 127.0.0.1 — адрес самого контейнера, 4400 — выбранный нами порт сервера.
// Порт не публикуется на хост: соседние контейнеры и локальный Storybook ему не мешают.
// Порт передаётся конфигу Playwright, поэтому меняется в одном месте.
const port = 4400;
const { server } = await serveStatic({ root: 'dist/storybook', port });
// Playwright Test с конфигом скриншотов: stories берутся из index.json собранного стенда,
// фильтр (SCREENSHOT_FILTER) — регулярное выражение пути story-файла без учёта регистра.
// playwright.json нужен для сверки количества тестов, junit.xml — для просмотра в CI.
const cli = path.join(
  path.dirname(require.resolve('playwright/package.json')),
  'cli.js',
);
const child = spawn(
  process.execPath,
  [
    cli,
    'test',
    '--config',
    'packages/storybook/test/screenshots/playwright.config.ts',
  ],
  {
    stdio: 'inherit',
    env: { ...process.env, CI: 'true', SCREENSHOT_PORT: String(port) },
  },
);
// Передаём остановку контейнера дочернему процессу, чтобы завершить и Playwright.
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => child.kill(signal));
const status = await new Promise((resolve) => {
  child.on('error', (error) => {
    console.error(error);
    resolve(1);
  });
  child.on('exit', (code) => resolve(code ?? 1));
});
server.close();
// Объединяем результаты Playwright и захвата PNG в машинный и HTML-отчёты.
// Записи stories создаёт stories.spec.ts, включая skip и ошибки render и play.
const records = fs.existsSync(path.join(artifacts, 'stories'))
  ? fs
      .readdirSync(path.join(artifacts, 'stories'))
      .filter((n) => n.endsWith('.json'))
      .map((n) =>
        JSON.parse(fs.readFileSync(path.join(artifacts, 'stories', n), 'utf8')),
      )
  : [];
const report = fs.existsSync(path.join(artifacts, 'playwright.json'))
  ? JSON.parse(fs.readFileSync(path.join(artifacts, 'playwright.json'), 'utf8'))
  : {};
// skipped у Playwright — тесты, которые не запускались; screenshot.skip — это passed.
const stats = report.stats ?? {};
const summary = {
  mode,
  // Проверке DOM-контракта нужно отличать полный прогон от адресного.
  filter: process.env.SCREENSHOT_FILTER ?? '',
  tests:
    (stats.expected ?? 0) +
    (stats.unexpected ?? 0) +
    (stats.flaky ?? 0) +
    (stats.skipped ?? 0),
  passed: stats.expected ?? 0,
  failed: (stats.unexpected ?? 0) + (stats.flaky ?? 0),
  screenshots: records.filter((r) => r.status !== 'skipped').length,
  skipped: records.filter((r) => r.status === 'skipped'),
  records,
};
fs.writeFileSync(
  path.join(artifacts, 'summary.json'),
  JSON.stringify(summary, null, 2),
);
writeHtmlReport(artifacts, summary);
// Нулевой код Playwright недостаточен: каждая выполненная story должна попасть в отчёт.
// Пустой или неполный запуск не разрешает заменять эталоны.
if (
  status === 0 &&
  summary.tests > 0 &&
  records.length === summary.tests &&
  summary.screenshots > 0 &&
  records.every((r) => acceptedStatuses.includes(r.status))
) {
  if (mode === 'update')
    fs.writeFileSync(
      '/staging/environment.json',
      JSON.stringify(environment, null, 2),
    );
  process.exit(0);
}
console.error(
  'Runner failed or screenshot inventory was incomplete/empty; baselines are unchanged.',
);
process.exit(status || 1);
