#!/usr/bin/env node
/**
 * Тестовая версия @daisforge/ui: пре-релиз под отдельной меткой npm, который
 * не затрагивает `latest` (см. job'ы dev-build и dev-publish в
 * .github/workflows/publish-npm.yml).
 *
 *   set   — считает версию по текущей и по SHA коммита и записывает её в
 *           package.json библиотеки до сборки (как lerna в настоящем релизе);
 *   check — перед публикацией проверяет готовый архив: имя пакета, версию
 *           и метку.
 *
 * Запуск:
 *   dev-version.mjs set --package packages/ui-kit/package.json --sha <SHA>
 *   dev-version.mjs check --tarball <файл.tgz> --version <версия> --tag <метка>
 *
 * Скрипт запускается из защищённой ветки, а не из собираемой: проверку
 * нельзя ослабить правкой в ветке, которую публикуют.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const LIB_PACKAGE = '@daisforge/ui';

/** Формат, который выдаёт devVersion: 1.31.1-dev-a0a92ef */
const DEV_VERSION = /^\d+\.\d+\.\d+-dev-[0-9a-f]{7}$/;
const RELEASE_VERSION = /^(\d+)\.(\d+)\.(\d+)$/;
const SHA = /^[0-9a-f]{7,40}$/;
const TAG = /^[a-z][a-z0-9-]{0,39}$/;

export class DevReleaseError extends Error {
  constructor(message) {
    super(message);
    this.name = 'DevReleaseError';
  }
}

/**
 * Следующий патч от текущей версии: по semver 1.31.0-dev-… считалась бы
 * старше 1.31.0, хотя код новее. SHA идёт в том же идентификаторе, что и
 * `dev`: отдельный идентификатор из одних цифр с ведущим нулём (`.0123456`)
 * недопустим в semver, и npm такую версию не примет.
 */
export function devVersion(current, sha) {
  const release = RELEASE_VERSION.exec(current);
  if (!release) {
    throw new DevReleaseError(
      `Текущая версия «${current}» не вида X.Y.Z: тестовая версия считается только от релизной.`,
    );
  }
  if (!SHA.test(sha)) {
    throw new DevReleaseError(`«${sha}» не похоже на SHA коммита.`);
  }
  const [, major, minor, patch] = release;
  return `${major}.${minor}.${Number(patch) + 1}-dev-${sha.slice(0, 7)}`;
}

/** Записывает тестовую версию в package.json и возвращает её. */
export function setDevVersion(packageJsonPath, sha) {
  const source = fs.readFileSync(packageJsonPath, 'utf8');
  const pkg = JSON.parse(source);
  if (pkg.name !== LIB_PACKAGE) {
    throw new DevReleaseError(
      `${packageJsonPath}: ожидался пакет ${LIB_PACKAGE}, найден «${pkg.name}».`,
    );
  }
  pkg.version = devVersion(pkg.version, sha);
  fs.writeFileSync(packageJsonPath, `${JSON.stringify(pkg, null, 2)}\n`);
  return pkg.version;
}

/**
 * Последняя проверка перед npm publish. Архив собран из произвольной ветки,
 * поэтому доверять можно только тому, что проверено здесь.
 */
export function assertDevRelease({ name, version, expectedVersion, tag }) {
  if (name !== LIB_PACKAGE) {
    throw new DevReleaseError(
      `В архиве пакет «${name}», а тестовой версией выпускается только ${LIB_PACKAGE}.`,
    );
  }
  if (!DEV_VERSION.test(version)) {
    throw new DevReleaseError(
      `Версия «${version}» не тестовая (ожидается вид 1.31.1-dev-a0a92ef): релизные версии выпускает только пуш в main.`,
    );
  }
  if (version !== expectedVersion) {
    throw new DevReleaseError(
      `В архиве версия «${version}», а сборка объявила «${expectedVersion}».`,
    );
  }
  if (tag === 'latest') {
    throw new DevReleaseError(
      'Метка latest занята настоящими релизами. Укажите другую, например dev или pr-259.',
    );
  }
  if (!TAG.test(tag)) {
    throw new DevReleaseError(
      `Метка «${tag}» недопустима: строчные латинские буквы, цифры и дефис, первая — буква, до 40 символов.`,
    );
  }
}

/** package.json из архива npm pack, без распаковки на диск. */
export function readTarballManifest(tarball) {
  return JSON.parse(
    execFileSync('tar', ['-xOzf', tarball, 'package/package.json'], {
      encoding: 'utf8',
    }),
  );
}

function parseArgs(argv) {
  const [command, ...rest] = argv;
  const options = {};
  for (let i = 0; i < rest.length; i += 2) {
    const key = rest[i];
    const value = rest[i + 1];
    if (!key?.startsWith('--') || value === undefined) {
      throw new DevReleaseError(`Не разобран аргумент «${key}».`);
    }
    options[key.slice(2)] = value;
  }
  return { command, options };
}

function required(options, name) {
  if (!options[name]) {
    throw new DevReleaseError(`Не задан --${name}.`);
  }
  return options[name];
}

export function main(argv) {
  const { command, options } = parseArgs(argv);
  if (command === 'set') {
    return setDevVersion(
      required(options, 'package'),
      required(options, 'sha'),
    );
  }
  if (command === 'check') {
    const { name, version } = readTarballManifest(required(options, 'tarball'));
    const tag = required(options, 'tag');
    assertDevRelease({
      name,
      version,
      expectedVersion: required(options, 'version'),
      tag,
    });
    return `${name}@${version} → метка ${tag}`;
  }
  throw new DevReleaseError(
    `Неизвестная команда «${command}». Доступны set и check.`,
  );
}

/**
 * Запущен ли файл как команда. Путь из argv сравнивается после realpath:
 * import.meta.url всегда указывает на настоящий файл, а запускать скрипт
 * могут через символическую ссылку (временный каталог раннера, /tmp в macOS).
 * Без этого скрипт молча завершался бы с кодом 0, ничего не сделав.
 */
function isCli() {
  const entry = process.argv[1];
  if (!entry || !fs.existsSync(entry)) return false;
  return import.meta.url === pathToFileURL(fs.realpathSync(entry)).href;
}

if (isCli()) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (error) {
    if (!(error instanceof DevReleaseError)) throw error;
    console.error(`::error::${error.message}`);
    process.exit(1);
  }
}
