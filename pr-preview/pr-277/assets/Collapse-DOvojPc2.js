import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./Collapse.stories-D6IzXLkg.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`collapse`,children:`Collapse`}),`
`,(0,d.jsx)(t.p,{children:`Компонент анимированного сворачивания/разворачивания контента. Поддерживает вертикальную и горизонтальную ориентацию, настраиваемую длительность и тип анимации.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Анимация open/close с настраиваемой длительностью и easing`}),`
`,(0,d.jsx)(t.li,{children:`Вертикальная и горизонтальная ориентация`}),`
`,(0,d.jsxs)(t.li,{children:[`Возможность размонтирования контента при закрытии (`,(0,d.jsx)(t.code,{children:`unMountOnClose`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Настраиваемые размеры в открытом и закрытом состоянии`}),`
`,(0,d.jsxs)(t.li,{children:[`Классы и инлайн-стили внешнего и внутреннего контейнеров (`,(0,d.jsx)(t.code,{children:`containerClassName`}),`, `,(0,d.jsx)(t.code,{children:`containerStyle`}),`, `,(0,d.jsx)(t.code,{children:`contentClassName`}),`, `,(0,d.jsx)(t.code,{children:`contentStyle`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Пропс `,(0,d.jsx)(t.code,{children:`animation`}),` может быть строкой (одинаковая анимация для open/close) или объектом `,(0,d.jsx)(t.code,{children:`{ open, close }`}),` для разных анимаций`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`containerClassName`}),` и `,(0,d.jsx)(t.code,{children:`containerStyle`}),` попадают на внешний контейнер (`,(0,d.jsx)(t.code,{children:`.ext-container`}),`), размер которого анимируется; `,(0,d.jsx)(t.code,{children:`contentClassName`}),` и `,(0,d.jsx)(t.code,{children:`contentStyle`}),` — на внутренний (`,(0,d.jsx)(t.code,{children:`.int-container`}),`) с контентом. В открытом состоянии у контейнеров есть атрибут `,(0,d.jsx)(t.code,{children:`data-opened`}),`: стили открытого состояния — селектор `,(0,d.jsx)(t.code,{children:`.your-class[data-opened]`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Пропсы `,(0,d.jsx)(t.code,{children:`extContainerCss`}),` и `,(0,d.jsx)(t.code,{children:`intContainerCss`}),` (`,(0,d.jsx)(t.code,{children:`always`}),` — стили в любом состоянии, `,(0,d.jsx)(t.code,{children:`onOpen`}),` — только при открытии) устарели: используйте `,(0,d.jsx)(t.code,{children:`containerClassName`}),`/`,(0,d.jsx)(t.code,{children:`containerStyle`}),` и `,(0,d.jsx)(t.code,{children:`contentClassName`}),`/`,(0,d.jsx)(t.code,{children:`contentStyle`}),`. Будут удалены в следующей major-версии`]}),`
`,(0,d.jsxs)(t.li,{children:[`По умолчанию контент остаётся в DOM при закрытии. Для размонтирования используйте `,(0,d.jsx)(t.code,{children:`unMountOnClose`})]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-collapse-api--docs`,children:`Collapse API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};