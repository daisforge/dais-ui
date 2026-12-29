import type { StorybookConfig } from '@storybook/react-vite';

import { createRequire } from 'module';
import { basename, dirname, join, resolve } from 'path';
import https from 'https';
import { readFileSync, utimesSync } from 'fs';
import { normalizePath } from 'vite';
import type { AliasOptions } from 'vite';
import { existsSync } from 'fs';
import { transformSync } from 'esbuild';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';

// Storybook 10 загружает main.ts как ESM — require и __dirname недоступны
const require = createRequire(import.meta.url);

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')));
}

// Vite принимает alias и объектом, и массивом — приводим к массиву, чтобы
// добавить правило с регулярным выражением и не потерять уже заданные.
function toAliasArray(
  alias: AliasOptions | undefined,
): Array<{ find: string | RegExp; replacement: string }> {
  if (!alias) return [];
  if (Array.isArray(alias)) return alias;
  return Object.entries(alias).map(([find, replacement]) => ({
    find,
    replacement,
  }));
}

function isSyntaxValid(code: string, filePath: string): boolean {
  try {
    transformSync(code, {
      loader: filePath.endsWith('.tsx') ? 'tsx' : 'ts',
      target: 'es2020',
      format: 'esm',
      // Важно: только парсинг, без генерации кода
      minifySyntax: false,
      sourcemap: false,
    });
    return true;
  } catch (e) {
    // esbuild бросает ошибку с детальным сообщением о синтаксической проблеме
    console.debug(
      `🔍 Syntax error in ${filePath}:`,
      (e as Error).message.split('\n')[0],
    );
    return false;
  }
}

// Визуальные (скриншотные) тесты — `*.visual.stories.tsx`. Исключаем их ТОЛЬКО из
// сборки общего стенда: шаг в deploy-storybook.yml задаёт NODE_ENV=production.
// В остальных случаях стори НУЖНЫ и включаются:
//   - локальный dev-сервер (`storybook`);
//   - превью PR (pr-preview-storybook.yml);
//   - сборка для скриншот-тестов (STORYBOOK_SCREENSHOT_TEST=1, флаг ниже):
//     раннер берёт stories из её index.json.
// Постоянный флаг отдельной тестовой сборки: локальные ресурсы и визуальные stories.
// В обычной сборке Storybook и в приложениях-потребителях он не включается.
const isScreenshotBuild = process.env.STORYBOOK_SCREENSHOT_TEST === '1';
const isProductionBuild =
  process.env.NODE_ENV === 'production' && !isScreenshotBuild;

// Каталог dist пакета sdds-finai. Перенесённые stories (packages/storybook/sdds-finai,
// их пишет scripts/sdds-stories/sync.mjs) берут из него конфиги компонентов:
// в пакете они есть, но закрыты картой exports, поэтому нужен алиас на файлы.
// package.json пакета тоже закрыт картой exports, поэтому путь считаем от его
// CJS-входа: dist/styled-components/cjs/index.js → dist/styled-components/es.
const sddsFinaiDist = join(
  dirname(require.resolve('@salutejs/sdds-finai')),
  '../es',
);

const config: StorybookConfig = {
  stories: [
    // Страницы «Для дизайнеров»: один файл для агента DAIS и для Storybook.
    // Стоят первыми, чтобы в меню быть в начале TableCanvas (порядок в preview.tsx).
    // В сборку для скриншотов не идут: это документация, а не проверка компонента
    ...(isScreenshotBuild
      ? []
      : [
          '../../docs/design/organisms/TableCanvas/*/*.mdx',
          '../../docs/design/organisms/TableCanvas/*/*.stories.tsx',
        ]),
    // Дерево Storybook sdds-finai той версии, что установлена у нас. В сборку
    // для скриншотов не идёт: чужие компоненты мы не снимаем. Подключается
    // первым: наши stories, перенесённые в его разделы (Atoms/Data Entry/
    // TextField и др.), встают на место атома, а не в начало раздела.
    ...(isScreenshotBuild
      ? []
      : [
          {
            directory: '../sdds-finai',
            titlePrefix: 'Atoms',
            files: '**/*.stories.tsx',
          },
        ]),
    '../src/**/*.mdx',
    isProductionBuild
      ? '../src/**/!(*.visual).stories.@(js|jsx|mjs|ts|tsx)'
      : '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],

  addons: [
    // essentials и interactions с Storybook 9 входят в ядро
    {
      name: getAbsolutePath('@storybook/addon-docs'),
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            // Шапка файла (frontmatter) и таблицы markdown на дизайн-страницах
            remarkPlugins: [remarkFrontmatter, remarkGfm],
          },
        },
      },
    },
    getAbsolutePath('@storybook/addon-links'),
  ],
  staticDirs: [
    '../static',
    // Stories ожидают изображения по этому адресу; контейнер отдаёт их без внешнего сервера.
    ...(isScreenshotBuild
      ? [
          {
            from: '../../ui-kit/src/images',
            to: '/pl/static-res/finportal_icons/images',
          },
        ]
      : [
          // Картинки, на которые stories sdds-finai ссылаются как ./images/…
          {
            from: '../sdds-finai/.storybook/public/images',
            to: '/images',
          },
        ]),
  ],
  // В тестовом стенде заменяем CDN-шрифты локальными файлами из закреплённой версии Plasma.
  previewHead: (head) =>
    isScreenshotBuild
      ? (head ?? '').replace(
          /<link\b[^>]*href="https:\/\/cdn-app\.sberdevices\.ru[^"]*"[^>]*>/g,
          '',
        ) + '<link rel="stylesheet" href="/screenshot-fonts/fonts.css" />'
      : head,

  framework: {
    // Имя, а не абсолютный путь: Storybook записывает его как есть в
    // index.html (window['STORYBOOK_FRAMEWORK']), и путь сборочной машины с
    // именем репозитория попадал в статику @daisforge/ui-storybook, где на нём
    // падала проверка остатков бренда в white-label-prepare. Пакет резолвится
    // из корневого node_modules и по имени.
    name: '@storybook/react-vite',
    options: {},
  },

  features: {
    // Поиск в меню находит заголовки внутри страниц Docs: так темы таблицы ищутся
    // по-русски, хотя сами разделы названы по-английски, как функции в коде
    experimentalSearchDocsHeadings: true,
  },

  core: {
    disableTelemetry: true,
    crossOriginIsolated: false,
  },

  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      // tsconfig.json пакета — только ссылки на другие конфиги, без своих
      // файлов. С ним плагин docgen не находит ни одного компонента, и
      // ArgTypes пусты. Путь — от корня Vite (packages/storybook). Docgen
      // разбирает только файлы этого проекта, поэтому компоненты-заглушки для
      // ArgTypes лежат в src/utils/StoriesUtils, а не в ui-kit.
      tsconfigPath: './tsconfig.lib.json',
      // Без include плагин берёт каждый .tsx, включая ui-kit, и на каждый
      // файл вне проекта пишет в лог предупреждение. Шаблоны сверяют дважды:
      // glob от корня Vite (первый шаблон) и фильтр Vite от рабочей папки
      // процесса (второй: шаблон с ** в начале фильтр не привязывает к папке).
      // Абсолютный путь не подходит: опции попадают в project.json статики.
      include: ['src/**/*.tsx', '**/packages/storybook/src/**/*.tsx'],
    },
  },
  async viteFinal(config, { configType }) {
    const { mergeConfig } = await import('vite');
    config.define = {
      ...config.define,
      'process.env.STORYBOOK_SCREENSHOT_TEST': JSON.stringify(
        isScreenshotBuild ? '1' : '0',
      ),
    };
    config.resolve = {
      ...config.resolve,
      alias: [
        ...toAliasArray(config.resolve?.alias),
        {
          find: /^@sdds-finai-dist\//,
          replacement: `${normalizePath(sddsFinaiDist)}/`,
        },
      ],
    };

    // Docgen пишет в __docgenInfo пути файлов: filePath — абсолютный, а
    // fileName в parent и declarations — от папки над общим с рабочей папкой
    // предком, то есть у node_modules в начале имя папки репозитория. В
    // статику попадали путь сборочной машины и имя папки репозитория, и на них
    // падала проверка white-label. Storybook эти пути не использует —
    // приводим их к путям от корня репозитория.
    const repoRoot = normalizePath(resolve(import.meta.dirname, '../../..'));
    const repoDirFileName = `"fileName":"${basename(repoRoot)}/`;
    config.plugins = [
      ...(config.plugins ?? []),
      {
        name: 'df-docgen-relative-paths',
        enforce: 'post',
        transform(code) {
          if (!code.includes('__docgenInfo')) return null;
          const relativeCode = code
            .replaceAll(`${repoRoot}/`, '')
            .replaceAll(repoDirFileName, '"fileName":"');
          return relativeCode === code
            ? null
            : { code: relativeCode, map: null };
        },
      },
    ];

    if (configType === 'DEVELOPMENT') {
      // 🔁 Хранилище состояния: нормализованный путь → был ли в ошибке
      const failedModules = new Set<string>();

      return mergeConfig(config, {
        server: {
          proxy: {
            '/ai-rag-api': {
              target:
                'https://lab-dev.ai-finance.dddddd.ru/epm/dais-v10000/api',
              changeOrigin: true,
              secure: false, // Игнорирует самоподписанный SSL бэка (если он локальный)

              rewrite: (path) => path.replace(/^\/ai-rag-api/, ''), // Отрезает /api из пути запроса:
              // Передаем клиентские сертификаты для авторизации на бэкенде
              agent: (() => {
                try {
                  return new https.Agent({
                    key: readFileSync(
                      resolve(import.meta.dirname, '../../../certs/key.pem'),
                    ),
                    cert: readFileSync(
                      resolve(import.meta.dirname, '../../../certs/cert.pem'),
                    ),
                    rejectUnauthorized: false, // Дублирует secure: false на уровне агента
                  });
                } catch (error) {
                  return new https.Agent();
                }
              })(),
            },
          },
        },
        plugins: [
          {
            name: 'storybook-recover-csf',
            enforce: 'post', // Работаем после других плагинов
            async handleHotUpdate(ctx) {
              const { file, server, modules, read } = ctx;

              // Работаем только со стори-файлами
              if (!file.match(/\.stories\.(tsx?|jsx?|mjs)$/)) {
                return modules;
              }

              const normalizedFile = normalizePath(file);

              // 1. Читаем актуальное содержимое
              let code = '';
              try {
                code = await read();
              } catch {
                // Файл недоступен — помечаем как ошибочный и выходим
                failedModules.add(normalizedFile);
                return modules;
              }

              // 2. Проверяем синтаксис
              const isNowValid = isSyntaxValid(code, file);
              const wasFailed = failedModules.has(normalizedFile);

              // 3. Логика восстановления: БЫЛ failed → СТАЛ valid
              if (wasFailed && isNowValid) {
                // Убираем из "ошибочных"
                failedModules.delete(normalizedFile);

                // Трогаем парный MDX, чтобы Storybook перезапустил индексер
                const mdxFile = file.replace(
                  /\.stories\.(tsx?|jsx?|mjs)$/,
                  '.mdx',
                );
                if (existsSync(mdxFile)) {
                  const now = new Date();
                  utimesSync(mdxFile, now, now);
                  console.log(
                    `♻️ [recover-csf] Recovered & touched: ${mdxFile}`,
                  );
                }
              }

              // 4. Если сейчас ошибка — запоминаем состояние
              if (!isNowValid) {
                failedModules.add(normalizedFile);
                console.error(
                  `❌ [recover-csf] Failed: ${file.split('/').pop()}`,
                );
              }

              if (!existsSync(file)) {
                failedModules.delete(normalizedFile);
              }

              // ✅ Не ломаем стандартный HMR
              return modules;
            },
          },
        ],
      } as typeof config);
    }
    if (configType === 'PRODUCTION') {
      // GitHub Pages для project-страниц отдаёт сайт не с корня домена,
      // а с поддиректории /<repo>/ — без base все ассеты (JS-чанки, MSW worker)
      // резолвятся по неверным абсолютным путям и 404-ятся.
      return mergeConfig(config, {
        base: process.env.STORYBOOK_BASE_PATH || '/',
        build: {
          // Lightning CSS (минификатор Vite 8 по умолчанию) сводит
          // translate3d(0, 0, 0) скроллера glide-data-grid к 2D translate(0, 0),
          // и скроллер таблиц теряет свой GPU-слой. esbuild пишет translateZ(0)
          // и слой сохраняет, как сборка на Vite 5.
          cssMinify: 'esbuild',
        },
      } as typeof config);
    }
    return mergeConfig(config, {
      // Your environment configuration here
    });
  },
};

export default config;
