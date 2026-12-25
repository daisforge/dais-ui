import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,w as ee}from"./@sddsjs/sdds_finai-CKJNr741.js";import{A as te,Jr as ne,Xt as re,Yt as ie,di as ae,fi as oe,k as se,ui as ce}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{d$ as a,qP as le,yV as ue}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as de}from"./icons-CjvhK2Uf.js";import"./color-C4YDvKZV.js";import{G as fe,H as pe,i as me,n as he,r as o,t as s}from"./TableCanvas-CChXTye_.js";import{_ as c,a as l,c as u,l as d,n as f,o as p}from"./tableDemo-ChSgpYge.js";import{n as ge,t as _e}from"./DocPair-t3rbUkPR.js";var ve=t({CutLines:()=>L,Modes:()=>I,Overlap:()=>W,Overview:()=>N,PairButton:()=>F,WithSearch:()=>Z,WithTree:()=>Y,WrapSizes:()=>R,__namedExportsOrder:()=>Q,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{oe(),te(),he(),me(),pe(),re(),ce(),de(),ee(),m=n(),ge(),p(),h=r(),g={title:`Organisms/TableCanvas/Для дизайнеров/Ячейки/Перенос текста`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},_=(e,t)=>{let n=u.find(t=>t.key===e);return t?{...n,width:t}:n},v=1.3,y=(e,t)=>({direction:`row`,alignItems:t===`wrap`?`flex-start`:`center`,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},style:{width:`100%`}}),b=(e,t,n=2)=>(0,h.jsx)(s.Text,{wordWrap:t===`wrap`||n>1,maxLines:t===`wrap`?void 0:n,overflow:`hidden`,textOverflow:`ellipsis`,lineHeight:v,autoTooltip:{maxWidth:320},style:{flexGrow:1},children:e}),x=(e,t,n)=>({key:`comment`,name:`Комментарий`,width:e,copyData:f,searching:{valueInRow:f},renderCell:({row:e,theme:r})=>(0,h.jsx)(s.Container,{...y(r,t),children:b(f(e),t,n)})}),S=(e,t,n)=>({..._(e,t),renderCell:({row:t,theme:r})=>(0,h.jsx)(s.Container,{...y(r,n),children:e===`supplier`?b(t.supplier,n):b(String(t[e]),`cut`,1)})}),C=(e,t)=>({..._(`amount`,e),renderCell:({row:e,theme:n})=>(0,h.jsx)(s.Container,{...y(n,t),justifyContent:`flex-end`,children:(0,h.jsx)(s.Text,{lineHeight:v,children:e.amount.toLocaleString(`ru-RU`)})})}),w=({columnConfig:e,data:t=d,height:n,config:r={}})=>{let i=l(e,t.length);return(0,h.jsx)(o,{tableConfig:{...c,rowHeight:`auto`,containerStyle:{...i,height:n??i.height},...r},columnConfig:e,rows:t})},T=({minWidth:e,items:t})=>(0,h.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(${e}px, 1fr))`,gap:16},children:t.map(({label:e,table:t})=>(0,h.jsxs)(`div`,{children:[(0,h.jsx)(ne,{style:{marginBottom:8},children:e}),t]},e))}),E=419,D=[{value:`cut`,label:`Обрезать текст`},{value:`wrap`,label:`Переносить по словам`}],O=`Перенос текста в ячейках`,k=e=>D.map(({value:t,label:n})=>({value:t,label:n,contentLeft:(0,h.jsx)(`span`,{style:{display:`inline-flex`,visibility:t===e?`visible`:`hidden`},children:(0,h.jsx)(le,{size:`s`,color:i.textInfo})})})),A=({mode:e,setMode:t,color:n=`inherit`})=>{let r=fe();return(0,h.jsx)(ae,{size:`s`,items:k(e),listWidth:`240px`,portal:r,onItemSelect:e=>t(e.value),children:(0,h.jsx)(ie,{text:O,placement:`top`,trigger:`hover`,usePortal:!0,hasArrow:!0,frame:r,target:(0,h.jsx)(se,{size:`m`,"aria-label":O,style:{width:56,height:40,color:n},children:(0,h.jsxs)(`span`,{style:{display:`flex`,gap:4,alignItems:`center`},children:[(0,h.jsx)(a,{size:`s`,color:`inherit`}),(0,h.jsx)(ue,{size:`xs`,color:`inherit`})]})})})})},j=e=>({value:`text-wrap`,CustomIconRender:()=>(0,h.jsx)(A,{...e}),details:{type:`select`,label:`Перенос текста`,icon:(0,h.jsx)(a,{size:`s`,color:`inherit`}),value:e.mode,options:k(e.mode),onChange:t=>e.setMode(t)}}),M=()=>{let[e,t]=(0,m.useState)(`cut`),n=(0,m.useMemo)(()=>[S(`number`,104,e),S(`supplier`,180,e),x(310,e),C(130,e),S(`dueDate`,122,e)],[e]),r=(0,m.useMemo)(()=>[j({mode:e,setMode:t})],[e]);return(0,h.jsx)(w,{columnConfig:n,height:500,config:{searching:{enabled:!0},rowSize:{showInControl:!0,default:`medium`},controlBlock:{massActionPanel:{buttons:[],show:!1},customFeatures:r}}})},N={name:`Реестр заявок с кнопкой «Перенос текста»`,render:()=>(0,h.jsx)(M,{})},P=({color:e})=>{let[t,n]=(0,m.useState)(`wrap`),r=(0,m.useMemo)(()=>[S(`number`,90,t),x(290,t)],[t]),i=(0,m.useMemo)(()=>[j({mode:t,setMode:n,color:e})],[t,e]);return(0,h.jsx)(w,{columnConfig:r,height:330,config:{controlBlock:{massActionPanel:{buttons:[],show:!1},customFeatures:i}}})},F={name:`Пара: цвет кнопки не меняется`,render:()=>(0,h.jsx)(_e,{goodText:`Кнопка обычного цвета`,badText:`Кнопка подсвечена`,good:(0,h.jsx)(P,{}),bad:(0,h.jsx)(P,{color:i.textInfo})})},I={name:`Режимы рядом: обрезать и переносить`,render:()=>(0,h.jsx)(T,{minWidth:388,items:[[`Обрезать текст`,`cut`],[`Переносить по словам`,`wrap`]].map(([e,t])=>({label:e,table:(0,h.jsx)(w,{columnConfig:[S(`number`,90,t),x(290,t)],height:E})}))})},L={name:`Режим «Обрезать»: две строки или одна`,render:()=>(0,h.jsx)(T,{minWidth:388,items:[{label:`До двух строк, рекомендуем`,lines:2},{label:`Одна строка, высота всех строк одинаковая`,lines:1}].map(({label:e,lines:t})=>({label:e,table:(0,h.jsx)(w,{columnConfig:[S(`number`,90,`cut`),x(290,`cut`,t)],height:E})}))})},R={name:`Режим «Переносить» в размерах XS, S и M`,render:()=>(0,h.jsx)(T,{minWidth:272,items:[[`XS`,`small`,64],[`S`,`medium`,84],[`M`,`big`,104]].map(([e,t,n])=>({label:e,table:(0,h.jsx)(w,{columnConfig:[S(`number`,n,`wrap`),x(270-n,`wrap`)],height:E,config:{rowSize:{showInControl:!1,default:t}}})}))})},z=e=>f(e).split(`. `)[0]??``,B=e=>e.status===`Согласована`?e.dueDate:``,V=d.slice(0,12),H=[S(`number`,90,`cut`),{key:`subject`,name:`Комментарий`,width:250,copyData:z,renderCell:({row:e,theme:t})=>(0,h.jsx)(s.Container,{...y(t,`cut`),children:b(z(e),`cut`,1)})},{key:`term`,name:`Срок`,width:200,renderCell:({row:e,theme:t})=>(0,h.jsx)(s.Container,{...y(t,`cut`),children:b(B(e),`cut`,1)})},C(130,`cut`)],U=V.filter(e=>!B(e)&&z(e).length>32).map(e=>({rowKeys:[e.id],colKeys:[`subject`,`term`]})),W={name:`Режим «Перекрывать соседние ячейки»`,render:()=>(0,h.jsx)(w,{columnConfig:H,data:V,config:{rowHeight:void 0,mergeCells:{mergedCellsRegions:U,rowKeyGetter:e=>e.id}}})},G=[`Управление персоналом`,`Управление делами`],K=G.map(e=>{let t=d.filter(t=>t.department===e).slice(0,2).map(e=>({id:e.id,title:`${e.number}. ${z(e)}`,amount:e.amount,dueDate:e.dueDate}));return{id:e,title:`${e}: закупки на первое полугодие`,amount:t.reduce((e,t)=>e+t.amount,0),dueDate:``,children:t}}),q=[{key:`title`,name:`Подразделение и заявка`,width:240,renderCell:({row:e})=>b(e.title,`cut`),subRow:{isColumnWithArrow:!0,renderSubRowCell:({row:e})=>b(e.title,`cut`)}},{key:`amount`,name:`Сумма, ₽`,width:130,contentFormat:`number`,subRow:{parentKeyAsDefault:!0,contentFormat:`number`}},{key:`dueDate`,name:`Срок`,width:120,subRow:{parentKeyAsDefault:!0}}],J=()=>{let e=(0,m.useState)(()=>new Set(G));return(0,h.jsx)(o,{tableConfig:{...c,rowHeight:`auto`,containerStyle:l(q,6,{extraHeight:114}),subRows:{getSubRows:e=>e.children,rowKeyGetter:e=>e.id,expandedIdsState:e}},columnConfig:q,rows:K})},Y={name:`Перенос в колонке с уровнями`,render:()=>(0,h.jsx)(J,{})},X=[...d,...d.slice(0,12).map((e,t)=>({...e,id:String(d.length+t+1),number:`ЗК-${1001+d.length+t}`}))],Z={name:`Поиск находит слово в обрезанной части текста`,render:()=>(0,h.jsx)(w,{columnConfig:[S(`number`,90,`cut`),S(`supplier`,160,`cut`),x(330,`cut`),C(130,`cut`),S(`dueDate`,110,`cut`)],data:X,height:341,config:{searching:{enabled:!0,defaultSearchQuery:`прилож`},controlBlock:{massActionPanel:{buttons:[],show:!1}}}})},Q=[`Overview`,`PairButton`,`Modes`,`CutLines`,`WrapSizes`,`Overlap`,`WithTree`,`WithSearch`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с кнопкой «Перенос текста»',
  render: () => <RegistryTable />
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Пара: цвет кнопки не меняется',
  render: () => <DocPair goodText="Кнопка обычного цвета" badText="Кнопка подсвечена" good={<ButtonTable />} bad={<ButtonTable color={textInfo} />} />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Режимы рядом: обрезать и переносить',
  render: () => <Variants minWidth={388} items={([['Обрезать текст', 'cut'], ['Переносить по словам', 'wrap']] as const).map(([label, mode]) => ({
    label,
    table: <TextTable columnConfig={[field('number', 90, mode), comment(290, mode)]} height={TALL} />
  }))} />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Режим «Обрезать»: две строки или одна',
  render: () => <Variants minWidth={388} items={[{
    label: 'До двух строк, рекомендуем',
    lines: 2
  }, {
    label: 'Одна строка, высота всех строк одинаковая',
    lines: 1
  }].map(({
    label,
    lines
  }) => ({
    label,
    table: <TextTable columnConfig={[field('number', 90, 'cut'), comment(290, 'cut', lines)]} height={TALL} />
  }))} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Режим «Переносить» в размерах XS, S и M',
  render: () => <Variants minWidth={272} items={([['XS', 'small', 64], ['S', 'medium', 84], ['M', 'big', 104]] as const).map(([label, size, numberWidth]) => ({
    label,
    table: <TextTable columnConfig={[field('number', numberWidth, 'wrap'), comment(270 - numberWidth, 'wrap')]} height={TALL} config={{
      rowSize: {
        showInControl: false,
        default: size
      }
    }} />
  }))} />
}`,...R.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Режим «Перекрывать соседние ячейки»',
  render: () => <TextTable columnConfig={overlapColumns} data={overlapRows} config={{
    rowHeight: undefined,
    mergeCells: {
      mergedCellsRegions: overlapRegions,
      rowKeyGetter: row => row.id
    }
  }} />
}`,...W.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Перенос в колонке с уровнями',
  render: () => <TreeTable />
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Поиск находит слово в обрезанной части текста',
  render: () => <TextTable columnConfig={[field('number', 90, 'cut'), field('supplier', 160, 'cut'), comment(330, 'cut'), amount(130, 'cut'), field('dueDate', 110, 'cut')]} data={searchRows} height={33 + 51 * 6 + 2} config={{
    searching: {
      enabled: true,
      defaultSearchQuery: 'прилож'
    },
    controlBlock: {
      massActionPanel: {
        buttons: [],
        show: false
      }
    }
  }} />
}`,...Z.parameters?.docs?.source}}}})))()}export{F as a,Y as c,N as i,R as l,I as n,ve as o,W as r,Z as s,L as t,$ as u};