import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./Table.searching.stories-DEqHcFrn.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`searching-table`,children:`Searching (Table)`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Контролируемый и неконтролируемый поиск`}),`
`,(0,d.jsx)(t.li,{children:`Ручной поиск для серверных сценариев`}),`
`,(0,d.jsx)(t.li,{children:`История автодополнения в поиске`}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Компонент Table предоставляет расширенные возможности поиска по данным, включая клиентскую и серверную фильтрацию, а также автокомплит с подсказками.`}),`
`,(0,d.jsx)(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Включение/выключение функционала поиска (`,(0,d.jsx)(t.code,{children:`enabled`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Начальное значение поиска (`,(0,d.jsx)(t.code,{children:`defaultSearchQuery`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Управление видимостью UI поиска (`,(0,d.jsx)(t.code,{children:`showSearchBlock`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Контролируемый и неконтролируемый режимы (`,(0,d.jsx)(t.code,{children:`searchQueryState`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Настройка debounce для оптимизации производительности (`,(0,d.jsx)(t.code,{children:`debounceDelay`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Ручной режим поиска — по Enter или клику (`,(0,d.jsx)(t.code,{children:`searchOnType: false`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Автокомплит с подсказками (`,(0,d.jsx)(t.code,{children:`autocomplete`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`режимы-поиска`,children:`Режимы поиска`}),`
`,(0,d.jsx)(t.h3,{id:`автоматический-по-умолчанию`,children:`Автоматический (по умолчанию)`}),`
`,(0,d.jsx)(t.p,{children:`Поиск запускается при вводе текста с debounce. Подходит для клиентской фильтрации.`}),`
`,(0,d.jsxs)(t.h3,{id:`по-нажатию-searchontype-false`,children:[`По нажатию (`,(0,d.jsx)(t.code,{children:`searchOnType: false`}),`)`]}),`
`,(0,d.jsx)(t.p,{children:`Поиск запускается только по нажатию Enter или клику на иконку. Подходит для серверной фильтрации и больших наборов данных.`}),`
`,(0,d.jsxs)(t.h3,{id:`ручной-manualsearching-true`,children:[`Ручной (`,(0,d.jsx)(t.code,{children:`manualSearching: true`}),`)`]}),`
`,(0,d.jsxs)(t.p,{children:[`Фронтенд-фильтрация отключена. Данные фильтруются на бэкенде, результат передаётся в `,(0,d.jsx)(t.code,{children:`rows`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`автокомплит`,children:`Автокомплит`}),`
`,(0,d.jsxs)(t.p,{children:[`При передаче `,(0,d.jsx)(t.code,{children:`autocomplete`}),` в конфигурацию поиска поле ввода заменяется на компонент Autocomplete с выпадающим списком подсказок. С помощью пропсов Autocomplete можно настроить историю поиска, кастомизировать рендер элементов и другое. Подробнее — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-searching-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`пагинация-и-поиск`,children:`Пагинация и поиск`}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Важно:`}),` если в таблице используется пагинация, поиск необходимо либо `,(0,d.jsx)(t.strong,{children:`отключать`}),`, либо `,(0,d.jsx)(t.strong,{children:`переводить в ручной режим`}),` (`,(0,d.jsx)(t.code,{children:`manualSearching: true`}),`) и фильтровать строки самостоятельно с учётом всех страниц, взаимодействуя с бэкендом. Клиентский поиск при пагинации будет фильтровать только текущую страницу, что приведёт к некорректным результатам.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`приоритет-фильтрации`,children:`Приоритет фильтрации`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Сначала применяется глобальный поиск (если `,(0,d.jsx)(t.code,{children:`manualSearching`}),` выключен)`]}),`
`,(0,d.jsx)(t.li,{children:`Затем применяются колоночные фильтры (если есть)`}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};