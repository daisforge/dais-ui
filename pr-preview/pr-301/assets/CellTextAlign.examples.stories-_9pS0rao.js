import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{Jr as r,ui as i}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{i as a,n as o,r as s,t as c}from"./TableCanvas-Iz66_hBx.js";import{_ as l,a as u,c as d,l as f,n as p,o as m}from"./tableDemo-DnxfOPB0.js";import{n as h,t as g}from"./DocPair-t3rbUkPR.js";var _=t({HeightModes:()=>k,LinesCount:()=>A,LongIds:()=>P,Overview:()=>D,PairAmounts:()=>B,PairEllipsis:()=>j,PairHeaders:()=>q,PairIdentifiers:()=>U,PairOneAlign:()=>I,VerticalAlign:()=>L,__namedExportsOrder:()=>J,default:()=>y}),v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{o(),a(),i(),h(),m(),v=n(),y={title:`Organisms/TableCanvas/Для дизайнеров/Ячейки/Расположение текста в ячейке`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},b=(e,t)=>{let n=d.find(t=>t.key===e);return t?{...n,width:t}:n},x=(e,t=`flex-start`)=>({direction:`row`,alignItems:`center`,justifyContent:t,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},style:{width:`100%`}}),S=(e,t,n)=>({...e,copyData:t,renderCell:({row:e,theme:r})=>(0,v.jsx)(c.Container,{...x(r),children:(0,v.jsx)(c.Text,{wordWrap:n!==1,maxLines:n,overflow:`hidden`,textOverflow:`ellipsis`,lineHeight:1.3,autoTooltip:{maxWidth:320},style:{flexGrow:1},children:t(e)})})}),C=(e,t,n=`Комментарий`)=>S({key:`comment`,name:n,width:e},p,t),w=e=>({...b(`number`,e),renderCell:({row:e,theme:t})=>(0,v.jsx)(c.Container,{...x(t),alignItems:`flex-start`,children:(0,v.jsx)(c.Text,{lineHeight:1.3,children:e.number})})}),T=({columnConfig:e,data:t=f.slice(0,9),height:n,config:r={}})=>{let i=u(e,t.length);return(0,v.jsx)(s,{tableConfig:{...l,containerStyle:{...i,height:n??i.height},...r},columnConfig:e,rows:t})},E=419,D={name:`Расположение текста и чисел в реестре заявок`,render:()=>(0,v.jsx)(T,{columnConfig:[b(`number`,100),b(`supplier`,160),C(330,2),b(`amount`,130),b(`dueDate`,110)],height:440,config:{rowHeight:`auto`}})},O=({minWidth:e,items:t})=>(0,v.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(${e}px, 1fr))`,gap:16},children:t.map(({label:e,table:t})=>(0,v.jsxs)(`div`,{children:[(0,v.jsx)(r,{style:{marginBottom:8},children:e}),t]},e))}),k={name:`Высота ячейки: фиксированная и по тексту`,render:()=>(0,v.jsx)(O,{minWidth:388,items:[{label:`Фиксированная высота, S`,table:(0,v.jsx)(T,{columnConfig:[b(`number`,90),C(290,1)],data:f,height:E})},{label:`Высота растёт под текст`,table:(0,v.jsx)(T,{columnConfig:[w(90),C(290)],data:f,height:E,config:{rowHeight:`auto`}})}]})},A={name:`Одна, две и три строки до троеточия`,render:()=>(0,v.jsx)(O,{minWidth:272,items:[{label:`1 строка`,lines:1},{label:`2 строки, рекомендуем`,lines:2},{label:`3 строки`,lines:3}].map(({label:e,lines:t})=>({label:e,table:(0,v.jsx)(T,{columnConfig:[t>2?w(80):b(`number`,80),C(190,t)],data:f,height:E,config:{rowHeight:`auto`}})}))})},j={name:`Пара: троеточие у обрезанного текста`,render:()=>(0,v.jsx)(g,{goodText:`Троеточие и тултип`,badText:`Текст срезан краем ячейки`,good:(0,v.jsx)(T,{columnConfig:[b(`number`,90),C(290,1)]}),bad:(0,v.jsx)(T,{columnConfig:[b(`number`,90),{key:`comment`,name:`Комментарий`,width:290,renderCell:({row:e})=>p(e)}]})})},M=(e,t)=>{let n=Number(e.id)*7919;return Array.from({length:t},()=>(n=n*48271%0x7fffffff,(n%16).toString(16))).join(``)},N=e=>M(e,32).replace(/^(.{8})(.{4})(.{4})(.{4})/,`$1-$2-$3-$4-`),P={name:`Длинные ID и хеш без пробелов`,render:()=>(0,v.jsx)(T,{columnConfig:[b(`number`,100),S({key:`documentId`,name:`ID документа`,width:180},N,1),S({key:`hash`,name:`Хеш файла`,width:250},e=>M(e,64),2),b(`amount`,130)],data:f.slice(0,7),height:392,config:{rowHeight:`auto`}})},F=[`flex-start`,`center`,`flex-end`],I={name:`Пара: одно выравнивание в колонке`,render:()=>(0,v.jsx)(g,{goodText:`Вся колонка по левому краю`,badText:`В колонке разное выравнивание`,good:(0,v.jsx)(T,{columnConfig:[b(`number`,110),b(`supplier`,250)]}),bad:(0,v.jsx)(T,{columnConfig:[b(`number`,110),{...b(`supplier`,250),renderCell:({row:e,theme:t})=>(0,v.jsx)(c.Container,{...x(t,F[Number(e.id)%F.length]),children:(0,v.jsx)(c.Text,{children:e.supplier})})}]})})},L={name:`Высокая строка: по центру и по верхнему краю`,render:()=>(0,v.jsx)(O,{minWidth:388,items:[{label:`По центру`,column:b(`number`,90)},{label:`По верхнему краю`,column:w(90)}].map(({label:e,column:t})=>({label:e,table:(0,v.jsx)(T,{columnConfig:[t,C(230,3)],data:f,height:E,config:{rowHeight:`auto`}})}))})},R={type:`number`,minimumFractionDigits:2,maximumFractionDigits:2},z=f.map((e,t)=>({...e,amount:e.amount+t%3*.25})),B={name:`Пара: суммы по правому краю`,render:()=>(0,v.jsx)(g,{goodText:`Суммы по правому краю`,badText:`Суммы по левому краю`,good:(0,v.jsx)(T,{columnConfig:[b(`supplier`,200),{...b(`amount`,160),contentFormat:R}],data:z.slice(0,9)}),bad:(0,v.jsx)(T,{columnConfig:[b(`supplier`,200),{...b(`amount`,160),contentFormat:{...R,alignContent:`left`}}],data:z.slice(0,9)})})},V=e=>204500+Number(e.id)*137,H=f.slice(0,9).map(e=>({...e,document:V(e)})),U={name:`Пара: идентификаторы по левому краю`,render:()=>(0,v.jsx)(g,{goodText:`Номер слева, цифры подряд`,badText:`Номер выглядит как сумма`,good:(0,v.jsx)(T,{columnConfig:[{key:`document`,name:`№ документа`,width:130},b(`dueDate`,110),b(`amount`,130)],data:H}),bad:(0,v.jsx)(T,{columnConfig:[{key:`document`,name:`№ документа`,width:130,contentFormat:`number`},b(`dueDate`,110),b(`amount`,130)],data:H})})},W=f.slice(0,9).map((e,t)=>({...e,rest:e.amount*(t%4)/4})),G=e=>({...e,renderHeaderCell:({theme:t})=>(0,v.jsx)(c.Container,{...x(t,`flex-end`),children:(0,v.jsx)(c.Text,{font:t.headerFontStyle,color:t.textHeader,children:String(e.name)})})}),K=[b(`amount`,140),{key:`rest`,name:`Остаток, ₽`,width:140,contentFormat:`number`}],q={name:`Пара: заголовки колонок по левому краю`,render:()=>(0,v.jsx)(g,{goodText:`Заголовок слева, суммы справа`,badText:`Заголовок справа`,good:(0,v.jsx)(T,{columnConfig:[b(`number`,90),...K],data:W}),bad:(0,v.jsx)(T,{columnConfig:[b(`number`,90),...K.map(G)],data:W})})},J=[`Overview`,`HeightModes`,`LinesCount`,`PairEllipsis`,`LongIds`,`PairOneAlign`,`VerticalAlign`,`PairAmounts`,`PairIdentifiers`,`PairHeaders`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Расположение текста и чисел в реестре заявок',
  render: () => <TextTable columnConfig={[base('number', 100), base('supplier', 160), comment(330, 2), base('amount', 130), base('dueDate', 110)]} height={33 + 51 * 6 + 33 * 3 + 2} config={{
    rowHeight: 'auto'
  }} />
}`,...D.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Высота ячейки: фиксированная и по тексту',
  render: () => <Variants minWidth={388} items={[{
    label: 'Фиксированная высота, S',
    table: <TextTable columnConfig={[base('number', 90), comment(290, 1)]} data={purchaseRows} height={TALL} />
  }, {
    label: 'Высота растёт под текст',
    table: <TextTable columnConfig={[topNumber(90), comment(290)]} data={purchaseRows} height={TALL} config={{
      rowHeight: 'auto'
    }} />
  }]} />
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Одна, две и три строки до троеточия',
  render: () => <Variants minWidth={272} items={[{
    label: '1 строка',
    lines: 1
  }, {
    label: '2 строки, рекомендуем',
    lines: 2
  }, {
    label: '3 строки',
    lines: 3
  }].map(({
    label,
    lines
  }) => ({
    label,
    table: <TextTable columnConfig={[lines > 2 ? topNumber(80) : base('number', 80), comment(190, lines)]} data={purchaseRows} height={TALL} config={{
      rowHeight: 'auto'
    }} />
  }))} />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Пара: троеточие у обрезанного текста',
  render: () => <DocPair goodText="Троеточие и тултип" badText="Текст срезан краем ячейки" good={<TextTable columnConfig={[base('number', 90), comment(290, 1)]} />} bad={<TextTable columnConfig={[base('number', 90), {
    key: 'comment',
    name: 'Комментарий',
    width: 290,
    renderCell: ({
      row
    }) => commentOf(row)
  }]} />} />
}`,...j.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Длинные ID и хеш без пробелов',
  render: () => <TextTable columnConfig={[base('number', 100), longText({
    key: 'documentId',
    name: 'ID документа',
    width: 180
  }, documentId, 1), longText({
    key: 'hash',
    name: 'Хеш файла',
    width: 250
  }, row => hexOf(row, 64), 2), base('amount', 130)]} data={purchaseRows.slice(0, 7)} height={33 + 51 * 7 + 2} config={{
    rowHeight: 'auto'
  }} />
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Пара: одно выравнивание в колонке',
  render: () => <DocPair goodText="Вся колонка по левому краю" badText="В колонке разное выравнивание" good={<TextTable columnConfig={[base('number', 110), base('supplier', 250)]} />} bad={<TextTable columnConfig={[base('number', 110), {
    ...base('supplier', 250),
    renderCell: ({
      row,
      theme
    }) => <Canvas.Container {...cellBox(theme, MIXED[Number(row.id) % MIXED.length])}>
                  <Canvas.Text>{row.supplier}</Canvas.Text>
                </Canvas.Container>
  }]} />} />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Высокая строка: по центру и по верхнему краю',
  render: () => <Variants minWidth={388} items={[{
    label: 'По центру',
    column: base('number', 90)
  }, {
    label: 'По верхнему краю',
    column: topNumber(90)
  }].map(({
    label,
    column
  }) => ({
    label,
    table: <TextTable columnConfig={[column, comment(230, 3)]} data={purchaseRows} height={TALL} config={{
      rowHeight: 'auto'
    }} />
  }))} />
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Пара: суммы по правому краю',
  render: () => <DocPair goodText="Суммы по правому краю" badText="Суммы по левому краю" good={<TextTable columnConfig={[base('supplier', 200), {
    ...base('amount', 160),
    contentFormat: MONEY
  }]} data={withKopecks.slice(0, 9)} />} bad={<TextTable columnConfig={[base('supplier', 200), {
    ...base('amount', 160),
    contentFormat: {
      ...MONEY,
      alignContent: 'left'
    }
  }]} data={withKopecks.slice(0, 9)} />} />
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Пара: идентификаторы по левому краю',
  render: () => <DocPair goodText="Номер слева, цифры подряд" badText="Номер выглядит как сумма" good={<TextTable columnConfig={[{
    key: 'document',
    name: '№ документа',
    width: 130
  }, base('dueDate', 110), base('amount', 130)]} data={withDocuments} />} bad={<TextTable columnConfig={[{
    key: 'document',
    name: '№ документа',
    width: 130,
    contentFormat: 'number'
  }, base('dueDate', 110), base('amount', 130)]} data={withDocuments} />} />
}`,...U.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Пара: заголовки колонок по левому краю',
  render: () => <DocPair goodText="Заголовок слева, суммы справа" badText="Заголовок справа" good={<TextTable columnConfig={[base('number', 90), ...headerColumns]} data={withRest} />} bad={<TextTable columnConfig={[base('number', 90), ...headerColumns.map(rightHeader)]} data={withRest} />} />
}`,...q.parameters?.docs?.source}}}})))()}export{D as a,q as c,L as d,Y as f,P as i,U as l,k as n,B as o,A as r,j as s,_ as t,I as u};