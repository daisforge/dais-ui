import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Jr as ee,ui as te}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{i,n as a,r as o,t as s}from"./TableCanvas-Iz66_hBx.js";import{_ as c,a as l,c as ne,i as re,l as u,o as d,r as f,t as p}from"./tableDemo-DnxfOPB0.js";import{n as m,t as h}from"./DocPair-t3rbUkPR.js";var ie=t({Cycle:()=>A,EmptyValues:()=>I,Numbers:()=>j,Overview:()=>k,PairDates:()=>N,Statuses:()=>P,Text:()=>M,WithFilter:()=>z,WithGrouping:()=>Z,WithSelecting:()=>W,WithSummary:()=>H,WithTree:()=>J,__namedExportsOrder:()=>Q,default:()=>v}),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{a(),i(),te(),g=n(),m(),d(),_=r(),v={title:`Organisms/TableCanvas/Для дизайнеров/Колонки/Сортировка`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},y={number:`stringSort`,supplier:`stringSort`,department:`stringSort`,amount:`numberSort`,status:re,dueDate:f},b=ne.map(e=>({...e,sortingType:y[e.key]})),x=(...e)=>b.filter(t=>e.includes(t.key)),S=b.filter(e=>e.key!==`department`),C=u.slice(0,9),w=u.slice(0,12),T=(e,t=`ASC`)=>[{columnKey:e,direction:t}],E=({data:e=C,columnConfig:t=S,initial:n=[]})=>{let r=(0,g.useState)(n);return(0,_.jsx)(o,{tableConfig:{...c,containerStyle:l(t,e.length),sorting:{state:r}},columnConfig:t,rows:e})},D=({text:e,children:t})=>(0,_.jsxs)(`div`,{children:[(0,_.jsx)(ee,{style:{marginBottom:8},children:e}),t]}),O=({children:e})=>(0,_.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(260px, 1fr))`,gap:16},children:e}),k={name:`Сортировка в реестре заявок`,render:()=>(0,_.jsx)(E,{data:w,initial:T(`dueDate`)})},A={name:`Три состояния сортировки`,render:()=>{let e=x(`number`,`supplier`).map(e=>e.key===`number`?{...e,width:80}:e);return(0,_.jsxs)(O,{children:[(0,_.jsx)(D,{text:`Без сортировки`,children:(0,_.jsx)(E,{columnConfig:e})}),(0,_.jsx)(D,{text:`По возрастанию`,children:(0,_.jsx)(E,{columnConfig:e,initial:T(`supplier`)})}),(0,_.jsx)(D,{text:`По убыванию`,children:(0,_.jsx)(E,{columnConfig:e,initial:T(`supplier`,`DESC`)})})]})}},j={name:`Числа`,render:()=>(0,_.jsx)(E,{columnConfig:x(`number`,`supplier`,`amount`),initial:T(`amount`)})},M={name:`Текст и одинаковые значения`,render:()=>(0,_.jsx)(E,{columnConfig:x(`number`,`supplier`,`department`),initial:T(`department`)})},N={name:`Пара: даты`,render:()=>(0,_.jsx)(h,{goodText:`Даты идут по времени`,badText:`Даты сортируются как текст`,good:(0,_.jsx)(E,{columnConfig:x(`number`,`dueDate`),initial:T(`dueDate`)}),bad:(0,_.jsx)(E,{columnConfig:x(`number`,`dueDate`).map(e=>({...e,sortingType:`stringSort`})),initial:T(`dueDate`)})})},P={name:`Статусы`,render:()=>(0,_.jsx)(E,{columnConfig:x(`number`,`supplier`,`status`),initial:T(`status`)})},F=C.map(e=>e.id===`2`||e.id===`4`?{...e,amount:void 0}:e),I={name:`Пустые значения`,render:()=>(0,_.jsxs)(O,{children:[(0,_.jsx)(D,{text:`По возрастанию`,children:(0,_.jsx)(E,{data:F,columnConfig:x(`number`,`amount`),initial:T(`amount`)})}),(0,_.jsx)(D,{text:`По убыванию`,children:(0,_.jsx)(E,{data:F,columnConfig:x(`number`,`amount`),initial:T(`amount`,`DESC`)})})]})},L=S.map(e=>e.key===`status`?{...e,filtering:{component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:p.map(e=>({value:e,text:e}))}}}:e),R=()=>{let e=(0,g.useState)(()=>T(`status`)),t=(0,g.useState)({status:[`Черновик`,`На согласовании`]});return(0,_.jsx)(o,{tableConfig:{...c,containerStyle:l(S,9,{extraHeight:34}),sorting:{state:e},filtering:{state:t,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}}},columnConfig:L,rows:u.slice(0,18)})},z={name:`Сортировка с фильтром`,render:()=>(0,_.jsx)(R,{})},B=S.map(e=>({...e,renderSummaryCell:({row:t,theme:n})=>e.key===`number`?t.number:e.key===`amount`?(0,_.jsx)(s.Container,{alignItems:`center`,justifyContent:`flex-end`,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},style:{width:`100%`},children:(0,_.jsx)(s.Text,{font:n.baseFontStyle,color:n.textDark,children:t.amount.toLocaleString(`ru-RU`)})}):``})),V=()=>{let e=u.slice(0,8),t=(0,g.useState)(()=>T(`amount`,`DESC`));return(0,_.jsx)(o,{tableConfig:{...c,containerStyle:l(S,e.length+1),sorting:{state:t},summaryRows:{showDefault:!0,showInControl:!1}},columnConfig:B,bottomSummaryRows:[{number:`Итого`,amount:e.reduce((e,t)=>e+t.amount,0)}],rows:e})},H={name:`Сортировка с итоговой строкой`,render:()=>(0,_.jsx)(V,{})},U=()=>{let e=(0,g.useState)(()=>T(`supplier`)),t=(0,g.useState)(()=>new Set([`2`,`5`]));return(0,_.jsx)(o,{tableConfig:{...c,containerStyle:l(S,C.length,{extraWidth:32}),sorting:{state:e},selecting:{state:t,rowKeyGetter:e=>e.id}},columnConfig:S,rows:C})},W={name:`Сортировка и выбранные чекбоксы`,render:()=>(0,_.jsx)(U,{})},G=[...new Set(w.map(e=>e.department))].map(e=>{let t=w.filter(t=>t.department===e).map(({id:e,supplier:t,amount:n,number:r})=>({id:e,title:t,amount:n,number:r}));return{id:e,title:e,amount:t.reduce((e,t)=>e+t.amount,0),children:t}}),K=[{key:`title`,name:`Подразделение / Контрагент`,width:320,sortingType:`stringSort`,subRow:{isColumnWithArrow:!0,parentKeyAsDefault:!0}},{key:`number`,name:`Заявка`,width:130,subRow:{parentKeyAsDefault:!0}},{key:`amount`,name:`Сумма, ₽`,width:150,contentFormat:`number`,sortingType:`numberSort`,subRow:{parentKeyAsDefault:!0,contentFormat:`number`}}],q=()=>{let e=(0,g.useState)(()=>T(`amount`)),t=(0,g.useState)(()=>new Set([`Маркетинг`,`Управление делами`]));return(0,_.jsx)(o,{tableConfig:{...c,containerStyle:l(K,10),sorting:{state:e},subRows:{getSubRows:e=>e.children,rowKeyGetter:e=>e.id,expandedIdsState:t}},columnConfig:K,rows:G})},J={name:`Сортировка в иерархии`,render:()=>(0,_.jsx)(q,{})},Y=x(`department`,`number`,`supplier`,`amount`).sort((e,t)=>Number(t.key===`department`)-Number(e.key===`department`)),X=()=>{let e=(0,g.useState)(()=>T(`amount`)),t=(0,g.useState)([`department`]);return(0,_.jsx)(o,{tableConfig:{...c,containerStyle:l(Y,C.length),sorting:{state:e},rowsGrouping:{view:`merged`,groupByState:t,rowKeyGetter:e=>e.id,showInControl:!1}},columnConfig:Y,rows:C})},Z={name:`Сортировка с группировкой`,render:()=>(0,_.jsx)(X,{})},Q=[`Overview`,`Cycle`,`Numbers`,`Text`,`PairDates`,`Statuses`,`EmptyValues`,`WithFilter`,`WithSummary`,`WithSelecting`,`WithTree`,`WithGrouping`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка в реестре заявок',
  render: () => <SortedTable data={manyRows} initial={sortBy('dueDate')} />
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Три состояния сортировки',
  render: () => {
    // Узкая первая колонка, чтобы три таблицы встали в ряд
    const columnConfig = pick('number', 'supplier').map(column => column.key === 'number' ? {
      ...column,
      width: 80
    } : column);
    return <Sides>
        <Side text="Без сортировки">
          <SortedTable columnConfig={columnConfig} />
        </Side>
        <Side text="По возрастанию">
          <SortedTable columnConfig={columnConfig} initial={sortBy('supplier')} />
        </Side>
        <Side text="По убыванию">
          <SortedTable columnConfig={columnConfig} initial={sortBy('supplier', 'DESC')} />
        </Side>
      </Sides>;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Числа',
  render: () => <SortedTable columnConfig={pick('number', 'supplier', 'amount')} initial={sortBy('amount')} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Текст и одинаковые значения',
  render: () => <SortedTable columnConfig={pick('number', 'supplier', 'department')} initial={sortBy('department')} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Пара: даты',
  render: () => <DocPair goodText="Даты идут по времени" badText="Даты сортируются как текст" good={<SortedTable columnConfig={pick('number', 'dueDate')} initial={sortBy('dueDate')} />} bad={<SortedTable columnConfig={pick('number', 'dueDate').map(column => ({
    ...column,
    sortingType: 'stringSort' as const
  }))} initial={sortBy('dueDate')} />} />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Статусы',
  render: () => <SortedTable columnConfig={pick('number', 'supplier', 'status')} initial={sortBy('status')} />
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Пустые значения',
  render: () => <Sides>
      <Side text="По возрастанию">
        <SortedTable data={rowsWithEmpty} columnConfig={pick('number', 'amount')} initial={sortBy('amount')} />
      </Side>
      <Side text="По убыванию">
        <SortedTable data={rowsWithEmpty} columnConfig={pick('number', 'amount')} initial={sortBy('amount', 'DESC')} />
      </Side>
    </Sides>
}`,...I.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка с фильтром',
  render: () => <FilteredTable />
}`,...z.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка с итоговой строкой',
  render: () => <SummaryTable />
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка и выбранные чекбоксы',
  render: () => <SelectingTable />
}`,...W.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка в иерархии',
  render: () => <TreeTable />
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка с группировкой',
  render: () => <GroupedTable />
}`,...Z.parameters?.docs?.source}}}})))()}export{N as a,M as c,W as d,H as f,k as i,z as l,$ as m,I as n,ie as o,J as p,j as r,P as s,A as t,Z as u};