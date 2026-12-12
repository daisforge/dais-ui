import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-CawI_JBT.js";import{Tn as a,wn as o}from"./vendor-lZ3xMhBi.js";import{n as s,t as c}from"./PopoverDF.stories-BSqFp210.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`popoverdf`,children:`PopoverDF`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`PopoverDF`}),` — локальная DF-обёртка над `,(0,d.jsx)(t.a,{href:`https://plasma.sberdevices.ru/sdds-finai/beta/popover/`,rel:`nofollow`,children:`PopoverBeta`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`крестик закрытия живёт в `,(0,d.jsx)(t.code,{children:`PopoverDF.Header`})]}),`
`,(0,d.jsxs)(t.li,{children:[`доступны `,(0,d.jsx)(t.code,{children:`PopoverDF.Header`}),`, `,(0,d.jsx)(t.code,{children:`PopoverDF.Body`}),`, `,(0,d.jsx)(t.code,{children:`PopoverDF.Footer`})]}),`
`,(0,d.jsxs)(t.li,{children:[`доступны размеры `,(0,d.jsx)(t.code,{children:`size="m" | "s"`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`hasTail`}),` можно отключить через `,(0,d.jsx)(t.code,{children:`hasTail={false}`})]}),`
`,(0,d.jsxs)(t.li,{children:[`при `,(0,d.jsx)(t.code,{children:`resizable`}),` иконка ресайза автоматически подстраивается под `,(0,d.jsx)(t.code,{children:`placement`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`PopoverDF.Header; // Шапка
PopoverDF.Body; // Контент
PopoverDF.Footer; // Футер
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`если нужен крестик, используйте `,(0,d.jsx)(t.code,{children:`PopoverDF.Header`}),`; закрытие привязано к нему`]}),`
`,(0,d.jsxs)(t.li,{children:[`для кастомного блока в шапке используйте `,(0,d.jsx)(t.code,{children:`bottomBlock`})]}),`
`,(0,d.jsxs)(t.li,{children:[`если нужен только контент без шапки и футера, можно оставить только `,(0,d.jsx)(t.code,{children:`PopoverDF.Body`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`resizable`}),` можно передавать как `,(0,d.jsx)(t.code,{children:`true`}),` или как объект конфигурации; по умолчанию `,(0,d.jsx)(t.code,{children:`PopoverDF`}),` использует свою resize-иконку с учётом `,(0,d.jsx)(t.code,{children:`iconSize`}),`, но пользовательские `,(0,d.jsx)(t.code,{children:`icons`}),` переопределяют её`]}),`
`,(0,d.jsxs)(t.li,{children:[`для ручной смены угла ресайза используйте нативный `,(0,d.jsx)(t.code,{children:`resizable.directions`}),`, например `,(0,d.jsx)(t.code,{children:`directions: ['bottom-right']`})]}),`
`,(0,d.jsxs)(t.li,{children:[`если `,(0,d.jsx)(t.code,{children:`hiddenIcons`}),` не передан, `,(0,d.jsx)(t.code,{children:`PopoverDF`}),` автоматически скрывает угловые иконки, которые не входят в `,(0,d.jsx)(t.code,{children:`directions`}),`; для нестандартной видимости передайте `,(0,d.jsx)(t.code,{children:`hiddenIcons`}),` явно`]}),`
`,(0,d.jsxs)(t.li,{children:[`в режиме `,(0,d.jsx)(t.code,{children:`resizable`}),` стартовый размер задаётся через `,(0,d.jsx)(t.code,{children:`resizable.defaultSize`}),`; фиксированный `,(0,d.jsx)(t.code,{children:`style.width`}),` на `,(0,d.jsx)(t.code,{children:`PopoverDF`}),` может разъехать видимый popover и resize-контейнер`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`target`}),` обязателен: `,(0,d.jsx)(t.code,{children:`PopoverDF`}),` всегда позиционируется относительно target-элемента`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`кастомный-target`,children:`Кастомный target`}),`
`,(0,d.jsxs)(t.p,{children:[`Если в `,(0,d.jsx)(t.code,{children:`target`}),` передаётся кастомный компонент, он должен поддерживать `,(0,d.jsx)(t.code,{children:`ref`}),` и пробрасывать его на реальный DOM-элемент. `,(0,d.jsx)(t.code,{children:`PopoverDF`}),` использует этот `,(0,d.jsx)(t.code,{children:`ref`}),` для позиционирования. Полный рабочий пример доступен в story «Кастомный target».`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов и compound-пропсов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-popoverdf-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};