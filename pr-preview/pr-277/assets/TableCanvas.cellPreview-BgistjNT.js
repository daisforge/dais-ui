import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./TableCanvas.cellPreview.stories-DkFO2als.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`cell-preview-rendercellpreview`,children:`Cell Preview (renderCellPreview)`}),`
`,(0,d.jsxs)(t.p,{children:[`Опциональное поле колоночного конфига (`,(0,d.jsx)(t.code,{children:`columnConfig.renderCellPreview`}),`). Управляет overlay при двойном клике на readonly-ячейку.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Три режима: `,(0,d.jsx)(t.code,{children:`'none'`}),` (отключить превью), `,(0,d.jsx)(t.code,{children:`'cellEditorAsPreview'`}),` (стандартный текстовый), функция (кастомный рендер)`]}),`
`,(0,d.jsx)(t.li,{children:`Работает как для canvas-ячеек (Badge, Icon, кнопки), так и для текстовых`}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомная функция получает полный контекст ячейки: `,(0,d.jsx)(t.code,{children:`row`}),`, `,(0,d.jsx)(t.code,{children:`column`}),`, `,(0,d.jsx)(t.code,{children:`theme`}),`, `,(0,d.jsx)(t.code,{children:`cellWidth`}),`, `,(0,d.jsx)(t.code,{children:`cellHeight`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Полный контроль над содержимым overlay — функция возвращает `,(0,d.jsx)(t.code,{children:`ReactNode`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`По умолчанию (поле не задано) — текстовые ячейки показывают стандартный превью, canvas-ячейки — ничего`}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'none'`}),` — явно отключает превью, в том числе стандартный текстовый`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`'cellEditorAsPreview'`}),` — включает стандартный текстовый превью (`,(0,d.jsx)(t.code,{children:`CellEditorTextArea`}),` с `,(0,d.jsx)(t.code,{children:`readOnly`}),`). Полезно для canvas-ячеек, которым нужен текстовый overlay`]}),`
`,(0,d.jsxs)(t.li,{children:[`Для текстового отображения рекомендуется `,(0,d.jsx)(t.code,{children:`CellEditorTextArea`}),` с активированным `,(0,d.jsx)(t.code,{children:`readOnly`}),` — этот компонент используется по умолчанию для отображения текста в ячейках`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`theme`}),` из аргумента можно использовать для стилизации (padding, цвета)`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-cell-preview-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};