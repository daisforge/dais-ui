import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-CuDsc-c9.js";import{Tn as a,wn as o}from"./vendor-ByV3uNCx.js";import{n as s,t as c}from"./Table.pagination.stories-CcX40V46.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`table-pagination`,children:`Table Pagination`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.pagination`})}),`
`,(0,d.jsxs)(t.p,{children:[`Таблица поддерживает пагинацию. Для активации функционала в `,(0,d.jsx)(t.code,{children:`tableConfig`}),` заполняется `,(0,d.jsx)(t.code,{children:`pagination`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности-работы-с-пагинацией`,children:`Особенности работы с пагинацией`}),`
`,(0,d.jsx)(t.h3,{id:`отключение-дефолтной-сортировки-и-фильтрации`,children:`Отключение дефолтной сортировки и фильтрации`}),`
`,(0,d.jsxs)(t.p,{children:[`При активации `,(0,d.jsx)(t.code,{children:`pagination`}),` отключается дефолтная сортировка и фильтрация.
Нужно использовать версии данных фичей с ручным управлением. Например, для отправки на бэкенд выбранных фильтров и сортировки.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Причина:`}),` Предполагается, что если есть pagination, то в таблице представлен не весь объем данных,
по этой причине дефолтная сортировка и фильтрация не подходят и будут отображать некорректные данные.`]}),`
`,(0,d.jsx)(t.h3,{id:`адаптивные-slots`,children:`Адаптивные slots`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию ВЫКЛЮЧЕНА умная адаптация количества slots пагинации в зависимости от ширины контейнера таблицы и размера пагинации (`,(0,d.jsx)(t.code,{children:`size`}),`).`]}),`
`,(0,d.jsxs)(t.p,{children:[`Эту функциональность можно включить, установив `,(0,d.jsx)(t.code,{children:`responsiveSlots: true`}),`, тогда количество slots будет фиксированным (задавать `,(0,d.jsx)(t.code,{children:`slots`}),` в props не нужно), важно указать `,(0,d.jsx)(t.code,{children:`value`}),` как значение текущей выбранной страницы.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При достижении минимальной ширины контейнера, когда остается только 1 slot, автоматически отображаются навигационные стрелки в `,(0,d.jsx)(t.code,{children:`leftContent`}),` и `,(0,d.jsx)(t.code,{children:`rightContent`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`изменения-в-api-относительно-sdds-pagination`,children:`Изменения в API относительно SDDS Pagination`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`onChangePageValue`})}),` — добавлен параметр `,(0,d.jsx)(t.code,{children:`scrollToTop: () => void`}),` для автоматического скролла к началу новой страницы`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`onChange`})}),` — добавлен параметр `,(0,d.jsx)(t.code,{children:`scrollToTop: () => void`}),` для автоматического скролла к началу новой страницы`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`responsiveSlots`})}),` — включение/выключение умной адаптации slots (default: `,(0,d.jsx)(t.code,{children:`false`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`onResize`})}),` — callback при изменении ширины контейнера пагинации`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`С основной информацией по компоненту Пагинации можно ознакомиться по `,(0,d.jsx)(t.a,{href:`https://plasma.sberdevices.ru/sdds-finai/components/pagination/`,rel:`nofollow`,children:`ссылке на SDDS Pagination`})]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-pagination-api--docs`,children:`Pagination API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};