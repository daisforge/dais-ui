import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Br as i,Vr as a}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{_I as o,xI as s}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as c}from"./icons-CjvhK2Uf.js";import{i as l,r as u}from"./TableCanvas-Iz66_hBx.js";import{_ as d,a as f,c as p,i as m,o as h,r as g,t as _,u as v}from"./tableDemo-DnxfOPB0.js";import{n as y,t as b}from"./DocPair-t3rbUkPR.js";var x=t({Extras:()=>P,Infinite:()=>J,InfiniteLoading:()=>Y,LastPage:()=>F,Numbers:()=>L,Overview:()=>M,PageLoading:()=>I,PairNarrow:()=>G,WithQuery:()=>V,WithSelecting:()=>U,__namedExportsOrder:()=>X,default:()=>w}),S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{a(),l(),c(),S=n(),y(),h(),C=r(),w={title:`Organisms/TableCanvas/Для дизайнеров/Таблица/Пагинация и скролл`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},T=49,E=20,D=10,O=p.filter(({key:e})=>e!==`department`).map(e=>e.key===`supplier`?{...e,width:void 0}:e),k=(e,t=0)=>({height:f([],e,{extraHeight:t}).height}),A=({rows:e,columnConfig:t=O,config:n})=>(0,C.jsx)(u,{tableConfig:{...d,...n},columnConfig:t,rows:e}),j=({data:e=v,start:t=1,perPage:n=E,visibleRows:r=D,extraHeight:i=0,columnConfig:a,resetKey:o=``,delay:s=0,pagination:c={},config:l={}})=>{let[u,d]=(0,S.useState)(t),[f,p]=(0,S.useState)(n),[m,h]=(0,S.useState)(!1),[g,_]=(0,S.useState)(o);g!==o&&(_(o),d(1)),(0,S.useEffect)(()=>{if(!m)return;let e=setTimeout(()=>h(!1),s);return()=>clearTimeout(e)},[m,u,s]);let y=Math.max(1,Math.ceil(e.length/f)),b=Math.min(u,y),x=e=>{d(e),h(s>0)},w={page:b,perPage:f,pages:y,setPage:x};return(0,C.jsx)(A,{rows:e.slice((b-1)*f,b*f),columnConfig:a,config:{containerStyle:k(r,T+i),isLoading:{boolean:m,skeletonRowsCount:r},pagination:{count:e.length,perPage:f,value:b,responsiveSlots:!0,onChange:(e,t,n)=>{t&&t!==f?(p(t),x(1)):e&&x(e),n()},...typeof c==`function`?c(w):c},...typeof l==`function`?l(w):l}})},M={name:`Реестр заявок с пагинацией`,render:()=>(0,C.jsx)(j,{})},N=({page:e,pages:t,setPage:n})=>({leftContent:(0,C.jsx)(i,{size:`s`,view:`clear`,"aria-label":`Предыдущая страница`,disabled:e===1,onClick:()=>n(e-1),children:(0,C.jsx)(s,{})}),rightContent:(0,C.jsx)(i,{size:`s`,view:`clear`,"aria-label":`Следующая страница`,disabled:e===t,onClick:()=>n(e+1),children:(0,C.jsx)(o,{})})}),P={name:`Стрелки, число страниц и дополнительный текст`,render:()=>(0,C.jsx)(j,{start:5,visibleRows:9,pagination:e=>({...N(e),hasTotalPages:!0,helperText:`Всего 300 заявок`,hasPerPage:!1})})},F={name:`Последняя страница`,render:()=>(0,C.jsx)(j,{data:v.slice(0,284),start:15})},I={name:`Страница загружается`,render:()=>(0,C.jsx)(j,{delay:1200})},L={name:`Номера строк идут подряд`,render:()=>(0,C.jsx)(j,{start:2,config:({page:e,perPage:t})=>({rowMarkers:{startIndex:(e-1)*t+1}})})},R=O.map(e=>e.key===`number`||e.key===`supplier`?{...e,sortingType:`stringSort`}:e.key===`amount`?{...e,sortingType:`numberSort`}:e.key===`dueDate`?{...e,sortingType:g}:{...e,sortingType:m,filtering:{component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:_.map(e=>({value:e,text:e}))}}}),z={number:(e,t)=>e.number.localeCompare(t.number),supplier:(e,t)=>e.supplier.localeCompare(t.supplier,`ru`),amount:(e,t)=>e.amount-t.amount,status:m,dueDate:g},B=()=>{let[e,t]=(0,S.useState)(``),n=(0,S.useState)(()=>({status:[`Согласована`]})),r=(0,S.useState)([]),[{status:i}]=n,[a]=r[0],o=(0,S.useMemo)(()=>{let t=e.trim().toLowerCase(),n=v.filter(e=>(!i.length||i.includes(e.status))&&[e.number,e.supplier,e.status,e.dueDate,e.amount].some(e=>String(e).toLowerCase().includes(t))),r=a&&z[a.columnKey];if(!r)return n;let o=a.direction===`ASC`?1:-1;return n.sort((e,t)=>o*r(e,t))},[e,i,a]);return(0,C.jsx)(j,{resetKey:JSON.stringify([i,e,a]),data:o,columnConfig:R,extraHeight:73,config:{controlBlock:{massActionPanel:{buttons:[],show:!1}},searching:{enabled:!0,manualSearching:!0,searchQueryState:[e,t]},sorting:{state:r,manualSorting:!0},filtering:{state:n,manualFiltering:!0,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}}}})},V={name:`Поиск, фильтр и сортировка по всем страницам`,render:()=>(0,C.jsx)(B,{})},H=()=>{let e=(0,S.useState)(()=>new Set([`2`,`3`,`22`]));return(0,C.jsx)(j,{config:{selecting:{state:e,rowKeyGetter:e=>e.id},controlBlock:{show:!1,massActionPanel:{buttons:[{type:`button`,text:`Согласовать`,view:`secondary`}]}}}})},U={name:`Выбор строк на разных страницах`,render:()=>(0,C.jsx)(H,{})},W={columnConfig:O.filter(({key:e})=>e===`number`||e===`supplier`).map(e=>e.key===`number`?{...e,width:96}:e),visibleRows:9,start:5},G={name:`Пагинация в узкой таблице`,render:()=>(0,C.jsx)(b,{goodText:`Пагинация подстраивается под ширину`,badText:`Пагинация вылезает за рамку`,good:(0,C.jsx)(j,{...W}),bad:(0,C.jsx)(j,{...W,pagination:{responsiveSlots:!1}})})},K=30,q=({total:e=120})=>{let[t,n]=(0,S.useState)(K),[r,i]=(0,S.useState)(!1);return(0,S.useEffect)(()=>{if(!r)return;let t=setTimeout(()=>{n(t=>Math.min(t+K,e)),i(!1)},1e3);return()=>clearTimeout(t)},[r,e]),(0,C.jsx)(A,{rows:v.slice(0,t),config:{containerStyle:k(D),rowMarkers:{startIndex:1},infinityScroll:{isLoading:r,hasMore:t<e,onTrigger:()=>i(!0)}}})},J={name:`Бесконечная прокрутка`,render:()=>(0,C.jsx)(q,{})},Y={name:`Заглушки под загруженными строками`,render:()=>(0,C.jsx)(A,{rows:v.slice(0,6),config:{containerStyle:k(11),infinityScroll:{isLoading:!0,hasMore:!0,onTrigger:()=>void 0}}})},X=[`Overview`,`Extras`,`LastPage`,`PageLoading`,`Numbers`,`WithQuery`,`WithSelecting`,`PairNarrow`,`Infinite`,`InfiniteLoading`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с пагинацией',
  render: () => <Pages />
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Стрелки, число страниц и дополнительный текст',
  render: () => <Pages start={5} visibleRows={9} pagination={state => ({
    ...arrows(state),
    hasTotalPages: true,
    helperText: 'Всего 300 заявок',
    // Вместе с «Показывать по» всё помещается только от 970 px
    hasPerPage: false
  })} />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Последняя страница',
  render: () => <Pages data={purchaseRowsLong.slice(0, 284)} start={15} />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Страница загружается',
  render: () => <Pages delay={1200} />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Номера строк идут подряд',
  render: () => <Pages start={2} config={({
    page,
    perPage
  }) => ({
    rowMarkers: {
      startIndex: (page - 1) * perPage + 1
    }
  })} />
}`,...L.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Поиск, фильтр и сортировка по всем страницам',
  render: () => <QueryTable />
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Выбор строк на разных страницах',
  render: () => <SelectingTable />
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Пагинация в узкой таблице',
  render: () => <DocPair goodText="Пагинация подстраивается под ширину" badText="Пагинация вылезает за рамку" good={<Pages {...narrow} />} bad={<Pages {...narrow} pagination={{
    responsiveSlots: false
  }} />} />
}`,...G.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Бесконечная прокрутка',
  render: () => <InfiniteTable />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Заглушки под загруженными строками',
  render: () => <Table rows={purchaseRowsLong.slice(0, 6)} config={{
    containerStyle: heightOf(11),
    infinityScroll: {
      isLoading: true,
      hasMore: true,
      onTrigger: () => undefined
    }
  }} />
}`,...Y.parameters?.docs?.source}}}})))()}export{L as a,x as c,U as d,Z as f,F as i,G as l,J as n,M as o,Y as r,I as s,P as t,V as u};