import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-CawI_JBT.js";import{Tn as a,wn as o}from"./vendor-lZ3xMhBi.js";import{n as s,t as c}from"./TableCanvas.subRows.stories-CImN361L.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`subrows-tablecanvas`,children:`SubRows (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.subRows + columnConfig.subRow`})}),`
`,(0,d.jsx)(t.p,{children:`Иерархичное отображение данных с вложенными строками. Поддерживает произвольную глубину вложенности.`}),`
`,(0,d.jsx)(t.p,{children:`Конфигурация состоит из двух частей:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`tableConfig.subRows`})}),` — дерево данных: функция получения дочерних строк, ключ строки, состояние раскрытия`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`columnConfig[].subRow`})}),` — отображение на уровне колонки: маппинг ключей, рендер ячеек, стрелка раскрытия`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`tableconfigsubrows`,children:`tableConfig.subRows`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`getSubRows`})}),` `,(0,d.jsx)(t.code,{children:`(row) => RowType[] | undefined`}),` — функция получения дочерних строк`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`rowKeyGetter`})}),` `,(0,d.jsx)(t.code,{children:`(row) => RowIdType`}),` — уникальный ключ строки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`expandedIdsState`})}),` `,(0,d.jsx)(t.code,{children:`[Set, setter]`}),` — внешний стейт развёрнутых строк (опционально, иначе внутренний useState)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`columnconfigsubrow`,children:`columnConfig.subRow`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`isColumnWithArrow`})}),` `,(0,d.jsx)(t.code,{children:`boolean | ((props) => boolean)`}),` — стрелка раскрытия в этой колонке (default: `,(0,d.jsx)(t.code,{children:`false`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`hideHeaderExpandAllArrow`})}),` `,(0,d.jsx)(t.code,{children:`boolean`}),` — скрыть кнопку «развернуть все» в header (default: `,(0,d.jsx)(t.code,{children:`false`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`parentKeyAsDefault`})}),` `,(0,d.jsx)(t.code,{children:`boolean`}),` — использовать ключ родителя как fallback (default: `,(0,d.jsx)(t.code,{children:`false`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`keyOfColumnInSubRow`})}),` `,(0,d.jsx)(t.code,{children:`string | number | ((lvl) => string | number)`}),` — маппинг ключей колонок для каждого уровня`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`contentFormat`})}),` `,(0,d.jsx)(t.code,{children:`ContentFormat`}),` — формат содержимого подстрок`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`renderSubRowCell`})}),` `,(0,d.jsx)(t.code,{children:`RenderSubRowCell`}),` — кастомный рендер ячеек подстрок`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`ленивая-подгрузка-детей-показать-ещё`,children:`Ленивая подгрузка детей («Показать ещё»)`}),`
`,(0,d.jsx)(t.p,{children:`Когда детей у группы много и грузить их все сразу нельзя, подгрузка собирается из штатных возможностей без доработок ядра:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`getSubRows`}),` возвращает загруженных детей плюс одну служебную строку `,(0,d.jsx)(t.code,{children:`loadMore`}),` в конце`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`mergeCells.mergedCellsRegions`}),` объединяет служебную строку на все колонки (регион задан ключом строки, у свёрнутой группы он не рисуется)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`renderSubRowCell`}),` для служебной строки возвращает `,(0,d.jsx)(t.code,{children:`Canvas.Container`}),` со ссылкой «Показать ещё N» (кликабельный контейнер с `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),`) и счётчиком «Показано X из Y»; по клику потребитель догружает порцию и пересобирает `,(0,d.jsx)(t.code,{children:`subRows`})]}),`
`,(0,d.jsxs)(t.li,{children:[`фон строки задаётся через `,(0,d.jsx)(t.code,{children:`themeOverride`})]}),`
`,(0,d.jsxs)(t.li,{children:[`в стори включён чистый вид (`,(0,d.jsx)(t.code,{children:`appearance: { variant: 'clean' }`}),`), колонки растягиваются на всю ширину`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Пример — стори «Ленивая подгрузка детей группы».`}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-subrows-api--docs`,children:`SubRows API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};