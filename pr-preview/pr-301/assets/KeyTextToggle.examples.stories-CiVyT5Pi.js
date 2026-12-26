import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Jr as i,ui as a}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{c as o,o as s}from"./@daisforge/glide-data-grid-BIBR_m_d.js";import{i as ee,n as c,r as l,t as u}from"./TableCanvas-Iz66_hBx.js";import{_ as d,a as f,c as p,d as m,g as h,o as g}from"./tableDemo-DnxfOPB0.js";import{n as _,t as v}from"./DocPair-t3rbUkPR.js";var y=t({ButtonWidths:()=>L,CopyMenu:()=>q,EditText:()=>X,Modes:()=>F,Overview:()=>N,PairFallback:()=>B,SearchByKey:()=>W,SettingsPanel:()=>Z,Sorting:()=>H,__namedExportsOrder:()=>Q,default:()=>S}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{c(),o(),ee(),a(),b=n(),_(),g(),x=r(),S={title:`Organisms/TableCanvas/Для дизайнеров/Ячейки/Переключатель Ключ-Текст`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},C=41,w=(e,t)=>({...p.find(t=>t.key===e),width:t}),T=(e,t={})=>({...w(`supplier`,e),...t,keyText:({keyText:e})=>({key:`supplierId`,name:`Контрагент ID`,width:e===`key`?void 0:126,sortingType:t.sortingType})}),E=(e,t={})=>({...w(`department`,e),...t,keyText:({keyText:e})=>({key:`departmentId`,name:`Подразделение ID`,width:e===`key`?void 0:150})}),D=(e,t=!0)=>({showInControl:t,defaultActiveOption:e,controlBlock:{},sidebar:{}}),O={massActionPanel:{buttons:[],show:!1}},k=m.slice(0,9),A=({columnConfig:e,data:t=k,width:n,height:r,config:i})=>(0,x.jsx)(l,{tableConfig:{...d,containerStyle:{height:r??f([],t.length).height,maxWidth:n},...i},columnConfig:e,rows:t}),j=({items:e})=>(0,x.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(388px, 1fr))`,gap:16},children:e.map(({label:e,table:t})=>(0,x.jsxs)(`div`,{children:[(0,x.jsx)(i,{style:{marginBottom:8},children:e}),t]},e))}),M=[w(`number`,90),T(),E(),w(`amount`,126)],N={name:`Реестр заявок с кнопкой «Ключ-текст»`,render:()=>(0,x.jsx)(A,{columnConfig:M,data:m,width:860,height:500,config:{keyText:!0,searching:{enabled:!0},rowSize:{showInControl:!0,default:`medium`},controlBlock:O}})},P=[{label:`Ключ`,value:`key`},{label:`Текст`,value:`text`},{label:`Ключ и текст`,value:`keyText`},{label:`Текст и ключ`,value:`textKey`}],F={name:`Четыре режима рядом`,render:()=>(0,x.jsx)(j,{items:P.map(({label:e,value:t})=>({label:e,table:(0,x.jsx)(A,{columnConfig:[T(),w(`amount`,116)],width:420,config:{keyText:D(t,!1)}})}))})},I=({label:e,width:t})=>(0,x.jsxs)(`div`,{style:{flex:`0 1 ${t}px`,minWidth:0},children:[(0,x.jsx)(i,{style:{marginBottom:8},children:e}),(0,x.jsx)(A,{columnConfig:[w(`number`,90),T(),w(`amount`,116)],width:t,height:f([],9,{extraHeight:C}).height,config:{keyText:!0,searching:{enabled:!0},editing:{rowKeyGetter:e=>e.id,onRowsChange:()=>void 0},rowSize:{showInControl:!0,default:`medium`},controlBlock:O}})]}),L={name:`Кнопка на широком и узком экране`,render:()=>(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16},children:[(0,x.jsx)(I,{label:`Широкая таблица: иконка, подпись, шеврон`,width:860}),(0,x.jsx)(I,{label:`Узкая: иконка и шеврон`,width:456}),(0,x.jsx)(I,{label:`Очень узкая: внутри списка «⋮»`,width:384})]})},R=k.map(e=>e.id===`3`||e.id===`6`?{...e,supplier:``}:e),z=({fallback:e})=>(0,x.jsx)(A,{columnConfig:[w(`number`,90),T(void 0,e?{copyData:e=>e.supplier||e.supplierId,renderCell:({row:e,theme:t})=>(0,x.jsx)(u.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,x.jsx)(u.Text,{color:e.supplier?t.textDark:t.tokens.textTertiary,children:e.supplier||e.supplierId})})}:{}),w(`amount`,116)],data:R,width:388,config:{keyText:D(`text`,!1)}}),B={name:`Пара: у записи нет названия`,render:()=>(0,x.jsx)(v,{goodText:`Вместо названия серый ID`,badText:`Пустая ячейка`,good:(0,x.jsx)(z,{fallback:!0}),bad:(0,x.jsx)(z,{fallback:!1})})},V=({value:e,by:t})=>{let n=(0,b.useState)(()=>[{columnKey:t,direction:`ASC`}]);return(0,x.jsx)(A,{columnConfig:[T(void 0,{sortingType:`stringSort`}),w(`amount`,116)],width:420,height:f([],9,{extraHeight:C}).height,config:{keyText:D(e),sorting:{state:n},controlBlock:O}})},H={name:`Сортировка по ключу и по тексту`,render:()=>(0,x.jsx)(j,{items:[{label:`Режим «Ключ», сортировка по ID`,table:(0,x.jsx)(V,{value:`key`,by:`supplierId`})},{label:`Режим «Текст», сортировка по названию`,table:(0,x.jsx)(V,{value:`text`,by:`supplier`})}]})},U=[...m,...m.slice(0,12).map((e,t)=>({...e,id:String(m.length+t+1),number:`ЗК-${1001+m.length+t}`}))],W={name:`Поиск по ID, когда видно только название`,render:()=>(0,x.jsx)(A,{columnConfig:[w(`number`,90),T(void 0,{searching:{valueInRow:e=>`${e.supplier} ${e.supplierId}`}}),E(void 0,{searching:{valueInRow:e=>`${e.department} ${e.departmentId}`}}),w(`amount`,126)],data:U,width:860,height:f([],9,{extraHeight:C}).height,config:{keyText:!0,searching:{enabled:!0,defaultSearchQuery:`5021`},controlBlock:O}})},G=(e,t)=>({current:{cell:[e,t],range:{x:e,y:t,width:1,height:1},rangeStack:[]},columns:s.empty(),rows:s.empty()}),K=()=>{let e=(0,b.useState)(()=>G(1,2));return(0,x.jsx)(A,{columnConfig:[w(`number`,90),T(),w(`amount`,126)],width:600,height:f([],9,{extraHeight:C}).height,config:{keyText:D(`keyText`),controlBlock:O,cellsSelection:{mode:`cell`,state:e,focusOnStateChange:!1},onCellContextMenuDropdown:{type:`dropdown`,getDropdownItems:({column:e})=>[{value:`cell`,label:`Копировать ячейку`},...e.key===`supplier`?[{value:`id`,label:`Копировать ID контрагента`}]:[]],onItemSelect:(e,{column:t,row:n})=>{let r=e.value===`id`?n.supplierId:n[t.key];navigator.clipboard.writeText(String(r))}}}})},q={name:`Копирование ключа и текста`,render:()=>(0,x.jsx)(K,{})},J=[...new Set(m.map(e=>e.supplier))].map(e=>({value:e,text:e})),Y=()=>{let[e,t]=(0,b.useState)(k),n=(0,b.useMemo)(()=>[w(`number`,90),T(void 0,{editingCell:{component:`select`,options:{type:`constant`,options:J}}}),w(`amount`,126)],[]);return(0,x.jsx)(A,{columnConfig:n,data:e,width:600,height:f([],9,{extraHeight:C}).height,config:{keyText:D(`keyText`),controlBlock:O,editing:{defaultEnabled:!0,showButtons:!1,rowKeyGetter:e=>e.id,onRowsChange:e=>t(e.map(e=>({...e,supplierId:h(e.supplier)})))}}})},X={name:`Правка названия меняет ID`,render:()=>(0,x.jsx)(Y,{})},Z={name:`Режим и пара колонок в правом сайдбаре`,render:()=>(0,x.jsx)(A,{columnConfig:[w(`number`,90),T(),w(`amount`,126)],width:860,data:m.slice(0,14),height:f([],14,{extraHeight:C}).height,config:{keyText:D(`keyText`),controlBlock:O,columnsControl:{enable:!0,reorderingHeader:!1},rightSidebarConfig:{enabled:!0,width:320,defaultOpen:!0}}})},Q=[`Overview`,`Modes`,`ButtonWidths`,`PairFallback`,`Sorting`,`SearchByKey`,`CopyMenu`,`EditText`,`SettingsPanel`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с кнопкой «Ключ-текст»',
  render: () => <KeyTextTable columnConfig={registryColumns} data={purchaseRowsWithIds} width={860} height={500} config={{
    keyText: true,
    searching: {
      enabled: true
    },
    rowSize: {
      showInControl: true,
      default: 'medium'
    },
    controlBlock: toolsMenu
  }} />
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Четыре режима рядом',
  render: () => <Variants items={MODES.map(({
    label,
    value
  }) => ({
    label,
    table: <KeyTextTable columnConfig={[supplier(), base('amount', 116)]} width={420} config={{
      keyText: mode(value, false)
    }} />
  }))} />
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка на широком и узком экране',
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 16
  }}>
      <ToolsMenuTable label="Широкая таблица: иконка, подпись, шеврон" width={860} />
      <ToolsMenuTable label="Узкая: иконка и шеврон" width={456} />
      <ToolsMenuTable label="Очень узкая: внутри списка «⋮»" width={384} />
    </div>
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Пара: у записи нет названия',
  render: () => <DocPair goodText="Вместо названия серый ID" badText="Пустая ячейка" good={<NameTable fallback />} bad={<NameTable fallback={false} />} />
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка по ключу и по тексту',
  render: () => <Variants items={[{
    label: 'Режим «Ключ», сортировка по ID',
    table: <SortedTable value="key" by="supplierId" />
  }, {
    label: 'Режим «Текст», сортировка по названию',
    table: <SortedTable value="text" by="supplier" />
  }]} />
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Поиск по ID, когда видно только название',
  render: () => <KeyTextTable columnConfig={[base('number', 90), supplier(undefined, {
    searching: {
      valueInRow: row => \`\${row.supplier} \${row.supplierId}\`
    }
  }), department(undefined, {
    searching: {
      valueInRow: row => \`\${row.department} \${row.departmentId}\`
    }
  }), base('amount', 126)]} data={searchRows} width={860} height={fitTable([], 9, {
    extraHeight: TOOLS_MENU
  }).height} config={{
    keyText: true,
    searching: {
      enabled: true,
      defaultSearchQuery: '5021'
    },
    controlBlock: toolsMenu
  }} />
}`,...W.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Копирование ключа и текста',
  render: () => <CopyTable />
}`,...q.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Правка названия меняет ID',
  render: () => <EditTable />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Режим и пара колонок в правом сайдбаре',
  render: () => <KeyTextTable columnConfig={[base('number', 90), supplier(), base('amount', 126)]} width={860} data={purchaseRowsWithIds.slice(0, 14)} height={fitTable([], 14, {
    extraHeight: TOOLS_MENU
  }).height} config={{
    keyText: mode('keyText'),
    controlBlock: toolsMenu,
    columnsControl: {
      enable: true,
      reorderingHeader: false
    },
    rightSidebarConfig: {
      enabled: true,
      width: 320,
      defaultOpen: true
    }
  }} />
}`,...Z.parameters?.docs?.source}}}})))()}export{F as a,W as c,$ as d,y as i,Z as l,q as n,N as o,X as r,B as s,L as t,H as u};