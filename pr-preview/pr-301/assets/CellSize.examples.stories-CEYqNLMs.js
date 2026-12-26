import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,w as a}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Jr as o,ui as s}from"./@salutejs/sdds-finai-gUnlRW3X.js";import"./color-C4YDvKZV.js";import{G as c,q as l}from"./TableGlide-CHF8Ynrt.js";import{i as ee,n as te,r as u,t as d}from"./TableCanvas-Iz66_hBx.js";import{_ as f,a as p,c as m,l as h,o as g}from"./tableDemo-DnxfOPB0.js";import{n as _,t as v}from"./DocPair-t3rbUkPR.js";var y=t({BadgeSize:()=>U,Overview:()=>N,Paddings:()=>V,PairColumnWidth:()=>K,PairRowGrows:()=>G,ThreeSizes:()=>I,WhatChanges:()=>Z,__namedExportsOrder:()=>Q,default:()=>S}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),ee(),l(),s(),a(),b=n(),_(),g(),x=r(),S={title:`Organisms/TableCanvas/Для дизайнеров/Ячейки/Размер ячеек`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},C=[{design:`XS`,code:`small`},{design:`S`,code:`medium`},{design:`M`,code:`big`}],w={controlBlock:{massActionPanel:{buttons:[],show:!1}},rowSize:{showInControl:!0,default:`medium`}},T=(...e)=>m.filter(t=>e.includes(t.key)),E=e=>T(...Object.keys(e)).map(t=>({...t,width:e[t.key]})),D={Черновик:`default`,"На согласовании":`warning`,Согласована:`positive`,Отклонена:`default`},O=(e,t)=>({...e,copyData:e=>e.status,renderCell:({row:e,theme:n})=>{let r=D[e.status];return(0,x.jsx)(d.Container,{direction:`row`,alignItems:`center`,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},children:(0,x.jsx)(d.Badge,{text:e.status,view:r,transparent:r==="default",size:t?.(n.rowSize)})})}}),k=m.filter(e=>e.key!==`department`).map(e=>e.key===`status`?O(e,e=>e===`small`?`xs`:`s`):e),A=({columnConfig:e=k,data:t=h,size:n=`medium`,height:r,config:i={}})=>(0,x.jsx)(u,{tableConfig:{...f,rowSize:{showInControl:!1,default:n},containerStyle:{...p(e,t.length),height:r},...i},columnConfig:e,rows:t}),j=20,M=()=>{let[e,t]=(0,b.useState)(1),[n,r]=(0,b.useState)(j),i=h.slice((e-1)*n,e*n);return(0,x.jsx)(A,{data:i,height:523,config:{...w,fullScreenEnabled:!0,pagination:{count:h.length,perPage:n,value:e,onChangePageValue:e=>e&&t(e),onChange:(e,n)=>{t(e??1),r(n??j)}}}})},N={name:`Размер ячеек в реестре заявок`,render:()=>(0,x.jsx)(M,{})},P=515,F=E({number:100,amount:170}),I={name:`Размеры XS, S и M рядом`,render:()=>(0,x.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(272px, 1fr))`,gap:16},children:C.map(({design:e,code:t})=>(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(o,{style:{marginBottom:8},children:[e,`, строка `,c[t].rowHeight,` px`]}),(0,x.jsx)(A,{columnConfig:F,size:t,height:P})]},t))})},L=3,R=`rgba(225, 45, 45, 0.4)`,z={small:{fontSize:10,lineHeight:12},medium:{fontSize:14,lineHeight:18},big:{fontSize:16,lineHeight:20}},B=({design:e,code:t})=>{let{rowHeight:n,cellHorizontalPadding:r,cellVerticalPadding:a}=c[t],{fontSize:s,lineHeight:l}=z[t];return(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(o,{style:{marginBottom:8},children:[e,(0,x.jsx)(`br`,{}),`бока `,r,` px, верх и низ `,a,` px`]}),(0,x.jsx)(`div`,{style:{display:`inline-block`,boxSizing:`border-box`,height:n*L,padding:`${a*L}px ${r*L}px`,backgroundColor:R,outline:`1px solid ${i.outlineSolidPrimary}`},children:(0,x.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,height:`100%`,backgroundColor:i.surfaceSolidCard,color:i.textPrimary,fontFamily:`"SB Sans Text", sans-serif`,fontSize:s*L,lineHeight:`${l*L}px`},children:`ЗК-1001`})})]})},V={name:`Отступы в ячейке`,render:()=>(0,x.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:32},children:C.map(e=>(0,x.jsx)(B,{...e},e.code))})},H=395,U={name:`Размер баджа при смене размера ячейки`,render:()=>(0,x.jsx)(A,{columnConfig:[...E({number:110,supplier:190}),O({key:`auto`,name:`Бадж по размеру таблицы`,width:230}),O({key:`fixed`,name:`Бадж всегда S`,width:190},()=>`s`)],height:H,config:w})},W=[...E({number:80,supplier:140}),O({key:`status`,name:`Статус`,width:140},()=>`s`)],G={name:`Пара: строка растёт под контент`,render:()=>(0,x.jsx)(v,{goodText:`Строка выросла до 28 px`,badText:`Бадж упирается в границы`,good:(0,x.jsx)(A,{columnConfig:W,size:`small`,height:315,config:{rowHeight:`auto`}}),bad:(0,x.jsx)(A,{columnConfig:W,size:`small`,height:315})})},K={name:`Пара: ширина колонок для размера M`,render:()=>(0,x.jsx)(v,{goodText:`Ширина подобрана по размеру M`,badText:`Ширина подобрана по размеру S`,good:(0,x.jsx)(A,{columnConfig:E({number:100,amount:120,dueDate:125}),size:`big`,height:323}),bad:(0,x.jsx)(A,{columnConfig:E({number:70,amount:80,dueDate:90}),size:`big`,height:323})})},q=[...new Set(h.map(e=>e.department))].map(e=>{let t=h.filter(t=>t.department===e).map(({id:e,supplier:t,amount:n,number:r})=>({id:e,title:t,amount:n,number:r}));return{id:e,title:e,amount:t.reduce((e,t)=>e+t.amount,0),children:t}}),J=[{key:`title`,name:`Подразделение / Контрагент`,width:320,subRow:{isColumnWithArrow:!0,parentKeyAsDefault:!0}},{key:`number`,name:`Заявка`,width:130,subRow:{parentKeyAsDefault:!0}},{key:`amount`,name:`Сумма, ₽`,width:150,contentFormat:`number`,subRow:{parentKeyAsDefault:!0,contentFormat:`number`}}],Y={small:24,medium:32,big:48},X=()=>{let e=(0,b.useState)(`medium`),t=(0,b.useState)(()=>new Set),n=(0,b.useState)(()=>new Set([`Управление делами`,`Служба ИТ`]));return(0,x.jsx)(u,{tableConfig:{...f,controlBlock:w.controlBlock,rowSize:{state:e,showInControl:!0},containerStyle:{...p(J,0,{extraWidth:Y[e[0]]}),height:H},selecting:{state:t,rowKeyGetter:e=>e.id},subRows:{getSubRows:e=>e.children,rowKeyGetter:e=>e.id,expandedIdsState:n},onCellContextMenuDropdown:{type:`dropdown`,getDropdownItems:()=>[{value:`open`,label:`Открыть заявку`},{value:`copy`,label:`Копировать номер`},{value:`delete`,label:`Удалить`}]}},columnConfig:J,rows:q})},Z={name:`Что меняется вместе с размером ячейки`,render:()=>(0,x.jsx)(X,{})},Q=[`Overview`,`ThreeSizes`,`Paddings`,`BadgeSize`,`PairRowGrows`,`PairColumnWidth`,`WhatChanges`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Размер ячеек в реестре заявок',
  render: () => <RegistryTable />
}`,...N.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Размеры XS, S и M рядом',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(272px, 1fr))',
    gap: 16
  }}>
      {SIZES.map(({
      design,
      code
    }) => <div key={code}>
          <BodyS style={{
        marginBottom: 8
      }}>
            {design}, строка {ROW_SIZE_TOKENS[code].rowHeight} px
          </BodyS>
          <SizeTable columnConfig={trioColumns} size={code} height={TRIO_HEIGHT} />
        </div>)}
    </div>
}`,...I.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Отступы в ячейке',
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: 32
  }}>
      {SIZES.map(size => <CellScheme key={size.code} {...size} />)}
    </div>
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Размер баджа при смене размера ячейки',
  render: () => <SizeTable columnConfig={[...withWidth({
    number: 110,
    supplier: 190
  }), badgeColumn({
    key: 'auto',
    name: 'Бадж по размеру таблицы',
    width: 230
  }), badgeColumn({
    key: 'fixed',
    name: 'Бадж всегда S',
    width: 190
  }, () => 's')]} height={exampleHeight} config={withSizeButton} />
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Пара: строка растёт под контент',
  render: () => <DocPair goodText="Строка выросла до 28 px" badText="Бадж упирается в границы" good={<SizeTable columnConfig={growColumns} size="small" height={HEADER_HEIGHT + 28 * 10 + 2} config={{
    rowHeight: 'auto'
  }} />} bad={<SizeTable columnConfig={growColumns} size="small" height={HEADER_HEIGHT + 28 * 10 + 2} />} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Пара: ширина колонок для размера M',
  render: () => <DocPair goodText="Ширина подобрана по размеру M" badText="Ширина подобрана по размеру S" good={<SizeTable columnConfig={withWidth({
    number: 100,
    amount: 120,
    dueDate: 125
  })} size="big" height={HEADER_HEIGHT + 48 * 6 + 2} />} bad={<SizeTable columnConfig={withWidth({
    number: 70,
    amount: 80,
    dueDate: 90
  })} size="big" height={HEADER_HEIGHT + 48 * 6 + 2} />} />
}`,...K.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Что меняется вместе с размером ячейки',
  render: () => <ChangesTable />
}`,...Z.parameters?.docs?.source}}}})))()}export{K as a,Z as c,V as i,$ as l,y as n,G as o,N as r,I as s,U as t};