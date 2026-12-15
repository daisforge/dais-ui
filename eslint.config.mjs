import reactPlugin from '@eslint-react/eslint-plugin';
import js from '@eslint/js';
import nx from '@nx/eslint-plugin';
import prettierConfig from 'eslint-config-prettier/flat';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import importX from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y-x';
import prettierPlugin from 'eslint-plugin-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';

import {
  a11yRules,
  coreRules,
  importRules,
  reactRules,
  typescriptRules,
} from './tools/eslint/airbnb-like.mjs';

const rootDir = import.meta.dirname;

// Конфиги пакетов (packages/*/eslint.config.mjs) расширяют этот массив, а
// ESLint 10 считает пути в files/ignores от каталога конфига, который нашёл
// для файла. Поэтому шаблоны начинаются с **/
const TS_FILES = ['**/*.ts', '**/*.tsx', '**/*.cts', '**/*.mts'];

const unusedVarsOptions = {
  args: 'all',
  argsIgnorePattern: '^_',
  caughtErrors: 'all',
  caughtErrorsIgnorePattern: '^_',
  destructuredArrayIgnorePattern: '^_',
  varsIgnorePattern: '^_',
  ignoreRestSiblings: true,
};

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/*.config.js',
      '**/*.config.ts',
      '**/*.config.mjs',
      '**/*.config.cjs',
      '**/generators/table-token-states/code/**',
      '**/generators/table-token-states/demo/**',
    ],
  },
  {
    // Неиспользуемый eslint-disable — ошибка: такие комментарии не копятся
    linterOptions: { reportUnusedDisableDirectives: 'error' },
  },
  js.configs.recommended,
  ...nx.configs['flat/base'],
  // typescript-eslint recommended и правила Nx для TS-файлов
  ...nx.configs['flat/typescript'],
  {
    files: TS_FILES,
    languageOptions: {
      parserOptions: {
        // Файл попадает в программу ближайшего tsconfig пакета. С `project`
        // `eslint --fix` (lint-staged) строит watch-программу по
        // tsconfig.base.json — она без include берёт и игнорируемые файлы
        // вроде dist/ — и падает по памяти на 4 ГБ
        projectService: {
          // Файлы, которых нет в tsconfig пакетов, проверяются с
          // tsconfig.base.json, как раньше. `**` здесь запрещён
          allowDefaultProject: [
            'generators/meta-info/config/meta-config.types.ts',
            'generators/table-token-states/stand-palette.d.ts',
            'packages/mcp-server/ab/fixtures/*.tsx',
            'packages/mcp-server/ab/fixtures/*/*.tsx',
            'packages/storybook/src/stories/*/*/*.test.ts',
          ],
          defaultProject: 'tsconfig.base.json',
        },
        tsconfigRootDir: rootDir,
        // Иначе парсер возьмёт `jsx: react-jsx` из tsconfig пакета и сочтёт
        // `import React` неиспользуемым (сотни ошибок). С tsconfig.base.json
        // без `jsx` было 'React' по умолчанию
        jsxPragma: 'React',
      },
    },
  },
  {
    // tsconfig плагинов назван не tsconfig.json (см. комментарий в нём), и
    // project service его не находит. Программа из одних плагинов маленькая
    files: ['plugins/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: false,
        project: './plugins/tsconfig.typecheck.json',
      },
    },
  },
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  {
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          project: `${rootDir}/tsconfig.base.json`,
        }),
        // Пакеты со своим node_modules (mcp-server) и CommonJS-модули
        importX.createNodeResolver(),
      ],
    },
  },
  reactPlugin.configs['recommended-typescript'],
  {
    plugins: { 'react-hooks': reactHooks },
    rules: {
      // Хуки проверяет официальный eslint-plugin-react-hooks, правила
      // React Compiler из его recommended не включены
      '@eslint-react/rules-of-hooks': 'off',
      '@eslint-react/exhaustive-deps': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      // Стиль имён (пара [x, setX], суффикс Ref, суффикс Context, префикс use
      // без хуков внутри) — вкусовые правила. Экспортируемые хуки и контексты
      // под них не переименовать без @deprecated, а внутреннее — шум в diff
      '@eslint-react/naming-convention-ref-name': 'off',
      '@eslint-react/naming-convention-context-name': 'off',
      '@eslint-react/no-unnecessary-use-prefix': 'off',
      '@eslint-react/use-state': [
        'error',
        { enforceAssignment: false, enforceSetterName: false },
      ],
      // Утечки — настоящие ошибки: колбэк срабатывает после размонтирования
      '@eslint-react/web-api-no-leaked-event-listener': 'error',
      '@eslint-react/web-api-no-leaked-fetch': 'error',
      '@eslint-react/web-api-no-leaked-intersection-observer': 'error',
      '@eslint-react/web-api-no-leaked-interval': 'error',
      '@eslint-react/web-api-no-leaked-resize-observer': 'error',
      '@eslint-react/web-api-no-leaked-timeout': 'error',
      // Устаревшие по документации React API: новое использование — только с
      // eslint-disable и причиной
      '@eslint-react/no-children-count': 'error',
      '@eslint-react/no-children-for-each': 'error',
      '@eslint-react/no-children-map': 'error',
      '@eslint-react/no-children-only': 'error',
      '@eslint-react/no-children-to-array': 'error',
      '@eslint-react/no-clone-element': 'error',
      '@eslint-react/dom-no-flush-sync': 'error',
    },
  },
  jsxA11y.configs.recommended,
  {
    languageOptions: {
      // Как в airbnb: доступны глобали и браузера, и Node
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      'unused-imports': unusedImports,
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      ...coreRules,
      ...importRules,
      ...a11yRules,
      ...reactRules,
      'import-x/no-extraneous-dependencies': ['error', { packageDir: rootDir }],
      // Без considerQueryString автоисправление склеивает `./Example.tsx?raw`
      // с `./Example` в один импорт: исходник примера для Show code пропадает
      'import-x/no-duplicates': ['warn', { considerQueryString: true }],
      // Не видит default у CommonJS-пакетов (typescript и т. п.); старый
      // eslint-plugin-import такие модули пропускал
      'import-x/default': 'off',
      // Срабатывает только в getMFReactDOMClient — там баг, а не стиль.
      // Вернуть вместе с исправлением в #235
      'import-x/no-named-as-default-member': 'off',
      // Циклы видны в IDE и роняют линт. Без ignoreExternal правило обходит
      // node_modules: `npm run lint` идёт 45 с вместо 26, находки те же
      'import-x/no-cycle': ['error', { ignoreExternal: true }],
      'no-param-reassign': ['error', { props: false }],
      'no-console': 'error',
      'no-unused-vars': ['error', unusedVarsOptions],
      'unused-imports/no-unused-imports': 'error',
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
    },
  },
  {
    // Как раньше: границы модулей Nx — только для кода, не для .mjs-скриптов
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          allowCircularSelfDependency: true,
          enforceBuildableLibDependency: true,
          allow: ['@ui-kit', '@ui-kit/*'],
          depConstraints: [{ sourceTag: '*', onlyDependOnLibsWithTags: ['*'] }],
        },
      ],
    },
  },
  {
    files: TS_FILES,
    rules: {
      ...typescriptRules,
      // Импорты в TS проверяет компилятор; эти правила import-x без типов дают
      // ложные срабатывания (например, на import React from 'react')
      'import-x/named': 'off',
      'import-x/namespace': 'off',
      // Конфликтующие экспорты ловит tsc (TS2308); правило не различает
      // одинаковые реэкспорты через export type { X } и export type *
      'import-x/export': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', unusedVarsOptions],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'variable',
          format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
          leadingUnderscore: 'allow',
          filter: { regex: '^Mui[A-Z]', match: false },
        },
      ],
    },
  },
  // CLI-скрипты для Node: вывод в консоль — результат их работы
  {
    files: ['**/scripts/**/*.mjs'],
    rules: { 'no-console': 'off' },
  },
  prettierConfig,
  {
    plugins: { prettier: prettierPlugin },
    rules: {
      'prettier/prettier': ['error', { singleQuote: true, endOfLine: 'auto' }],
    },
  },
];
