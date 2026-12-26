import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{i,n as ee,r as a,t as o}from"./TableCanvas-Iz66_hBx.js";import{_ as s,a as c,c as te,l,o as ne,r as re,s as ie,t as ae}from"./tableDemo-DnxfOPB0.js";import{n as oe,t as se}from"./DocPair-t3rbUkPR.js";var ce=t({Format:()=>Q,Overview:()=>D,PairTypes:()=>z,PinnedLabel:()=>F,SettingsPanel:()=>B,SeveralRows:()=>O,Subtotals:()=>N,Types:()=>L,WithEditing:()=>q,WithFilter:()=>U,WithPagination:()=>K,WithSelected:()=>J,WithTree:()=>Z,__namedExportsOrder:()=>ve,default:()=>f}),u,d,f,p,m,le,h,g,_,v,y,ue,b,x,S,C,w,T,E,D,de,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,fe,pe,me,q,he,J,ge,Y,X,_e,Z,Q,ve;function $(){return($=e((()=>{ee(),i(),u=n(),oe(),ne(),d=r(),f={title:`Organisms/TableCanvas/Для дизайнеров/Строки/Итоговые строки`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}},decorators:[e=>{let[t,n]=(0,u.useState)(!1);return(0,u.useEffect)(()=>{document.fonts.load(`600 14px "SB Sans Text"`,`Итого 0123`).finally(()=>n(!0))},[]),t?(0,d.jsx)(e,{}):(0,d.jsx)(`div`,{style:{minHeight:320}})}]},p=34,m=48,le=32,h=e=>e.toLocaleString(`ru-RU`),g=l.map(e=>{let t=ie(e);return{...e,limit:t,rest:t-e.amount,used:Math.round(e.amount/t*100)}}),_=(e,t)=>e.reduce((e,n)=>e+(n[t]??0),0),v=(e,t,n)=>({value:h(_(e,t)),type:n}),y=e=>Math.round(e.reduce((e,{used:t=0})=>e+t,0)/e.length),ue=new Set([`amount`,`limit`,`rest`,`used`]),b=({row:e,column:t,theme:n})=>{let r=e[t.key];if(!r)return``;let i=ue.has(t.key);return(0,d.jsxs)(o.Container,{direction:`row`,alignItems:`center`,justifyContent:i?`flex-end`:`flex-start`,gap:6,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},style:{width:`100%`},children:[r.type?(0,d.jsx)(o.Text,{font:n.baseFontStyle,color:n.tokens.textSecondary,children:r.type}):null,(0,d.jsx)(o.Text,{font:n.baseFontStyle.replace(`400`,`600`),color:r.negative?n.tokens.textNegative:n.textDark,children:r.value})]})},x=[{key:`limit`,name:`Лимит, ₽`,contentFormat:`number`},{key:`rest`,name:`Остаток, ₽`,contentFormat:`number`},{key:`used`,name:`Использовано, %`,contentFormat:`number`}],S=e=>e.map(([e,t])=>({...[...te,...x].find(t=>t.key===e),width:t,renderSummaryCell:b})),C=S([[`supplier`,220],[`number`,100],[`amount`,160],[`status`,170],[`dueDate`,130]]),w=({columnConfig:e=C,data:t=g.slice(0,9),summary:n=[{supplier:{value:`Итого`},amount:v(t,`amount`)}],visibleRows:r=t.length,extraWidth:i=0,extraHeight:ee=0,maxWidth:o,config:te={}})=>{let l=c(e,r+n.length,{extraWidth:i,extraHeight:ee});return(0,d.jsx)(a,{tableConfig:{...s,containerStyle:{...l,maxWidth:o??l.maxWidth},summaryRows:{showDefault:!0,showInControl:!1},...te},columnConfig:e,rows:t,bottomSummaryRows:n})},T=C.map(e=>{let t={supplier:`stringSort`,number:`stringSort`,amount:`numberSort`,dueDate:re}[e.key];return t?{...e,sortingType:t}:e}),E=()=>{let e=(0,u.useState)([{columnKey:`amount`,direction:`DESC`}]);return(0,d.jsx)(w,{columnConfig:T,data:g,visibleRows:11,config:{sorting:{state:e}}})},D={name:`Реестр заявок с итоговой строкой внизу`,render:()=>(0,d.jsx)(E,{})},de=g.filter(({status:e})=>e===`Согласована`),O={name:`Две итоговые строки`,render:()=>(0,d.jsx)(w,{data:g,visibleRows:9,summary:[{supplier:{value:`Итого по согласованным`},amount:v(de,`amount`)},{supplier:{value:`Итого по всем заявкам`},amount:v(g,`amount`)}]})},k=`subtotal-`,A=({id:e})=>e.startsWith(k),j=[...new Set(g.map(({department:e})=>e))].flatMap(e=>{let t=g.filter(t=>t.department===e);return[{...t[0],id:k+e,supplier:e,number:``,amount:_(t,`amount`)},...t]}),M=S([[`supplier`,260],[`number`,120],[`amount`,180]]).map(e=>({...e,renderCell:({row:t,theme:n})=>{let r=t[e.key]??``;return(0,d.jsx)(o.Container,{direction:`row`,alignItems:`center`,justifyContent:e.key===`amount`?`flex-end`:`flex-start`,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},style:{width:`100%`},children:(0,d.jsx)(o.Text,{font:A(t)?n.baseFontStyle.replace(`400`,`600`):n.baseFontStyle,color:n.textDark,children:typeof r==`number`?h(r):r})})}})),N={name:`Промежуточные итоги прилипают под шапкой`,render:()=>(0,d.jsx)(w,{columnConfig:M,data:j,visibleRows:13,summary:[{supplier:{value:`Итого`},amount:v(g,`amount`)}],config:{stickyRows:A}})},P=S([[`supplier`,180],[`number`,120],[`status`,180],[`limit`,150],[`amount`,150],[`rest`,150]]),F={name:`Подпись «Итого» в закреплённой колонке`,render:()=>(0,d.jsx)(w,{columnConfig:P,maxWidth:700,summary:[{supplier:{value:`Итого`},limit:v(g.slice(0,9),`limit`),amount:v(g.slice(0,9),`amount`),rest:v(g.slice(0,9),`rest`)}],config:{columnsControl:{enable:!0,reorderingHeader:!1,pinnedDefault:[`supplier`]}}})},I=g.slice(0,12),L={name:`Разные типы итогов в одной строке`,render:()=>(0,d.jsx)(w,{columnConfig:S([[`number`,84],[`supplier`,160],[`limit`,176],[`amount`,150],[`rest`,156],[`used`,130]]),data:I,summary:[{number:{value:`Итого`},supplier:{type:`Уникальных`,value:String(new Set(I.map(({supplier:e})=>e)).size)},limit:{type:`Максимум`,value:h(Math.max(...I.map(({limit:e=0})=>e)))},amount:v(I,`amount`,`Сумма`),rest:v(I,`rest`,`Формула`),used:{type:`Среднее`,value:String(y(I))}}]})},R=({withTypes:e})=>{let t=g.slice(0,9);return(0,d.jsx)(w,{columnConfig:S([[`number`,80],[`amount`,150],[`used`,130]]),data:t,summary:[{number:{value:`Итого`},amount:v(t,`amount`,e?`Сумма`:void 0),used:{value:String(y(t)),type:e?`Среднее`:void 0}}]})},z={name:`Тип итога подписан и не подписан`,render:()=>(0,d.jsx)(se,{goodText:`Типы в колонках разные, каждый подписан`,badText:`Непонятно, что сложили, а что усреднили`,good:(0,d.jsx)(R,{withTypes:!0}),bad:(0,d.jsx)(R,{withTypes:!1})})},B={name:`Переключатель «Итоговые строки» в правом сайдбаре`,render:()=>(0,d.jsx)(w,{columnConfig:S([[`supplier`,200],[`number`,100],[`amount`,160]]),data:g,visibleRows:11,maxWidth:828,config:{summaryRows:{showDefault:!0,showInControl:!0},rightSidebarConfig:{enabled:!0,width:320,defaultOpen:!0}}})},V=C.map(e=>e.key===`status`?{...e,filtering:{component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(String(t))},selectOptions:{type:`constant`,options:ae.map(e=>({value:e,text:e}))}}}:e),H=()=>{let e=(0,u.useState)({status:[`Согласована`]}),[{status:t}]=e,n=g.filter(e=>!t.length||t.includes(e.status));return(0,d.jsx)(w,{columnConfig:V,data:g,visibleRows:10,extraHeight:p,summary:[{supplier:{value:`Итого`},amount:v(n,`amount`)}],config:{filtering:{state:e,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}}}})},U={name:`Итог по отфильтрованным строкам`,render:()=>(0,d.jsx)(H,{})},W=10,G=()=>{let[e,t]=(0,u.useState)(1);return(0,d.jsx)(w,{data:g.slice((e-1)*W,e*W),visibleRows:W,extraHeight:m,summary:[{supplier:{value:`Итого`},amount:v(g,`amount`)}],config:{pagination:{count:g.length,perPage:W,value:e,hasPerPage:!1,hasQuickJump:!1,onChangePageValue:e=>e&&t(e)}}})},K={name:`Итог по всем страницам`,render:()=>(0,d.jsx)(G,{})},fe=C.filter(({key:e})=>e!==`status`).map(e=>e.key===`supplier`?{...e,editingCell:{component:`inputString`}}:e.key===`amount`?{...e,editingCell:{component:`inputNumber`}}:e),pe={id:`new`,number:``,supplier:``,department:``,status:`Черновик`,dueDate:``},me=()=>{let[e,t]=(0,u.useState)(()=>[...g.slice(0,9),pe]);return(0,d.jsx)(w,{columnConfig:fe,data:e,config:{editing:{defaultEnabled:!0,showButtons:!1,rowKeyGetter:e=>e.id,onRowsChange:e=>t([...e])}}})},q={name:`Итог пересчитывается при правке суммы`,render:()=>(0,d.jsx)(me,{})},he=()=>{let e=g.slice(0,12),t=(0,u.useState)(()=>new Set([`2`,`5`])),[n]=t,r=e.filter(({id:e})=>n.has(e));return(0,d.jsx)(w,{data:e,extraWidth:le,summary:[r.length?{supplier:{value:`Итого по выбранным (${r.length})`},amount:v(r,`amount`)}:{supplier:{value:`Итого`},amount:v(e,`amount`)}],config:{selecting:{state:t,rowKeyGetter:e=>e.id},controlBlock:{show:!1,massActionPanel:{bottom:56,buttons:[{type:`button`,text:`Согласовать`,view:`secondary`},{type:`button`,text:`Скачать`,view:`secondary`}]}}}})},J={name:`Итого по выбранным строкам и панель над итогом`,render:()=>(0,d.jsx)(he,{})},ge=e=>{let t=l.slice(0,12).filter(t=>t.department===e);return{id:e,title:e,number:``,amount:t.reduce((e,{amount:t})=>e+t,0),children:t.map(({id:e,supplier:t,number:n,amount:r})=>({id:e,title:t,number:n,amount:r}))}},Y=[`Управление делами`,`Служба ИТ`,`Бухгалтерия`,`Маркетинг`,`Управление персоналом`].map(ge),X=[{key:`title`,name:`Подразделение / Контрагент`,width:340,subRow:{isColumnWithArrow:!0,keyOfColumnInSubRow:`title`},renderSummaryCell:b},{key:`number`,name:`Заявка`,width:140,subRow:{parentKeyAsDefault:!0},renderSummaryCell:b},{key:`amount`,name:`Сумма, ₽`,width:200,contentFormat:`number`,subRow:{keyOfColumnInSubRow:`amount`,contentFormat:`number`},renderSummaryCell:b}],_e=()=>{let e=(0,u.useState)(()=>new Set([`Управление делами`,`Служба ИТ`]));return(0,d.jsx)(a,{tableConfig:{...s,containerStyle:c(X,12),summaryRows:{showDefault:!0,showInControl:!1},subRows:{getSubRows:e=>e.children,rowKeyGetter:e=>e.id,expandedIdsState:e}},columnConfig:X,rows:Y,bottomSummaryRows:[{title:{value:`Итого`},amount:{value:h(Y.reduce((e,{amount:t})=>e+t,0))}}]})},Z={name:`Итог таблицы и суммы родительских строк`,render:()=>(0,d.jsx)(_e,{})},Q={name:`Отрицательный итог красным`,render:()=>(0,d.jsx)(w,{columnConfig:S([[`supplier`,200],[`limit`,160],[`amount`,160],[`rest`,160]]),data:I,summary:[{supplier:{value:`Итого`},limit:v(I,`limit`),amount:v(I,`amount`),rest:{...v(I,`rest`),negative:_(I,`rest`)<0}}]})},ve=[`Overview`,`SeveralRows`,`Subtotals`,`PinnedLabel`,`Types`,`PairTypes`,`SettingsPanel`,`WithFilter`,`WithPagination`,`WithEditing`,`WithSelected`,`WithTree`,`Format`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с итоговой строкой внизу',
  render: () => <OverviewTable />
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Две итоговые строки',
  render: () => <RegistryTable data={rows} visibleRows={9} summary={[{
    supplier: {
      value: 'Итого по согласованным'
    },
    amount: sumTotal(agreed, 'amount')
  }, {
    supplier: {
      value: 'Итого по всем заявкам'
    },
    amount: sumTotal(rows, 'amount')
  }]} />
}`,...O.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Промежуточные итоги прилипают под шапкой',
  render: () => <RegistryTable columnConfig={subtotalColumns} data={rowsWithSubtotals} visibleRows={13} summary={[{
    supplier: {
      value: 'Итого'
    },
    amount: sumTotal(rows, 'amount')
  }]} config={{
    stickyRows: isSubtotal
  }} />
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Подпись «Итого» в закреплённой колонке',
  render: () => <RegistryTable columnConfig={pinnedColumns} maxWidth={700} summary={[{
    supplier: {
      value: 'Итого'
    },
    limit: sumTotal(rows.slice(0, 9), 'limit'),
    amount: sumTotal(rows.slice(0, 9), 'amount'),
    rest: sumTotal(rows.slice(0, 9), 'rest')
  }]} config={{
    columnsControl: {
      enable: true,
      reorderingHeader: false,
      pinnedDefault: ['supplier']
    }
  }} />
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Разные типы итогов в одной строке',
  render: () => <RegistryTable columnConfig={pick([['number', 84], ['supplier', 160], ['limit', 176], ['amount', 150], ['rest', 156], ['used', 130]])} data={dozen} summary={[{
    number: {
      value: 'Итого'
    },
    supplier: {
      type: 'Уникальных',
      value: String(new Set(dozen.map(({
        supplier
      }) => supplier)).size)
    },
    limit: {
      type: 'Максимум',
      value: format(Math.max(...dozen.map(({
        limit = 0
      }) => limit)))
    },
    amount: sumTotal(dozen, 'amount', 'Сумма'),
    rest: sumTotal(dozen, 'rest', 'Формула'),
    used: {
      type: 'Среднее',
      value: String(averageUsed(dozen))
    }
  }]} />
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тип итога подписан и не подписан',
  render: () => <DocPair goodText="Типы в колонках разные, каждый подписан" badText="Непонятно, что сложили, а что усреднили" good={<PairTable withTypes />} bad={<PairTable withTypes={false} />} />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Переключатель «Итоговые строки» в правом сайдбаре',
  render: () => <RegistryTable columnConfig={pick([['supplier', 200], ['number', 100], ['amount', 160]])} data={rows} visibleRows={11} maxWidth={828} config={{
    summaryRows: {
      showDefault: true,
      showInControl: true
    },
    rightSidebarConfig: {
      enabled: true,
      width: 320,
      defaultOpen: true
    }
  }} />
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Итог по отфильтрованным строкам',
  render: () => <FilterTable />
}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Итог по всем страницам',
  render: () => <PagedTable />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Итог пересчитывается при правке суммы',
  render: () => <EditTable />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Итого по выбранным строкам и панель над итогом',
  render: () => <SelectedTable />
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Итог таблицы и суммы родительских строк',
  render: () => <TreeTable />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Отрицательный итог красным',
  render: () => <RegistryTable columnConfig={pick([['supplier', 200], ['limit', 160], ['amount', 160], ['rest', 160]])} data={dozen} summary={[{
    supplier: {
      value: 'Итого'
    },
    limit: sumTotal(dozen, 'limit'),
    amount: sumTotal(dozen, 'amount'),
    rest: {
      ...sumTotal(dozen, 'rest'),
      negative: sum(dozen, 'rest') < 0
    }
  }]} />
}`,...Q.parameters?.docs?.source}}}})))()}export{B as a,ce as c,U as d,K as f,$ as h,F as i,L as l,Z as m,D as n,O as o,J as p,z as r,N as s,Q as t,q as u};