import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DecxoCq8.js";import{vi as a,yi as o}from"./vendor-DwFEBQhZ.js";import{n as s,t as c}from"./TableCanvas.editing.stories-Bokos7Dh.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`editing-tablecanvas`,children:`Editing (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.editing + columnConfig.editingCell`})}),`
`,(0,d.jsxs)(t.p,{children:[`Режим редактирования данных в ячейках таблицы. Условие активации — наличие свойства `,(0,d.jsx)(t.code,{children:`editing`}),` в `,(0,d.jsx)(t.code,{children:`tableConfig`}),`. Также необходимо сконфигурировать колонки через `,(0,d.jsx)(t.code,{children:`editingCell`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`placeholder-пустых-ячеек`,children:`Placeholder пустых ячеек`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию подсказки в пустых ячейках выключены. Чтобы показать «Введите значение» в ячейках и встроенных редакторах, задайте `,(0,d.jsx)(t.code,{children:`tableConfig.editing.emptyCellPlaceholder: true`}),`. Вместо `,(0,d.jsx)(t.code,{children:`true`}),` можно передать общий текст, например `,(0,d.jsx)(t.code,{children:`'Заполните поле'`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Приоритет текста от высшего к низшему — `,(0,d.jsx)(t.code,{children:`editingCell.inputProps.placeholder`}),` или `,(0,d.jsx)(t.code,{children:`editingCell.selectProps.placeholder`}),`, затем `,(0,d.jsx)(t.code,{children:`editingCell.placeholder`}),`, затем настройка таблицы. Пустая строка отключает подсказку. Для подстрок используются настройки `,(0,d.jsx)(t.code,{children:`subRow.editingCell`}),`. При выключенной опции явно заданные подсказки полей по-прежнему видны только в редакторе.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для кастомного редактора задайте `,(0,d.jsx)(t.code,{children:`editingCell.placeholder`}),` явно. Внутри редактора текст доступен через `,(0,d.jsx)(t.code,{children:`column.editingCell.placeholder`}),`. У `,(0,d.jsx)(t.code,{children:`select`}),` и кастомного редактора с `,(0,d.jsx)(t.code,{children:`showSelectIcon: true`}),` сохраняется шеврон. Если `,(0,d.jsx)(t.code,{children:`renderCell`}),` возвращает пустую строку, ячейка считается пустой даже при заполненном значении в строке данных.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Подсказка окрашена в `,(0,d.jsx)(t.code,{children:`textSecondary`}),`, обрезается многоточием и учитывает выравнивание объединённого блока. Строки группировки не редактируются. В режиме `,(0,d.jsx)(t.code,{children:`readOnly`}),` таблица не добавляет подсказку автоматически.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Управление режимом редактирования через `,(0,d.jsx)(t.code,{children:`enabled`}),` / `,(0,d.jsx)(t.code,{children:`defaultEnabled`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Callback-и при включении, сохранении и отмене (`,(0,d.jsx)(t.code,{children:`onEnableEditing`}),`, `,(0,d.jsx)(t.code,{children:`onSave`}),`, `,(0,d.jsx)(t.code,{children:`onCancel`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Контроль редактируемости строк через `,(0,d.jsx)(t.code,{children:`rowEditable`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Поддержка дочерних строк через `,(0,d.jsx)(t.code,{children:`subRowsKey`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кнопки управления в controlBlock (`,(0,d.jsx)(t.code,{children:`showButtons`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`editingCell.component`}),` рендерит React-компонент поверх таблицы; `,(0,d.jsx)(t.code,{children:`Canvas.*`}),` элементы используйте только в `,(0,d.jsx)(t.code,{children:`renderCell`}),`, `,(0,d.jsx)(t.code,{children:`renderHeaderCell`}),` и `,(0,d.jsx)(t.code,{children:`renderSummaryCell`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Пользователь нажимает кнопку «Редактирование» → вызывается `,(0,d.jsx)(t.code,{children:`onEnableEditing`})]}),`
`,(0,d.jsxs)(t.li,{children:[`При изменении ячейки → вызывается `,(0,d.jsx)(t.code,{children:`onRowsChange`}),` с данными об изменённых строках`]}),`
`,(0,d.jsxs)(t.li,{children:[`При нажатии «Сохранить» → вызывается `,(0,d.jsx)(t.code,{children:`onSave`})]}),`
`,(0,d.jsxs)(t.li,{children:[`При нажатии «Отменить» → вызывается `,(0,d.jsx)(t.code,{children:`onCancel`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`управление-состоянием`,children:`Управление состоянием`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`defaultEnabled`})}),` — начальное состояние (внутренний стейт)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`enabled: boolean`})}),` — полностью внешнее управление (без переключения в таблице)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`enabled: [boolean, setState]`})}),` — внешний стейт с возможностью переключения в таблице`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onRowsChange`}),` — обязательный callback, получает обновлённые строки и метаданные (индексы, колонка, before/after)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`subRowsKey`}),` — обязателен, если дочерние строки хранятся не под ключом `,(0,d.jsx)(t.code,{children:`subRows`}),`. Поддерживает вложенность через точку (например, `,(0,d.jsx)(t.code,{children:`'data.children'`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`showButtons`}),` — по умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`, управляет видимостью кнопок в controlBlock`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если правка подстроки пропущена, включите `,(0,d.jsx)(t.code,{children:`window.__TABLE_CANVAS_EDITING_DEBUG__ = true`}),` и уровень Verbose в консоли браузера. При ошибке в `,(0,d.jsx)(t.code,{children:`subRowsKey`}),` таблица выведет путь, по которому искала подстроку.`]}),`
`,(0,d.jsx)(t.h2,{id:`подсветка-изменённых-ячеек`,children:`Подсветка изменённых ячеек`}),`
`,(0,d.jsx)(t.p,{children:`При редактировании, вставке и протяжке ячейки с изменившимся значением получают голубой фон.
Отметка привязана к ключам строки и колонки. Если вручную вернуть прежнее значение, отметка сохранится до выхода из режима редактирования.`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`onRowsChange(nextRows, data)`}),` вызывается один раз на операцию. `,(0,d.jsx)(t.code,{children:`data.changedCells`}),` содержит адреса `,(0,d.jsx)(t.code,{children:`{ rowId, columnKey }`}),` за эту операцию, включая правки нескольких колонок. `,(0,d.jsx)(t.code,{children:`data.column`}),` по-прежнему содержит первую затронутую колонку. При сохранении из пользовательского редактора таблица сравнивает поля, привязанные к отображаемым колонкам. Для вычисляемой колонки, значение которой складывается из других полей строки, приложение может выставить отметку по её `,(0,d.jsx)(t.code,{children:`columnKey`}),` через `,(0,d.jsx)(t.code,{children:`editedCellsState`}),`. Для подсветки используйте стабильный уникальный идентификатор строки. Если `,(0,d.jsx)(t.code,{children:`rowKeyGetter`}),` определён только для корневых строк, правка подстроки сохраняется по её пути в дереве. Такая подстрока попадает в `,(0,d.jsx)(t.code,{children:`data.rows`}),`, а адрес в `,(0,d.jsx)(t.code,{children:`data.changedCells`}),` появляется только при наличии её собственного идентификатора.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Голубой фон отмеченной ячейки имеет приоритет над `,(0,d.jsx)(t.code,{children:`columnThemeOverride.bgCell`}),`, в том числе в колонках только для чтения. Например, если редактор цены записал новый итог в поле «Сумма», изменятся и подсветятся обе ячейки. Если две колонки привязаны к одному изменённому полю, при сохранении из редактора подсветятся обе.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Таблица сама хранит отметки за сессию. Для управления из приложения передайте пару из `,(0,d.jsx)(t.code,{children:`useState`}),` в `,(0,d.jsx)(t.code,{children:`editing.editedCellsState`}),`. Ключи карты — идентификаторы строк, значения — множества ключей колонок. При внешнем изменении создавайте новую карту и новое множество для изменённой строки. При выходе из режима редактирования или размонтировании таблица через сеттер предлагает очистить отметки своей сессии. Если приложение в тот же момент передало собственную новую карту, она сохраняется.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const editedCellsState = useState<TableCanvasEditedCells<number>>(() => new Map());

const editing = {
  rowKeyGetter: (row: Row) => row.id,
  onRowsChange: setRows,
  editedCellsState,
};
`})}),`
`,(0,d.jsx)(t.p,{children:`На стенде «Кнопки и подсветка — внутреннее состояние» включите редактирование и измените ячейку. Таблица добавит отметку сама и очистит её при выходе из редактирования.`}),`
`,(0,d.jsx)(t.p,{children:`На стенде «Подсветка — внешнее состояние» нажмите «Редактировать», чтобы начать сессию. «Сохранить» оставляет введённые значения, «Отменить» восстанавливает значения на момент входа. В обоих случаях набор отметок очищается.`}),`
`,(0,d.jsxs)(t.p,{children:[`В активной сессии кнопка «Подсветить только название первой строки» заменяет весь набор отметок, а «Сбросить подсветку» очищает его. Если выключить «Подсвечивать новые правки», приложение пропускает обновления отметок от таблицы. При этом таблица продолжает передавать новые значения через `,(0,d.jsx)(t.code,{children:`onRowsChange`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`управление-кнопками-buttons`,children:`Управление кнопками (buttons)`}),`
`,(0,d.jsxs)(t.p,{children:[`Через `,(0,d.jsx)(t.code,{children:`editing.buttons`}),` можно передать пропсы кнопкам `,(0,d.jsx)(t.code,{children:`save`}),`, `,(0,d.jsx)(t.code,{children:`cancel`}),` и `,(0,d.jsx)(t.code,{children:`edit`}),`. `,(0,d.jsx)(t.code,{children:`onClick`}),` исключён — обработчики задаются через `,(0,d.jsx)(t.code,{children:`onSave`}),` / `,(0,d.jsx)(t.code,{children:`onCancel`}),` / `,(0,d.jsx)(t.code,{children:`onEnableEditing`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`editing: {
  buttons: {
    save: { disabled: isSaving, isLoading: isSaving },
    cancel: { disabled: isSaving },
  },
  onSave(disableEditorMode) {
    setIsSaving(true);
    api.save(rows).finally(() => {
      setIsSaving(false);
      disableEditorMode();
    });
  },
}
`})}),`
`,(0,d.jsx)(t.h2,{id:`ошибки-ячеек`,children:`Ошибки ячеек`}),`
`,(0,d.jsxs)(t.p,{children:[`Ошибку ячейки задаёт колонка. Если `,(0,d.jsx)(t.code,{children:`error.value`}),` вернула `,(0,d.jsx)(t.code,{children:`true`}),`, у ячейки появляется красная рамка. Рамки работают только в режиме редактирования и считаются только для видимой части таблицы, поэтому подходят для больших данных.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  key: 'amount',
  name: 'Сумма',
  editingCell: {
    component: 'inputNumber',
    error: {
      value: (row) => row.amount > row.limit,
    },
  },
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Чтобы при наведении на такую ячейку показывалась подсказка, добавьте `,(0,d.jsx)(t.code,{children:`error.tooltip`}),`. Можно вернуть строку или объект с настройками (`,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`maxWidth`}),`, задержки). Функция вызывается только при наведении и только для ячеек с ошибкой.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`error: {
  value: (row) => row.amount > row.limit,
  tooltip: (row) => ({
    text: \`Сумма \${row.amount} больше лимита \${row.limit}\`,
    placement: 'right',
  }),
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Подсказка ошибки показывается вместо `,(0,d.jsx)(t.code,{children:`cellTooltip`}),` колонки и не требует `,(0,d.jsx)(t.code,{children:`tableConfig.tooltip.enabled`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`столбец-с-индикатором-ошибок`,children:`Столбец с индикатором ошибок`}),`
`,(0,d.jsxs)(t.p,{children:[`Чтобы пользователь видел, в каких строках есть ошибки, включите служебный столбец через `,(0,d.jsx)(t.code,{children:`editing.rowErrors`}),`. Он встаёт правее нумерации и чекбоксов, и у каждой строки, где есть хотя бы одна ячейка с ошибкой, показывает красный треугольник. При наведении на него выводится «Ошибок в строке: N».`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`editing: {
  rowKeyGetter: (row) => row.id,
  onRowsChange: setRows,
  rowErrors: true,
}
`})}),`
`,(0,d.jsx)(t.p,{children:`Как ведёт себя столбец:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`появляется при входе в режим редактирования и исчезает при выходе из него;`}),`
`,(0,d.jsxs)(t.li,{children:[`ширина и размер иконки зависят от `,(0,d.jsx)(t.code,{children:`rowSize`}),`;`]}),`
`,(0,d.jsx)(t.li,{children:`у него пустой заголовок, его нельзя растянуть, выделить, переставить или скрыть через управление столбцами;`}),`
`,(0,d.jsx)(t.li,{children:`число ошибок считается по всем колонкам строки, а не только по видимым.`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если нужны только рамки без столбца, передайте объект с `,(0,d.jsx)(t.code,{children:`indicatorColumn: false`}),`. Это удобно, когда столбец включают и выключают по кнопке.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`rowErrors: {
  indicatorColumn: false;
}
`})}),`
`,(0,d.jsx)(t.h2,{id:`ошибка-всей-строки`,children:`Ошибка всей строки`}),`
`,(0,d.jsxs)(t.p,{children:[`Иногда ошибка относится не к отдельной ячейке, а к строке целиком, например когда документ отклонён. Для этого передайте `,(0,d.jsx)(t.code,{children:`rowErrors.isErrorRow`}),`. У таких строк вместо рамок на ячейках рисуется одна рамка по всей ширине данных, а в столбце-индикаторе тоже горит иконка.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`rowErrors: {
  isErrorRow: (row) => row.status === 'rejected',
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Режимы можно смешивать: одни строки помечаются целиком, другие поячеечно через `,(0,d.jsx)(t.code,{children:`error.value`}),`. Подсказки по умолчанию у строки целиком нет, её задают через `,(0,d.jsx)(t.code,{children:`rowErrors.tooltip`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`свой-текст-подсказки-у-индикатора`,children:`Свой текст подсказки у индикатора`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`rowErrors.tooltip`}),` заменяет текст подсказки у иконки. В функцию приходит объект с полями `,(0,d.jsx)(t.code,{children:`row`}),`, `,(0,d.jsx)(t.code,{children:`treeLevel`}),`, `,(0,d.jsx)(t.code,{children:`errorCellsCount`}),`, `,(0,d.jsx)(t.code,{children:`errorColumnKeys`}),` и `,(0,d.jsx)(t.code,{children:`isErrorRow`}),`. Вернуть можно строку, объект с настройками или `,(0,d.jsx)(t.code,{children:`null`}),`, если подсказка не нужна. По умолчанию подсказка стоит над иконкой и уходит вправо от неё (`,(0,d.jsx)(t.code,{children:`placement: 'top-start'`}),`), другое размещение задаётся в объекте.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`rowErrors: {
  isErrorRow: (row) => row.status === 'rejected',
  tooltip: ({ isErrorRow, errorCellsCount }) =>
    isErrorRow ? 'Документ отклонён' : \`Ошибок в строке: \${errorCellsCount}\`,
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Типы `,(0,d.jsx)(t.code,{children:`RowErrorsConfig`}),` и `,(0,d.jsx)(t.code,{children:`RowErrorsInfo`}),` описаны в разделе `,(0,d.jsx)(t.a,{href:`/docs/organisms-tablecanvas-editing-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`select-с-подгрузкой-по-скроллу`,children:`Select с подгрузкой по скроллу`}),`
`,(0,d.jsxs)(t.p,{children:[`Когда вариантов много (сотни и тысячи) и они приходят с бэкенда страницами, используйте кастомный редактор на `,(0,d.jsx)(t.code,{children:`CellEditorCombobox`}),`. Он принимает все пропсы `,(0,d.jsx)(t.code,{children:`Combobox`}),`, поэтому подгрузку собирают из них:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`virtual`}),` — виртуализация списка;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onScroll`}),` — подгрузка следующей страницы у конца списка;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`afterList`}),` — лоадер под списком;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onChangeValue`}),` и `,(0,d.jsx)(t.code,{children:`filter={() => true}`}),` — поиск на бэкенде вместо локального фильтра.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Выбранное значение строки добавляйте в `,(0,d.jsx)(t.code,{children:`items`}),` сами, иначе редактор откроется пустым, если оно не попало в загруженную страницу. Чтобы в ячейке был шеврон, как у `,(0,d.jsx)(t.code,{children:`component: 'select'`}),`, передайте `,(0,d.jsx)(t.code,{children:`showSelectIcon: true`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  key: 'counterpartyName',
  name: 'Контрагент',
  editingCell: {
    component: (info, _lvl, disableLeftOffset) => (
      <CounterpartyCellEditor info={info} disableLeftOffset={disableLeftOffset} />
    ),
    showSelectIcon: true,
  },
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`У кастомного редактора опции не известны таблице, поэтому вставка и протягивание значения не проверяют. Проверяйте их в `,(0,d.jsx)(t.code,{children:`onRowsChange`}),`. Полный код редактора — в стори «Select с подгрузкой по скроллу».`]}),`
`,(0,d.jsxs)(t.p,{children:[`Редактор монтируется при открытии ячейки и размонтируется при закрытии, поэтому загруженные страницы храните вне него. В стори для этого используется `,(0,d.jsx)(t.code,{children:`useSWRInfinite`}),`: кеш SWR глобальный, а в ключ входит поисковый запрос. При повторном открытии ячейки и при возврате к прежнему запросу список не запрашивается заново. Автоматическая перепроверка данных там отключена, поэтому если они могут измениться на бэкенде, сбрасывайте кеш через `,(0,d.jsx)(t.code,{children:`mutate`}),`, например после сохранения.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};