## Библиотека компонентов dais-ui/ui-kit

**Название**: @daisforge/ui
**Тип**: Моно-репозиторий (Monorepo) на базе Lerna + Nx

---

#### Цели

Единая библиотека компонентов в которой будет большинство необходимых компонентов и утилит для создания веб-приложений в рамках Блока финансов. В которой абсолютно все компоненты будут соответствовать дизайн-системе. Кроме этого сами компоненты будут максимально удобны для использования.
​

#### Структура

Основные пакеты: ui-kit, storybook и mcp-server; vite-project — отдельное тестовое приложение.

- ui-kit - основной проект из которого собирается npm-пакет. В данной директории находятся переиспользуемые компоненты, утилиты, иконки, и др., которые в последствии предоставляются пользователям.
- mcp-server — MCP-сервер с индексом компонентов и примерами для кодовых агентов.
- storybook - пакет, в котором размещаются story для компонентов. Для визуального тестирования компонентов и для ознакомления пользователей с ними. Данный пакет выкладывается на [стенд библиотеки][stend-storybook]
  ​

#### Установка и использование подробно описана на [отдельной странице][introStorybookSite] или в [файле][introStorybook].

##### С информацией по контрибьюту - можете ознакомиться в файле [Contributing.md](./Contributing.md)

[stend-storybook]: https://daisforge.github.io/dais-ui/?path=/docs/%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0-%D0%B8-%D0%B8%D1%81%D0%BF%D0%BE%D0%BB%D1%8C%D0%B7%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5--docs
[introStorybookSite]: https://daisforge.github.io/dais-ui/?path=/docs/%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0-%D0%B8-%D0%B8%D1%81%D0%BF%D0%BE%D0%BB%D1%8C%D0%B7%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5--docs
[introStorybook]: ./packages/storybook/src/storybook-intro/intro.mdx

## 📋 Детальный обзор проекта

## 🏗️ Архитектура

### Структура моно-репозитория

```
@daisforge/ui/
├── packages/
│   ├── ui-kit/           # Основной npm-пакет с компонентами
│   ├── storybook/        # Storybook для документации и тестирования
│   ├── mcp-server/       # MCP-сервер и индекс компонентов
│   └── vite-project/     # Тестовый проект на Vite
└── generators/           # Скрипты генерации кода
```

### Инструменты и технологии

| Категория        | Технология                                  |
| ---------------- | ------------------------------------------- |
| **Моно-репо**    | Lerna + Nx (v24)                            |
| **Сборка**       | Vite (v8, Rolldown) с плагинами             |
| **Язык**         | TypeScript 5.9                              |
| **React**        | 18.3.1                                      |
| **Стили**        | styled-components 5.3.11                    |
| **UI-фреймворк** | @salutejs/sdds-finai (Plasma Design System) |
| **Тестирование** | Vitest + Playwright Test (screenshot tests) |
| **Линтинг**      | ESLint 10 + Prettier 3 + Husky              |
| **State 管理**   | SWR, react-hook-form, Zod                   |

---

## 📦 Структура ui-kit

### Основные разделы компонентов

| Директория        | Кол-во | Описание                                  |
| ----------------- | ------ | ----------------------------------------- |
| `components/`     | 103+   | Базовые UI-компоненты                     |
| `formComponents/` | 14+    | Компоненты для react-hook-form            |
| `layouts/`        | 5+     | Макеты страниц и секций                   |
| `tokens/`         | 7+     | Дизайн-токены (цвета, типографика и т.д.) |
| `utils/`          | 24+    | Утилиты и хуки                            |
| `mixins/`         | 2+     | CSS-миксины                               |
| `styles/`         | 4+     | Глобальные стили и классы                 |

### Типы компонентов (по классификации в мета-данных)

1. **Обёртки (wrapper)** — поверх атомарных компонентов @salutejs/sdds-finai

   - `DrawerDF`, `ModalDF`, `PopoverDF` — с compound-компонентами
   - `TextField`, `TextArea`, `Autocomplete` — с дополнительной логикой
   - `Notification`, `Switch` — обёртки над атомарными

2. **Композиции (composition)** — сборные компоненты

   - `FiltersActions` — панель фильтров
   - `Layout` — разметка страницы
   - `PageLayout` — layout с header/sidebar/content
   - `Container`, `BlockTitle`, `Widget`

3. **Самостоятельные (standalone)** — собственная реализация

   - `TableCanvas` — основная канвасная таблица (Glide Data Grid)
   - `Table` — устаревшая HTML-таблица (react-table)
   - `TableTabs`, `Box`, `BlockGradientScroll`

4. **Form Components** — интеграция с react-hook-form
   - `FormTextField`, `FormTextArea`, `FormSelect`, `FormAutocomplete` и др.

---

## 🎨 Стили и дизайн-токены

### Токены

```bash
tokens/
├── color/        # Цвета (primary, secondary, background и т.д.)
├── typography/   # Типографика (шрифты, размеры, веса)
├── gradient/     # Градиенты
├── border/       # Границы (radius, width)
├── shadow/       # Тени
└── spacing/      # Отступы (padding, margin)
```

**Автогенерация**: Токены генерируются автоматически из `@sddsjs/sdds_finai` через скрипт `generate-ui-kit-tokens-named-exports.js`.

### Стилизация

- **Основной CSS-in-JS**: `styled-components`
- **Плагин**: `babel-plugin-styled-components` (displayName: true)
- **Целевые библиотеки**: `@salutejs/plasma-typo`, `@salutejs/sdds-finai`, `@sddsjs/sdds_finai`; темы и градиентные тени поступают из `@sddsjs/sdds_finai`

---

## 🔧 Паттерны и соглашения

### 1. Модульная архитектура (index.ts)

Каждая директория имеет `index.ts` для экспорта:

```bash
components/Button/index.ts
components/Table/index.ts
utils/hooks/index.ts
utils/eventBus/index.ts
```

**Глобальный экспорт**: `packages/ui-kit/src/index.ts` содержит все экспорты.

### 2. mergeRefs

```typescript
// utils/mergeRefs.ts
<div ref={mergeRefs(ref1, ref2, ref3)} />
```

Слияние React refs (поддержка function + object refs).

### 3. bubble() — Custom Events

```typescript
// utils/bubble.ts
bubble(element, 'event-name', data, { bubbles: true, composed: true });
```

Создание кастомных событий с всплытием и crossing Shadow DOM границ.

### 4. clickStream & eventBus

- **clickStream** — провайдер событий кликов для аналитики
- **eventBus** — pub/sub система для коммуникации между компонентами

### 5. contextStoreWithSelectors

```typescript
export const createStore = <T>(state: T) => {
  // Хранилище с селекторами (аналог zustand/minimal-pallete)
};
```

### 6. Дебаунс и троттлинг

```typescript
// utils/debounce.ts, throttle.ts
export const debounce = <T extends (...args: any[]) => any>(
  func: T, wait?: number
) => { ... }

export const throttle = <T extends (...args: any[]) => any>(
  func: T, limit?: number
) => { ... }
```

### 7. generateTraceId (B3 Headers)

```typescript
// utils/generateTraceId.ts
const { traceId, headers, requestQueryParam } = generateB3Headers();
// x-b3-traceid, x-b3-spanid (Zipkin format)
```

### 8. getValue и getTokenValue

```typescript
// utils/getValue.ts
export const getValue = (value, defaultValue?) => value ?? defaultValue;

// utils/getTokenValue.ts
export const getTokenValue = (token: string, fallback?: string) => {
  // Получение CSS-переменной из токенов
};
```

---

## 🧪 Тестирование

### Виды тестов

| Тип         | Движок                       | Покрытие                               |
| ----------- | ---------------------------- | -------------------------------------- |
| Юнит-тесты  | Vitest                       | Небольшое (5 файлов на момент анализа) |
| Скриншотные | Playwright Test + pixelmatch | Storybook stories                      |
| Type-check  | TypeScript                   | Всё при сборке                         |

### Конфигурация Vitest

```typescript
// vitest.config.ts (workspace)
test: globals: true;
environment: jsdom;
coverage: provider: v8;
```

### Скриншотное тестирование

```bash
npm run screenshot:test      # Запуск тестов
npm run screenshot:test -- TableCanvas  # Только подходящие story-файлы
npm run screenshot:update    # Обновление скриншотов
```

Нужен Docker с Linux-контейнерами; отдельный сервер Storybook не требуется.
Проверка сохраняет различия для ревью и не обновляет эталоны автоматически.
В GitHub Actions workflow **Screenshots** запускается сам на PR в `develop`,
если изменены ui-kit, Storybook или их зависимости, и вручную через **Run workflow**
с выбором ветки и фильтра story-файлов. Проверка необязательная: красный статус
виден в PR, но слияние не блокирует. Отчёт и изображения хранятся семь дней.

[Команды, устройство тестов и обновление эталонов](packages/storybook/test/screenshot-tests.md).

---

## 🎯 Линтинг и код-стиль

### ESLint 10 (flat config)

Конфиг — `eslint.config.mjs` в корне, пакеты расширяют его своими
`packages/*/eslint.config.mjs`. Основа — recommended-пресеты: `@eslint/js`,
typescript-eslint (через `@nx/eslint-plugin`), `@eslint-react`,
`eslint-plugin-jsx-a11y-x`, `eslint-plugin-import-x`, правила хуков из
`eslint-plugin-react-hooks`. Поверх — выборка правил в духе airbnb, которые
ловят ошибки: `tools/eslint/airbnb-like.mjs` (сам `eslint-config-airbnb` не
поддерживает ESLint 9+). Вкусовые правила airbnb (`no-plusplus`,
`no-continue`, запрет `for…of` и т. п.) не используются, форматирование
отдано Prettier.

Кроме пресетов действуют:

- `no-console` — ошибка, кроме скриптов в `scripts/`;
- `@typescript-eslint/no-explicit-any` — предупреждение;
- `simple-import-sort/imports`, `simple-import-sort/exports` — порядок импортов
  и экспортов;
- `unused-imports/no-unused-imports` — неиспользуемые импорты;
- `import-x/no-cycle` — циклические импорты (с `ignoreExternal`, без обхода
  `node_modules`); в Table и TableCanvas, где циклы уже есть, —
  предупреждение;
- неиспользуемые `eslint-disable` — ошибка.

Правила выборки airbnb — ошибки. В ui-kit и mcp-server у `eqeqeq`,
`no-labels` и `@typescript-eslint/no-use-before-define` мягче опции (как до
перехода на ESLint 10): `packageCoreRuleOptions` в
`tools/eslint/airbnb-like.mjs`.

**Именование**:

- Переменные: `camelCase`, `PascalCase`, `UPPER_CASE`
- `_` — префикс для игнорируемых переменных

### Prettier

```json
{
  "singleQuote": true,
  "tabWidth": 2
}
```

### EditorConfig

```ini
charset = utf-8
indent_style = space
indent_size = 4
insert_final_newline = true
trim_trailing_whitespace = true
```

---

## 🔒 Git workflow и Husky

### Pre-commit хуки

1. **prepare-commit-msg**: Нормализация сообщения коммита
2. **commit-msg**: Валидация формата Conventional Commits

### Формат коммитов

```
<type>(context): <optional JIRA-ID> <description>
```

**Types (publishable)**:

- `feat`, `fix`, `refactor`, `test`, `docs`, `ci`

**Types (nfp - not for publish)**:

- `nfp-feat`, `nfp-fix`, `nfp-refactor`, `nfp-test`, `nfp-docs`, `nfp-ci`

**Примеры**:

```bash
feat(Table): добавлен новый функционал MassActionPanel
nfp-docs(DrawerDF): в story поправлены отступы между основными блоками
```

**BREAKING CHANGE** — не тип в заголовке, а отдельная строка в теле коммита (так её распознаёт lerna/conventional-commits при подсчёте major-версии):

```bash
feat(Table): убран deprecated-проп colorScheme

BREAKING CHANGE: проп colorScheme больше не поддерживается, используйте theme
```

---

## 📦 Сборка и сборка чанков

### Vite сборка

**Конфигурация**: `packages/ui-kit/vite.config.ts`

**Режим**: Library build с multiple entry points

**Output**:

```bash
dist/packages/ui-kit/
├── index.cjs                 # Корневая точка входа, CommonJS
├── index.mjs                 # Корневая точка входа, ES-модуль
├── index.d.ts                # Типы
├── components/               # Точки входа: по одной на каждый index.ts в src/
│   └── Button/
│       ├── index.cjs
│       ├── index.mjs
│       └── index.d.ts
├── layouts/, formComponents/, constants/, ...
└── chunks/                   # Общий код, разложенный по MANUAL_UIKIT_COMP_CHUNKS
    ├── Table-[hash].mjs
    ├── TableCanvas-[hash].cjs
    └── ...
```

Исключение — папки из `INTERNAL_ENTRY_DIRS` в `vite.config.ts` (сейчас
`components/Charts/BaseCharts`). Для них нет ни точки входа, ни `.d.ts`: код
попадает к потребителю только через компоненты, которые его используют, а
отдельный путь не становится контрактом.

### Manual Chunks (плагин `viteDFUIChunks`)

**Цель**: Контролируемая код-сепарация для оптимизации

```typescript
MANUAL_UIKIT_COMP_CHUNKS = [
  {
    chunkName: 'Table',
    modulePaths: ['packages/ui-kit/src/components/Table/'],
  },
  {
    chunkName: 'TableCanvas',
    modulePaths: ['packages/ui-kit/src/components/TableCanvas/'],
  },
  {
    chunkName: 'DrawerDF',
    modulePaths: ['packages/ui-kit/src/components/DrawerDF/'],
  },
  // ... 50+ чанков
];
```

**External**:

- React, React-DOM (peer)
- styled-components (peer)
- Все зависимости из package.json

**Расширение чанков**:

- `.mjs` для ES модулей
- `.cjs` для CommonJS

### Проверка изоляции чанков

Потребитель, который импортирует один компонент, должен загружать только его код
и то, что этот компонент действительно использует. Иначе на странице, где
несколько микрофронтендов подключают разные компоненты, дублируется чужой код и
CSS (так было с `TableCanvas` и CSS старой `Table`, #199).

Сборка ui-kit проверяет это сама: в `generateBundle` плагина `viteDFUIChunks`
для ESM и CJS (`plugins/vite-df-ui-chunks.checks.ts`). При нарушении
`npx nx build ui-kit` падает, а с ним и обязательный CI.

**Чистота чанков.** Код из чужой папки может лежать в чанке, только если его
импортируют лишь изнутри этого чанка. Нарезку задаёт `createCodeSplitting` в
`plugins/vite-df-ui-chunks.ts` (`output.codeSplitting` Rolldown): модуль без
своего ручного чанка попадает в ручной чанк, только если он нужен ровно
одному ручному чанку. Нужный нескольким остаётся в автоматическом чанке, и
проверка требует завести ему свой. Раньше, с Rollup, такой модуль попадал в
чанк первого импортёра: так `Typography` оказался в `AiAgentPopup`, и любой
импорт `Typography` загружал `AiAgentPopup`.

```text
Код components/Typography (…) лежит в чужом чанке "AiAgentPopup"
и импортируется снаружи: BlockTitle, PageLoader, … Добавьте для
components/Typography/ свой чанк в MANUAL_UIKIT_COMP_CHUNKS.
```

Исправление — добавить папке свой чанк в `MANUAL_UIKIT_COMP_CHUNKS`. Порядок
важен: чанк выбирается по первому совпадению пути.

Проверка намеренно строгая. Бандлер не сообщает, ради какого модуля один чанк
загружает другой, поэтому импорт чужого модуля, используемый только в мёртвом
коде, тоже считается связью, если чанк загружается по другой, живой причине.
Ошибка и тогда ведёт к правильному действию:

- код действительно мёртвый — удалите его вместе с импортом. Большую часть
  такого кода раньше ловит ESLint (`no-constant-condition`, `no-unused-vars`,
  `unused-imports/no-unused-imports`);
- код вырезается только в production-сборке (отладка под `NODE_ENV`, флаги) —
  в dev-сборке и тестах зависимость настоящая. Заведите модулю свой чанк или
  подключайте его через `import()` внутри этой ветки.

**`RESTRICTED_IMPORTS`.** Тяжёлые чанки (`Table`, `TableGlide`, `GridDND`) и их
CSS могут загружать только перечисленные точки входа. Корневой `index`
разрешён всегда. Статический импорт и `import()` считаются одинаково: лениво
загруженный CSS тоже попадёт на страницу.

```text
components/ListOfFilters загружает "react-data-grid/lib/styles.css" (…).
Путь: components/ListOfFilters/index → ListOfFilters → Table →
react-data-grid/lib/styles.css.
```

Исправление — найти по пути лишний импорт и вынести общее в отдельный модуль
(как `src/constants/tableVisuals.ts`). Если зависимость действительно нужна,
точку входа добавляют в `allowedEntries`, и это обсуждается на ревью. Новый CSS
из `node_modules` нужно добавить в `RESTRICTED_IMPORTS` вручную.

**Код в `index.ts` точки входа.** Точка входа не входит в ручной чанк, даже
свой: иначе Rolldown сливает чанк с ней, и она экспортирует служебные имена
(`t`, `n`) для соседних чанков. Поэтому код из `index.ts` остаётся в файле
самой точки входа. Если модули чанка импортируют этот `index.ts`, а он берёт
что-то из чанка, файлы импортируют друг друга, и в приложении код точки входа
может выполниться раньше, чем то, что он использует. Так падал
`TableGlide/lib/canvas/cells/iconSprites` с «is not a constructor»: его
`index.ts` при загрузке создавал экземпляр класса из чанка `TableGlide`.

```text
Точка входа components/TableGlide/theming/index содержит код
(components/TableGlide/theming/index.ts) и импортирует по кругу чанки
TableGlide: …
```

Исправление — вынести код в отдельный модуль рядом и оставить в `index.ts`
только реэкспорт (как `iconSprites/defaultIconManager.ts`).

**Что ещё страхует:**

- ESLint в `packages/ui-kit/eslint.config.mjs` подсвечивает импорт из
  `components/Table` в IDE. Это ранний сигнал, он ловит не все пути;
- тесты на поддельном бандле и на настоящей сборке Rolldown:
  `npm run plugins:test`;
- проверка типов плагинов: `npm run plugins:typecheck`.

---

## 📚 Storybook

### Конфигурация

- **Config**: `packages/storybook/.storybook/main.ts`
- **Theme**: `packages/storybook/.storybook/theme.ts` (FinAI brand colors)
- **Manager**: `packages/storybook/.storybook/manager.ts`

### Stories

- Story-файлы находятся в `packages/storybook/src/stories/`
- Покрытие: почти все компоненты
- Теги: `hideInSidebar`, `subItems`

### Storybook as docs

Документация хранится в:

- MDX файлы в `stories/`
- Комментарии в коде (JSDoc)
- Автогенерированные meta-данные в `_docs/meta/`

---

## 🔄 CI/CD и Release

### Версионирование

- **Lerna** с `conventionalCommits: true`
- Релиз — автоматически при пуше в `main` (`.github/workflows/publish-npm.yml`)
- Тестовая версия из любой ветки — вручную, `publish-dev.yml` (см. ниже)

### Публикация в npm

Пакеты публикуются в публичный npm (registry.npmjs.org) через Trusted Publishing
(OIDC) из GitHub Actions — без npm-токенов, с provenance. Релизный коммит и тег
пушатся в защищённый `main` по deploy key.

### Тестовая версия

Чтобы проверить ветку в приложении до релиза, можно выпустить пре-релизную
версию `@daisforge/ui` под отдельной меткой npm. Для этого есть отдельный
workflow `.github/workflows/publish-dev.yml`, он запускается только вручную:

```bash
gh workflow run publish-dev.yml -f ref=bugfix/my-branch -f tag=dev
```

То же самое — кнопкой Run workflow на странице Actions → Publish dev version.

| Параметр  | Значение                                                              |
| --------- | --------------------------------------------------------------------- |
| `ref`     | что собрать: ветка, тег или SHA; пусто — ветка запуска                |
| `tag`     | метка npm, кроме `latest`; по умолчанию `dev`                         |
| `dry_run` | `true` — собрать и проверить без публикации (`npm publish --dry-run`) |

- Версия считается сама: следующий патч от текущей и коммит, например
  `1.31.1-dev-a0a92ef`. Она и команда установки показаны в итогах запуска.
- Метка `latest` не меняется. `npm i @daisforge/ui` и диапазоны вроде `^1.31.0`
  тестовую версию не подхватят: её ставят точной версией или по метке
  (`npm i @daisforge/ui@dev`).
- В репозиторий ничего не пушится: нет релизного коммита, тега и записи в
  CHANGELOG. `@daisforge/ui-storybook` и `@daisforge/ui-mcp` не выпускаются.
- Один коммит публикуется один раз. Сменить метку у готовой версии:
  `npm dist-tag add @daisforge/ui@<версия> <метка>`.
- Опубликованную версию из npm убрать нельзя (только в первые 72 часа), лишние
  можно пометить устаревшими: `npm deprecate`.

Как это защищено:

- Код собираемой ветки выполняется в job без секретов и без доступа к npm.
  Публикует отдельный job: он получает готовый архив и проверяет в нём имя
  пакета, версию и метку (`scripts/release/dev-version.mjs`).
- У тестового выпуска свой environment `dev-release` и своя запись trusted
  publisher, только у `@daisforge/ui`. Environment `release` с deploy key для
  `main` ему недоступен, остальные пакеты через него не публикуются.
- Запускать workflow можно только с веток, разрешённых в настройках
  `dev-release`. По умолчанию запуск идёт с `main`; другую ветку запуска задаёт
  `--ref`, она определяет версию самого workflow, а не собираемый код.

### Storybook

Публикуется на GitHub Pages из `develop`: https://daisforge.github.io/dais-ui/.

---

## 🎯 Особенности реализации

### TableCanvas (основная таблица)

На базе **Glide Data Grid**:

- Canvas-рендеринг для производительности
- Копирование/вставка диапазонов (Excel-like)
- Fill-заполнение (drag-handle)
- Редактирование ячеек
- Колонки: `ColumnConfig`, `ColumnsControl`

### Table (legacy)

На базе **react-data-grid**:

- HTML-таблица
- Устаревшая, но поддерживается
- Для новых проектов использовать TableCanvas

### Form Components

**Контекст**:

```typescript
export type TMutationRegister<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  options?: RegisterOptions<FieldValues, Path<TFieldValues>>;
};
```

**API**:

- `name` — обязательное имя поля
- `options` — валидация Zod/React Hook Form
- `onChange` — возвращает значение напрямую (не event)

### Modal/Drawer/Popover DF

**Compound components**:

```tsx
<ModalDF>
  <ModalDF.Left>
    <ModalDF.Header title="Заголовок 1" subTitle="Подзаголовок 1" />
    <ModalDF.Content>{shortLorem}</ModalDF.Content>
  </ModalDF.Left>

  <ModalDF.Main>
    <ModalDF.Header
      title="Заголовок 2"
      badge={{ text: 'Бейдж 2' }}
      subTitle="Подзаголовок 2"
      rightBlock={
        <>
          <Flow mainAxisGap={s.x4} style={{ flexWrap: 'nowrap' }}>
            <TextS>
              <Link href={window.location.href} view="accent">
                ссылка
              </Link>
            </TextS>
            <TextS>
              <Link href={window.location.href} view="accent">
                ссылка
              </Link>
            </TextS>
          </Flow>
          <ModalDF.Divider />
          <Flow mainAxisGap={s.x1} style={{ flexWrap: 'nowrap' }}>
            <ModalDF.DotsIconButton />
            <Button text="Кнопка 1" size="xs" view="secondary" />
            <Button text="Кнопка 2" size="xs" view="secondary" />
          </Flow>
        </>
      }
    />

    <ModalDF.Content>{shortLorem}</ModalDF.Content>

    <ModalDF.Footer
      leftBlock={
        <Flow mainAxisGap={s.x4}>
          <Button text="Кнопка 1" size="s" view="secondary" />
          <Button text="Кнопка 2" size="s" view="secondary" />
          <ModalDF.DotsIconButton size="s" />
        </Flow>
      }
      rightBlock={
        <Flow mainAxisGap={s.x4}>
          <Button text="Кнопка" size="s" view="secondary" />
          <Button text="Главная кнопка" size="s" view="accent" />
        </Flow>
      }
    />
  </ModalDF.Main>
</ModalDF>
```

---

## 🧩 Зависимости

### Dependencies

| Пакет                        | Версия        | Назначение                   |
| ---------------------------- | ------------- | ---------------------------- |
| `@salutejs/sdds-finai`       | 0.369.0       | Базовые атомарные компоненты |
| `@salutejs/plasma-icons`     | ^1.258.0      | Иконки                       |
| `@salutejs/plasma-typo`      | ^0.60.0       | Typo tokens                  |
| `@sddsjs/sdds_finai`         | 0.2.3         | Темы и дизайн-токены FinAI   |
| `react`                      | 18.3.1        | Core                         |
| `react-dom`                  | 18.3.1        | Core                         |
| `styled-components`          | 5.3.11        | CSS-in-JS                    |
| `react-hook-form`            | ^7.54.2       | Формы                        |
| `swr`                        | ^2.3.3        | Data fetching                |
| `zod`                        | ^3.24.2       | Валидация                    |
| `@daisforge/glide-data-grid` | 6.14.0        | TableCanvas                  |
| `react-data-grid`            | 7.0.0-beta.43 | Table (альтернатива)         |

### Peer Dependencies

Те же, что и dependencies (кроме react/react-dom), плюс:

- `react-grid-layout`

---

Подключение тем и глобальных стилей описано в [README ui-kit](packages/ui-kit/README.md#темы).

## 🛠️ Скрипты и утилиты

### Базовые

```bash
npm run build          # Сборка ui-kit
npm run typecheck      # Проверка типов
npm run lint / fix:lint # ESLint
npm run storybook      # Dev mode
npm run screenshot:test # Тесты
```

### Экспорт документации

#### Получить документацию выпущенной версии

Документация входит в пакет Storybook той же версии, что и библиотека.
В пустом каталоге замените `<версия>` на номер выпуска и выполните

```bash
npm pack @daisforge/ui-storybook@<версия>
tar -xzf *.tgz
```

Возьмите папку `package/docs-export/` целиком. Внутри шесть файлов JSON и
манифест. В примерах используется `@daisforge/ui`. Запускать Storybook не нужно.

Для зеркала возьмите `dist/docs-export/` после обычного запуска
`white-label-prepare`. Он проверяет версию и суммы исходных файлов, переименовывает
пакеты, удаляет `commit` из манифеста и обновляет SHA-256. При использовании
`--out` папка появится в указанном каталоге рядом с `storybook/`.

При выпуске Storybook CI обновляет снимок Plasma и индекс MCP по тегу релиза.
Если экспорт завершился с ошибкой, CI покажет предупреждение и опубликует пакет
без документации. В этом случае `white-label-prepare` удалит прежний
`dist/docs-export/`. Сохраните у потребителя последний проверенный комплект
до получения новой полной выгрузки.

#### Собрать из локальной ветки

1. Установите зависимости в корне проекта командами `npm ci --ignore-scripts`
   и `npm run mcp:ci`.
2. Если обновилась Plasma, выполните `npm run mcp:vendor-refresh`. После
   изменения API или версии библиотеки выполните `npm run mcp:build-index`.
3. Выполните `npm run docs:export`. Результат с публичными импортами появится
   в `artifacts/docs-export/`. Команда ничего не публикует.
4. Для проверки переименования на копии выполните
   `npm run white-label:check -- artifacts/docs-export`.

#### Что входит в выгрузку

В формате 2 поле `uiPackage` в `manifest.json` задаёт пакет для примеров.
В `atoms.json` поле `metadata.ui` содержит публичное имя, имена для импорта
и тип свойств beta-компонента. Экспорт сверяет импорты с точками входа
библиотеки, разделяет смешанные импорты и сохраняет внешние зависимости,
которых в библиотеке нет. Все подстановки выполняются до расчёта SHA-256.
Потребителю формата 1 потребуется обновить чтение манифеста и убрать повторную
замену импортов.

Данные для примеров с `./tableData` находятся в `packages/storybook/src/data/tableData.ts`.
В выгрузку входят тексты документации без вспомогательных файлов приложения.

- `atoms.json` содержит страницы Plasma из сохранённого снимка
  (`mcp:export-docs`). Обновление снимка описано в
  [документации MCP](packages/mcp-server/README.md).
- `components.json` содержит компоненты, функции и страницы из свежего
  `npm run meta`. Адреса Storybook передаются относительно базового URL.
  Экспорт сверяет ссылки с локальным индексом Storybook без запуска сервера.
  Поле `storybookRoutes` перечисляет доступные страницы и примеры.
  У карточек без собственной страницы значение `storybookUrl` равно `null`.
- `api.json` содержит имена, точки импорта и свойства из сохранённого индекса
  MCP. После изменения API обновите индекс через `npm run mcp:build-index`.
- `design.json`, `editorial.json` и `glossary.json` содержат метаданные и
  полный Markdown из `packages/docs`. В дизайн входят только `*.design.mdx`.
  Шапки поддерживают строки, флаги, списки тегов и связанных документов.
  Версии и даты остаются строками. Ключи вида `{{...}}` раскрывает потребитель.
- `manifest.json` фиксирует версию формата, версии библиотек,
  количество записей и SHA-256 каждого файла. В списке `skippedStories` видны
  примеры без кода и пропуски при сравнении с индексом Storybook. Проверяются
  файлы выбранных разделов, кроме заменённых авторскими примерами.
  Интерактивные проверки группировки на базе `SimpleTable` не дублируются.
  Исходный манифест содержит текущий коммит. Экспорт читает рабочее дерево,
  поэтому перед передачей проверьте `git status`. Копируйте файлы без
  преобразования переводов строк.

Проверка парсера и состава экспортируемых полей — `npm run docs:export:test`.

### Update скрипты

```bash
npm run updateX        # Обновление всех зависимостей
npm run ui-kit:updateX
```

Для `@sddsjs/sdds_finai` укажите точную версию из зависимостей выбранного
`@salutejs/sdds-finai`. Её можно узнать командой
`npm view @salutejs/sdds-finai@<версия> dependencies --json`.

### Stories sdds-finai

Раздел `Atoms` в Storybook — дерево Storybook sdds-finai той версии пакета, что
установлена у нас. Stories лежат в `packages/storybook/sdds-finai`: их переносит
из репозитория Plasma скрипт `scripts/sdds-stories/sync.mjs` и переписывает
импорты исходников на npm-пакет. Руками папку не правят — всё, чего нет в
Plasma, скрипт из неё удаляет.

```bash
npm run sdds-stories:sync   # перенести stories установленной версии
npm run sdds-stories:check  # stories в git совпадают с перенесёнными заново (CI)
npm run sdds-stories:sync -- --dry-run --version 0.375.0  # проба на другой версии
```

Чем stories у нас отличаются от оригинала (темы из нашего переключателя,
параметры, декораторы), описано в
`packages/storybook/src/utils/sddsFinaiStories.ts` — скрипт подключает этот
модуль к каждой story.

Компоненты stories берут из `@daisforge/ui`, а не из sdds-finai: так раздел
показывает то, что получит потребитель, а код story — импорт, который он
напишет. Скрипт сверяет экспорты `packages/ui-kit/src/index.ts` с атомами
по TypeScript и переписывает импорт, если ui-kit отдаёт тот же атом
(`Button`, `PopoverBeta` вместо `Popover` из beta) или свою обёртку с именем
атома (TextField, Select, Notification и др.). Атомы, которых в ui-kit нет
(Editable, Group, H6), остаются из sdds-finai. Новый экспорт или обёртка в
ui-kit подхватываются при следующей синхронизации без правки скрипта.
Stories компонентов, которые библиотека заменяет своими с другим API (Table,
EmptyState), не переносятся — `EXCLUDED_STORIES`.

Наши stories и документация таких обёрток лежат в том же разделе `Atoms`
(`Atoms/Data Entry/TextField` и др.): в meta у них `title` раздела атома и
свой `id` (`atoms-textfield`), чтобы адреса не пересекались с stories атома. Наши
stories называются по тому, что показывают («Размеры», «Кнопка очистки и
замок»), и не повторяют имена stories атома (`Default` и др.).

`npm run update` и `npm run updateX` запускают синхронизацию сами. Скрипт
берёт исходники с GitHub по тегу `@salutejs/sdds-finai@<версия>`; без доступа
к GitHub укажите локальный клон Plasma: `PLASMA_DIR=<путь>`.

`sdds-stories:check` переносит stories заново во временную папку и сравнивает
с файлами в git. CI падает, если обновили пакет, поменяли правила в скрипте
или поправили сгенерированный файл без синхронизации. Исправление одно —
`npm run sdds-stories:sync` и коммит результата.

Если синхронизация упала, файлы не меняются, а скрипт называет причину:

- **нужна другая версия `@salutejs/plasma-sb-utils`** — stories пишутся под
  версию из того же коммита Plasma; выполните команду из сообщения и повторите;
- **неизвестный относительный импорт** — в новой версии stories подключают
  файл нового вида; добавьте правило или шаблон в `SUPPORT_FILES` в скрипте и
  тест к нему;
- **нет экспорта в установленных пакетах** — версии `@salutejs/sdds-finai`,
  `@salutejs/plasma-sb-utils` и `@salutejs/plasma-icons` не соответствуют друг
  другу.

### Test projects

```bash
npm run vite-project:build # Сборка тестового Vite-приложения
```

### Generates

```bash
npm run generate-storybook-docs-utils  # Генерация мета-данных
npm run ui-kit:generate-tokens         # Генерация токенов
```

---

## 📂 Структура utils (подробнее)

| Файл/папка                      | Описание                     |
| ------------------------------- | ---------------------------- |
| `breakpoint/`                   | Media query хелперы          |
| `debounce.ts`                   | Debounce функция             |
| `throttle.ts`                   | Throttle функция             |
| `mergeRefs.ts`                  | Слияние refs                 |
| `bubble.ts`                     | Custom events                |
| `eventBus/`                     | Pub/Sub система              |
| `clickStream/`                  | Analytics events             |
| `contextStoreWithSelectors.tsx` | Store с селекторами          |
| `generateTraceId.ts`            | B3 headers (Zipkin)          |
| `getTextWidth.ts`               | Расчёт ширины текста         |
| `getValue.ts`                   | Safe get value               |
| `getTokenValue.ts`              | CSS token value              |
| `getViewColor.ts`               | Преобразование цветов        |
| `numberUtils.ts`                | `clamp` и утилиты            |
| `hooks/`                        | React hooks (useDebounced\*) |
| `styles/`                       | Helper styles                |
| `dropdownUtils.ts`              | Dropdown logic               |
| `mergeClasses.ts`               | CSS class merging            |

---

## 📊 Покрытие кода

### Тесты

**Юнит-тесты**: 5 файлов (на момент анализа)

- `formatCellValue.test.ts`
- `validateRangeDate.test.ts`
- `validateRequiredHoс.test.ts`
- `convertToISO.test.ts`
- `validateDate.test.ts`

**Скриншотные**: фактическое число проверенных сценариев и PNG-пропусков указано
в отчёте каждого запуска. [Описание покрытия и правил пропуска](packages/storybook/test/screenshot-tests.md).

---

## 🚀 Практики и рекомендации

### Что использовать

✅ **Для новых компонентов**:

- TableCanvas (не Table)
- Form\* компоненты для форм
- ModalDF/DrawerDF/PopoverDF вместо базовых
- Токены из `@ui-kit/tokens` в styled-components
- `mergeRefs` для ref-ов
- `bubble()` для событий

✅ **Для стилизации**:

- CSS-токены: `getTokenValue('--color-primary')`
- Спреды: `{ ...props }` разрешены
- Styled-components с `&` селекторами

❌ **Что не использовать**:

- `console.log` (ошибка линтера)
- `any` типы (предупреждение)
- Базовые Modal/Drawer (использовать DF-версии)
- `var`/`let` вместо `const`

---

## 📦 Publishing

### Публикация

1. Lerna version (conventional commits)
2. Пакет: `@daisforge/ui`
3. Registry: `https://registry.npmjs.org/` (Trusted Publishing из GitHub Actions)
4. Access: `public`
