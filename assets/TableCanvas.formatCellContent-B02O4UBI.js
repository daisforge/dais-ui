import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./TableCanvas.formatCellContent.stories-CzRGdC2A.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`formatcellcontent-tablecanvas`,children:`FormatCellContent (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`columnConfig.contentFormat`})}),`
`,(0,d.jsxs)(t.p,{children:[`Параметр `,(0,d.jsx)(t.code,{children:`contentFormat`}),` позволяет гибко настраивать отображение данных в ячейках таблицы. Поддерживается как на уровне колонки, так и для subRow (дочерних строк).`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Числовое форматирование с настройкой разделителей, локали, дробной части`}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомное форматирование через `,(0,d.jsx)(t.code,{children:`customFormat`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Выравнивание содержимого (`,(0,d.jsx)(t.code,{children:`alignContent`}),`: `,(0,d.jsx)(t.code,{children:`'left' | 'center' | 'right'`}),`); только выравнивание, без форматирования — `,(0,d.jsx)(t.code,{children:`contentFormat: { alignContent: 'center' }`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Приоритет формата: `,(0,d.jsx)(t.code,{children:`subRow.contentFormat`}),` → родительский `,(0,d.jsx)(t.code,{children:`contentFormat`}),` → `,(0,d.jsx)(t.code,{children:`column.contentFormat`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Если используется `,(0,d.jsx)(t.code,{children:`renderCell`}),` или `,(0,d.jsx)(t.code,{children:`renderSubRowCell`}),`, кастомное форматирование не применяется`]}),`
`,(0,d.jsxs)(t.li,{children:[`При редактировании с `,(0,d.jsx)(t.code,{children:`component: inputNumber`}),` параметры сепараторов и min/max дробной части берутся из `,(0,d.jsx)(t.code,{children:`contentFormat`})]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-formatcellcontent-api--docs`,children:`FormatCellContent API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};