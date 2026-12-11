import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./Table.sidebar.stories-DbHCPe4z.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`tablesidebar`,children:`TableSidebar`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Правая боковая панель таблицы`}),`
`,(0,d.jsx)(t.li,{children:`Кастомные tabs и стандартные tabs таблицы`}),`
`,(0,d.jsx)(t.li,{children:`Интеграция с controlBlock и настройками фич`}),`
`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.sidebarConfig`})}),`
`,(0,d.jsx)(t.p,{children:`Компонент Table предоставляет гибкую настройку сайдбара с вкладками,
позволяя добавлять новые.`}),`
`,(0,d.jsx)(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,(0,d.jsx)(t.h3,{id:`гибкая-настройка-вкладок`,children:`Гибкая настройка вкладок`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Добавление пользовательских вкладок`}),`
`,(0,d.jsx)(t.li,{children:`Настройка порядка отображения`}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`стандартные-вкладки`,children:`Стандартные вкладки`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Настройка колонок`}),` (`,(0,d.jsx)(t.code,{children:`columns`}),`)`]}),`
`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Управление видимостью, порядком и закреплением колонок`}),`
`]}),`
`,(0,d.jsxs)(t.ol,{start:`2`,children:[`
`,(0,d.jsx)(t.li,{children:(0,d.jsx)(t.strong,{children:`Настройки таблицы`})}),`
`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Управление итоговыми строками, выбором строк, инструментами в строках + кастомные фичи, которые не помещаются в ControlBlock`}),`
`]}),`
`,(0,d.jsxs)(t.ol,{start:`3`,children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Фильтры`}),` (`,(0,d.jsx)(t.code,{children:`filtering`}),`)`]}),`
`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Управление фильтрацией данных`}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`управление-состоянием-сайдбара`,children:`Управление состоянием сайдбара`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию сайдбар закрыт (uncontrolled). Стартовое и внешнее состояние настраивается через `,(0,d.jsx)(t.code,{children:`sidebarConfig`}),`:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`defaultOpen`}),` — сайдбар открыт сразу при первом рендере.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`defaultActiveTabId`}),` — какая вкладка выбрана по умолчанию. Актуально при открытом сайдбаре; если id не найден или у вкладки `,(0,d.jsx)(t.code,{children:`showInSidebar=false`}),`, берётся первая доступная.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`openState`}),` — внешний контроль открытия/закрытия (`,(0,d.jsx)(t.code,{children:`[boolean, setter]`}),`). Если передан, `,(0,d.jsx)(t.code,{children:`defaultOpen`}),` игнорируется.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`activeTabState`}),` — внешний контроль активной вкладки (`,(0,d.jsx)(t.code,{children:`[string | null, setter]`}),`). Позволяет, например, открыть нужную вкладку по кнопке над таблицей. Если передан, `,(0,d.jsx)(t.code,{children:`defaultActiveTabId`}),` игнорируется.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onActiveTabChange`}),` — колбэк смены активной вкладки. Вызывается и в uncontrolled-режиме; при закрытии сайдбара приходит `,(0,d.jsx)(t.code,{children:`null`}),`.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Активная вкладка имеет смысл только при открытом сайдбаре — при закрытии она сбрасывается в `,(0,d.jsx)(t.code,{children:`null`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов - в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-sidebar-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};