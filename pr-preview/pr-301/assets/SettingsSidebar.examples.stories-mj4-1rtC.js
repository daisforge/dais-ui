import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{ad as i,el as a,od as o,tl as ee}from"./vendor-BNYgE0kf.js";import{C as te,w as s}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Jr as c,Kn as ne,Wn as re,er as l,qn as ie,tr as ae,ui as oe}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{kK as u,tz as se}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as ce}from"./icons-CjvhK2Uf.js";import"./color-C4YDvKZV.js";import{i as le,n as ue,r as d,t as f}from"./TableCanvas-Iz66_hBx.js";import{_ as p,a as m,c as h,d as de,g,l as _,n as fe,o as v,s as y,t as pe,u as me}from"./tableDemo-DnxfOPB0.js";import{n as he,t as ge}from"./DocPair-t3rbUkPR.js";var _e=t({Anatomy:()=>I,CustomTab:()=>K,GeneralTab:()=>V,Instant:()=>R,LeftPanel:()=>Z,NoFilters:()=>U,OpenClose:()=>A,Order:()=>L,Overview:()=>k,Width:()=>N,__namedExportsOrder:()=>Q,default:()=>S}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ae(),o(),ie(),ee(),ue(),le(),oe(),ce(),s(),b=n(),he(),v(),x=r(),S={title:`Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Правый сайдбар`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},C=[`number`],w=16,T=330,E=(...e)=>h.filter(t=>e.includes(t.key)),D={enable:!0,disableHiding:C},O=({columnConfig:e=h,rows:t=_,visibleRows:n=w,sidebar:r,config:i})=>(0,x.jsx)(d,{tableConfig:{...p,containerStyle:{height:m([],n).height},columnsControl:D,rightSidebarConfig:{enabled:!0,defaultOpen:!0,...r},...i},columnConfig:e,rows:t}),k={name:`Реестр с открытым сайдбаром`,render:()=>(0,x.jsx)(O,{config:{columnsControl:{...D,hiddenDefault:[`department`]}}})},A={name:`Открыть и закрыть сайдбар`,render:()=>(0,x.jsx)(O,{sidebar:{defaultOpen:!1}})},j=[{value:`400`,label:`400 px`,width:400},{value:`330`,label:`330 px`,width:T},{value:`45%`,label:`45% ширины`,width:`45%`}],M=()=>{let[e,t]=(0,b.useState)(400);return(0,x.jsxs)(a,{defaultSelected:[`400`],children:[(0,x.jsx)(re,{hasBackground:!0,size:`s`,style:{marginBottom:16},children:j.map(e=>(0,x.jsx)(ne,{view:`secondary`,size:`s`,value:e.value,label:e.label,customHandleSelect:()=>t(e.width)},e.value))}),(0,x.jsx)(O,{sidebar:{width:e}})]})},N={name:`Ширина сайдбара`,render:()=>(0,x.jsx)(M,{})},P=[...E(`number`,`supplier`),{key:`supplierId`,name:`ID контрагента`,width:140,renderCell:({row:e})=>g(e.supplier),copyData:e=>g(e.supplier)},...E(`department`),{key:`departmentId`,name:`ID подразделения`,width:160},...E(`amount`),{key:`limit`,name:`Лимит, ₽`,width:130,contentFormat:`number`},{key:`rest`,name:`Остаток, ₽`,width:130,contentFormat:`number`},...E(`status`,`dueDate`),{key:`comment`,name:`Комментарий`,width:260}],F=de.map(e=>({...e,limit:y(e),rest:y(e)-e.amount,comment:fe(e)})),I={name:`Из чего состоит панель`,render:()=>(0,x.jsx)(O,{columnConfig:P,rows:F,config:{columnsControl:{...D,pinnedDefault:[`number`],hiddenDefault:[`supplierId`,`departmentId`,`limit`]}}})},L={name:`Порядок колонок в панели`,render:()=>(0,x.jsx)(O,{config:{columnsControl:{...D,pinnedDefault:[`number`,`supplier`]}}})},R={name:`Панель без кнопок`,render:()=>(0,x.jsx)(O,{config:{columnsControl:{...D,applyMode:`instant`}}})},z=_.reduce((e,{amount:t})=>e+t,0),B=()=>{let e=(0,b.useState)(()=>new Set([`2`])),t=E(`number`,`supplier`,`amount`).map(e=>({...e,renderSummaryCell:({theme:t})=>{let n={number:`Итого`,amount:z.toLocaleString(`ru-RU`)}[e.key];return n?(0,x.jsx)(f.Container,{direction:`row`,alignItems:`center`,justifyContent:e.key===`amount`?`flex-end`:`flex-start`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,x.jsx)(f.Text,{children:n})}):``}}));return(0,x.jsx)(d,{tableConfig:{...p,containerStyle:{height:m([],10).height},selecting:{state:e,rowKeyGetter:e=>e.id},summaryRows:{showDefault:!0,showInControl:!0},columnsControl:D,rightSidebarConfig:{enabled:!0,defaultOpen:!0}},columnConfig:t,rows:_,bottomSummaryRows:[{id:`total`}]})},V={name:`Вкладка «Общие»`,render:()=>(0,x.jsx)(B,{})},H=({filters:e})=>{let t=(0,b.useState)({status:[]}),n=E(`number`,`status`,`supplier`).map(e=>e.key===`status`?{...e,width:180,filtering:{component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:pe.map(e=>({value:e,text:e}))}}}:e);return(0,x.jsx)(O,{columnConfig:n,visibleRows:11,sidebar:{width:T,defaultTabs:[{id:`filtering`,showInSidebar:e}]},config:{filtering:{state:t,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}}}})},U={name:`Пара: фильтры в шапке, а не в сайдбаре`,render:()=>(0,x.jsx)(`div`,{style:{maxWidth:572},children:(0,x.jsx)(ge,{goodText:`Фильтр в шапке колонки, в сайдбаре только столбцы`,badText:`Фильтры ещё и в сайдбаре`,good:(0,x.jsx)(H,{filters:!1}),bad:(0,x.jsx)(H,{filters:!0})})})},W=[{value:`rub`,label:`Рубли`,name:`Сумма, ₽`,divider:1},{value:`thousand`,label:`Тысячи рублей`,name:`Сумма, тыс. ₽`,divider:1e3},{value:`million`,label:`Миллионы рублей`,name:`Сумма, млн ₽`,divider:1e6}],G=()=>{let[e,t]=(0,b.useState)(`thousand`),{name:n,divider:r}=W.find(({value:t})=>t===e)??{name:`Сумма, ₽`,divider:1},a=E(`number`,`supplier`,`amount`,`status`).map(e=>e.key===`amount`?{...e,name:n}:e),o=_.map(e=>({...e,amount:e.amount/r}));return(0,x.jsx)(O,{columnConfig:a,rows:o,visibleRows:10,sidebar:{width:T,defaultActiveTabId:`units`,customTabs:[{id:`units`,label:`Единицы сумм`,title:`Единицы сумм`,icon:(0,x.jsx)(se,{size:`s`,color:`inherit`}),content:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(c,{color:te.textSecondary,style:{marginBottom:16},children:`В чём показывать суммы в таблице`}),(0,x.jsx)(i,{"aria-label":`Единицы сумм`,children:W.map(({value:n,label:r})=>(0,x.jsx)(l,{name:`units`,size:`s`,value:n,label:r,checked:e===n,onChange:()=>t(n),style:{marginBottom:12}},n))})]})}]}})},K={name:`Своя вкладка продукта`,render:()=>(0,x.jsx)(G,{})},q=240,J=E(`number`,`supplier`,`amount`,`dueDate`),Y=[...new Set(_.map(e=>e.department))],X=()=>{let[e,t]=(0,b.useState)(Y[0]);return(0,x.jsx)(d,{tableConfig:{...p,containerStyle:m(J,10,{extraWidth:284}),leftSidebarConfig:{width:q,defaultOpen:!0,customTabs:[{id:`departments`,label:`Подразделения`,icon:(0,x.jsx)(u,{size:`s`,color:`inherit`}),content:(0,x.jsx)(i,{"aria-label":`Подразделения`,children:Y.map(n=>(0,x.jsx)(l,{name:`departments`,size:`s`,value:n,label:n,checked:n===e,onChange:()=>t(n),style:{marginBottom:12}},n))})}]}},columnConfig:J,rows:me.filter(t=>t.department===e)})},Z={name:`Панель слева`,render:()=>(0,x.jsx)(X,{})},Q=[`Overview`,`OpenClose`,`Width`,`Anatomy`,`Order`,`Instant`,`GeneralTab`,`NoFilters`,`CustomTab`,`LeftPanel`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Реестр с открытым сайдбаром',
  render: () => <SidebarTable config={{
    columnsControl: {
      ...columnsControl,
      hiddenDefault: ['department']
    }
  }} />
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Открыть и закрыть сайдбар',
  render: () => <SidebarTable sidebar={{
    defaultOpen: false
  }} />
}`,...A.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Ширина сайдбара',
  render: () => <WidthTable />
}`,...N.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Из чего состоит панель',
  render: () => <SidebarTable columnConfig={manyColumns} rows={manyRows} config={{
    columnsControl: {
      ...columnsControl,
      pinnedDefault: ['number'],
      hiddenDefault: ['supplierId', 'departmentId', 'limit']
    }
  }} />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Порядок колонок в панели',
  render: () => <SidebarTable config={{
    columnsControl: {
      ...columnsControl,
      pinnedDefault: ['number', 'supplier']
    }
  }} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Панель без кнопок',
  render: () => <SidebarTable config={{
    columnsControl: {
      ...columnsControl,
      applyMode: 'instant'
    }
  }} />
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Вкладка «Общие»',
  render: () => <GeneralTable />
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Пара: фильтры в шапке, а не в сайдбаре',
  render: () =>
  // Уже 576 px пара встаёт друг под другом: рядом таблице с панелью тесно
  <div style={{
    maxWidth: 572
  }}>
      <DocPair goodText="Фильтр в шапке колонки, в сайдбаре только столбцы" badText="Фильтры ещё и в сайдбаре" good={<FilterTable filters={false} />} bad={<FilterTable filters />} />
    </div>
}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Своя вкладка продукта',
  render: () => <CustomTabTable />
}`,...K.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Панель слева',
  render: () => <LeftTable />
}`,...Z.parameters?.docs?.source}}}})))()}export{Z as a,L as c,N as d,$ as f,R as i,k as l,K as n,U as o,V as r,A as s,I as t,_e as u};