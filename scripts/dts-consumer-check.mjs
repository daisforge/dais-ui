// Проверка .d.ts ui-kit глазами потребителя. Собранный dist подключается к
// проекту-потребителю как @daisforge/ui, и tsc проверяет его со
// skipLibCheck: false на нескольких парах TypeScript и @types/react.
// api:check показывает, что API изменилось; эта проверка — что .d.ts вообще
// компилируются у потребителя, у которого TypeScript старее нашего или
// @types/react другой мажорной версии.
//
//   npm run api:dts-check                                — все профили
//   node scripts/dts-consumer-check.mjs ts5.0-react18.2  — выбранные профили
//   --verbose — полный список ошибок в .d.ts зависимостей, а не сводка
//
// Перед запуском нужна сборка: npx nx build ui-kit. Пакеты профиля ставятся
// один раз в node_modules/.cache/dts-consumer-check/<профиль>, для этого
// нужна сеть.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PROFILES = [
  {
    name: 'ts5.0-react18.2',
    // Самый старый потребитель. TypeScript 5.0 — первая версия с
    // moduleResolution: bundler, ниже .d.ts не проверяем. @types/react 18.2 —
    // у приложений, которые не обновили типы вместе с react 18.3.
    packages: {
      typescript: '5.0.4',
      '@types/react': '18.2.79',
      '@types/react-dom': '18.2.25',
    },
  },
  {
    name: 'ts5.9-react18.3',
    // Те же мажорные версии, что у репозитория и vite-project.
    packages: {
      typescript: '5.9.3',
      '@types/react': '18.3.32',
      '@types/react-dom': '18.3.7',
    },
  },
  {
    name: 'ts6.0-react19',
    // Самый новый потребитель. В @types/react 19 нет глобального JSX, а
    // ReactNode, ref и children изменились: .d.ts, собранные под 18, могут не
    // подойти приложению на 19.
    packages: {
      typescript: '6.0.3',
      '@types/react': '19.3.3',
      '@types/react-dom': '19.3.0',
    },
  },
];

const PACKAGE_NAME = '@daisforge/ui';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist/packages/ui-kit');
const repoModules = path.join(root, 'node_modules');
const cacheDir = path.join(repoModules, '.cache/dts-consumer-check');

// Строгие настройки приложения на Vite. preserveSymlinks нужен из-за
// симлинков на node_modules репозитория (см. linkRepoModules): без него tsc
// разрешит их в реальные пути, и зависимости ui-kit увидят @types/react
// репозитория, а не профиля.
const TSCONFIG = {
  compilerOptions: {
    target: 'ES2020',
    lib: ['ES2022', 'DOM', 'DOM.Iterable'],
    module: 'ESNext',
    moduleResolution: 'bundler',
    jsx: 'react-jsx',
    strict: true,
    skipLibCheck: false,
    esModuleInterop: true,
    noEmit: true,
    preserveSymlinks: true,
    // Без списка tsc подключит все @types из node_modules репозитория
    // (node, jest и другие), которых у потребителя нет.
    types: ['react', 'react-dom'],
  },
  files: ['entries.ts', 'app.tsx'],
};

// Пример использования в JSX: импорт всех точек входа (entries.ts) не
// проверяет, что компоненты подходят как JSX-элементы под @types/react
// профиля.
const APP_TSX = `import { useRef } from 'react';
import { Button, ModalDF } from '${PACKAGE_NAME}';

export const App = () => {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <ModalDF opened onClose={() => {}}>
      <ModalDF.Header title="Заголовок" />
      <Button ref={ref} text="Ок" onClick={() => {}} />
    </ModalDF>
  );
};
`;

const fail = (message) => {
  console.error(`✖ ${message}`);
  process.exit(1);
};

const readVersion = (modulesDir, name) => {
  try {
    const file = path.join(modulesDir, name, 'package.json');
    return JSON.parse(fs.readFileSync(file, 'utf8')).version;
  } catch {
    return null;
  }
};

// Точки входа пакета — каталоги dist, где есть и index.mjs, и index.d.ts:
// по ним потребитель импортирует '@daisforge/ui/components/Button' и т. п.
const findEntryPoints = (dir = dist) => {
  const entries = [];
  if (
    fs.existsSync(path.join(dir, 'index.mjs')) &&
    fs.existsSync(path.join(dir, 'index.d.ts'))
  ) {
    entries.push(path.relative(dist, dir).split(path.sep).join('/'));
  }
  fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .forEach((entry) => {
      entries.push(...findEntryPoints(path.join(dir, entry.name)));
    });
  return entries.sort();
};

const removeLink = (file) => {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (stat?.isSymbolicLink()) fs.unlinkSync(file);
};

// Снимает симлинки, оставшиеся от прошлого запуска: npm install удалил бы их
// как лишние пакеты, а новые пакеты репозитория без пересоздания не попадут
// в профиль.
const unlinkRepoModules = (modulesDir) => {
  if (!fs.existsSync(modulesDir)) return;
  fs.readdirSync(modulesDir).forEach((name) => {
    const file = path.join(modulesDir, name);
    removeLink(file);
    if (name.startsWith('@') && fs.existsSync(file)) {
      fs.readdirSync(file).forEach((child) => {
        removeLink(path.join(file, child));
      });
    }
  });
};

// Зависимости ui-kit (sdds-finai, styled-components и другие) не ставятся в
// профиль заново, а подключаются симлинками на node_modules репозитория — тех
// же версий, с которыми собран dist. Пакеты профиля (typescript, @types/react
// и их зависимости) уже лежат в node_modules профиля и не перекрываются.
const linkRepoModules = (modulesDir) => {
  const link = (name) => {
    const file = path.join(modulesDir, name);
    if (fs.lstatSync(file, { throwIfNoEntry: false })) return;
    // junction — чтобы на Windows симлинк на каталог создавался без прав
    // администратора; на других ОС тип игнорируется.
    fs.symlinkSync(path.join(repoModules, name), file, 'junction');
  };
  fs.readdirSync(repoModules)
    .filter((name) => !name.startsWith('.'))
    .forEach((name) => {
      if (!name.startsWith('@')) {
        link(name);
        return;
      }
      fs.mkdirSync(path.join(modulesDir, name), { recursive: true });
      fs.readdirSync(path.join(repoModules, name)).forEach((child) => {
        link(`${name}/${child}`);
      });
    });
};

// Каталоги профилей, которых больше нет в PROFILES. Симлинки снимаются
// заранее, чтобы рекурсивное удаление не прошло по ним в node_modules
// репозитория.
const removeStaleProfiles = () => {
  if (!fs.existsSync(cacheDir)) return;
  fs.readdirSync(cacheDir)
    .filter((name) => PROFILES.every((profile) => profile.name !== name))
    .forEach((name) => {
      const dir = path.join(cacheDir, name);
      unlinkRepoModules(path.join(dir, 'node_modules'));
      fs.rmSync(dir, { recursive: true, force: true });
    });
};

const install = (profile, dir) => {
  const modulesDir = path.join(dir, 'node_modules');
  const outdated = Object.entries(profile.packages).some(
    ([name, version]) => readVersion(modulesDir, name) !== version,
  );
  if (!outdated) return;
  console.log(`Установка пакетов профиля ${profile.name}…`);
  fs.writeFileSync(
    path.join(dir, 'package.json'),
    `${JSON.stringify(
      {
        name: `dts-consumer-${profile.name}`,
        private: true,
        devDependencies: profile.packages,
      },
      null,
      2,
    )}\n`,
  );
  const result = spawnSync(
    'npm',
    [
      'install',
      '--no-audit',
      '--no-fund',
      '--no-package-lock',
      '--ignore-scripts',
      '--loglevel=error',
    ],
    { cwd: dir, stdio: 'inherit', shell: process.platform === 'win32' },
  );
  if (result.status !== 0) {
    fail(`npm install для профиля ${profile.name} завершился с ошибкой`);
  }
};

const prepare = (profile, entryPoints) => {
  const dir = path.join(cacheDir, profile.name);
  const modulesDir = path.join(dir, 'node_modules');
  fs.mkdirSync(dir, { recursive: true });
  unlinkRepoModules(modulesDir);
  install(profile, dir);

  fs.mkdirSync(path.join(modulesDir, '@daisforge'), { recursive: true });
  fs.symlinkSync(dist, path.join(modulesDir, PACKAGE_NAME), 'junction');
  linkRepoModules(modulesDir);

  const entries = entryPoints
    .map((entry, index) => {
      const specifier = entry ? `${PACKAGE_NAME}/${entry}` : PACKAGE_NAME;
      return `export * as entry${index} from '${specifier}';\n`;
    })
    .join('');
  fs.writeFileSync(path.join(dir, 'entries.ts'), entries);
  fs.writeFileSync(path.join(dir, 'app.tsx'), APP_TSX);
  fs.writeFileSync(
    path.join(dir, 'tsconfig.json'),
    `${JSON.stringify(TSCONFIG, null, 2)}\n`,
  );
  return dir;
};

// Ошибки tsc с --pretty false: «файл(строка,столбец): error TSxxxx: текст»,
// продолжение текста — следующие строки с отступом.
const parseTscOutput = (output) => {
  const errors = [];
  output.split(/\r?\n/).forEach((line) => {
    const located = /^(.+?)\((\d+),(\d+)\): error (TS\d+): (.*)$/.exec(line);
    const global = /^error (TS\d+): (.*)$/.exec(line);
    if (located) {
      const [, file, row, column, code, message] = located;
      errors.push({
        file: file.split(path.sep).join('/'),
        row: Number(row),
        column: Number(column),
        code,
        message,
      });
    } else if (global) {
      const [, code, message] = global;
      errors.push({ file: null, code, message });
    } else if (errors.length > 0 && /^\s+\S/.test(line)) {
      errors[errors.length - 1].message += `\n${line}`;
    }
  });
  return errors;
};

// Где ошибка: в .d.ts ui-kit, в зависимостях ui-kit или в коде потребителя.
const classifyError = (error) => {
  const prefix = `node_modules/${PACKAGE_NAME}/`;
  if (error.file?.startsWith(prefix)) return 'ui';
  if (error.file?.startsWith('node_modules/')) return 'deps';
  return 'consumer';
};

// Пакет из пути «node_modules/@scope/name/…» или «node_modules/name/…».
const packageOf = (file) => {
  const [, scope, name] = file.split('/');
  return scope.startsWith('@') ? `${scope}/${name}` : scope;
};

const formatError = (error) => {
  const file = error.file?.replace(`node_modules/${PACKAGE_NAME}/`, '');
  const place = file ? `${file}(${error.row},${error.column}): ` : '';
  return `  ${place}${error.code}: ${error.message}`;
};

const check = (profile, entryPoints, verbose) => {
  const dir = prepare(profile, entryPoints);
  const tsc = path.join(dir, 'node_modules/typescript/bin/tsc');
  const started = Date.now();
  const result = spawnSync(
    process.execPath,
    [tsc, '-p', 'tsconfig.json', '--pretty', 'false'],
    { cwd: dir, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 },
  );
  if (result.error) throw result.error;
  const errors = parseTscOutput(result.stdout);
  if (result.status !== 0 && errors.length === 0) {
    fail(`tsc упал без ошибок типов:\n${result.stdout}${result.stderr}`);
  }
  const byPlace = { ui: [], deps: [], consumer: [] };
  errors.forEach((error) => byPlace[classifyError(error)].push(error));
  const seconds = Math.round((Date.now() - started) / 1000);
  const versions = Object.entries(profile.packages)
    .map(([name, version]) => `${name} ${version}`)
    .join(', ');
  console.log(
    `\n${profile.name} (${versions}), ${seconds} с: ошибок в ${PACKAGE_NAME} — ` +
      `${byPlace.ui.length}, в примере потребителя — ` +
      `${byPlace.consumer.length}, в зависимостях — ${byPlace.deps.length}`,
  );
  [...byPlace.ui, ...byPlace.consumer].forEach((error) => {
    console.log(formatError(error));
  });
  // Ошибки в .d.ts зависимостей исправить здесь нельзя, и проверку они не
  // роняют: печатаем сводку по пакетам, полный список — с --verbose.
  if (verbose) {
    byPlace.deps.forEach((error) => console.log(formatError(error)));
  } else if (byPlace.deps.length > 0) {
    const counts = {};
    byPlace.deps.forEach(({ file }) => {
      const name = packageOf(file);
      counts[name] = (counts[name] ?? 0) + 1;
    });
    const summary = Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .map(([name, count]) => `${name} — ${count}`)
      .join(', ');
    console.log(`  Зависимости (не роняют проверку, --verbose): ${summary}`);
  }
  return byPlace.ui.length + byPlace.consumer.length;
};

const main = () => {
  if (!fs.existsSync(path.join(dist, 'index.d.ts'))) {
    fail(`Нет сборки ${path.relative(root, dist)}: npx nx build ui-kit`);
  }
  const args = process.argv.slice(2);
  const verbose = args.includes('--verbose');
  const names = args.filter((arg) => !arg.startsWith('--'));
  const unknown = names.filter((name) =>
    PROFILES.every((profile) => profile.name !== name),
  );
  if (unknown.length > 0) {
    fail(
      `Неизвестные профили: ${unknown.join(', ')}. ` +
        `Есть: ${PROFILES.map((profile) => profile.name).join(', ')}`,
    );
  }
  const profiles = names.length
    ? PROFILES.filter((profile) => names.includes(profile.name))
    : PROFILES;
  removeStaleProfiles();
  const entryPoints = findEntryPoints();
  console.log(`Точек входа: ${entryPoints.length}`);
  const failed = profiles.reduce(
    (sum, profile) => sum + check(profile, entryPoints, verbose),
    0,
  );
  process.exit(failed > 0 ? 1 : 0);
};

main();
