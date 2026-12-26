import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{el as ee,tl as te}from"./vendor-BNYgE0kf.js";import{Aa as ne,Jr as i,Kn as re,Wn as ie,ka as ae,qn as oe,ui as se}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{n as ce,t as le}from"./EmptyState-8GMEc3cC.js";import{i as ue,r as de}from"./unidentified@3x-C1rdS4F2.js";import{i as fe,r as pe}from"./TableCanvas-Iz66_hBx.js";import{_ as a,a as me,c as he,l as o,o as ge}from"./tableDemo-DnxfOPB0.js";import{n as _e,t as ve}from"./PageTitle-FQbwkVHc.js";import{n as ye,t as s}from"./DocPair-t3rbUkPR.js";import{n as be,t as xe}from"./not-found-m@3x-B8YNRrj7.js";var c;function Se(){return(Se=e((()=>{c=`/dais-ui/pr-preview/pr-301/assets/no-access-m@3x-CzLoN_X-.webp`})))()}var l;function u(){return(u=e((()=>{l=`/dais-ui/pr-preview/pr-301/assets/unidentified-m@3x-D3Yp4abw.webp`})))()}var Ce=t({Cover:()=>q,LoadError:()=>J,Loader:()=>G,NoRecords:()=>L,NoResults:()=>N,OnlyContent:()=>z,Overview:()=>j,PairEnabled:()=>B,PairError:()=>Y,PairSize:()=>Q,Pictures:()=>$,Sizes:()=>Z,Skeleton:()=>H,__namedExportsOrder:()=>De,default:()=>we}),d,f,we,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,Te,J,Y,X,Z,Q,Ee,$,De;function Oe(){return(Oe=e((()=>{ne(),ce(),_e(),oe(),te(),fe(),se(),Se(),de(),xe(),u(),d=n(),ye(),ge(),f=r(),we={title:`Organisms/TableCanvas/Для дизайнеров/Состояния/Пустое состояние, ошибки и загрузка`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},p=40,m=11,h=(...e)=>e.map(e=>he.find(t=>t.key===e)),g=e=>e.map(e=>e.key===`supplier`?{...e,width:void 0}:e),_=g(h(`number`,`supplier`,`amount`,`status`,`dueDate`)),v=g(h(`number`,`supplier`)).map(e=>e.key===`number`?{...e,width:96}:e),y=(e,t=p)=>({height:me([],e,{extraHeight:t}).height}),b=({rows:e=[],columns:t=_,config:n})=>(0,f.jsx)(pe,{tableConfig:{...a,containerStyle:y(m),controlBlock:{massActionPanel:{buttons:[],show:!1}},searching:{enabled:!0},rowSize:{showInControl:!0,default:`medium`},fullScreenEnabled:!0,...n},columnConfig:t,rows:e}),x=({rowsCount:e=9,config:t})=>(0,f.jsx)(b,{columns:v,config:{...a,searching:void 0,fullScreenEnabled:!1,containerStyle:y(e,0),...t}}),S=e=>`img { content: url("${e}"); }`,C={enabled:!0,size:`m`,variant:`no-content`,title:`Заявок пока нет`,subtitle:`Здесь вы можете создавать заявки и работать над ними`},w={enabled:!0,size:`m`,variant:`not-found`,$css:S(be)},T={enabled:!0,size:`m`,unknownStatus:{title:`Не удалось загрузить таблицу`,description:`Обновите страницу или попробуйте зайти позже`,button:{label:`Обновить`,view:`secondary`}}},E={boolean:!0,skeletonRowsCount:m},D=e=>{let[t,n]=(0,d.useState)(!1);return(0,d.useEffect)(()=>{if(!t)return;let r=setTimeout(()=>{n(!1),e()},1500);return()=>clearTimeout(r)},[t,e]),{isLoading:t,load:()=>n(!0)}},O=({items:e,children:t})=>{let[n,r]=(0,d.useState)(e[0]?.value);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(ee,{defaultSelected:[n],children:(0,f.jsx)(ie,{hasBackground:!0,size:`s`,style:{marginBottom:16},children:e.map(({value:e,label:t})=>(0,f.jsx)(re,{view:`secondary`,size:`s`,value:e,label:t,customHandleSelect:()=>r(e)},e))})}),t(n)]})},k=[{value:`empty`,label:`Записей нет`},{value:`search`,label:`Поиск без результата`},{value:`skeleton`,label:`Скелетон`},{value:`loader`,label:`Лоадер`},{value:`error`,label:`Ошибка`}],A={empty:{emptyState:C},search:{emptyState:w,searching:{enabled:!0,defaultSearchQuery:`карандаш`}},skeleton:{isLoading:E},loader:{loadingOverlay:{active:!0}},error:{errorState:T}},j={name:`Пять состояний реестра заявок`,render:()=>(0,f.jsx)(O,{items:k,children:e=>(0,f.jsx)(b,{rows:e===`search`?o:[],config:A[e]},e)})},M=()=>{let e=(0,d.useState)(`карандаш`);return(0,f.jsx)(b,{rows:o,config:{searching:{enabled:!0,searchQueryState:e},emptyState:{...w,buttons:[{type:`button`,props:{text:`Сбросить поиск`,view:`secondary`,onClick:()=>e[1](``)}}]}}})},N={name:`Поиск ничего не нашёл`,render:()=>(0,f.jsx)(M,{})},P=({onCreate:e})=>(0,f.jsx)(`div`,{style:{minHeight:40,marginBottom:16},children:(0,f.jsx)(ve,{title:`Заявки на закупку`,rightSlot:e&&(0,f.jsx)(ae,{size:`s`,view:`accent`,onClick:e,children:`Создать заявку`})})}),F=()=>{let[e,t]=(0,d.useState)(0);return{rows:o.slice(0,e),create:()=>t(e=>e+1)}},I=()=>{let{rows:e,create:t}=F();return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(P,{onCreate:e.length?t:void 0}),(0,f.jsx)(b,{rows:e,config:{emptyState:{...C,buttons:[{type:`button`,props:{text:`Создать заявку`,view:`secondary`,onClick:t}}]}}})]})},L={name:`Записей ещё нет`,render:()=>(0,f.jsx)(I,{})},R=()=>{let{rows:e,create:t}=F();return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(P,{onCreate:e.length?t:void 0}),e.length?(0,f.jsx)(b,{rows:e}):(0,f.jsx)(`div`,{style:{padding:`24px 0`},children:(0,f.jsx)(le,{size:`l`,centered:!0,variant:`no-content`,title:C.title,subtitle:C.subtitle,buttons:[{type:`button`,props:{text:`Создать заявку`,view:`accent`,onClick:t}}]})})]})},z={name:`На странице нет ничего, кроме таблицы`,render:()=>(0,f.jsx)(R,{})},B={name:`Пара: пустое состояние и пустая сетка`,render:()=>(0,f.jsx)(s,{goodText:`Понятно, что заявок нет`,badText:`Непонятно, что случилось`,good:(0,f.jsx)(x,{config:{emptyState:{...C,size:`s`}}}),bad:(0,f.jsx)(x,{})})},V=6,H={name:`Скелетон`,render:()=>(0,f.jsx)(b,{config:{rowSize:{showInControl:!0,default:`big`},containerStyle:y(0,328),isLoading:{boolean:!0,skeletonRowsCount:V}}})},U=({text:e,children:t})=>(0,f.jsxs)(`div`,{children:[(0,f.jsx)(i,{style:{marginBottom:8},children:e}),t]}),W=({min:e,children:t})=>(0,f.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(${e}px, 1fr))`,gap:16,alignItems:`start`},children:t}),G={name:`Лоадер вместо таблицы`,render:()=>(0,f.jsxs)(W,{min:320,children:[(0,f.jsx)(U,{text:`Только заголовок`,children:(0,f.jsx)(x,{config:{loadingOverlay:{active:!0}}})}),(0,f.jsx)(U,{text:`С подзаголовком`,children:(0,f.jsx)(x,{config:{loadingOverlay:{active:!0,subtitle:`Данные обрабатываются, обычно это занимает не более 10 секунд`,showSubtitleDelay:0}}})})]})},K=[{value:`updating`,label:`Обновляется`},{value:`ready`,label:`Готово`}],q={name:`Лоадер поверх открытой таблицы`,render:()=>(0,f.jsx)(O,{items:K,children:e=>(0,f.jsx)(b,{rows:o,config:{loadingOverlay:{mode:`cover`,active:e===`updating`,subtitle:`Обычно это занимает не более 10 секунд`,showSubtitleDelay:0}}})})},Te=()=>{let[e,t]=(0,d.useState)([]),{isLoading:n,load:r}=D((0,d.useState)(()=>()=>t(o))[0]);return(0,f.jsx)(b,{rows:e,config:{isLoading:{boolean:n,skeletonRowsCount:m},errorState:{...T,enabled:!e.length,buttonHandler:r}}})},J={name:`Таблица не загрузилась`,render:()=>(0,f.jsx)(Te,{})},Y={name:`Пара: ошибка и пустое состояние`,render:()=>(0,f.jsx)(s,{goodText:`Понятно, что данные не загрузились`,badText:`Кажется, что заявок нет`,good:(0,f.jsx)(x,{config:{errorState:{...T,size:`s`}}}),bad:(0,f.jsx)(x,{config:{emptyState:{...C,size:`s`}}})})},X=e=>({...C,size:e,buttons:[{type:`button`,props:{text:`Создать заявку`,view:`secondary`}}]}),Z={name:`Размеры S, M и L`,render:()=>(0,f.jsxs)(W,{min:240,children:[(0,f.jsx)(U,{text:`Низкая таблица, S`,children:(0,f.jsx)(x,{config:{emptyState:X(`s`)}})}),(0,f.jsx)(U,{text:`Обычная таблица, M`,children:(0,f.jsx)(x,{rowsCount:13,config:{emptyState:X(`m`)}})}),(0,f.jsx)(U,{text:`Во весь экран, L`,children:(0,f.jsx)(x,{rowsCount:20,config:{emptyState:X(`l`)}})})]})},Q={name:`Пара: размер в низкой таблице`,render:()=>(0,f.jsx)(s,{goodText:`S помещается целиком`,badText:`M обрезан, нужно прокручивать`,good:(0,f.jsx)(x,{config:{emptyState:X(`s`)}}),bad:(0,f.jsx)(x,{config:{emptyState:X(`m`)}})})},Ee=[{src:ue,text:`Записей нет`},{src:be,text:`Поиск или фильтр без результата`},{src:c,text:`Нет доступа к данным`},{src:l,text:`Ошибка загрузки`}],$={name:`Картинки для таблицы`,render:()=>(0,f.jsx)(W,{min:170,children:Ee.map(({src:e,text:t})=>(0,f.jsxs)(`div`,{style:{textAlign:`center`},children:[(0,f.jsx)(`img`,{src:e,alt:``,width:170,height:150,style:{objectFit:`contain`}}),(0,f.jsx)(i,{style:{marginTop:12},children:t})]},t))})},De=[`Overview`,`NoResults`,`NoRecords`,`OnlyContent`,`PairEnabled`,`Skeleton`,`Loader`,`Cover`,`LoadError`,`PairError`,`Sizes`,`PairSize`,`Pictures`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Пять состояний реестра заявок',
  render: () => <Switcher items={STATES}>
      {state => <StateTable key={state} rows={state === 'search' ? purchaseRows : []} config={STATE_CONFIG[state]} />}
    </Switcher>
}`,...j.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Поиск ничего не нашёл',
  render: () => <NoResultsTable />
}`,...N.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Записей ещё нет',
  render: () => <FirstRowPage />
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'На странице нет ничего, кроме таблицы',
  render: () => <EmptyPage />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Пара: пустое состояние и пустая сетка',
  render: () => <DocPair goodText="Понятно, что заявок нет" badText="Непонятно, что случилось" good={<PlainTable config={{
    emptyState: {
      ...NO_ROWS,
      size: 's'
    }
  }} />} bad={<PlainTable />} />
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => <StateTable config={{
    rowSize: {
      showInControl: true,
      default: 'big'
    },
    containerStyle: heightOf(0, TOOLS + ROW_M * SKELETON_ROWS),
    isLoading: {
      boolean: true,
      skeletonRowsCount: SKELETON_ROWS
    }
  }} />
}`,...H.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Лоадер вместо таблицы',
  render: () => <Columns min={320}>
      <Captioned text="Только заголовок">
        <PlainTable config={{
        loadingOverlay: {
          active: true
        }
      }} />
      </Captioned>
      <Captioned text="С подзаголовком">
        <PlainTable config={{
        loadingOverlay: {
          active: true,
          subtitle: 'Данные обрабатываются, обычно это занимает не более 10 секунд',
          showSubtitleDelay: 0
        }
      }} />
      </Captioned>
    </Columns>
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Лоадер поверх открытой таблицы',
  render: () => <Switcher items={COVER}>
      {state => <StateTable rows={purchaseRows} config={{
      loadingOverlay: {
        mode: 'cover',
        active: state === 'updating',
        subtitle: 'Обычно это занимает не более 10 секунд',
        showSubtitleDelay: 0
      }
    }} />}
    </Switcher>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Таблица не загрузилась',
  render: () => <ErrorTable />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Пара: ошибка и пустое состояние',
  render: () => <DocPair goodText="Понятно, что данные не загрузились" badText="Кажется, что заявок нет" good={<PlainTable config={{
    errorState: {
      ...LOAD_ERROR,
      size: 's'
    }
  }} />} bad={<PlainTable config={{
    emptyState: {
      ...NO_ROWS,
      size: 's'
    }
  }} />} />
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Размеры S, M и L',
  render: () => <Columns min={240}>
      <Captioned text="Низкая таблица, S">
        <PlainTable config={{
        emptyState: sized('s')
      }} />
      </Captioned>
      <Captioned text="Обычная таблица, M">
        <PlainTable rowsCount={13} config={{
        emptyState: sized('m')
      }} />
      </Captioned>
      <Captioned text="Во весь экран, L">
        <PlainTable rowsCount={20} config={{
        emptyState: sized('l')
      }} />
      </Captioned>
    </Columns>
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Пара: размер в низкой таблице',
  render: () => <DocPair goodText="S помещается целиком" badText="M обрезан, нужно прокручивать" good={<PlainTable config={{
    emptyState: sized('s')
  }} />} bad={<PlainTable config={{
    emptyState: sized('m')
  }} />} />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Картинки для таблицы',
  render: () => <Columns min={170}>
      {PICTURES.map(({
      src,
      text
    }) => <div key={text} style={{
      textAlign: 'center'
    }}>
          <img src={src} alt="" width={170} height={150} style={{
        objectFit: 'contain'
      }} />
          <BodyS style={{
        marginTop: 12
      }}>{text}</BodyS>
        </div>)}
    </Columns>
}`,...$.parameters?.docs?.source}}}})))()}export{L as a,j as c,Q as d,$ as f,Oe as h,G as i,B as l,H as m,Ce as n,N as o,Z as p,J as r,z as s,q as t,Y as u};