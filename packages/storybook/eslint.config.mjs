import baseConfig from '../../eslint.config.mjs';

const rootImportMessage =
  'Импорт из корня @ui-kit запрещён. Используйте импорт из конкретного модуля, например @ui-kit/components/Button';

export default [
  ...baseConfig,
  { ignores: ['**/.storybook/*', '**/storybook-static/**'] },
  {
    files: ['**/src/stories/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: '@ui-kit', message: rootImportMessage },
            { name: '@ui-kit/index', message: rootImportMessage },
          ],
          patterns: [
            {
              group: ['@salutejs/*'],
              message:
                'Прямые импорты из @salutejs запрещены в stories. Используйте re-export из @ui-kit/*',
            },
          ],
        },
      ],
    },
  },
  {
    // Тесты перерисовки TableCanvas: последовательные шаги в Playwright
    files: ['**/test/redraw/**/*.ts'],
    rules: {
      // use в фикстурах Playwright — не React-хук
      'react-hooks/rules-of-hooks': 'off',
      'no-await-in-loop': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
];
