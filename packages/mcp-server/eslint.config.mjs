import baseConfig from '../../eslint.config.mjs';

export default [
  ...baseConfig,
  { ignores: ['**/dist/**', '**/.probe/**'] },
  {
    rules: {
      'import-x/no-extraneous-dependencies': [
        'error',
        {
          devDependencies: [
            '**/packages/mcp-server/src/indexer/**/*.ts',
            '**/packages/mcp-server/src/validate/**/*.ts',
          ],
        },
      ],
    },
  },
  {
    files: ['**/ab/**/*.mjs', '**/scripts/**/*.mjs'],
    rules: {
      'import-x/no-extraneous-dependencies': 'off',
      'no-console': 'off',
      'no-nested-ternary': 'off',
    },
  },
  {
    // Фикстуры импортируют опубликованный @daisforge/ui: он разрешается в
    // собранном потребителе A/B-прогона, а не в репозитории
    files: ['**/ab/fixtures/**/*.tsx'],
    rules: {
      'import-x/no-extraneous-dependencies': 'off',
      'import-x/no-unresolved': 'off',
    },
  },
  {
    files: ['**/test/*.test.tsx'],
    rules: {
      'import-x/no-unresolved': 'off',
      'import-x/no-extraneous-dependencies': 'off',
    },
  },
];
