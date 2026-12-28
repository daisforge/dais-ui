# Данный проект создан для тестирования билда ui-kit до публикации в npm.

Тестируется:

- установка зависимостей (в том числе ui-kit, собранный в виде .tgz на основе dist/packages/ui-kit)
- сборка данного проекта с актуальными зависимостями

## package.json создается на основе untracked-package.json

Новые зависимости или скрипты нужно добавлять в untracked-package.json

## Запуск в монорепе:

```bash

# Запуск проверки корректности билда ui-kit
npm run vite-project:ui-kit-build-check

# Установка зависимостей
npm run vite-project:install

# Запуск дев сервера проекта (может не открываться - тогда необходимо запускать ссылку в инкогнито режиме браузера)
npm run vite-project:dev

# Сделать сборку проекта
npm run vite-project:build

```

## Проверка в браузере: `npm run vite-project:browser-check`

Проверяет собранный ui-kit так, как его получит приложение. Сначала
`npm run vite-project:install` (собирает ui-kit и ставит его из `.tgz`), затем:

```bash
npm run vite-project:browser-check            # сравнить со снимком
npm run vite-project:browser-check -- --update # обновить снимок
```

Скрипт генерирует `src/generated/mcpUsages.tsx`, собирает проект (`tsc -b` и
`vite build`), поднимает `vite preview` и в Playwright открывает все страницы в
светлой и тёмной теме:

- на обычных страницах — ошибки страницы и `console.error`;
- страница «Entry points» загружает каждую точку входа пакета (все `index.mjs`)
  и рендерит по одному все компоненты из индекса MCP-сервера
  (`packages/mcp-server/data/component-index.json`) по их `minimalUsage` внутри
  `PopupProvider` и `FormProvider`.

Результат сравнивается со снимком `browser-check.snapshot.json`. Регрессия —
точка входа или компонент, которые в снимке работали, а теперь падают, и новая
ошибка на странице; тогда скрипт завершается с кодом 1. Текст ошибок не
сравнивается: в нём минифицированные имена. Подробный результат —
`browser-check-report.json`.

Внутренние компоненты (`role: internal` в индексе) не рендерятся: MCP не
предлагает их для прямого использования, и вне родителя они падают. Если
компонент падает из-за своего `minimalUsage`, исправьте пример в MCP: ручной
`minimalUsage` в `generators/meta-info/config/meta-config.json` (для
реэкспортов sdds-finai — в `packages/mcp-server/vendor/atomic-curated-meta.json`)
или заглушку в `packages/mcp-server/src/indexer/synthesizeExample.ts`, затем
`npm run mcp:build-index`. Новый компонент — повод проверить и обновить снимок.

Проверка ловит ошибки, которые вносит сборка библиотеки, а не исходный код:
модуль выполняется раньше, чем объявлено то, что он использует («X is not a
constructor»), экспорт стал `undefined`. Storybook и юнит-тесты работают с
исходниками и такие ошибки не видят.

В CI проверку запускает job `Consumer app check (browser)` в
`ci-build-check.yml`, параллельно со сборкой. Если он упал,
`browser-check-report.json` лежит в артефактах запуска.

Для сравнения с опубликованной версией поставьте её в копию проекта
(`npm install @daisforge/ui@<версия>`) и запустите
`node scripts/test-project-browser-check.js --project <каталог копии>`.

## Тест перекрытий: `npm run vite-project:overrides-check`

Проверяет, что правило потребителя на styled-components перекрывает стили
библиотеки так же, как в `develop`, — и когда CSS библиотеки стоит в документе
до тега styled-components, и когда после (ленивый чанк). Приложение, случаи и
список известных расхождений — в каталоге [overrides](./overrides/README.md).

## Работа в проекте:

- Для изоляции тестовых компонентов под кейс создаем файл в рамках [blocks](./src/blocks/)
- Вызываем тестовый компонент в рамках проекта делаем в [App.tsx](./src/App.tsx).
