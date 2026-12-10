/* eslint-disable no-console */

import { exec, spawn } from 'child_process';
import fs from 'fs';
import net from 'net';
import path from 'path';
import { chromium } from 'playwright';
import util from 'util';

import { VITE_PROJECT } from './test-project-constants.js';
import { defaultColor, greenColor, npmCmd, redColor } from './utils.js';

/**
 * Проверка собранного ui-kit в браузере глазами потребителя.
 *
 * Собирает vite-project (tsc -b и vite build) с уже установленным
 * @daisforge/ui (npm run vite-project:install), поднимает vite preview и в
 * Playwright открывает все страницы проекта в светлой и тёмной теме:
 * - на обычных страницах ловит ошибки страницы и console.error;
 * - страница «Entry points» загружает каждую точку входа пакета и рендерит
 *   по одному все компоненты из индекса MCP по их minimalUsage (перед сборкой
 *   скрипт генерирует src/generated/mcpUsages.tsx).
 *
 * Результат сравнивается со снимком browser-check.snapshot.json в проекте:
 * точка входа или компонент, которые в снимке работали, а теперь падают, и
 * новые ошибки на страницах — регрессия, скрипт завершается с кодом 1.
 * Обновить снимок: --update.
 *
 * Флаги:
 *   --update        записать текущий результат в снимок
 *   --skip-build    не собирать проект, взять готовый dist
 *   --project <dir> каталог проекта (по умолчанию packages/vite-project)
 */

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
};

const PROJECT = path.resolve(option('--project') ?? VITE_PROJECT);
const SNAPSHOT = path.join(PROJECT, 'browser-check.snapshot.json');
const REPORT = path.join(PROJECT, 'browser-check-report.json');
const THEMES = ['light', 'dark'];
const ENTRY_PAGE_LABEL = 'Entry points';
const ENTRY_CHECK_TIMEOUT = 180_000;

/** Запускает команду молча; вывод показывает, только если она упала */
const runQuiet = async (command, options = {}) => {
  try {
    await util.promisify(exec)(command, {
      ...options,
      maxBuffer: 50 * 1024 * 1024,
    });
  } catch (error) {
    console.error(error.stdout, error.stderr);
    throw new Error(`Команда завершилась с ошибкой: ${command}`, {
      cause: error,
    });
  }
};

const getFreePort = () =>
  new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });

const waitForServer = async (url, timeout = 30_000) => {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // сервер ещё не поднялся
    }
    // eslint-disable-next-line no-promise-executor-return
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  throw new Error(`vite preview не ответил на ${url} за ${timeout} мс`);
};

const startPreview = async () => {
  const port = await getFreePort();
  // vite напрямую через node, без npx: иначе kill() остановит обёртку npx, а
  // сервер останется висеть
  const viteBin = path.join(PROJECT, 'node_modules/vite/bin/vite.js');
  const child = spawn(
    process.execPath,
    [viteBin, 'preview', '--port', String(port), '--strictPort'],
    { cwd: PROJECT, stdio: 'ignore' },
  );
  const url = `http://localhost:${port}/`;
  await waitForServer(url);
  return { url, stop: () => child.kill() };
};

/** Сетевые сбои внешних ресурсов (шрифты, CDN) — не ошибка кода */
const isNetworkNoise = (text) => text.startsWith('Failed to load resource');

/** Открывает страницу проекта и возвращает её ошибки */
const visitPage = async (page, url, theme, index) => {
  const errors = [];
  const onPageError = (error) =>
    errors.push(`pageerror: ${error.message.split('\n')[0]}`);
  const onConsole = (msg) => {
    if (msg.type() !== 'error' || isNetworkNoise(msg.text())) return;
    errors.push(`console.error: ${msg.text().split('\n')[0].slice(0, 300)}`);
  };
  page.on('pageerror', onPageError);
  page.on('console', onConsole);
  try {
    await page.goto(url);
    await page.waitForSelector('.home-card');
    if (theme !== 'light') await page.selectOption('.theme-select', theme);
    const card = page.locator('.home-card').nth(index);
    const label = (await card.locator('.home-card-label').textContent()).trim();
    await card.click();
    await page.waitForLoadState('networkidle');
    let entryCheck;
    if (label === ENTRY_PAGE_LABEL) {
      await page.waitForFunction(() => window.__DF_ENTRY_CHECK__?.done, null, {
        timeout: ENTRY_CHECK_TIMEOUT,
      });
      entryCheck = await page.evaluate(() => window.__DF_ENTRY_CHECK__);
    } else {
      await page.waitForTimeout(1000);
    }
    return { label, errors, entryCheck };
  } finally {
    page.off('pageerror', onPageError);
    page.off('console', onConsole);
  }
};

const toStatus = ({ ok, error }) => (ok ? 'ok' : `error: ${error}`);
const mapValues = (object, fn) =>
  Object.fromEntries(Object.entries(object).map(([k, v]) => [k, fn(v)]));

const collect = async (url) => {
  const browser = await chromium.launch();
  const result = { pages: {}, entries: {}, components: {} };
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto(url);
    await page.waitForSelector('.home-card');
    const count = await page.locator('.home-card').count();
    for (const theme of THEMES) {
      for (let index = 0; index < count; index += 1) {
        const visit = await visitPage(page, url, theme, index);
        const key = `${visit.label} (${theme})`;
        if (visit.entryCheck) {
          // Точки входа и компоненты не зависят от темы: берём светлую
          if (theme === 'light') {
            result.entries = mapValues(visit.entryCheck.entries, toStatus);
            result.components = mapValues(
              visit.entryCheck.components,
              toStatus,
            );
          }
          // Ошибки примеров уже записаны по компонентам; в тексте ошибок
          // страницы минифицированные имена, они меняются от сборки к сборке
          result.pages[key] = visit.entryCheck.fatal
            ? [visit.entryCheck.fatal]
            : [];
        } else {
          result.pages[key] = visit.errors;
        }
        const errorCount = result.pages[key].length;
        console.log(
          `${errorCount ? redColor : greenColor}${key}: ошибок ${errorCount}${defaultColor}`,
        );
      }
    }
  } finally {
    await browser.close();
  }
  return result;
};

/**
 * Регрессия — что в снимке работало, а теперь падает или пропало.
 * Текст ошибки не сравнивается: в нём минифицированные имена, они меняются
 * от сборки к сборке
 */
const compare = (snapshot, current) => {
  const regressions = [];
  const improvements = [];
  ['entries', 'components'].forEach((kind) => {
    Object.entries(snapshot[kind] ?? {}).forEach(([name, was]) => {
      const now = current[kind][name];
      if (now === undefined) {
        regressions.push(`${kind}/${name}: пропало (в снимке — ${was})`);
      } else if (was === 'ok' && now !== 'ok') {
        regressions.push(`${kind}/${name}: ${now}`);
      } else if (was !== 'ok' && now === 'ok') {
        improvements.push(`${kind}/${name}: теперь работает`);
      }
    });
    Object.keys(current[kind]).forEach((name) => {
      if (!(name in (snapshot[kind] ?? {}))) {
        improvements.push(`${kind}/${name}: новое (${current[kind][name]})`);
      }
    });
  });
  Object.entries(current.pages).forEach(([page, errors]) => {
    const known = new Set(snapshot.pages?.[page] ?? []);
    errors
      .filter((error) => !known.has(error))
      .forEach((error) => regressions.push(`страница ${page}: ${error}`));
  });
  return { regressions, improvements };
};

async function main() {
  const uiKit = path.join(PROJECT, 'node_modules/@daisforge/ui/package.json');
  if (!fs.existsSync(uiKit)) {
    throw new Error(
      `В ${PROJECT} не установлен @daisforge/ui: сначала npm run vite-project:install`,
    );
  }
  const { version } = JSON.parse(fs.readFileSync(uiKit, 'utf8'));
  console.log(`Проверка @daisforge/ui ${version} в ${PROJECT}`);

  if (!flag('--skip-build')) {
    await runQuiet(
      `node scripts/test-project-generate-usages.js --project "${PROJECT}"`,
    );
    console.log('Сборка проекта (tsc -b и vite build)...');
    await runQuiet(`${npmCmd} run build`, { cwd: PROJECT });
  }

  const preview = await startPreview();
  let current;
  try {
    current = await collect(preview.url);
  } finally {
    preview.stop();
  }

  fs.writeFileSync(REPORT, `${JSON.stringify(current, null, 2)}\n`);
  const entryErrors = Object.values(current.entries).filter((s) => s !== 'ok');
  const componentErrors = Object.values(current.components).filter(
    (s) => s !== 'ok',
  );
  console.log(
    `Точек входа: ${Object.keys(current.entries).length}, с ошибкой ${entryErrors.length}. ` +
      `Компонентов из MCP: ${Object.keys(current.components).length}, не рендерятся по minimalUsage ${componentErrors.length}. ` +
      `Подробно: ${REPORT}`,
  );

  if (flag('--update')) {
    fs.writeFileSync(SNAPSHOT, `${JSON.stringify(current, null, 2)}\n`);
    console.log(`${greenColor}Снимок обновлён: ${SNAPSHOT}${defaultColor}`);
    return;
  }
  if (!fs.existsSync(SNAPSHOT)) {
    throw new Error(`Нет снимка ${SNAPSHOT}: запустите с --update`);
  }

  const snapshot = JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8'));
  const { regressions, improvements } = compare(snapshot, current);
  improvements.forEach((item) => console.log(`  + ${item}`));
  if (improvements.length) {
    console.log('Улучшения и новое: проверьте и обновите снимок (--update).');
  }
  if (regressions.length) {
    regressions.forEach((item) =>
      console.log(`${redColor}  - ${item}${defaultColor}`),
    );
    throw new Error(`Регрессий: ${regressions.length}`);
  }
  console.log(`${greenColor}👍 Регрессий нет${defaultColor}`);
}

main().catch((error) => {
  console.error(`${redColor}${error.message}${defaultColor}`);
  process.exitCode = 1;
});
