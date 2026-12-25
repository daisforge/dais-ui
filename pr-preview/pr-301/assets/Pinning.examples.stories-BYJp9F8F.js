import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Js as i,Ys as a}from"./vendor-BNYgE0kf.js";import{a as o,o as s}from"./styled-components-DgylYlVj.js";import{C as c,w as l}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Jr as u,di as ee,fi as d,in as te,rn as f,ui as ne}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{$y as p,ab as re,as as ie,hO as ae,qP as m}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as oe}from"./icons-CjvhK2Uf.js";import"./color-C4YDvKZV.js";import{c as se,o as h}from"./@daisforge/glide-data-grid-BIBR_m_d.js";import{i as g,r as ce}from"./TableCanvas-CChXTye_.js";import{_ as le,a as ue,c as _,l as v,o as de}from"./tableDemo-ChSgpYge.js";import{n as fe,t as y}from"./DocPair-t3rbUkPR.js";var pe=t({Header:()=>z,Locked:()=>Y,Menu:()=>W,Overview:()=>N,PairPinned:()=>F,PairTooMany:()=>L,PinButton:()=>B,ProductMenu:()=>K,Reorder:()=>X,Sidebar:()=>J,StickyColumn:()=>Z,__namedExportsOrder:()=>Q,default:()=>S}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{d(),se(),g(),te(),i(),ne(),oe(),l(),b=n(),o(),fe(),de(),x=r(),S={title:`Organisms/TableCanvas/Для дизайнеров/Таблица/Закрепление`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},C=41,w=14,T=330,E=700,D={massActionPanel:{buttons:[],show:!1}},O=(...e)=>e.map(e=>_.find(t=>t.key===e)),k=({left:e=0,top:t=0,children:n})=>{let r=(0,b.useRef)(null);return(0,b.useEffect)(()=>{let n=setInterval(()=>{let i=r.current?.querySelector(`.dvn-scroller`);i&&i.scrollHeight!==0&&(i.scrollTo(e,t),(i.scrollLeft>0||i.scrollTop>0)&&clearInterval(n))},100);return()=>clearInterval(n)},[e,t]),(0,x.jsx)(`div`,{ref:r,children:n})},A=({data:e=v,columnConfig:t=[..._],visibleRows:n=9,maxWidth:r=E,extraHeight:i=0,pinned:a=[],config:o={}})=>(0,x.jsx)(ce,{tableConfig:{...le,...o,containerStyle:{...ue([],n,{extraHeight:i+w}),maxWidth:r},columnsControl:{enable:!0,reorderingHeader:!1,pinnedDefault:a,...o.columnsControl}},columnConfig:t,rows:e}),j=()=>{let{showToast:e}=a();return{onNotification:({type:t})=>{t===`pin`&&e({text:`Выберите столбцы для закрепления`,contentLeft:(0,x.jsx)(ae,{size:`xs`,color:c.textInfo}),position:`top`,timeout:4e3,fade:!1})}}},M=e=>{let t=j();return(0,x.jsx)(A,{extraHeight:C,...e,config:{controlBlock:D,searching:{enabled:!0},notifications:t,...e.config}})},N={name:`Реестр заявок с закреплёнными колонками`,render:()=>(0,x.jsx)(f,{children:(0,x.jsx)(M,{pinned:[`number`,`supplier`],visibleRows:10})})},P=O(`supplier`,`amount`,`status`,`dueDate`),F={name:`Пара: закреплена колонка, по которой узнают строку`,render:()=>(0,x.jsx)(y,{goodText:`Видно, чья это заявка`,badText:`Название уехало`,good:(0,x.jsx)(k,{left:170,children:(0,x.jsx)(A,{columnConfig:P,pinned:[`supplier`]})}),bad:(0,x.jsx)(k,{left:170,children:(0,x.jsx)(A,{columnConfig:P})})})},I=O(`number`,`supplier`,`amount`,`status`,`dueDate`).map(e=>e.key===`supplier`?{...e,width:160}:e),L={name:`Пара: сколько колонок закреплять`,render:()=>(0,x.jsx)(y,{goodText:`Есть место для прокрутки`,badText:`Закреплённые заняли всё`,good:(0,x.jsx)(k,{left:290,children:(0,x.jsx)(A,{columnConfig:I,pinned:[`number`],maxWidth:400})}),bad:(0,x.jsx)(k,{left:290,children:(0,x.jsx)(A,{columnConfig:I,pinned:[`number`,`supplier`,`amount`],maxWidth:400})})})},R=O(`number`,`supplier`,`amount`).map(e=>e.key===`supplier`?{...e,width:void 0}:e),z={name:`Шапка закреплена и шапка уезжает`,render:()=>(0,x.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(280px, 1fr))`,gap:16},children:[!1,!0].map(e=>(0,x.jsxs)(`div`,{children:[(0,x.jsx)(u,{style:{marginBottom:8},children:e?`Шапка уезжает`:`Шапка закреплена`}),(0,x.jsx)(k,{top:110,children:(0,x.jsx)(A,{columnConfig:R,maxWidth:432,config:{unstickyHeader:e}})})]},String(e)))})},B={name:`Кнопка закрепления в тулз-меню`,render:()=>(0,x.jsx)(f,{children:(0,x.jsx)(M,{})})},V=s.div`
  width: 240px;

  > :not([data-floating-ui-portal]) {
    display: none;
  }

  > [data-floating-ui-portal] > div {
    position: static !important;
    transform: none !important;
  }
`,H=({text:e,items:t})=>{let[n,r]=(0,b.useState)(null),i=(0,b.useMemo)(()=>({current:n}),[n]);return(0,x.jsxs)(`div`,{children:[(0,x.jsx)(u,{style:{marginBottom:8},children:e}),(0,x.jsx)(V,{ref:r,children:n&&(0,x.jsx)(ee,{alwaysOpened:!0,size:`s`,items:t,listWidth:`240px`,portal:i,children:(0,x.jsx)(`span`,{})})})]})},U=[{value:`reset`,label:`Открепить всё`,contentLeft:(0,x.jsx)(re,{size:`s`,color:`inherit`}),dividerAfter:!0},{value:`columns`,label:`Закрепить столбцы`,contentLeft:(0,x.jsx)(ie,{size:`s`,color:`inherit`})}],W={name:`Пункты меню закрепления`,render:()=>(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:32},children:[(0,x.jsx)(H,{text:`Готовые пункты`,items:U}),(0,x.jsx)(H,{text:`С пунктами продукта`,items:[...U,{value:`rows`,label:`Закрепить строки`,contentLeft:(0,x.jsx)(p,{size:`s`,color:`inherit`}),dividerAfter:!0},{value:`header`,label:`Закрепить шапку`,contentLeft:(0,x.jsx)(m,{size:`s`,color:c.textInfo})}]})]})},G=()=>{let[e,t]=(0,b.useState)(!0),[n,r]=(0,b.useState)([]),[i,a]=(0,b.useState)(()=>({current:void 0,rows:h.fromSingleSelection([1,3]),columns:h.empty()})),o=i.rows.toArray().flatMap(e=>v[e]?.id??[]),s=o.length>0&&o.every(e=>n.includes(e));return(0,x.jsx)(M,{visibleRows:10,config:{unstickyHeader:!e,stickyRows:({id:e})=>n.includes(e),rowMarkers:{startIndex:1},cellsSelection:{state:[i,a],focusOnStateChange:!1},controlBlock:{...D,pinningMenu:{items:[{value:`pin-rows`,label:s?`Открепить строки`:`Закрепить строки`,icon:(0,x.jsx)(p,{size:`s`,color:`inherit`}),order:300,disabled:o.length===0,dividerAfter:!0,onClick:()=>r(e=>s?e.filter(e=>!o.includes(e)):[...new Set([...e,...o])])},{value:`pin-header`,label:`Закрепить шапку`,icon:(0,x.jsx)(`span`,{style:{display:`inline-flex`,visibility:e?`visible`:`hidden`},children:(0,x.jsx)(m,{size:`s`,color:c.textInfo})}),order:400,onClick:()=>t(e=>!e)}]}}}})},K={name:`Свои пункты: закрепить строки и шапку`,render:()=>(0,x.jsx)(f,{children:(0,x.jsx)(G,{})})},q={enabled:!0,width:T,defaultOpen:!0,defaultTabs:[{id:`tableSettings`,showInSidebar:!1},{id:`filtering`,showInSidebar:!1}]},J={name:`Закрепление в панели «Настройки столбцов»`,render:()=>(0,x.jsx)(A,{columnConfig:O(`number`,`supplier`,`amount`,`status`,`dueDate`),visibleRows:13,maxWidth:934,pinned:[`number`],config:{rightSidebarConfig:q}})},Y={name:`Колонка, которую нельзя открепить`,render:()=>(0,x.jsx)(f,{children:(0,x.jsx)(M,{pinned:[`number`,`supplier`],config:{columnsControl:{enable:!0,disablePinning:[`number`]}}})})},X={name:`Перетаскивание закреплённых колонок`,render:()=>(0,x.jsx)(A,{pinned:[`number`,`supplier`],config:{columnsControl:{enable:!0,reorderingHeader:!0}}})},Z={name:`Липкая колонка «Сумма»`,render:()=>(0,x.jsx)(A,{columnConfig:O(`number`,`supplier`,`amount`,`department`,`status`,`dueDate`),maxWidth:592,config:{rowMarkers:{startIndex:1},columnsControl:{enable:!1},stickyColumns:[`amount`]}})},Q=[`Overview`,`PairPinned`,`PairTooMany`,`Header`,`PinButton`,`Menu`,`ProductMenu`,`Sidebar`,`Locked`,`Reorder`,`StickyColumn`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с закреплёнными колонками',
  render: () => <ToastProvider>
      <ToolsTable pinned={['number', 'supplier']} visibleRows={10} />
    </ToastProvider>
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Пара: закреплена колонка, по которой узнают строку',
  render: () => <DocPair goodText="Видно, чья это заявка" badText="Название уехало" good={<Scrolled left={170}>
          <PinTable columnConfig={pairColumns} pinned={['supplier']} />
        </Scrolled>} bad={<Scrolled left={170}>
          <PinTable columnConfig={pairColumns} />
        </Scrolled>} />
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Пара: сколько колонок закреплять',
  render: () => <DocPair goodText="Есть место для прокрутки" badText="Закреплённые заняли всё" good={<Scrolled left={290}>
          <PinTable columnConfig={wideColumns} pinned={['number']} maxWidth={400} />
        </Scrolled>} bad={<Scrolled left={290}>
          <PinTable columnConfig={wideColumns} pinned={['number', 'supplier', 'amount']} maxWidth={400} />
        </Scrolled>} />
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Шапка закреплена и шапка уезжает',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 16
  }}>
      {[false, true].map(unsticky => <div key={String(unsticky)}>
          <BodyS style={{
        marginBottom: 8
      }}>
            {unsticky ? 'Шапка уезжает' : 'Шапка закреплена'}
          </BodyS>
          <Scrolled top={110}>
            <PinTable columnConfig={headerColumns} maxWidth={432} config={{
          unstickyHeader: unsticky
        }} />
          </Scrolled>
        </div>)}
    </div>
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка закрепления в тулз-меню',
  render: () => <ToastProvider>
      <ToolsTable />
    </ToastProvider>
}`,...B.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Пункты меню закрепления',
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 32
  }}>
      <OpenMenu text="Готовые пункты" items={nativeItems} />
      <OpenMenu text="С пунктами продукта" items={[...nativeItems, {
      value: 'rows',
      label: 'Закрепить строки',
      contentLeft: <IconPinListOutline size="s" color="inherit" />,
      dividerAfter: true
    }, {
      value: 'header',
      label: 'Закрепить шапку',
      contentLeft: <IconDone size="s" color={textInfo} />
    }]} />
    </div>
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Свои пункты: закрепить строки и шапку',
  render: () => <ToastProvider>
      <ProductMenuTable />
    </ToastProvider>
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Закрепление в панели «Настройки столбцов»',
  render: () => <PinTable columnConfig={pick('number', 'supplier', 'amount', 'status', 'dueDate')} visibleRows={13} maxWidth={560 + SIDEBAR_RAIL + SIDEBAR_WIDTH} pinned={['number']} config={{
    rightSidebarConfig: columnsSidebar
  }} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Колонка, которую нельзя открепить',
  render: () => <ToastProvider>
      <ToolsTable pinned={['number', 'supplier']} config={{
      columnsControl: {
        enable: true,
        disablePinning: ['number']
      }
    }} />
    </ToastProvider>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Перетаскивание закреплённых колонок',
  render: () => <PinTable pinned={['number', 'supplier']} config={{
    columnsControl: {
      enable: true,
      reorderingHeader: true
    }
  }} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Липкая колонка «Сумма»',
  render: () => <PinTable columnConfig={pick('number', 'supplier', 'amount', 'department', 'status', 'dueDate')} maxWidth={560 + MARKERS} config={{
    rowMarkers: {
      startIndex: 1
    },
    columnsControl: {
      enable: false
    },
    stickyColumns: ['amount']
  }} />
}`,...Z.parameters?.docs?.source}}}})))()}export{F as a,pe as c,J as d,Z as f,N as i,K as l,Y as n,L as o,$ as p,W as r,B as s,z as t,X as u};