/// <reference types='vitest' />
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { copyFileSync } from 'fs';
import { relative, extname, join, resolve } from 'path';
import pkgJSON from './package.json' with { type: 'json' };
import { libInjectCss } from 'vite-plugin-lib-inject-css';

import { glob } from 'glob';
import { postcssUiKitTokens } from '../../plugins/postcss-ui-kit-tokens.ts';
import { viteDFUIChunks } from '../../plugins/vite-df-ui-chunks.ts';
import { viteDFUIExternalStarReexports } from '../../plugins/vite-df-ui-external-star-reexports.ts';
import { vitePluginRollupOutputChunkFileNames } from '../../plugins/vitePluginRollupOutputChunkFileNames.ts';
import path from 'path';

/**
 * Папки без собственных точек входа: их код попадает к потребителю только
 * через компоненты, которые его используют. Базовые графики не входят в
 * публичное API, а отдельный путь @daisforge/ui/components/Charts/BaseCharts/*
 * после релиза стал бы контрактом, который нельзя убрать без major-версии.
 */
const INTERNAL_ENTRY_DIRS = ['components/Charts/BaseCharts'];

const isInternalEntry = (filePath: string) =>
  INTERNAL_ENTRY_DIRS.some((dir) =>
    path.normalize(filePath).includes(path.normalize(`/${dir}/`)),
  );

export default defineConfig(() => {
  const NODE_ENV_LOCAL = process.env?.['NODE_ENV'] ?? 'development';

  return {
    mode: NODE_ENV_LOCAL,
    root: import.meta.dirname,
    cacheDir: '../../node_modules/.vite/packages/ui-kit',

    // token(textPrimary) и typography: token(bodyS) в CSS-модулях
    css: { postcss: { plugins: [postcssUiKitTokens()] } },

    plugins: [
      viteDFUIExternalStarReexports({
        [resolve(import.meta.dirname, 'src/icons/index.ts')]:
          '@salutejs/plasma-icons',
      }),
      react(),
      // @vitejs/plugin-react 6 больше не принимает опцию babel — babel-плагины подключаются отдельно
      babel({
        plugins: [
          [
            'babel-plugin-styled-components',
            { displayName: true, ssr: false },
          ],
        ],
      }),
      dts({
        entryRoot: 'src',
        tsconfigPath: join(import.meta.dirname, 'tsconfig.lib.json'),
        // Без своей точки входа типы базовых графиков позволили бы импорт,
        // который упадёт в рантайме. См. INTERNAL_ENTRY_DIRS.
        beforeWriteFile: (filePath) =>
          isInternalEntry(filePath) ? false : undefined,
      }),
      libInjectCss(),
      viteDFUIChunks(),
      vitePluginRollupOutputChunkFileNames(),
      {
        // npm publish выполняется из dist, поэтому рядом со сборкой нужен
        // package.json пакета. Раньше его копировал executor @nx/vite:build,
        // удалённый в Nx 24
        name: 'copy-package-json',
        apply: 'build',
        closeBundle() {
          copyFileSync(
            join(import.meta.dirname, 'package.json'),
            join(import.meta.dirname, '../../dist/packages/ui-kit/package.json'),
          );
        },
      },
    ],

    // Uncomment this if you are using workers.
    // worker: {
    //  plugins: [ nxViteTsPaths() ],
    // },

    // Configuration for building library.
    // See: https://vitejs.dev/guide/build.html#library-mode
    build: {
      // Дефолтный target Vite 5 (в Vite 8 дефолт новее — baseline-widely-available).
      // Фиксируем, чтобы уровень синтаксиса в dist не менялся для потребителей
      target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
      outDir: '../../dist/packages/ui-kit',
      emptyOutDir: true,
      reportCompressedSize: true,
      lib: {
        // https://vitejs.dev/config/build-options.html#build-lib
        entry: (() => {
          const srcDir = resolve(import.meta.dirname, 'src');

          // Используем относительный паттерн с cwd - работает на всех ОС
          const files = glob.sync('src/**/index.ts', {
            cwd: import.meta.dirname,
            absolute: true,
            ignore: INTERNAL_ENTRY_DIRS.map((dir) => `src/${dir}/**`),
          });

          if (files.length === 0) {
            console.warn('No entry files found!');
            return { index: resolve(import.meta.dirname, 'src/index.ts') };
          }

          return Object.fromEntries(
            files.map((file) => {
              const normalizedFile = normalizePath(file);
              return [
                // 1. The name of the entry point
                // src/components/Button/index.ts becomes components/Button/index
                normalizePath(
                  relative(
                    srcDir,
                    normalizedFile.slice(
                      0,
                      normalizedFile.length - extname(normalizedFile).length,
                    ),
                  ),
                ),
                // 2. The absolute path to the entry file
                // src/components/Button/index.ts becomes YOUR_PATH/digital_finance_ui/packages/ui-kit/src/components/Button/index.ts
                normalizedFile,
              ];
            }),
          );
        })(),
        name: '@daisforge/ui',
        fileName: (format, entryName) =>
          `${entryName}.${format === 'es' ? 'mjs' : 'cjs'}`,
        // Change this to the formats you want to support.
        // Don't forget to update your package.json as well.
        formats: ['es', 'cjs'],
      },

      rolldownOptions: {
        output: {
          /** chunkFileNames: настроен в плагине --> {@link vitePluginRollupOutputChunkFileNames } */
          assetFileNames: 'assets/[name]-[hash][extname]',
          // Rolldown по умолчанию ('auto') берёт "use strict" только из
          // исходников, а в них его нет. Rollup ставил директиву в каждый
          // CJS-файл: без неё CJS работает в нестрогом режиме и расходится с ESM
          strict: true,
        },
        // External packages that should not be bundled into library.
        external: (() => {
          const pkgJSONDeps = [
            ...Object.keys(pkgJSON.peerDependencies),
            ...Object.keys(pkgJSON.dependencies),
          ];
          const cssInSomeLibs = [
            'react-data-grid/lib/styles.css',
            'react-grid-layout/css/styles.css',
            '@daisforge/glide-data-grid/dist/index.css',
          ];
          const somePkgsWithDeps = [
            'react/jsx-runtime',
            /react-dom/, // данный пакет есть в pkgJSONDeps, но не удаляется на 100%. Поэтому regexp-ом
            'swr/mutation',
            /@salutejs\/plasma-core/,
            /@salutejs\/sdds-finai/,
            /@sddsjs\/sdds_finai/,
            /@salutejs\/plasma-new-hope/,
          ];

          return [...pkgJSONDeps, ...somePkgsWithDeps, ...cssInSomeLibs];
        })(),
      },
    },
    resolve: {
      // Замена устаревшего nxViteTsPaths — Vite 8 сам читает paths из tsconfig
      tsconfigPaths: true,
      alias: {
        '@ui-kit': path.resolve(import.meta.dirname, '../ui-kit/src'),
      },
    },

    test: {
      globals: true,
      cache: {
        dir: '../../node_modules/.vitest',
      },
      environment: 'jsdom',
      include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],

      reporters: ['default'],
      coverage: {
        reportsDirectory: '../../coverage/packages/ui-kit',
        provider: 'v8',
      },
    },
  };
});

// Нормализация путей для Windows (backslash -> forward slash)
function normalizePath(p: string) {
  return p.replace(/\\/g, '/');
}
