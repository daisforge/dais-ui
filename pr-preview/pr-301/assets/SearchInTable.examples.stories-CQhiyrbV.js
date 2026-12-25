import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-DgylYlVj.js";import{Jr as o,ui as s}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{i as c,r as l}from"./TableCanvas-CChXTye_.js";import{_ as u,a as d,c as f,l as p,o as m,t as h}from"./tableDemo-ChSgpYge.js";import{n as g,t as _}from"./DocPair-t3rbUkPR.js";import{n as v,t as y}from"./not-found-m@3x-B8YNRrj7.js";var b=t({ByEnter:()=>V,FieldStates:()=>N,History:()=>W,NothingFound:()=>G,Overview:()=>A,PairAmount:()=>R,PartOfWord:()=>P,SearchColumns:()=>B,WithFilter:()=>J,__namedExportsOrder:()=>Y,default:()=>C}),x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{c(),s(),y(),x=n(),i(),g(),m(),S=r(),C={title:`Organisms/TableCanvas/Для дизайнеров/Управление и инструменты/Поиск в таблице`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},w=41,T=34,E={massActionPanel:{buttons:[],show:!1}},D=(...e)=>e.map(e=>f.find(t=>t.key===e)),O=D(`number`,`supplier`,`amount`,`status`,`dueDate`),k=({columns:e=O,rows:t=p,visibleRows:n=10,extraHeight:r=0,query:i,searching:a,config:o})=>(0,S.jsx)(l,{tableConfig:{...u,containerStyle:d(e,n,{extraHeight:w+r}),controlBlock:E,searching:{enabled:!0,defaultSearchQuery:i,...a},...o},columnConfig:e,rows:t}),A={name:`Реестр заявок с поиском`,render:()=>(0,S.jsx)(k,{query:`согласована`,config:{rowSize:{showInControl:!0,default:`medium`},fullScreenEnabled:!0}})},j=a.div`
  max-width: 560px;

  > * {
    min-height: 0 !important;
  }

  .rdg-table-sidebar-layout {
    display: none !important;
  }
`,M=({text:e,query:t})=>(0,S.jsxs)(`div`,{children:[(0,S.jsx)(o,{style:{marginBottom:8},children:e}),(0,S.jsx)(j,{children:(0,S.jsx)(l,{tableConfig:{...u,containerStyle:{height:`auto`},controlBlock:E,rowSize:{showInControl:!0,default:`medium`},fullScreenEnabled:!0,searching:{enabled:!0,defaultSearchQuery:t}},columnConfig:O,rows:p})})]}),N={name:`Поле поиска: пустое, с коротким и длинным запросом`,render:()=>(0,S.jsxs)(`div`,{style:{display:`grid`,gap:20},children:[(0,S.jsx)(M,{text:`Пустое поле`}),(0,S.jsx)(M,{text:`Короткий запрос`,query:`кит`}),(0,S.jsx)(M,{text:`Длинный запрос`,query:`серебряный дождь`})]})},P={name:`Поиск по части номера`,render:()=>(0,S.jsx)(k,{query:`зк-101`})},F={...D(`amount`)[0],searching:{valueInRow:({amount:e})=>`${e} ${e.toLocaleString(`ru-RU`).replace(/\s/g,` `)}`}},I=e=>[...D(`number`),{...D(`supplier`)[0],width:140},e],L={enabled:!0,size:`s`,variant:`not-found`,$css:`img { content: url("${v}"); }`},R={name:`Поиск суммы с пробелами`,render:()=>(0,S.jsx)(_,{goodText:`Сумма ищется так, как показана`,badText:`Такая сумма есть, но поиск её не находит`,good:(0,S.jsx)(k,{visibleRows:9,columns:I(F),query:`1 250 000`,config:{emptyState:L}}),bad:(0,S.jsx)(k,{visibleRows:9,columns:I(D(`amount`)[0]),query:`1 250 000`,config:{emptyState:L}})})},z=({text:e,children:t})=>(0,S.jsxs)(`div`,{style:{minWidth:0},children:[(0,S.jsx)(o,{style:{marginBottom:8},children:e}),t]}),B={name:`Поиск по всем колонкам и по выбранным`,render:()=>(0,S.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(280px, 1fr))`,gap:24},children:[(0,S.jsx)(z,{text:`По всем колонкам`,children:(0,S.jsx)(k,{columns:D(`number`,`amount`,`dueDate`),visibleRows:9,query:`12`})}),(0,S.jsx)(z,{text:`Только по номеру заявки`,children:(0,S.jsx)(k,{columns:D(`number`,`amount`,`dueDate`).map(e=>({...e,...e.key!==`number`&&{searching:{valueInRow:()=>``}}})),visibleRows:9,query:`12`})})]})},V={name:`Поиск по Enter`,render:()=>(0,S.jsx)(k,{searching:{searchOnType:!1,placeholder:`Введите запрос и нажмите Enter`}})},H=a.div`
  .rdg-control-block-search {
    min-width: 336px !important;
  }
`,U=()=>{let[e,t]=(0,x.useState)([`Согласована`,`Синий кит`,`ЗК-1015`,`Черновик`]),n=(0,x.useCallback)(e=>{let n=e.trim();n.length<3||t(e=>[n,...e.filter(e=>e!==n)].slice(0,5))},[]),r=(0,x.useMemo)(()=>e.map(e=>({label:e})),[e]);return(0,S.jsx)(H,{children:(0,S.jsx)(k,{searching:{searchOnType:!1,placeholder:`Введите запрос и нажмите Enter`,onChange:n,autocomplete:{suggestions:r,threshold:0,listMaxHeight:`240px`,listWidth:`320px`}}})})},W={name:`История запросов в поиске`,render:()=>(0,S.jsx)(U,{})},G={name:`Поиск ничего не нашёл`,render:()=>(0,S.jsx)(k,{query:`деревянный мост`,config:{emptyState:{...L,size:`m`}}})},K=O.map(e=>e.key===`status`?{...e,filtering:{component:`select`,keyInFilterState:`status`,valueInRow:e=>e.status,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e?.length||e.includes(t)},selectOptions:{type:`constant`,options:h.map(e=>({value:e,text:e}))}}}:e),q=()=>{let e=(0,x.useState)(()=>({status:[`На согласовании`,`Черновик`]}));return(0,S.jsx)(k,{columns:K,extraHeight:T,query:`2027`,config:{filtering:{state:e,filtersInfo:{status:{label:`Статус`,clearedValue:[]}}}}})},J={name:`Поиск вместе с фильтром`,render:()=>(0,S.jsx)(q,{})},Y=[`Overview`,`FieldStates`,`PartOfWord`,`PairAmount`,`SearchColumns`,`ByEnter`,`History`,`NothingFound`,`WithFilter`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Реестр заявок с поиском',
  render: () => <SearchTable query="согласована" config={{
    rowSize: {
      showInControl: true,
      default: 'medium'
    },
    fullScreenEnabled: true
  }} />
}`,...A.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Поле поиска: пустое, с коротким и длинным запросом',
  render: () => <div style={{
    display: 'grid',
    gap: 20
  }}>
      <Field text="Пустое поле" />
      <Field text="Короткий запрос" query="кит" />
      <Field text="Длинный запрос" query="серебряный дождь" />
    </div>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Поиск по части номера',
  render: () => <SearchTable query="зк-101" />
}`,...P.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Поиск суммы с пробелами',
  render: () => <DocPair goodText="Сумма ищется так, как показана" badText="Такая сумма есть, но поиск её не находит" good={<SearchTable visibleRows={9} columns={pairColumns(amountAsShown)} query="1 250 000" config={{
    emptyState
  }} />} bad={<SearchTable visibleRows={9} columns={pairColumns(pick('amount')[0] as Column)} query="1 250 000" config={{
    emptyState
  }} />} />
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Поиск по всем колонкам и по выбранным',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 24
  }}>
      <Captioned text="По всем колонкам">
        <SearchTable columns={pick('number', 'amount', 'dueDate')} visibleRows={9} query="12" />
      </Captioned>
      <Captioned text="Только по номеру заявки">
        <SearchTable columns={pick('number', 'amount', 'dueDate').map(column => ({
        ...column,
        ...(column.key !== 'number' && {
          searching: {
            valueInRow: () => ''
          }
        })
      }))} visibleRows={9} query="12" />
      </Captioned>
    </div>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Поиск по Enter',
  render: () => <SearchTable searching={{
    searchOnType: false,
    placeholder: 'Введите запрос и нажмите Enter'
  }} />
}`,...V.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'История запросов в поиске',
  render: () => <HistoryTable />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Поиск ничего не нашёл',
  render: () => <SearchTable query="деревянный мост" config={{
    emptyState: {
      ...emptyState,
      size: 'm'
    }
  }} />
}`,...G.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Поиск вместе с фильтром',
  render: () => <FilterTable />
}`,...J.parameters?.docs?.source}}}})))()}export{A as a,B as c,X as d,G as i,b as l,N as n,R as o,W as r,P as s,V as t,J as u};