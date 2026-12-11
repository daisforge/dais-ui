import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./TableCanvas.appearance.stories-BfchTkm3.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`appearance-tablecanvas`,children:`Appearance (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.appearance`})}),`
`,(0,d.jsx)(t.p,{children:`Готовые варианты внешнего вида таблицы: «чистый» вид и зебра.`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    appearance: { variant: 'clean', zebra: true },
  }}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Все поля необязательные. Без `,(0,d.jsx)(t.code,{children:`appearance`}),` таблица выглядит как обычно:
`,(0,d.jsx)(t.code,{children:`variant`}),` по умолчанию `,(0,d.jsx)(t.code,{children:`'default'`}),`, `,(0,d.jsx)(t.code,{children:`zebra`}),` по умолчанию `,(0,d.jsx)(t.code,{children:`false`}),`.`]}),`
`,(0,d.jsxs)(t.h2,{id:`чистый-вид--variant-clean`,children:[`Чистый вид — `,(0,d.jsx)(t.code,{children:`variant: 'clean'`})]}),`
`,(0,d.jsx)(t.p,{children:`Таблица без линий сетки и внешних рамок. Шапка на белом фоне с серым текстом.
Остальное выглядит как в обычном виде.`}),`
`,(0,d.jsxs)(t.h2,{id:`зебра--zebra-true`,children:[`Зебра — `,(0,d.jsx)(t.code,{children:`zebra: true`})]}),`
`,(0,d.jsx)(t.p,{children:`Строки через одну окрашены серым. Работает в любом варианте, по умолчанию
выключена.`}),`
`,(0,d.jsx)(t.h2,{id:`как-чистый-вид-работает-с-другими-настройками`,children:`Как чистый вид работает с другими настройками`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`borders`})}),` — линии сетки выключены. Если нужно вернуть отдельные линии,
задайте их в `,(0,d.jsx)(t.code,{children:`borders`}),` явно.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Наведение и выделение`}),` работают как обычно. Нумерация и чекбоксы
подсвечиваются вместе со строкой.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Отмеченные и выбранные строки`}),` красятся своим цветом, в том числе поверх
зебры.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Итоговые строки`}),` остаются голубыми, как в обычном виде. Зебра на них не
распространяется.`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Типы — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-appearance-api--docs`,children:`Appearance API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};