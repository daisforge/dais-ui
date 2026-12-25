import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Ic as i,Lc as a,el as ee,tl as te}from"./vendor-DIr9kBUf.js";import{C as o,w as ne}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as re,Jr as s,Kn as c,Wn as ie,Yr as l,_n as ae,bn as oe,gn as se,ka as ce,qn as le,ti as ue,ui as de,xn as fe}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{w3 as pe}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as me}from"./icons-D_w98XEK.js";import{c as he,m as u}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as ge,t as _e}from"./EmptyState-C7ZO6oGe.js";import{n as ve,t as ye}from"./Select-9Reinamr.js";import{n as be,t as d}from"./AnalyticalWidget-B3EG_dKI.js";import{i as xe,r as Se}from"./DatePicker-DB7RebEv.js";import{n as Ce,t as we}from"./GridDND-B1PcigjY.js";import{n as Te,t as f}from"./DocPair-mLINfgkj.js";import{a as Ee,i as De,n as Oe,r as ke}from"./ScreenSwitch-wibnld3Q.js";import{n as Ae,t as je}from"./EdgeMeasure-CnkrPZSp.js";import{n as Me,t as Ne}from"./emptyStateImages-CzhRxSnd.js";var Pe=t({Adaptive:()=>$,Composition:()=>O,CustomSlot:()=>R,FilterButtonExample:()=>W,FixFilters:()=>z,Info:()=>H,Kebab:()=>G,LoadError:()=>Q,NoData:()=>Z,PairFilters:()=>Y,PairKebab:()=>J,PairLoading:()=>X,Playground:()=>D,Redirect:()=>U,RightActionsType:()=>K,Sizes:()=>I,SpacingLive:()=>F,States:()=>L,SubTitle:()=>B,TextAfter:()=>V,__namedExportsOrder:()=>Ze,default:()=>Fe}),p,m,Fe,Ie,Le,h,Re,ze,g,_,v,y,Be,b,x,Ve,S,C,w,T,E,D,O,k,A,j,M,N,P,He,Ue,F,I,We,Ge,Ke,L,R,qe,z,B,V,H,U,W,G,K,Je,q,J,Y,Ye,X,Z,Q,Xe,$,Ze;function Qe(){return(Qe=e((()=>{be(),re(),xe(),ge(),Ce(),le(),te(),ve(),a(),ae(),fe(),de(),he(),me(),ne(),p=n(),Te(),De(),Ae(),Me(),m=r(),Fe={title:`Layout Organisms/AnalyticalWidget/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}},msw:{handlers:Ne}}},Ie={s:296,m:608,l:608},Le={s:248,m:248,l:512},h=`aw-doc-info-shown`,Re=()=>(0,m.jsx)(`style`,{children:`.${h} .analytical-widget__header-actions { opacity: 1 !important; }`}),ze={boxSizing:`border-box`,display:`flex`,alignItems:`center`,justifyContent:`center`,borderRadius:u.x2,border:`1px dashed ${o.surfaceInfo}`,color:o.surfaceInfo,backgroundColor:o.surfaceAccentMinor,whiteSpace:`nowrap`},g=({children:e,height:t})=>(0,m.jsx)(`div`,{style:{...ze,height:t??`100%`,padding:t?`0 8px`:0},children:(0,m.jsx)(s,{children:e})}),_=({value:e=`12 234,34`,delta:t=`-121 234,12 млрд`})=>(0,m.jsxs)(`div`,{style:{height:`100%`,display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,gap:u.x2},children:[(0,m.jsxs)(`div`,{style:{display:`flex`,alignItems:`baseline`,gap:u.x2,whiteSpace:`nowrap`},children:[(0,m.jsx)(ue,{children:e}),(0,m.jsx)(s,{children:`млрд`})]}),(0,m.jsxs)(`div`,{style:{display:`flex`,gap:u.x2,whiteSpace:`nowrap`},children:[(0,m.jsx)(l,{style:{color:o.textSecondary},children:`vs БП 2026`}),(0,m.jsx)(l,{children:t})]})]}),v=[{label:`Месяц`,value:`month`},{label:`Квартал`,value:`quarter`},{label:`Год`,value:`year`}],y=()=>(0,m.jsx)(ee,{defaultSelected:[`month`],children:(0,m.jsx)(ie,{hasBackground:!0,size:`xs`,children:v.map(({value:e,label:t})=>(0,m.jsx)(c,{value:e,label:t,size:`xs`,view:`primary`},e))})}),Be=()=>{let[e,t]=(0,p.useState)(`month`);return(0,m.jsx)(ye,{size:`xs`,value:e,onChange:e=>t(e),items:v})},b=()=>{let[e,t]=(0,p.useState)(0);return(0,m.jsx)(oe,{size:`xs`,children:v.map(({label:n},r)=>(0,m.jsx)(se,{size:`xs`,selected:r===e,onClick:()=>t(r),children:n},n))})},x=({type:e})=>e===`Select`?(0,m.jsx)(Be,{}):e===`DatePicker`?(0,m.jsx)(Se,{size:`xs`,placeholder:`ДД.ММ.ГГГГ`,style:{width:140}}):e===`Custom block`?(0,m.jsx)(g,{height:24,children:`Custom block`}):(0,m.jsx)(y,{}),Ve=[{label:`Затраты на вендоров`,value:`vendors`},{label:`Затраты на персонал`,value:`staff`}],S=({applied:e=!1})=>(0,m.jsx)(d.FilterIconButton,{redSquare:e,dropdownProps:{items:Ve}}),C=[{label:`Удалить виджет`,value:`remove`,contentLeft:(0,m.jsx)(pe,{size:`xs`,color:`inherit`})}],w=({size:e=`s`,width:t,title:n=`Бюджет`,subtitle:r=`ПГК 2026`,badge:i,info:a=!1,infoOpened:ee=!1,link:te=!1,right:o,kebab:ne=!0,kebabItems:re=C,kebabOpened:s=!1,chips:c,middle:ie,content:l})=>(0,m.jsxs)(`div`,{className:a?h:void 0,style:{position:`relative`,width:t??Ie[e],height:Le[e],flex:`none`},children:[(0,m.jsx)(d,{size:e,headerSlot:(0,m.jsx)(d.Header,{title:n,subtitle:r,badge:i,infoTooltipText:a?`Информация о виджете`:void 0,infoTooltipProps:ee?{opened:!0,trigger:`none`}:void 0,titleLinkProps:te?{href:`#`,onClick:e=>e.preventDefault()}:void 0,rightSlot:o}),topSlot:c?(0,m.jsx)(d.Chips,{opened:c.length>0,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:c.map(e=>({text:e,view:`default`,hasClear:!1,key:e}))}):void 0,middleSlot:ie,contentSlot:l??(0,m.jsx)(_,{})}),ne?(0,m.jsx)(d.DotsIconButton,{absolute:!0,className:`aw-doc-kebab`,dropdownProps:{items:re,alwaysOpened:s}}):null]}),T=({children:e,gap:t=u.x8,paddingTop:n})=>(0,m.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:t,padding:u.x8,paddingTop:n??u.x8,borderRadius:u.x8,backgroundColor:o.surfaceSolidPrimary},children:[(0,m.jsx)(Re,{}),e]}),E=({caption:e,children:t})=>(0,m.jsxs)(`div`,{children:[(0,m.jsx)(s,{style:{marginBottom:u.x4},children:e}),t]}),D={decorators:[Ee],name:`Живая настройка`,args:{...Oe,Size:`s`,subTitle:!0,"Text after":!1,Info:!0,Redirect:!1,"Right block":!0,"Filter button":!1,Kebab:!0,"Right actions":!1,Type:`Segment`,Filters:!1},argTypes:{...ke,Size:{control:`inline-radio`,options:[`s`,`m`,`l`],description:`Размер виджета`},subTitle:{control:`boolean`,description:`Подзаголовок: за какой период данные`},"Text after":{control:`boolean`,description:`Подпись справа от заголовка`},Info:{control:`boolean`,description:`Кнопка информации о виджете`},Redirect:{control:`boolean`,description:`Заголовок становится ссылкой на полные данные`},"Right block":{control:`boolean`,description:`Правый блок шапки с кнопками: Action row`},"Filter button":{control:`boolean`,description:`Кнопка фильтра, только в M и L`,if:{arg:`Size`,neq:`s`}},Kebab:{control:`boolean`,description:`Кнопка дополнительных действий`,if:{arg:`Right block`,truthy:!0}},"Right actions":{control:`boolean`,description:`Блок управления справа в шапке, только в M и L`,if:{arg:`Size`,neq:`s`}},Type:{control:`select`,options:[`Segment`,`Select`,`DatePicker`,`Custom block`],description:`Компонент в Right actions`,if:{arg:`Right actions`,truthy:!0}},Filters:{control:`boolean`,description:`Применены индивидуальные фильтры: чипы под текстовым блоком`}},render:e=>{let t=e[`Right block`],n=t&&e.Size!==`s`,r=n&&e[`Right actions`]?(0,m.jsx)(x,{type:e.Type}):null,i=n&&e[`Filter button`]?(0,m.jsx)(S,{applied:e.Filters}):null;return(0,m.jsx)(T,{children:(0,m.jsx)(w,{size:e.Size,subtitle:e.subTitle?`ПГК 2026`:void 0,badge:e[`Text after`]?`TA`:void 0,info:e.Info,link:e.Redirect,right:r||i?(0,m.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:u.x4},children:[r,i]}):void 0,kebab:t&&e.Kebab,chips:e.Filters?[`Затраты на вендоров`]:[],middle:e.Size===`l`?(0,m.jsx)(b,{}):void 0},e.Size)})}},O={name:`Состав`,render:()=>(0,m.jsx)(T,{children:(0,m.jsx)(w,{title:`Title`,subtitle:`Subtitle`,chips:[`filter 1`,`filter 2`],content:(0,m.jsx)(g,{children:`Custom slot`})})})},k=`.analytical-widget`,A=`.analytical-widget__header`,j=`${A} > div:first-child`,M=`${j} > div:first-child`,N=`.aw-doc-kebab`,P=`.analytical-widget__top-slot .chip-item`,He=[{a:k,ae:`top`,b:A,be:`top`},{a:k,ae:`left`,b:A,be:`left`},{a:M,ae:`bottom`,b:`${j} > :nth-child(2)`,be:`top`},{a:`${M} > :nth-child(1)`,ae:`right`,b:`${M} > :nth-child(2)`,be:`left`},{a:`${M} > :nth-child(2)`,ae:`right`,b:`.analytical-widget__header-actions`,be:`left`},{a:A,ae:`bottom`,b:P,be:`top`},{a:P,ae:`right`,b:`${P} + .chip-item`,be:`left`},{a:P,ae:`bottom`,b:`.analytical-widget__content`,be:`top`},{a:`.analytical-widget__content`,ae:`bottom`,b:k,be:`bottom`},{a:k,ae:`top`,b:N,be:`top`},{a:N,ae:`right`,b:k,be:`right`}],Ue=[{a:k,ae:`top`,b:N,be:`top`},{a:j,ae:`right`,b:`${A} > :nth-child(2)`,be:`left`},{a:`${A} > :nth-child(2)`,ae:`right`,b:A,be:`right`},{a:N,ae:`top`,b:N,be:`bottom`,aside:!0}],F={name:`Живой замер отступов`,render:()=>(0,m.jsxs)(T,{gap:u.x16,children:[(0,m.jsx)(E,{caption:`Размер S`,children:(0,m.jsx)(je,{gaps:He,children:(0,m.jsx)(w,{badge:`TA`,info:!0,chips:[`filter 1`,`filter 2`]})})}),(0,m.jsx)(E,{caption:`Размер M с Right actions`,children:(0,m.jsx)(je,{gaps:Ue,children:(0,m.jsx)(w,{size:`m`,right:(0,m.jsx)(y,{})})})})]})},I={name:`Размеры S, M и L`,render:()=>(0,m.jsxs)(T,{children:[(0,m.jsx)(E,{caption:`S`,children:(0,m.jsx)(w,{size:`s`})}),(0,m.jsx)(E,{caption:`M`,children:(0,m.jsx)(w,{size:`m`})}),(0,m.jsx)(E,{caption:`L, табы под шапкой`,children:(0,m.jsx)(w,{size:`l`,middle:(0,m.jsx)(b,{})})})]})},We=[{id:`budget`,type:`s`},{id:`staff`,type:`s`},{id:`costs`,type:`m`}],Ge={budget:`Бюджет`,staff:`Численность`,costs:`Затраты`},Ke=()=>{let e=(0,p.useCallback)(e=>(0,m.jsx)(we.ItemWrapper,{item:e,children:(0,m.jsx)(d,{size:e.type,$css:{height:`100%`,width:`100% !important`},headerSlot:(0,m.jsx)(d.Header,{title:Ge[e.id],subtitle:`ПГК 2026`}),contentSlot:(0,m.jsx)(_,{})})}),[]);return(0,m.jsx)(`div`,{style:{width:`100%`,borderRadius:u.x8,backgroundColor:o.surfaceSolidPrimary},children:(0,m.jsx)(we,{items:We,isDraggable:!0,compactType:`horizontal`,containerStyle:{minHeight:0},children:e})})},L={name:`Состояния`,render:()=>(0,m.jsxs)(`div`,{style:{display:`grid`,gap:u.x16},children:[(0,m.jsxs)(T,{children:[(0,m.jsx)(E,{caption:`Default`,children:(0,m.jsx)(w,{})}),(0,m.jsx)(E,{caption:`Hover: рядом с заголовком видна кнопка Info`,children:(0,m.jsx)(w,{info:!0})})]}),(0,m.jsx)(E,{caption:`Dragging: перетащите виджет мышью в другую ячейку сетки`,children:(0,m.jsx)(Ke,{})})]})},R={name:`Custom slot с числовыми данными`,render:()=>(0,m.jsx)(T,{children:(0,m.jsx)(w,{})})},qe=()=>{let[e,t]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:u.x8,justifyItems:`start`},children:[(0,m.jsx)(ce,{size:`s`,view:`secondary`,onClick:()=>t(e=>!e),children:e?`Сбросить фильтр`:`Применить фильтр`}),(0,m.jsx)(T,{children:(0,m.jsx)(w,{chips:e?[`Затраты на вендоров`]:[]})})]})},z={name:`Строка чипов после применения фильтра`,render:()=>(0,m.jsx)(qe,{})},B={name:`subTitle`,render:()=>(0,m.jsxs)(T,{children:[(0,m.jsx)(E,{caption:`С подзаголовком`,children:(0,m.jsx)(w,{})}),(0,m.jsx)(E,{caption:`Без подзаголовка`,children:(0,m.jsx)(w,{subtitle:null})}),(0,m.jsx)(E,{caption:`Длинный: наведите, чтобы увидеть целиком`,children:(0,m.jsx)(w,{subtitle:`Плановые затраты на развитие цифровых сервисов, ПГК 2026`})})]})},V={name:`Text after`,render:()=>(0,m.jsxs)(T,{children:[(0,m.jsx)(E,{caption:`С подписью Text after`,children:(0,m.jsx)(w,{badge:`TA`})}),(0,m.jsx)(E,{caption:`Без подписи`,children:(0,m.jsx)(w,{})})]})},H={name:`Info`,render:()=>(0,m.jsx)(T,{paddingTop:56,children:(0,m.jsx)(w,{info:!0,infoOpened:!0})})},U={name:`Redirect`,render:()=>(0,m.jsx)(T,{children:(0,m.jsx)(E,{caption:`Наведите на заголовок: это ссылка`,children:(0,m.jsx)(w,{link:!0})})})},W={name:`Filter button`,render:()=>(0,m.jsxs)(T,{children:[(0,m.jsx)(E,{caption:`Фильтры не применены`,children:(0,m.jsx)(w,{size:`m`,width:448,right:(0,m.jsx)(S,{})})}),(0,m.jsx)(E,{caption:`Фильтры применены: красный индикатор`,children:(0,m.jsx)(w,{size:`m`,width:448,right:(0,m.jsx)(S,{applied:!0}),chips:[`Затраты на вендоров`]})})]})},G={name:`Kebab`,render:()=>(0,m.jsx)(T,{children:(0,m.jsx)(E,{caption:`Нажмите на кнопку Kebab`,children:(0,m.jsx)(w,{})})})},K={name:`Right actions: Type`,render:()=>(0,m.jsx)(T,{children:[`Segment`,`Select`,`DatePicker`,`Custom block`].map(e=>(0,m.jsx)(E,{caption:e,children:(0,m.jsx)(w,{size:`m`,width:448,right:(0,m.jsx)(x,{type:e})})},e))})},Je=[...C,{label:`Выгрузить в Excel`,value:`excel`},{label:`Настроить уведомления`,value:`notify`}],q=({children:e})=>(0,m.jsx)(`div`,{style:{paddingTop:160},children:e}),J={name:`Пара: меню Kebab`,render:()=>(0,m.jsx)(f,{goodText:`В Kebab общее действие для всех виджетов: «Удалить виджет»`,badText:`Свои пункты в Kebab для одного виджета`,good:(0,m.jsx)(q,{children:(0,m.jsx)(w,{kebabOpened:!0})}),bad:(0,m.jsx)(q,{children:(0,m.jsx)(w,{kebabOpened:!0,kebabItems:Je})})})},Y={name:`Пара: количество фильтров`,render:()=>(0,m.jsx)(f,{goodText:`Не больше 2 индивидуальных фильтров`,badText:`3 индивидуальных фильтра на виджете`,good:(0,m.jsx)(w,{chips:[`filter 1`,`filter 2`]}),bad:(0,m.jsx)(w,{chips:[`filter 1`,`filter 2`,`filter 3`]})})},Ye=()=>(0,m.jsxs)(`div`,{style:{height:`100%`,display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,gap:u.x4},children:[(0,m.jsx)(i,{width:207,height:52,roundness:8}),(0,m.jsx)(i,{width:`100%`,height:28,roundness:8})]}),X={name:`Пара: загрузка`,render:()=>(0,m.jsx)(f,{goodText:`Во время загрузки видны Title и скелетон`,badText:`Subtitle виден до того, как пришли данные`,good:(0,m.jsx)(w,{subtitle:null,content:(0,m.jsx)(Ye,{})}),bad:(0,m.jsx)(w,{content:(0,m.jsx)(Ye,{})})})},Z={name:`Нет данных`,render:()=>(0,m.jsx)(T,{children:(0,m.jsx)(w,{content:(0,m.jsx)(_e,{size:`s`,title:`Нет данных`,centered:!0})})})},Q={name:`Не удалось загрузить`,render:()=>(0,m.jsx)(T,{children:(0,m.jsx)(w,{content:(0,m.jsx)(_e,{size:`s`,title:`Не удалось загрузить`,centered:!0,buttons:[{type:`link`,props:{children:`Обновить`}}]})})})},Xe=[{width:296,value:`12 234,34`,delta:`-121 234,12 млрд`},{width:266,value:`12 234`,delta:`-121 234 … млрд`},{width:216,value:`12 …`,delta:`-12 … млрд`}],$={name:`Адаптив`,render:()=>(0,m.jsx)(T,{children:Xe.map(({width:e,value:t,delta:n})=>(0,m.jsx)(E,{caption:`${e} px`,children:(0,m.jsx)(w,{width:e,chips:[`Затраты на вендоров`],content:(0,m.jsx)(_,{value:t,delta:n})})},e))})},Ze=[`Playground`,`Composition`,`SpacingLive`,`Sizes`,`States`,`CustomSlot`,`FixFilters`,`SubTitle`,`TextAfter`,`Info`,`Redirect`,`FilterButtonExample`,`Kebab`,`RightActionsType`,`PairKebab`,`PairFilters`,`PairLoading`,`NoData`,`LoadError`,`Adaptive`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  decorators: [withScreen],
  name: 'Живая настройка',
  args: {
    ...SCREEN_ARGS,
    Size: 's',
    subTitle: true,
    'Text after': false,
    Info: true,
    Redirect: false,
    'Right block': true,
    'Filter button': false,
    Kebab: true,
    'Right actions': false,
    Type: 'Segment',
    Filters: false
  },
  argTypes: {
    ...SCREEN_ARG_TYPES,
    Size: {
      control: 'inline-radio',
      options: ['s', 'm', 'l'],
      description: 'Размер виджета'
    },
    subTitle: {
      control: 'boolean',
      description: 'Подзаголовок: за какой период данные'
    },
    'Text after': {
      control: 'boolean',
      description: 'Подпись справа от заголовка'
    },
    Info: {
      control: 'boolean',
      description: 'Кнопка информации о виджете'
    },
    Redirect: {
      control: 'boolean',
      description: 'Заголовок становится ссылкой на полные данные'
    },
    'Right block': {
      control: 'boolean',
      description: 'Правый блок шапки с кнопками: Action row'
    },
    'Filter button': {
      control: 'boolean',
      description: 'Кнопка фильтра, только в M и L',
      if: {
        arg: 'Size',
        neq: 's'
      }
    },
    Kebab: {
      control: 'boolean',
      description: 'Кнопка дополнительных действий',
      if: {
        arg: 'Right block',
        truthy: true
      }
    },
    'Right actions': {
      control: 'boolean',
      description: 'Блок управления справа в шапке, только в M и L',
      if: {
        arg: 'Size',
        neq: 's'
      }
    },
    Type: {
      control: 'select',
      options: ['Segment', 'Select', 'DatePicker', 'Custom block'],
      description: 'Компонент в Right actions',
      if: {
        arg: 'Right actions',
        truthy: true
      }
    },
    Filters: {
      control: 'boolean',
      description: 'Применены индивидуальные фильтры: чипы под текстовым блоком'
    }
  },
  render: args => {
    const block = args['Right block'];
    // В размере S справа в шапке может быть только Kebab
    const wide = block && args.Size !== 's';
    const actions = wide && args['Right actions'] ? <RightActions type={args.Type} /> : null;
    const filter = wide && args['Filter button'] ? <FilterButton applied={args.Filters} /> : null;
    return <Stage>
        <Widget key={args.Size} size={args.Size} subtitle={args.subTitle ? 'ПГК 2026' : undefined} badge={args['Text after'] ? 'TA' : undefined} info={args.Info} link={args.Redirect} right={actions || filter ? <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: s.x4
      }}>
                {actions}
                {filter}
              </div> : undefined} kebab={block && args.Kebab} chips={args.Filters ? ['Затраты на вендоров'] : []} middle={args.Size === 'l' ? <PeriodTabs /> : undefined} />
      </Stage>;
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Состав',
  render: () => <Stage>
      <Widget title="Title" subtitle="Subtitle" chips={['filter 1', 'filter 2']} content={<SlotStub>Custom slot</SlotStub>} />
    </Stage>
}`,...O.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Живой замер отступов',
  render: () => <Stage gap={s.x16}>
      <Captioned caption="Размер S">
        <EdgeMeasure gaps={GAPS_PLAIN}>
          <Widget badge="TA" info chips={['filter 1', 'filter 2']} />
        </EdgeMeasure>
      </Captioned>
      <Captioned caption="Размер M с Right actions">
        <EdgeMeasure gaps={GAPS_RIGHT}>
          <Widget size="m" right={<Segments />} />
        </EdgeMeasure>
      </Captioned>
    </Stage>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Размеры S, M и L',
  render: () => <Stage>
      <Captioned caption="S">
        <Widget size="s" />
      </Captioned>
      <Captioned caption="M">
        <Widget size="m" />
      </Captioned>
      <Captioned caption="L, табы под шапкой">
        <Widget size="l" middle={<PeriodTabs />} />
      </Captioned>
    </Stage>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Состояния',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <Stage>
        <Captioned caption="Default">
          <Widget />
        </Captioned>
        <Captioned caption="Hover: рядом с заголовком видна кнопка Info">
          <Widget info />
        </Captioned>
      </Stage>
      <Captioned caption="Dragging: перетащите виджет мышью в другую ячейку сетки">
        <DragGrid />
      </Captioned>
    </div>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Custom slot с числовыми данными',
  render: () => <Stage>
      <Widget />
    </Stage>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Строка чипов после применения фильтра',
  render: () => <FixFiltersDemo />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'subTitle',
  render: () => <Stage>
      <Captioned caption="С подзаголовком">
        <Widget />
      </Captioned>
      <Captioned caption="Без подзаголовка">
        <Widget subtitle={null} />
      </Captioned>
      <Captioned caption="Длинный: наведите, чтобы увидеть целиком">
        <Widget subtitle="Плановые затраты на развитие цифровых сервисов, ПГК 2026" />
      </Captioned>
    </Stage>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Text after',
  render: () => <Stage>
      <Captioned caption="С подписью Text after">
        <Widget badge="TA" />
      </Captioned>
      <Captioned caption="Без подписи">
        <Widget />
      </Captioned>
    </Stage>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Info',
  render: () => <Stage paddingTop={56}>
      <Widget info infoOpened />
    </Stage>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Redirect',
  render: () => <Stage>
      <Captioned caption="Наведите на заголовок: это ссылка">
        <Widget link />
      </Captioned>
    </Stage>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Filter button',
  render: () => <Stage>
      <Captioned caption="Фильтры не применены">
        <Widget size="m" width={448} right={<FilterButton />} />
      </Captioned>
      <Captioned caption="Фильтры применены: красный индикатор">
        <Widget size="m" width={448} right={<FilterButton applied />} chips={['Затраты на вендоров']} />
      </Captioned>
    </Stage>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Kebab',
  render: () => <Stage>
      <Captioned caption="Нажмите на кнопку Kebab">
        <Widget />
      </Captioned>
    </Stage>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Right actions: Type',
  render: () => <Stage>
      {(['Segment', 'Select', 'DatePicker', 'Custom block'] as RightType[]).map(type => <Captioned key={type} caption={type}>
          <Widget size="m" width={448} right={<RightActions type={type} />} />
        </Captioned>)}
    </Stage>
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Пара: меню Kebab',
  render: () => <DocPair goodText="В Kebab общее действие для всех виджетов: «Удалить виджет»" badText="Свои пункты в Kebab для одного виджета" good={<MenuRoom>
          <Widget kebabOpened />
        </MenuRoom>} bad={<MenuRoom>
          <Widget kebabOpened kebabItems={OWN_KEBAB_ITEMS} />
        </MenuRoom>} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Пара: количество фильтров',
  render: () => <DocPair goodText="Не больше 2 индивидуальных фильтров" badText="3 индивидуальных фильтра на виджете" good={<Widget chips={['filter 1', 'filter 2']} />} bad={<Widget chips={['filter 1', 'filter 2', 'filter 3']} />} />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Пара: загрузка',
  render: () => <DocPair goodText="Во время загрузки видны Title и скелетон" badText="Subtitle виден до того, как пришли данные" good={<Widget subtitle={null} content={<LoadingSkeleton />} />} bad={<Widget content={<LoadingSkeleton />} />} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  render: () => <Stage>
      <Widget content={<EmptyState size="s" title="Нет данных" centered />} />
    </Stage>
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Не удалось загрузить',
  render: () => <Stage>
      <Widget content={<EmptyState size="s" title="Не удалось загрузить" centered buttons={[{
      type: 'link',
      props: {
        children: 'Обновить'
      }
    }]} />} />
    </Stage>
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Адаптив',
  render: () => <Stage>
      {ADAPTIVE.map(({
      width,
      value,
      delta
    }) => <Captioned key={width} caption={\`\${width} px\`}>
          <Widget width={width} chips={['Затраты на вендоров']} content={<Numbers value={value} delta={delta} />} />
        </Captioned>)}
    </Stage>
}`,...$.parameters?.docs?.source}}}})))()}export{Qe as S,I as _,W as a,B as b,G as c,Y as d,J as f,K as g,U as h,R as i,Q as l,D as m,Pe as n,z as o,X as p,O as r,H as s,$ as t,Z as u,F as v,V as x,L as y};