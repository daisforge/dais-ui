// DOM-контракт stories: сочетания нехешированных классов и имён
// data-атрибутов на элементах, по которым потребители стилизуют компоненты. Их
// пропажу не видят ни TypeScript, ни отчёты API, ни PNG.
//
//   npm run dom-contract:check             — сверить последний прогон скриншотов со снимком
//   npm run dom-contract:check -- <каталог> — сверить прогон из каталога (…/run-1)
//   npm run dom-contract:update            — перенести DOM последнего прогона в снимок
//
// DOM снимает раннер скриншотов (npm run screenshot:test, в Docker): запись на
// story в <каталог прогона>/dom-contract. Проверка не зависит от исхода
// сравнения PNG: запись есть и у story, чей скриншот не совпал или не
// стабилизировался. У stories с screenshot.skip DOM не снимается: их состояние
// не зафиксировано, и в контракт они не входят.
//
// Снимок — packages/storybook/__dom-contract__/snapshot.json, список известных
// расхождений — known-diffs.json рядом. Проверка падает и на новом
// расхождении, и на записи списка, которая уже исправлена.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { countKnown, findProblems, updatedSnapshot } from './contract.mjs';
import { normalizeRecord } from './normalize.mjs';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
export const CONTRACT_DIR = path.join(
  root,
  'packages/storybook/__dom-contract__',
);

const readJson = (file, fallback) =>
  fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : fallback;

/**
 * Последний по времени прогон скриншотов, в котором снят DOM. Артефакт CI
 * может распаковаться без каталогов прогона — тогда записи лежат в самом
 * `artifacts`.
 */
export function latestRun(artifacts) {
  if (!fs.existsSync(artifacts)) return undefined;
  if (fs.existsSync(path.join(artifacts, 'dom-contract'))) return artifacts;
  return fs
    .readdirSync(artifacts)
    .map((name) => path.join(artifacts, name, 'run-1'))
    .filter((run) => fs.existsSync(path.join(run, 'dom-contract')))
    .sort()
    .at(-1);
}

/**
 * Читает прогон: контракт stories, у которых DOM снят, stories без DOM и
 * пропущенные (screenshot.skip) — они в контракт не входят.
 *
 * @returns {{ actual: Record<string, string[]>, unverified: string[], skipped: string[], partial: boolean }}
 */
export function readRun(run) {
  const summary = readJson(path.join(run, 'summary.json'));
  if (!summary)
    throw new Error(
      `В ${run} нет summary.json: прогон скриншотов не дошёл до конца.`,
    );
  const atomHashed = new Set(
    readJson(path.join(run, 'dom-contract-atoms.json'), []),
  );
  const actual = {};
  const unverified = [];
  const skipped = [];
  summary.records.forEach(({ id, status }) => {
    if (status === 'skipped') {
      skipped.push(id);
      return;
    }
    const record = readJson(path.join(run, 'dom-contract', `${id}.json`));
    if (record?.elements && record.settled)
      actual[id] = normalizeRecord(record, atomHashed);
    else unverified.push(id);
  });
  return { actual, unverified, skipped, partial: Boolean(summary.filter) };
}

/** Одно сочетание на строку: изменение контракта читается в diff снимка. */
export const serialize = (value) => `${JSON.stringify(value, null, 2)}\n`;

function main(args) {
  const update = args.includes('--update');
  const [runArg] = args.filter((arg) => !arg.startsWith('--'));
  const run = runArg
    ? path.resolve(runArg)
    : latestRun(path.join(root, 'artifacts/screenshots'));
  if (!run || !fs.existsSync(path.join(run, 'dom-contract'))) {
    console.error(
      'Нет прогона со снятым DOM. Сначала npm run screenshot:test (Docker).',
    );
    return 1;
  }
  const snapshotFile = path.join(CONTRACT_DIR, 'snapshot.json');
  const knownFile = path.join(CONTRACT_DIR, 'known-diffs.json');
  const known = readJson(knownFile, {});
  const { actual, unverified, skipped, partial } = readRun(run);
  console.log(
    `DOM-контракт: ${run}\n${partial ? 'Адресный' : 'Полный'} прогон, stories: ${Object.keys(actual).length}, без DOM: ${unverified.length}, вне контракта (screenshot.skip): ${skipped.length}.`,
  );

  if (update) {
    if (unverified.length) {
      console.error(
        `Снимок не обновлён: DOM не снят у ${unverified.length} stories:\n${unverified.map((story) => `  ${story}`).join('\n')}`,
      );
      return 1;
    }
    fs.mkdirSync(CONTRACT_DIR, { recursive: true });
    fs.writeFileSync(
      snapshotFile,
      serialize(
        updatedSnapshot({
          snapshot: readJson(snapshotFile, {}),
          actual,
          known,
          partial,
        }),
      ),
    );
    console.log(`Снимок обновлён: ${path.relative(root, snapshotFile)}`);
  }

  const problems = findProblems({
    snapshot: readJson(snapshotFile, {}),
    actual,
    known,
    partial,
    unverified,
  });
  console.log(`Известных расхождений: ${countKnown(known)}.`);
  if (problems.length) {
    console.error(problems.join('\n'));
    console.error('\nDOM-контракт расходится со снимком.');
    return 1;
  }
  console.log('DOM-контракт совпадает со снимком.');
  return 0;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  process.exitCode = main(process.argv.slice(2));
