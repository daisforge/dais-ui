import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-DgylYlVj.js";import{Fn as o,Jr as s,Pn as c,ui as ee}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{Yg as te,aN as ne,aP as l,kY as re,lG as ie,qP as ae,zo as u}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as d}from"./icons-CjvhK2Uf.js";import{i as oe,r as f}from"./TableCanvas-Iz66_hBx.js";import{_ as p,a as m,c as h,l as g,o as se,u as ce}from"./tableDemo-DnxfOPB0.js";var _=t({Columns:()=>K,MassActionsWidth:()=>Z,Overview:()=>B,PaginationWidth:()=>J,SidebarNarrow:()=>X,ToolsEditing:()=>G,ToolsSteps:()=>W,__namedExportsOrder:()=>Q,default:()=>b}),v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),oe(),ee(),d(),v=n(),i(),se(),y=r(),b={title:`Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Адаптив таблицы`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},x=49,S=20,C=()=>void 0,w=e=>e.id,T=(...e)=>e.map(([e,t])=>({...h.find(t=>t.key===e),width:t})),E=T([`number`,110],[`supplier`,246],[`amount`,150],[`status`,190],[`dueDate`,130]),D={showInControl:!0,default:`medium`},O={text:`Выгрузить`,tooltipText:`Выгрузить`,contentLeft:(0,y.jsx)(l,{color:`inherit`}),dropdownIconRender:({rowSize:e})=>(0,y.jsx)(l,{size:e===`big`?`s`:`xs`,color:`inherit`})},k={value:`refresh`,label:`Обновить`,Icon:te,onClick:C},A={value:`add-row`,label:`Добавить строку`,Icon:u,onClick:C,canBeCompressedInToolsMenu:!1},j={type:`button`,text:`Выгрузить`,view:`secondary`,contentLeft:(0,y.jsx)(ne,{size:`s`,color:`inherit`}),onClick:C},M={type:`button`,text:`Напомнить`,view:`secondary`,contentLeft:(0,y.jsx)(re,{size:`s`,color:`inherit`}),onClick:C},N={type:`button`,text:`Согласовать`,view:`accent`,contentLeft:(0,y.jsx)(ae,{size:`s`,color:`inherit`}),onClick:C},P={type:`button`,text:`Сменить срок`,view:`secondary`,contentLeft:(0,y.jsx)(ie,{size:`s`,color:`inherit`}),onClick:C},F=860,I=320,L=({start:e=F,children:t})=>{let[n,r]=(0,v.useState)(e);return(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`div`,{style:{maxWidth:360,marginBottom:16},children:(0,y.jsx)(c,{size:`s`,min:I,max:F,value:n,onChange:r,label:`Ширина таблицы ${n} px`})}),(0,y.jsx)(`div`,{style:{maxWidth:n},children:t})]})},R=()=>{let[e,t]=(0,v.useState)(1),[n,r]=(0,v.useState)(S),[i,a]=(0,v.useState)(``),o=i.trim().toLowerCase(),s=ce.filter(e=>[e.number,e.supplier,e.status,e.dueDate,e.amount].some(e=>String(e).toLowerCase().includes(o)));return{config:{count:s.length,perPage:n,value:e,responsiveSlots:!0,onChange:(e,i,a)=>{i&&i!==n?(r(i),t(1)):e&&t(e),a()}},rows:s.slice((e-1)*n,e*n),query:[i,e=>{a(e),t(1)}]}},z=()=>{let e=R(),t=(0,v.useState)(()=>new Set([`2`,`3`]));return(0,y.jsx)(f,{tableConfig:{...p,containerStyle:{height:m([],10,{extraHeight:90}).height},rowSize:D,fullScreenEnabled:!0,columnsControl:{enable:!0,pinnedDefault:[`number`]},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},selecting:{state:t,rowKeyGetter:w},pagination:e.config,controlBlock:{rightSideInner:[O],customFeatures:[k],massActionPanel:{buttons:[j,M,N]}},searching:{enabled:!0,manualSearching:!0,searchQueryState:e.query}},columnConfig:E,rows:e.rows})},B={name:`Реестр заявок с ползунком ширины`,render:()=>(0,y.jsx)(L,{children:(0,y.jsx)(z,{})})},V=a.div`
  > * {
    min-height: 0 !important;
    overflow: visible !important;
  }

  .rdg-table-sidebar-layout {
    height: 0 !important;
    min-height: 0 !important;
    overflow: visible !important;
  }

  /* Подсказки кнопок рисуются внутри области таблицы, поэтому прячем только саму сетку */
  .gdg-table {
    display: none !important;
  }

  [role='button'][aria-expanded] {
    cursor: default !important;
  }
`,H=({text:e,width:t,isEditing:n=!1})=>{let r=(0,v.useState)(n);return(0,y.jsxs)(`div`,{children:[(0,y.jsx)(s,{style:{marginBottom:8},children:`${t} px. ${e}`}),(0,y.jsx)(V,{style:{maxWidth:t},children:(0,y.jsx)(f,{tableConfig:{...p,rowSize:D,fullScreenEnabled:!0,containerStyle:{height:`auto`},searching:{enabled:!0},columnsControl:{enable:!0},keyText:{showInControl:!0,controlBlock:{},sidebar:{}},editing:{enabled:r,rowKeyGetter:w,onRowsChange:C,onSave:e=>e(),onCancel:e=>e()},controlBlock:{massActionPanel:{buttons:[],show:!1},rightSideInner:r[0]?[]:[O],customFeatures:[r[0]?A:k]},collapsing:{collapsedState:[!0,C]}},columnConfig:h,rows:g})})]})},U=({children:e})=>(0,y.jsx)(`div`,{style:{display:`grid`,gap:20,gridTemplateColumns:`100%`},children:e}),W={name:`Как сворачивается тулз-меню`,render:()=>(0,y.jsxs)(U,{children:[(0,y.jsx)(H,{width:840,text:`Помещается всё`}),(0,y.jsx)(H,{width:740,text:`Справа остались иконки`}),(0,y.jsx)(H,{width:620,text:`«Редактировать» тоже без подписи`}),(0,y.jsx)(H,{width:560,text:`Часть кнопок под тремя точками`}),(0,y.jsx)(H,{width:440,text:`Остальные кнопки тоже под тремя точками`})]})},G={name:`Тулз-меню при редактировании`,render:()=>(0,y.jsxs)(U,{children:[(0,y.jsx)(H,{isEditing:!0,width:860,text:`Помещается всё`}),(0,y.jsx)(H,{isEditing:!0,width:740,text:`«Отменить» и «Сохранить» без подписей`}),(0,y.jsx)(H,{isEditing:!0,width:520,text:`Часть кнопок под тремя точками`})]})},K={name:`Колонки в узкой таблице`,render:()=>(0,y.jsx)(L,{start:520,children:(0,y.jsx)(f,{tableConfig:{...p,containerStyle:{height:m([],9).height},columnsControl:{enable:!0,pinnedDefault:[`number`]}},columnConfig:E,rows:g})})},q=()=>{let{rows:e,config:t}=R();return(0,y.jsx)(f,{tableConfig:{...p,containerStyle:{height:m([],9,{extraHeight:x}).height},pagination:t},columnConfig:E,rows:e})},J={name:`Пагинация при разной ширине`,render:()=>(0,y.jsx)(L,{start:620,children:(0,y.jsx)(q,{})})},Y=({actions:e,config:t})=>{let n=(0,v.useState)(()=>new Set([`1`,`2`,`3`]));return(0,y.jsx)(f,{tableConfig:{...p,containerStyle:{height:m([],10).height},selecting:{state:n,rowKeyGetter:w},controlBlock:{show:!1,massActionPanel:{buttons:e}},...t},columnConfig:E,rows:g})},X={name:`Открытый сайдбар в узкой таблице`,render:()=>(0,y.jsx)(`div`,{style:{maxWidth:720},children:(0,y.jsx)(Y,{actions:[j,N],config:{containerStyle:{height:m([],15).height},columnsControl:{enable:!0,pinnedDefault:[`number`]},rightSidebarConfig:{enabled:!0,width:330,defaultOpen:!0,defaultTabs:[{id:`tableSettings`,showInSidebar:!1},{id:`filtering`,showInSidebar:!1}]}}})})},Z={name:`Панель массовых действий при разной ширине`,render:()=>(0,y.jsx)(L,{start:680,children:(0,y.jsx)(Y,{actions:[j,M,P,N]})})},Q=[`Overview`,`ToolsSteps`,`ToolsEditing`,`Columns`,`PaginationWidth`,`SidebarNarrow`,`MassActionsWidth`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с ползунком ширины',
  render: () => <Resizer>
      <FullTable />
    </Resizer>
}`,...B.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Как сворачивается тулз-меню',
  render: () => <Stack>
      <Strip width={840} text="Помещается всё" />
      <Strip width={740} text="Справа остались иконки" />
      <Strip width={620} text="«Редактировать» тоже без подписи" />
      <Strip width={560} text="Часть кнопок под тремя точками" />
      <Strip width={440} text="Остальные кнопки тоже под тремя точками" />
    </Stack>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Тулз-меню при редактировании',
  render: () => <Stack>
      <Strip isEditing width={860} text="Помещается всё" />
      <Strip isEditing width={740} text="«Отменить» и «Сохранить» без подписей" />
      <Strip isEditing width={520} text="Часть кнопок под тремя точками" />
    </Stack>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Колонки в узкой таблице',
  render: () => <Resizer start={520}>
      <TableCanvas tableConfig={{
      ...tableBase,
      containerStyle: {
        height: fitTable([], 9).height
      },
      columnsControl: {
        enable: true,
        pinnedDefault: ['number']
      }
    }} columnConfig={mainColumns} rows={purchaseRows} />
    </Resizer>
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Пагинация при разной ширине',
  render: () => <Resizer start={620}>
      <PagesTable />
    </Resizer>
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Открытый сайдбар в узкой таблице',
  render: () => <div style={{
    maxWidth: 720
  }}>
      <ActionsTable actions={[exportRows, approve]} config={{
      containerStyle: {
        height: fitTable([], 15).height
      },
      columnsControl: {
        enable: true,
        pinnedDefault: ['number']
      },
      rightSidebarConfig: {
        enabled: true,
        width: 330,
        defaultOpen: true,
        defaultTabs: [{
          id: 'tableSettings',
          showInSidebar: false
        }, {
          id: 'filtering',
          showInSidebar: false
        }]
      }
    }} />
    </div>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Панель массовых действий при разной ширине',
  render: () => <Resizer start={680}>
      <ActionsTable actions={[exportRows, remind, changeDate, approve]} />
    </Resizer>
}`,...Z.parameters?.docs?.source}}}})))()}export{J as a,W as c,B as i,$ as l,K as n,X as o,Z as r,G as s,_ as t};