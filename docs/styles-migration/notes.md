# Перевод стилей на CSS Modules: заметки

Рабочие заметки к переводу ui-kit со styled-components на CSS Modules
([ADR-0001](../adr/0001-styles-engine-css-modules.md), правила — раздел
«Стили» в [AGENTS.md](../../AGENTS.md)). Здесь то, чего нет в правилах: на что
наткнулись по ходу, найденные и не исправленные баги, принятые решения и
открытые вопросы. Пополняется после каждой партии компонентов.

## Подводные камни

### Специфичность и порядок CSS

- Порядок CSS чанка и стилей styled-components не гарантирован (в Storybook CSS
  чанка подключается после sc). Спор за одно свойство решает только
  специфичность.
- `Box` применяет `$css` одним sc-классом без `&&`. В sc-версии правила
  `styled(Box)` его перекрывали; удвоенный класс `.x.x` в модуле
  воспроизводит это.
- `$css` и другой CSS из пропсов в тонкой sc-обёртке пишется в `&& { … }`,
  чтобы перекрывать стили модуля. У TourWidget для корня понадобилось `&&&`,
  чтобы порядок перекрытий частей совпал с sc-версией.
- Если атом отдаёт нужному элементу только `className` (form-атомы, Popover,
  Popup, Drawer, Radiobox, Modal), `data-*` уходят на другой элемент —
  варианты делаются классами-модификаторами под `:where()`.
- **`className` — не полная замена `$css`.** У частей поверх `Box` и атомов в
  модулях стоит удвоенный класс, поэтому один класс потребителя ему
  проигрывает. Надёжная замена — `style` или селектор сильнее (например,
  `.list-of-filters__chip.my-chip`). Это нужно писать в JSDoc и MDX у
  `@deprecated`-пропсов и в миграции к major.
- В sc v5 значения из `.attrs` перекрывали переданные пропсы (у бейджа Widget
  `view` всегда `default`). При переходе на атом без обёртки такой проп
  ставится после спреда.
- `styled()` отбрасывал `$`-пропсы и `as`/`forwardedAs`. Без обёртки они
  дойдут до атома и DOM — служебные пропсы вынимать деструктуризацией.

- **Общие части из другого чанка** (рамка карточки, заголовок, скелетоны
  Charts) — база одним классом, как в sc-версии. `тег:where(.x)` проигрывает
  глобальным `button {}`, `article {}`, `[type=button]` из Bootstrap или
  normalize — это регрессия для потребителя. Свойства базы карточка
  перекрывает `.x.x`, остальные — одиночным классом.
- **Растяжение карточки** — три класса (`.root.root.root:where([data-stretch])`),
  размеры карточки — не сильнее двух (`.card:where([data-slot='l'])`).

### CSS и сборка

- lightningcss сам добавляет `-webkit-mask*`, в том числе со значениями через
  `var()`, и переводит `mask-composite: exclude` в `xor`. Ручные `-webkit-`
  объявления дают дубли — их не пишем.
- Комментарий `/* allow-color: … */` действует до пустой строки или `}`. При
  удалении соседних деклараций легко удалить и его — `css-modules:check`
  упадёт.
- `breakP()` и `token()` внутри `@media` проверка понимает (исправлено в
  `scripts/css-modules/css-modules.mjs`).
- `media.*` → `breakP()`: `media.up(x)` = `(min-width: range[x].max + 1)`,
  `media.down(x)` = `(max-width: range[x].min - 1)`; например `down('l')` —
  960px, `down('xl')` — 1280px. Пишется как `calc(breakP(l) + 1px)`, сборка
  считает его в пиксели. После перевода сверять значения в собранном CSS
  (`dist/packages/ui-kit/assets/<Chunk>-*.css`).
- Относительный `url()` в CSS-модуле разрешается от CSS-чанка, а не от
  страницы. Адрес картинки из пропса — CSS-переменная с абсолютным адресом
  (так сделано в Stories).
- Имена grid-областей (`grid-template-areas`) Vite не переименовывает —
  можно оставлять публичные имена (`Widget__*`).
- `createGlobalStyle`, включаемый компонентом, заменяется атрибутом на
  `<html>`, пока компонент смонтирован, и правилами по этому атрибуту (View
  Transitions у Stories).
- Удаление внутренней папки с `index.ts` убирает точку входа сборки. Если она
  была в `packages/vite-project/browser-check.snapshot.json`, CI упадёт с
  «пропало» — строку из снимка удалить (если точка не достижима из
  `index.ts`).
- Vite помечает CSS-модули как модули без побочных эффектов и выбрасывает
  импорт, значения которого не используются, — вместе со стилями. Модулю
  только с `:global()`-классами нужна ссылка на объект модуля:
  `export const utilityClassNames: typeof cls = styles && cls`. После сборки
  проверять, что JS-чанк импортирует свой CSS.
- Строки для `createGlobalCss` браузер читает без stylis, поэтому они должны
  быть плоскими. Типографика plasma-typo — `:root` с вложенными `@media`
  (их поднимает `hoistNestedAtRules`); префиксы stylis (`-webkit-transition`,
  странный `@supports` с `-moz-scrollbar-width`) не нужны. Эталон старого
  вывода — `ServerStyleSheet` + `renderToString`.
- Глобальный скроллбар `GlobalStyle` — `*[class]::-webkit-scrollbar` и
  вставляется позже статического CSS. Класс утилиты для полосы прокрутки
  перебивает его только с `[class]`, как это делал миксин.

- `color-mix(in var(--x), …)` работает: var() подставляется до разбора
  значения. Так передаётся пространство свечения карточки без копий фона.
- `css-modules:check` считает литералом и относительный цвет
  `color(from token(...) …)` — нужен `allow-color` с причиной.
- Часть типографики (`textXS.lineHeight`) через `token()` не взять: в
  PeriodPlanCard записан литерал `1rem` с тестом по всем темам sdds-finai.
- Общий тест не может проверить размер карточки через `getComputedStyle`:
  `ChartCardState.test` и `ChartCardStretch.test` читают правила `.card` и
  `.card` с `data-slot` из CSS-модуля карточки.
- Компонент, который пересчитывает раскладку по смене `as`
  (`TypographyWithWordTooltip`), после замены styled-компонентов на один тег
  перестаёт пересчитывать при смене варианта — в KpiCard заголовок
  перемонтируется ключом по размеру.

### Проверки

- **Новые строки в сборке не должны содержать «dais».** CI (`white-label:check`)
  ищет бренд в `dist` и падает на любом служебном имени вроде
  `data-dais-ui-global`. Локально: `npm run build`, затем
  `npm run white-label:check -- dist/packages/ui-kit`.
- **Локальный `vite-project:browser-check` проверяет пакет, установленный в
  `packages/vite-project/node_modules`.** Без `npm run vite-project:install`
  перед ним проверяется старая сборка и пропавшие точки входа не видны.
- Отчёт API (`api:update`) после перевода может поменять только порядок полей
  в развёрнутых типах. Это не изменение API — сверять нормализацией и
  коммитить отдельно.
- `@deprecated` api-extractor показывает у экспортов и полей `interface`, но
  не у пропсов внутри `type X = { … }` — проверять по исходникам.
- `scrollbarStyles`, `fullScreenStyles` и другие хелперы с теми же именами
  есть и в TableCanvas, и в старой `Table/styles/styles.ts`. В
  `index.api.md` попадают имена из старой `Table`, а TableCanvas-версии —
  в `components-TableCanvas.api.md`; помечать `@deprecated` нужно обе.
- В vitest CSS-модули не применяются, а sc-стили в jsdom вставляются:
  `getComputedStyle` годится для проверки, что `$css` работает, но не для
  стилей модуля — для них проверяются классы и атрибуты. Совпадение CSS с
  TS-константами и миксинами проверяется чтением CSS-исходника через
  `readFileSync` (PageLayout, TourWidget, GridDND).
- Индексные свойства — `dataset['x']`, не `dataset.x` (TS4111).
- Первый импорт ленивого модуля с трансформацией может не уложиться в таймаут
  теста в полном прогоне — прогревать в `beforeAll` (тест вьюера Stories).

### Скриншоты

- Все stories по умолчанию с тегом `test` — снимаются все. Новая story без
  PNG валит CI: «Missing baseline … Use screenshot:update explicitly».
- Эталон снимается до перевода, на старом коде. Если код уже изменён — в
  отдельном worktree от `HEAD`: скопировать туда новые stories, выполнить
  `node scripts/screenshots/docker.js update '<regex путей>'`, перенести PNG.
- Существующие stories часто не показывают нужное состояние (у
  ModalDFConfirmation все три рендерили закрытое окно, у GridDND нет
  перетаскивания). Перед переводом — проверить, что эталоны видят компонент,
  и добавить `*.visual.stories.tsx` с сеткой состояний на одном снимке.
- Перетаскивание в `play`: между `mouseDown` и каждым `mouseMove` ждать кадр
  (`requestAnimationFrame`) — иначе react-grid-layout получает `onDrag` до
  `onDragStart`. Состояние сохраняет `screenshot.keepState`.
- Хуки в `render` story: именованная функция с заглавной буквы
  (`render: function TextInputsRender() { … }`) — иначе
  `react-hooks/rules-of-hooks`.
- Docker забирает контекст сборки в начале (`load build context`), `dist`
  исключён — после этого рабочую копию можно менять.
- Полный прогон (705 stories) параллельно со сборкой, browser-check и
  `mcp:check` даёт таймауты «Screenshot did not stabilize» на тяжёлых
  stories (графики, TableCanvas). Это не отличие в пикселях: такие файлы
  перезапускать отдельно, без фоновой нагрузки.
- Story с `play`, которая работает на dev-сервере, может не работать в
  статической сборке в Docker. Проверка без эталона — `screenshot:test` на
  новом коде: если падает только «Missing baseline», `play` прошёл.
- Редактор ячейки Glide не открывается двумя синтетическими кликами подряд:
  второй клик опережает обновление выделения. Надёжно — фокус в таблицу,
  одиночный клик по ячейке и `Enter` (`TableCanvas.editing.visual.stories`).
- Перед снимками проверить, что Docker Desktop запущен (`open -a Docker`):
  иначе `docker.js` падает с ошибкой подключения к сокету.
- Если в прогоне `update` упала хотя бы одна story, раннер не пишет ни
  одного эталона. Рабочие stories снимать отдельным прогоном, упавшую — после
  исправления.
- PNG с кириллицей в имени копировать через
  `git ls-files -o -z … | xargs -0 -I{} cp {} …`: `git status --porcelain`
  экранирует байты, и раскодированное имя не совпадает с файлом.
- `screenshot:update` по файлу stories переписывает все его эталоны, в том
  числе прошедшие сравнение. Прошедшие возвращать `git checkout`, чтобы в
  diff остались только намеренные.
- Отказ от `forwards` и постоянного `will-change` (раздел «Анимации»
  AGENTS.md) меняет сглаживание и субпиксельное положение текста: элемент
  больше не остаётся в композитном слое. Такие эталоны (TableCanvas:
  emptystate/errorstate, оверлеи загрузки) обновлены намеренно — отличия
  только в тексте, без сдвига вёрстки.
- Адаптивный блок управления TableCanvas собирает два и больше элемента
  `leftSideInner` в меню «Действия» при любой ширине — в `play` не искать их
  по подписи.

- Story выше окна раннера (1440×900) с наведением или фокусом не
  стабилизируется: перед снимком страница прокручивается, курсор остаётся на
  месте. Интерактивные случаи — в отдельной story, которая помещается в окно.
- Два Docker-прогона одновременно (worktree и рабочая копия) и полный прогон
  дают «did not stabilize» у карточек графиков (AreaPlanCard, DonutCard) —
  перезапуск файла отдельно проходит.
- Перевод Charts изменил сглаживание краёв круглых кнопок в одной полосе
  страницы (16 и 76 пикселей, `charts-sharebarscard-визуальные-тесты--states`
  и `charts-карточки-визуальные-тесты--overlays`) при одинаковом CSS кнопок —
  вероятно, другая разбивка на композитные слои. Эталоны обновлены.
- Раннер держит одну страницу на весь прогон, и сглаживание краёв круглых
  кнопок зависит от stories, снятых до текущей: AreaPlanCard States отдельно
  совпадал с эталоном, а после других stories расходился на 22 пикселя.
  Помогает `freshPage: true` у такой story. Галереи с несколькими графиками
  Recharts снимаются с `reducedMotion: true` — иначе захват упирается в
  бюджет или не стабилизируется; итоговый кадр тот же, эталоны не меняются.
- Многослойную работу (общий слой и карточки поверх него) делить на этапы:
  сначала общий слой с временными sc-обёртками и контрактом для карточек,
  затем карточки параллельно, затем удаление обёрток.

### Параллельная работа агентов

- `npm run css-modules:types` переписывает все `.d.css.ts` — у соседей тоже.
- Prettier — только по явным путям файлов. `prettier --write .` дважды
  переформатировал 123 чужих файла, включая `CHANGELOG.md` и отчёты API.
- Хук проверок в конце хода видит незаконченные правки работающих агентов —
  итоговые проверки запускать после всех.

### Окружение

- В оболочке агента по умолчанию Node 20; nx на нём завершается с кодом 0 без
  работы. Нужны `PATH` на Node 24 и `NX_DAEMON=false`, в worktree — снять
  `NX_WORKSPACE_ROOT_PATH`.
- Хук `commit-msg` не знает типа `chore`; обновлённый сборкой
  `packages/mcp-server/data/component-index.json` коммитится как `nfp-docs`.
  Visual-stories попадают в индекс как примеры использования — так было и
  раньше.

## Найденные баги и странности (не исправлены)

Ни одна из находок не менялась при переводе: вид и поведение остались
прежними. Исправление — отдельными задачами.

- **AiAgentPopup.** `border-radius: 2px` девайдера проигрывает атому `Divider` (и в sc-версии). Геометрия окна продублирована в CSS и TS — кандидат на генератор.
- **AutocompleteSearch.** При первом открытии списка выводится `0` из `countRef.current && …`.
- **Container.** Проп `gap` в `ISplitContainerProps` никогда не применялся. В JSDoc `fixedWidth` — 288px вместо фактических 360px.
- **ApprovalCenter, AnalyticalWidget.** В TSX остались инлайн-стили.
- **AnalyticalWidget.** `white-space`/`overflow` метки в sc-версии были строками в кавычках и не работали.
- **PageTitle.** `$css` есть только в типе и никогда не применялся.
- **SplitView.** Скругления правого сайдбара от 1921px не применялись: в CSS уходил текст функции (`() => s.x4`).
- **FormRadiobox.** Рамка ошибки — литерал `red`; замена токеном изменит вид.
- **FormRadioGroup.** Распознавание `FormRadiobox` по `child.type.target.displayName` никогда не срабатывает. В `FormRadioGroupProps` нет `className`/`style`, хотя они работают. `name`, `disabled`, `onBlur`, `hintSize`, `ref` уходят на `div` группы (предупреждение React про `hintSize`).
- **FormSegments.** `formGroupSegmentClassNames` не используется и не совпадает с реальным классом `form-segment__hidden-input`.
- **FormTextField.** У кнопки очистки нет `aria-label`.
- **FormDatePickerRange.** `DefaultRightIconButton` — `<button>` внутри `<button>` атома (предупреждение React).
- **IconSvgSprite.** Цвет по умолчанию — `var(--plasma-colors-primary)` в атрибуте SVG: такой переменной в проекте нет, а `var()` в презентационном атрибуте браузеры обычно не применяют — цвет фактически наследуется.
- **Combobox.** Текст поля с чипами скрыт правилом удвоенного класса: у атома правило с `[readonly]` той же специфичности, раньше исход решал порядок CSS. Побочный эффект — CSS потребителя по `.textfield-input-text-ellipsis` перебить сложнее.
- **GridDND.** CSS `react-resizable` закомментирован в `GridDND.MeasuredContainer.tsx` — ручки ресайза не видны.
- **TableCanvas.** `tableConfig.className` объявлен, но в грид не передаётся; `tableConfig.style` не используется (`styleMemo` закомментирован). `tableConfig.css` срабатывает только при наличии `.rdg` внутри контейнера, которого в canvas-таблице нет.
- **Stories.** `TableCanvasLogger.stories.tsx`- **TableCanvas, мёртвый код.** `feature-collapse-table/TitleBlock.tsx` не
  импортируется; `widgets/no-rows-fallback.tsx` не рендерится (вызов
  закомментирован); `rowInstruments` и `rowDetailPanel` закомментированы в
  типах; закомментированы целиком `CellEditorTextAreaOnSDDS.tsx` и
  `ChildRowDeleteButton.tsx`. В старой `Table` — копии тех же мёртвых модулей.
- **TableCanvas, стили.** У ручки перетаскивания колонки в `$css` было
  `mr: '8px'` — не CSS-свойство, отступа не было. `ContextMenu`: `$isFixed` и
  `$zIndex` никогда не передавались. Кнопка значения селекта в настройках —
  без `type` (внутри формы потребителя станет submit). Постоянный
  `will-change: width, min-width` у панели сайдбара. Классы
  `tableSidebarToggleButton`/`tableSidebarToggleIcon` нигде не рендерятся.
  `Pagination` sdds-finai заменяет свои классы корня переданным `className`.
  `buttonStyles` у кнопки блока управления работает, но не описан в
  `ControlBlockButtonProps` и не помечен `@deprecated`.
- **MassActions.** У свёрнутой панели `max-width: 350` без единиц — браузер
  отбрасывал объявление, в модуле записано фактическое `none`. Варианты
  `view: 'link*'` не проходят typecheck в `MassActionsButtonPropsLinkButton`
  (пересечение `Partial<LinkButtonProps>` сужает `view`). Стандартный
  `Dropdown` молча отбрасывает `dropdown.$css` — работает только с
  `TableDropdown`. `$showLabel` в публичном `StyledButtonProps` ни на что не
  влиял.
- **FiltersActions.** `FiltersActions.ListOfFilters` всегда ставит
  `paddingTop: 8` (в sc v5 `.attrs` перекрывал пропсы) и раньше передавал
  `className`, которого у ListOfFilters нет. `FiltersActionsFiltersButton`
  пробрасывает `redSquare`, `hideLabel`, `iconSize` в `Button`. Точка `Circle`
  продублирована в IconButtonFilter (6px и `ease` против 8px и `ease-out`).
  Ширины `mainBlockElementsWidth` уходят в `$css` Box — в major нужна новая
  реализация.
- **ListOfFilters.** `ChipOrGroup` импортирует `FiltersActionsTooltip` из
  `layouts/FiltersActions` — чанк ListOfFilters тянет код FiltersActions.
  Статичные инлайн-стили у Chip и Tabs — кандидаты в CSS в major.
- **TableTabs.** У скрытой панели `currCls` дописывается к самому себе —
  классы дублируются. `tabsContainerOptions.maxWidth` используется только как
  `key`, ширину не ограничивает, хотя JSDoc обещает.
- **Stories.** `TableCanvasLogger.stories.tsx` («Стилизация: classes и $css») и примеры TourWidget показывают устаревший `$css` — перевести на `style`.

- **Charts, неиспользуемый код.** `BaseCharts/{AreaChart,LineChart,
ComposedChart,PieChart,ScatterChart}`, `shared/ChartFrame` и
  `shared/CartesianPlot` не используются ни карточками, ни точками входа: в
  сборке их чанков (`baseChart`, `cartesianChart`) нет, хотя они описаны в
  `vite-df-ui-chunks.ts`. Переведены с проверкой только юнит-тестами.
- **KpiCard XS в ошибке** — текст «Не удалось загрузить» наезжает на
  заголовок, кнопка «Обновить» обрезана снизу
  (`charts-карточки-визуальные-тесты--errors`).
- **AreaPlanCard M, темп с отставанием** — значение обрезается до «−6…».
- **Кнопка действия KpiCard** без своего стиля `:focus-visible`.
- **AnimatedCounter** — копии в `shared/ui` и в TableCanvas совпадают по
  коду; старая `Table` берёт общий через реэкспорт.
- **MassActionsCounter** — ещё два `Box $css` и `extContainerCss`/
  `intContainerCss` у Collapse.
- **`mCls`** оставляет ведущий пробел, при двойной склейке в `class`
  лишние пробелы.
- **Charts: переменные в инлайн-стиле** (`--trend-accent`, `--area-accent`,
  `--period-plan-accent`, `--kpi-tone`) больше не перекрыть классом
  потребителя. API они не были.

## Решения

- **Движок** — CSS Modules ([ADR-0001](../adr/0001-styles-engine-css-modules.md),
  статус «предложено»). Атомы — из `@salutejs/sdds-finai/css`.
- **План:** A — атомы на `/css` (сделано); B — выбор движка (сделано); C —
  перевод компонентов по одному в minor, публичное sc-API остаётся тонкими
  обёртками и получает замены с `@deprecated`; D — одна major-версия удаляет
  sc-API и peer-зависимость `styled-components`.
- **Регрессии sdds-finai** — через issue в plasma, а не styled-обёртками в
  ui-kit.
- **`ContainerStyled`** (TableCanvas) попал в экспорт случайно; остаётся с
  `@deprecated` до major.
- **Волна 5 (sc-API перед major):**
  - `Box` сохраняет имя. В minor устаревает только `$css` (замена —
    `className`/`style`). В major Box — обычный forwardRef-div с теми же
    CSS-пропсами; ломается только «styled-сущность» (`styled(Box)`, `${Box}`,
    `as`/`attrs`) — описывается в `BREAKING CHANGE`.
  - Экспортируемые styled-компоненты (`ModalDFLeft`/`Main`/`Content`,
    `WidgetContent`, `FiltersActions*`, `TableFilterSelect*`,
    `ResetAllFiltersButton` и др.) сохраняют имена; устаревает их `$css`.
    Случайные внутренние экспорты устаревают целиком.
  - Миксины и css-константы получают замену — публичные CSS-классы; параметры
    — CSS-переменные на классе. `MediaProvider`/`media` устаревают, замена —
    `useBreakpoint` + `BreakpointProvider` и `breakP()`.
  - Где у части не было `className`/`style`, добавлены опциональные
    `<часть>ClassName`/`<часть>Style` (Collapse, TableTabs, TableCanvas
    `containerClassName`, `chipClassName` у ListOfFilters и фильтров
    TableCanvas).
- **Старая `Table` и `TableContract`** на CSS Modules не переводятся —
  остаются на sc. Внутренний `shared/ui/Search` переведён: им пользуется и
  TableCanvas.
- **Глобальные стили** (`GlobalStyle`, `DarkGlobalStyle`,
  `TestGlobalIsolatedStyleWithReplace`) вставляет свой `createGlobalCss`
  (`src/styles/createGlobalCss.ts`) — `<style>` в `<head>` через
  `useInsertionEffect` (в React 17 — `useLayoutEffect`). Строки CSS — те же
  правила, развёрнутые заранее; совпадение с выводом `createGlobalStyle`
  сверяет `globalStyleCss.test.tsx`. Устаревшие sc-экспорты рядом
  (`GlobalPopoverStyles`, миксины, `TestRootIsolatedThemeProviderLayout`)
  живут до major.

## Открытые вопросы

- **Старая `Table` (react-data-grid) в major:** удалить или оставить на sc и
  отложить отказ от зависимости. Её `$css`, `css`, `containerCss`, `chipStyle`
  в волне 5 не помечались.
- **SSR:** `createGlobalCss` на сервере ничего не вставляет, а
  `createGlobalStyle` попадал в `ServerStyleSheet`. Если у потребителей есть
  SSR, темы появятся только после гидратации.
- **Статус ADR-0001** — перевести в «принято».
- **Новые пропсы волны 5 на согласование:** `style` у EmptyState,
  AnalyticalWidget, ApprovalCenter и Container (у них уже был `className`);
  `chipClassName` без варианта со `style`; атрибут `data-opened` внутреннего
  контейнера Collapse описан как замена `intContainerCss.onOpen` и становится
  публичным контрактом.
- **Публичные классы утилит** (замены миксинов): имена и место модуля — на
  ревью.
  Нужна страница MDX для `utilityClassNames` в
  `packages/storybook/src/stories/Utils/`.
- **`TableGlide/styled.ts`** оставлен как `StyledGlideDataEditor = DataEditor`:
  семь тестов, два из них в TableCanvas, мокают этот модуль. Убрать — вместе
  с тестами.
- **Шеврон дерева TableCanvas:** размеры идут CSS-переменными из
  `getTreeButtonBox`, а не литералами с тестом — ширина у medium дробная
  (17.1666…), дубль в CSS рискует разойтись с canvas. Принять или переделать.
- **Не помечены в волне 5:** тип `MediaQuery`, реэкспорты sdds-finai
  `addFocus`/`mediaQuery`, `TestGlobalIsolatedStyleWithReplace`. Внутренние
  `buttonStyles` у MassActions и TableCanvas не экспортируются наружу и не
  помечались.
- **Классы `av-card-*` AreaPlanCard** заменены хешированными: не были
  публичными (нет `classNames.ts`, MDX, stories). Если это контракт — вернуть
  через `:global()`.
- **Часть типографики в CSS** (`lineHeight` токена) — плагину `token()` или
  проверке нужен способ, сейчас литерал с тестом.
- **`css-modules:check` и относительные цвета** — научить пропускать
  `color(from` с токеном или `var()`.
