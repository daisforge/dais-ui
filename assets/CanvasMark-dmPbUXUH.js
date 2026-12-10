import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./CanvasMark.stories-DPuBaL1G.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`canvasmark`,children:`Canvas.Mark`}),`
`,(0,d.jsxs)(t.p,{children:[`Подсветка фрагмента текста внутри `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),`, `,(0,d.jsx)(t.code,{children:`Canvas.Link`}),` или `,(0,d.jsx)(t.code,{children:`Canvas.Badge`}),`: цветная пластина под частью строки.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Работает только внутри `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),`, `,(0,d.jsx)(t.code,{children:`Canvas.Link`}),` и `,(0,d.jsx)(t.code,{children:`Canvas.Badge`}),`, отдельно не используется`]}),`
`,(0,d.jsxs)(t.li,{children:[`Подсветка идёт по исходному тексту, поэтому корректно ложится на строки переноса (`,(0,d.jsx)(t.code,{children:`wordWrap`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Фрагмент, разорванный переносом, получает отдельную пластину на каждой строке`}),`
`,(0,d.jsxs)(t.li,{children:[`Несколько фрагментов в одном тексте — несколько `,(0,d.jsx)(t.code,{children:`Canvas.Mark`})]}),`
`,(0,d.jsx)(t.li,{children:`Если последняя видимая строка обрезана многоточием, пластина обрезается по ширине`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`использование`,children:`Использование`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Text wordWrap>
  до <Canvas.Mark color="#ffe27a">фрагмент</Canvas.Mark> после
</Canvas.Text>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Выделяйте фрагмент, оборачивая его в `,(0,d.jsx)(t.code,{children:`Canvas.Mark`}),`. Остальной текст остаётся обычными строками.`]}),`
`,(0,d.jsx)(t.p,{children:`В ссылке и бейдже — так же:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Link onClick={openReport}>
  <Canvas.Mark color="#ffe27a">Откр</Canvas.Mark>ыть свод
</Canvas.Link>

<Canvas.Badge>
  Трайб «<Canvas.Mark color="#ffe27a">Диджитал</Canvas.Mark> вкладов»
</Canvas.Badge>
`})}),`
`,(0,d.jsx)(t.p,{children:`Пример с поиском по тексту ссылок и бейджей — сторис «В ссылках и бейджах».`}),`
`,(0,d.jsx)(t.h2,{id:`высота-строки`,children:`Высота строки`}),`
`,(0,d.jsxs)(t.p,{children:[`Подсветка не меняет размеры текста. Чтобы строка таблицы вмещала перенесённый текст, задайте `,(0,d.jsx)(t.code,{children:`tableConfig.rowHeight: 'auto'`}),` — см. `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-rowheight--docs`,children:`RowHeight`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-canvaselements-canvasmark-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};