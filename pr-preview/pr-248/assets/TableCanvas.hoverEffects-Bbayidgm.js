import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BmjT8g3F.js";import{Tn as a,wn as o}from"./vendor-DNEARJQY.js";import{n as s,t as c}from"./TableCanvas.hoverEffects.stories-BCWgAlOa.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`hover-effects`,children:`Hover Effects`}),`
`,(0,d.jsxs)(t.p,{children:[`Эффекты при наведении — единый расширяемый конфиг `,(0,d.jsx)(t.code,{children:`tableConfig.hoverEffects`}),`.
Сейчас поддерживается `,(0,d.jsx)(t.strong,{children:`подсветка строки под курсором`}),` (`,(0,d.jsx)(t.code,{children:`row`}),`). Чисто визуальная
фича, по умолчанию `,(0,d.jsx)(t.strong,{children:`включена`}),` (цвета из темы). В будущем в этом же объекте
появятся hover по ячейке и т.д.`]}),`
`,(0,d.jsx)(t.h2,{id:`как-выключить`,children:`Как выключить`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{ hoverEffects: { row: false } }}
`})}),`
`,(0,d.jsx)(t.h2,{id:`цвета-уровень-темы`,children:`Цвета (уровень темы)`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`data-ячейки`}),` hovered-строки — серый `,(0,d.jsx)(t.code,{children:`bgRowHovered`}),`;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`служебные колонки`}),` (нумерация / чекбокс / инструменты строк) hovered-строки
не сереют — темнеют голубым `,(0,d.jsx)(t.code,{children:`bgServiceRowHovered`}),`, тем же цветом, что
сервис-зона при селектинге;`]}),`
`,(0,d.jsxs)(t.li,{children:[`строка, `,(0,d.jsx)(t.strong,{children:`отмеченная чекбоксом`}),` (`,(0,d.jsx)(t.code,{children:`selecting`}),`), под курсором темнеет целиком —
`,(0,d.jsx)(t.code,{children:`bgSelectedRowHovered`}),` (как hover шапки), вместо серого.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`приоритеты-слоёв-важно`,children:`Приоритеты слоёв (важно)`}),`
`,(0,d.jsxs)(t.p,{children:[`Hover — `,(0,d.jsx)(t.strong,{children:`самый нижний визуальный слой`}),`, он не конкурирует с выделением:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`выделение ячеек/строк/колонок (`,(0,d.jsx)(t.code,{children:`cellsSelection`}),`) и «залипшая» активная строка
(`,(0,d.jsx)(t.code,{children:`highlightActiveType='row'`}),`) рисуются `,(0,d.jsx)(t.strong,{children:`поверх`}),` и перекрывают hover;`]}),`
`,(0,d.jsx)(t.li,{children:`после сброса выделения hover под курсором снова виден;`}),`
`,(0,d.jsx)(t.li,{children:`summary-строки hover не получают.`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Работает по всей строке: hover срабатывает над любой ячейкой строки,
включая нумерацию и чекбокс.`}),`
`,(0,d.jsx)(t.li,{children:`Уход мыши с таблицы (или на шапку/групп-хедер) сбрасывает подсветку.`}),`
`,(0,d.jsxs)(t.li,{children:[`Не требует `,(0,d.jsx)(t.code,{children:`themeOverride`}),` и не влияет на copy/paste и прочую логику
выделения — ось полностью независимая. Не путать с `,(0,d.jsx)(t.code,{children:`highlightActiveType`}),` —
тот подсвечивает строку по `,(0,d.jsx)(t.strong,{children:`клику`}),` («залипает»), hover — по наведению.`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-hovereffects-api--docs`,children:`HoverEffects API`})]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Внутреннее устройство и почему такие приоритеты — в доке
`,(0,d.jsx)(t.code,{children:`packages/ui-kit/src/components/TableCanvas/docs/SelectionAndHighlighting.md`}),`,
раздел 7.`]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};