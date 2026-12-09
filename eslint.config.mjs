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
        project: './tsconfig.base.json',
        tsconfigRootDir: rootDir,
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
  // Правила пресетов, которые срабатывают на существующем коде. Пока
  // предупреждения: исправления — отдельными PR, после них вернуть error
  {
    rules: {
      '@eslint-react/static-components': 'warn',
      '@eslint-react/no-nested-component-definitions': 'warn',
      '@eslint-react/no-array-index-key': 'warn',
      '@eslint-react/no-missing-key': 'warn',
      '@eslint-react/jsx-no-key-after-spread': 'warn',
      '@eslint-react/dom-no-flush-sync': 'warn',
      'no-useless-assignment': 'warn',
      'preserve-caught-error': 'warn',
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
