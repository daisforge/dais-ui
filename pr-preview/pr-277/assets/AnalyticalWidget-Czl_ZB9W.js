import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./AnalyticalWidget.stories-D568iMi2.js";import{n as l,t as u}from"./AnalyticalWidgetInfoAboutAdaptive-V3od7xo-.js";function d(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(n,{of:c,name:`Docs`}),`
`,(0,p.jsx)(t.h1,{id:`analyticalwidget`,children:`AnalyticalWidget`}),`
`,(0,p.jsx)(t.p,{children:`Аналитический виджет с адаптивным поведением и слотами для контента.`}),`
`,(0,p.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[`Три размера (`,(0,p.jsx)(t.code,{children:`L`}),`, `,(0,p.jsx)(t.code,{children:`M`}),`, `,(0,p.jsx)(t.code,{children:`S`}),`) с разными параметрами высоты, ширины, border-radius и padding`]}),`
`,(0,p.jsxs)(t.li,{children:[`Слоты: `,(0,p.jsx)(t.code,{children:`headerSlot`}),`, `,(0,p.jsx)(t.code,{children:`topSlot`}),`, `,(0,p.jsx)(t.code,{children:`middleSlot`}),` (только для `,(0,p.jsx)(t.code,{children:`L`}),`), `,(0,p.jsx)(t.code,{children:`contentSlot`})]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`middleSlot`}),` видим только при размере `,(0,p.jsx)(t.code,{children:`L`})]}),`
`,(0,p.jsxs)(t.li,{children:[`Прокрутка контентной области (`,(0,p.jsx)(t.code,{children:`scrollable`}),`)`]}),`
`,(0,p.jsxs)(t.li,{children:[`Кастомизация через `,(0,p.jsx)(t.code,{children:`classes`}),`, `,(0,p.jsx)(t.code,{children:`style`}),` и CSS-переменные; проп `,(0,p.jsx)(t.code,{children:`$css`}),` устарел (используйте `,(0,p.jsx)(t.code,{children:`classes.root`}),` или `,(0,p.jsx)(t.code,{children:`style`}),`) и будет удалён в следующей major-версии`]}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-ts`,children:`AnalyticalWidget.Header = AnalyticalWidgetHeader;
AnalyticalWidget.FilterIconButton = IconButtonFilter;
AnalyticalWidget.DotsIconButton = IconButtonDots;
AnalyticalWidget.Chips = AnalyticalWidgetChipsGroup;
`})}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`AnalyticalWidget.Header`}),` — шапка виджета с заголовком и слотами для действий`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`AnalyticalWidget.FilterIconButton`}),` — кнопка-иконка для фильтров (с поддержкой Dropdown). Поддерживает красный индикатор применения фильтров`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`AnalyticalWidget.DotsIconButton`}),` — кнопка-иконка для дополнительных действий (с поддержкой Dropdown)`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`AnalyticalWidget.Chips`}),` — чипы для отображения применённых фильтров`]}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`css-переменные`,children:`CSS-переменные`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`--analytical-widget-bg`}),` — фон всего виджета`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`--analytical-widget-padding`}),` — внутренние отступы контейнера`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`--analytical-widget-br`}),` — радиус скругления углов`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`--analytical-widget-min-height`}),` — минимальная высота контентной области`]}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[`Все параметры можно переопределить через CSS-переменные, нативные/кастомные классы компонента или проп `,(0,p.jsx)(t.code,{children:`style`}),` для основного контейнера. Объект `,(0,p.jsx)(t.code,{children:`analyticalWidgetClassNames`}),` доступен для импорта`]}),`
`,(0,p.jsxs)(t.li,{children:[`Кнопка троеточия вставляется через микрофронт другой командой — место под неё зарезервировано. В stories показан пример через `,(0,p.jsx)(t.code,{children:`position: absolute`})]}),`
`,(0,p.jsx)(t.li,{children:`Высота, ширина, border-radius, padding зависят от размера и имеют фиксированные значения`}),`
`]}),`
`,(0,p.jsx)(u,{}),`
`,(0,p.jsxs)(t.p,{children:[`Описание типов и compound-пропсов — в разделе `,(0,p.jsx)(t.a,{href:`/docs/layout-organisms-analyticalwidget-api--docs`,children:`API`}),`.`]}),`
`,(0,p.jsx)(r,{})]})}function f(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=t(),a(),i(),s(),l()})))()}m();export{f as default};