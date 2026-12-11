import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DHdhyKob.js";import{Tn as a,wn as o}from"./vendor-BDnjTwVb.js";import{n as s,t as c}from"./CanvasLink.stories-Cuf91uqj.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`canvaslink`,children:`Canvas.Link`}),`
`,(0,d.jsxs)(t.p,{children:[`Ссылка с навигацией и underline внутри canvas-ячейки `,(0,d.jsx)(t.code,{children:`TableCanvas`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Несколько вариантов `,(0,d.jsx)(t.code,{children:`view`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`view="clear"`}),` использует цвета `,(0,d.jsx)(t.code,{children:`default`}),` как fallback — canvas не поддерживает `,(0,d.jsx)(t.code,{children:`inherit`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Поддержка `,(0,d.jsx)(t.code,{children:`href`}),`, `,(0,d.jsx)(t.code,{children:`target`}),`, `,(0,d.jsx)(t.code,{children:`disabled`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Наследует текстовые свойства от `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),`: `,(0,d.jsx)(t.code,{children:`wordWrap`}),`, `,(0,d.jsx)(t.code,{children:`overflow`}),`, `,(0,d.jsx)(t.code,{children:`textOverflow`}),`, `,(0,d.jsx)(t.code,{children:`ellipsis`}),`, `,(0,d.jsx)(t.code,{children:`maxLines`}),`, `,(0,d.jsx)(t.code,{children:`autoTooltip`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`перехват-навигации`,children:`Перехват навигации`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию `,(0,d.jsx)(t.code,{children:`Canvas.Link`}),` выполняет навигацию по `,(0,d.jsx)(t.code,{children:`href`}),` после вызова `,(0,d.jsx)(t.code,{children:`onClick`}),`.
Для отмены навигации вызовите `,(0,d.jsx)(t.code,{children:`event.preventDefault()`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Link
  view="accent"
  href="/some-page"
  onClick={(event) => {
    event.preventDefault();
    openModal(row.id);
  }}
>
  Открыть
</Canvas.Link>
`})}),`
`,(0,d.jsx)(t.h2,{id:`многострочный-режим`,children:`Многострочный режим`}),`
`,(0,d.jsxs)(t.p,{children:[`Перенос включается явно через `,(0,d.jsx)(t.code,{children:`wordWrap`}),`. Каждая видимая строка подчёркивается по длине её текста.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Container direction="row" alignItems="center" padding={8}>
  <Canvas.Link
    href="/details"
    wordWrap
    maxLines={2}
    overflow="hidden"
    textOverflow="ellipsis"
    autoTooltip
    style={{ flexGrow: 1 }}
  >
    Длинное название документа с переносом на несколько строк
  </Canvas.Link>
</Canvas.Container>
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`maxLines`}),` ограничивает количество строк при `,(0,d.jsx)(t.code,{children:`wordWrap`}),` и `,(0,d.jsx)(t.code,{children:`overflow="hidden"`}),`. `,(0,d.jsx)(t.code,{children:`maxLines={1}`}),` сохраняет однострочное подчёркивание и ellipsis. `,(0,d.jsx)(t.code,{children:`autoTooltip`}),` показывает полный текст при обрезке в многоточие.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Высота строки таблицы не увеличивается автоматически: задайте `,(0,d.jsx)(t.code,{children:`tableConfig.rowHeight`}),` с запасом под текст и padding, например `,(0,d.jsx)(t.code,{children:`72`}),` для двух строк. Область клика остаётся прямоугольником всего блока ссылки.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-canvaselements-canvaslink-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};