import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import {
  assertDevRelease,
  DevReleaseError,
  devVersion,
  LIB_PACKAGE,
  main,
  readTarballManifest,
  setDevVersion,
} from './dev-version.mjs';

const SHA = 'a0a92ef7d2c4b5e6f708192a3b4c5d6e7f809112';

const tmpDirs = [];
const makeTmp = () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-version-test-'));
  tmpDirs.push(dir);
  return dir;
};
const writePackage = (dir, pkg) => {
  const file = path.join(dir, 'package.json');
  fs.writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
  return file;
};
/** Архив в том же виде, что у npm pack: всё лежит в каталоге package/ */
const makeTarball = (pkg) => {
  const dir = makeTmp();
  fs.mkdirSync(path.join(dir, 'package'));
  writePackage(path.join(dir, 'package'), pkg);
  const tarball = path.join(dir, 'lib.tgz');
  execFileSync('tar', ['-czf', tarball, '-C', dir, 'package']);
  return tarball;
};

afterEach(() => {
  for (const dir of tmpDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe('devVersion', () => {
  it('берёт следующий патч и первые семь символов SHA', () => {
    expect(devVersion('1.31.0', SHA)).toBe('1.31.1-dev-a0a92ef');
    expect(devVersion('2.0.9', 'ffffffff')).toBe('2.0.10-dev-fffffff');
  });

  it('даёт допустимую версию, когда SHA начинается с нуля и состоит из цифр', () => {
    // Вид «-dev.0123456» npm отклонил бы: числовой идентификатор с ведущим нулём.
    expect(devVersion('1.31.0', '0123456789')).toBe('1.31.1-dev-0123456');
  });

  it('не считает тестовую версию от пре-релизной', () => {
    expect(() => devVersion('1.31.1-dev-a0a92ef', SHA)).toThrow(
      DevReleaseError,
    );
  });

  it.each(['', 'main', 'A0A92EF', 'a0a92e'])(
    'отклоняет «%s» вместо SHA',
    (sha) => {
      expect(() => devVersion('1.31.0', sha)).toThrow(DevReleaseError);
    },
  );
});

describe('setDevVersion', () => {
  it('записывает версию в package.json и не трогает остальные поля', () => {
    const file = writePackage(makeTmp(), {
      name: LIB_PACKAGE,
      version: '1.31.0',
      main: './index.js',
    });

    expect(setDevVersion(file, SHA)).toBe('1.31.1-dev-a0a92ef');
    expect(JSON.parse(fs.readFileSync(file, 'utf8'))).toEqual({
      name: LIB_PACKAGE,
      version: '1.31.1-dev-a0a92ef',
      main: './index.js',
    });
  });

  it('отказывается менять версию другого пакета', () => {
    const file = writePackage(makeTmp(), {
      name: '@daisforge/ui-mcp',
      version: '0.2.17',
    });

    expect(() => setDevVersion(file, SHA)).toThrow(/ожидался пакет/);
    expect(JSON.parse(fs.readFileSync(file, 'utf8')).version).toBe('0.2.17');
  });
});

describe('assertDevRelease', () => {
  const valid = {
    name: LIB_PACKAGE,
    version: '1.31.1-dev-a0a92ef',
    expectedVersion: '1.31.1-dev-a0a92ef',
    tag: 'dev',
  };

  it('пропускает тестовую версию библиотеки с отдельной меткой', () => {
    expect(() => assertDevRelease(valid)).not.toThrow();
    expect(() => assertDevRelease({ ...valid, tag: 'pr-259' })).not.toThrow();
  });

  it('не даёт занять метку latest', () => {
    expect(() => assertDevRelease({ ...valid, tag: 'latest' })).toThrow(
      /latest/,
    );
  });

  it.each(['', 'Dev', '1.0.0', 'dev tag', '-dev', 'dev;rm'])(
    'отклоняет метку «%s»',
    (tag) => {
      expect(() => assertDevRelease({ ...valid, tag })).toThrow(
        DevReleaseError,
      );
    },
  );

  it.each(['1.31.1', '1.32.0-rc.1', '1.31.1-dev-a0a92e', '1.31.1-dev.a0a92ef'])(
    'отклоняет версию «%s» как не тестовую',
    (version) => {
      expect(() =>
        assertDevRelease({ ...valid, version, expectedVersion: version }),
      ).toThrow(/не тестовая/);
    },
  );

  it('отклоняет архив другого пакета', () => {
    expect(() =>
      assertDevRelease({ ...valid, name: '@daisforge/ui-storybook' }),
    ).toThrow(/только @daisforge\/ui/);
  });

  it('отклоняет архив, версия которого расходится со сборкой', () => {
    expect(() =>
      assertDevRelease({ ...valid, expectedVersion: '1.31.1-dev-bbbbbbb' }),
    ).toThrow(/сборка объявила/);
  });
});

describe('команды', () => {
  it('set считает версию по package.json и SHA', () => {
    const file = writePackage(makeTmp(), {
      name: LIB_PACKAGE,
      version: '1.31.0',
    });

    expect(main(['set', '--package', file, '--sha', SHA])).toBe(
      '1.31.1-dev-a0a92ef',
    );
  });

  it('check читает имя и версию из архива', () => {
    const tarball = makeTarball({
      name: LIB_PACKAGE,
      version: '1.31.1-dev-a0a92ef',
    });

    expect(readTarballManifest(tarball).version).toBe('1.31.1-dev-a0a92ef');
    expect(
      main([
        'check',
        '--tarball',
        tarball,
        '--version',
        '1.31.1-dev-a0a92ef',
        '--tag',
        'dev',
      ]),
    ).toContain('метка dev');
  });

  it('check не пропускает архив с релизной версией', () => {
    const tarball = makeTarball({ name: LIB_PACKAGE, version: '1.32.0' });

    expect(() =>
      main([
        'check',
        '--tarball',
        tarball,
        '--version',
        '1.32.0',
        '--tag',
        'dev',
      ]),
    ).toThrow(/не тестовая/);
  });

  it('работает как команда при запуске через символическую ссылку', () => {
    const dir = makeTmp();
    const file = writePackage(dir, { name: LIB_PACKAGE, version: '1.31.0' });
    const link = path.join(dir, 'tools');
    fs.symlinkSync(import.meta.dirname, link, 'dir');

    const output = execFileSync(
      process.execPath,
      [
        path.join(link, 'dev-version.mjs'),
        'set',
        '--package',
        file,
        '--sha',
        SHA,
      ],
      { encoding: 'utf8' },
    );

    expect(output.trim()).toBe('1.31.1-dev-a0a92ef');
  });

  it('как команда завершается с ошибкой, если проверка не прошла', () => {
    const tarball = makeTarball({ name: LIB_PACKAGE, version: '1.32.0' });

    expect(() =>
      execFileSync(
        process.execPath,
        [
          path.join(import.meta.dirname, 'dev-version.mjs'),
          'check',
          '--tarball',
          tarball,
          '--version',
          '1.32.0',
          '--tag',
          'dev',
        ],
        { encoding: 'utf8', stdio: 'pipe' },
      ),
    ).toThrow(/не тестовая/);
  });

  it('сообщает о пропущенном аргументе и неизвестной команде', () => {
    expect(() => main(['set', '--sha', SHA])).toThrow(/--package/);
    expect(() => main(['publish'])).toThrow(/Неизвестная команда/);
  });
});
