#!/usr/bin/env node
/**
 * Проверяет, что готовую сборку можно переименовать без остатков исходного
 * бренда, — то же, что делает white-label-prepare у потребителя, но в CI до
 * релиза. Новая форма бренда (страница, скилл, ссылка в changelog) иначе
 * всплыла бы только у потребителя, когда версия уже опубликована.
 *
 * Каталог не меняется: переименовывается его копия во временной папке.
 * Имена — тестовые: правила замены от конкретного имени не зависят.
 *
 * Запуск: node scripts/white-label/check-artifact.mjs [--ignore <строка>] <каталог> [<каталог> …]
 *   каталог — например, dist/packages/ui-kit (сборка библиотеки) или
 *             dist/storybook (статика Storybook);
 *   --ignore — строка, которую не считать остатком бренда (можно несколько
 *              раз). Нужна для превью Storybook: его базовый путь
 *              '/dais-ui/pr-preview/pr-N/' содержит имя репозитория, а пакет
 *              Storybook собирается с базой './'.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { BrandError, formatHits } from './brand.mjs';
import { renameArtifact } from './rename-artifact.mjs';

export const CHECK_NAMES = { lib: '@acme/ds', mcp: '@acme/ds-mcp' };

/**
 * @param {string} dir
 * @param {{ ignore?: string[] }} [options]
 * @returns {string[]} остатки бренда после переименования копии
 */
export function checkArtifact(dir, { ignore = [] } = {}) {
  const root = path.resolve(dir);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    throw new BrandError(`Каталог не найден: ${root}`);
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'white-label-check-'));
  try {
    const copy = path.join(tmp, path.basename(root));
    fs.cpSync(root, copy, { recursive: true });
    return renameArtifact(copy, CHECK_NAMES, { ignore }).leftovers;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function parseArgs(argv) {
  const dirs = [];
  const ignore = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] !== '--ignore') {
      dirs.push(argv[i]);
      continue;
    }
    const value = argv[(i += 1)];
    if (!value) throw new BrandError('--ignore: укажите строку');
    ignore.push(value);
  }
  return { dirs, ignore };
}

function main(argv) {
  const { dirs, ignore } = parseArgs(argv);
  if (dirs.length === 0) {
    throw new BrandError(
      'Укажите каталог: node check-artifact.mjs [--ignore <строка>] <каталог> [<каталог> …]',
    );
  }
  let failed = false;
  for (const dir of dirs) {
    const leftovers = checkArtifact(dir, { ignore });
    if (leftovers.length === 0) {
      console.log(`✔ ${dir}: бренд переименовывается полностью`);
      continue;
    }
    failed = true;
    console.error(
      `\n✖ ${dir}: после замены остался исходный бренд (${
        leftovers.length
      } строк):\n${formatHits(leftovers)}`,
    );
  }
  if (failed) {
    console.error(
      '\nТак же упадёт white-label-prepare у потребителя. Добавьте правило ' +
        'замены в createReplacements (scripts/white-label/brand.mjs) или, если ' +
        'строка должна остаться как есть, исключение в PRESERVED_* ' +
        '(scripts/white-label/rename-artifact.mjs).\n',
    );
    process.exit(1);
  }
}

const isCli =
  Boolean(process.argv[1]) &&
  fs.realpathSync(process.argv[1]) ===
    fs.realpathSync(fileURLToPath(import.meta.url));

if (isCli) {
  try {
    main(process.argv.slice(2));
  } catch (e) {
    if (!(e instanceof BrandError)) throw e;
    console.error(`\n✖ ${e.message}\n`);
    process.exit(1);
  }
}
