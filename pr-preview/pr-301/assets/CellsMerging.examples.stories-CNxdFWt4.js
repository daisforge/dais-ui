import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Aa as i,Jr as ee,ka as a,ui as te}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{i as ne,n as re,r as ie,t as o}from"./TableCanvas-Iz66_hBx.js";import{_ as ae,a as oe,c as se,l as ce,m as le,o as ue,s as de,t as fe}from"./tableDemo-DnxfOPB0.js";import{n as pe,t as s}from"./DocPair-t3rbUkPR.js";var me=t({Align:()=>W,Block:()=>H,Checkboxes:()=>J,Editing:()=>$,Filtering:()=>Q,Header:()=>U,Highlight:()=>q,Overview:()=>w,PairNeighbors:()=>E,PairSameNames:()=>O,SectionRows:()=>N,SectionSorting:()=>I,Sorting:()=>X,__namedExportsOrder:()=>Ce,default:()=>u}),c,l,u,d,he,f,p,m,ge,h,g,_,v,y,b,x,S,C,w,T,E,D,O,_e,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,ve,J,ye,Y,X,Z,be,Q,xe,Se,$,Ce;function we(){return(we=e((()=>{i(),re(),ne(),te(),c=n(),pe(),ue(),l=r(),u={title:`Organisms/TableCanvas/Для дизайнеров/Ячейки/Объединение ячеек`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},d=ce.map(e=>({...e,limit:de(e)})),he=e=>d.filter(t=>t.department===e).reduce((e,{limit:t})=>e+t,0),f=d.map(e=>({...e,departmentLimit:he(e.department)})).sort((e,t)=>e.department.localeCompare(t.department,`ru`)||e.supplier.localeCompare(t.supplier,`ru`)||Number(e.id)-Number(t.id)),p=[...f].sort((e,t)=>Number(e.id)-Number(t.id)),m=f.filter(e=>Number(e.id)<=12),ge={key:`limit`,name:`Лимит, ₽`,contentFormat:`number`},h={key:`status`,name:`Статус`,copyData:e=>e.status,renderCell:({row:e,theme:t})=>(0,l.jsx)(o.Container,{direction:`row`,alignItems:`flex-start`,padding:{top:4,left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,l.jsx)(o.Badge,{...le(e.status)})})},g=(e,t,n)=>({...e===`limit`?ge:se.find(t=>t.key===e),width:t,...n}),_=e=>e.reduce((e,t)=>e+(`children`in t?_([...t.children]):Number(t.width)),0),v=32,y=({columnConfig:e,data:t=m,rowsCount:n=t.length,merge:r,config:i,extraWidth:ee=0,extraHeight:a=0})=>(0,l.jsx)(ie,{tableConfig:{...ae,containerStyle:oe([{width:_(e)}],n,{extraWidth:ee,extraHeight:a}),mergeCells:r,...i},columnConfig:e,rows:t}),b=({items:e})=>(0,l.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(388px, 1fr))`,gap:16},children:e.map(({label:e,table:t})=>(0,l.jsxs)(`div`,{children:[(0,l.jsx)(ee,{style:{marginBottom:8},children:e}),t]},e))}),x=32,S=[g(`number`,90),g(`supplier`,170),{key:`budget`,name:`Бюджет`,children:[g(`amount`,110),g(`limit`,110)]},{key:`approval`,name:`Согласование`,children:[g(`status`,150),g(`dueDate`,110)]}],C={mergeByCellValues:[`department`]},w={name:`Объединённые ячейки в строках и в шапке`,render:()=>{let e=[g(`department`,195),...S.filter(e=>e.key!==`number`)];return(0,l.jsx)(y,{columnConfig:e,merge:C,extraHeight:x})}},T=[g(`department`,180),g(`number`,90),g(`amount`,110)],E={name:`Пара: одинаковые значения рядом`,render:()=>(0,l.jsx)(s,{goodText:`Строки одного подразделения стоят рядом`,badText:`Подразделения вперемешку, объединять нечего`,good:(0,l.jsx)(y,{columnConfig:T,data:m.slice(0,10),merge:C}),bad:(0,l.jsx)(y,{columnConfig:T,data:p.slice(0,10),merge:C})})},D=[g(`department`,130),{...h,width:160},g(`number`,90)],O={name:`Пара: одинаковые статусы в разных подразделениях`,render:()=>(0,l.jsx)(s,{goodText:`Статусы объединены внутри своего подразделения`,badText:`Один статус накрыл два подразделения`,good:(0,l.jsx)(y,{columnConfig:D,data:f.slice(0,10),merge:{mergeByCellValues:[`department`,{colKey:`status`,value:e=>`${e.department}/${e.status}`}]}}),bad:(0,l.jsx)(y,{columnConfig:D,data:f.slice(0,10),merge:{mergeByCellValues:[`department`,`status`]}})})},_e=e=>({...e,id:`section-${e.department}`,number:e.department,supplier:e.department,amount:e.department,dueDate:e.department}),k=m.slice(0,10).flatMap((e,t,n)=>e.department===n[t-1]?.department?[e]:[_e(e),e]),A=({id:e})=>e.startsWith(`section`),j=[g(`number`,120,{renderCell:({row:e,theme:t})=>A(e)?(0,l.jsx)(o.Container,{alignItems:`center`,padding:{left:t.cellHorizontalPadding},children:(0,l.jsx)(o.Text,{font:t.baseFontStyle.replace(`400`,`600`),color:t.textDark,children:e.department})}):e.number}),g(`supplier`,240,{sortingType:`stringSort`}),g(`amount`,160,{sortingType:`numberSort`}),g(`dueDate`,140)],M={rowKeyGetter:e=>e.id,mergedCellsRegions:k.filter(A).map(({id:e})=>({rowKeys:[e],colKeys:j.map(({key:e})=>e)}))},N={name:`Заголовки разделов на всю ширину`,render:()=>(0,l.jsx)(y,{columnConfig:j,data:k,merge:M})},P=e=>{if(!e)return k;let{columnKey:t,direction:n}=e,r=n===`ASC`?1:-1,i=(e,n)=>t===`amount`?e.amount-n.amount:e.supplier.localeCompare(n.supplier,`ru`);return k.filter(A).flatMap(e=>[e,...k.filter(t=>!A(t)&&t.department===e.department).sort((e,t)=>r*i(e,t))])},F=()=>{let e=(0,c.useState)([{columnKey:`amount`,direction:`DESC`}]),[[t]]=e,n=(0,c.useMemo)(()=>P(t),[t]);return(0,l.jsx)(y,{columnConfig:j,data:n,merge:M,config:{sorting:{state:e,manualSorting:!0}}})},I={name:`Сортировка внутри разделов`,render:()=>(0,l.jsx)(F,{})},L=`Уточняется у контрагента`,R=[`3`,`8`,`11`],z=[...p.filter(({id:e})=>R.includes(e)),...p.filter(({id:e})=>!R.includes(e)).slice(0,6)].map(e=>{let t=R.includes(e.id),n=t?L:e.amount.toLocaleString(`ru-RU`);return{...e,amount:n,dueDate:t?L:e.dueDate}}),B=[g(`number`,90),g(`supplier`,180),g(`status`,160),g(`amount`,205,{contentFormat:{alignContent:`right`}}),g(`dueDate`,205)],V=()=>{let[e,t]=(0,c.useState)(!0);return(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`div`,{style:{marginBottom:12},children:(0,l.jsx)(a,{size:`s`,view:`secondary`,text:e?`Разъединить`:`Объединить`,onClick:()=>t(e=>!e)})}),(0,l.jsx)(y,{columnConfig:B,data:z,merge:{rowKeyGetter:e=>e.id,mergedCellsRegions:e?[{rowKeys:R,colKeys:[`amount`,`dueDate`],mergedCellsAlign:{horizontal:`left`}}]:[]}})]})},H={name:`Одна ячейка на несколько строк и колонок`,render:()=>(0,l.jsx)(V,{})},U={name:`Общее название над колонками`,render:()=>(0,l.jsx)(y,{columnConfig:S,data:p.slice(0,9),extraHeight:x})},W={name:`Подписи в объединённых ячейках`,render:()=>(0,l.jsx)(y,{columnConfig:[g(`department`,210),{key:`departmentLimit`,name:`Лимит подразделения, ₽`,width:220,contentFormat:`number`},g(`number`,100),g(`supplier`,180),g(`amount`,130)],data:f,rowsCount:10,merge:{mergeByCellValues:[`department`,{colKey:`departmentLimit`,value:e=>e.department}]}})},G={mergeByCellValues:[`department`,{colKey:`supplier`,value:e=>`${e.department}/${e.supplier}`}]},K=[g(`department`,210),g(`supplier`,190),g(`number`,110),g(`amount`,130),g(`dueDate`,120)],q={name:`Подсветка при наведении и выделении`,render:()=>(0,l.jsx)(y,{columnConfig:K,data:f.slice(0,14),merge:G,config:{rowMarkers:{startIndex:1},cellsSelection:{mode:`multi-range-cell`}},extraWidth:v})},ve=()=>{let e=(0,c.useState)(()=>new Set([`7`]));return(0,l.jsx)(y,{columnConfig:K,data:f.slice(0,14),merge:G,config:{selecting:{state:e,rowKeyGetter:e=>e.id}},extraWidth:v})},J={name:`Чекбоксы и объединённые ячейки`,render:()=>(0,l.jsx)(ve,{})},ye=[g(`department`,190,{sortingType:`stringSort`}),g(`number`,85),g(`amount`,120,{sortingType:`numberSort`})],Y=({by:e})=>{let t=(0,c.useState)([{columnKey:e,direction:`ASC`}]);return(0,l.jsx)(y,{columnConfig:ye,merge:C,config:{sorting:{state:t}}})},X={name:`Сортировка объединённых ячеек`,render:()=>(0,l.jsx)(b,{items:[{label:`По подразделению: каждое в одной ячейке`,table:(0,l.jsx)(Y,{by:`department`})},{label:`По сумме: часть подразделений разошлась`,table:(0,l.jsx)(Y,{by:`amount`})}]})},Z=e=>({type:`constant`,options:e.map(e=>({value:e,text:e}))}),be=()=>{let e=(0,c.useState)({status:[`Согласована`,`На согласовании`]});return(0,l.jsx)(y,{columnConfig:[g(`department`,210),g(`number`,110),g(`supplier`,190),g(`amount`,130),g(`status`,180,{filtering:{component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:Z(fe)}})],data:f.filter(({id:e})=>Number(e)<=13),rowsCount:9,merge:C,config:{filtering:{state:e,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}}},extraHeight:34})},Q={name:`Фильтр и объединённые ячейки`,render:()=>(0,l.jsx)(be,{})},xe=[g(`department`,240,{editingCell:{component:`select`,options:Z([...new Set(f.map(({department:e})=>e))])}}),g(`number`,110),g(`supplier`,190,{editingCell:{component:`inputString`}}),g(`amount`,140,{editingCell:{component:`inputNumber`}})],Se=()=>{let[e,t]=(0,c.useState)(m),[n,r]=(0,c.useState)(m);return(0,l.jsx)(y,{columnConfig:xe,data:n,merge:C,config:{controlBlock:{massActionPanel:{buttons:[],show:!1}},editing:{defaultEnabled:!0,rowKeyGetter:e=>e.id,onRowsChange:r,onSave:e=>{t(n),e()},onCancel:t=>{r(e),t()}}},extraHeight:41})},$={name:`Правка объединённой ячейки`,render:()=>(0,l.jsx)(Se,{})},Ce=[`Overview`,`PairNeighbors`,`PairSameNames`,`SectionRows`,`SectionSorting`,`Block`,`Header`,`Align`,`Highlight`,`Checkboxes`,`Sorting`,`Filtering`,`Editing`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Объединённые ячейки в строках и в шапке',
  render: () => {
    const columnConfig: Columns = [base('department', 195), ...headerColumns.filter(column => column.key !== 'number')];
    return <MergeTable columnConfig={columnConfig} merge={DEPARTMENT} extraHeight={HEADER_ROW} />;
  }
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Пара: одинаковые значения рядом',
  render: () => <DocPair goodText="Строки одного подразделения стоят рядом" badText="Подразделения вперемешку, объединять нечего" good={<MergeTable columnConfig={pairColumns} data={short.slice(0, 10)} merge={DEPARTMENT} />} bad={<MergeTable columnConfig={pairColumns} data={byNumber.slice(0, 10)} merge={DEPARTMENT} />} />
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Пара: одинаковые статусы в разных подразделениях',
  render: () => <DocPair goodText="Статусы объединены внутри своего подразделения" badText="Один статус накрыл два подразделения" good={<MergeTable columnConfig={statusColumns} data={byDepartment.slice(0, 10)} merge={{
    mergeByCellValues: ['department', {
      colKey: 'status',
      value: row => \`\${row.department}/\${row.status}\`
    }]
  }} />} bad={<MergeTable columnConfig={statusColumns} data={byDepartment.slice(0, 10)} merge={{
    mergeByCellValues: ['department', 'status']
  }} />} />
}`,...O.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Заголовки разделов на всю ширину',
  render: () => <MergeTable columnConfig={sectionColumns} data={sectionRows} merge={SECTIONS} />
}`,...N.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка внутри разделов',
  render: () => <SectionSortTable />
}`,...I.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Одна ячейка на несколько строк и колонок',
  render: () => <BlockTable />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Общее название над колонками',
  render: () => <MergeTable columnConfig={headerColumns} data={byNumber.slice(0, 9)} extraHeight={HEADER_ROW} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Подписи в объединённых ячейках',
  render: () => <MergeTable columnConfig={[base('department', 210), {
    key: 'departmentLimit',
    name: 'Лимит подразделения, ₽',
    width: 220,
    contentFormat: 'number'
  }, base('number', 100), base('supplier', 180), base('amount', 130)]} data={byDepartment} rowsCount={10} merge={{
    mergeByCellValues: ['department', {
      colKey: 'departmentLimit',
      value: row => row.department
    }]
  }} />
}`,...W.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Подсветка при наведении и выделении',
  render: () => <MergeTable columnConfig={levelColumns} data={byDepartment.slice(0, 14)} merge={BY_SUPPLIER} config={{
    rowMarkers: {
      startIndex: 1
    },
    cellsSelection: {
      mode: 'multi-range-cell'
    }
  }} extraWidth={SERVICE_WIDTH} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Чекбоксы и объединённые ячейки',
  render: () => <CheckboxTable />
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка объединённых ячеек',
  render: () => <Variants items={[{
    label: 'По подразделению: каждое в одной ячейке',
    table: <SortTable by="department" />
  }, {
    label: 'По сумме: часть подразделений разошлась',
    table: <SortTable by="amount" />
  }]} />
}`,...X.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Фильтр и объединённые ячейки',
  render: () => <FilterTable />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Правка объединённой ячейки',
  render: () => <EditTable />
}`,...$.parameters?.docs?.source}}}})))()}export{$ as a,q as c,O as d,N as f,we as h,J as i,w as l,X as m,H as n,Q as o,I as p,me as r,U as s,W as t,E as u};