import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DpUyW564.js";import{Tn as a,wn as o}from"./vendor-gP4HEvQ1.js";import{n as s,t as c}from"./TableCanvas.summaryRows.stories-CKiGKynj.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`summary-rows`,children:`Summary Rows`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.summaryRows + пропс bottomSummaryRows`})}),`
`,(0,d.jsx)(t.p,{children:`Итоговые строки в нижней части таблицы.`}),`
`,(0,d.jsx)(t.p,{children:`Конфигурация состоит из двух частей:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`tableConfig.summaryRows`})}),` (`,(0,d.jsx)(t.code,{children:`SummaryRowsConfig`}),`) — настройка видимости и кнопки в control block`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`Пропс `,(0,d.jsx)(t.code,{children:`bottomSummaryRows`})]}),` (`,(0,d.jsx)(t.code,{children:`SummaryRowType[]`}),`) — массив данных для итоговых строк`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`tableconfigsummaryrows-summaryrowsconfig`,children:`tableConfig.summaryRows (SummaryRowsConfig)`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`showDefault`})}),` `,(0,d.jsx)(t.code,{children:`boolean`}),` — показывать итоговые строки по умолчанию`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`showInControl`})}),` `,(0,d.jsx)(t.code,{children:`boolean`}),` — кнопка переключения видимости в control block`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`onChange`})}),` `,(0,d.jsx)(t.code,{children:`(checked: boolean) => void`}),` — вызывается, когда пользователь переключает тогл «Итоговые строки» в настройках таблицы. Не вызывается при монтировании`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`сохранение-выбора-пользователя`,children:`Сохранение выбора пользователя`}),`
`,(0,d.jsxs)(t.p,{children:[`Сохраните значение в `,(0,d.jsx)(t.code,{children:`onChange`}),` и передайте его обратно в `,(0,d.jsx)(t.code,{children:`showDefault`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const STORAGE_KEY = 'my-table:summary-rows';

const [showSummary] = useState(
  () => localStorage.getItem(STORAGE_KEY) !== 'false',
);

<TableCanvas
  tableConfig={{
    summaryRows: {
      showDefault: showSummary,
      showInControl: true,
      onChange: (checked) =>
        localStorage.setItem(STORAGE_KEY, String(checked)),
    },
  }}
  ...
/>;
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`showDefault`}),` читается только при монтировании таблицы. Если поменять его позже, текущее состояние тогла не изменится.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`пропс-bottomsummaryrows`,children:`Пропс bottomSummaryRows`}),`
`,(0,d.jsxs)(t.p,{children:[`Массив объектов `,(0,d.jsx)(t.code,{children:`SummaryRowType[]`}),`, передаётся напрямую в компонент `,(0,d.jsx)(t.code,{children:`TableCanvas`}),`. Количество элементов массива = количество итоговых строк. Пустой массив — итоговые строки не отображаются.`]}),`
`,(0,d.jsx)(t.h2,{id:`рендер-в-columnconfig`,children:`Рендер в columnConfig`}),`
`,(0,d.jsxs)(t.p,{children:[`Кастомный рендер через `,(0,d.jsx)(t.code,{children:`renderSummaryCell`}),` в конфигурации колонки. Данные итоговой строки доступны через `,(0,d.jsx)(t.code,{children:`row`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Необходимо соблюдать отступы ячеек через `,(0,d.jsx)(t.code,{children:`theme.cellHorizontalPadding`})]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-summaryrows-api--docs`,children:`Summary Rows API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};