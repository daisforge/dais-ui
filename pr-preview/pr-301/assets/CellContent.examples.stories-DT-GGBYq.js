import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Jr as i,ui as a}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{jx as o}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as ee}from"./icons-CjvhK2Uf.js";import{F as te,P as ne,i as re,n as ie,r as ae,t as s}from"./TableCanvas-Iz66_hBx.js";import{_ as oe,a as se,c as ce,l as c,o as le}from"./tableDemo-DnxfOPB0.js";import{n as ue,t as l}from"./DocPair-t3rbUkPR.js";var de=t({BadgeChipIndicator:()=>O,CellColors:()=>B,CustomContent:()=>V,EditMode:()=>K,ErrorInCell:()=>X,ErrorInRow:()=>Z,LinkButtons:()=>k,Overview:()=>C,PairEmpty:()=>R,PairLink:()=>j,PairUnits:()=>Q,ShowFull:()=>L,TextWithNote:()=>T,__namedExportsOrder:()=>Ae,default:()=>fe}),u,d,fe,pe,f,p,m,h,g,_,v,y,b,x,S,me,C,he,w,ge,T,_e,ve,E,D,ye,O,be,k,A,j,M,N,P,F,I,L,R,xe,z,Se,B,Ce,V,we,H,U,Te,Ee,W,De,Oe,G,K,q,ke,J,Y,X,Z,Q,Ae;function $(){return($=e((()=>{ie(),te(),re(),a(),ee(),u=n(),ue(),le(),d=r(),fe={title:`Organisms/TableCanvas/Для дизайнеров/Ячейки/Отображение контента в ячейке`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},pe=`–`,f=(e,t)=>{let n=ce.find(t=>t.key===e);return t?{...n,width:t}:n},p={selection:`keep`,cellClick:`stop`,editor:`never`},m=(e,t={})=>({direction:`row`,alignItems:`center`,justifyContent:t.right?`flex-end`:`flex-start`,columnGap:6,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},style:{width:`100%`}}),h=(e,t={flexGrow:1})=>(0,d.jsx)(s.Text,{overflow:`hidden`,textOverflow:`ellipsis`,style:t,children:e}),g=({columnConfig:e,data:t,height:n,config:r={},extraWidth:i=0})=>{let a=se(e,t.length,{extraWidth:i});return(0,d.jsx)(ae,{tableConfig:{...oe,containerStyle:{...a,height:n??a.height},...r},columnConfig:e,rows:t})},_=({children:e})=>(0,d.jsx)(i,{style:{marginTop:12},children:e}),v=e=>(0,d.jsx)(s.EmbedIconButton,{icon:(0,d.jsx)(o,{}),view:`secondary`,buttonSize:`xs`,interaction:p,onClick:e}),y=()=>void 0,b=e=>e.status===`Черновик`,x={...f(`dueDate`),renderCell:({row:e})=>b(e)?pe:e.dueDate},S=(e,t=100)=>({...f(`number`,t),renderCell:({row:t,theme:n})=>(0,d.jsx)(s.Container,{...m(n),children:(0,d.jsx)(s.Link,{view:e,interaction:p,onClick:y,children:t.number})})}),me=[S(`accent`,110),{...f(`supplier`,210),renderCell:({row:e,theme:t,hovered:n})=>(0,d.jsxs)(s.Container,{...m(t),children:[h(e.supplier),n.cellHover&&v(y)]})},f(`amount`),f(`status`),x],C={name:`Разный контент в реестре заявок`,render:()=>(0,d.jsx)(g,{columnConfig:me,data:c.slice(0,12)})},he=e=>e.replace(/14px|0\.875rem/,`10px`),w=(e,t,n,r)=>{let i=(0,d.jsx)(s.Text,{children:t}),a=(0,d.jsx)(s.Text,{font:he(e.baseFontStyle),color:e.tokens.textSecondary,children:n});return(0,d.jsxs)(s.Container,{direction:`column`,justifyContent:`center`,rowGap:2,padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding,top:e.cellVerticalPadding,bottom:e.cellVerticalPadding},children:[r===`top`?a:i,r===`top`?i:a]})},ge=46,T={name:`Текст с подписью сверху и снизу`,render:()=>(0,d.jsx)(g,{columnConfig:[{...f(`supplier`,220),name:`Простой текст`},{key:`label`,name:`Подпись сверху`,width:240,renderCell:({row:e,theme:t})=>w(t,e.supplier,e.department,`top`)},{key:`subtitle`,name:`Подпись снизу`,width:240,renderCell:({row:e,theme:t})=>w(t,e.supplier,`Срок ${e.dueDate}`,`bottom`)}],data:c.slice(0,7),height:357,config:{rowHeight:ge}})},_e=()=>(0,d.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`8`,height:`8`,viewBox:`0 0 8 8`,fill:`none`,children:(0,d.jsx)(`circle`,{cx:`4`,cy:`4`,r:`4`,fill:`currentColor`})}),ve=e=>(0,d.jsx)(s.Icon,{icon:(0,d.jsx)(_e,{}),size:8,color:e}),E=(e,t)=>ve(t===`Согласована`?e.tokens.textPositive:t===`На согласовании`?e.tokens.textWarning:e.tokens.textTertiary),D=e=>new Intl.NumberFormat(`ru-RU`).format(e),ye=()=>{let[e,t]=(0,u.useState)(),n=(0,u.useMemo)(()=>[{...f(`status`,170),name:`Бадж`},{key:`chip`,name:`Чип`,width:220,copyData:e=>e.department,renderCell:({row:e,theme:n})=>(0,d.jsx)(s.Container,{...m(n),children:(0,d.jsx)(s.Button,{view:`secondary`,size:`xs`,interaction:p,onClick:()=>t(`${e.department}, ${e.number}`),children:e.department})})},{key:`dotLeft`,name:`Индикатор у текста`,width:190,copyData:e=>e.status,renderCell:({row:e,theme:t})=>(0,d.jsxs)(s.Container,{...m(t),children:[E(t,e.status),h(e.status)]})},{key:`dotRight`,name:`Индикатор у числа`,width:170,copyData:e=>String(e.amount),renderCell:({row:e,theme:t})=>(0,d.jsxs)(s.Container,{...m(t,{right:!0}),children:[(0,d.jsx)(s.Text,{children:D(e.amount)}),E(t,e.status)]})}],[]);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(g,{columnConfig:n,data:c.slice(0,9)}),(0,d.jsx)(_,{children:e?`Нажат чип: ${e}`:`Нажмите на чип в таблице`})]})},O={name:`Бадж, чип и индикатор`,render:()=>(0,d.jsx)(ye,{})},be=()=>{let[e,t]=(0,u.useState)(),n=(0,u.useMemo)(()=>{let e=e=>()=>t(e.supplier);return[{...f(`supplier`,230),name:`Кнопка видна всегда`,renderCell:({row:t,theme:n})=>(0,d.jsxs)(s.Container,{...m(n),children:[h(t.supplier),v(e(t))]})},{...f(`department`,250),name:`Кнопка при наведении`,renderCell:({row:t,theme:n,hovered:r})=>(0,d.jsxs)(s.Container,{...m(n),children:[h(t.department),r.cellHover&&v(e(t))]})},{key:`open`,name:`Своя колонка`,width:120,renderCell:({row:t,theme:n})=>(0,d.jsx)(s.Container,{...m(n),children:(0,d.jsx)(s.IconButton,{icon:(0,d.jsx)(o,{}),view:`secondary`,buttonSize:`s`,interaction:p,onClick:e(t)})})}]},[]);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(g,{columnConfig:n,data:c.slice(0,7),height:371,config:{rowSize:{showInControl:!1,default:`big`}}}),(0,d.jsx)(_,{children:e?`Открыта карточка: ${e}`:`Нажмите на кнопку в таблице`})]})},k={name:`Текст и кнопка-ссылка`,render:()=>(0,d.jsx)(be,{})},A=c.slice(0,9),j={name:`Пара: ссылка в ячейке`,render:()=>(0,d.jsx)(l,{goodText:`Подчёркивание при наведении`,badText:`Подчёркнуты все ссылки`,good:(0,d.jsx)(g,{columnConfig:[S(`accent`),f(`supplier`,160)],data:A}),bad:(0,d.jsx)(g,{columnConfig:[S(`default`),f(`supplier`,160)],data:A})})},M=[`Поставка бумаги и канцелярии на первый квартал. Доставка двумя партиями, первая до середины февраля, вторая в начале марта. Приёмку ведёт склад, акты подписывает руководитель подразделения`,`Согласовано без замечаний`,`Нужно уточнить количество мест и список участников. После этого заявку можно отправить на согласование. Если участников станет больше тридцати, потребуется второй зал и новый расчёт`,`Повторная закупка по прошлогоднему договору`,`Отклонена: бюджет подразделения на этот месяц исчерпан. Заявку можно подать ещё раз в следующем месяце, приложив новое коммерческое предложение и обоснование цены от двух поставщиков`,`Ждём ответ контрагента`],N=e=>M[Number(e.id)-1]??``,P=100,F=353,I=()=>{let[e,t]=(0,u.useState)(()=>new Set),n=(0,u.useMemo)(()=>{let n=e=>()=>t(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n});return[f(`number`,100),f(`supplier`,170),{key:`comment`,name:`Комментарий`,width:420,copyData:e=>N(e),renderCell:({row:t,theme:r})=>{let i=N(t),a=i.length>P,o=e.has(t.id);return(0,d.jsxs)(s.Container,{direction:`column`,justifyContent:`center`,rowGap:4,padding:{left:r.cellHorizontalPadding,right:r.cellHorizontalPadding},style:{width:`100%`},children:[(0,d.jsx)(s.Text,{wordWrap:!0,lineHeight:1.3,overflow:`hidden`,textOverflow:`ellipsis`,maxLines:o?void 0:2,children:i}),a&&(0,d.jsx)(s.Link,{view:`accent`,interaction:p,onClick:n(t.id),children:o?`Свернуть`:`Показать полностью`})]})}}]},[e]);return(0,d.jsx)(g,{columnConfig:n,data:c.slice(0,M.length),height:F+37*e.size,config:{rowHeight:`auto`}})},L={name:`Длинный текст: «Показать полностью»`,render:()=>(0,d.jsx)(I,{})},R={name:`Пара: пустая ячейка`,render:()=>(0,d.jsx)(l,{goodText:`Прочерк: данных нет`,badText:`Пусто: непонятно почему`,good:(0,d.jsx)(g,{columnConfig:[f(`supplier`,160),x],data:A}),bad:(0,d.jsx)(g,{columnConfig:[f(`supplier`,160),{...f(`dueDate`),renderCell:({row:e})=>b(e)?``:e.dueDate}],data:A})})},xe=[0,-8,4,0,23,3,-12,0,18,0],z=e=>xe[Number(e.id)-1]??0,Se=(e,t)=>t>10?e.bgCellNegative:t>0?e.bgCellWarning:t<0?e.bgCellPositive:void 0,B={name:`Цвет ячейки: предупреждение, успех, вне диапазона`,render:()=>(0,d.jsx)(g,{columnConfig:[f(`number`,100),f(`supplier`),f(`amount`),{key:`deviation`,name:`Отклонение от плана, %`,width:200,contentFormat:`number`,themeOverride:({row:e,theme:t})=>{let n=Se(t,z(e));return n?{bgCell:n}:void 0}}],data:c.slice(0,10).map(e=>({...e,deviation:z(e)}))})},Ce=[4,5,2,10,4,5,10,2,5],V={name:`Свой контент: формула в ячейке`,render:()=>(0,d.jsx)(g,{columnConfig:[f(`number`,100),f(`supplier`,170),{key:`formula`,name:`Количество × цена`,width:220,renderCell:({row:e,theme:t})=>{let n=Ce[Number(e.id)-1]??1,r=e=>(0,d.jsx)(s.Badge,{text:D(e),transparent:!0,size:`s`});return(0,d.jsxs)(s.Container,{...m(t),children:[r(n),(0,d.jsx)(s.Text,{children:`×`}),r(e.amount/n)]})}},f(`amount`)],data:c.slice(0,9)})},we=e=>[...new Set(e)].map(e=>({value:e,text:e})),H=we(c.map(e=>e.department)),U=[`Москва`,`Самара`,`Казань`,`Пермь`,`Томск`],Te=U.map(e=>({value:e,label:e})),Ee=c.slice(0,10).map((e,t)=>({...e,supplier:t===3?``:e.supplier,department:t===5?``:e.department,cities:[[`Москва`,`Самара`],[`Казань`],U.slice(0,4),[]][t%4]??[]})),W=(e,t,n)=>(0,d.jsx)(s.Text,{overflow:`hidden`,textOverflow:`ellipsis`,color:t?e.textDark:e.tokens.textTertiary,children:t||n}),De=({info:{row:e,cellWidth:t,cellHeight:n,onRowChange:r,theme:i}})=>(0,d.jsx)(ne,{multiple:!0,autoFocusType:`autoFocus`,cellWidth:t,cellHeight:n,paddingInline:i.cellHorizontalPadding,items:Te,value:e.cities,placeholder:`Выберите значение`,onChange:t=>r({...e,cities:t})}),Oe=new Map([[`2`,new Set([`amount`])],[`7`,new Set([`supplier`])]]),G=()=>{let[e,t]=(0,u.useState)(Ee),n=(0,u.useState)(Oe),r=(0,u.useMemo)(()=>[{key:`number`,name:`Заявка`,width:90},{key:`supplier`,name:`Контрагент`,width:180,editingCell:{component:`inputString`,inputProps:{placeholder:`Введите значение`}},renderCell:({row:e,theme:t})=>(0,d.jsx)(s.Container,{...m(t),children:W(t,e.supplier,`Введите значение`)})},{key:`department`,name:`Подразделение`,width:220,editingCell:{component:`select`,options:{type:`constant`,options:H},selectProps:{placeholder:`Выберите значение`}},renderCell:({row:e,theme:t})=>W(t,e.department,`Выберите значение`)},{key:`cities`,name:`Города поставки`,width:220,copyData:e=>e.cities.join(`, `),editingCell:{component:e=>(0,d.jsx)(De,{info:e}),showSelectIcon:!0},renderCell:({row:e,theme:t})=>{let{cities:n}=e;if(!n.length)return W(t,``,`Выберите значение`);let r=n.length>2?[`Выбрано ${n.length}`]:n;return(0,d.jsx)(s.Container,{direction:`row`,alignItems:`center`,columnGap:4,children:r.map(e=>(0,d.jsx)(s.Badge,{text:e,transparent:!0,size:`s`},e))})}},{key:`amount`,name:`Сумма, ₽`,width:130,contentFormat:`number`,editingCell:{component:`inputNumber`}}],[]);return(0,d.jsx)(ae,{tableConfig:{...oe,containerStyle:se(r,e.length),editing:{defaultEnabled:!0,rowKeyGetter:e=>e.id,onRowsChange:t,editedCellsState:n}},columnConfig:r,rows:e})},K={name:`Ячейки в режиме редактирования`,render:()=>(0,d.jsx)(G,{})},q=1e6,ke=`Обязательное поле не заполнено`,J=e=>c.slice(0,9).map((t,n)=>({...t,supplier:e.includes(n)?``:t.supplier,amount:t.amount>2e6?78e4:t.amount})),Y=({data:e,rowErrors:t,extraWidth:n=0})=>{let[r,i]=(0,u.useState)(e),a=(0,u.useMemo)(()=>[f(`number`,90),{...f(`supplier`,200),editingCell:{component:`inputString`,error:{value:e=>e.supplier.trim()===``,tooltip:()=>ke}}},{...f(`amount`,140),editingCell:{component:`inputNumber`,error:{value:e=>e.amount>q,tooltip:()=>`Сумма больше лимита ${D(q)} ₽`}}},{...f(`department`,220),editingCell:{component:`select`,options:{type:`constant`,options:H}}}],[]);return(0,d.jsx)(g,{columnConfig:a,data:r,extraWidth:n,config:{editing:{defaultEnabled:!0,rowKeyGetter:e=>e.id,onRowsChange:i,rowErrors:t}}})},X={name:`Ошибка в одной ячейке`,render:()=>(0,d.jsx)(Y,{data:J([5])})},Z={name:`Ошибки в строке и ошибка всей строки`,render:()=>(0,d.jsx)(Y,{data:J([1,5]),extraWidth:32,rowErrors:{isErrorRow:e=>e.status===`Отклонена`,tooltip:({isErrorRow:e,errorCellsCount:t})=>e?`Заявка с таким номером уже есть`:`Ошибок в строке: ${t}`}})},Q={name:`Пара: единица измерения`,render:()=>(0,d.jsx)(l,{goodText:`Единица в заголовке колонки`,badText:`Единица в каждой ячейке`,good:(0,d.jsx)(g,{columnConfig:[f(`supplier`,160),f(`amount`)],data:A}),bad:(0,d.jsx)(g,{columnConfig:[f(`supplier`,160),{...f(`amount`),name:`Сумма`,contentFormat:void 0,renderCell:({row:e,theme:t})=>(0,d.jsx)(s.Container,{...m(t,{right:!0}),children:(0,d.jsx)(s.Text,{children:`${D(e.amount)} ₽`})})}],data:A})})},Ae=[`Overview`,`TextWithNote`,`BadgeChipIndicator`,`LinkButtons`,`PairLink`,`ShowFull`,`PairEmpty`,`CellColors`,`CustomContent`,`EditMode`,`ErrorInCell`,`ErrorInRow`,`PairUnits`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Разный контент в реестре заявок',
  render: () => <ContentTable columnConfig={overviewColumns} data={purchaseRows.slice(0, 12)} />
}`,...C.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Текст с подписью сверху и снизу',
  render: () => <ContentTable columnConfig={[{
    ...base('supplier', 220),
    name: 'Простой текст'
  }, {
    key: 'label',
    name: 'Подпись сверху',
    width: 240,
    renderCell: ({
      row,
      theme
    }) => twoLines(theme, row.supplier, row.department, 'top')
  }, {
    key: 'subtitle',
    name: 'Подпись снизу',
    width: 240,
    renderCell: ({
      row,
      theme
    }) => twoLines(theme, row.supplier, \`Срок \${row.dueDate}\`, 'bottom')
  }]} data={purchaseRows.slice(0, 7)} height={33 + TEXT_ROW * 7 + 2} config={{
    rowHeight: TEXT_ROW
  }} />
}`,...T.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Бадж, чип и индикатор',
  render: () => <BadgeChipTable />
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Текст и кнопка-ссылка',
  render: () => <ButtonsTable />
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Пара: ссылка в ячейке',
  render: () => <DocPair goodText="Подчёркивание при наведении" badText="Подчёркнуты все ссылки" good={<ContentTable columnConfig={[numberLink('accent'), base('supplier', 160)]} data={PAIR_ROWS} />} bad={<ContentTable columnConfig={[numberLink('default'), base('supplier', 160)]} data={PAIR_ROWS} />} />
}`,...j.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Длинный текст: «Показать полностью»',
  render: () => <ShowFullTable />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Пара: пустая ячейка',
  render: () => <DocPair goodText="Прочерк: данных нет" badText="Пусто: непонятно почему" good={<ContentTable columnConfig={[base('supplier', 160), dueDateOrDash]} data={PAIR_ROWS} />} bad={<ContentTable columnConfig={[base('supplier', 160), {
    ...base('dueDate'),
    renderCell: ({
      row
    }) => draftWithoutDate(row) ? '' : row.dueDate
  }]} data={PAIR_ROWS} />} />
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Цвет ячейки: предупреждение, успех, вне диапазона',
  render: () => <ContentTable columnConfig={[base('number', 100), base('supplier'), base('amount'), {
    key: 'deviation',
    name: 'Отклонение от плана, %',
    width: 200,
    contentFormat: 'number',
    themeOverride: ({
      row,
      theme
    }) => {
      const bgCell = cellColor(theme, deviationOf(row));
      return bgCell ? {
        bgCell
      } : undefined;
    }
  }]} data={purchaseRows.slice(0, 10).map(row => ({
    ...row,
    deviation: deviationOf(row)
  }))} />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Свой контент: формула в ячейке',
  render: () => <ContentTable columnConfig={[base('number', 100), base('supplier', 170), {
    key: 'formula',
    name: 'Количество × цена',
    width: 220,
    renderCell: ({
      row,
      theme
    }) => {
      const quantity = QUANTITY[Number(row.id) - 1] ?? 1;
      const part = (value: number) => <Canvas.Badge text={formatAmount(value)} transparent size="s" />;
      return <Canvas.Container {...rowOf(theme)}>
                {part(quantity)}
                <Canvas.Text>×</Canvas.Text>
                {part(row.amount / quantity)}
              </Canvas.Container>;
    }
  }, base('amount')]} data={purchaseRows.slice(0, 9)} />
}`,...V.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Ячейки в режиме редактирования',
  render: () => <EditTable />
}`,...K.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Ошибка в одной ячейке',
  render: () => <ErrorsTable data={errorRows([5])} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Ошибки в строке и ошибка всей строки',
  render: () => <ErrorsTable data={errorRows([1, 5])} extraWidth={32} rowErrors={{
    isErrorRow: row => row.status === 'Отклонена',
    tooltip: ({
      isErrorRow,
      errorCellsCount
    }) => isErrorRow ? 'Заявка с таким номером уже есть' : \`Ошибок в строке: \${errorCellsCount}\`
  }} />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Пара: единица измерения',
  render: () => <DocPair goodText="Единица в заголовке колонки" badText="Единица в каждой ячейке" good={<ContentTable columnConfig={[base('supplier', 160), base('amount')]} data={PAIR_ROWS} />} bad={<ContentTable columnConfig={[base('supplier', 160), {
    ...base('amount'),
    name: 'Сумма',
    contentFormat: undefined,
    renderCell: ({
      row,
      theme
    }) => <Canvas.Container {...rowOf(theme, {
      right: true
    })}>
                  <Canvas.Text>{\`\${formatAmount(row.amount)} ₽\`}</Canvas.Text>
                </Canvas.Container>
  }]} data={PAIR_ROWS} />} />
}`,...Q.parameters?.docs?.source}}}})))()}export{K as a,k as c,j as d,Q as f,$ as h,V as i,C as l,T as m,B as n,X as o,L as p,de as r,Z as s,O as t,R as u};