import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{el as i,tl as a}from"./vendor-BNYgE0kf.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as c,Jr as l,Kn as u,Wn as d,ka as f,ni as p,qn as ee,qr as m,ui as te}from"./@salutejs/sdds-finai-gUnlRW3X.js";import"./color-C4YDvKZV.js";import{n as ne,t as h}from"./TableTabs-UdG87DRt.js";import{i as re,r as ie}from"./TableCanvas-Iz66_hBx.js";import{_ as ae,a as g,c as oe,i as se,l as _,o as ce,r as le,t as ue}from"./tableDemo-DnxfOPB0.js";import{n as de,t as fe}from"./DocPair-t3rbUkPR.js";var v,y,b,x,S,pe;function me(){return(me=e((()=>{v=n(),y=r(),b=`rgb(225, 45, 45)`,x=`rgba(225, 45, 45, 0.4)`,S=(e,t)=>{let n=e.getBoundingClientRect(),r=[];return t.forEach(({a:t,ae:i,b:a,be:o,aside:s=!1})=>{let c=e.querySelector(t),l=e.querySelector(a);if(!c||!l)return;let u=c.getBoundingClientRect(),d=l.getBoundingClientRect(),f=i===`top`||i===`bottom`;if(f){let e=Math.max(u.left,d.left),t=Math.min(u.right,d.right),a=t-e>0;r.push({left:(s?d.right+8:a?e:d.left)-n.left,top:u[i]-n.top,width:s?4:a?Math.min(t-e,120):d.width,height:d[o]-u[i],value:Math.round(d[o]-u[i]),vertical:f})}else{let e=Math.max(u.top,d.top),t=Math.min(u.bottom,d.bottom),a=t-e>0;r.push({left:u[i]-n.left,top:(a?e:d.top)-n.top,width:d[o]-u[i],height:a?t-e:d.height,value:Math.round(d[o]-u[i]),vertical:f})}}),r},pe=({gaps:e,children:t})=>{let n=(0,v.useRef)(null),[r,i]=(0,v.useState)([]);return(0,v.useLayoutEffect)(()=>{let t=n.current;if(!t)return;let r=()=>i(S(t,e)),a=new ResizeObserver(r),o=new MutationObserver(()=>window.requestAnimationFrame(r)),s=[200,600,1200,2500,5e3].map(e=>window.setTimeout(r,e));return a.observe(t),o.observe(t,{childList:!0,subtree:!0}),t.addEventListener(`transitionend`,r),t.addEventListener(`animationend`,r),r(),document.fonts?.ready.then(r),()=>{a.disconnect(),o.disconnect(),t.removeEventListener(`transitionend`,r),t.removeEventListener(`animationend`,r),s.forEach(e=>window.clearTimeout(e))}},[e]),(0,y.jsxs)(`div`,{ref:n,style:{position:`relative`},children:[t,r.map((e,t)=>(0,y.jsxs)(`span`,{"aria-hidden":`true`,children:[(0,y.jsx)(`span`,{style:{position:`absolute`,left:e.left,top:e.top,width:Math.max(e.width,1),height:Math.max(e.height,1),backgroundColor:x,pointerEvents:`none`,zIndex:1e4}}),(0,y.jsx)(`span`,{style:{position:`absolute`,left:e.vertical?e.left+e.width+10:e.left+e.width/2,top:e.vertical?e.top+e.height/2:e.top+e.height+10,padding:`0 4px`,borderRadius:4,font:`500 11px/16px sans-serif`,color:`#fff`,backgroundColor:b,transform:e.vertical?`translateY(-50%)`:`translate(-50%, -50%)`,pointerEvents:`none`,zIndex:1e4},children:e.value})]},t))]})}})))()}var he=t({ColumnWidth:()=>W,FillHeight:()=>H,FullScreen:()=>X,KeepSettings:()=>$,MinHeight:()=>F,Overview:()=>N,OwnButton:()=>Q,PageOpened:()=>q,PageOpenedDark:()=>J,PairMinHeight:()=>z,__namedExportsOrder:()=>xe,default:()=>ge}),C,w,ge,_e,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,ve,X,Z,ye,Q,be,$,xe;function Se(){return(Se=e((()=>{c(),ee(),a(),re(),ne(),te(),s(),C=n(),de(),me(),ce(),w=r(),ge={title:`Organisms/TableCanvas/Для дизайнеров/Таблица/Размеры и полноэкранный режим`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},_e=41,T={number:`stringSort`,supplier:`stringSort`,department:`stringSort`,amount:`numberSort`,status:se,dueDate:le},E={component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:ue.map(e=>({value:e,text:e}))}},D=oe.map(e=>({...e,sortingType:T[e.key],...e.key===`status`&&{filtering:E}})),O=D.filter(({key:e})=>e!==`department`),k=e=>e.map(e=>e.key===`supplier`?{...e,width:void 0}:e),A={massActionPanel:{buttons:[],show:!1}},j={showInControl:!0,default:`medium`},M=({data:e=_,columnConfig:t=O,statuses:n=[],sorting:r=[],config:i={}})=>{let a=(0,C.useState)(()=>({status:n})),o=(0,C.useState)(r),[s,c]=(0,C.useState)({});return(0,w.jsx)(ie,{tableConfig:{...ae,sorting:{state:o},filtering:{state:a,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}},onColumnResize:(e,t)=>c(n=>({...n,[String(e.id)]:t})),...i},columnConfig:t.map(e=>({...e,width:s[e.key]??e.width})),rows:e})},N={name:`Реестр заявок с кнопкой «На весь экран»`,render:()=>(0,w.jsx)(M,{columnConfig:k(O),config:{containerStyle:g(O,11,{extraHeight:_e}),controlBlock:A,searching:{enabled:!0},rowSize:j,fullScreenEnabled:!0}})},P=`.rdg-table-center-column`,F={name:`Минимальная высота рабочей области`,render:()=>(0,w.jsx)(pe,{gaps:[{a:P,ae:`top`,b:P,be:`bottom`,aside:!0}],children:(0,w.jsx)(M,{data:[],columnConfig:k(O),statuses:[`Отклонена`],config:{containerStyle:{height:389,maxWidth:780},controlBlock:A,searching:{enabled:!0},fullScreenEnabled:!0,emptyState:{enabled:!0,size:`m`,variant:`no-content`,title:`Заявок пока нет`,subtitle:`Здесь вы можете создавать заявки и работать над ними`}}})})},I=O.filter(({key:e})=>e===`number`||e===`supplier`).map(e=>({...e,width:e.key===`number`?90:void 0})),L={padding:12,borderRadius:12,border:`1px solid ${o.outlineSolidPrimary}`,backgroundColor:o.surfaceSolidCard},R=({height:e})=>(0,w.jsxs)(`div`,{style:{display:`grid`,gap:12,height:430,alignContent:`start`},children:[(0,w.jsx)(`div`,{style:L,children:(0,w.jsx)(`div`,{style:{height:e},children:(0,w.jsx)(M,{columnConfig:I,config:{containerStyle:{height:`100%`}}})})}),(0,w.jsx)(`div`,{style:L,children:(0,w.jsx)(l,{children:`Лимит на квартал: 7 500 000 ₽`})})]}),z={name:`Пара: место под таблицу`,render:()=>(0,w.jsx)(fe,{goodText:`Места хватает`,badText:`Место ниже минимума`,good:(0,w.jsx)(R,{height:g([],9).height}),bad:(0,w.jsx)(R,{height:200})})},B=[{label:`Низкий экран`,value:480},{label:`Высокий экран`,value:640}],V=()=>{let[e,t]=(0,C.useState)(480);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(i,{defaultSelected:[`480`],children:(0,w.jsx)(d,{hasBackground:!0,size:`s`,style:{marginBottom:16},children:B.map(({label:e,value:n})=>(0,w.jsx)(u,{view:`secondary`,size:`s`,value:String(n),label:e,customHandleSelect:()=>t(n)},n))})}),(0,w.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,height:e,padding:16,borderRadius:12,border:`1px solid ${o.outlineSolidPrimary}`,backgroundColor:o.surfaceSolidCard},children:[(0,w.jsx)(p,{children:`Заявки на закупку`}),(0,w.jsx)(`div`,{style:{flex:1,minHeight:0},children:(0,w.jsx)(M,{columnConfig:k(O),config:{containerStyle:{height:`100%`},controlBlock:A,searching:{enabled:!0},fullScreenEnabled:!0}})})]})]})},H={name:`Таблица на всю доступную высоту`,render:()=>(0,w.jsx)(V,{})},U=()=>{let e=O.filter(({key:e})=>[`number`,`supplier`,`amount`].includes(e)).map(e=>({...e,...e.key===`number`&&{width:120,minWidth:90,maxWidth:200},...e.key===`supplier`&&{width:400}})),[t,n]=(0,C.useState)(()=>Object.fromEntries(e.map(({key:e,width:t})=>[e,Number(t)])));return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(l,{style:{marginBottom:12},children:e.map(({key:e,name:n})=>`${String(n)}: ${t[e]} px`).join(` · `)}),(0,w.jsx)(M,{data:_.slice(0,9),columnConfig:e,config:{containerStyle:{height:g([],9).height+14},onColumnResize:(e,t)=>n(n=>({...n,[String(e.id)]:Math.round(t)}))}})]})},W={name:`Минимальная и максимальная ширина колонки`,render:()=>(0,w.jsx)(U,{})},G=`organisms-tablecanvas-для-дизайнеров-таблица-размеры-и-полноэкранный-режим`,K=()=>{let[e,t]=(0,C.useState)(`all`);return(0,w.jsxs)(`div`,{style:{padding:32},children:[(0,w.jsx)(p,{style:{marginBottom:8},children:`Заявки на закупку`}),(0,w.jsx)(m,{style:{marginBottom:24,color:o.textSecondary},children:`Реестр заявок всех подразделений`}),(0,w.jsxs)(h,{activeTabIdState:[e,t],tabs:[{tabId:`all`,label:`Все заявки`},{tabId:`mine`,label:`Мои заявки`}],children:[(0,w.jsx)(h.TabPanel,{tabId:`all`,children:(0,w.jsx)(M,{columnConfig:k(D),statuses:[`На согласовании`,`Согласована`],config:{containerStyle:{height:420},controlBlock:A,searching:{enabled:!0},rowSize:j,fullScreenEnabled:{defaultOpened:!0}}})}),(0,w.jsx)(h.TabPanel,{tabId:`mine`,children:(0,w.jsx)(m,{style:{padding:16},children:`Своих заявок пока нет`})})]}),(0,w.jsx)(m,{style:{marginTop:24,height:600},children:`Обновлено сегодня в 10:30`})]})},q={name:`Страница с открытым полным экраном`,parameters:{layout:`fullscreen`,forcedTheme:`FinAI:light`},render:()=>(0,w.jsx)(K,{})},J={name:`Страница с открытым полным экраном, тёмная тема`,parameters:{layout:`fullscreen`,forcedTheme:`FinAI:dark`},render:()=>(0,w.jsx)(K,{})},Y={width:1280,height:720},ve=({dark:e})=>{let t=(0,C.useRef)(null),[n,r]=(0,C.useState)(.6);return(0,C.useLayoutEffect)(()=>{let e=t.current;if(!e)return;let n=new ResizeObserver(()=>r(Math.min(1,e.clientWidth/Y.width)));return n.observe(e),()=>n.disconnect()},[]),(0,w.jsx)(`div`,{ref:t,style:{position:`relative`,height:Y.height*n,maxWidth:Y.width,overflow:`hidden`},children:(0,w.jsx)(`iframe`,{title:`Страница с таблицей на весь экран`,src:`iframe.html?id=${encodeURIComponent(`${G}--page-opened${e?`-dark`:``}`)}&viewMode=story`,width:Y.width,height:Y.height,style:{position:`absolute`,left:0,top:0,border:0,transform:`scale(${n})`,transformOrigin:`0 0`}})})},X={name:`Таблица на весь экран поверх страницы`,render:(e,{globals:t})=>(0,w.jsx)(ve,{dark:String(t.theme).endsWith(`:dark`)})},Z=k(O.map(e=>({...e,filtering:void 0,sortingType:void 0}))),ye=()=>{let[e,t]=(0,C.useState)(!1);return(0,C.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t(!1)};return window.addEventListener(`keydown`,n,!0),()=>window.removeEventListener(`keydown`,n,!0)},[e]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(f,{size:`s`,view:`secondary`,text:`Развернуть таблицу`,onClick:()=>t(!0),style:{marginBottom:12}}),(0,w.jsx)(M,{columnConfig:Z,config:{containerStyle:g(O,9),controlBlock:{...A,show:e},fullScreenEnabled:{state:[e,t],showInControl:e}}})]})},Q={name:`Своя кнопка и закрытие по Esc`,render:()=>(0,w.jsx)(ye,{})},be=()=>{let e=(0,C.useState)(()=>new Set([`2`,`6`]));return(0,w.jsx)(M,{columnConfig:k(O),statuses:[`На согласовании`,`Согласована`],sorting:[{columnKey:`dueDate`,direction:`ASC`}],config:{containerStyle:g(O,11,{extraHeight:75,extraWidth:32}),controlBlock:A,searching:{enabled:!0},rowSize:j,fullScreenEnabled:!0,selecting:{state:e,rowKeyGetter:e=>e.id},columnsControl:{enable:!0,pinning:!0,pinnedDefault:[`number`]}}})},$={name:`Настройки таблицы в полном экране`,render:()=>(0,w.jsx)(be,{})},xe=[`Overview`,`MinHeight`,`PairMinHeight`,`FillHeight`,`ColumnWidth`,`PageOpened`,`PageOpenedDark`,`FullScreen`,`OwnButton`,`KeepSettings`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с кнопкой «На весь экран»',
  render: () => <Registry columnConfig={stretch(mainColumns)} config={{
    containerStyle: fitTable(mainColumns, 11, {
      extraHeight: TOOLS
    }),
    controlBlock: tools,
    searching: {
      enabled: true
    },
    rowSize: sizeButton,
    fullScreenEnabled: true
  }} />
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Минимальная высота рабочей области',
  render: () => <EdgeMeasure gaps={[{
    a: AREA,
    ae: 'top',
    b: AREA,
    be: 'bottom',
    aside: true
  }]}>
      <Registry data={[]} columnConfig={stretch(mainColumns)} statuses={['Отклонена']} config={{
      // 316 и место под тулз-меню и чипы фильтров
      containerStyle: {
        height: 316 + 40 + 33,
        maxWidth: 780
      },
      controlBlock: tools,
      searching: {
        enabled: true
      },
      fullScreenEnabled: true,
      emptyState: {
        enabled: true,
        size: 'm',
        variant: 'no-content',
        title: 'Заявок пока нет',
        subtitle: 'Здесь вы можете создавать заявки и работать над ними'
      }
    }} />
    </EdgeMeasure>
}`,...F.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Пара: место под таблицу',
  render: () => <DocPair goodText="Места хватает" badText="Место ниже минимума" good={<CardWithTable height={fitTable([], 9).height} />} bad={<CardWithTable height={200} />} />
}`,...z.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Таблица на всю доступную высоту',
  render: () => <PageHeight />
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Минимальная и максимальная ширина колонки',
  render: () => <WidthTable />
}`,...W.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Страница с открытым полным экраном',
  parameters: {
    layout: 'fullscreen',
    forcedTheme: 'FinAI:light'
  },
  render: () => <ProductPage />
}`,...q.parameters?.docs?.source},description:{story:`Тема Storybook в окно не передаётся, поэтому у страницы два примера: светлый и тёмный`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Страница с открытым полным экраном, тёмная тема',
  parameters: {
    layout: 'fullscreen',
    forcedTheme: 'FinAI:dark'
  },
  render: () => <ProductPage />
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Таблица на весь экран поверх страницы',
  render: (_, {
    globals
  }) => <PageFrame dark={String(globals.theme).endsWith(':dark')} />
}`,...X.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Своя кнопка и закрытие по Esc',
  render: () => <OwnControls />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Настройки таблицы в полном экране',
  render: () => <TunedTable />
}`,...$.parameters?.docs?.source}}}})))()}export{F as a,z as c,$ as i,he as l,H as n,N as o,X as r,Q as s,W as t,Se as u};