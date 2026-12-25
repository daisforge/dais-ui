import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,w as a}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as o,Br as s,Jr as c,Na as ee,Pa as te,Vr as ne,ka as l,ui as u}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{_P as d,xy as f}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as p}from"./icons-D_w98XEK.js";import{c as m,m as h}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as g,t as _}from"./DocPair-mLINfgkj.js";import{a as v,i as re,n as ie,r as ae}from"./ScreenSwitch-wibnld3Q.js";import{i as oe,n as se,r as y,t as b}from"./BlockTitle-1e4PhiSM.js";import{n as ce,t as x}from"./PageTitle-co2jsLUb.js";var le=t({Back:()=>P,CustomSlot:()=>M,Description:()=>I,LIcon:()=>L,Overview:()=>j,PairButtons:()=>Y,PairDescription:()=>Z,PairTitleSize:()=>X,Playground:()=>B,RContent:()=>R,RightBlock:()=>N,SpacingLive:()=>K,TitleCustomSlot:()=>z,TitleSize:()=>F,__namedExportsOrder:()=>Q,default:()=>w}),S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),se(),oe(),o(),ne(),ce(),g(),re(),u(),m(),p(),a(),S=n(),C=r(),w={title:`Layout Organisms/BlockTitle/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},T={padding:h.x4,borderRadius:h.x2,border:`1px dashed ${i.surfaceInfo}`,color:i.surfaceInfo,backgroundColor:i.surfaceAccentMinor},E=({children:e})=>(0,C.jsx)(`div`,{style:T,children:(0,C.jsx)(c,{children:e})}),D=({buttonSize:e,actionIconSize:t})=>(0,C.jsxs)(`div`,{style:{display:`flex`,gap:h.x4},children:[(0,C.jsx)(s,{size:e,view:`secondary`,children:(0,C.jsx)(d,{size:t,color:`inherit`})}),(0,C.jsx)(l,{size:e,view:`secondary`,children:`Label`}),(0,C.jsx)(l,{size:e,view:`accent`,children:`Label`})]}),O=({titleIconSize:e})=>(0,C.jsx)(f,{size:e}),k=({titleBadgeSize:e})=>(0,C.jsx)(ee,{size:e,view:`default`,text:`Label`}),A=()=>void 0,j={name:`Общий вид`,render:()=>(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,description:`Description`,onBackButtonClick:A,titleRightSlot:k,rightSlot:D})},M={name:`Custom Slot`,render:()=>(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,topSlot:(0,C.jsx)(E,{children:`Custom Slot`})})},N={name:`Right Block`,render:()=>(0,C.jsxs)(`div`,{style:{display:`grid`,gap:h.x12},children:[(0,C.jsx)(b,{title:`Group Button`,titleSize:`H4`,rightSlot:D}),(0,C.jsx)(b,{title:`Custom Slot`,titleSize:`H4`,rightSlot:(0,C.jsx)(E,{children:`Custom Slot`})})]})},P={name:`Back`,render:()=>(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,onBackButtonClick:A})},F={name:`TitleSize`,render:()=>(0,C.jsx)(`div`,{style:{display:`grid`,gap:h.x12},children:[`H3`,`H4`,`H5`].map(e=>(0,C.jsx)(b,{title:e,titleSize:e,titleLeftSlot:O,titleRightSlot:k},e))})},I={name:`Description`,render:()=>(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,description:`Описание под заголовком, рекомендуем не более двух строк`})},L={name:`L Icon`,render:()=>(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,titleLeftSlot:O})},R={name:`R Content`,render:()=>(0,C.jsxs)(`div`,{style:{display:`grid`,gap:h.x12},children:[(0,C.jsx)(b,{title:`Icon`,titleSize:`H4`,titleRightSlot:O}),(0,C.jsx)(b,{title:`Badge`,titleSize:`H4`,titleRightSlot:k})]})},z={name:`TitleCustomSlot`,render:()=>(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,titleRightSlot:(0,C.jsx)(E,{children:`Custom Slot`})})},B={decorators:[v],name:`Живая настройка`,args:{...ie,"Custom Slot":!1,"Right Block":!0,Type:`Group Button`,Back:!1,TitleSize:`H4`,Text:`Title`,Description:!0,"L Icon":!1,"R Content":!0,Content:`Badge`,TitleCustomSlot:!1},argTypes:{...ae,"Custom Slot":{control:`boolean`,description:`Слот над Title`},"Right Block":{control:`boolean`,description:`Блок справа`},Type:{control:`inline-radio`,options:[`Group Button`,`Custom Slot`],description:`Содержимое Right Block`,if:{arg:`Right Block`,truthy:!0}},Back:{control:`boolean`,description:`Кнопка «Назад»`},TitleSize:{control:`inline-radio`,options:[`H3`,`H4`,`H5`],description:`Размер заголовка`},Text:{control:`text`,description:`Значение заголовка`},Description:{control:`boolean`,description:`Описание под заголовком`},"L Icon":{control:`boolean`,description:`Иконка слева`},"R Content":{control:`boolean`,description:`Контент справа`},Content:{control:`inline-radio`,options:[`Icon`,`Badge`],description:`Содержимое R Content`,if:{arg:`R Content`,truthy:!0}},TitleCustomSlot:{control:`boolean`,description:`Custom Slot справа от Title`}},render:e=>{let t=e.Content===`Icon`?O:k;return(0,C.jsx)(b,{title:e.Text,titleSize:e.TitleSize,description:e.Description?`Description`:void 0,onBackButtonClick:e.Back?A:void 0,topSlot:e[`Custom Slot`]?(0,C.jsx)(E,{children:`Custom Slot`}):null,titleLeftSlot:e[`L Icon`]?O:null,titleRightSlot:n=>(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:h.x4},children:[e[`R Content`]?t(n):null,e.TitleCustomSlot?(0,C.jsx)(E,{children:`Custom Slot`}):null]}),rightSlot:e[`Right Block`]?e.Type===`Group Button`?D:(0,C.jsx)(E,{children:`Custom Slot`}):null})}},V=`rgba(124, 58, 237, 0.14)`,H=`rgb(124, 58, 237)`,U=`rgb(225, 45, 45)`,W=({children:e,color:t,style:n})=>(0,C.jsx)(`span`,{style:{position:`absolute`,padding:`0 4px`,borderRadius:4,font:`500 11px/16px sans-serif`,color:`#fff`,backgroundColor:t,transform:`translate(-50%, -50%)`,...n},children:e}),G=()=>{let e=(0,S.useRef)(null),[t,n]=(0,S.useState)();return(0,S.useLayoutEffect)(()=>{let t=e.current,r=t?.querySelector(`.${y.title}`),i=t?.querySelector(`.${y.description}`);if(!t||!r||!i)return;let a=t.getBoundingClientRect(),o=r.getBoundingClientRect(),s=i.getBoundingClientRect(),c=document.createRange();c.selectNodeContents(i),n({left:s.left-a.left,top:o.bottom-a.top,width:c.getBoundingClientRect().width,value:Math.round(s.top-o.bottom)})},[]),(0,C.jsxs)(`div`,{ref:e,style:{position:`relative`,padding:16,backgroundColor:V},children:[(0,C.jsx)(`div`,{style:{backgroundColor:`var(--background-primary)`},children:(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,description:`Description`,rightSlot:D})}),(0,C.jsx)(`div`,{style:{height:72,marginTop:16,display:`grid`,placeItems:`center`,backgroundColor:i.surfaceAccentMinor,color:i.surfaceInfo},children:(0,C.jsx)(c,{children:`Content`})}),(0,C.jsx)(W,{color:H,style:{left:`50%`,top:8},children:`16`}),(0,C.jsx)(W,{color:H,style:{left:8,top:`calc(100% - 52px)`},children:`16`}),(0,C.jsx)(W,{color:H,style:{left:`calc(100% - 8px)`,top:`calc(100% - 52px)`},children:`16`}),(0,C.jsx)(W,{color:H,style:{left:`50%`,top:`calc(100% - 96px)`},children:`16`}),t?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{style:{position:`absolute`,left:t.left,top:t.top,width:t.width,height:t.value,backgroundColor:U,opacity:.45}}),(0,C.jsx)(W,{color:U,style:{left:t.left+t.width+16,top:t.top+t.value/2},children:t.value})]}):null]})},K={name:`Отступы на живом компоненте`,render:()=>(0,C.jsx)(G,{})},q=({buttonSize:e})=>(0,C.jsxs)(`div`,{style:{display:`flex`,gap:h.x4},children:[(0,C.jsx)(l,{size:e,view:`secondary`,children:`Label`}),(0,C.jsx)(l,{size:e,view:`accent`,children:`Label`})]}),J=()=>(0,C.jsx)(_,{goodText:`Кнопки только в Block Title, Page Title без кнопок`,badText:`Кнопки и в Page Title, и в Block Title`,good:(0,C.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,C.jsx)(x,{title:`Page Title`}),(0,C.jsx)(b,{title:`Block Title`,titleSize:`H4`,rightSlot:D})]}),bad:(0,C.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,C.jsx)(x,{title:`Page Title`,rightSlot:q}),(0,C.jsx)(b,{title:`Block Title`,titleSize:`H4`,rightSlot:D})]})}),Y={name:`Пара: кнопки`,render:()=>J()},X={name:`Пара: размер заголовка`,render:()=>(0,C.jsx)(_,{goodText:`Под Page Title заголовок второстепенный: H4 или H5`,badText:`Под Page Title заголовок H3`,good:(0,C.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,C.jsx)(x,{title:`Page Title`}),(0,C.jsx)(b,{title:`Block Title`,titleSize:`H4`})]}),bad:(0,C.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,C.jsx)(x,{title:`Page Title`}),(0,C.jsx)(b,{title:`Block Title`,titleSize:`H3`})]})})},Z={name:`Пара: описание`,render:()=>(0,C.jsx)(_,{goodText:`Описание не длиннее 2 строк`,badText:`Описание на 4 строки и больше`,good:(0,C.jsx)(`div`,{style:{maxWidth:300},children:(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,description:`Короткое описание блока, которое помещается в две строки`})}),bad:(0,C.jsx)(`div`,{style:{maxWidth:300},children:(0,C.jsx)(b,{title:`Title`,titleSize:`H4`,description:`Длинное описание блока, в котором пересказано всё содержимое ниже, перечислены условия, исключения и ещё несколько подробностей, которые лучше вынести в сам блок`})})})},Q=[`Overview`,`CustomSlot`,`RightBlock`,`Back`,`TitleSize`,`Description`,`LIcon`,`RContent`,`TitleCustomSlot`,`Playground`,`SpacingLive`,`PairButtons`,`PairTitleSize`,`PairDescription`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Общий вид',
  render: () => <BlockTitle title="Title" titleSize="H4" description="Description" onBackButtonClick={noop} titleRightSlot={badge} rightSlot={groupButton} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Custom Slot',
  render: () => <BlockTitle title="Title" titleSize="H4" topSlot={<SlotStub>Custom Slot</SlotStub>} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Right Block',
  render: () => <div style={{
    display: 'grid',
    gap: s.x12
  }}>
      <BlockTitle title="Group Button" titleSize="H4" rightSlot={groupButton} />
      <BlockTitle title="Custom Slot" titleSize="H4" rightSlot={<SlotStub>Custom Slot</SlotStub>} />
    </div>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Back',
  render: () => <BlockTitle title="Title" titleSize="H4" onBackButtonClick={noop} />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'TitleSize',
  render: () => <div style={{
    display: 'grid',
    gap: s.x12
  }}>
      {(['H3', 'H4', 'H5'] as const).map(size => <BlockTitle key={size} title={size} titleSize={size} titleLeftSlot={icon} titleRightSlot={badge} />)}
    </div>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Description',
  render: () => <BlockTitle title="Title" titleSize="H4" description="Описание под заголовком, рекомендуем не более двух строк" />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'L Icon',
  render: () => <BlockTitle title="Title" titleSize="H4" titleLeftSlot={icon} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'R Content',
  render: () => <div style={{
    display: 'grid',
    gap: s.x12
  }}>
      <BlockTitle title="Icon" titleSize="H4" titleRightSlot={icon} />
      <BlockTitle title="Badge" titleSize="H4" titleRightSlot={badge} />
    </div>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'TitleCustomSlot',
  render: () => <BlockTitle title="Title" titleSize="H4" titleRightSlot={<SlotStub>Custom Slot</SlotStub>} />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  decorators: [withScreen],
  name: 'Живая настройка',
  args: {
    ...SCREEN_ARGS,
    'Custom Slot': false,
    'Right Block': true,
    Type: 'Group Button',
    Back: false,
    TitleSize: 'H4',
    Text: 'Title',
    Description: true,
    'L Icon': false,
    'R Content': true,
    Content: 'Badge',
    TitleCustomSlot: false
  },
  argTypes: {
    ...SCREEN_ARG_TYPES,
    'Custom Slot': {
      control: 'boolean',
      description: 'Слот над Title'
    },
    'Right Block': {
      control: 'boolean',
      description: 'Блок справа'
    },
    Type: {
      control: 'inline-radio',
      options: ['Group Button', 'Custom Slot'],
      description: 'Содержимое Right Block',
      if: {
        arg: 'Right Block',
        truthy: true
      }
    },
    Back: {
      control: 'boolean',
      description: 'Кнопка «Назад»'
    },
    TitleSize: {
      control: 'inline-radio',
      options: ['H3', 'H4', 'H5'],
      description: 'Размер заголовка'
    },
    Text: {
      control: 'text',
      description: 'Значение заголовка'
    },
    Description: {
      control: 'boolean',
      description: 'Описание под заголовком'
    },
    'L Icon': {
      control: 'boolean',
      description: 'Иконка слева'
    },
    'R Content': {
      control: 'boolean',
      description: 'Контент справа'
    },
    Content: {
      control: 'inline-radio',
      options: ['Icon', 'Badge'],
      description: 'Содержимое R Content',
      if: {
        arg: 'R Content',
        truthy: true
      }
    },
    TitleCustomSlot: {
      control: 'boolean',
      description: 'Custom Slot справа от Title'
    }
  },
  render: args => {
    const rightContent = args.Content === 'Icon' ? icon : badge;
    return <BlockTitle title={args.Text} titleSize={args.TitleSize} description={args.Description ? 'Description' : undefined} onBackButtonClick={args.Back ? noop : undefined} topSlot={args['Custom Slot'] ? <SlotStub>Custom Slot</SlotStub> : null} titleLeftSlot={args['L Icon'] ? icon : null} titleRightSlot={(sizes: BlockTitleSlotSizesProps) => <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: s.x4
    }}>
            {args['R Content'] ? rightContent(sizes) : null}
            {args.TitleCustomSlot ? <SlotStub>Custom Slot</SlotStub> : null}
          </div>} rightSlot={
    // eslint-disable-next-line no-nested-ternary
    !args['Right Block'] ? null : args.Type === 'Group Button' ? groupButton : <SlotStub>Custom Slot</SlotStub>} />;
  }
}`,...B.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <SpacingMeasure />
}`,...K.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Пара: кнопки',
  render: () => pairButtons()
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Пара: размер заголовка',
  render: () => <DocPair goodText="Под Page Title заголовок второстепенный: H4 или H5" badText="Под Page Title заголовок H3" good={<div style={{
    display: 'grid',
    gap: 16
  }}>
          <PageTitle title="Page Title" />
          <BlockTitle title="Block Title" titleSize="H4" />
        </div>} bad={<div style={{
    display: 'grid',
    gap: 16
  }}>
          <PageTitle title="Page Title" />
          <BlockTitle title="Block Title" titleSize="H3" />
        </div>} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Пара: описание',
  render: () => <DocPair goodText="Описание не длиннее 2 строк" badText="Описание на 4 строки и больше" good={<div style={{
    maxWidth: 300
  }}>
          <BlockTitle title="Title" titleSize="H4" description="Короткое описание блока, которое помещается в две строки" />
        </div>} bad={<div style={{
    maxWidth: 300
  }}>
          <BlockTitle title="Title" titleSize="H4" description="Длинное описание блока, в котором пересказано всё содержимое ниже, перечислены условия, исключения и ещё несколько подробностей, которые лучше вынести в сам блок" />
        </div>} />
}`,...Z.parameters?.docs?.source}}}})))()}export{L as a,X as c,N as d,K as f,$ as h,I as i,B as l,F as m,le as n,Y as o,z as p,M as r,Z as s,P as t,R as u};