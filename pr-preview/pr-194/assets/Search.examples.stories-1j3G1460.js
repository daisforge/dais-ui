import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{ha as i,ma as a}from"./vendor-DIr9kBUf.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-CKJNr741.js";import{H as c,Jr as l,V as u,ui as d}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{w3 as ee}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as te}from"./icons-D_w98XEK.js";import{c as ne,m as f}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as re,t as p}from"./TextField-cBr4ULAU.js";import{n as m,t as h}from"./DocPair-mLINfgkj.js";import{n as g,t as _}from"./emptyStateImages-CzhRxSnd.js";import{n as v,r as ie,t as ae}from"./Measure-ciDwMCl7.js";import{n as oe,t as y}from"./AutocompleteSearch-F6cXgjQU.js";var se=t({AutocompleteCities:()=>F,BeforeListTotal:()=>V,EmptyStateList:()=>W,Filtering:()=>Z,Focused:()=>z,HighlightList:()=>K,PairClear:()=>U,PairHighlight:()=>J,Playground:()=>M,SpacingLive:()=>L,State:()=>B,States:()=>H,TextfieldWithList:()=>P,View:()=>R,__namedExportsOrder:()=>Q,default:()=>S}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{oe(),c(),i(),re(),d(),ne(),te(),s(),b=n(),m(),ie(),g(),x=r(),S={title:`Organisms/TextFieldSearch/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}},msw:{handlers:_}}},C=[{label:`Москва`},{label:`Можайск`},{label:`Моздок`},{label:`Казань`},{label:`Самара`},{label:`Сочи`},{label:`Томск`}],w=[`Бюджет на 2026 год`,`Отчёт по закупкам`,`Отчёт по продажам`,`План продаж`,`Платёжный календарь`,`Реестр договоров`,`Сверка с контрагентами`],T=({children:e})=>(0,x.jsx)(l,{style:{color:o.textSecondary,marginBottom:f.x4},children:e}),E=e=>({display:`grid`,gap:f.x8,width:e,maxWidth:`100%`}),D=({text:e,query:t})=>{let n=t?e.toLowerCase().indexOf(t.toLowerCase()):-1;return n<0?(0,x.jsx)(`span`,{children:e}):(0,x.jsxs)(`span`,{children:[e.slice(0,n),(0,x.jsx)(`mark`,{style:{backgroundColor:o.dataYellow,color:`inherit`,borderRadius:2},children:e.slice(n,n+t.length)}),e.slice(n+t.length)]})},O=({initial:e=``,size:t=`s`,width:n=360,disabled:r,readOnly:i,withClear:a=!0,contentRight:o,focused:s})=>{let[c,l]=(0,b.useState)(e),u=(0,b.useRef)(null);return(0,b.useEffect)(()=>{s&&u.current?.querySelector(`input`)?.focus({preventScroll:!0})},[s]),(0,x.jsx)(`div`,{ref:u,style:{width:n,maxWidth:`100%`},children:(0,x.jsx)(p,{size:t,value:c,onChange:e=>l(e.target.value),onClear:a?()=>l(``):void 0,disabled:r,readOnly:i,contentRight:o})})},k=({initial:e=``,open:t=!1,size:n=`s`,width:r=360,height:i=190,total:a=!1,entity:o,highlight:s=!1})=>{let[c,l]=(0,b.useState)(e),[,u]=(0,b.useState)(0),d=(0,b.useRef)(null);return(0,b.useLayoutEffect)(()=>{if(!t)return;d.current?.querySelector(`input`)?.dispatchEvent(new FocusEvent(`focusin`,{bubbles:!0}));let e=window.setTimeout(()=>u(e=>e+1),50);return()=>window.clearTimeout(e)},[t]),(0,x.jsx)(`div`,{ref:d,style:{width:r,maxWidth:`100%`,minHeight:t?i:void 0},children:(0,x.jsx)(y,{size:n,value:c,onChange:e=>l(e.target.value),onClear:()=>l(``),suggestions:C,onSuggestionSelect:e=>l(e.label),beforeListTotal:a,beforeListTotalEntity:o,renderItem:s?e=>(0,x.jsx)(D,{text:e.label,query:c}):void 0})})},A=(e,t)=>t===`Opened`?`Мо`:t===`EmptyState`?`Тверь`:e.View===`Value`?e.NameValue:``,j=e=>{let t=e.Search===`Autocomplete Search`,n=t?e.State:`Default`,[r,i]=(0,b.useState)(A(e,n)),a=(0,b.useRef)(null),o=e.Size===`XS`?`xs`:`s`;return(0,b.useLayoutEffect)(()=>{let t=a.current?.querySelector(`input`);e.Focused?t?.focus({preventScroll:!0}):n!==`Default`&&t?.dispatchEvent(new FocusEvent(`focusin`,{bubbles:!0}))},[e.Focused,n]),(0,x.jsx)(`div`,{ref:a,style:{width:360,maxWidth:`100%`,minHeight:t?240:void 0},children:t?(0,x.jsx)(y,{size:o,placeholder:e.NamePlaceholder,value:r,onChange:e=>i(e.target.value),onClear:()=>i(``),suggestions:C,onSuggestionSelect:e=>i(e.label)}):(0,x.jsx)(p,{size:o,placeholder:e.NamePlaceholder,value:r,onChange:e=>i(e.target.value),onClear:()=>i(``)})})},M={name:`Живая настройка`,args:{Search:`Textfield Search`,View:`Value`,NamePlaceholder:`Поиск`,NameValue:`Отчёт по продажам`,Focused:!1,State:`Opened`,Size:`S`},argTypes:{Search:{control:`inline-radio`,options:[`Textfield Search`,`Autocomplete Search`],description:`Вид поиска`},View:{control:`inline-radio`,options:[`Placeholder`,`Value`],description:`Подсказка или введённое значение`},NamePlaceholder:{control:`text`,description:`Текст подсказки`},NameValue:{control:`text`,description:`Введённое значение`,if:{arg:`View`,eq:`Value`}},Focused:{control:`boolean`,description:`Фокус в поле`},State:{control:`inline-radio`,options:[`Default`,`Opened`,`EmptyState`],description:`Состояние Autocomplete Search. В Opened и EmptyState текст в поле задан примером`,if:{arg:`Search`,eq:`Autocomplete Search`}},Size:{control:`inline-radio`,options:[`S`,`XS`],description:`Размер поля`}},render:e=>(0,x.jsx)(j,{...e},JSON.stringify(e))},N=()=>{let[e,t]=(0,b.useState)(`Отчёт`),n=w.filter(t=>t.toLowerCase().includes(e.toLowerCase()));return(0,x.jsxs)(`div`,{style:E(320),children:[(0,x.jsx)(p,{value:e,onChange:e=>t(e.target.value),onClear:()=>t(``)}),(0,x.jsx)(u,{children:n.map(e=>(0,x.jsx)(a,{children:e},e))})]})},P={name:`Textfield Search над списком`,render:()=>(0,x.jsx)(N,{})},F={name:`Autocomplete Search с подсказками`,render:()=>(0,x.jsx)(k,{initial:`Мо`,open:!0})},I=[{a:`&`,b:`[class*="StyledContentLeft"] .icon-root-container`,dir:`h`},{a:`[class*="StyledContentLeft"] .icon-root-container`,b:`.input-scrollable-wrapper`,dir:`h`},{a:`.input-scrollable-wrapper`,b:`[class*="StyledContentRight"] button`,dir:`h`},{a:`[class*="StyledContentRight"] button`,b:`&`,dir:`h`}],L={name:`Отступы на живом компоненте`,render:()=>(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{style:{display:`grid`,gap:f.x16},children:[`s`,`xs`].map(e=>(0,x.jsxs)(`div`,{children:[(0,x.jsx)(T,{children:e===`s`?`Размер S, высота 40 px`:`Размер XS, высота 32 px`}),(0,x.jsx)(ae,{gaps:I,style:{width:360,maxWidth:`100%`,marginBottom:f.x12},children:(0,x.jsx)(O,{size:e,initial:`Отчёт по продажам`})})]},e))}),(0,x.jsx)(v,{})]})},R={name:`View`,render:()=>(0,x.jsxs)(`div`,{style:E(360),children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(T,{children:`View = Placeholder`}),(0,x.jsx)(O,{})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(T,{children:`View = Value`}),(0,x.jsx)(O,{initial:`Отчёт по продажам`})]})]})},z={name:`Focused`,render:()=>(0,x.jsx)(O,{focused:!0})},B={name:`State`,render:()=>(0,x.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(250px, 1fr))`,gap:f.x12},children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(T,{children:`Default`}),(0,x.jsx)(k,{width:250})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(T,{children:`Opened`}),(0,x.jsx)(k,{width:250,initial:`Мо`,open:!0})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(T,{children:`EmptyState`}),(0,x.jsx)(k,{width:250,initial:`Тверь`,open:!0,height:240})]})]})},V={name:`Строка «Найдено»`,render:()=>(0,x.jsx)(k,{initial:`Мо`,open:!0,total:!0,entity:`городов`,height:230})},H={name:`Disabled и Read only`,render:()=>(0,x.jsxs)(`div`,{style:E(360),children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(T,{children:`Disabled`}),(0,x.jsx)(O,{initial:`Отчёт по продажам`,disabled:!0})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(T,{children:`Read only`}),(0,x.jsx)(O,{initial:`Отчёт по продажам`,readOnly:!0})]})]})},U={name:`Пара: очистка поля`,render:()=>(0,x.jsx)(h,{goodText:`Крестик очистки справа, когда в поле есть значение`,badText:`Поле без очистки или с другой иконкой вместо крестика`,good:(0,x.jsx)(O,{initial:`Отчёт по продажам`,width:300}),bad:(0,x.jsxs)(`div`,{style:{display:`grid`,gap:f.x8},children:[(0,x.jsx)(O,{initial:`Отчёт по продажам`,width:300,withClear:!1}),(0,x.jsx)(O,{initial:`Отчёт по продажам`,width:300,withClear:!1,contentRight:(0,x.jsx)(ee,{size:`s`,color:o.textSecondary})})]})})},W={name:`Ничего не нашлось`,render:()=>(0,x.jsx)(k,{initial:`Тверь`,open:!0,height:240})},G=()=>{let[e,t]=(0,b.useState)(`2351`);return(0,x.jsxs)(`div`,{style:E(320),children:[(0,x.jsx)(p,{value:e,onChange:e=>t(e.target.value),onClear:()=>t(``)}),(0,x.jsx)(u,{children:[`Договор 2351-А`,`Договор 2351-Б`,`Счёт 12351`,`Акт 4402`,`Заявка 2017`].filter(t=>t.toLowerCase().includes(e.toLowerCase())).map(t=>(0,x.jsx)(a,{children:(0,x.jsx)(D,{text:t,query:e})},t))})]})},K={name:`Подсветка найденного текста`,render:()=>(0,x.jsx)(G,{})},q=({query:e,highlight:t})=>(0,x.jsxs)(`div`,{style:{padding:f.x8,borderRadius:f.x4,border:`1px solid rgba(8, 8, 8, 0.12)`},children:[(0,x.jsx)(l,{style:{color:o.textSecondary},children:`Город в карточке`}),(0,x.jsx)(l,{children:t?(0,x.jsx)(D,{text:`Москва`,query:e}):`Москва`})]}),J={name:`Пара: подсветка`,render:()=>(0,x.jsx)(h,{goodText:`Подсветка в одном месте: только в выпадающем списке`,badText:`Подсветка сразу в списке и в карточке`,good:(0,x.jsxs)(`div`,{style:{display:`grid`,gap:f.x12},children:[(0,x.jsx)(q,{query:`Мо`,highlight:!1}),(0,x.jsx)(k,{initial:`Мо`,open:!0,highlight:!0,width:260})]}),bad:(0,x.jsxs)(`div`,{style:{display:`grid`,gap:f.x12},children:[(0,x.jsx)(q,{query:`Мо`,highlight:!0}),(0,x.jsx)(k,{initial:`Мо`,open:!0,highlight:!0,width:260})]})})},Y=e=>w.filter(t=>t.toLowerCase().includes(e.toLowerCase())),X=()=>{let[e,t]=(0,b.useState)(``),[n,r]=(0,b.useState)(``),[i,o]=(0,b.useState)(``);return(0,x.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(260px, 1fr))`,gap:f.x16},children:[(0,x.jsxs)(`div`,{style:E(300),children:[(0,x.jsx)(T,{children:`Фильтрация при вводе`}),(0,x.jsx)(p,{value:e,onChange:e=>t(e.target.value),onClear:()=>t(``)}),(0,x.jsx)(u,{children:Y(e).map(e=>(0,x.jsx)(a,{children:e},e))})]}),(0,x.jsxs)(`div`,{style:E(300),children:[(0,x.jsx)(T,{children:`Фильтрация по Enter`}),(0,x.jsx)(p,{value:n,placeholder:`Запрос и Enter`,onChange:e=>r(e.target.value),onSearch:e=>o(e),onClear:()=>{r(``),o(``)}}),(0,x.jsx)(u,{children:Y(i).map(e=>(0,x.jsx)(a,{children:e},e))})]})]})},Z={name:`Фильтрация при вводе и по Enter`,render:()=>(0,x.jsx)(X,{})},Q=[`Playground`,`TextfieldWithList`,`AutocompleteCities`,`SpacingLive`,`View`,`Focused`,`State`,`BeforeListTotal`,`States`,`PairClear`,`EmptyStateList`,`HighlightList`,`PairHighlight`,`Filtering`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Живая настройка',
  args: {
    Search: 'Textfield Search',
    View: 'Value',
    NamePlaceholder: 'Поиск',
    NameValue: 'Отчёт по продажам',
    Focused: false,
    State: 'Opened',
    Size: 'S'
  },
  argTypes: {
    Search: {
      control: 'inline-radio',
      options: ['Textfield Search', 'Autocomplete Search'],
      description: 'Вид поиска'
    },
    View: {
      control: 'inline-radio',
      options: ['Placeholder', 'Value'],
      description: 'Подсказка или введённое значение'
    },
    NamePlaceholder: {
      control: 'text',
      description: 'Текст подсказки'
    },
    NameValue: {
      control: 'text',
      description: 'Введённое значение',
      if: {
        arg: 'View',
        eq: 'Value'
      }
    },
    Focused: {
      control: 'boolean',
      description: 'Фокус в поле'
    },
    State: {
      control: 'inline-radio',
      options: ['Default', 'Opened', 'EmptyState'],
      description: 'Состояние Autocomplete Search. В Opened и EmptyState текст в поле задан примером',
      if: {
        arg: 'Search',
        eq: 'Autocomplete Search'
      }
    },
    Size: {
      control: 'inline-radio',
      options: ['S', 'XS'],
      description: 'Размер поля'
    }
  },
  render: args => <PlaygroundView key={JSON.stringify(args)} {...args} />
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Textfield Search над списком',
  render: () => <TextfieldWithListView />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Autocomplete Search с подсказками',
  render: () => <AutocompleteDemo initial="Мо" open />
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <div>
      <div style={{
      display: 'grid',
      gap: s.x16
    }}>
        {(['s', 'xs'] as const).map(size => <div key={size}>
            <Caption>{size === 's' ? 'Размер S, высота 40 px' : 'Размер XS, высота 32 px'}</Caption>
            <Measure gaps={fieldGaps} style={{
          width: 360,
          maxWidth: '100%',
          marginBottom: s.x12
        }}>
              <SearchField size={size} initial="Отчёт по продажам" />
            </Measure>
          </div>)}
      </div>
      <MeasureLegend />
    </div>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'View',
  render: () => <div style={column(360)}>
      <div>
        <Caption>View = Placeholder</Caption>
        <SearchField />
      </div>
      <div>
        <Caption>View = Value</Caption>
        <SearchField initial="Отчёт по продажам" />
      </div>
    </div>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Focused',
  render: () => <SearchField focused />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'State',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: s.x12
  }}>
      <div>
        <Caption>Default</Caption>
        <AutocompleteDemo width={250} />
      </div>
      <div>
        <Caption>Opened</Caption>
        <AutocompleteDemo width={250} initial="Мо" open />
      </div>
      <div>
        <Caption>EmptyState</Caption>
        <AutocompleteDemo width={250} initial="Тверь" open height={240} />
      </div>
    </div>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Строка «Найдено»',
  render: () => <AutocompleteDemo initial="Мо" open total entity="городов" height={230} />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Disabled и Read only',
  render: () => <div style={column(360)}>
      <div>
        <Caption>Disabled</Caption>
        <SearchField initial="Отчёт по продажам" disabled />
      </div>
      <div>
        <Caption>Read only</Caption>
        <SearchField initial="Отчёт по продажам" readOnly />
      </div>
    </div>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Пара: очистка поля',
  render: () => <DocPair goodText="Крестик очистки справа, когда в поле есть значение" badText="Поле без очистки или с другой иконкой вместо крестика" good={<SearchField initial="Отчёт по продажам" width={300} />} bad={<div style={{
    display: 'grid',
    gap: s.x8
  }}>
          <SearchField initial="Отчёт по продажам" width={300} withClear={false} />
          <SearchField initial="Отчёт по продажам" width={300} withClear={false} contentRight={<IconTrash size="s" color={textSecondary} />} />
        </div>} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Ничего не нашлось',
  render: () => <AutocompleteDemo initial="Тверь" open height={240} />
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Подсветка найденного текста',
  render: () => <HighlightListView />
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Пара: подсветка',
  render: () => <DocPair goodText="Подсветка в одном месте: только в выпадающем списке" badText="Подсветка сразу в списке и в карточке" good={<div style={{
    display: 'grid',
    gap: s.x12
  }}>
          <CityCard query="Мо" highlight={false} />
          <AutocompleteDemo initial="Мо" open highlight width={260} />
        </div>} bad={<div style={{
    display: 'grid',
    gap: s.x12
  }}>
          <CityCard query="Мо" highlight />
          <AutocompleteDemo initial="Мо" open highlight width={260} />
        </div>} />
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Фильтрация при вводе и по Enter',
  render: () => <FilteringView />
}`,...Z.parameters?.docs?.source}}}})))()}export{z as a,J as c,L as d,B as f,$ as g,R as h,Z as i,M as l,P as m,V as n,K as o,H as p,W as r,U as s,F as t,se as u};