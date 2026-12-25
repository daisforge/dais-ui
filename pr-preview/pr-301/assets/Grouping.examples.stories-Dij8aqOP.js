import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-DgylYlVj.js";import{Jr as o,di as s,fi as c,ui as l}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{H as ee,U as u,V as d,a as f,i as te,o as p,r as ne}from"./TableCanvas-CChXTye_.js";import{_ as re,a as ie,c as ae,l as oe,o as m,t as se}from"./tableDemo-ChSgpYge.js";import{n as ce,t as le}from"./DocPair-t3rbUkPR.js";var ue=t({Checkboxes:()=>Q,Compare:()=>j,Confirm:()=>W,FindInGroups:()=>Z,GroupTotals:()=>G,Levels:()=>U,List:()=>R,Merged:()=>K,Overview:()=>E,PairColumns:()=>L,PairEmpty:()=>Y,__namedExportsOrder:()=>He,default:()=>de}),h,g,de,_,v,fe,y,pe,me,b,he,x,S,C,w,T,ge,E,D,O,k,A,_e,j,M,N,P,F,I,ve,L,ye,be,xe,R,z,B,V,H,Se,Ce,we,U,Te,W,Ee,De,G,Oe,ke,Ae,K,je,q,Me,J,Ne,Pe,Y,Fe,Ie,Le,Re,X,ze,Z,Be,Ve,Q,He;function $(){return($=e((()=>{c(),te(),ee(),f(),l(),h=n(),i(),ce(),m(),g=r(),de={title:`Organisms/TableCanvas/Для дизайнеров/Иерархия и группировка/Группировка`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},_=e=>e.toLocaleString(`ru-RU`).replace(/\s/g,` `),v=e=>e.reduce((e,{amount:t})=>e+t,0),fe=[`department`,`supplier`,`status`],y=(e,t=fe)=>ae.filter(({key:t})=>e[t]).map(n=>({...n,width:e[n.key],...t.includes(n.key)&&{rowsGrouping:{columnGroupLabel:String(n.name)}},...n.key===`amount`&&{renderCell:({row:e})=>_(e.amount),copyData:e=>String(d(e)?v(e.childRows):e.amount),rowsGrouping:{groupByColumn:!1,renderGroupCell:({childRows:e})=>_(v(e))}}})),pe=({ids:e,onDone:t})=>{let{setExpandedRowsIds:n}=u();return(0,h.useEffect)(()=>{let r=setTimeout(()=>{n?.(new Set(e)),t()},0);return()=>clearTimeout(r)},[e,t,n]),null},me=(e,t)=>({value:`opener`,CustomIconRender:()=>(0,g.jsx)(pe,{ids:e,onDone:t})}),b=(...e)=>e.join(`-$$$-`),he=41,x=e=>e.id,S=({widths:e,groupKeys:t,first:n=[],opened:r,rows:i=oe,rowsCount:a,width:o,extraWidth:s=0,extraHeight:c=0,grouping:l,config:ee,own:u,order:d})=>{let f=(0,h.useState)(n),[te]=f,[p,ae]=(0,h.useState)(r),m=(0,h.useMemo)(()=>{let n=y(e,t),r=d?d.flatMap(e=>n.filter(t=>t.key===e)):n;return u?r.map(u):r},[e,t,u,d]),se=m.filter(({key:e})=>!te.includes(e)).reduce((e,t)=>e+Number(t.width),0),ce=(0,h.useMemo)(()=>({massActionPanel:{buttons:[],show:!1},...p&&{customFeatures:[me(p,()=>ae(void 0))]}}),[p]);return(0,g.jsx)(ne,{tableConfig:{...re,controlBlock:ce,containerStyle:{...ie([],a,{extraHeight:he+c}),maxWidth:o+s+2},rowsGrouping:{rowKeyGetter:x,groupByState:f,groupedColumnProps:{width:o-se},...l},...ee},columnConfig:m,rows:i})},C={number:95,supplier:170,department:210,amount:120,status:145,dueDate:100},w=840,T=[`department`],ge=[`Управление делами`],E={name:`Реестр заявок с кнопкой «Группировать»`,render:()=>(0,g.jsx)(S,{widths:C,width:w,first:T,opened:ge,rowsCount:11})},D=({items:e})=>(0,g.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(400px, 1fr))`,gap:16},children:e.map(({label:e,content:t})=>(0,g.jsxs)(`div`,{children:[(0,g.jsx)(o,{style:{marginBottom:8},children:e}),t]},e))}),O={number:85,supplier:200,amount:115},k=400,A=[`supplier`],_e=[`Бумажный журавль`,`Синий кит`],j={name:`Одни и те же заявки без группировки и с ней`,render:()=>(0,g.jsx)(D,{items:[{label:`Без группировки`,content:(0,g.jsx)(S,{widths:O,width:k,groupKeys:A,rowsCount:10})},{label:`Сгруппировано по контрагенту`,content:(0,g.jsx)(S,{widths:O,width:k,groupKeys:A,first:A,opened:_e,rowsCount:10})}]})},M={number:115,status:150,amount:105},N=370,P=[`status`],F=[`number`],I=[`Согласована`],ve=[`ЗК-1001`,`ЗК-1002`],L={name:`Пара: по каким колонкам группировать`,render:()=>(0,g.jsx)(le,{goodText:`Статус повторяется, группы полезны`,badText:`Номер уникален, в группе одна заявка`,good:(0,g.jsx)(S,{widths:M,width:N,groupKeys:P,first:P,opened:I,rowsCount:10}),bad:(0,g.jsx)(S,{widths:M,width:N,groupKeys:F,first:F,opened:ve,rowsCount:10})})},ye=a.div`
  width: 260px;

  > :not([data-floating-ui-portal]) {
    display: none;
  }

  > [data-floating-ui-portal] > div {
    position: static !important;
    transform: none !important;
  }

  .reset-groups-btn > div > div {
    justify-content: center;

    > div {
      max-width: fit-content;
    }

    * {
      font-weight: 600;
    }
  }
`,be=y(C),xe=()=>{let[e,t]=(0,h.useState)(null),n=(0,h.useMemo)(()=>({current:e}),[e]),[r,i]=(0,h.useState)([`department`,`status`]),{rowsGroupingButtonProps:a}=p({tableConfig:{rowsGrouping:{rowKeyGetter:x,groupByState:[r,i]}},rowSize:`medium`,isActivatedRowsGrouping:!0,columnConfig:be,groupedCols:r,setGroupedCols:i}),{dropdown:o}=a;return(0,g.jsx)(ye,{ref:t,children:e&&(0,g.jsx)(s,{...o,alwaysOpened:!0,size:`s`,listWidth:`260px`,portal:n,children:(0,g.jsx)(`span`,{})})})},R={name:`Список колонок кнопки «Группировать»`,render:()=>(0,g.jsx)(xe,{})},z={number:76,department:210,status:145,amount:100},B=400,V=[`department`,`status`],H=[`department`,`status`],Se=[`status`,`department`],Ce=[`Управление делами`,b(`Управление делами`,`Согласована`)],we=[`На согласовании`,b(`На согласовании`,`Управление делами`)],U={name:`Порядок выбора задаёт порядок уровней`,render:()=>(0,g.jsx)(D,{items:[{label:`Сначала подразделение, потом статус`,content:(0,g.jsx)(S,{widths:z,width:B,groupKeys:V,first:H,opened:Ce,rowsCount:10})},{label:`Сначала статус, потом подразделение`,content:(0,g.jsx)(S,{widths:z,width:B,groupKeys:V,first:Se,opened:we,rowsCount:10})}]})},Te={groupButton:{applyMode:`confirm`}},W={name:`Группировка по кнопке «Применить»`,render:()=>(0,g.jsx)(S,{widths:C,width:w,rowsCount:10,grouping:Te})},Ee=e=>e.key===`number`?{...e,rowsGrouping:{groupByColumn:!1,renderGroupCell:({childRows:e})=>`${e.length} шт.`}}:e,De=[`Управление делами`,`Служба ИТ`],G={name:`Число заявок и сумма в строке группы`,render:()=>(0,g.jsx)(S,{widths:C,width:w,first:H,opened:De,rowsCount:11,own:Ee})},Oe={view:`merged`},ke=[`department`,`supplier`],Ae=[`department`,`supplier`,`number`,`amount`,`status`,`dueDate`],K={name:`Группы объединёнными ячейками`,render:()=>(0,g.jsx)(S,{widths:C,width:w,first:ke,rowsCount:12,grouping:Oe,order:Ae})},je=[``,null,void 0],q=oe.slice(0,12).map((e,t)=>t%3==0?{...e,department:je[t/3%3]}:e),Me=q.map(e=>({...e,department:e.department||`Не определено`})),J={number:85,department:200,amount:105},Ne=[`Не определено`,`Бухгалтерия`],Pe=[``,`null`,`undefined`],Y={name:`Пара: строки без значения`,render:()=>(0,g.jsx)(le,{goodText:`Одна группа с понятным названием`,badText:`Три группы вместо одной`,good:(0,g.jsx)(S,{widths:J,width:390,groupKeys:T,first:T,opened:Ne,rows:Me,rowsCount:11}),bad:(0,g.jsx)(S,{widths:J,width:390,groupKeys:T,first:T,opened:Pe,rows:q,rowsCount:11})})},Fe={supplier:{sortingType:`stringSort`},amount:{sortingType:`numberSort`},status:{filtering:{component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:se.map(e=>({value:e,text:e}))}}}},Ie=e=>({...e,...Fe[e.key]}),Le={status:[]},Re=[`Служба ИТ`,`Маркетинг`],X=32,ze=()=>{let e=(0,h.useState)([{columnKey:`amount`,direction:`DESC`}]),t=(0,h.useState)({status:[`На согласовании`,`Согласована`]});return(0,g.jsx)(S,{widths:C,width:w,first:T,opened:Re,rowsCount:13,extraHeight:X,own:Ie,config:{searching:{enabled:!0},sorting:{state:e},filtering:{state:t,filtersInfo:{status:{label:`Статус`,clearedValue:Le.status}}}}})},Z={name:`Поиск, фильтр и сортировка в группах`,render:()=>(0,g.jsx)(ze,{})},Be={number:100,department:210,supplier:190,amount:130,status:150},Ve=()=>{let e=(0,h.useState)(()=>new Set([`1`,`4`,`8`,`13`,`16`,`20`,`2`]));return(0,g.jsx)(S,{widths:Be,width:780,extraWidth:64,first:T,opened:[`Управление делами`,`Служба ИТ`],rowsCount:13,config:{rowMarkers:{startIndex:1},selecting:{state:e,rowKeyGetter:x}}})},Q={name:`Чекбоксы и номера в группах`,render:()=>(0,g.jsx)(Ve,{})},He=[`Overview`,`Compare`,`PairColumns`,`List`,`Levels`,`Confirm`,`GroupTotals`,`Merged`,`PairEmpty`,`FindInGroups`,`Checkboxes`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с кнопкой «Группировать»',
  render: () => <GroupTable widths={WIDE} width={WIDE_WIDTH} first={BY_DEPARTMENT} opened={FIRST_OPENED} rowsCount={11} />
}`,...E.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Одни и те же заявки без группировки и с ней',
  render: () => <Variants items={[{
    label: 'Без группировки',
    content: <GroupTable widths={COMPARE} width={COMPARE_WIDTH} groupKeys={BY_SUPPLIER} rowsCount={10} />
  }, {
    label: 'Сгруппировано по контрагенту',
    content: <GroupTable widths={COMPARE} width={COMPARE_WIDTH} groupKeys={BY_SUPPLIER} first={BY_SUPPLIER} opened={SUPPLIERS_OPENED} rowsCount={10} />
  }]} />
}`,...j.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Пара: по каким колонкам группировать',
  render: () => <DocPair goodText="Статус повторяется, группы полезны" badText="Номер уникален, в группе одна заявка" good={<GroupTable widths={PAIR} width={PAIR_WIDTH} groupKeys={BY_STATUS} first={BY_STATUS} opened={STATUS_OPENED} rowsCount={10} />} bad={<GroupTable widths={PAIR} width={PAIR_WIDTH} groupKeys={BY_NUMBER} first={BY_NUMBER} opened={NUMBER_OPENED} rowsCount={10} />} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Список колонок кнопки «Группировать»',
  render: () => <OpenList />
}`,...R.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Порядок выбора задаёт порядок уровней',
  render: () => <Variants items={[{
    label: 'Сначала подразделение, потом статус',
    content: <GroupTable widths={LEVELS} width={LEVELS_WIDTH} groupKeys={LEVEL_KEYS} first={DEPARTMENT_FIRST} opened={DEPARTMENT_OPENED} rowsCount={10} />
  }, {
    label: 'Сначала статус, потом подразделение',
    content: <GroupTable widths={LEVELS} width={LEVELS_WIDTH} groupKeys={LEVEL_KEYS} first={STATUS_FIRST} opened={STATUS_FIRST_OPENED} rowsCount={10} />
  }]} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Группировка по кнопке «Применить»',
  render: () => <GroupTable widths={WIDE} width={WIDE_WIDTH} rowsCount={10} grouping={CONFIRM} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Число заявок и сумма в строке группы',
  render: () => <GroupTable widths={WIDE} width={WIDE_WIDTH} first={DEPARTMENT_FIRST} opened={TOTALS_OPENED} rowsCount={11} own={withCount} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Группы объединёнными ячейками',
  render: () => <GroupTable widths={WIDE} width={WIDE_WIDTH} first={DEPARTMENT_AND_SUPPLIER} rowsCount={12} grouping={MERGED} order={MERGED_ORDER} />
}`,...K.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Пара: строки без значения',
  render: () => <DocPair goodText="Одна группа с понятным названием" badText="Три группы вместо одной" good={<GroupTable widths={EMPTY_WIDTHS} width={390} groupKeys={BY_DEPARTMENT} first={BY_DEPARTMENT} opened={EMPTY_LABEL_OPENED} rows={withEmptyLabel} rowsCount={11} />} bad={<GroupTable widths={EMPTY_WIDTHS} width={390} groupKeys={BY_DEPARTMENT} first={BY_DEPARTMENT} opened={EMPTY_RAW_OPENED} rows={withEmpty} rowsCount={11} />} />
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Поиск, фильтр и сортировка в группах',
  render: () => <FindTable />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Чекбоксы и номера в группах',
  render: () => <SelectTable />
}`,...Q.parameters?.docs?.source}}}})))()}export{G as a,R as c,L as d,Y as f,Z as i,K as l,j as n,ue as o,$ as p,W as r,U as s,Q as t,E as u};