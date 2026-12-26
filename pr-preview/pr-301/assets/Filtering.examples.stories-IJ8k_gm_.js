import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,b as a,w as ee,y as te}from"./@sddsjs/sdds_finai-CKJNr741.js";import{$i as ne,Aa as re,Jr as ie,Xi as ae,ka as o,ma as oe,pa as se,ui as ce}from"./@salutejs/sdds-finai-gUnlRW3X.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as le,t as s}from"./Box-D8OwFTJE.js";import{i as ue,r as de}from"./TextField-DYC9b1iz.js";import{O as fe,i as pe,k as me,n as he,r as c,t as ge}from"./TableCanvas-Iz66_hBx.js";import{_ as l,a as u,c as _e,i as ve,l as d,o as ye,r as be,t as f}from"./tableDemo-DnxfOPB0.js";import{n as xe,t as Se}from"./DocPair-t3rbUkPR.js";import{n as Ce,t as we}from"./not-found-m@3x-B8YNRrj7.js";var Te=t({Chips:()=>G,ChipsScroll:()=>K,EmptyCells:()=>W,HeaderIcon:()=>z,ListWindows:()=>H,NothingFound:()=>J,Overview:()=>R,PairChipLabel:()=>q,WithSummary:()=>Y,WithTree:()=>Q,__namedExportsOrder:()=>ze,default:()=>h}),p,m,h,g,_,v,y,b,Ee,x,S,C,w,T,E,D,De,Oe,O,k,A,j,M,N,P,F,I,L,ke,R,z,B,V,Ae,H,U,je,Me,W,G,K,q,Ne,Pe,J,Fe,Ie,Le,Y,X,Z,Re,Q,ze;function $(){return($=e((()=>{le(),re(),ne(),oe(),he(),pe(),me(),ue(),ce(),we(),ee(),a(),p=n(),xe(),ye(),m=r(),h={title:`Organisms/TableCanvas/Для дизайнеров/Колонки/Фильтрация`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},g={number:``,supplier:[],amount:{},status:[],dueDate:{}},_={number:{label:`Заявка`,clearedValue:g.number},supplier:{label:`Контрагент`,clearedValue:g.supplier},amount:{label:`Сумма`,clearedValue:g.amount},status:{label:`Статус`,clearedValue:g.status},dueDate:{label:`Срок`,clearedValue:g.dueDate}},v=34,y=e=>e.map(e=>({value:e,text:e})),b=[...new Set(d.map(e=>e.supplier))].sort((e,t)=>e.localeCompare(t,`ru`)),Ee=e=>{let[t=1,n=1,r=1970]=e.split(`.`).map(Number);return new Date(r,n-1,t)},x=e=>e?.toLocaleDateString(`ru-RU`)??``,S=e=>e===void 0?``:`${e.toLocaleString(`ru-RU`)} ₽`,C=(e,t,n)=>`${e}: ${[t&&`от ${t}`,n&&`до ${n}`].filter(Boolean).join(` `)}`,w=e=>{let{from:t,to:n}=e;return C(`Сумма`,S(t),S(n))},T=e=>{let{from:t,to:n}=e;return C(`Срок`,x(t),x(n))},E=e=>{let{from:t,to:n}=e??{};return t===void 0&&n===void 0},D=({cancelText:e,onCancel:t,onApply:n})=>(0,m.jsxs)(s,{$css:`display: grid; gap: 4px; margin-top: 4px;`,children:[(0,m.jsx)(se,{}),(0,m.jsxs)(s,{$css:`display: flex; gap: 4px;`,children:[(0,m.jsx)(o,{size:`xs`,stretch:!0,view:`secondary`,text:e,onClick:t}),(0,m.jsx)(o,{size:`xs`,stretch:!0,view:`accent`,text:`Применить`,onClick:n})]})]}),De=e=>{let t=e.replace(/\D/g,``);return t?Number(t):void 0},Oe=({value:e,onApply:t})=>{let[n,r]=(0,p.useState)(e),i=(e,t)=>(0,m.jsx)(de,{size:`xs`,placeholder:t,value:n[e]?.toLocaleString(`ru-RU`)??``,onChange:t=>r({...n,[e]:De(t.target.value)})});return(0,m.jsxs)(s,{$css:`width: 240px; padding: 6px;`,children:[(0,m.jsxs)(s,{$css:`display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px;`,children:[i(`from`,`От`),i(`to`,`До`)]}),(0,m.jsx)(D,{cancelText:`Сбросить`,onCancel:()=>t({}),onApply:()=>t(n)})]})},O={component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:y(f)}},k={...O,keyInFilterState:`supplier`,valueInRow:e=>e.supplier,selectOptions:{type:`constant`,options:y(b)}},A={number:{component:`input`,keyInFilterState:`number`,valueInRow:e=>e.number,filter:`includes`},supplier:k,amount:{component:`custom`,keyInFilterState:`amount`,valueInRow:e=>e.amount,filter:(e,t)=>{let{from:n=0,to:r=1/0}=e??{};return Number(t)>=n&&Number(t)<=r},compareWithClearedValue:(e,t)=>E(t),customRender:({headerContextState:e,setPopoverIsOpen:t})=>(0,m.jsx)(Oe,{value:e.filters?.amount??{},onApply:n=>{e.setFilters?.(e=>({...e,amount:n})),t(!1)}})},status:O,dueDate:{component:`custom`,keyInFilterState:`dueDate`,valueInRow:e=>e.dueDate,filter:(e,t)=>{let{from:n,to:r}=e??{},i=Ee(String(t));return(!n||i>=n)&&(!r||i<=r)},compareWithClearedValue:(e,t)=>E(t),customRender:({headerContextState:e,setPopoverIsOpen:t})=>{let{from:n,to:r}=e.filters?.dueDate??{};return(0,m.jsx)(ae,{size:`s`,value:[n,r],onChangeValue:([n,r])=>{n&&r&&(e.setFilters?.(e=>({...e,dueDate:{from:n,to:r}})),t(!1))}})}}},j={number:`stringSort`,supplier:`stringSort`,amount:`numberSort`,status:ve,dueDate:be},M=_e.map(e=>({...e,filtering:A[e.key]})),N=(...e)=>M.filter(t=>e.includes(t.key)),P=M.filter(e=>e.key!==`department`),F=({data:e=d,columnConfig:t=P,initial:n={},visibleRows:r=9,hasChips:i=!0,extraWidth:a=0,config:ee={},filtering:te={}})=>{let ne=(0,p.useState)(()=>({...g,...n}));return(0,m.jsx)(c,{tableConfig:{...l,containerStyle:u(t,r,{extraHeight:i?v:0,extraWidth:a}),...ee,filtering:{state:ne,filtersInfo:_,chipOptions:{amount:{renderLabel:w},dueDate:{renderLabel:T}},...te}},columnConfig:t,rows:e})},I=({text:e,children:t})=>(0,m.jsxs)(`div`,{children:[(0,m.jsx)(ie,{style:{marginBottom:8},children:e}),t]}),L=({children:e})=>(0,m.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(260px, 1fr))`,gap:16},children:e}),ke=()=>{let e=(0,p.useState)([]);return(0,m.jsx)(F,{columnConfig:P.map(e=>({...e,sortingType:j[e.key]})),visibleRows:10,initial:{status:[`Черновик`,`На согласовании`],amount:{from:5e4}},config:{sorting:{state:e}}})},R={name:`Фильтры в реестре заявок`,render:()=>(0,m.jsx)(ke,{})},z={name:`Иконка фильтра в шапке`,render:()=>(0,m.jsxs)(L,{children:[(0,m.jsx)(I,{text:`Фильтр не выбран: иконка при наведении`,children:(0,m.jsx)(F,{columnConfig:N(`number`,`status`),visibleRows:10,hasChips:!1,data:d.slice(0,10)})}),(0,m.jsx)(I,{text:`Фильтр работает: иконка видна всегда`,children:(0,m.jsx)(F,{columnConfig:N(`number`,`status`),initial:{status:[`Согласована`]}})})]})},B=({children:e})=>{let t=(0,p.useRef)(null);return(0,p.useLayoutEffect)(()=>{let e=t.current;if(!e)return;e.inert=!0;let n=setTimeout(()=>{e.inert=!1},500);return()=>clearTimeout(n)},[]),(0,m.jsx)(`div`,{ref:t,style:{width:240,padding:2,borderRadius:8,backgroundColor:i.surfaceSolidCard,boxShadow:te.shadowDownSoftS},children:e})},V=({options:e,initial:t=[],withButtons:n=!1})=>{let[r,i]=(0,p.useState)(t);return(0,m.jsx)(B,{children:(0,m.jsx)(fe,{mode:`multiple`,size:`medium`,value:r,onChange:i,options:y(e),listMaxHeight:`280px`,listControls:n?`slots`:`default`,beforeList:n?({search:e,selectAll:t})=>(0,m.jsxs)(m.Fragment,{children:[e,t]}):void 0,afterList:n?(0,m.jsx)(D,{cancelText:`Отменить`,onCancel:()=>i(t),onApply:()=>void 0}):void 0})})},Ae=({options:e})=>{let[t,n]=(0,p.useState)(e[0]??``);return(0,m.jsx)(B,{children:(0,m.jsx)(fe,{mode:`single`,size:`medium`,value:t,onChange:n,options:y(e)})})},H={name:`Окно фильтра со списком`,render:()=>(0,m.jsxs)(L,{children:[(0,m.jsx)(I,{text:`Несколько значений`,children:(0,m.jsx)(V,{options:f,initial:[`Черновик`,`На согласовании`]})}),(0,m.jsx)(I,{text:`С кнопками`,children:(0,m.jsx)(V,{options:f,initial:[`Согласована`],withButtons:!0})}),(0,m.jsx)(I,{text:`Одно значение`,children:(0,m.jsx)(Ae,{options:[`Все статусы`,...f]})})]})},U=`Пустые ячейки`,je=e=>{let[t=``,...n]=e;return n.length?`Контрагент`:t===U?`Контрагент: пустые ячейки`:t},Me=d.map((e,t)=>e.status===`Черновик`||t>11&&e.status===`На согласовании`?{...e,supplier:``}:e),W={name:`Фильтр по пустым ячейкам`,render:()=>(0,m.jsx)(F,{data:Me,columnConfig:P.map(e=>e.key===`supplier`?{...e,filtering:{...k,valueInRow:e=>e.supplier||U,selectOptions:{type:`constant`,options:y([U,...b])}}}:e),initial:{supplier:[U]},filtering:{chipOptions:{supplier:{renderLabel:je}}}})},G={name:`Чипы применённых фильтров`,render:()=>(0,m.jsx)(F,{initial:{supplier:[`Синий кит`,`Белый парус`,`Кленовый лист`,`Зелёный мост`,`Горный ручей`,`Медный чайник`],amount:{to:15e5},dueDate:{from:new Date(2027,0,1),to:new Date(2028,5,30)}}})},K={name:`Много чипов в узкой таблице`,render:()=>(0,m.jsx)(F,{initial:{number:`ЗК-10`,status:[`Черновик`,`На согласовании`,`Согласована`],amount:{to:15e5},dueDate:{from:new Date(2027,0,1),to:new Date(2028,5,30)}},config:{containerStyle:{...u(P,9,{extraHeight:v}),maxWidth:480}}})},q={name:`Пара: подпись чипа`,render:()=>{let e=e=>(0,m.jsx)(F,{columnConfig:N(`number`,`amount`),initial:{amount:{from:1e5}},filtering:{chipOptions:{amount:{renderLabel:()=>e}}}});return(0,m.jsx)(Se,{goodText:`Видно, что отобрано`,badText:`Число без названия`,good:e(`Сумма: от 100 000 ₽`),bad:e(`100000`)})}},Ne=`img { content: url("${Ce}"); }`,Pe=()=>{let e=(0,p.useState)(()=>({...g,supplier:[`Тихая гавань`],status:[`Согласована`]}));return(0,m.jsx)(c,{tableConfig:{...l,containerStyle:u(P,9,{extraHeight:v}),filtering:{state:e,filtersInfo:_},emptyState:{enabled:!0,size:`m`,variant:`not-found`,$css:Ne,buttons:[{type:`button`,props:{text:`Сбросить фильтры`,view:`secondary`,onClick:()=>e[1](g)}}]}},columnConfig:P,rows:d})},J={name:`Фильтр ничего не нашёл`,render:()=>(0,m.jsx)(Pe,{})},Fe=P.map(e=>({...e,renderSummaryCell:({row:t,theme:n})=>e.key===`number`?t.number:e.key===`amount`?(0,m.jsx)(ge.Container,{alignItems:`center`,justifyContent:`flex-end`,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},style:{width:`100%`},children:(0,m.jsx)(ge.Text,{font:n.baseFontStyle,color:n.textDark,children:t.amount.toLocaleString(`ru-RU`)})}):``})),Ie=e=>({number:`Итого`,amount:d.filter(t=>P.every(({key:n,filtering:r})=>{let i=e[n];if(r?.component===`custom`)return r.filter?.(i,r.valueInRow?.(t))??!0;let a=String(r?.valueInRow?.(t)??``);return Array.isArray(i)?!i.length||i.includes(a):a.toLowerCase().includes(String(i).toLowerCase())})).reduce((e,t)=>e+t.amount,0)}),Le=()=>{let e=(0,p.useState)(()=>({...g,status:[`Согласована`]}));return(0,m.jsx)(c,{tableConfig:{...l,containerStyle:u(P,11,{extraHeight:v}),filtering:{state:e,filtersInfo:_,chipOptions:{amount:{renderLabel:w},dueDate:{renderLabel:T}}},summaryRows:{showDefault:!0,showInControl:!1}},columnConfig:Fe,bottomSummaryRows:[Ie(e[0])],rows:d})},Y={name:`Фильтр с итоговой строкой`,render:()=>(0,m.jsx)(Le,{})},X=[...new Set(d.map(e=>e.department))].map(e=>{let t=d.filter(t=>t.department===e).map(({id:e,supplier:t,amount:n,status:r})=>({id:e,title:t,amount:n,status:r}));return{id:e,title:e,amount:t.reduce((e,t)=>e+t.amount,0),children:t}}),Z=[{key:`title`,name:`Подразделение / Контрагент`,width:320,subRow:{isColumnWithArrow:!0,parentKeyAsDefault:!0}},{key:`status`,name:`Статус`,width:170,filtering:{...O,valueInRow:e=>e.status??``},subRow:{parentKeyAsDefault:!0}},{key:`amount`,name:`Сумма, ₽`,width:150,contentFormat:`number`,subRow:{parentKeyAsDefault:!0,contentFormat:`number`}}],Re=()=>{let e=(0,p.useState)({status:[`На согласовании`]}),t=(0,p.useState)(()=>new Set(X.map(e=>e.id))),{status:n}=e[0],r=n.length?X.map(e=>{let t=(e.children??[]).filter(e=>n.includes(e.status??``));return{...e,children:t,amount:t.reduce((e,t)=>e+t.amount,0)}}).filter(e=>e.children.length):X;return(0,m.jsx)(c,{tableConfig:{...l,containerStyle:u(Z,9,{extraHeight:v}),filtering:{state:e,manualFiltering:!0,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}},subRows:{getSubRows:e=>e.children,rowKeyGetter:e=>e.id,expandedIdsState:t}},columnConfig:Z,rows:r})},Q={name:`Фильтр в иерархии`,render:()=>(0,m.jsx)(Re,{})},ze=[`Overview`,`HeaderIcon`,`ListWindows`,`EmptyCells`,`Chips`,`ChipsScroll`,`PairChipLabel`,`NothingFound`,`WithSummary`,`WithTree`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Фильтры в реестре заявок',
  render: () => <OverviewTable />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Иконка фильтра в шапке',
  render: () => <Sides>
      <Side text="Фильтр не выбран: иконка при наведении">
        <FilteredTable columnConfig={pick('number', 'status')} visibleRows={10} hasChips={false} data={purchaseRows.slice(0, 10)} />
      </Side>
      <Side text="Фильтр работает: иконка видна всегда">
        <FilteredTable columnConfig={pick('number', 'status')} initial={{
        status: ['Согласована']
      }} />
      </Side>
    </Sides>
}`,...z.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Окно фильтра со списком',
  render: () => <Sides>
      <Side text="Несколько значений">
        <ListWindow options={PURCHASE_STATUS_ORDER} initial={['Черновик', 'На согласовании']} />
      </Side>
      <Side text="С кнопками">
        <ListWindow options={PURCHASE_STATUS_ORDER} initial={['Согласована']} withButtons />
      </Side>
      <Side text="Одно значение">
        <SingleWindow options={['Все статусы', ...PURCHASE_STATUS_ORDER]} />
      </Side>
    </Sides>
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Фильтр по пустым ячейкам',
  render: () => <FilteredTable data={rowsWithEmpty} columnConfig={mainColumns.map(column => column.key === 'supplier' ? {
    ...column,
    filtering: {
      ...supplierFiltering,
      valueInRow: row => row.supplier || EMPTY_OPTION,
      selectOptions: {
        type: 'constant',
        options: toOptions([EMPTY_OPTION, ...SUPPLIERS])
      }
    }
  } : column)} initial={{
    supplier: [EMPTY_OPTION]
  }} filtering={{
    chipOptions: {
      supplier: {
        renderLabel: supplierLabel
      }
    }
  }} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Чипы применённых фильтров',
  render: () => <FilteredTable initial={{
    supplier: ['Синий кит', 'Белый парус', 'Кленовый лист', 'Зелёный мост', 'Горный ручей', 'Медный чайник'],
    amount: {
      to: 1500000
    },
    dueDate: {
      from: new Date(2027, 0, 1),
      to: new Date(2028, 5, 30)
    }
  }} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Много чипов в узкой таблице',
  render: () => <FilteredTable initial={{
    number: 'ЗК-10',
    status: ['Черновик', 'На согласовании', 'Согласована'],
    amount: {
      to: 1500000
    },
    dueDate: {
      from: new Date(2027, 0, 1),
      to: new Date(2028, 5, 30)
    }
  }} config={{
    containerStyle: {
      ...fitTable(mainColumns, 9, {
        extraHeight: CHIPS_HEIGHT
      }),
      maxWidth: 480
    }
  }} />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Пара: подпись чипа',
  render: () => {
    const table = (label: string) => <FilteredTable columnConfig={pick('number', 'amount')} initial={{
      amount: {
        from: 100000
      }
    }} filtering={{
      chipOptions: {
        amount: {
          renderLabel: () => label
        }
      }
    }} />;
    return <DocPair goodText="Видно, что отобрано" badText="Число без названия" good={table('Сумма: от 100 000 ₽')} bad={table('100000')} />;
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Фильтр ничего не нашёл',
  render: () => <NothingFoundTable />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Фильтр с итоговой строкой',
  render: () => <SummaryTable />
}`,...Y.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Фильтр в иерархии',
  render: () => <TreeTable />
}`,...Q.parameters?.docs?.source}}}})))()}export{z as a,R as c,Q as d,$ as f,Te as i,q as l,K as n,H as o,W as r,J as s,G as t,Y as u};