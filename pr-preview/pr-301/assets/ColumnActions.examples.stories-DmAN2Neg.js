import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{i,r as a}from"./TableCanvas-Iz66_hBx.js";import{_ as o,a as s,c,l,o as u,t as d}from"./tableDemo-DnxfOPB0.js";import{n as f,t as p}from"./DocPair-t3rbUkPR.js";var m=t({HiddenIndicator:()=>L,HideFromMenu:()=>F,HideFromSidebar:()=>I,LongName:()=>j,MinWidth:()=>A,Overview:()=>O,Reorder:()=>M,ReorderLimits:()=>P,Resize:()=>k,__namedExportsOrder:()=>R,default:()=>_}),h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{i(),h=n(),f(),u(),g=r(),_={title:`Organisms/TableCanvas/Для дизайнеров/Колонки/Действия с колонками`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},v=44,y={enabled:!0,width:330,defaultTabs:[{id:`tableSettings`,showInSidebar:!1},{id:`filtering`,showInSidebar:!1}]},b=[`number`],x=l.slice(0,9),S=l.slice(0,14),C=(...e)=>c.filter(t=>e.includes(t.key)),w=c.filter(e=>e.key!==`department`),T=e=>e.map(e=>e.key===`amount`?{...e,sortingType:`numberSort`}:e.key===`number`||e.key===`supplier`?{...e,sortingType:`stringSort`}:e.key===`status`?{...e,sortingType:(e,t)=>d.indexOf(e.status)-d.indexOf(t.status),filtering:{component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:d.map(e=>({value:e,text:e}))}}}:e),E=({data:e=x,columnConfig:t=w,config:n={},extraWidth:r=0})=>{let i=(0,h.useState)([]),c=(0,h.useState)({status:[]}),l=n.columnsControl?.hiddenDefault??[],u=t.filter(({key:e})=>!l.includes(e));return(0,g.jsx)(a,{tableConfig:{...o,containerStyle:s(u,e.length,{extraWidth:r}),sorting:{state:i},filtering:{state:c,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}},...n},columnConfig:t,rows:e})},D=()=>{let[e,t]=(0,h.useState)([]),n=(0,h.useState)([]),[,r]=n,i=T(w).map(e=>({...e,filtering:void 0}));return(0,g.jsx)(a,{tableConfig:{...o,containerStyle:s(i,x.length),sorting:{state:n},columnsControl:{enable:!0,reorderingHeader:!1,hiddenState:[e,t],disableHiding:b},onHeaderContextMenuDropdown:{type:`dropdown`,getDropdownItems:({column:e})=>[...i.find(({key:t})=>t===e.key)?.sortingType?[{value:`ASC`,label:`Сортировать по возрастанию`},{value:`DESC`,label:`Сортировать по убыванию`}]:[],...b.includes(e.key)?[]:[{value:`hide`,label:`Скрыть колонку`}]],onItemSelect:(e,{column:n})=>{e.value===`hide`?t(e=>[...e,n.key]):r([{columnKey:n.key,direction:e.value}])}}},columnConfig:i,rows:x})},O={name:`Действия с колонками в реестре заявок`,render:()=>(0,g.jsx)(E,{data:S,columnConfig:T(c),config:{rightSidebarConfig:y,columnsControl:{enable:!0,hiddenDefault:[`department`],disableHiding:b}},extraWidth:v})},k={name:`Изменение ширины`,render:()=>(0,g.jsx)(E,{})},A={name:`Пара: минимальная ширина`,render:()=>{let e=T(C(`number`,`supplier`,`amount`)),t={number:90,supplier:150,amount:110};return(0,g.jsx)(p,{goodText:`Названия и значения читаются`,badText:`Колонки сжаты до предела`,good:(0,g.jsx)(E,{columnConfig:e.map(e=>({...e,width:t[e.key],minWidth:t[e.key]}))}),bad:(0,g.jsx)(E,{columnConfig:e.map(e=>({...e,width:e.sortingType?66:36}))})})}},j={name:`Длинное название колонки`,render:()=>(0,g.jsx)(E,{columnConfig:T(C(`number`,`supplier`,`amount`,`status`)).map(e=>e.key===`amount`?{...e,name:`Сумма заявки с учётом доставки, ₽`,width:170}:e)})},M={name:`Перетаскивание колонок`,render:()=>(0,g.jsx)(E,{config:{columnsControl:{enable:!0}}})},N=()=>{let e=(0,h.useState)(()=>new Set);return(0,g.jsx)(E,{config:{columnsControl:{enable:!0,pinnedDefault:[`number`,`supplier`]},rowMarkers:{startIndex:1},selecting:{state:e,rowKeyGetter:e=>e.id}},extraWidth:64})},P={name:`Ограничения перетаскивания`,render:()=>(0,g.jsx)(N,{})},F={name:`Скрыть колонку через меню`,render:()=>(0,g.jsx)(D,{})},I={name:`Скрыть и показать колонки в панели`,render:()=>(0,g.jsx)(E,{data:S,columnConfig:C(`number`,`supplier`,`amount`,`status`),extraWidth:374,config:{columnsControl:{enable:!0,hiddenDefault:[`amount`],disableHiding:b},rightSidebarConfig:{...y,defaultOpen:!0}}})},L={name:`Линия на месте скрытых колонок`,render:()=>(0,g.jsx)(E,{columnConfig:c,config:{columnsControl:{enable:!0,reorderingHeader:!1,hiddenDefault:[`department`,`amount`]}}})},R=[`Overview`,`Resize`,`MinWidth`,`LongName`,`Reorder`,`ReorderLimits`,`HideFromMenu`,`HideFromSidebar`,`HiddenIndicator`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Действия с колонками в реестре заявок',
  render: () => <ColumnsTable data={manyRows} columnConfig={withHeaderIcons(purchaseColumns)} config={{
    rightSidebarConfig: columnsSidebar,
    columnsControl: {
      enable: true,
      hiddenDefault: ['department'],
      disableHiding: REQUIRED_KEYS
    }
  }} extraWidth={SIDEBAR_RAIL} />
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Изменение ширины',
  render: () => <ColumnsTable />
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Пара: минимальная ширина',
  render: () => {
    const columns = withHeaderIcons(pick('number', 'supplier', 'amount'));
    const readable: Record<string, number> = {
      number: 90,
      supplier: 150,
      amount: 110
    };
    return <DocPair goodText="Названия и значения читаются" badText="Колонки сжаты до предела" good={<ColumnsTable columnConfig={columns.map(column => ({
      ...column,
      width: readable[column.key],
      minWidth: readable[column.key]
    }))} />} bad={<ColumnsTable columnConfig={columns.map(column => ({
      ...column,
      width: column.sortingType ? 66 : 36
    }))} />} />;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Длинное название колонки',
  render: () => <ColumnsTable columnConfig={withHeaderIcons(pick('number', 'supplier', 'amount', 'status')).map(column => column.key === 'amount' ? {
    ...column,
    name: 'Сумма заявки с учётом доставки, ₽',
    width: 170
  } : column)} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Перетаскивание колонок',
  render: () => <ColumnsTable config={{
    columnsControl: {
      enable: true
    }
  }} />
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Ограничения перетаскивания',
  render: () => <LimitsTable />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Скрыть колонку через меню',
  render: () => <HeaderMenuTable />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Скрыть и показать колонки в панели',
  render: () => <ColumnsTable data={manyRows} columnConfig={pick('number', 'supplier', 'amount', 'status')} extraWidth={SIDEBAR_RAIL + SIDEBAR_WIDTH} config={{
    columnsControl: {
      enable: true,
      hiddenDefault: ['amount'],
      disableHiding: REQUIRED_KEYS
    },
    rightSidebarConfig: {
      ...columnsSidebar,
      defaultOpen: true
    }
  }} />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Линия на месте скрытых колонок',
  render: () => <ColumnsTable columnConfig={purchaseColumns} config={{
    columnsControl: {
      enable: true,
      reorderingHeader: false,
      hiddenDefault: ['department', 'amount']
    }
  }} />
}`,...L.parameters?.docs?.source}}}})))()}export{j as a,M as c,z as d,I as i,P as l,L as n,A as o,F as r,O as s,m as t,k as u};