import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{f as r,m as i,v as a}from"./blocks-DHdhyKob.js";import{Tn as o,wn as s}from"./vendor-BDnjTwVb.js";import{n as c,t as l}from"./TableContract-BNS5QTcX.js";var u=t({Pagination:()=>y,Searching:()=>b,Simple:()=>v,Sorting:()=>x,SubRows:()=>S,__namedExportsOrder:()=>C,default:()=>d}),d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{c(),k(),d={title:`Локальные компоненты/Table/Contract`,tags:[`!autodocs`],parameters:{docs:{page:D},screenshot:{skip:!0,skipReason:`Пробел покрытия: нужно проверить готовность данных старого fetcher и MSW`}},component:l},f=e=>async({params:t,...n})=>fetch(`${e}${t?`?${t}`:``}`,n).then(e=>e.json()),p=f(`api/simple`),m=f(`api/searching`),h=f(`api/sorting`),g=f(`api/pagination`),_=f(`api/subRows`),v={args:{fetcher:p}},y={args:{fetcher:g}},b={args:{fetcher:m}},x={args:{fetcher:h}},S={args:{fetcher:_}},C=[`Simple`,`Pagination`,`Searching`,`Sorting`,`SubRows`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: fetcherSimple
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: fetcherPagination
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: fetcherSearching
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: fetcherSorting
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    fetcher: fetcherSubRows
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({default:()=>D});function E(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(r,{of:u,name:`Docs`,tags:[`hideInSidebar`]}),`
`,(0,O.jsx)(t.h1,{id:`tablecontract`,children:`TableContract`}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.code,{children:`TableContract`}),` — стилизованный в рамках дизайн-системы компонент Table с возможностью конфигурировать отображение данными с бэкенда.`]}),`
`,(0,O.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsx)(t.li,{children:`Отображение данных по contract-response`}),`
`,(0,O.jsx)(t.li,{children:`Поиск, пагинация и сортировка`}),`
`,(0,O.jsx)(t.li,{children:`Иерархия строк`}),`
`,(0,O.jsx)(t.li,{children:`Изменение ширины колонок`}),`
`,(0,O.jsx)(t.li,{children:`Полноэкранный режим`}),`
`,(0,O.jsx)(t.li,{children:`Итоговые строки`}),`
`]}),`
`,(0,O.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.code,{children:`fetcher`}),` получает query-параметры, которые таблица изменяет в зависимости от активированных фичей. Ответ должен содержать `,(0,O.jsx)(t.code,{children:`data.main`}),` и `,(0,O.jsx)(t.code,{children:`meta.columns`}),`; `,(0,O.jsx)(t.code,{children:`meta.tableConfig`}),`, `,(0,O.jsx)(t.code,{children:`data.topSummary`}),` и `,(0,O.jsx)(t.code,{children:`data.bottomSummary`}),` передаются опционально.`]}),`
`,(0,O.jsxs)(t.p,{children:[`Описание типов - в разделе `,(0,O.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-contract-api--docs`,children:`API`}),`.`]}),`
`,(0,O.jsx)(i,{})]})}function D(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,O.jsx)(t,{...e,children:(0,O.jsx)(E,{...e})}):E(e)}var O;function k(){return(k=e((()=>{O=n(),s(),a(),w()})))()}export{w as i,k as n,u as r,T as t};