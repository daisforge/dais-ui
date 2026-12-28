// Тест перекрытий (N3): правило потребителя на styled-components перекрывает
// стили библиотеки так же, как в develop, — при любом порядке CSS.
//
// Раньше стили библиотеки жили в styled-components, и правило потребителя той
// же специфичности побеждало всегда. Теперь они в статическом CSS, и исход
// зависит от порядка в документе: CSS библиотеки в <head> до тега
// styled-components — побеждает потребитель, приехал с ленивым чанком после
// тега — побеждает библиотека. Скриншоты, отчёты API и снимки экспортов и DOM
// этого не видят.
//
//   npm run vite-project:install            — собрать ui-kit и поставить в проект
//   npm run vite-project:overrides-check    — собрать приложение и прогнать случаи
//   … -- --skip-build                       — взять готовую сборку приложения
//   … -- --case <имя>                       — только один случай (можно несколько раз)
//   … -- --rules                            — правила и у известных расхождений
//   … -- --project <каталог>                — другой каталог проекта
//
// Приложение — packages/vite-project/overrides: случаи в src/cases, по файлу на
// случай. Каждый случай открывается дважды на собранном пакете: before.html
// импортирует его статически, after.html — лениво после первого рендера
// styled-components. Каждый прогон сам проверяет своё предусловие (verdict.mjs,
// preconditionProblems) и сверяет вычисленные стили с ожиданием случая —
// значением на сборке develop. У красного замера печатаются правила, которые
// спорят за свойство: вес, таблица стилей и её номер в документе, стрелка —
// победитель.
//
// Красные замеры сверяются со списком известных расхождений
// overrides/known-diffs.json: проверка падает и на новом расхождении, и на
// записи списка, которая уже позеленела. Подробный результат —
// overrides-report.json в каталоге проекта.
import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { promisify } from 'node:util';

import { chromium } from 'playwright';

import { VITE_PROJECT } from '../test-project-constants.js';
import { defaultColor, greenColor, redColor } from '../utils.js';
import {
  compareWithKnown,
  countPairs,
  ORDER_TITLES,
  ORDERS,
  preconditionProblems,
  redChecks,
  specificity,
  staleEntries,
  winnerIndex,
} from './verdict.mjs';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const options = (name) =>
  args.flatMap((arg, index) => (arg === name ? [args[index + 1]] : []));

const PROJECT = path.resolve(options('--project')[0] ?? VITE_PROJECT);
const APP = path.join(PROJECT, 'overrides');
const KNOWN = path.join(APP, 'known-diffs.json');
const REPORT = path.join(PROJECT, 'overrides-report.json');
const READY_TIMEOUT = 60_000;
const TARGET_TIMEOUT = 15_000;

const bin = (file) => path.join(PROJECT, 'node_modules', file);

/** Запускает node-скрипт проекта молча; вывод показывает, только если он упал */
const runNode = async (script, scriptArgs) => {
  try {
    await promisify(execFile)(process.execPath, [script, ...scriptArgs], {
      cwd: PROJECT,
      maxBuffer: 50 * 1024 * 1024,
    });
  } catch (error) {
    console.error(error.stdout, error.stderr);
    throw new Error(
      `Команда завершилась с ошибкой: ${path.basename(script)} ${scriptArgs.join(' ')}`,
      { cause: error },
    );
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
    await new Promise((resolve) => {
      setTimeout(resolve, 300);
    });
  }
  throw new Error(`vite preview не ответил на ${url} за ${timeout} мс`);
};

const startPreview = async () => {
  const port = await getFreePort();
  // vite напрямую через node, без npx: иначе kill() остановит обёртку npx, а
  // сервер останется висеть
  const child = spawn(
    process.execPath,
    [
      bin('vite/bin/vite.js'),
      'preview',
      '--config',
      path.join(APP, 'vite.config.ts'),
      '--port',
      String(port),
      '--strictPort',
    ],
    { cwd: PROJECT, stdio: 'ignore' },
  );
  const url = `http://localhost:${port}/`;
  await waitForServer(`${url}before.html`);
  return { url, stop: () => child.kill() };
};

/** Список случаев страницы: имена файлов из cases/ */
const listCases = async (browser, url, order) => {
  const page = await browser.newPage();
  try {
    await page.goto(`${url}${order}.html`);
    await page.waitForFunction(() => window.__DF_OVERRIDES__);
    return await page.evaluate(() => window.__DF_OVERRIDES__.cases);
  } finally {
    await page.close();
  }
};

/**
 * Замер после того, как значение перестало меняться: у состояний атомов
 * (`:hover`) есть transition, и первое чтение попадает в его середину.
 */
const stableMeasure = async (page, index) => {
  let previous;
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const current = await page.evaluate(
      (checkIndex) => window.__DF_OVERRIDES__.measure(checkIndex),
      index,
    );
    if (previous && previous.actual === current.actual) return current;
    previous = current;
    await page.waitForTimeout(100);
  }
  return previous;
};

/** Условие, под которым у атомов лежат правила `:hover` */
const HOVER_MEDIA = '(hover: hover) and (pointer: fine)';

/**
 * Предусловие замера с наведением: курсор действительно над элементом, а
 * браузер сообщает о наведении и точном указателе. Иначе правила `:hover`
 * атомов не применяются, и замер ничего не говорит о перекрытии.
 */
const hoverProblem = (page, selector) =>
  page.evaluate(
    ({ target, media }) => {
      if (!document.querySelector(target)?.matches(':hover'))
        return `наведение на ${target} не сработало`;
      if (!window.matchMedia(media).matches)
        return `браузер не сообщает «${media}»: правила наведения атомов не применяются`;
      return undefined;
    },
    { target: selector, media: HOVER_MEDIA },
  );

/** Один прогон: случай в одном порядке CSS, на чистой странице */
const runCase = async (browser, url, caseId, order) => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  const run = { caseId, order, problems: [], checks: [] };
  page.on('pageerror', (error) =>
    run.problems.push(`ошибка страницы: ${error.message.split('\n')[0]}`),
  );
  try {
    await page.goto(`${url}${order}.html?case=${encodeURIComponent(caseId)}`);
    await page.waitForFunction(
      () => ['ready', 'error'].includes(window.__DF_OVERRIDES__?.status),
      null,
      { timeout: READY_TIMEOUT },
    );
    const state = await page.evaluate(() => {
      const { status, error, title, finding, checks, facts } =
        window.__DF_OVERRIDES__;
      return { status, error, title, finding, checks, facts };
    });
    Object.assign(run, { title: state.title, finding: state.finding });
    if (state.status === 'error') {
      run.problems.push(`случай не отрисовался: ${state.error}`);
      return run;
    }

    for (const [index, check] of state.checks.entries()) {
      const found = await page
        .waitForSelector(check.target, {
          state: 'attached',
          timeout: TARGET_TIMEOUT,
        })
        .then(() => true)
        .catch(() => false);
      if (found && check.hover) {
        await page.hover(check.hover);
        const problem = await hoverProblem(page, check.hover);
        if (problem) run.problems.push(problem);
      } else await page.mouse.move(0, 0);
      const measured = found ? await stableMeasure(page, index) : undefined;
      run.checks.push({
        name: check.name,
        target: check.target + (check.pseudo ?? ''),
        property: check.property,
        expected: check.expected,
        actual: measured?.found ? measured.actual : '(элемент не найден)',
        ok: Boolean(measured?.found) && measured.actual === check.expected,
        matched: measured?.found ? measured.matched : [],
      });
    }

    // Предусловие читается после замеров: оно относится к документу, в
    // котором они сделаны, вместе с CSS, приехавшим по ходу рендера случая
    const { sheets, probe } = await page.evaluate(() => ({
      sheets: window.__DF_OVERRIDES__.sheets(),
      probe: window.__DF_OVERRIDES__.probe(),
    }));
    Object.assign(run, { sheets, probe, facts: state.facts });
    run.problems.push(
      ...preconditionProblems({ order, facts: state.facts, sheets, probe }),
    );
  } catch (error) {
    run.problems.push(`прогон не завершился: ${error.message.split('\n')[0]}`);
  } finally {
    await context.close();
  }
  return run;
};

const formatSpecificity = (selector) => `(${specificity(selector).join(',')})`;

/** Правила, которые спорят за свойство: где лежат, вес, кто победил */
const printMatched = ({ matched }, sheets) => {
  const winner = winnerIndex(matched);
  matched.forEach((rule, index) => {
    const sheet = sheets[rule.sheet];
    const where = `#${rule.sheet} ${sheet.kind}${sheet.kind === 'sc' ? '' : ` ${sheet.label}`}`;
    console.log(
      `      ${index === winner ? '→' : ' '} ${formatSpecificity(rule.selector)} ${where}: ${rule.context}${rule.selector} { ${rule.property}: ${rule.value}${rule.important ? ' !important' : ''} }`,
    );
  });
};

const printRun = (run, known, showRules) => {
  const label = `${run.caseId} [${ORDER_TITLES[run.order]}]`;
  if (run.problems.length) {
    console.log(`${redColor}! ${label}: прогон недействителен${defaultColor}`);
    run.problems.forEach((problem) => console.log(`    ${problem}`));
  }
  run.checks.forEach((check) => {
    const result = `${label} — ${check.name}: ${check.property} = ${check.actual}`;
    if (check.ok) {
      console.log(`${greenColor}✓ ${result}${defaultColor}`);
      return;
    }
    const expected = `${result}, ожидалось ${check.expected}`;
    const isKnown = known[run.caseId]?.[run.order]?.includes(check.name);
    console.log(
      isKnown
        ? `✗ ${expected} — известное расхождение`
        : `${redColor}✗ ${expected}${defaultColor}`,
    );
    if ((!isKnown || showRules) && run.sheets) printMatched(check, run.sheets);
  });
};

const printTable = (caseIds, runs) => {
  const verdict = (caseId, order) => {
    const run = runs.find(
      (item) => item.caseId === caseId && item.order === order,
    );
    if (!run) return '—';
    if (run.problems.length) return 'недействителен';
    return run.checks.every(({ ok }) => ok) ? 'зелёный' : 'красный';
  };
  const width = Math.max(...caseIds.map((id) => id.length), 6);
  console.log(
    `\n${'Случай'.padEnd(width)}  ${ORDERS.map((order) => ORDER_TITLES[order].padEnd(14)).join('  ')}`,
  );
  caseIds.forEach((caseId) =>
    console.log(
      `${caseId.padEnd(width)}  ${ORDERS.map((order) => verdict(caseId, order).padEnd(14)).join('  ')}`,
    ),
  );
};

const describeItem = ({ caseId, order, name }) =>
  `  ${caseId} [${ORDER_TITLES[order]}] — ${name}`;

async function main() {
  const uiKit = bin('@daisforge/ui/package.json');
  if (!fs.existsSync(uiKit))
    throw new Error(
      `В ${PROJECT} не установлен @daisforge/ui: сначала npm run vite-project:install`,
    );
  const { version } = JSON.parse(fs.readFileSync(uiKit, 'utf8'));
  console.log(`Тест перекрытий: @daisforge/ui ${version} в ${PROJECT}`);

  if (!flag('--skip-build')) {
    console.log('Сборка приложения (tsc и vite build)...');
    await runNode(bin('typescript/bin/tsc'), [
      '-p',
      path.join(APP, 'tsconfig.json'),
    ]);
    await runNode(bin('vite/bin/vite.js'), [
      'build',
      '--config',
      path.join(APP, 'vite.config.ts'),
    ]);
  }

  const only = options('--case');
  const known = fs.existsSync(KNOWN)
    ? JSON.parse(fs.readFileSync(KNOWN, 'utf8'))
    : {};
  const preview = await startPreview();
  const browser = await chromium.launch();
  const runs = [];
  let caseIds;
  try {
    const lists = {};
    for (const order of ORDERS)
      lists[order] = await listCases(browser, preview.url, order);
    if (JSON.stringify(lists.before) !== JSON.stringify(lists.after))
      throw new Error(
        `Страницы видят разные случаи: ${lists.before} и ${lists.after}`,
      );
    const unknown = only.filter((caseId) => !lists.before.includes(caseId));
    if (unknown.length) throw new Error(`Нет случаев: ${unknown.join(', ')}`);
    caseIds = only.length ? only : lists.before;
    for (const caseId of caseIds)
      for (const order of ORDERS) {
        const run = await runCase(browser, preview.url, caseId, order);
        printRun(run, known, flag('--rules'));
        runs.push(run);
      }
  } finally {
    await browser.close();
    preview.stop();
  }

  const actual = redChecks(runs);
  fs.writeFileSync(
    REPORT,
    `${JSON.stringify({ version, red: actual, runs }, null, 2)}\n`,
  );
  printTable(caseIds, runs);

  const invalid = runs.filter(({ problems }) => problems.length);
  const empty = runs.filter(({ checks }) => !checks.length);
  const { unexpected, fixed } = compareWithKnown({
    actual,
    known,
    ranCases: caseIds,
  });
  // Запись о несуществующем замере видна только в полном прогоне: в адресном
  // случаи вне фильтра не открываются
  const stale = only.length
    ? []
    : staleEntries(
        known,
        Object.fromEntries(
          runs.map((run) => [run.caseId, run.checks.map(({ name }) => name)]),
        ),
      );
  const stalePairs = new Set(stale.map(describeItem));
  const reallyFixed = fixed.filter(
    (item) => !stalePairs.has(describeItem(item)),
  );

  console.log(
    `\nСлучаев: ${caseIds.length}, прогонов: ${runs.length}. Красных пар «случай, порядок»: ${countPairs(actual)}, в списке известных расхождений: ${countPairs(known)}.`,
  );
  if (invalid.length)
    console.error(
      `${redColor}Недействительных прогонов: ${invalid.length} — предусловие не выполнено или случай не отрисовался, см. выше. Список известных расхождений их не покрывает.${defaultColor}`,
    );
  if (empty.length)
    console.error(
      `${redColor}Случаи без замеров:\n${empty.map(({ caseId, order }) => `  ${caseId} [${ORDER_TITLES[order]}]`).join('\n')}${defaultColor}`,
    );
  if (unexpected.length)
    console.error(
      `${redColor}Новые расхождения с develop — перекрытие потребителя работает не так, как раньше:\n${unexpected.map(describeItem).join('\n')}\nИсправь стили компонента. Запись в known-diffs.json добавляется только вместе с новым случаем, который воспроизводит уже известную находку.${defaultColor}`,
    );
  if (reallyFixed.length)
    console.error(
      `${redColor}Исправлено, но осталось в списке — удали записи из ${path.relative(process.cwd(), KNOWN)}:\n${reallyFixed.map(describeItem).join('\n')}${defaultColor}`,
    );
  if (stale.length)
    console.error(
      `${redColor}Записи списка о несуществующих случаях, порядках или замерах — удали или исправь:\n${stale.map(describeItem).join('\n')}${defaultColor}`,
    );
  const failed =
    invalid.length +
    empty.length +
    unexpected.length +
    reallyFixed.length +
    stale.length;
  if (failed) return 1;
  console.log(
    `${greenColor}Перекрытия совпадают с develop${countPairs(known) ? ' с учётом списка известных расхождений' : ''}.${defaultColor}`,
  );
  return 0;
}

main().then(
  (code) => {
    process.exitCode = code;
  },
  (error) => {
    console.error(error);
    process.exitCode = 1;
  },
);
