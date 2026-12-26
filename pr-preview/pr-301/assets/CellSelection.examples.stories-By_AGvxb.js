import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Jr as i,Jt as a,qt as o,ui as ee}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{c as te,o as s}from"./@daisforge/glide-data-grid-BIBR_m_d.js";import{i as ne,r as c}from"./TableCanvas-Iz66_hBx.js";import{_ as l,a as u,c as d,l as f,o as re}from"./tableDemo-DnxfOPB0.js";import{i as ie,r as ae}from"./Notification-CDgNvfSD.js";import{n as oe,t as se}from"./SplitView-BDkzkFYE.js";import{n as ce,t as p}from"./Widget-B0s9m4gn.js";var le=t({Checkboxes:()=>P,CopyWithGaps:()=>W,OneColumn:()=>j,OneRow:()=>M,OverColors:()=>Z,Overview:()=>E,RowWithPanel:()=>z,SingleCell:()=>A,WholeTable:()=>G,WithCtrl:()=>H,WithShift:()=>V,__namedExportsOrder:()=>Q,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ie(),a(),oe(),te(),ne(),ee(),ce(),m=n(),re(),h=r(),g={title:`Organisms/TableCanvas/Для дизайнеров/Ячейки/Выделение ячеек`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},_=(e,t)=>{let n=d.find(t=>t.key===e);return t?{...n,width:t}:n},v=d.filter(({key:e})=>e!==`department`),y=f.slice(0,9),b=f.slice(0,12),x=(...e)=>{let t=e[e.length-1];return{current:t&&{cell:[0,t.y],range:t,rangeStack:e.slice(0,-1)},rows:s.empty(),columns:s.empty()}},S=(e,t)=>({...x(),current:{cell:[e,t],range:{x:e,y:t,width:1,height:1},rangeStack:[]}}),C=32,w=({initial:e=x(),columnConfig:t=v,data:n=y,config:r,serviceColumns:i=1,mode:a=`multi-range-cell`})=>{let o=(0,m.useState)(e);return(0,h.jsx)(c,{tableConfig:{...l,containerStyle:u(t,n.length,{extraWidth:C*i}),rowMarkers:{startIndex:1},cellsSelection:{mode:a,state:o,focusOnStateChange:!1},...r},columnConfig:t,rows:n})},T=({items:e})=>(0,h.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(260px, 1fr))`,gap:16},children:e.map(({label:e,table:t})=>(0,h.jsxs)(`div`,{children:[(0,h.jsx)(i,{style:{marginBottom:8},children:e}),t]},e))}),E={name:`Выделение в реестре заявок`,render:()=>(0,h.jsx)(w,{data:b,initial:x({x:2,y:2,width:2,height:4})})},D=[...new Set(b.map(e=>e.department))].map(e=>({id:e,title:e,children:b.filter(t=>t.department===e).map(({id:e,supplier:t,amount:n,number:r})=>({id:e,title:t,amount:n,number:r}))})),O=[{key:`title`,name:`Подразделение / Контрагент`,width:320,subRow:{isColumnWithArrow:!0,parentKeyAsDefault:!0}},{key:`number`,name:`Заявка`,width:130,subRow:{parentKeyAsDefault:!0}},{key:`amount`,name:`Сумма, ₽`,width:150,contentFormat:`number`,subRow:{parentKeyAsDefault:!0,contentFormat:`number`}}],k=()=>{let e=(0,m.useState)(()=>S(1,2)),t=(0,m.useState)(()=>new Set([`Управление делами`,`Маркетинг`]));return(0,h.jsx)(c,{tableConfig:{...l,containerStyle:u(O,10,{extraWidth:C}),rowMarkers:{startIndex:1},cellsSelection:{mode:`cell`,state:e,focusOnStateChange:!1},subRows:{getSubRows:e=>e.children,rowKeyGetter:e=>e.id,expandedIdsState:t}},columnConfig:O,rows:D})},A={name:`Одна ячейка и стрелка иерархии`,render:()=>(0,h.jsx)(k,{})},j={name:`Выделение колонки`,render:()=>(0,h.jsx)(w,{initial:x({x:3,y:0,width:1,height:y.length})})},M={name:`Выделение строки по номеру`,render:()=>(0,h.jsx)(w,{initial:x({x:1,y:2,width:v.length,height:1})})},N=()=>{let e=(0,m.useState)(()=>new Set([`3`,`4`,`7`]));return(0,h.jsx)(w,{serviceColumns:2,config:{selecting:{state:e,rowKeyGetter:e=>e.id}}})},P={name:`Строки, отмеченные чекбоксом`,render:()=>(0,h.jsx)(N,{})},F=[_(`number`,90),_(`supplier`,170),_(`amount`,120)],I={"--page-layout-padding-bottom":`calc(100vh - ${u(F,y.length).height}px)`},L=({label:e,value:t})=>(0,h.jsxs)(`div`,{style:{marginBottom:12},children:[(0,h.jsx)(i,{style:{opacity:.56},children:e}),(0,h.jsx)(i,{children:t})]}),R=()=>{let e=(0,m.useState)(2),[t,n]=e,r=(0,m.useState)(()=>new Set([`3`,`6`])),i=(0,m.useState)(()=>S(3,2)),[,a]=i,o=t===void 0?void 0:y[t];return(0,h.jsx)(se,{disableMediaAdaptive:!0,headerHeight:0,style:I,mainContent:(0,h.jsx)(w,{serviceColumns:2,columnConfig:F,config:{cellsSelection:{mode:`cell`,state:i,focusOnStateChange:!1},selecting:{state:r,rowKeyGetter:e=>e.id},highlightActiveType:`row`,highlightActiveRow:{state:e}}}),sidebar:{isOpened:o!==void 0,minWidthPx:300,defaultWidthPercent:38,content:o&&(0,h.jsxs)(p,{containerType:`splitView`,children:[(0,h.jsx)(p.Header,{title:o.number,onClose:()=>{n(void 0),a({rows:s.empty(),columns:s.empty()})}}),(0,h.jsx)(p.Content,{children:(0,h.jsxs)(`div`,{style:{padding:16},children:[(0,h.jsx)(L,{label:`Контрагент`,value:o.supplier}),(0,h.jsx)(L,{label:`Подразделение`,value:o.department}),(0,h.jsx)(L,{label:`Статус`,value:o.status}),(0,h.jsx)(L,{label:`Срок`,value:o.dueDate})]})})]})}})},z={name:`Выбранная строка и панель с деталями`,render:()=>(0,h.jsx)(R,{})},B=[_(`number`,80),_(`supplier`,150)],V={name:`Диапазон ячеек, строк и колонок`,render:()=>(0,h.jsx)(T,{items:[{label:`Ячейки`,table:(0,h.jsx)(w,{columnConfig:B,initial:x({x:2,y:2,width:1,height:4})})},{label:`Строки`,table:(0,h.jsx)(w,{columnConfig:B,initial:x({x:1,y:2,width:2,height:4})})},{label:`Колонки`,table:(0,h.jsx)(w,{columnConfig:[_(`number`,76),_(`supplier`,150)],initial:x({x:1,y:0,width:2,height:y.length})})}]})},H={name:`Отдельные ячейки через Ctrl`,render:()=>(0,h.jsx)(w,{initial:x({x:2,y:0,width:1,height:1},{x:5,y:5,width:1,height:1},{x:3,y:2,width:1,height:2})})},U=()=>{let[e,t]=(0,m.useState)(y),n=(0,m.useState)(()=>new Map),r=(0,m.useMemo)(()=>[_(`number`,100),{..._(`supplier`,200),editingCell:{component:`inputString`}},{..._(`amount`,150),editingCell:{component:`inputNumber`}}],[]);return(0,h.jsx)(o,{children:(0,h.jsx)(w,{data:e,columnConfig:r,initial:x({x:2,y:4,width:1,height:1},{x:2,y:0,width:1,height:3}),config:{editing:{defaultEnabled:!0,rowKeyGetter:e=>e.id,onRowsChange:t,editedCellsState:n},notifications:{onNotification:({level:e,message:t})=>ae({view:e===`error`?`negative`:`warning`,title:t})}}})})},W={name:`Копирование ячеек с пропуском`,render:()=>(0,h.jsx)(U,{})},G={name:`Выделение всей таблицы`,render:()=>(0,h.jsx)(w,{initial:x({x:1,y:0,width:v.length,height:y.length})})},K=[0,-8,4,23,-12,18,3,-8,0],q=e=>K[Number(e.id)-1]??0,J=new Map([[`3`,new Set([`amount`])],[`5`,new Set([`amount`])],[`8`,new Set([`amount`])]]),Y=y.map(e=>({...e,deviation:q(e)})),X=()=>{let[e,t]=(0,m.useState)(Y),n=(0,m.useState)(J),r=(0,m.useMemo)(()=>[_(`number`,90),_(`supplier`,180),{..._(`amount`,140),editingCell:{component:`inputNumber`}},{key:`deviation`,name:`Отклонение от плана, %`,width:200,contentFormat:`number`,themeOverride:({row:e,theme:t})=>{let n=q(e);return n>10?{bgCell:t.bgCellNegative}:n>0?{bgCell:t.bgCellWarning}:n<0?{bgCell:t.bgCellPositive}:void 0}}],[]);return(0,h.jsx)(w,{data:e,columnConfig:r,initial:x({x:2,y:3,width:3,height:4}),config:{editing:{defaultEnabled:!0,rowKeyGetter:e=>e.id,onRowsChange:t,editedCellsState:n}}})},Z={name:`Выделение поверх цветных ячеек`,render:()=>(0,h.jsx)(X,{})},Q=[`Overview`,`SingleCell`,`OneColumn`,`OneRow`,`Checkboxes`,`RowWithPanel`,`WithShift`,`WithCtrl`,`CopyWithGaps`,`WholeTable`,`OverColors`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Выделение в реестре заявок',
  render: () => <SelectionTable data={manyRows} initial={select({
    x: 2,
    y: 2,
    width: 2,
    height: 4
  })} />
}`,...E.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Одна ячейка и стрелка иерархии',
  render: () => <TreeTable />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Выделение колонки',
  render: () => <SelectionTable initial={select({
    x: 3,
    y: 0,
    width: 1,
    height: rows.length
  })} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Выделение строки по номеру',
  render: () => <SelectionTable initial={select({
    x: 1,
    y: 2,
    width: mainColumns.length,
    height: 1
  })} />
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Строки, отмеченные чекбоксом',
  render: () => <CheckboxTable />
}`,...P.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Выбранная строка и панель с деталями',
  render: () => <RowPanelTable />
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Диапазон ячеек, строк и колонок',
  render: () => <Variants items={[{
    label: 'Ячейки',
    table: <SelectionTable columnConfig={smallColumns} initial={select({
      x: 2,
      y: 2,
      width: 1,
      height: 4
    })} />
  }, {
    label: 'Строки',
    table: <SelectionTable columnConfig={smallColumns} initial={select({
      x: 1,
      y: 2,
      width: 2,
      height: 4
    })} />
  }, {
    label: 'Колонки',
    table: <SelectionTable columnConfig={[base('number', 76), base('supplier', 150)]} initial={select({
      x: 1,
      y: 0,
      width: 2,
      height: rows.length
    })} />
  }]} />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Отдельные ячейки через Ctrl',
  render: () => <SelectionTable initial={select({
    x: 2,
    y: 0,
    width: 1,
    height: 1
  }, {
    x: 5,
    y: 5,
    width: 1,
    height: 1
  }, {
    x: 3,
    y: 2,
    width: 1,
    height: 2
  })} />
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Копирование ячеек с пропуском',
  render: () => <CopyTable />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Выделение всей таблицы',
  render: () => <SelectionTable initial={select({
    x: 1,
    y: 0,
    width: mainColumns.length,
    height: rows.length
  })} />
}`,...G.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Выделение поверх цветных ячеек',
  render: () => <ColorsTable />
}`,...Z.parameters?.docs?.source}}}})))()}export{M as a,z as c,H as d,V as f,j as i,A as l,P as n,Z as o,$ as p,W as r,E as s,le as t,G as u};