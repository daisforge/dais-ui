# MCP для графиков: один инструмент `get_chart_guide`

## Статус на 2026-12-04 и следующие шаги

Этот раздел — рабочий план. Разделы ниже описывают исходные решения; где они
расходятся с этим разделом, верен этот раздел. Раздел «Исполнение» устарел:
работу продолжает автор PR 229.

### Что уже сделано

- Этап 1: задачи `chart-*`, фикстуры и метрики графиков в `ab/`. Базовый
  замер, по 15 прогонов на вариант:

  | Вариант         | Карточка | Режим | Слот в сетке |
  | --------------- | -------: | ----: | -----------: |
  | Без MCP (`pkg`) |      93% |   67% |          87% |
  | MCP из PR 229   |      53% |    0% |          47% |

- Этап 2, п. 1–7: базовые графики убраны из корня ui-kit (в `v1.30.1` их
  нет, поэтому `@deprecated` не нужен), тексты `selection.md` и `grid.md`,
  примеры `.tsx`, фичи `AreaPlanCard.pace` и `.gap`, раздел `charts` в
  метаконфиге, режимы в индексаторе, `get_chart_guide`, ссылки `chartGuide`
  в общих инструментах, тесты, документация.
- Этап 3: у KpiCard `action`; `ChartCardAction` и `ChartPeriodSelectProps`
  экспортированы.
- Этап 4: меню «Графики/…», страницы гайдов читают те же `selection.md` и
  `grid.md`, что и MCP; страницы базовых графиков удалены.
- Проблемы PR 229 из раздела «Для новой сессии» исправлены: `parseMdx`
  больше не режет код, в индексе нет путей Windows.

Проверено 2026-12-04 на коммите `12ab081ed4`: CI `mcp` (ubuntu, windows);
локально `npm test` в mcp-server, `ui-kit:typecheck`, `storybook:typecheck`,
`nx build ui-kit`, `node scripts/api-report.mjs` — прошли.
`ui-kit:circular-check` — 25 циклов, ни одного в `Charts`.

**Важно:** PR 231 направлен в ветку PR 229, а не в `develop`, поэтому
`ci-build-check` (lint, typecheck, сборка, отчёт API) в нём не запускается —
только `mcp`. После каждого шага запускай проверки шага локально.

### Следующие шаги

Каждый шаг — отдельный коммит. Делай шаги по порядку: шаг 5 добавляет текст
и упадёт без запаса из шага 1. Если проверка шага падает, не переходи к
следующему, а исправляй причину.

#### Шаг 1. Освободить место в ответе `get_chart_guide()`

Ответ без аргументов — 21 858 символов. Тест `руководства описывают только
доступные карточки и режимы и помещаются в бюджет` в
`scripts/index-integrity.test.mjs` допускает 22 500 (90% от
`RESPONSE_BUDGET_CHARS` = 25 000). Любой новый абзац в гайдах его уронит.

1. `packages/mcp-server/src/tools/getChartGuide.ts`, функция
   `guideOverview`: убрать поле `chooseWhen` из элементов `cards`. Оставить
   `name`, `modes`, `sizes`. Тот же текст есть в разделе карточки в
   `selection.md`.
2. `scripts/server.test.mjs`, строка с
   `cards.every(({ chooseWhen, sizes }) => …)`: проверять только
   `sizes.length`.
3. `scripts/index-integrity.test.mjs`, цикл
   `for (const { name, sizes, chooseWhen } of overview.cards)`: убрать
   `chooseWhen` и `assert.ok(chooseWhen?.trim(), name)`.
4. Не трогать `chooseWhen` в ответе `get_component` (проверка
   `assert.ok(chart.chooseWhen)` в `server.test.mjs` остаётся).

Проверка: `npm test --prefix packages/mcp-server` — 0 fail. Размер:

```sh
node --input-type=module -e "import fs from 'node:fs'; import { getChartGuide } from './packages/mcp-server/dist/tools/getChartGuide.js'; const i = JSON.parse(fs.readFileSync('packages/mcp-server/data/component-index.json', 'utf8')); console.log(JSON.stringify(getChartGuide(i), null, 2).length)"
```

Готово, если размер не больше 21 000. Лимит в тесте не повышать.

#### Шаг 2. Описания инструментов — вариант 2 из замера на Terra

На Terra с текущими описаниями агент взял KpiCard в 0 из 3 запусков, с
вариантом 2 — в 3 из 3. Файл `packages/mcp-server/src/server.ts`.

1. `search_components`: подсказку `chartHint` перенести из конца описания в
   начало и заменить текстом: «Для экрана с показателями, выполнением цели,
   сравнением с базой или долями сначала откройте get_chart_guide({}).
   Формулируйте запрос как бизнес-задачу: что пользователь должен увидеть
   или сделать.» Если в экспериментальной копии Павла текст другой — взять
   его. Подсказка остаётся условной: только когда есть `firstChartCard`.
2. `list_components`: не менять.
3. `get_chart_guide`: описание «Карточки графиков и показателей для экранов
   с данными: динамика, сравнение с планом или базой, доли и одно число
   (KPI, в том числе две KPI в одном слоте). Без аргументов — как выбрать
   карточку и разместить её в сетке GridDND; с card и mode — пропсы, типы
   данных и пример выбранной карточки.»
4. Не добавлять в описания ссылку на
   `get_component_examples({ name: "GridDND" })`: на Terra она снизила выбор
   KpiCard до 1 из 3.

Проверка: `npm test --prefix packages/mcp-server`; `npm run mcp:inspect` —
в списке инструментов новые описания.

#### Шаг 3. Поиск: совпадение с началом слова вместо подстроки

`"ввести серийный номер и отправить форму"` выдаёт первым
`AreaPlanCard/pace`: `summary.includes("номер")` срабатывает внутри слова
«равномерным». Так же устроен поиск в `develop`, поэтому правка меняет
выдачу для всех компонентов — упомянуть в описании PR.

Файл `packages/mcp-server/src/tools/searchComponents.ts`.

1. Добавить функцию `hasWordStart(text: string, word: string): boolean`:
   `true`, если `word` стоит в начале слова в `text`. Регулярное выражение
   `(?:^|[^\p{L}\p{N}])` + экранированное слово, флаг `u`. Экранирование:
   `word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')`. Создавать выражение один
   раз на слово запроса, а не в цикле по компонентам.
2. Заменить `.includes(w)` на `hasWordStart(…, w)` для текстов `docs`,
   `category`, `summary`, `apiDocs`, `definition`.
3. В именах (`name`, `featureName`, `componentName`) оставить `includes`:
   имена слитные, `tablecanvas` должен находиться по `canvas`.

Проверка:

1. До правки: `npm run mcp:search-eval > /tmp/se-before.txt`.
2. После правки: `npm run mcp:search-eval > /tmp/se-after.txt`, затем
   `diff /tmp/se-before.txt /tmp/se-after.txt`. Ни один кейс, прошедший до
   правки, не должен упасть.
3. `npm test --prefix packages/mcp-server` — 0 fail.

#### Шаг 4. Когда поиск отдаёт `chartGuide`, и негативные кейсы

Сейчас ссылка `chartGuide` в ответе поиска есть, только если в запросе слово
из `charts.searchTerms` или в выдаче не меньше двух карточек. Запрос `KPI`
выдаёт первым KpiCard, но без ссылки.

1. `searchComponents.ts`, блок с `hasSeveralChartCards`: ссылка нужна, если
   в запросе слово из `searchTerms` **или** среди первых трёх результатов
   есть карточка графика (`kind: "component"`) или фича карточки.
2. `ab/search-eval.mjs`: добавить группу `NEGATIVE_CASES` по образцу
   `TOP_HIT_CASES` — в первых трёх результатах нет карточек графиков и в
   ответе нет `chartGuide`. Запросы: «процент загрузки файла», «ввести
   серийный номер и отправить форму», «прогресс загрузки», «форма заявки».
   Нарушение — ошибка, как в остальных группах.
3. Там же группа `CHART_GUIDE_CASES` — в ответе есть `chartGuide`:
   «процент выполнения плана», «выполнение плана», «KPI», «доля категорий».
4. Набор Павла из 27 запросов разделить пополам. Первую половину добавить в
   `CASES`. Вторую не добавлять в тесты и не смотреть при настройке: на ней
   проверить итог в конце шага. Набор взять у Павла.

Проверка: `npm run mcp:search-eval`, `npm test --prefix packages/mcp-server`.
В отчёте — попадание в первые три на отложенной половине до и после шагов
3–4.

#### Шаг 5. GridDND — способ компоновки по умолчанию

На Terra при свободной раскладке агент не взял GridDND ни разу из 9, даже
открыв руководство. Когда слоты заданы словами — сетку взял в 5 из 5, но
точные размеры слотов получил в 3 из 5.

1. `packages/storybook/src/stories/ChartCards/grid.md`, первый абзац:
   вместо «рекомендуем `GridDND`» — «Экран из нескольких карточек собирайте
   в `GridDND` из `@daisforge/ui`, а не в CSS grid или flex: сетка задаёт
   размеры слотов, число колонок по ширине экрана и порядок карточек.»
2. Там же, в конце — раздел «Как проверить раскладку», 3–4 строки: при
   ширине области от 1030 px — четыре колонки, слот S — 250 × 250 px,
   L — 510 × 510 px; при 800 px — три колонки и те же размеры. Размеры
   смотреть у элементов с классом `GridDNDClassNames.gridItem`.
3. `getChartGuide.ts`, `guideOverview`, поле `nextSteps`: добавить
   «Несколько карточек на экране — в GridDND:
   get_component_examples({ name: "GridDND", title: "Дашборд карточек
   графиков в сетке" }).»

Проверка: `npm run mcp:build-index`, `npm test --prefix packages/mcp-server`
(тест бюджета из шага 1 и тест имён карточек в гайдах),
`npx nx run storybook:typecheck`, `npm run format:md`.

#### Шаг 6. Индекс и полная проверка MCP

`npm run mcp:check`. Индекс коммитить только сгенерированный, руками не
править. Если `committed-index.test.mjs` падает — пересобрать индекс
`npm run mcp:build-index` и закоммитить.

#### Шаг 7. Повторный A/B-замер

Нужен Claude Code CLI. Бюджет — до $0.5 на прогон (флаг `--budget`), 21
прогон — до $10.

```sh
cd packages/mcp-server
node ab/prepare-consumer.mjs --ui-source local --mcp-source local --path ~/.claude-ab-charts-guide-common
node ab/run.mjs --sandbox ~/.claude-ab-charts-guide-common --arms pkg-both --tag guide-common --repeat 3 \
  --tasks chart-two-series,chart-shares,chart-plan,chart-kpi-data,chart-kpi-search,form-profile,attach-upload
node ab/score.mjs --sandbox ~/.claude-ab-charts-guide-common --arms pkg-both.guide-common \
  --common-arms pkg-both.guide-common --out guide-common
```

Отчёт — `packages/mcp-server/.probe/ab/report.guide-common.md`. Перед подсчётом
проверь, что у каждого транскрипта в
`packages/mcp-server/.probe/ab/runs/pkg-both.guide-common/` есть строка `result`.

Готово, если в задачах `chart-*` (15 прогонов):

- карточка ≥ 90%, режим ≥ 67%, слот ≥ 87% — не хуже варианта без MCP;
- `get_chart_guide` вызван хотя бы в 13 из 15 прогонов.

В `form-profile` и `attach-upload` (6 прогонов) агент не вызывает
`get_chart_guide` и не берёт карточки графиков: так проверяем, что подсказка
не мешает обычным задачам.

Если цели не достигнуты — записать в отчёт, на каком шаге агент ошибся
(выбор, режим, данные, сетка), и не подгонять описания под эти 5 задач.

Задачу Павла «экран руководителя смены» добавить в `ab/tasks.json` по
образцу `chart-kpi-data`, когда он пришлёт текст задания и ожидаемые
карточки.

#### Шаг 8. Описание PR

- Публичное API ui-kit: из корня убраны базовые графики (не опубликованы,
  в `v1.30.1` их нет); `BarChartTooltipOptions` экспортируется через
  PeriodPlanCard.
- MCP: новый `get_chart_guide`; удалены `get_documentation` и
  `propVariants` из PR 229; поиск ищет совпадение с началом слова (шаг 3).
- Результаты замера из шага 7 и список проверок с результатами.

### Не делать

- Не менять API карточек: правки — через автора PR 229.
- Не повышать лимит бюджета и не ослаблять проверки в тестах.
- Не править `component-index.json` и `_docs/meta` руками.
- Не коммитить `.probe/`.

### Открытые вопросы

- Deep-пути `@daisforge/ui/components/Charts/BaseCharts/*` остаются: vite
  собирает каждый `src/**/index.ts`. Закрыть их или оставить — решает
  команда.
- На Terra 3 из 20 экранов не прошли strict TypeScript из-за одной ошибки
  в обработчике файла у `Attach`. Нужен код из отчёта Павла; это отдельная
  задача, не для этого PR.
- Отложенный набор формулировок продуктовых команд для проверки поиска —
  кто собирает.

## Контекст

Цель: внешний агент получает опубликованный `@daisforge/ui` и MCP, без доступа
к репозиторию, и задачу: «вот данные в Excel — выбери подходящий график,
сверстай его с этими данными и встрой в подходящее место сетки дашборда».

PR 229 (`codex/charts-period-plan`, автор PavelPotapov) добавляет 7 карточек
графиков и меняет MCP. Его `get_documentation` отдаёт любую страницу по пути в
Storybook, а `propVariants` строится для любого объединения (52 компонента,
ещё 17 с `propVariantsOmitted`). Под цель это не работает: выбор, режим, тип
данных и сетка разнесены по разным вызовам и страницам. Вдобавок
`get_component("TrendCard")` не показывает `variant` и `data`: в плоском
объединении они необязательны и не попадают в 10 показанных пропсов.

Решение: один инструмент для графиков отвечает на всю связку «выбор → режим →
данные → сетка». Карточки остаются обычными компонентами, общие инструменты
отдают о них то же самое по частям и ссылаются на инструмент графиков.

## Для новой сессии: исходные данные

- **Репозиторий**: `/Users/ramil_hk/Desktop/ram/dais/ui-v2-parallel`, основная
  ветка там — `bugfix/meta-info-trailing-comma` (её не трогаем).
- **PR 229**: https://github.com/daisforge/dais-ui/pull/229, ветка
  `codex/charts-period-plan` → `develop`, автор PavelPotapov. Ревью MCP-части
  — комментарий
  https://github.com/daisforge/dais-ui/pull/229#issuecomment-7404720508
  (прочитать через `gh` перед этапом 2).
- **Старый worktree** `/private/tmp/claude-501/s/143469916226/scratchpad/pr229`
  (ветка `pr-229`) — только для чтения и как источник MCP «из PR 229» для
  замера. Новую работу в нём не ведём.
- **Первый шаг**: `git fetch origin`, worktree
  `feature/mcp-chart-guide` от `origin/codex/charts-period-plan`, затем
  `npm ci` и `npm run mcp:ci` в нём.
- **Известные проблемы PR 229**, которые затрагивает план:
  - `parseMdx` теряет строки кода в пяти MDX (регрессия);
  - `component-index.json` собран на Windows — пересобрать индекс
    (`npm run mcp:build-index`) на macOS;
  - примеры `*.tsx.txt` не проверяются компилятором;
  - `ChartCardAction` и `ChartPeriodSelectProps` не экспортированы;
  - у KpiCard `onOpen` вместо `action`;
  - `getFuncAsString` с запятой в конце уже исправлен в develop (#218) —
    после пересборки индекса проверить, что нерезолвленных вызовов нет:
    `grep -o '\${get\(Func\|Type\)AsString(' packages/mcp-server/data/component-index.json | wc -l`.
- **Цифры текущего индекса PR 229** (для сравнения после правок):
  `propVariants` у 52 компонентов и 8 compound-частей, `propVariantsOmitted` у
  17; признак-переключатель есть только у TrendCard (`variant`, 4 типа данных
  на 5 режимов) и AreaPlanCard (`gap`, `pace`). Общие пропсы всех 7 карточек:
  `size`, `accent`, `cardGlow`, `cardRadius`, `headerSelect`, `loadState`,
  `onRetry`, `periodLabel`, `valueDigits`; `action` — у 6 из 7.
- **Замер**: харнесс `packages/mcp-server/ab/` (описание — `ab/README.md`,
  итоги прошлого замера — §9 `ARCHITECTURE.md`). Стенд —
  `ab/prepare-consumer.mjs --ui-source local --mcp-source local`. Прошлый
  прогон: 60 запусков ≈ $10; здесь 5 задач × 3 варианта × 3 повтора = 45.
- **Правила репозитория**: `AGENTS.md` (русский язык, публичное API,
  проверки), скиллы `component-change`, `write-tests`, `commit-message`,
  `code-review`. Коммиты — `<тип>(<контекст>): <описание>`, **без строки
  `Co-Authored-By`** (правило пользователя для этого репозитория). Не пушить
  без просьбы, PR — после разговора с автором PR 229.
- **Память**: в начале исполнения обновить
  `memory/mcp-charts-architecture.md` — записать принятые решения из раздела
  «Решения» и путь к этому плану.

## Решения

- Базовые графики (`AreaChart`, `BarChart`, `ComposedChart`, `LineChart`,
  `PieChart`, `ScatterChart`) наружу не отдаём.
- Новый инструмент `get_chart_guide({ card?, mode? })`. `get_documentation`,
  `get_category`, `get_component_docs` и `propVariants` не делаем.
- Карточки — обычные компоненты категории «Графики». Режимы карточек — фичи:
  у TrendCard уже есть, у AreaPlanCard добавляем `gap` и `pace`.
- Общий путь (`search_components`, `list_components`, `get_component*`)
  ссылается на `get_chart_guide`: фраза в описаниях инструментов и поле
  `chartGuide` в ответах по карточкам.
- Тексты двух дизайн-гайдов («как выбрать график и что настроить по смыслу»,
  «как расположить в сетке») лежат в md без блоков Storybook. Их читают и MCP,
  и страницы Storybook. MCP от структуры Storybook не зависит, поэтому
  перестройка Storybook — отдельный этап.
- Сетка — `GridDND`. `type` элемента и `size` карточки принимают одни и те
  же значения `'s' | 'm' | 'l'`. Изменённого `GridDND` с увеличенным числом
  строк пока нет: `grid.md`, пример дашборда и задачи замера делаем на
  текущем `GridDND` с настройками экрана «В фокусе» из PR 229 (колонки
  4 / 3 / 2 по ширине, ячейка 250 px, отступ 10 px). Когда изменённая версия
  появится, обновляем `grid.md` и пример, задачи замера остаются.
- Тексты гайдов пока пишем сами: черновики по шаблону, дизайн заменит позже.
- Работаем в своей ветке от PR 229. Правки API карточек, которые уже есть в
  ревью PR 229, сначала предлагаем автору.

## Путь агента

1. Видит в списке инструментов `get_chart_guide`: «как выбрать график под
   данные, что настроить и куда поставить в сетке».
2. Читает файл с данными своими средствами (в замере — текстовый CSV),
   определяет форму данных.
3. `get_chart_guide()` → выбирает карточку и режим, например TrendCard `pair`.
4. `get_chart_guide({ card: "TrendCard", mode: "pair" })` → пропсы режима,
   типы данных целиком, пример «строки таблицы → `data`», с каким `type`
   добавить в `GridDND`.
5. При необходимости — `get_component_props({ name: "GridDND" })` и
   `get_component_examples({ name: "GridDND" })`.
6. Пишет код, проверяет `tsc`.

Если агент начал с поиска («карточка KPI»), он находит KpiCard в
`search_components`, и `chartGuide` в ответе ведёт его в шаг 4.

## Инструмент `get_chart_guide`

Описание: «Графики для данных: как выбрать карточку под форму данных,
смысловые настройки и размещение в сетке дашборда. Без аргументов — выбор и
сетка, с `card` и `mode` — всё для вёрстки выбранной карточки». `card` —
enum из имён карточек (строится из индекса при старте), `mode` — строка.

Инструмент регистрируется, только если в индексе есть раздел `charts`. У
потребителя с версией `@daisforge/ui` без графиков его нет в списке, и агент
не получает инструмент, который ответит ошибкой.

### Без аргументов

```json
{
  "selection": "## Определите форму данных\n…\n## Таблица выбора\n| Данные | Вопрос | Карточка | Режим |\n…\n## Смысловые настройки\n…",
  "grid": "## Сетка\n…\n## Куда ставить карточку\n…",
  "cards": [
    {
      "name": "TrendCard",
      "chooseWhen": "…",
      "modes": ["change", "scale", "ends", "forecast", "pair"],
      "sizes": ["s", "m", "l"]
    },
    { "name": "KpiCard", "chooseWhen": "…", "sizes": ["…"] }
  ],
  "nextSteps": "get_chart_guide({ card, mode }) — пропсы, типы данных и пример выбранной карточки"
}
```

`selection` и `grid` — тексты гайдов. `cards` строится из индекса: компоненты
категории «Графики», `chooseWhen` из метаконфига, режимы из `modes`, размеры
из типа пропа `size`.

### С `card` и `mode`

```json
{
  "card": "TrendCard",
  "mode": "pair",
  "importStatement": "import { TrendCard } from '@daisforge/ui';",
  "props": [
    { "name": "variant", "type": "\"pair\"", "required": true },
    { "name": "data", "type": "TrendPairData", "required": true },
    {
      "name": "accent",
      "type": "ChartCardAccent",
      "required": false,
      "description": "…"
    }
  ],
  "types": { "TrendPairData": "type TrendPairData = { … }" },
  "example": {
    "title": "Сравнение двух рядов во времени",
    "code": "const rows = [ … ];\n…\n<TrendCard variant=\"pair\" data={data} />"
  },
  "notes": ["pair принимает ровно два ряда…", "…"],
  "grid": "Добавьте элемент в items GridDND с type, равным size карточки",
  "nextSteps": "get_type({ name }) — общие типы; get_component_examples({ name: \"GridDND\" }) — пример дашборда"
}
```

- `props` — основная ветвь объединения для выбранного режима, плоским списком:
  агенту не нужно связывать `variant` с типом `data`. Основная ветвь — та, где
  `loadState` не обязателен; правило про загрузку и ошибку описано в JSDoc
  `loadState`. У карточек без режимов (KpiCard, DonutCard и др.) — та же
  основная ветвь, поэтому `title` и `value` у KpiCard обязательны.
- `types` — тип данных режима и все типы, на которые он ссылается
  (транзитивно, до 3 уровней), кроме общих типов карточек (`ChartCardAccent`
  и т.п. — через `get_type`).
- `example` — пример режима или пример карточки, если режимов нет.
- `notes` — `gotchas` карточки из метаконфига (у TrendCard уже заполнены) и
  текст фичи режима. Разделы Docs карточки не разбираем: смысл данных живёт в
  JSDoc типов, которые приходят в `types`.
- Карточка с режимами без `mode` → список режимов с одной строкой описания и
  подсказкой выбрать режим. `mode` у карточки без режимов → ответ без режима и
  `warning`. Неизвестное имя → `ToolError` со списком карточек.

## Связь с общим путём

Карточки не убираем из общих инструментов и не подменяем их ответы:

- **Описания инструментов.** В `search_components` и `list_components` —
  фраза «Для визуализации данных начните с `get_chart_guide`». Описания
  приходят агенту до первого вызова, это основной канал.
- **Поле `chartGuide`** — одно на все ответы по карточкам:
  `{ "tool": "get_chart_guide", "arguments": { "card": "TrendCard" } }`. Его
  отдают `get_component`, `get_component_props`, `get_component_examples`,
  строка «Графики» в `list_categories`. Признак «это карточка графика» —
  категория «Графики» в метаконфиге, без списков в коде инструментов.
- **Мягкое перенаправление в `get_component_props`.** У карточек с режимами
  пропсы отдаются как обычно, плюс `modes: { prop: "variant", values: [...] }`
  и пояснение: «тип `data` зависит от `variant`, пропсы режима — через
  `chartGuide`».

Отклонено: убрать карточки из общего пути (пустой поиск уводит агента в
`node_modules`), жёсткое перенаправление без пропсов, параметр `mode` в
`get_component_props` вместо пакетного ответа (данные карточки снова дробятся
на 3–4 вызова).

### `search_components`

- Карточки — обычные результаты с `category: "Графики"` и `chooseWhen`.
- Результат-режим (фича `TrendCard` / `pair`) несёт `chartGuide` с `card` и
  `mode`.
- `chartGuide` без аргументов на верхнем уровне ответа — если в выдаче две и
  больше карточки графиков или запрос совпал со словарём графиков из
  метаконфига («график», «диаграмма», «визуализировать», «дашборд», «chart»).
  Пустая выдача по такому запросу — `notice` с `get_chart_guide`.
- У результатов-компонентов `chartGuide` не повторяется.

### `get_component`

- Карточка графика: `features` как сейчас, плюс `modes: { prop, values }`; в
  `ownProps` первыми — переключатель режима и пропсы, обязательные в основной
  ветви хотя бы одного режима (`variant`, `data`; у KpiCard — `title`,
  `value`); `chartGuide` и первый пункт `nextSteps` ведут в
  `get_chart_guide`.
- Остальные компоненты не меняются, кроме удаления `get_documentation` из
  `nextSteps`.
- Скрытый базовый график — промах с похожими именами и подсказкой про
  `get_chart_guide`.

### Индекс

- `category: "Графики"` вместо «Графики/Аналитические шаблоны».
- `modes` у карточки считается при сборке: проп-переключатель, значения и для
  каждого режима пропсы основной ветви, типы, пример, текст. У карточек без
  режимов — одна запись с основной ветвью. `get_component` берёт проп и
  значения, `get_chart_guide` — всё остальное.
- Ключевые пропсы карточки определяются по `modes`; плоский список в
  `get_component_props` не меняется.
- `index.charts`: тексты двух гайдов и словарь для поиска.
- Уходят `guides.pages`, `propVariants`, `propVariantsOmitted`, базовые
  графики.

## Где живёт каждое знание

| Знание                                | Источник                                     | Storybook                          | MCP                                 |
| ------------------------------------- | -------------------------------------------- | ---------------------------------- | ----------------------------------- |
| Как выбрать по форме данных и вопросу | `selection.md`                               | «Графики/Как выбрать график»       | `get_chart_guide().selection`       |
| Смысловые настройки для всех графиков | `selection.md`, раздел «Смысловые настройки» | та же страница                     | то же                               |
| Поведение общих пропсов               | JSDoc общего базового типа карточек          | таблица пропсов на странице выбора | `props[].description`               |
| Когда брать карточку, одной строкой   | `chooseWhen` в метаконфиге                   | первый абзац Docs карточки         | `cards[].chooseWhen`, поиск         |
| Режимы и их данные                    | тип пропсов, фичи `<Карточка>.<режим>`       | подстраницы карточки               | `modes`, `props`, `types`           |
| Смысл полей данных                    | JSDoc типов данных                           | API-страница карточки              | `types`                             |
| Подводные камни карточки              | `gotchas` в метаконфиге                      | раздел «Особенности» в Docs        | `notes`                             |
| Строки таблицы → `data`               | пример `.tsx` на каждый режим или карточку   | `<Source>` в Docs                  | `example`                           |
| Куда поставить в сетке                | `grid.md`                                    | «Графики/Сетка дашборда»           | `get_chart_guide().grid`            |
| Как встроить в `GridDND`              | пример дашборда для потребителя              | на странице сетки                  | `get_component_examples("GridDND")` |

Правило: адресов Storybook в ответах MCP нет. Файлы гайдов привязаны к
инструменту через метаконфиг, а не через заголовки стори.

### Шаблон текстов гайдов (для дизайна)

Гайды читает и человек, и агент. Агент видит только текст, поэтому выбор
описан через форму данных в таблице, а не через внешний вид графика.

`selection.md`:

1. Определите форму данных: есть ли столбец дат, сколько числовых рядов, есть
   ли план, категории с долями или одно значение.
2. Таблица выбора: форма данных → вопрос пользователя → карточка → режим.
3. Смысловые настройки для всех графиков: акцент, база сравнения, точность,
   единицы, подпись периода.
4. Как проверить выбор.

`grid.md`:

1. Сетка: колонки по ширине экрана, размер ячейки.
2. Размеры карточек в ячейках.
3. Куда ставить карточку по её роли: KPI, динамика, состав.
4. Как добавить карточку в существующую сетку, в том числе с сохранёнными
   позициями элементов.

В обоих — без `Meta`, `Canvas` и ссылок `?path=`; компоненты и режимы
называются по имени в обратных кавычках.

## Остальные изменения MCP

- Удалить `get_documentation`, `guides.pages`, `getGuidePages`, поле
  `documentation` в `get_component_props` и `get_type`; текст промаха в
  `get_type` — как в develop.
- Удалить `propVariants`, `propVariantsOmitted`, `describePropVariants` и
  предупреждение о них.
- `CHART_SOURCE_GROUPS` — только `ChartCards`.
- `get_installation_guide` не меняется.

## Этапы

Каждый пункт — отдельный коммит. После этапа 2 — повторный замер; этапы 3 и 4
не блокируют цель и не меняют поведение MCP.

### Этап 1. Замер базовой линии (до кода)

- Ветка `feature/mcp-chart-guide` от `origin/codex/charts-period-plan` в
  новом worktree. Куда открывать PR — решаем с автором PR 229.
- Задачи в `packages/mcp-server/ab/tasks.json` и фикстуры (см. «Проверка»).
- Прогон без MCP и с MCP из PR 229. Результат покажет, на каком шаге агент
  ошибается: выбор, режим, данные или сетка.

### Этап 2. Инструмент и данные для него

1. **ui-kit, минимум для цели** (`packages/ui-kit/src/`)
   - Убрать базовые графики из `index.ts`. `BarChartTooltipOptions` нужен
     пропу `tooltip` у PeriodPlanCard (`ChartCards/PeriodPlanCard/types.ts`):
     экспортировать через PeriodPlanCard или перенести в `Charts/model`.
   - Проверить чанки: `chartGroups` в `plugins/vite-df-ui-chunks.ts`.
2. **Тексты и примеры**
   - Пишем сами черновики `selection.md` (из `ChartCards/docs.mdx`) и
     `grid.md` (из экрана «В фокусе» на текущем `GridDND`) рядом с историями
     графиков; дизайн позже заменяет текст по шаблону.
   - Пример «строки → `data`» на каждый режим TrendCard и AreaPlanCard и на
     каждую карточку без режимов. Файлы `.tsx` вместо `.tsx.txt`, чтобы их
     проверял `storybook:typecheck`.
   - Фичи `AreaPlanCard.gap` и `AreaPlanCard.pace` по образцу TrendCard.
   - Пример дашборда на `GridDND` для потребителя, без служебного кода стори.
3. **Метаконфиг** (`generators/meta-info/config/`)
   - Раздел `charts: { selectionGuide, gridGuide, searchTerms }`; тип в
     `meta-config.types.ts`; `'Графики'` в `ComponentCategory`.
   - Карточкам `category: "Графики"` и `gotchas`; удалить записи базовых
     графиков и страницу графиков из `pages`; примеры GridDND в `examples`.
   - `generate-meta.js` читает тексты гайдов в meta JSON.
4. **Индексатор** (`packages/mcp-server/src/indexer/`)
   - `index.charts` и `modes` у карточек: сужение объединения по литералу
     (`parseComponent.ts`, механизм `extractPropsFromType` с `onUnion`),
     транзитивные типы данных.
   - Удаления из «Остальных изменений MCP».
   - Исправить регрессию `parseMdx` из ревью (теряются строки кода в пяти
     MDX): от неё зависят тексты фич режимов.
5. **Инструменты** (`packages/mcp-server/src/tools/`)
   - Новый `getChartGuide.ts`, условная регистрация в `server.ts`.
   - `chartGuide` и `modes`: `getComponent.ts`, `getComponentProps.ts`,
     `getComponentExamples.ts`, `searchComponents.ts`, `listCategories.ts`;
     фраза в описаниях `search_components` и `list_components`.
   - `getType.ts` — вернуть текст промаха; удалить `getDocumentation.ts`.
6. **Тесты** (`packages/mcp-server/scripts/`)
   - `server.test.mjs`: ответы `get_chart_guide` во всех ветках из описания
     инструмента, `chartGuide` в общих инструментах.
   - `index-integrity.test.mjs`: у каждого значения переключателя есть фича с
     примером, и наоборот; каждая карточка упомянута в `selection.md`, и
     каждое имя карточки и режима в гайдах существует; ответ
     `get_chart_guide()` укладывается в бюджет ответа с запасом (иначе
     `truncateForResponse` обрежет текст гайда).
7. **Документация**: `packages/mcp-server/README.md`, `ARCHITECTURE.md`,
   `generators/meta-info/GUIDE.md`; `npm run api:update`.
8. **Повторный замер** — тем же набором, третьим вариантом.

### Этап 3. API карточек (через автора PR 229)

Пункты из ревью PR 229, которые улучшают ответы инструмента, но не нужны для
его работы:

- Общий базовый тип пропсов карточек с JSDoc: период, действие, акцент,
  точность, `loadState` и правило про `data` при загрузке.
- У KpiCard `action` вместо `onOpen`.
- Экспорт `ChartCardAction`, `ChartPeriodSelectProps`.

### Этап 4. Storybook

- Меню: «Графики/Как выбрать график», «Графики/Сетка дашборда»,
  «Графики/<Карточка>» с режимами внутри. Страницы гайдов подключают md через
  `?raw` и блок `Markdown`.
- Общие разделы («Загрузка и ошибка», «Период и действие», «Цвет акцента»,
  «Точность значений») — только на странице выбора; на страницах карточек —
  отличия.
- Удалить страницы базовых графиков (`stories/AreaChart`, `BarChart`,
  `ComposedChart`, `LineChart`, `PieChart`, `ScatterChart`).
- Новые заголовки меняют id стори и имена PNG-эталонов графиков — сверить,
  что изменились только имена.

## Исполнение

Ведущий — основная сессия (Opus): создаёт ветку и worktree, раздаёт задачи
субагентам Sonnet, проверяет их дифф и ответы MCP.

| Кто    | Что                                                                                                                                                                                                |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opus   | этап 1 (задачи замера, CSV, страница дашборда, метрики); `modes` в индексаторе; `getChartGuide.ts`; тесты целостности; черновик `selection.md`; разбор замеров; ревью диффов Sonnet                |
| Sonnet | удаления (`get_documentation`, `propVariants`, `guides.pages`, базовые графики); `chartGuide` в общих инструментах; метаконфиг; примеры «строки → `data`»; фичи AreaPlanCard; документация; этап 4 |

Правила:

- Субагенты работают в том же worktree ветки `feature/mcp-chart-guide`, а
  не с `isolation: "worktree"`: изолированный worktree создаётся от HEAD
  основного репозитория (`bugfix/meta-info-trailing-comma`), а не от PR 229.
- Одновременно работают только субагенты с непересекающимися файлами.
  Метаконфиг и `component-index.json` меняет один исполнитель за раз; индекс
  пересобирает ведущий.
- Каждой задаче субагента — список файлов, образец для подражания, команды
  проверки из таблицы `AGENTS.md` и запрет коммитить. Коммит делает ведущий
  после ревью диффа.
- Начинать в новой сессии: решения записаны в этом файле, а длинная история
  обсуждения в новой сессии не нужна.

## Проверка

- **Приёмка по цели** (`packages/mcp-server/ab/`), 5 задач в `tasks.json`:

  - 4 задачи «от данных»: таблица в текстовом CSV (без Excel, чтобы не
    тратить токены на разбор файла) и страница дашборда на `GridDND`.
    Ожидаемые карточки: TrendCard
    `pair`, одна из DonutCard / ShareBarsCard / TreemapCard, PeriodPlanCard,
    KpiCard;
  - 1 задача «от компонента»: «добавь на дашборд карточку KPI с выручкой» —
    дойдёт ли агент от поиска до `get_chart_guide`.

  Варианты: без MCP, с MCP из PR 229, с `get_chart_guide`; стенд с
  `--ui-source local` (в npm графиков нет). По 3 прогона на задачу: один
  прогон даёт шум, это видно по прошлому замеру (§9.4 `ARCHITECTURE.md`).
  Метрики: `tsc`, выбрана ли ожидаемая карточка и режим, есть ли в `data`
  контрольные значения из таблицы, совпадает ли `type` в сетке с `size`
  карточки, число вызовов до кода, вызван ли `get_chart_guide`.

- `npm run mcp:check`: индекс, lint, тесты, `mcp:validate-index`,
  `mcp:search-eval`. В `ab/search-eval.mjs` — запросы «доли категорий», «одно
  число с мини-графиком», «факт и план по месяцам», «сравнить два ряда».
- Вручную через `npm run mcp:inspect`: `get_chart_guide()`,
  `get_chart_guide({ card: "TrendCard", mode: "pair" })`,
  `get_chart_guide({ card: "TrendCard" })` без режима,
  `get_component("TrendCard")` с `variant` и `data` в `ownProps`,
  `get_component_props("Button")` без `propVariants`, `get_documentation` в
  списке нет.
- ui-kit: `npx nx run ui-kit:typecheck`, `npx nx build ui-kit` (чанки),
  `npm run ui-kit:circular-check`, diff `packages/ui-kit/api`.
- Storybook: `npx nx run storybook:typecheck`.

## Открытые вопросы

- Функции-адаптеры «строки → `data`» в библиотеке — только если замер покажет
  ошибки преобразования: это новое публичное API.
