# Selection subsystem — техническая карта хуков

Код-уровневая карта подсистемы выделения/подсветки: за что отвечает каждый файл
в этой папке, что хранит и что отдаёт.

Про **поведение и «почему так»** (Ctrl/не-Ctrl, своё состояние vs нативный glide,
кто рисует) — см. функциональную доку:
`../../../TableCanvas/docs/SelectionAndHighlighting.md`.

## Конвейер

```
useGridSelectionState ──selection──┬─► useSelectionGeometry ──geometry──┐
       handlers                     │                                     │
       └──► useTableSelectionSystem ┘  (композит 3 осей: колонки/строки/    │
                    │                    активная строка)                   │
                    │ indexes, drawFocusRing                                │
                    ▼                                                       ▼
                          useColoringLayers (единая точка сборки слоёв)
                          внутри: useBaseHighlightRegions,
                                  useColumnRowHighlightRegions,
                                  ховер сервис-зоны
                                                     │
                                                     ▼
                              DataEditor.highlightRegions (в TableGlide.tsx)
```

Роли делятся на четыре группы: **состояние**, **оркестратор**, **геометрия**,
**отрисовка**.

## Изменение представления таблицы

`resolveSelectionForView` сравнивает условия запроса, видимые колонки и записи
на выбранных позициях. При включённом сбросе сортировка тех же записей без
пагинации сохраняет выбор по шапке. Рамки переносятся по ключам колонок,
пока каждый диапазон остаётся непрерывным. Подсветка строки следует за
ключом записи независимо от диапазона. Смена версии очищает выбор и подсветку.

`useSelectionOnViewChange` передаёт результат в Glide во время рендера, а в
layout-эффекте запоминает снимок и вызывает `applyViewSelection`. Функция из
`useGridSelectionState` обновляет внутреннее значение или внешний сеттер.
Продукт может явно установить новые координаты через `cellsSelection.state`.

После выбора рамки для текущих данных `useSelectionGeometry` вычисляет границы
подсветки. `useSelectionHeaders` объединяет основной диапазон, предыдущие
Ctrl-диапазоны и выбор по шапке или нумерации. По этому результату рисуются
и отдельные заголовки, и группы колонок. Пока рамка скрыта, обработчик
`onColumnSelectionChange` получает пустой список ключей.

`useGridInteractionGuard` проверяет, относятся ли события начатого жеста
или открытого редактора к текущим данным. Через его обработчики Glide сообщает
о выборе, записи, заполнении и завершении редактирования.

## Состояние (владеют своим стейтом)

### `useGridSelectionState`

Стор нативного glide-выделения ячеек. Держит `GridSelection` (internal в
uncontrolled или отдаёт наружу в controlled) и на каждое изменение ровно один раз
зовёт `onSelectionEmit` (канал copy/paste и `cellsSelection.onChange`).
`handleGridSelectionChange(next, emitted?)`: `emitted` — итоговое выделение, когда оно
не совпадает с нативным (несмежные Ctrl-колонки/строки: нативное пустое, наружу —
набор). Выводит режим `rangeSelect` из `selectionMode`.
Возвращает: `selection`, `handleGridSelectionChange`, `handleSelectionCleared`,
`rangeSelect`.

### `useColumnAxisSelection`

Ось выделения колонок (по шапке). Хранит `selectedColumns` (`CompactSelection`),
флаг `isNativeColumnSelection` (текущее выделение — синтетический вертикальный range
колонки → гасим focus-ring на якоре), `lastSelectedColumnRef` (якорь Shift-диапазона).
Возвращает производные `selectedColumnIndexes` / `selectedColumnSet`, сеттеры и
`clearColumnSelection`. Логики клика тут нет — она в оркестраторе.

### `useRowAxisSelection`

Ось выделения строк (по нумерации). Хранит `selectedRows` (`CompactSelection`) и
жестовые ref'ы: `ctrlGestureRef`, `ctrlBaseRowsRef`, `pointerGestureRef` (снимаются
на pointerdown ДО изменения glide-выделения — чтобы драг сужался корректно).
Владеет window-listener на pointerdown/up. Возвращает `headerSelectedRowIndexes`,
сеттеры, `clearRowSelection`.

### `useActiveRowHighlight`

Ось «липкой» подсветки активной строки (`highlightActiveType='row'`), отвязана от
селектинга. Хранит индекс (internal или controlled по `highlightActiveRow`).
Возвращает `activeRow` и `commitActiveRow` (зовёт `onChange` всегда — работает и как
подписка). «Залипание» реализует оркестратор.

## Оркестратор

### `useTableSelectionSystem`

Единственное место, где сходятся все оси. Композит трёх осей выше + хендлеров
`useGridSelectionState`. Содержит всю логику клика/драга:

- `handleGridSelectionWithColumnReset` — разбирает каждое изменение выделения (клик
  по нумерации → строки в свою ось; иначе обычные ячейки + сброс осей);
- `selectColumnFromHeader` — клик по шапке (одиночный / Shift / Ctrl / select-all по
  углу);
- `handleSelectionClearedWithColumns`, `numberingColumnIndex`, `drawFocusRing`.

Здесь же держится **инвариант взаимоисключения** (выбор одной оси чистит остальные)
— в одном месте, а не размазан.

## Геометрия (чистые вычисления)

### `useSelectionGeometry`

Из `selection` считает «геометрию рендера»: `firstDataColumnIndex`, `activeDataRange`
(клампится к data-area), `activeRows` / `activeColumns`, `outlineRange`, и предикаты
`isActiveDataCell`, `isActiveHeaderColumn`, `isServiceColumn`, `isCheckboxSelectedRow`.
Без состояния — один `useMemo`.

### `rectGeometry.ts`

Чистые примитивы над прямоугольником (без React): `rectContainsCell`,
`clampRectToDataColumns`, `findFirstDataColumnIndex`. Единый источник этих расчётов.

## Отрисовка (highlightRegions)

### `useColoringLayers`

Здесь собираются все цветные слои, которые ложатся поверх ячеек: выделение,
подсветка строк и колонок, рамки. Это же место — карта окрашивания: в
комментарии в начале файла по порядку расписано, какой слой лежит выше какого.
С него и стоит начинать чтение.

Сам хук ничего не придумывает. Он по очереди зовёт два хука ниже и добавляет
подсветку служебных колонок под курсором самым нижним слоем. Наружу отдаётся
только этот хук, остальные два спрятаны внутри.

### `useBaseHighlightRegions`

Базовый слой прямоугольников: затемнение сервис-зоны под активным диапазоном, своя
заливка+обводка **одиночной** ячейки (в `cell`), outline ошибок (cell-level, `1×1`),
внешние регионы. Диапазоны range-cell обводит сам glide — не дублируем.
Error-outline добавляется в конец (чтобы active-fill его не перекрыл).
На выбранной строке (`highlightActiveType='row'`) заливку одиночной ячейки не
рисует — остаётся фон строки и обводка.

### `useColumnRowHighlightRegions`

Рисует выделение колонок (клик по шапке) и строк (клик по нумерации):
заливку и общую рамку вокруг соседних выделенных колонок/строк, затемнение
нумерации.

Подробнее. Соседние выделенные колонки обводятся одной рамкой, без
двойной линии между ними (`pushMergedOutlines`). Ячейки, накопленные через
Ctrl (`rangeStack`), получают затемнение нумерации, но свою рамку не
получают (см. функциональную доку, раздел про multi-range). Выбранную
строку (`highlightActiveType='row'`) этот хук **не рисует**: её фон задаёт
тема строки (`getRowThemeOverride`), цветные ячейки в ней — тема ячейки
(`cell-fill-override`).

## Барьер

### `index.ts`

Экспортит наружу (в `TableGlide.tsx`) то, что нужно движку: `useGridSelectionState`,
`useSelectionGeometry`, `useColoringLayers`, `useTableSelectionSystem`,
`rectContainsCell`. Оси, `rectGeometry` и оба региона-хука — внутренние.

## Словарь

**Selection** = состояние выбора · **Highlight** = подсветка активной строки ·
**Geometry** = вычисления · **Region** = прямоугольник отрисовки ·
**Checkbox…** = внешний чекбокс-выбор строк (домен TableCanvas).
