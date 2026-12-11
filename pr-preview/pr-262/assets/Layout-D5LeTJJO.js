import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-B2cKVrXo.js";import{Tn as a,wn as o}from"./vendor-B0eZlUT-.js";import{n as s,t as c}from"./Layout.stories-CnUt6Q4-.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`layout`,children:`Layout`}),`
`,(0,d.jsx)(t.p,{children:`Компонент сетки страницы с поддержкой одноколоночных и многоколоночных макетов.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`9 вариантов раскладки: `,(0,d.jsx)(t.code,{children:`V1_1`}),` (одна колонка), `,(0,d.jsx)(t.code,{children:`V2_1`}),`/`,(0,d.jsx)(t.code,{children:`V2_2`}),` (две колонки), `,(0,d.jsx)(t.code,{children:`V3_1`}),`/`,(0,d.jsx)(t.code,{children:`V3_2`}),`/`,(0,d.jsx)(t.code,{children:`V3_3`}),` (асимметричные), `,(0,d.jsx)(t.code,{children:`V4_1`}),`/`,(0,d.jsx)(t.code,{children:`V4_2`}),` (равные колонки), `,(0,d.jsx)(t.code,{children:`V5_1`}),` (фиксированная + центрированная)`]}),`
`,(0,d.jsx)(t.li,{children:`Адаптивное поведение на разных устройствах`}),`
`,(0,d.jsx)(t.li,{children:`Кастомизация отступов через отдельные пропсы margin/padding`}),`
`,(0,d.jsx)(t.li,{children:`Гибкое управление через CSS-переменные и классы`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`доступные-варианты-раскладки`,children:`Доступные варианты раскладки`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V1_1`}),` — одноколоночная`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V2_1`}),` — две колонки (основная слева)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V2_2`}),` — две колонки (основная справа)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V3_1`}),` — очень широкая колонка слева`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V3_2`}),` — очень широкая колонка справа`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V3_3`}),` — три колонки (центр шире)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V4_1`}),` — две равные колонки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V4_2`}),` — три равные колонки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`V5_1`}),` — фиксированная левая + центрированная`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`css-переменные`,children:`CSS-переменные`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--layout-margin-horizontal`}),` — горизонтальные отступы (по умолчанию: auto)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--layout-margin-vertical`}),` — вертикальные отступы (зависит от breakpoint)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--layout-gutter`}),` — расстояние между колонками (зависит от breakpoint)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--layout-header-height`}),` — высота хедера (auto)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--layout-max-width`}),` — максимальная ширина (1856px)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`--layout-grid-template-columns`}),` — шаблон колонок`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`При передаче строки в проп `,(0,d.jsx)(t.code,{children:`classes`}),` она применяется к корневому элементу; для точечной стилизации передайте объект `,(0,d.jsx)(t.code,{children:`LayoutClasses`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Встроенные CSS-классы: `,(0,d.jsx)(t.code,{children:`layout__root`}),`, `,(0,d.jsx)(t.code,{children:`layout__header`}),`, `,(0,d.jsx)(t.code,{children:`layout__main`}),`, `,(0,d.jsx)(t.code,{children:`layout__item`}),`, `,(0,d.jsx)(t.code,{children:`layout__centeredItem`}),` (для V5_1)`]}),`
`,(0,d.jsx)(t.li,{children:`Адаптивные отступы и гаттеры автоматически меняются по брейкпоинтам`}),`
`,(0,d.jsx)(t.li,{children:`Максимальная ширина по умолчанию — 1856px`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-layout-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};