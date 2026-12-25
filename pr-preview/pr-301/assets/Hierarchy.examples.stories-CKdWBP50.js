import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Jr as i,ui as a}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{G as o,q as s}from"./TableGlide-Do5bcXf-.js";import{i as c,n as ee,r as l,t as u}from"./TableCanvas-CChXTye_.js";import{_ as d,a as f,f as p,h as m,o as te,p as h,v as ne}from"./tableDemo-ChSgpYge.js";import{n as re,t as ie}from"./DocPair-t3rbUkPR.js";var ae=t({Checkboxes:()=>I,Editing:()=>J,ExpandAll:()=>P,Indents:()=>k,Loading:()=>X,Numbers:()=>F,Overview:()=>E,PairFirstColumn:()=>N,Pinned:()=>$,Search:()=>V,ShowMore:()=>Q,Totals:()=>G,__namedExportsOrder:()=>De,default:()=>oe}),g,_,oe,v,se,ce,y,b,x,S,C,w,T,E,D,le,ue,de,O,fe,pe,k,A,j,M,N,me,P,F,he,ge,I,L,_e,R,z,B,ve,V,H,U,ye,W,G,K,q,be,xe,J,Y,Se,Ce,we,Te,X,Z,Ee,Q,$,De;function Oe(){return(Oe=e((()=>{ee(),c(),s(),a(),g=n(),re(),te(),_=r(),oe={title:`Organisms/TableCanvas/Для дизайнеров/Иерархия и группировка/Вложенность и иерархия`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},v=41,se=32,ce=48,y=1500,b={massActionPanel:{buttons:[],show:!1}},x=e=>({getSubRows:e=>e.subRows,rowKeyGetter:e=>e.id,expandedIdsState:e}),S=(e,t={})=>({...h.find(t=>t.key===e),...t}),C=e=>p.find(t=>t.title===e),w=e=>ne(e,(C(e).subRows??[]).flatMap(({subRows:e=[]})=>e).sort((e,t)=>Number(e.id)-Number(t.id))),T=({columnConfig:e=h,data:t=p,expanded:n=[],rowsCount:r,extraWidth:i,extraHeight:a,config:o})=>{let s=(0,g.useState)(()=>new Set(n));return(0,_.jsx)(l,{tableConfig:{...d,containerStyle:f(e,r,{extraWidth:i,extraHeight:a}),subRows:x(s),...o},columnConfig:e,rows:t})},E={name:`Реестр заявок с иерархией`,render:()=>(0,_.jsx)(T,{expanded:[`Управление делами`,`Бумажный журавль`,`Служба ИТ`],rowsCount:13})},D=({items:e})=>(0,_.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(272px, 1fr))`,gap:16},children:e.map(({text:e,table:t})=>(0,_.jsxs)(`div`,{children:[(0,_.jsx)(i,{style:{marginBottom:8},children:e}),t]},e))}),le=[{design:`M`,code:`big`,step:50,rows:10},{design:`S`,code:`medium`,step:36,rows:15},{design:`XS`,code:`small`,step:28,rows:24}],ue=`rgba(124, 58, 237, 0.16)`,de=[ne(`Все подразделения`,[C(`Служба ИТ`),...p.filter(({title:e})=>e!==`Служба ИТ`)])],O=(e,t=0)=>e.flatMap(({id:e,subRows:n=[]})=>[{id:e,level:t},...O(n,t+1)]),fe=(e,t)=>{let n=new Set(O(e).slice(0,t).map(({id:e})=>e)),r=e=>e.filter(({id:e})=>n.has(e)).map(e=>e.subRows?{...e,subRows:r(e.subRows)}:e);return r(e)},pe=({code:e,step:t,rows:n})=>{let r=(0,g.useMemo)(()=>fe(de,n),[n]),i=O(r),{rowHeight:a,cellHorizontalPadding:s}=o[e],c=[S(`title`,{name:`Название`,width:270,subRow:{isColumnWithArrow:!0,parentKeyAsDefault:!0,hideHeaderExpandAllArrow:!0}})],[ee,u]=(0,g.useState)(()=>new Set(i.map(({id:e})=>e))),p=i.every(({id:e})=>ee.has(e));return(0,_.jsxs)(`div`,{style:{position:`relative`},children:[(0,_.jsx)(l,{tableConfig:{...d,rowSize:{showInControl:!1,default:e},containerStyle:{...f(c,15)},subRows:x([ee,u])},columnConfig:c,rows:r}),p&&i.map(({id:e,level:n},r)=>(0,_.jsx)(`div`,{style:{position:`absolute`,left:1,top:34+a*r,width:s+t*n,height:a-1,backgroundColor:ue,pointerEvents:`none`}},e))]})},k={name:`Четыре уровня и отступы в размерах M, S и XS`,render:()=>(0,_.jsx)(D,{items:le.map(e=>({text:`${e.design}, шаг ${e.step} px`,table:(0,_.jsx)(pe,{...e})}))})},A=p.flatMap(({subRows:e=[]})=>e),j=(e,t={})=>S(`title`,{name:`Контрагент / Заявка`,width:e,...t}),M=[`Бумажный журавль`,`Медный чайник`],N={name:`Место колонки с уровнями`,render:()=>(0,_.jsx)(ie,{goodText:`Уровни в первой колонке`,badText:`Уровни в середине таблицы`,good:(0,_.jsx)(T,{data:A,expanded:M,rowsCount:9,columnConfig:[j(210),S(`amount`,{width:86,name:`Сумма`}),S(`dueDate`,{width:90})]}),bad:(0,_.jsx)(T,{data:A,expanded:M,rowsCount:9,columnConfig:[S(`dueDate`,{width:90}),j(210),S(`amount`,{width:86,name:`Сумма`})]})})},me=[j(180,{name:`Контрагент`}),S(`amount`,{width:90,name:`Сумма`})],P={name:`Кнопка «Раскрыть все» в шапке`,render:()=>(0,_.jsx)(D,{items:[{text:`Всё свёрнуто`,expanded:[]},{text:`Раскрыта часть`,expanded:[`Бумажный журавль`]},{text:`Всё раскрыто`,expanded:O(A).map(({id:e})=>e)}].map(({text:e,expanded:t})=>({text:e,table:(0,_.jsx)(T,{data:A,columnConfig:me,expanded:t,rowsCount:10})}))})},F={name:`Номера строк по уровням`,render:()=>(0,_.jsx)(T,{expanded:[`Управление делами`,`Бумажный журавль`,`Медный чайник`],rowsCount:12,extraWidth:ce,config:{rowMarkers:{size:`m`,getRowMarker:({siblingPath:e})=>e.map(e=>e+1).join(`.`)}}})},he=(...e)=>O(p.flatMap(e=>[e,...e.subRows??[]]).filter(({title:t})=>e.includes(t))).map(({id:e})=>e),ge=()=>{let e=(0,g.useState)(()=>new Set(he(`Медный чайник`,`Маркетинг`)));return(0,_.jsx)(T,{expanded:[`Управление делами`,`Бумажный журавль`,`Медный чайник`],rowsCount:12,extraWidth:se,config:{selecting:{state:e,rowKeyGetter:e=>e.id,selectingRules:{levels:`all`}}}})},I={name:`Чекбоксы в иерархии`,render:()=>(0,_.jsx)(ge,{})},L=[`Управление делами`,`Служба ИТ`,`Маркетинг`].map(C),_e=(e,t)=>e.title.toLowerCase().includes(t),R=(e,t)=>e.flatMap(e=>{if(_e(e,t))return[e];let n=R(e.subRows??[],t);return n.length?[{...e,subRows:n,amount:m(n)}]:[]}),z=(e,t)=>e.flatMap(e=>{let n=R(e.subRows??[],t);return n.length?[e.id,...z(n,t)]:[]}),B=`ЗК-102`,ve=()=>{let e=(0,g.useState)(B),t=e[0].trim().toLowerCase(),n=(0,g.useState)(()=>new Set([`Управление делами`,`Служба ИТ`])),r=(0,g.useState)(()=>new Set(z(L,B.toLowerCase()))),[,i]=r;(0,g.useEffect)(()=>{t&&i(new Set(z(L,t)))},[t,i]);let a=(0,g.useMemo)(()=>t?R(L,t):L,[t]);return(0,_.jsx)(l,{tableConfig:{...d,containerStyle:f(h,9,{extraHeight:v}),controlBlock:b,searching:{enabled:!0,manualSearching:!0,searchQueryState:e},subRows:x(t?r:n)},columnConfig:h,rows:a})},V={name:`Поиск в иерархии`,render:()=>(0,_.jsx)(ve,{})},H=({subRows:e,...t})=>e?e.flatMap(H):[t],U=e=>{if(!e.subRows)return e;let t=H(e);return{...e,subRows:e.subRows.map(U),count:t.length,average:Math.round(m(t)/t.length)}},ye=p.map(U),W=(e,t,n)=>S(`amount`,{key:e,name:t,width:n,copyData:t=>String(t[e]??``)}),G={name:`Суммы и другие итоги в родительских строках`,render:()=>(0,_.jsx)(T,{data:ye,columnConfig:[S(`title`,{width:310}),W(`count`,`Заявок`,90),W(`amount`,`Сумма, ₽`,130),W(`average`,`Средняя, ₽`,130),S(`status`,{width:160})],expanded:[`Управление делами`,`Бумажный журавль`,`Медный чайник`],rowsCount:12})},K=(e=!1)=>S(`amount`,{width:160,subRow:{keyOfColumnInSubRow:`amount`,contentFormat:`number`,...e&&{editingCell:{component:`inputNumber`}}}}),q=[`Маркетинг`,`Управление делами`,`Бухгалтерия`,`Служба ИТ`,`Управление персоналом`].map(w),be=[S(`title`,{name:`Подразделение / Заявка`}),K(!0),S(`status`)],xe=()=>{let[e,t]=(0,g.useState)(q),[n,r]=(0,g.useState)(q),i=(0,g.useState)(!0);return(0,_.jsx)(T,{data:e,columnConfig:be,expanded:[`Маркетинг`],rowsCount:9,extraHeight:v,config:{controlBlock:b,editing:{enabled:i,subRowsKey:`subRows`,deepCloneRows:!0,rowKeyGetter:e=>e.id,onRowsChange:e=>t(e.map(e=>({...e,amount:m(e.subRows??[])}))),onSave:t=>{r(e),t()},onCancel:e=>{t(n),e()}}}})},J={name:`Редактирование вложенных строк`,render:()=>(0,_.jsx)(xe,{})},Y=p.map(({title:e})=>e),Se=(e,t)=>{let n=w(e);return t===`ready`?n:t===`error`?{...n,subRows:[{id:`${e}-error`,title:``,kind:`error`,parent:e}]}:{...n,subRows:[0,1,2].map(t=>({id:`${e}-${t}`,title:``,kind:`skeleton`}))}},Ce={"Управление делами":`ready`,"Служба ИТ":`loading`,"Управление персоналом":`error`,Бухгалтерия:`closed`,Маркетинг:`closed`},we=e=>(0,_.jsx)(u.Skeleton,{width:e,height:16,roundness:8}),Te=()=>{let[e,t]=(0,g.useState)(Ce),[n,r]=(0,g.useState)(()=>new Set([`Управление делами`,`Служба ИТ`,`Управление персоналом`])),i=e=>{t(t=>({...t,[e]:`loading`})),setTimeout(()=>t(t=>({...t,[e]:`ready`})),y)},a=t=>{let a=typeof t==`function`?t(n):t;Y.filter(t=>a.has(t)&&e[t]===`closed`).forEach(i),r(a)},o=(0,g.useMemo)(()=>Y.map(t=>Se(t,e[t]??`closed`)),[e]),s=(e,t,n)=>S(e,{width:160,subRow:{keyOfColumnInSubRow:e,renderSubRowCell:({row:e})=>e.kind===`skeleton`?(0,_.jsx)(u.Container,{alignItems:`center`,justifyContent:t,style:{width:`100%`},children:we(80)}):(0,_.jsx)(u.Container,{alignItems:`center`,justifyContent:t,style:{width:`100%`},children:(0,_.jsx)(u.Text,{children:n(e)})})}}),c=[S(`title`,{name:`Подразделение / Заявка`,subRow:{isColumnWithArrow:!0,keyOfColumnInSubRow:`title`,renderSubRowCell:({row:e,theme:t})=>{let{kind:n,parent:r=``,title:a}=e;return n===`skeleton`?we(180):n===`error`?(0,_.jsxs)(u.Container,{direction:`row`,alignItems:`center`,columnGap:12,children:[(0,_.jsx)(u.Text,{color:t.tokens.textNegative,children:`Не удалось загрузить данные`}),(0,_.jsx)(u.Link,{view:`accent`,onClick:()=>i(r),children:`Повторить`})]}):a}}}),s(`amount`,`flex-end`,({amount:e=0})=>e.toLocaleString(`ru-RU`)),s(`dueDate`,`flex-start`,({dueDate:e=``})=>e)];return(0,_.jsx)(l,{tableConfig:{...d,containerStyle:f(c,15),subRows:x([n,a]),mergeCells:{rowKeyGetter:e=>e.id,mergedCellsRegions:Y.filter(t=>e[t]===`error`).map(e=>({rowKeys:[`${e}-error`],colKeys:[`title`,`amount`,`dueDate`]}))}},columnConfig:c,rows:o})},X={name:`Загрузка вложенных строк и ошибка`,render:()=>(0,_.jsx)(Te,{})},Z=3,Ee=()=>{let[e,t]=(0,g.useState)({}),[n,r]=(0,g.useState)(),i=(0,g.useState)(()=>new Set([`Управление делами`,`Служба ИТ`])),a=(0,g.useMemo)(()=>Y.map(t=>{let n=w(t),r=n.subRows??[],i=e[t]??Z;if(i>=r.length)return n;let a={id:`${t}-more`,title:`Показать ещё ${Math.min(Z,r.length-i)}`,text:`Показано ${i} из ${r.length}`,kind:`more`,parent:t};return{...n,subRows:[...r.slice(0,i),a]}}),[e]),o=e=>{r(e),setTimeout(()=>{t(t=>({...t,[e]:(t[e]??Z)+Z})),r(void 0)},y/2)},s=[S(`title`,{name:`Подразделение / Заявка`,subRow:{isColumnWithArrow:!0,keyOfColumnInSubRow:`title`,renderSubRowCell:({row:e,theme:t})=>{let{kind:r,parent:i=``,title:a,text:s}=e;return r===`more`?(0,_.jsxs)(u.Container,{direction:`row`,alignItems:`center`,columnGap:16,children:[n===i?(0,_.jsx)(u.Text,{color:t.textMedium,children:`Загрузка…`}):(0,_.jsx)(u.Link,{view:`accent`,onClick:()=>o(i),children:a}),(0,_.jsx)(u.Text,{color:t.textMedium,children:s??``})]}):a}}}),K(),S(`dueDate`,{width:150})];return(0,_.jsx)(l,{tableConfig:{...d,containerStyle:f(s,13),subRows:x(i),mergeCells:{rowKeyGetter:e=>e.id,mergedCellsRegions:Y.map(e=>({rowKeys:[`${e}-more`],colKeys:[`title`,`amount`,`dueDate`]}))}},columnConfig:s,rows:a})},Q={name:`«Показать ещё» внутри родителя`,render:()=>(0,_.jsx)(Ee,{})},$={name:`Закреплённая колонка с уровнями`,render:()=>(0,_.jsx)(T,{expanded:[`Управление делами`,`Бумажный журавль`,`Медный чайник`],rowsCount:11,config:{containerStyle:{...f([],11),maxWidth:560},columnsControl:{enable:!0,reorderingHeader:!1,pinnedDefault:[`title`]}}})},De=[`Overview`,`Indents`,`PairFirstColumn`,`ExpandAll`,`Numbers`,`Checkboxes`,`Search`,`Totals`,`Editing`,`Loading`,`ShowMore`,`Pinned`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с иерархией',
  render: () => <TreeTable expanded={['Управление делами', 'Бумажный журавль', 'Служба ИТ']} rowsCount={13} />
}`,...E.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Четыре уровня и отступы в размерах M, S и XS',
  render: () => <Variants items={SIZES.map(size => ({
    text: \`\${size.design}, шаг \${size.step} px\`,
    table: <IndentTable {...size} />
  }))} />
}`,...k.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Место колонки с уровнями',
  render: () => <DocPair goodText="Уровни в первой колонке" badText="Уровни в середине таблицы" good={<TreeTable data={bySupplier} expanded={EXPANDED_PAIR} rowsCount={9} columnConfig={[shortTitle(210), column('amount', {
    width: 86,
    name: 'Сумма'
  }), column('dueDate', {
    width: 90
  })]} />} bad={<TreeTable data={bySupplier} expanded={EXPANDED_PAIR} rowsCount={9} columnConfig={[column('dueDate', {
    width: 90
  }), shortTitle(210), column('amount', {
    width: 86,
    name: 'Сумма'
  })]} />} />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка «Раскрыть все» в шапке',
  render: () => <Variants items={[{
    text: 'Всё свёрнуто',
    expanded: []
  }, {
    text: 'Раскрыта часть',
    expanded: ['Бумажный журавль']
  }, {
    text: 'Всё раскрыто',
    expanded: flatten(bySupplier).map(({
      id
    }) => id)
  }].map(({
    text,
    expanded
  }) => ({
    text,
    table: <TreeTable data={bySupplier} columnConfig={expandColumns} expanded={expanded} rowsCount={10} />
  }))} />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Номера строк по уровням',
  render: () => <TreeTable expanded={['Управление делами', 'Бумажный журавль', 'Медный чайник']} rowsCount={12} extraWidth={ROW_NUMBERS} config={{
    rowMarkers: {
      size: 'm',
      getRowMarker: ({
        siblingPath
      }) => siblingPath.map(index => index + 1).join('.')
    }
  }} />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Чекбоксы в иерархии',
  render: () => <CheckboxTable />
}`,...I.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Поиск в иерархии',
  render: () => <SearchTable />
}`,...V.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Суммы и другие итоги в родительских строках',
  render: () => <TreeTable data={totalsRows} columnConfig={[column('title', {
    width: 310
  }), numberColumn('count', 'Заявок', 90), numberColumn('amount', 'Сумма, ₽', 130), numberColumn('average', 'Средняя, ₽', 130), column('status', {
    width: 160
  })]} expanded={['Управление делами', 'Бумажный журавль', 'Медный чайник']} rowsCount={12} />
}`,...G.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Редактирование вложенных строк',
  render: () => <EditTable />
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка вложенных строк и ошибка',
  render: () => <LoadingTable />
}`,...X.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: '«Показать ещё» внутри родителя',
  render: () => <MoreTable />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Закреплённая колонка с уровнями',
  render: () => <TreeTable expanded={['Управление делами', 'Бумажный журавль', 'Медный чайник']} rowsCount={11} config={{
    containerStyle: {
      ...fitTable([], 11),
      maxWidth: 560
    },
    columnsControl: {
      enable: true,
      reorderingHeader: false,
      pinnedDefault: ['title']
    }
  }} />
}`,...$.parameters?.docs?.source}}}})))()}export{k as a,E as c,V as d,Q as f,ae as i,N as l,Oe as m,J as n,X as o,G as p,P as r,F as s,I as t,$ as u};