import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DOizNLf3.js";import{Tn as a,wn as o}from"./vendor-B45Q1Yhn.js";import{n as s,t as c}from"./TableCanvas.CopyPasteFill.stories-BUGFswuz.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`clipboard--копирование-вставка-fill-handle`,children:`Clipboard — копирование, вставка, fill handle`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.cellTransfer`})}),`
`,(0,d.jsx)(t.p,{children:`Фича реализует Copy (Ctrl+C), Paste (Ctrl+V) и Fill Handle (drag-to-fill) для TableCanvas.`}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsx)(t.h2,{id:`формат-данных`,children:`Формат данных`}),`
`,(0,d.jsxs)(t.p,{children:[`Данные копируются и вставляются в формате `,(0,d.jsx)(t.strong,{children:`TSV (Tab-Separated Values)`}),` — тот же
формат, который использует Excel и Google Sheets. Значения разделяются `,(0,d.jsx)(t.code,{children:`\\t`}),` (tab)
между колонками и `,(0,d.jsx)(t.code,{children:`\\n`}),` между строками.`]}),`
`,(0,d.jsx)(t.p,{children:`Благодаря этому:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Скопированное из TableCanvas можно вставить в Excel / Google Sheets`}),`
`,(0,d.jsx)(t.li,{children:`Скопированное из Excel можно вставить в TableCanvas`}),`
`]}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsx)(t.h2,{id:`copy-ctrlc--cmdc`,children:`Copy (Ctrl+C / Cmd+C)`}),`
`,(0,d.jsxs)(t.p,{children:[`Копирование работает всегда — и в режиме редактирования, и без него.
Отключить можно только явно через `,(0,d.jsx)(t.code,{children:`cellTransfer: { enabled: false }`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Копируется ровно то, что сейчас выделено в таблице (`,(0,d.jsx)(t.code,{children:`selection.current.range`}),`).
Фича не привязана к `,(0,d.jsx)(t.code,{children:`highlightActiveType`}),` — она работает с фактическим
выделением, а не с тем, как оно визуально подсвечивается.`]}),`
`,(0,d.jsx)(t.h3,{id:`что-копируется-из-ячейки`,children:`Что копируется из ячейки`}),`
`,(0,d.jsxs)(t.p,{children:[`Для обычной ячейки: `,(0,d.jsx)(t.code,{children:`row[column.key]?.toString()`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для кастомной canvas-ячейки (Canvas.Badge, Canvas.Text и т.д.) текст из canvas
автоматически извлечь нельзя. Поэтому используется `,(0,d.jsx)(t.code,{children:`copyData`}),` в конфиге
колонки:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  key: 'status',
  renderCell: ({ row }) => (
    <Canvas.Badge text={row.status} view="positive" size="s" />
  ),
  // Указываем, что копировать — текстовое значение из row
  copyData: (row) => row.status ?? '',
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если `,(0,d.jsx)(t.code,{children:`copyData`}),` не указан, используется fallback на `,(0,d.jsx)(t.code,{children:`row[column.key]?.toString()`}),`.
Для canvas-ячеек это может дать пустую строку или `,(0,d.jsx)(t.code,{children:`[object Object]`}),`, поэтому
`,(0,d.jsx)(t.code,{children:`copyData`}),` рекомендуется всегда указывать для кастомных рендеров.`]}),`
`,(0,d.jsx)(t.h3,{id:`subrows-при-копировании`,children:`SubRows при копировании`}),`
`,(0,d.jsxs)(t.p,{children:[`Для колонок с `,(0,d.jsx)(t.code,{children:`subRow.keyOfColumnInSubRow`}),` данные subrow-ячеек автоматически
извлекаются из нужного поля:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  key: 'block',
  subRow: {
    keyOfColumnInSubRow: (lvl) => {
      switch (lvl) {
        case 1: return 'tribe';
        case 2: return 'product';
        default: return 'block';
      }
    },
  },
}
// Для parent (lvl=0): копирует row.block
// Для subrow lvl=1: копирует row.tribe
// Для subrow lvl=2: копирует row.product
`})}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsx)(t.h2,{id:`paste-ctrlv--cmdv`,children:`Paste (Ctrl+V / Cmd+V)`}),`
`,(0,d.jsxs)(t.p,{children:[`Вставка работает только в режиме редактирования (`,(0,d.jsx)(t.code,{children:`editing`}),` активен).`]}),`
`,(0,d.jsx)(t.p,{children:`Порядок действий при вставке:`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Чтение TSV из clipboard (`,(0,d.jsx)(t.code,{children:`navigator.clipboard.readText`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Парсинг в 2D-массив строк`}),`
`,(0,d.jsx)(t.li,{children:`Определение целевой ячейки (из текущего selection)`}),`
`,(0,d.jsx)(t.li,{children:`Применение значений начиная от целевой ячейки вправо и вниз`}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`валидация-типов-при-вставке-type-check`,children:`Валидация типов при вставке (type-check)`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию включена проверка `,(0,d.jsx)(t.code,{children:`paste.validation: 'type-check'`}),`:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`inputNumber`}),` / `,(0,d.jsx)(t.code,{children:`contentFormat: 'number'`})]}),` — значение должно парситься в число. Если нет, ячейка пропускается.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`select`}),` (ComboBox)`]}),` — значение должно совпадать с одной из `,(0,d.jsx)(t.code,{children:`options`}),` (по `,(0,d.jsx)(t.code,{children:`value`}),` или `,(0,d.jsx)(t.code,{children:`text`}),`). Если нет, ячейка пропускается.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`inputString`})}),` — всегда валидно, строка вставляется как есть.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Невалидные ячейки пропускаются, остальные вставляются нормально.`}),`
`,(0,d.jsxs)(t.p,{children:[`Отключить: `,(0,d.jsx)(t.code,{children:`paste: { validation: 'none' }`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Разделители для парсинга чисел берутся из `,(0,d.jsx)(t.code,{children:`column.contentFormat`}),`
(`,(0,d.jsx)(t.code,{children:`decimalSeparator`}),`, `,(0,d.jsx)(t.code,{children:`thousandSeparator`}),`), а не из локали.`]}),`
`,(0,d.jsx)(t.h3,{id:`readonly-ячейки`,children:`Readonly-ячейки`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию (`,(0,d.jsx)(t.code,{children:`readonlyBehavior: 'skip'`}),`) readonly-ячейки пропускаются,
остальные вставляются нормально.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При `,(0,d.jsx)(t.code,{children:`readonlyBehavior: 'abort'`}),` любая readonly-ячейка в зоне вставки отменяет
всю вставку целиком (поведение Excel).`]}),`
`,(0,d.jsx)(t.h3,{id:`выход-за-границы`,children:`Выход за границы`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию (`,(0,d.jsx)(t.code,{children:`overflowBehavior: 'truncate'`}),`) данные обрезаются по границе
таблицы. То, что не влезло, теряется.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При `,(0,d.jsx)(t.code,{children:`overflowBehavior: 'abort'`}),` вставка отменяется, если данные не влезают.`]}),`
`,(0,d.jsx)(t.h3,{id:`вставка-в-кастомные-ячейки-canvasbadge-и-тд`,children:`Вставка в кастомные ячейки (Canvas.Badge и т.д.)`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`writeCellValue`}),` пишет строку в `,(0,d.jsx)(t.code,{children:`row[column.key]`}),`. Кастомный рендер на следующем
цикле получает обновлённый `,(0,d.jsx)(t.code,{children:`row`}),` и отрисовывает новое значение.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если `,(0,d.jsx)(t.code,{children:`renderCell`}),` ожидает в `,(0,d.jsx)(t.code,{children:`row[key]`}),` не строку, а объект, вставка строки
сломает рендер. В этом случае используйте `,(0,d.jsx)(t.code,{children:`onBeforePaste`}),` для трансформации:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`cellTransfer: {
  onBeforePaste: (data, meta) => {
    // Трансформировать строки в нужные объекты
    return data.map((row, y) =>
      row.map((value, x) => {
        const cell = meta.targetCells[y]?.[x];
        if (cell?.column.key === 'complexField') {
          return JSON.stringify({ label: value, color: 'default' });
        }
        return value;
      })
    );
  },
}
`})}),`
`,(0,d.jsx)(t.h3,{id:`subrows-при-вставке`,children:`SubRows при вставке`}),`
`,(0,d.jsxs)(t.p,{children:[`При копировании, вставке и протяжке таблица выбирает то же поле подстроки, что и при редактировании.
Если задано `,(0,d.jsx)(t.code,{children:`subRow.parentKeyAsDefault: true`}),`, используется `,(0,d.jsx)(t.code,{children:`column.key`}),`, даже когда указано
`,(0,d.jsx)(t.code,{children:`subRow.keyOfColumnInSubRow`}),`. Чтобы использовать другое поле, задайте `,(0,d.jsx)(t.code,{children:`keyOfColumnInSubRow`}),` и оставьте `,(0,d.jsx)(t.code,{children:`parentKeyAsDefault`}),` выключенным.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Отключить вставку в subrows: `,(0,d.jsx)(t.code,{children:`paste: { allowSubRows: false }`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`поток-данных-при-вставке-pipeline`,children:`Поток данных при вставке (pipeline)`}),`
`,(0,d.jsx)(t.p,{children:`При Ctrl+V значения проходят через цепочку проверок. Каждый шаг может отменить
операцию или пропустить отдельную ячейку:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`Ctrl+V
  │
  ▼
1. editModeEnabled?
   └─ нет → СТОП (вставка только в editing)
  │
  ▼
2. navigator.clipboard.readText() → parseTsv() → string[][]
   └─ пустой clipboard → СТОП
  │
  ▼
3. onBeforePaste(data, meta)?
   └─ вернул false -> СТОП (пользователь отменил)
   └─ вернул модифицированный data → используем его
  │
  ▼
4. overflowBehavior: данные выходят за границы?
   └─ 'abort' → СТОП
   └─ 'truncate' → обрезаем (default)
  │
  ▼
5. readonlyBehavior: есть readonly-ячейки в зоне вставки?
   └─ 'abort' → СТОП (первый проход, до записи)
   └─ 'skip' → пропускаем эти ячейки (default)
  │
  ▼
6. Для каждой ячейки:
   │
   ├─ shouldSkipCell?
   │  ├─ no-row / нет колонки → skip
   │  ├─ service-column → skip
   │  ├─ subrow + !allowSubRows → skip
   │  └─ not-editable → skip
   │
   ├─ validation: 'type-check'?
   │  ├─ inputNumber: не парсится в число → skip
   │  ├─ select: значения нет в options → skip
   │  └─ inputString: OK
   │
   └─ writeCellValue(row, column, lvl, value) → запись
  │
  ▼
7. onRowsChange(newRows, { column, indexes })
   tree update → setRows → re-render
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Fill handle проходит ту же цепочку начиная с шага 6 (без clipboard и без
overflow — зону протяжки таблица ограничивает сама). Перед записью вызывается
`,(0,d.jsx)(t.code,{children:`onBeforeFill(data, meta)`}),` — аналог `,(0,d.jsx)(t.code,{children:`onBeforePaste`}),` для fill handle.`]}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsx)(t.h2,{id:`нотификации-об-ошибках`,children:`Нотификации об ошибках`}),`
`,(0,d.jsxs)(t.p,{children:[`Ошибки copy / paste / fill дополнительно сообщаются во внешний модуль
`,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-notifications--docs`,children:`Notifications`}),`
через `,(0,d.jsx)(t.code,{children:`tableConfig.notifications.onNotification`}),` — таблица UI не рисует, тост
показывает потребитель (`,(0,d.jsx)(t.code,{children:`type`}),` = операция):`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`paste`}),` / `,(0,d.jsx)(t.code,{children:`readonly-abort`}),` — при `,(0,d.jsx)(t.code,{children:`readonlyBehavior: 'abort'`}),` в зоне вставки
есть readonly-ячейка;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`paste`}),` / `,(0,d.jsx)(t.code,{children:`overflow-abort`}),` — при `,(0,d.jsx)(t.code,{children:`overflowBehavior: 'abort'`}),` данные не влезли;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`paste`}),` / `,(0,d.jsx)(t.code,{children:`validation-skipped`}),` (`,(0,d.jsx)(t.code,{children:`warning`}),`) — часть значений пропущена
type-check валидацией;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`fill`}),` / `,(0,d.jsx)(t.code,{children:`readonly-abort`}),` и `,(0,d.jsx)(t.code,{children:`fill`}),` / `,(0,d.jsx)(t.code,{children:`validation-skipped`}),` — то же для
автозаполнения (fill handle);`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`copy`}),` / `,(0,d.jsx)(t.code,{children:`paste`}),` с code `,(0,d.jsx)(t.code,{children:`multi-range-scattered`}),` — 2D-разброс в
`,(0,d.jsx)(t.code,{children:`multi-range-cell`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`перехват-данных--onbeforecopy--onbeforepaste`,children:`Перехват данных — onBeforeCopy / onBeforePaste`}),`
`,(0,d.jsx)(t.p,{children:`Колбэки вызываются перед операцией. Получают:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Первый аргумент: `,(0,d.jsx)(t.code,{children:`data: string[][]`}),` — 2D-массив значений (TSV-формат)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Второй аргумент: `,(0,d.jsx)(t.code,{children:`meta`}),` — информация о ячейках`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`onbeforecopy`,children:`onBeforeCopy`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`cellTransfer: {
  onBeforeCopy: (data, meta) => {
    // data — string[][] (что будет в clipboard)
    // meta.range — Rectangle выделения
    // meta.cells — CellTransferCellInfo[][] (row, column, lvl, rawValue, formattedValue)

    console.log('Копируем:', data);
    console.log('Колонки:', meta.cells[0]?.map(c => c.column.key));

    // Модифицировать данные:
    return data.map(row => row.map(val => val.toUpperCase()));

    // Или отменить копирование:
    return false;
  },
}
`})}),`
`,(0,d.jsx)(t.h3,{id:`onbeforepaste`,children:`onBeforePaste`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`cellTransfer: {
  onBeforePaste: (data, meta) => {
    // data — string[][] (что из clipboard)
    // meta.target — { col, row } верхний-левый угол вставки
    // meta.targetCells — CellTransferCellInfo[][] (инфа о ЦЕЛЕВЫХ ячейках)
    // meta.selection — GridSelection

    // Пример: ограничить кол-во строк
    if (data.length > 100) {
      alert('Слишком много строк для вставки');
      return false;
    }

    // Пример: трансформировать данные
    return data;
  },
}
`})}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsx)(t.h2,{id:`fill-handle-drag-to-fill`,children:`Fill Handle (drag-to-fill)`}),`
`,(0,d.jsx)(t.p,{children:`В правом-нижнем углу выделения появляется квадратик. Перетаскивая его мышью,
можно размножить значения (как в Excel / Google Sheets).`}),`
`,(0,d.jsx)(t.p,{children:`Квадратик и preview-рамку таблица рисует нативно — фича только применяет
значения source range в destination range.`}),`
`,(0,d.jsx)(t.h3,{id:`поведение`,children:`Поведение`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Одна ячейка`}),` — значение дублируется во все target-ячейки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Диапазон N×M`}),` — значения повторяются циклически`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Type-check валидация`}),` — та же, что при paste (числа, select-опции)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Readonly-ячейки`}),` в destination пропускаются`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Квадратик скрывается`}),`, если source-ячейка non-editable`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`направления`,children:`Направления`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию `,(0,d.jsx)(t.code,{children:`allowedDirections: 'orthogonal'`}),` — snap к ближайшей оси
(только строки или только колонки, не диагональ).`]}),`
`,(0,d.jsxs)(t.p,{children:[`Варианты: `,(0,d.jsx)(t.code,{children:`'horizontal'`}),`, `,(0,d.jsx)(t.code,{children:`'vertical'`}),`, `,(0,d.jsx)(t.code,{children:`'orthogonal'`}),`, `,(0,d.jsx)(t.code,{children:`'any'`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`перехват--onbeforefill`,children:`Перехват — onBeforeFill`}),`
`,(0,d.jsxs)(t.p,{children:[`Колбэк `,(0,d.jsx)(t.code,{children:`onBeforeFill`}),` вызывается перед применением значений при fill handle.
Получает `,(0,d.jsx)(t.code,{children:`data: string[][]`}),` и `,(0,d.jsx)(t.code,{children:`meta: FillMeta`}),` (см. API — структура meta
отличается от `,(0,d.jsx)(t.code,{children:`CopyMeta`}),` / `,(0,d.jsx)(t.code,{children:`PasteMeta`}),`).`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`cellTransfer: {
  fillHandle: true,
  onBeforeFill: (data, meta) => {
    // data — string[][] (значения, которые будут вставлены)
    // meta.sourceRange — Rectangle источника
    // meta.destinationRange — Rectangle назначения
    // meta.sourceCells — CellTransferCellInfo[][] (исходные ячейки, включая row)
    // meta.targetCells — CellTransferCellInfo[][] (целевые ячейки до заполнения)

    const sourceRow = meta.sourceCells[0]?.[0]?.row;
    console.log('Исходная строка:', sourceRow);

    // Модифицировать данные:
    return data;

    // Или отменить:
    return false;
  },
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Типичный сценарий:`}),` при перетаскивании одной колонки нужно скопировать
и соседние колонки из исходной строки. Source row доступен через
`,(0,d.jsx)(t.code,{children:`meta.sourceCells[rowIndex][colIndex].row`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`type-в-onrowschange`,children:`type в onRowsChange`}),`
`,(0,d.jsxs)(t.p,{children:[`Второй аргумент `,(0,d.jsx)(t.code,{children:`onRowsChange`}),` содержит поле `,(0,d.jsx)(t.code,{children:`type`}),` (`,(0,d.jsx)(t.code,{children:`'edit'`}),` | `,(0,d.jsx)(t.code,{children:`'paste'`}),` | `,(0,d.jsx)(t.code,{children:`'fill'`}),`),
указывающее источник изменения строк. При `,(0,d.jsx)(t.code,{children:`type === 'fill'`}),` дополнительно
передаются `,(0,d.jsx)(t.code,{children:`fillMeta`}),` (FillMeta) и `,(0,d.jsx)(t.code,{children:`fillResult`}),` (результат `,(0,d.jsx)(t.code,{children:`onBeforeFill`}),`,
если он задан).`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`data.changedCells`}),` перечисляет ячейки, в которых изменилась величина или текст, по ключам строки и колонки. При вставке или протяжке через несколько колонок это один список за всю операцию. В `,(0,d.jsx)(t.code,{children:`data.column`}),` по-прежнему приходит первая затронутая колонка.`]}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsx)(t.h2,{id:`кастомные-хоткеи`,children:`Кастомные хоткеи`}),`
`,(0,d.jsx)(t.p,{children:`По умолчанию: Ctrl+C (copy), Ctrl+V (paste). На Mac — Cmd вместо Ctrl.`}),`
`,(0,d.jsxs)(t.p,{children:[`Хоткеи работают независимо от раскладки (RU/EN) — используется `,(0,d.jsx)(t.code,{children:`event.code`}),`
(`,(0,d.jsx)(t.code,{children:`'KeyC'`}),`, `,(0,d.jsx)(t.code,{children:`'KeyV'`}),`), а не `,(0,d.jsx)(t.code,{children:`event.key`}),` (`,(0,d.jsx)(t.code,{children:`'c'`}),`, `,(0,d.jsx)(t.code,{children:`'с'`}),`).`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`cellTransfer: {
  hotkeys: {
    copy: { code: 'KeyC', ctrl: true, alt: true },   // Ctrl+Alt+C
    paste: [
      { code: 'KeyV', ctrl: true },                   // Ctrl+V (дефолт сохраняем)
      { code: 'Insert', shift: true },                // Shift+Insert (альтернатива)
    ],
  },
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если задать только кастомный хоткей (без массива), дефолтный Ctrl+C / Ctrl+V
перестаёт работать (replace-семантика). Чтобы сохранить оба варианта,
передавайте массив, как в примере для `,(0,d.jsx)(t.code,{children:`paste`}),` выше.`]}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsx)(t.h2,{id:`конфигурация`,children:`Конфигурация`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  cellTransfer: {
    // Явно включить/выключить (copy работает всегда по умолчанию)
    enabled: true,

    // Хоткеи
    hotkeys: { copy: ..., paste: ... },

    // Настройки paste
    paste: {
      readonlyBehavior: 'skip' | 'abort',     // default: 'skip'
      allowSubRows: true | false,             // default: true
      overflowBehavior: 'truncate' | 'abort', // default: 'truncate'
      broadcast: true | false,                // default: false
      validation: 'none' | 'type-check',      // default: 'type-check'
    },

    // Fill handle
    fillHandle: true | false | {
      shape: 'square' | 'circle',
      size: number,
      allowedDirections: 'horizontal' | 'vertical' | 'orthogonal' | 'any',
      readonlyBehavior: 'skip' | 'abort',
      allowSubRows: boolean,
    },

    // Перехваты
    onBeforeCopy: (data, meta) => data | false,
    onBeforePaste: (data, meta) => data | false,
    onBeforeFill: (data, meta) => data | false,
  },
}}
`})}),`
`,(0,d.jsx)(t.hr,{}),`
`,(0,d.jsx)(t.h2,{id:`debug`,children:`Debug`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-js`,children:`window.__TABLE_CANVAS_CLIPBOARD_DEBUG__ = true;
`})}),`
`,(0,d.jsx)(t.p,{children:`Включите уровень "Verbose" в DevTools. Префиксы логов:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`[TableCanvas/cellTransfer]`}),` — перехват хоткеев`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`[TableCanvas/copy]`}),` — копирование`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`[TableCanvas/paste]`}),` — вставка, пропуски при валидации и причина отмены, если за время чтения буфера изменились сессия, колонки, строки или выделение. Замена объектов строк, в том числе через `,(0,d.jsx)(t.code,{children:`rows.map(...)`}),`, отменяет ожидающую вставку.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`[TableCanvas/fillHandle]`}),` — fill handle (source, dest, affected rows)`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Полное описание API типов см. на странице `,(0,d.jsx)(t.strong,{children:`Clipboard / API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};