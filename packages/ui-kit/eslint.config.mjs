import baseConfig from '../../eslint.config.mjs';
import {
  packageCoreRuleOptions,
  packageTypescriptRuleOptions,
} from '../../tools/eslint/airbnb-like.mjs';

const rootImportMessage =
  'Импорт из корня @ui-kit запрещён. Используйте импорт из конкретного модуля, например @ui-kit/components/Button';

export default [
  ...baseConfig,
  { rules: packageCoreRuleOptions },
  { files: ['**/*.{ts,tsx,mts,cts}'], rules: packageTypescriptRuleOptions },
  { ignores: ['**/TableGlide/*'] },
  {
    // Атомы берутся из css-сборки sdds-finai, без рантайма styled-components.
    // Блок стоит до запрета @salutejs/* для компонентов: в flat config
    // побеждает последний блок с тем же правилом, а там запрет строже
    files: ['**/src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@salutejs/sdds-finai',
              message:
                'Используйте @salutejs/sdds-finai/css: корневой экспорт — сборка на styled-components, а смешивание сборок дублирует контексты (PopupProvider, ToastProvider) и код атомов',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/src/components/**/*.{ts,tsx}', '**/src/shared/**/*.{ts,tsx}'],
    ignores: [
      '**/index.{ts,tsx}',
      '**/DatePicker/*',
      '**/IconButton/*',
      '**/Typography/*',
      '**/Tooltip/*',
      '**/Notification/*',
      '**/Autocomplete/*',
      '**/Switch/*',
      '**/TextArea/*',
      '**/Combobox/*',
    ],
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
                'Прямые импорты из @salutejs запрещены в этой папке. Используйте re-export из @ui-kit/* или добавьте исключения в ignores',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/src/**/*.{ts,tsx}'],
    ignores: [
      '**/src/index.ts',
      '**/src/components/Table/**',
      '**/src/components/TableContract/**',
      '**/*.{test,spec}.{ts,tsx}',
    ],
    rules: {
      // Ранний сигнал в IDE, не полная защита. ESLint сравнивает строку
      // импорта по шаблону, а не разрешённый путь: относительные пути
      // покрыты до 4 уровней, а ../Table из вложенной папки компонента
      // даст ложное срабатывание (таких папок сейчас нет). Полную проверку
      // делает сборка: plugins/vite-df-ui-chunks.checks.ts
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '**/components/Table',
                '**/components/Table/**',
                '../Table',
                '../Table/**',
                '../../Table',
                '../../Table/**',
                '../../../Table',
                '../../../Table/**',
                '../../../../Table',
                '../../../../Table/**',
              ],
              allowTypeImports: true,
              message:
                'Импорт из старой Table тянет в чанк компонента всю таблицу и CSS react-data-grid. Вынесите общее в отдельный модуль (как src/constants/tableVisuals.ts) или используйте import type. Правило ловит не все пути, полная проверка выполняется при сборке (plugins/vite-df-ui-chunks.checks.ts)',
            },
          ],
        },
      ],
    },
  },
  {
    // Циклы в Table и TableCanvas были до включения правила (их же находит
    // ui-kit:circular-check). Пока их не разобрали — предупреждение: линт
    // не падает, а циклы видны в IDE
    files: ['**/src/components/Table/**', '**/src/components/TableCanvas/**'],
    rules: { 'import-x/no-cycle': 'warn' },
  },
];
