import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DOizNLf3.js";import{Tn as a,wn as o}from"./vendor-B45Q1Yhn.js";import{n as s,t as c}from"./TableCanvas.highlightActiveTypeSplitView.stories-BS1Dx7na.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`highlightactivetype--splitview`,children:`HighlightActiveType + SplitView`}),`
`,(0,d.jsxs)(t.p,{children:[`Подсвеченная строка (`,(0,d.jsx)(t.code,{children:`highlightActiveType='row'`}),`) выступает источником «открытой»
строки: по клику она открывается в боковой панели `,(0,d.jsx)(t.code,{children:`SplitView`}),`, при закрытии панели
подсветка гаснет. Пример — на древовидной таблице (блок → трайб → продукт).`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Источник — подсветка, а не чекбоксы.`}),` Открытую строку определяет
`,(0,d.jsx)(t.code,{children:`highlightActiveType`}),`, а не `,(0,d.jsx)(t.code,{children:`tableConfig.selecting`}),`. Это разные оси: можно
одновременно иметь чекбоксы и открывать в панели именно подсвеченную строку.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Двусторонняя связь через controlled-стейт.`}),` `,(0,d.jsx)(t.code,{children:`tableConfig.highlightActiveRow.state`}),`
— внешний `,(0,d.jsx)(t.code,{children:`useState`}),`. Клик по строке вызывает сеттер (панель открывается),
закрытие панели вызывает `,(0,d.jsx)(t.code,{children:`setActiveRow(undefined)`}),` (подсветка гаснет).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Открытость панели = наличие подсветки:`}),` `,(0,d.jsx)(t.code,{children:`sidebar.isOpened = activeRow !== undefined`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`Объект строки — из `,(0,d.jsx)(t.code,{children:`highlightActiveRow.onChange`}),`.`]}),` Колбэк отдаёт и флэт-индекс,
и сам узел дерева (`,(0,d.jsx)(t.code,{children:`row`}),`) — таблица резолвит его по индексу сама. Отдельный
`,(0,d.jsx)(t.code,{children:`onCellClicked`}),` не нужен.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Навигация стрелками не меняет открытую строку.`}),` Подсветка обновляется только
на клик мышью — стрелки двигают выделение ячеек, но открытая в панели строка
«залипает» до следующего клика.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Дерево.`}),` Узел может быть блоком, трайбом или продуктом — карточка в панели
строит заголовок и поля по уровню узла. Уровень в примере выводится из данных
(`,(0,d.jsx)(t.code,{children:`id`}),`/`,(0,d.jsx)(t.code,{children:`subRows`}),`); в реальном приложении он обычно есть в доменной модели.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Что гасит подсветку — то закрывает панель.`}),` Клик по шапке колонки, по
нумерации строк или select-all сбрасывают `,(0,d.jsx)(t.code,{children:`highlightActiveRow`}),` → панель
закрывается. Если панель должна жить до явного закрытия — заведите отдельный
`,(0,d.jsx)(t.code,{children:`panelOpen`}),`-стейт вместо привязки к `,(0,d.jsx)(t.code,{children:`activeRow`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Флэт-индекс резолвит таблица.`}),` `,(0,d.jsx)(t.code,{children:`highlightActiveRow`}),` — индекс во флэт-строках
(с учётом раскрытых subRows). `,(0,d.jsx)(t.code,{children:`highlightActiveRow.onChange`}),` отдаёт по этому
индексу готовый объект строки, поэтому маппить индекс→узел вручную не нужно.`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о подсветке и `,(0,d.jsx)(t.code,{children:`highlightActiveRow`}),` — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-highlightactivetype-api--docs`,children:`HighlightActiveType API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};