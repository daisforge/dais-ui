import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-BmjT8g3F.js";import{Tn as i,wn as a}from"./vendor-DNEARJQY.js";import{n as o,t as s}from"./TypeSourceViewer-DGmDB3un.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Локальные компоненты/TableCanvas/Copy-Paste-Fill/API`}),`
`,(0,u.jsx)(t.h1,{id:`cell-transfer-api-copy--paste--fill`,children:`Cell Transfer API (Copy / Paste / Fill)`}),`
`,(0,u.jsx)(t.h2,{id:`celltransferconfig-в-tableconfig`,children:`CellTransferConfig (в TableConfig)`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`CellTransferConfig`}),`
`,(0,u.jsx)(t.h2,{id:`hotkeyconfig`,children:`HotkeyConfig`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`HotkeyConfig`}),`
`,(0,u.jsx)(t.p,{children:`Можно передать массив — сработает любая из комбинаций:`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`hotkeys: {
  copy: [
    { code: 'KeyC', ctrl: true },
    { code: 'Insert', ctrl: true },  // альтернативный хоткей
  ],
}
`})}),`
`,(0,u.jsx)(t.h2,{id:`pasteconfig`,children:`PasteConfig`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`PasteConfig`}),`
`,(0,u.jsxs)(t.p,{children:[`Поле `,(0,u.jsx)(t.code,{children:`validation: 'type-check'`}),` (default) автоматически проверяет:`]}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`inputNumber / contentFormat.type='number'`}),` — значение должно парситься в число через разделители из `,(0,u.jsx)(t.code,{children:`contentFormat`}),`. Невалидные ячейки пропускаются.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`select`}),` — значение должно совпадать с одной из options (value или text). Невалидные пропускаются.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`inputString / остальное`}),` — всегда валидно.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`Установите `,(0,u.jsx)(t.code,{children:`validation: 'none'`}),` чтобы вставлять сырые строки без проверок.`]}),`
`,(0,u.jsx)(t.h2,{id:`celltransfercellinfo`,children:`CellTransferCellInfo`}),`
`,(0,u.jsxs)(t.p,{children:[`Информация об одной ячейке. Используется как элемент двумерного массива `,(0,u.jsx)(t.code,{children:`cells`}),` внутри
всех meta-типов ниже (`,(0,u.jsx)(t.code,{children:`CopyMeta`}),`, `,(0,u.jsx)(t.code,{children:`PasteMeta`}),`, `,(0,u.jsx)(t.code,{children:`FillMeta`}),`).`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`CellTransferCellInfo`}),`
`,(0,u.jsx)(t.h2,{id:`метаданные-колбэков-meta-типы`,children:`Метаданные колбэков (Meta-типы)`}),`
`,(0,u.jsxs)(t.p,{children:[`Каждый колбэк (`,(0,u.jsx)(t.code,{children:`onBeforeCopy`}),`, `,(0,u.jsx)(t.code,{children:`onBeforePaste`}),`, `,(0,u.jsx)(t.code,{children:`onBeforeFill`}),`) получает вторым
аргументом свой meta-объект с контекстом операции.`]}),`
`,(0,u.jsxs)(t.h3,{id:`copymeta-onbeforecopy`,children:[`CopyMeta (`,(0,u.jsx)(t.code,{children:`onBeforeCopy`}),`)`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`CopyMeta`}),`
`,(0,u.jsxs)(t.h3,{id:`pastemeta-onbeforepaste`,children:[`PasteMeta (`,(0,u.jsx)(t.code,{children:`onBeforePaste`}),`)`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`PasteMeta`}),`
`,(0,u.jsxs)(t.h3,{id:`fillmeta-onbeforefill`,children:[`FillMeta (`,(0,u.jsx)(t.code,{children:`onBeforeFill`}),`)`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`FillMeta`}),`
`,(0,u.jsx)(t.h2,{id:`rowschangetype`,children:`RowsChangeType`}),`
`,(0,u.jsxs)(t.p,{children:[`Поле `,(0,u.jsx)(t.code,{children:`type`}),` в `,(0,u.jsx)(t.code,{children:`onRowsChange`}),` указывает источник изменения строк.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`RowsChangeType`}),`
`,(0,u.jsx)(t.h2,{id:`fillhandleconfig`,children:`FillHandleConfig`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`FillHandleConfig`}),`
`,(0,u.jsx)(t.h2,{id:`allowedfilldirections--fillpatternevent`,children:`AllowedFillDirections / FillPatternEvent`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`AllowedFillDirections`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-cell-transfer/types.ts`,typeName:`FillPatternEvent`}),`
`,(0,u.jsx)(t.h2,{id:`columnconfigcopydata`,children:`columnConfig.copyData`}),`
`,(0,u.jsx)(t.p,{children:`Текстовое представление ячейки для копирования в буфер.`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-ts`,children:`copyData?: string | ((row: Row) => string);
`})}),`
`,(0,u.jsxs)(t.p,{children:[`Если `,(0,u.jsx)(t.code,{children:`copyData`}),` не задан, используется `,(0,u.jsx)(t.code,{children:`row[column.key]?.toString()`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`примеры`,children:`Примеры`}),`
`,(0,u.jsx)(t.h3,{id:`базовое-использование-работает-из-коробки`,children:`Базовое использование (работает из коробки)`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    editing: {
      onRowsChange: setRows,
      rowKeyGetter: (r) => r.id,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`})}),`
`,(0,u.jsx)(t.p,{children:`Copy (Ctrl+C) и Paste (Ctrl+V) работают автоматически в режиме редактирования.`}),`
`,(0,u.jsx)(t.h3,{id:`excel-like-поведение-paste`,children:`Excel-like поведение paste`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  cellTransfer: {
    paste: {
      readonlyBehavior: 'abort',  // как в Excel
      broadcast: true,
    },
  },
}}
`})}),`
`,(0,u.jsx)(t.h3,{id:`кастомные-хоткеи--перехват`,children:`Кастомные хоткеи + перехват`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  cellTransfer: {
    hotkeys: {
      copy: { code: 'KeyC', ctrl: true, alt: true },
      paste: { code: 'KeyV', ctrl: true, alt: true },
    },
    onBeforeCopy: (data) => {
      // логируем или модифицируем данные
      console.log('Copying:', data);
      return data;
    },
    onBeforePaste: (data) => {
      if (data.length > 100) {
        alert('Слишком много строк');
        return false;
      }
      return data;
    },
  },
}}
`})}),`
`,(0,u.jsx)(t.h3,{id:`кастомный-copydata-для-canvas-ячейки`,children:`Кастомный copyData для canvas-ячейки`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`columnConfig={[
  {
    key: 'status',
    name: 'Статус',
    renderCell: ({ row }) => (
      <Canvas.Badge
        text={row.status}
        view={row.status === 'Активный' ? 'positive' : 'warning'}
      />
    ),
    copyData: (row) => row.status ?? '',  // копируем только текст
  },
]}
`})})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),a(),r(),o()})))()}d();export{l as default};