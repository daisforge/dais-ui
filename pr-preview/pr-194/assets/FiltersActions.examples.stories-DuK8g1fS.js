import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{el as i,tl as a}from"./vendor-DIr9kBUf.js";import{C as o,w as ee}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as te,Br as ne,Jr as s,Vr as re,Wn as ie,ka as c,qn as l,ui as u}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{dy as ae}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as d}from"./icons-D_w98XEK.js";import{c as oe,m as f}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as se,t as ce}from"./Combobox-Bgl5NUlu.js";import{n as le,t as ue}from"./EmptyState-C7ZO6oGe.js";import{i as de,r as p}from"./FiltersActions-CrdsigUc.js";import{n as fe,t as m}from"./DocPair-mLINfgkj.js";import{n as pe,t as me}from"./emptyStateImages-CzhRxSnd.js";import{n as he,t as ge}from"./PageTitle-co2jsLUb.js";import{n as _e,r as ve,t as ye}from"./Measure-ciDwMCl7.js";import{i as be,r as xe,t as Se}from"./usefulKnowledgeStory-UYTtvJfu.js";var Ce=t({Adaptive:()=>Q,ButtonType:()=>V,EmptyStatePage:()=>$,FiltersBlockView:()=>B,Indicator:()=>U,MultipleChip:()=>q,PairPopover:()=>X,PairRightBlock:()=>G,PairSearch:()=>L,PairSwitchers:()=>K,Playground:()=>N,PopoverOpen:()=>Y,PopoverResize:()=>Z,ResetBtn:()=>H,RightBlock:()=>W,RowActiveFltrs:()=>J,SearchStates:()=>z,SearchToggle:()=>I,Segment:()=>F,SegmentCustomSlot:()=>R,SpacingLive:()=>P,__namedExportsOrder:()=>Me,default:()=>we}),h,g,we,_,v,y,b,x,S,C,Te,w,T,E,D,O,Ee,k,A,j,M,N,De,P,F,I,Oe,ke,L,R,Ae,z,B,V,H,U,W,G,K,je,q,J,Y,X,Z,Q,$,Me;function Ne(){return(Ne=e((()=>{be(),te(),se(),le(),re(),he(),l(),a(),u(),oe(),d(),ee(),de(),h=n(),fe(),ve(),pe(),g=r(),we={title:`Layout Organisms/FiltersActions/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}},msw:{handlers:me}}},_=()=>void 0,v=({children:e})=>(0,g.jsx)(s,{style:{color:o.textSecondary,marginBottom:f.x8},children:e}),y={display:`grid`,placeItems:`center`,borderRadius:f.x8,border:`1px dashed ${o.surfaceInfo}`,color:o.surfaceInfo,backgroundColor:o.surfaceAccentMinor},b=(e,t=8)=>Array.from({length:t},(t,n)=>({label:`${e} ${n+1}`,value:`${e}-${n+1}`})),x=[`Блок`,`Трайб`,`Аллокация`,`Брикс`,`Команда`],S=({name:e,selected:t=0})=>{let n=b(e),[r,i]=(0,h.useState)(n.slice(0,t).map(e=>e.value));return(0,g.jsx)(`div`,{style:{width:168,flex:`none`},children:(0,g.jsx)(ce,{size:`s`,multiple:!0,isTargetAmount:!0,placeholder:`Выберите ${e.toLowerCase()}`,items:n,value:r,onChange:e=>i(e),listMaxHeight:`300px`})})},C=({label:e})=>{let[t,n]=(0,h.useState)(!1);return(0,g.jsx)(p.SwitcherFilter,{label:e,checked:t,onChange:e=>n(e.target.checked)})},Te=({labels:e=[`Все`,`Мои`,`Архив`],slot:t=!1})=>(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:f.x4},children:[t?(0,g.jsx)(ne,{size:`s`,view:`secondary`,"aria-label":`Добавить сегмент`,children:(0,g.jsx)(ae,{color:`inherit`})}):null,(0,g.jsx)(ie,{hasBackground:!0,size:`xs`,children:e.map((e,t)=>(0,g.jsx)(p.SegmentItem,{value:`seg-${t}`,label:e},e))})]}),w=({value:e=``,width:t})=>{let[n,r]=(0,h.useState)(e);return(0,g.jsx)(`div`,{"data-m":`search`,style:t?{width:t}:{flex:`1 1 168px`,minWidth:168,maxWidth:600},children:(0,g.jsx)(p.TextFieldSearch,{value:n,onChange:e=>r(e.target.value),onClear:()=>r(``),autoComplete:`off`})})},T=({name:e})=>{let t=b(e),[n,r]=(0,h.useState)([]);return(0,g.jsxs)(`div`,{children:[(0,g.jsx)(s,{style:{marginBottom:f.x4},children:e}),(0,g.jsx)(ce,{size:`s`,multiple:!0,isTargetAmount:!0,placeholder:`Выберите ${e.toLowerCase()}`,items:t,value:n,onChange:e=>r(e)})]})},E=({open:e=!1,indicator:t=!1,fields:n=[`Брикс`,`Команда`],group:r=!1,text:i})=>{let a=(0,h.useState)(e),o=(0,h.useRef)(null);return(0,g.jsx)(p.FiltersButtonWithPopover,{state:a,title:`Ещё фильтры`,subtitle:r?`Фильтры, которые не поместились на панели`:void 0,searchable:r,redSquare:t,buttonProps:i?{text:i}:void 0,popoverProps:{ref:o},content:(0,g.jsxs)(g.Fragment,{children:[n.map(e=>(0,g.jsx)(T,{name:e},e)),r?(0,g.jsxs)(`div`,{style:{marginTop:f.x4,display:`grid`,gap:f.x8},children:[(0,g.jsx)(s,{style:{fontWeight:600},children:`Группа фильтров`}),(0,g.jsx)(T,{name:`Статус`}),(0,g.jsx)(T,{name:`Период`})]}):null]})})},D=({know:e=!1,slot:t=!1,more:n=!0,sec1:r=!0,sec2:i=!1,accent:a=!0})=>(0,g.jsxs)(`div`,{"data-m":`right`,style:{display:`flex`,gap:f.x8},children:[e?(0,g.jsx)(Se,{children:(0,g.jsx)(p.UsefulKnowledgeButton,{contentId:xe,marginRight:8})}):null,t?(0,g.jsx)(`div`,{style:{...y,height:40,padding:`0 ${f.x8}`},children:(0,g.jsx)(s,{children:`Custom Slot`})}):null,n?(0,g.jsx)(p.DotsIconButton,{iconOrientation:`vertical`,dropdownProps:{items:[{value:`a3`,label:`Действие 3`},{value:`a4`,label:`Действие 4`}]}}):null,i?(0,g.jsx)(c,{size:`s`,view:`secondary`,children:`Выгрузить`}):null,r?(0,g.jsx)(c,{size:`s`,view:`secondary`,children:`Согласовать`}):null,a?(0,g.jsx)(c,{size:`s`,view:`accent`,children:`Создать`}):null]}),O=(e,t)=>({id:e,label:t,onClick:_}),Ee=[{groupId:`block`,groupLabel:`Блок`,items:[O(`b1`,`Блок 1`),O(`b2`,`Блок 2`),O(`b3`,`Блок 3`),O(`b4`,`Блок 4`)]},{groupId:`tribe`,groupLabel:`Трайб`,items:[O(`t1`,`Трайб корпоративного кредитования и лизинга`)]},{groupId:`brics`,groupLabel:`Брикс`,items:[O(`r1`,`Брикс 2`),O(`r2`,`Брикс 5`)]},O(`active`,`Активные`)],k=({items:e=Ee})=>(0,g.jsx)(p.ListOfFilters,{opened:!0,items:e,clearAll:_,showResetAllFiltersButton:!1}),A=({segment:e=!0,segmentSlot:t=!1,search:n=!0,filters:r=`Filter`,fields:a=2,selected:ee=0,switchers:te=1,type:ne=`Filters+Reset`,withReset:re=!1,reset:ie=!0,resetOutline:c=!1,indicator:l=!1,right:u={},row:ae=!1,width:d=`100%`})=>(0,g.jsx)(`div`,{"data-m":`fa`,style:{width:d,maxWidth:d===`max-content`?void 0:`100%`,borderRadius:f.x8,backgroundColor:o.surfaceSolidCard,paddingInline:f.x16},children:(0,g.jsx)(i,{defaultSelected:[`seg-0`],children:(0,g.jsx)(p,{mainBlock:(0,g.jsxs)(g.Fragment,{children:[e?(0,g.jsx)(`div`,{"data-m":`first`,children:(0,g.jsx)(Te,{slot:t})}):null,n?(0,g.jsx)(w,{}):null,r===`Filter`?Array.from({length:te},(e,t)=>(0,g.jsx)(C,{label:[`Активные`,`Мои`,`Срочные`][t]??`Свитчер`},t)):null,r===`Filter`?x.slice(0,a).map((e,t)=>(0,g.jsx)(S,{name:e,selected:t===0?ee:0},e)):null,r===`Custom`?(0,g.jsx)(`div`,{style:{...y,height:40,width:240},children:(0,g.jsx)(s,{children:`Custom`})}):null,r===`Filter`&&ne===`Filters+Reset`?(0,g.jsx)(E,{indicator:l}):null,r===`Button only`?(0,g.jsx)(E,{indicator:l,text:`Фильтры`,fields:x}):null,r!==`none`&&(re||ne===`Reset only`)?(0,g.jsx)(`div`,{"data-m":`last`,style:c?{outline:`1px dashed ${o.surfaceInfo}`,borderRadius:f.x4}:void 0,children:(0,g.jsx)(p.ResetAllFiltersButton,{isVisible:ie,onClick:_})}):null]}),activeButtonsBlock:u?(0,g.jsx)(D,{...u}):void 0,listOfFilters:ae?(0,g.jsx)(k,{}):void 0})})}),j={if:{arg:`Filters Block`,truthy:!0}},M={if:{arg:`Right Block`,truthy:!0}},N={name:`Живая настройка`,args:{Segment:!0,Search:!0,"Filters Block":!0,View:`Filter`,"Switcher 1":!1,"Switcher 2":!1,Type:`Filters+Reset`,ResetBtn:!1,Indicator:!1,"Right Block":!0,"Custom Slot":!1,MoreBtn:!0,"Secondary 1":!0,"Secondary 2":!1,AccentBtn:!0,PoleznoZnat:!1,RowActiveFltrs:!1},argTypes:{Segment:{control:`boolean`,description:`Сегменты`},Search:{control:`boolean`,description:`Поле поиска`},"Filters Block":{control:`boolean`,description:`Блок фильтров`},View:{control:`inline-radio`,options:[`Filter`,`Button only`,`Custom`],description:`Вид блока фильтров`,...j},"Switcher 1":{control:`boolean`,description:`Фильтр-свитчер`,...j},"Switcher 2":{control:`boolean`,description:`Второй фильтр-свитчер`,...j},Type:{control:`inline-radio`,options:[`Filters+Reset`,`Reset only`],description:`Набор кнопок блока фильтров`,...j},ResetBtn:{control:`boolean`,description:`Кнопка «Сбросить фильтры»`,...j},Indicator:{control:`boolean`,description:`Красная точка на кнопке фильтров`,...j},"Right Block":{control:`boolean`,description:`Блок кнопок справа`},"Custom Slot":{control:`boolean`,description:`Слот перед кнопками`,...M},MoreBtn:{control:`boolean`,description:`Кнопка с тремя точками`,...M},"Secondary 1":{control:`boolean`,description:`Кнопка Secondary`,...M},"Secondary 2":{control:`boolean`,description:`Вторая кнопка Secondary`,...M},AccentBtn:{control:`boolean`,description:`Акцентная кнопка`,...M},PoleznoZnat:{control:`boolean`,description:`Кнопка «Полезно знать» слева от кнопок`,...M},RowActiveFltrs:{control:`boolean`,description:`Строка выбранных фильтров`}},render:e=>(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Панель рассчитана на широкий экран: если кнопки справа не видны, прокрутите пример вбок`}),(0,g.jsx)(`div`,{style:{overflowX:`auto`,paddingBottom:f.x8},children:(0,g.jsx)(A,{width:`max-content`,withReset:!0,fields:1,segment:e.Segment,search:e.Search,filters:e[`Filters Block`]?e.View:`none`,switchers:Number(e[`Switcher 1`])+Number(e[`Switcher 2`]),type:e.Type,reset:e.ResetBtn,indicator:e.Indicator,right:e[`Right Block`]?{know:e.PoleznoZnat,slot:e[`Custom Slot`],more:e.MoreBtn,sec1:e[`Secondary 1`],sec2:e[`Secondary 2`],accent:e.AccentBtn}:!1,row:e.RowActiveFltrs})})]})},De=()=>(0,g.jsxs)(`div`,{children:[(0,g.jsxs)(ye,{gaps:[{a:`[data-m="pt"]`,b:`[data-m="fa"]`,dir:`v`,tone:`outer`},{a:`[data-m="fa"]`,b:`[data-m="content"]`,dir:`v`,tone:`outer`},{a:`[data-m="fa-top"]`,b:`[data-m="search"]`,dir:`v`},{a:`[data-m="last"]`,b:`[data-m="right"]`,dir:`h`}],children:[(0,g.jsx)(`div`,{"data-m":`pt`,children:(0,g.jsx)(ge,{title:`Отчёты`})}),(0,g.jsx)(`div`,{style:{height:24}}),(0,g.jsx)(`div`,{"data-m":`fa-top`}),(0,g.jsx)(A,{segment:!1,fields:1,switchers:0,withReset:!0,right:{more:!0,sec1:!1,accent:!0}}),(0,g.jsx)(`div`,{style:{height:24}}),(0,g.jsx)(`div`,{"data-m":`content`,style:{...y,height:80},children:(0,g.jsx)(s,{children:`Контент страницы`})})]}),(0,g.jsx)(_e,{})]}),P={name:`Отступы на живом компоненте`,render:()=>(0,g.jsx)(De,{})},F={name:`Segment`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Segment включён`}),(0,g.jsx)(A,{right:!1,fields:1,switchers:0})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Segment выключен`}),(0,g.jsx)(A,{right:!1,fields:1,switchers:0,segment:!1})]})]})},I={name:`Search`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Search включён`}),(0,g.jsx)(A,{right:!1,fields:1,switchers:0})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Search выключен`}),(0,g.jsx)(A,{right:!1,fields:1,switchers:0,search:!1})]})]})},Oe=()=>(0,g.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 1fr)`,gap:f.x8,marginTop:f.x8},children:[`Отчёт по закупкам`,`Платёжный календарь`,`План продаж`].map(e=>(0,g.jsx)(`div`,{style:{padding:f.x12,borderRadius:f.x8,backgroundColor:o.surfaceSolidCard},children:(0,g.jsx)(s,{children:e})},e))}),ke=()=>(0,g.jsx)(`div`,{style:{marginTop:f.x8,borderRadius:f.x8,backgroundColor:o.surfaceSolidCard,padding:f.x8},children:[`Название`,`Отчёт по закупкам`,`Платёжный календарь`,`План продаж`].map((e,t)=>(0,g.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`2fr 1fr 1fr`,gap:f.x8,padding:`${f.x6} ${f.x8}`,borderBottom:`1px solid rgba(8, 8, 8, 0.08)`,color:t===0?o.textSecondary:void 0},children:[(0,g.jsx)(s,{children:e}),(0,g.jsx)(s,{children:t===0?`Статус`:`В работе`}),(0,g.jsx)(s,{children:t===0?`Срок`:`28.11.2026`})]},e))}),L={name:`Пара: поиск`,render:()=>(0,g.jsx)(m,{goodText:`Поиск в FiltersActions над карточками и другим нетабличным контентом`,badText:`Поиск в FiltersActions над таблицей: для таблицы поиск внутри таблицы`,good:(0,g.jsxs)(`div`,{children:[(0,g.jsx)(A,{segment:!1,fields:0,switchers:0,right:!1}),(0,g.jsx)(Oe,{})]}),bad:(0,g.jsxs)(`div`,{children:[(0,g.jsx)(A,{segment:!1,fields:0,switchers:0,right:!1}),(0,g.jsx)(ke,{})]})})},R={name:`Custom Slot у сегментов`,render:()=>(0,g.jsx)(A,{segmentSlot:!0,search:!1,fields:1,switchers:0,right:!1})},Ae=()=>{let e=(0,h.useRef)(null);return(0,g.jsxs)(`div`,{ref:e,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(200px, 1fr))`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`View = Placeholder`}),(0,g.jsx)(w,{width:240})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`View = Value`}),(0,g.jsx)(w,{width:240,value:`Отчёт по продажам`})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Focused`}),(0,g.jsx)(`div`,{ref:e=>{e?.querySelector(`input`)?.focus({preventScroll:!0})},children:(0,g.jsx)(w,{width:240})})]})]})},z={name:`Состояния поля поиска`,render:()=>(0,g.jsx)(Ae,{})},B={name:`View блока фильтров`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Filter`}),(0,g.jsx)(A,{segment:!1,search:!1,right:!1,fields:2,withReset:!0})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Button only`}),(0,g.jsx)(A,{segment:!1,search:!1,right:!1,filters:`Button only`,withReset:!0})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Custom`}),(0,g.jsx)(A,{segment:!1,search:!1,right:!1,filters:`Custom`})]})]})},V={name:`Type: набор кнопок`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Filters+Reset`}),(0,g.jsx)(A,{segment:!1,search:!1,right:!1,fields:2,withReset:!0})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Reset only`}),(0,g.jsx)(A,{segment:!1,search:!1,right:!1,fields:2,type:`Reset only`})]})]})},H={name:`ResetBtn`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Кнопка видна`}),(0,g.jsx)(A,{segment:!1,search:!1,right:!1,fields:2,withReset:!0,resetOutline:!0})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Кнопка скрыта, место под ней сохраняется (пунктир)`}),(0,g.jsx)(A,{segment:!1,search:!1,right:!1,fields:2,withReset:!0,reset:!1,resetOutline:!0})]})]})},U={name:`Indicator`,render:()=>(0,g.jsxs)(`div`,{style:{display:`flex`,gap:f.x24,flexWrap:`wrap`},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Без индикатора`}),(0,g.jsx)(E,{})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`С индикатором`}),(0,g.jsx)(E,{indicator:!0})]})]})},W={name:`Right Block`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Custom Slot, MoreBtn, Secondary 1 и AccentBtn`}),(0,g.jsx)(A,{segment:!1,search:!1,fields:1,switchers:0,right:{slot:!0,more:!0,sec1:!0,accent:!0}})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Только AccentBtn`}),(0,g.jsx)(A,{segment:!1,search:!1,fields:1,switchers:0,right:{more:!1,sec1:!1,accent:!0}})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`PoleznoZnat, Secondary 1 и AccentBtn`}),(0,g.jsx)(A,{segment:!1,search:!1,fields:1,switchers:0,right:{know:!0,more:!1,sec1:!0,accent:!0}})]})]})},G={name:`Пара: кнопки справа`,render:()=>(0,g.jsx)(m,{goodText:`Три точки, Secondary и акцентная кнопка: на экране не больше 3 кнопок`,badText:`Четыре видимые кнопки`,good:(0,g.jsx)(`div`,{style:{display:`flex`,gap:f.x8,justifyContent:`flex-end`},children:(0,g.jsx)(D,{more:!0,sec1:!0,accent:!0})}),bad:(0,g.jsxs)(`div`,{style:{display:`flex`,gap:f.x8,justifyContent:`flex-end`,flexWrap:`wrap`},children:[(0,g.jsx)(D,{more:!1,sec1:!0,sec2:!0,accent:!0}),(0,g.jsx)(c,{size:`s`,view:`secondary`,children:`Удалить`})]})})},K={name:`Пара: свитчеры`,render:()=>(0,g.jsx)(m,{goodText:`Не больше 2 Switcher-filter в блоке`,badText:`Три Switcher-filter на панели`,good:(0,g.jsxs)(`div`,{style:{display:`flex`,gap:f.x8,flexWrap:`wrap`},children:[(0,g.jsx)(C,{label:`Активные`}),(0,g.jsx)(C,{label:`Мои`}),(0,g.jsx)(E,{})]}),bad:(0,g.jsxs)(`div`,{style:{display:`flex`,gap:f.x8,flexWrap:`wrap`},children:[(0,g.jsx)(C,{label:`Активные`}),(0,g.jsx)(C,{label:`Мои`}),(0,g.jsx)(C,{label:`Срочные`})]})})},je=()=>{let e=b(`Блок`),[t,n]=(0,h.useState)(e.slice(0,3).map(e=>e.value));return(0,g.jsx)(`div`,{style:{minHeight:150,paddingTop:90},children:(0,g.jsx)(p.TooltipList,{groupLabel:`Блок`,opened:!0,placement:`top`,items:e.filter(e=>t.includes(e.value)).map(e=>e.label),children:(0,g.jsx)(`div`,{style:{width:168},children:(0,g.jsx)(ce,{size:`s`,multiple:!0,isTargetAmount:!0,items:e,value:t,onChange:e=>n(e)})})})})},q={name:`Поле Multiple с чипом «Выбрано N»`,render:()=>(0,g.jsx)(je,{})},J={name:`Строка выбранных фильтров`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Группа с 2 тегами и (+N), длинный тег обрезан многоточием`}),(0,g.jsx)(`div`,{style:{padding:f.x8,borderRadius:f.x8,backgroundColor:o.surfaceSolidCard},children:(0,g.jsx)(k,{})})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Строка не помещается: появляются стрелки прокрутки`}),(0,g.jsx)(`div`,{style:{width:420,maxWidth:`100%`,padding:f.x8,borderRadius:f.x8,backgroundColor:o.surfaceSolidCard},children:(0,g.jsx)(k,{})})]})]})},Y={name:`Popover «Ещё фильтры»`,render:()=>(0,g.jsx)(`div`,{style:{minHeight:500},children:(0,g.jsx)(E,{open:!0,group:!0,fields:[`Фильтр 1`,`Фильтр 2`]})})},X={name:`Пара: что показываем в Popover`,render:()=>(0,g.jsx)(`div`,{style:{maxWidth:560},children:(0,g.jsx)(m,{goodText:`В Popover только фильтры, спрятанные в кнопке «Ещё фильтры»`,badText:`В Popover повторяется фильтр «Блок», который уже виден на панели`,good:(0,g.jsx)(`div`,{style:{minHeight:520},children:(0,g.jsxs)(`div`,{style:{display:`flex`,gap:f.x8},children:[(0,g.jsx)(S,{name:`Блок`}),(0,g.jsx)(E,{open:!0,fields:[`Брикс`,`Команда`]})]})}),bad:(0,g.jsx)(`div`,{style:{minHeight:520},children:(0,g.jsxs)(`div`,{style:{display:`flex`,gap:f.x8},children:[(0,g.jsx)(S,{name:`Блок`}),(0,g.jsx)(E,{open:!0,fields:[`Блок`,`Брикс`,`Команда`]})]})})})})},Z={name:`Размер Popover`,render:()=>(0,g.jsx)(`div`,{style:{minHeight:500},children:(0,g.jsx)(E,{open:!0,fields:[`Брикс`]})})},Q={name:`Фильтры переезжают в Popover`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:f.x16},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Широкая панель: три поля видны`}),(0,g.jsx)(A,{width:860,segment:!1,search:!1,right:!1,fields:3,switchers:0})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(v,{children:`Панель уже: два поля переехали в «Ещё фильтры», в одном из них выбрано значение, на кнопке индикатор`}),(0,g.jsx)(A,{width:420,segment:!1,search:!1,right:!1,fields:1,switchers:0,indicator:!0})]})]})},$={name:`Пустое состояние страницы`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,g.jsx)(ge,{title:`Затраты`,breadcrumbs:{items:[{title:`Главная`,href:`#`},{title:`Отчёты`,href:`#`},{title:`Затраты`}]}}),(0,g.jsx)(A,{segment:!1,fields:2,selected:3,switchers:0,right:{more:!1,sec1:!1,accent:!0},row:!0}),(0,g.jsx)(ue,{size:`m`,variant:`not-found`,title:`Ничего не нашлось`,subtitle:`Попробуйте изменить или сбросить фильтры`,buttons:[{type:`button`,props:{text:`Сбросить фильтры`,view:`secondary`}}]})]})},Me=[`Playground`,`SpacingLive`,`Segment`,`SearchToggle`,`PairSearch`,`SegmentCustomSlot`,`SearchStates`,`FiltersBlockView`,`ButtonType`,`ResetBtn`,`Indicator`,`RightBlock`,`PairRightBlock`,`PairSwitchers`,`MultipleChip`,`RowActiveFltrs`,`PopoverOpen`,`PairPopover`,`PopoverResize`,`Adaptive`,`EmptyStatePage`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Живая настройка',
  args: {
    Segment: true,
    Search: true,
    'Filters Block': true,
    View: 'Filter',
    'Switcher 1': false,
    'Switcher 2': false,
    Type: 'Filters+Reset',
    ResetBtn: false,
    Indicator: false,
    'Right Block': true,
    'Custom Slot': false,
    MoreBtn: true,
    'Secondary 1': true,
    'Secondary 2': false,
    AccentBtn: true,
    PoleznoZnat: false,
    RowActiveFltrs: false
  },
  argTypes: {
    Segment: {
      control: 'boolean',
      description: 'Сегменты'
    },
    Search: {
      control: 'boolean',
      description: 'Поле поиска'
    },
    'Filters Block': {
      control: 'boolean',
      description: 'Блок фильтров'
    },
    View: {
      control: 'inline-radio',
      options: ['Filter', 'Button only', 'Custom'],
      description: 'Вид блока фильтров',
      ...ifFilters
    },
    'Switcher 1': {
      control: 'boolean',
      description: 'Фильтр-свитчер',
      ...ifFilters
    },
    'Switcher 2': {
      control: 'boolean',
      description: 'Второй фильтр-свитчер',
      ...ifFilters
    },
    Type: {
      control: 'inline-radio',
      options: ['Filters+Reset', 'Reset only'],
      description: 'Набор кнопок блока фильтров',
      ...ifFilters
    },
    ResetBtn: {
      control: 'boolean',
      description: 'Кнопка «Сбросить фильтры»',
      ...ifFilters
    },
    Indicator: {
      control: 'boolean',
      description: 'Красная точка на кнопке фильтров',
      ...ifFilters
    },
    'Right Block': {
      control: 'boolean',
      description: 'Блок кнопок справа'
    },
    'Custom Slot': {
      control: 'boolean',
      description: 'Слот перед кнопками',
      ...ifRight
    },
    MoreBtn: {
      control: 'boolean',
      description: 'Кнопка с тремя точками',
      ...ifRight
    },
    'Secondary 1': {
      control: 'boolean',
      description: 'Кнопка Secondary',
      ...ifRight
    },
    'Secondary 2': {
      control: 'boolean',
      description: 'Вторая кнопка Secondary',
      ...ifRight
    },
    AccentBtn: {
      control: 'boolean',
      description: 'Акцентная кнопка',
      ...ifRight
    },
    PoleznoZnat: {
      control: 'boolean',
      description: 'Кнопка «Полезно знать» слева от кнопок',
      ...ifRight
    },
    RowActiveFltrs: {
      control: 'boolean',
      description: 'Строка выбранных фильтров'
    }
  },
  render: args =>
  // панель рассчитана на широкий экран: в колонке документации её можно прокрутить вбок
  <div>
    <Caption>Панель рассчитана на широкий экран: если кнопки справа не видны, прокрутите пример вбок</Caption>
    <div style={{
      overflowX: 'auto',
      paddingBottom: s.x8
    }}>
    <Panel width="max-content" withReset fields={1} segment={args.Segment} search={args.Search} filters={args['Filters Block'] ? args.View : 'none'} switchers={Number(args['Switcher 1']) + Number(args['Switcher 2'])} type={args.Type} reset={args.ResetBtn} indicator={args.Indicator} right={args['Right Block'] ? {
        know: args.PoleznoZnat,
        slot: args['Custom Slot'],
        more: args.MoreBtn,
        sec1: args['Secondary 1'],
        sec2: args['Secondary 2'],
        accent: args.AccentBtn
      } : false} row={args.RowActiveFltrs} />
    </div>
    </div>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <SpacingView />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Segment',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Segment включён</Caption>
        <Panel right={false} fields={1} switchers={0} />
      </div>
      <div>
        <Caption>Segment выключен</Caption>
        <Panel right={false} fields={1} switchers={0} segment={false} />
      </div>
    </div>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Search',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Search включён</Caption>
        <Panel right={false} fields={1} switchers={0} />
      </div>
      <div>
        <Caption>Search выключен</Caption>
        <Panel right={false} fields={1} switchers={0} search={false} />
      </div>
    </div>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Пара: поиск',
  render: () => <DocPair goodText="Поиск в FiltersActions над карточками и другим нетабличным контентом" badText="Поиск в FiltersActions над таблицей: для таблицы поиск внутри таблицы" good={<div>
          <Panel segment={false} fields={0} switchers={0} right={false} />
          <Cards />
        </div>} bad={<div>
          <Panel segment={false} fields={0} switchers={0} right={false} />
          <TableStub />
        </div>} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Custom Slot у сегментов',
  render: () => <Panel segmentSlot search={false} fields={1} switchers={0} right={false} />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Состояния поля поиска',
  render: () => <SearchStatesView />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'View блока фильтров',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Filter</Caption>
        <Panel segment={false} search={false} right={false} fields={2} withReset />
      </div>
      <div>
        <Caption>Button only</Caption>
        <Panel segment={false} search={false} right={false} filters="Button only" withReset />
      </div>
      <div>
        <Caption>Custom</Caption>
        <Panel segment={false} search={false} right={false} filters="Custom" />
      </div>
    </div>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Type: набор кнопок',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Filters+Reset</Caption>
        <Panel segment={false} search={false} right={false} fields={2} withReset />
      </div>
      <div>
        <Caption>Reset only</Caption>
        <Panel segment={false} search={false} right={false} fields={2} type="Reset only" />
      </div>
    </div>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'ResetBtn',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Кнопка видна</Caption>
        <Panel segment={false} search={false} right={false} fields={2} withReset resetOutline />
      </div>
      <div>
        <Caption>Кнопка скрыта, место под ней сохраняется (пунктир)</Caption>
        <Panel segment={false} search={false} right={false} fields={2} withReset reset={false} resetOutline />
      </div>
    </div>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Indicator',
  render: () => <div style={{
    display: 'flex',
    gap: s.x24,
    flexWrap: 'wrap'
  }}>
      <div>
        <Caption>Без индикатора</Caption>
        <MoreFilters />
      </div>
      <div>
        <Caption>С индикатором</Caption>
        <MoreFilters indicator />
      </div>
    </div>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Right Block',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Custom Slot, MoreBtn, Secondary 1 и AccentBtn</Caption>
        <Panel segment={false} search={false} fields={1} switchers={0} right={{
        slot: true,
        more: true,
        sec1: true,
        accent: true
      }} />
      </div>
      <div>
        <Caption>Только AccentBtn</Caption>
        <Panel segment={false} search={false} fields={1} switchers={0} right={{
        more: false,
        sec1: false,
        accent: true
      }} />
      </div>
      <div>
        <Caption>PoleznoZnat, Secondary 1 и AccentBtn</Caption>
        <Panel segment={false} search={false} fields={1} switchers={0} right={{
        know: true,
        more: false,
        sec1: true,
        accent: true
      }} />
      </div>
    </div>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Пара: кнопки справа',
  render: () => <DocPair goodText="Три точки, Secondary и акцентная кнопка: на экране не больше 3 кнопок" badText="Четыре видимые кнопки" good={<div style={{
    display: 'flex',
    gap: s.x8,
    justifyContent: 'flex-end'
  }}>
          <Right more sec1 accent />
        </div>} bad={<div style={{
    display: 'flex',
    gap: s.x8,
    justifyContent: 'flex-end',
    flexWrap: 'wrap'
  }}>
          <Right more={false} sec1 sec2 accent />
          <Button size="s" view="secondary">
            Удалить
          </Button>
        </div>} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Пара: свитчеры',
  render: () => <DocPair goodText="Не больше 2 Switcher-filter в блоке" badText="Три Switcher-filter на панели" good={<div style={{
    display: 'flex',
    gap: s.x8,
    flexWrap: 'wrap'
  }}>
          <Switcher label="Активные" />
          <Switcher label="Мои" />
          <MoreFilters />
        </div>} bad={<div style={{
    display: 'flex',
    gap: s.x8,
    flexWrap: 'wrap'
  }}>
          <Switcher label="Активные" />
          <Switcher label="Мои" />
          <Switcher label="Срочные" />
        </div>} />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Поле Multiple с чипом «Выбрано N»',
  render: () => <MultipleChipView />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Строка выбранных фильтров',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Группа с 2 тегами и (+N), длинный тег обрезан многоточием</Caption>
        <div style={{
        padding: s.x8,
        borderRadius: s.x8,
        backgroundColor: surfaceSolidCard
      }}>
          <Row />
        </div>
      </div>
      <div>
        <Caption>Строка не помещается: появляются стрелки прокрутки</Caption>
        <div style={{
        width: 420,
        maxWidth: '100%',
        padding: s.x8,
        borderRadius: s.x8,
        backgroundColor: surfaceSolidCard
      }}>
          <Row />
        </div>
      </div>
    </div>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Popover «Ещё фильтры»',
  render: () => <div style={{
    minHeight: 500
  }}>
      <MoreFilters open group fields={['Фильтр 1', 'Фильтр 2']} />
    </div>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Пара: что показываем в Popover',
  // в одну колонку: Popover шириной 360 px не помещается в половину колонки
  render: () => <div style={{
    maxWidth: 560
  }}>
    <DocPair goodText="В Popover только фильтры, спрятанные в кнопке «Ещё фильтры»" badText="В Popover повторяется фильтр «Блок», который уже виден на панели" good={<div style={{
      minHeight: 520
    }}>
          <div style={{
        display: 'flex',
        gap: s.x8
      }}>
            <Field name="Блок" />
            <MoreFilters open fields={['Брикс', 'Команда']} />
          </div>
        </div>} bad={<div style={{
      minHeight: 520
    }}>
          <div style={{
        display: 'flex',
        gap: s.x8
      }}>
            <Field name="Блок" />
            <MoreFilters open fields={['Блок', 'Брикс', 'Команда']} />
          </div>
        </div>} />
    </div>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Размер Popover',
  render: () => <div style={{
    minHeight: 500
  }}>
      <MoreFilters open fields={['Брикс']} />
    </div>
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Фильтры переезжают в Popover',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Широкая панель: три поля видны</Caption>
        <Panel width={860} segment={false} search={false} right={false} fields={3} switchers={0} />
      </div>
      <div>
        <Caption>Панель уже: два поля переехали в «Ещё фильтры», в одном из них выбрано значение, на кнопке индикатор</Caption>
        <Panel width={420} segment={false} search={false} right={false} fields={1} switchers={0} indicator />
      </div>
    </div>
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Пустое состояние страницы',
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>
      <PageTitle title="Затраты" breadcrumbs={{
      items: [{
        title: 'Главная',
        href: '#'
      }, {
        title: 'Отчёты',
        href: '#'
      }, {
        title: 'Затраты'
      }]
    }} />
      <Panel segment={false} fields={2} selected={3} switchers={0} right={{
      more: false,
      sec1: false,
      accent: true
    }} row />
      <EmptyState size="m" variant="not-found" title="Ничего не нашлось" subtitle="Попробуйте изменить или сбросить фильтры" buttons={[{
      type: 'button',
      props: {
        text: 'Сбросить фильтры',
        view: 'secondary'
      }
    }]} />
    </div>
}`,...$.parameters?.docs?.source}}}})))()}export{Ne as C,P as S,J as _,B as a,F as b,X as c,K as d,N as f,W as g,H as h,Ce as i,G as l,Z as m,V as n,U as o,Y as p,$ as r,q as s,Q as t,L as u,z as v,R as x,I as y};