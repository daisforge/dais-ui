import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,w as a}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as o,Br as ee,Jr as s,Na as te,Pa as c,Vr as l,di as u,fi as d,ka as f,ui as ne}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{_P as re}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as ie}from"./icons-D_w98XEK.js";import{c as ae,m as p}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as oe,t as se}from"./DocPair-mLINfgkj.js";import{a as ce,i as m,n as le,r as ue}from"./ScreenSwitch-wibnld3Q.js";import{n as de,t as h}from"./ViewportFrame-DURgw__u.js";import{n as fe,t as g}from"./PageTitle-co2jsLUb.js";import{n as _,r as v,t as pe}from"./Measure-ciDwMCl7.js";import{i as me,r as he,t as y}from"./usefulKnowledgeStory-UYTtvJfu.js";var b=t({Adaptive:()=>z,AdaptiveFrame:()=>R,Back:()=>G,BreadCrumbs:()=>B,ButtonsException:()=>Y,ButtonsFour:()=>q,ButtonsThree:()=>K,CrumbsOrBack:()=>Z,CustomBlock:()=>W,Description:()=>V,LongTitle:()=>X,PairDots:()=>J,Playground:()=>P,RightBlock:()=>H,SpacingLive:()=>L,UsefulKnowledge:()=>U,__namedExportsOrder:()=>Q,default:()=>C}),x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{me(),c(),o(),d(),l(),fe(),ne(),ae(),ie(),a(),x=n(),oe(),v(),de(),m(),S=r(),C={title:`Layout Organisms/PageTitle/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},w={padding:p.x4,borderRadius:p.x2,border:`1px dashed ${i.surfaceInfo}`,color:i.surfaceInfo,backgroundColor:i.surfaceAccentMinor},T=({children:e})=>(0,S.jsx)(`div`,{style:w,children:(0,S.jsx)(s,{children:e})}),E=({children:e,gap:t=40})=>(0,S.jsx)(`div`,{style:{display:`grid`,gap:t},children:e}),D={items:[{title:`Главная`,href:`#`},{title:`Раздел`,href:`#`},{title:`Страница`}]},O=()=>void 0,k=({children:e})=>(0,S.jsx)(`div`,{style:{display:`flex`,gap:p.x4,alignItems:`flex-start`},children:e}),A=({buttonSize:e})=>(0,S.jsxs)(k,{children:[(0,S.jsx)(f,{size:e,view:`secondary`,children:`Действие 2`}),(0,S.jsx)(f,{size:e,view:`accent`,children:`Главное действие`})]}),j=e=>({buttonSize:t})=>(0,S.jsx)(y,{children:(0,S.jsxs)(k,{children:[(0,S.jsx)(g.UsefulKnowledgeButton,{contentId:he,size:t,marginRight:8}),e({buttonSize:t})]})}),M=(0,S.jsx)(te,{size:`l`,view:`accent`,text:`Label`}),N=({size:e,actions:t})=>{let n=(0,x.useRef)(null),[r,i]=(0,x.useState)(!1);return(0,x.useEffect)(()=>{let e=n.current;if(!e)return;let t=new IntersectionObserver(([e])=>{e?.isIntersecting&&(i(!0),t.disconnect())},{rootMargin:`0px 0px -20% 0px`});return t.observe(e),()=>t.disconnect()},[]),(0,S.jsx)(`span`,{ref:n,style:{display:`inline-flex`},children:(0,S.jsx)(u,{alwaysOpened:r,placement:`bottom-start`,listWidth:`180px`,items:t.map(e=>({value:e,label:e})),children:(0,S.jsx)(ee,{size:e,view:`secondary`,"aria-label":`Ещё действия`,children:(0,S.jsx)(re,{color:`inherit`})})},String(r))})},P={decorators:[ce],name:`Живая настройка`,args:{...le,BreadCrumbs:!0,Description:!0,"Right block":!0,Type:`GroupButton`,PoleznoZnat:!1,"Custom block":!1,Back:!0,Title:`Title`},argTypes:{...ue,BreadCrumbs:{control:`boolean`,description:`Хлебные крошки над Title`},Description:{control:`boolean`,description:`Описание под Title`},"Right block":{control:`boolean`,description:`Блок справа`},Type:{control:`inline-radio`,options:[`GroupButton`,`Custom Slot`],description:`Содержимое Right block`,if:{arg:`Right block`,truthy:!0}},PoleznoZnat:{control:`boolean`,description:`Кнопка «Полезно знать» слева от кнопок`,if:{arg:`Right block`,truthy:!0}},"Custom block":{control:`boolean`,description:`Custom Slot справа от Title`},Back:{control:`boolean`,description:`Кнопка «Назад»`},Title:{control:`text`,description:`Текст заголовка`}},render:e=>{let t=e.Type===`GroupButton`?A:()=>(0,S.jsx)(T,{children:`Custom Slot`}),n=e.PoleznoZnat?j(t):t;return(0,S.jsx)(g,{breadcrumbs:e.BreadCrumbs?D:void 0,showBackButton:e.Back,onBackClick:O,title:e.Title,subtitle:e.Description?`Description`:void 0,titleSlot:e[`Custom block`]?M:void 0,rightSlot:e[`Right block`]?n:void 0})}},F=({className:e,height:t,children:n})=>(0,S.jsx)(`div`,{className:e,style:{...w,height:t,display:`grid`,placeItems:`center`,padding:0},children:(0,S.jsx)(s,{children:n})}),I=[{a:`.m-header`,b:`.PageTitle__root`,dir:`v`,tone:`outer`},{a:`&`,b:`.PageTitle__root`,dir:`h`,tone:`outer`},{a:`.PageTitle__root`,b:`&`,dir:`h`,tone:`outer`},{a:`.PageTitle__root`,b:`.m-panel`,dir:`v`,tone:`outer`},{a:`.m-panel`,b:`.m-content`,dir:`v`,tone:`outer`},{a:`.PageTitle__breadcrumbs`,b:`.PageTitle__content`,dir:`v`,tone:`inner`},{a:`.PageTitle__title`,b:`.PageTitle__subtitle`,dir:`v`,tone:`inner`},{a:`.PageTitle__back-icon-block`,b:`.PageTitle__title-block`,dir:`h`,tone:`inner`},{a:`.PageTitle__title-block`,b:`.PageTitle__title-slot`,dir:`h`,tone:`inner`},{a:`.PageTitle__left-block`,b:`.PageTitle__right-block`,dir:`h`,tone:`inner`}],L={name:`Отступы на живом компоненте`,render:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(pe,{gaps:[...I],style:{backgroundColor:`var(--background-primary)`,paddingBottom:24},children:[(0,S.jsx)(F,{className:`m-header`,height:56,children:`Header FinAI`}),(0,S.jsxs)(`div`,{style:{padding:`16px 32px 0`},children:[(0,S.jsx)(g,{breadcrumbs:D,showBackButton:!0,onBackClick:O,title:`Title`,subtitle:`Description`,titleSlot:M,rightSlot:A}),(0,S.jsx)(`div`,{style:{marginTop:24},children:(0,S.jsx)(F,{className:`m-panel`,height:48,children:`FiltersActions`})}),(0,S.jsx)(`div`,{style:{marginTop:24},children:(0,S.jsx)(F,{className:`m-content`,height:96,children:`Контент`})})]})]}),(0,S.jsx)(_,{})]})},R={name:`Page Title в окне`,parameters:{layout:`fullscreen`},render:()=>(0,S.jsx)(`div`,{style:{width:900,boxSizing:`border-box`,padding:`16px 32px`,backgroundColor:`var(--background-primary)`},children:(0,S.jsx)(g,{breadcrumbs:D,showBackButton:!0,onBackClick:O,title:`Title`,subtitle:`Description`,titleSlot:({buttonSize:e})=>(0,S.jsx)(f,{size:e,view:`secondary`,children:`Custom block`}),rightSlot:A})})},z={name:`Кнопки на 1920 и 1280 px`,render:()=>(0,S.jsxs)(E,{gap:24,children:[(0,S.jsx)(h,{storyId:`layout-organisms-pagetitle-для-дизайнеров--adaptive-frame`,width:1920,height:150,visibleWidth:900,caption:`Окно 1920 px: кнопки размера S`}),(0,S.jsx)(h,{storyId:`layout-organisms-pagetitle-для-дизайнеров--adaptive-frame`,width:1280,height:150,visibleWidth:900,caption:`Окно 1280 px: кнопки размера XS`})]})},B={name:`BreadCrumbs`,render:()=>(0,S.jsxs)(E,{children:[(0,S.jsx)(g,{breadcrumbs:D,title:`С хлебными крошками`}),(0,S.jsx)(g,{title:`Без хлебных крошек`})]})},V={name:`Description`,render:()=>(0,S.jsxs)(E,{children:[(0,S.jsx)(g,{title:`С описанием`,subtitle:`Описание занимает одну строку`}),(0,S.jsx)(g,{title:`Без описания`}),(0,S.jsx)(`div`,{style:{maxWidth:520},children:(0,S.jsx)(g,{title:`Длинное описание`,subtitle:`Длинное описание страницы не помещается в одну строку, поэтому обрезается, а целиком показывается в подсказке при наведении`})})]})},H={name:`Right block`,render:()=>(0,S.jsxs)(E,{children:[(0,S.jsx)(g,{title:`GroupButton`,rightSlot:A}),(0,S.jsx)(g,{title:`Custom Slot`,rightSlot:(0,S.jsx)(T,{children:`Custom Slot`})})]})},U={name:`PoleznoZnat`,render:()=>(0,S.jsx)(g,{title:`Title`,subtitle:`Description`,rightSlot:j(A)})},W={name:`Custom block`,render:()=>(0,S.jsx)(g,{title:`Title`,subtitle:`Description`,titleSlot:M})},G={name:`Back`,render:()=>(0,S.jsxs)(E,{children:[(0,S.jsx)(g,{title:`С кнопкой «Назад»`,showBackButton:!0,onBackClick:O}),(0,S.jsx)(g,{title:`Без кнопки «Назад»`})]})},K={name:`Три кнопки`,render:()=>(0,S.jsx)(g,{title:`Title`,rightSlot:({buttonSize:e})=>(0,S.jsxs)(k,{children:[(0,S.jsx)(f,{size:e,view:`secondary`,children:`Действие 3`}),A({buttonSize:e})]})})},q={name:`Четыре действия`,render:()=>(0,S.jsx)(`div`,{style:{paddingBottom:120},children:(0,S.jsx)(g,{title:`Title`,rightSlot:({buttonSize:e})=>(0,S.jsxs)(k,{children:[(0,S.jsx)(N,{size:e,actions:[`Действие 3`,`Действие 4`]}),A({buttonSize:e})]})})})},J={name:`Пара: три точки`,render:()=>(0,S.jsx)(se,{goodText:`В «трёх точках» два действия, на экране Primary и три точки`,badText:`В «трёх точках» одно действие`,good:(0,S.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,paddingBottom:120},children:(0,S.jsxs)(k,{children:[(0,S.jsx)(N,{size:`s`,actions:[`Действие 2`,`Действие 3`]}),(0,S.jsx)(f,{size:`s`,view:`accent`,children:`Главное действие`})]})}),bad:(0,S.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,paddingBottom:120},children:(0,S.jsxs)(k,{children:[(0,S.jsx)(N,{size:`s`,actions:[`Действие 3`]}),(0,S.jsx)(f,{size:`s`,view:`secondary`,children:`Действие 2`}),(0,S.jsx)(f,{size:`s`,view:`accent`,children:`Главное действие`})]})})})},Y={name:`Исключение: четыре кнопки`,render:()=>(0,S.jsx)(g,{title:`Title`,rightSlot:({buttonSize:e})=>(0,S.jsxs)(k,{children:[(0,S.jsx)(f,{size:e,view:`secondary`,children:`Действие 4`}),(0,S.jsx)(f,{size:e,view:`secondary`,children:`Действие 3`}),A({buttonSize:e})]})})},X={name:`Длинный Title`,render:()=>(0,S.jsx)(g,{title:`Длинное название страницы, которое не помещается в одну строку и обрезается многоточием`,subtitle:`Наведите курсор на заголовок, чтобы увидеть его целиком`,rightSlot:A})},Z={name:`Хлебные крошки или «Назад»`,render:()=>(0,S.jsxs)(E,{children:[(0,S.jsx)(g,{breadcrumbs:D,title:`Хлебные крошки`}),(0,S.jsx)(g,{title:`Кнопка «Назад»`,showBackButton:!0,onBackClick:O})]})},Q=[`Playground`,`SpacingLive`,`AdaptiveFrame`,`Adaptive`,`BreadCrumbs`,`Description`,`RightBlock`,`UsefulKnowledge`,`CustomBlock`,`Back`,`ButtonsThree`,`ButtonsFour`,`PairDots`,`ButtonsException`,`LongTitle`,`CrumbsOrBack`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  decorators: [withScreen],
  name: 'Живая настройка',
  args: {
    ...SCREEN_ARGS,
    BreadCrumbs: true,
    Description: true,
    'Right block': true,
    Type: 'GroupButton',
    PoleznoZnat: false,
    'Custom block': false,
    Back: true,
    Title: 'Title'
  },
  argTypes: {
    ...SCREEN_ARG_TYPES,
    BreadCrumbs: {
      control: 'boolean',
      description: 'Хлебные крошки над Title'
    },
    Description: {
      control: 'boolean',
      description: 'Описание под Title'
    },
    'Right block': {
      control: 'boolean',
      description: 'Блок справа'
    },
    Type: {
      control: 'inline-radio',
      options: ['GroupButton', 'Custom Slot'],
      description: 'Содержимое Right block',
      if: {
        arg: 'Right block',
        truthy: true
      }
    },
    PoleznoZnat: {
      control: 'boolean',
      description: 'Кнопка «Полезно знать» слева от кнопок',
      if: {
        arg: 'Right block',
        truthy: true
      }
    },
    'Custom block': {
      control: 'boolean',
      description: 'Custom Slot справа от Title'
    },
    Back: {
      control: 'boolean',
      description: 'Кнопка «Назад»'
    },
    Title: {
      control: 'text',
      description: 'Текст заголовка'
    }
  },
  render: args => {
    const right = args.Type === 'GroupButton' ? groupButton : () => <SlotStub>Custom Slot</SlotStub>;
    const rightSlot = args.PoleznoZnat ? withKnowledge(right) : right;
    return <PageTitle breadcrumbs={args.BreadCrumbs ? crumbs : undefined} showBackButton={args.Back} onBackClick={noop} title={args.Title} subtitle={args.Description ? 'Description' : undefined} titleSlot={args['Custom block'] ? badge : undefined} rightSlot={args['Right block'] ? rightSlot : undefined} />;
  }
}`,...P.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <>
      <Measure gaps={[...SPACING_GAPS]} style={{
      backgroundColor: 'var(--background-primary)',
      paddingBottom: 24
    }}>
        <PageStub className="m-header" height={56}>
          Header FinAI
        </PageStub>
        <div style={{
        padding: '16px 32px 0'
      }}>
          <PageTitle breadcrumbs={crumbs} showBackButton onBackClick={noop} title="Title" subtitle="Description" titleSlot={badge} rightSlot={groupButton} />
          <div style={{
          marginTop: 24
        }}>
            <PageStub className="m-panel" height={48}>
              FiltersActions
            </PageStub>
          </div>
          <div style={{
          marginTop: 24
        }}>
            <PageStub className="m-content" height={96}>
              Контент
            </PageStub>
          </div>
        </div>
      </Measure>
      <MeasureLegend />
    </>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Page Title в окне',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    width: 900,
    boxSizing: 'border-box',
    padding: '16px 32px',
    backgroundColor: 'var(--background-primary)'
  }}>
      <PageTitle breadcrumbs={crumbs} showBackButton onBackClick={noop} title="Title" subtitle="Description" titleSlot={({
      buttonSize
    }: PageTitleSlotSizesProps) => <Button size={buttonSize} view="secondary">
            Custom block
          </Button>} rightSlot={groupButton} />
    </div>
}`,...R.parameters?.docs?.source},description:{story:`Страница в окне заданной ширины: для сравнения размера кнопок`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки на 1920 и 1280 px',
  render: () => <Stack gap={24}>
      <ViewportFrame storyId="layout-organisms-pagetitle-для-дизайнеров--adaptive-frame" width={1920} height={150} visibleWidth={900} caption="Окно 1920 px: кнопки размера S" />
      <ViewportFrame storyId="layout-organisms-pagetitle-для-дизайнеров--adaptive-frame" width={1280} height={150} visibleWidth={900} caption="Окно 1280 px: кнопки размера XS" />
    </Stack>
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'BreadCrumbs',
  render: () => <Stack>
      <PageTitle breadcrumbs={crumbs} title="С хлебными крошками" />
      <PageTitle title="Без хлебных крошек" />
    </Stack>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Description',
  render: () => <Stack>
      <PageTitle title="С описанием" subtitle="Описание занимает одну строку" />
      <PageTitle title="Без описания" />
      <div style={{
      maxWidth: 520
    }}>
        <PageTitle title="Длинное описание" subtitle="Длинное описание страницы не помещается в одну строку, поэтому обрезается, а целиком показывается в подсказке при наведении" />
      </div>
    </Stack>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Right block',
  render: () => <Stack>
      <PageTitle title="GroupButton" rightSlot={groupButton} />
      <PageTitle title="Custom Slot" rightSlot={<SlotStub>Custom Slot</SlotStub>} />
    </Stack>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'PoleznoZnat',
  render: () => <PageTitle title="Title" subtitle="Description" rightSlot={withKnowledge(groupButton)} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Custom block',
  render: () => <PageTitle title="Title" subtitle="Description" titleSlot={badge} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Back',
  render: () => <Stack>
      <PageTitle title="С кнопкой «Назад»" showBackButton onBackClick={noop} />
      <PageTitle title="Без кнопки «Назад»" />
    </Stack>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Три кнопки',
  render: () => <PageTitle title="Title" rightSlot={({
    buttonSize
  }: PageTitleSlotSizesProps) => <Row>
          <Button size={buttonSize} view="secondary">
            Действие 3
          </Button>
          {groupButton({
      buttonSize
    })}
        </Row>} />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Четыре действия',
  render: () => <div style={{
    paddingBottom: 120
  }}>
      <PageTitle title="Title" rightSlot={({
      buttonSize
    }: PageTitleSlotSizesProps) => <Row>
            <Dots size={buttonSize} actions={['Действие 3', 'Действие 4']} />
            {groupButton({
        buttonSize
      })}
          </Row>} />
    </div>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Пара: три точки',
  render: () => <DocPair goodText="В «трёх точках» два действия, на экране Primary и три точки" badText="В «трёх точках» одно действие" good={<div style={{
    display: 'flex',
    justifyContent: 'flex-end',
    paddingBottom: 120
  }}>
          <Row>
            <Dots size="s" actions={['Действие 2', 'Действие 3']} />
            <Button size="s" view="accent">
              Главное действие
            </Button>
          </Row>
        </div>} bad={<div style={{
    display: 'flex',
    justifyContent: 'flex-end',
    paddingBottom: 120
  }}>
          <Row>
            <Dots size="s" actions={['Действие 3']} />
            <Button size="s" view="secondary">
              Действие 2
            </Button>
            <Button size="s" view="accent">
              Главное действие
            </Button>
          </Row>
        </div>} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Исключение: четыре кнопки',
  render: () => <PageTitle title="Title" rightSlot={({
    buttonSize
  }: PageTitleSlotSizesProps) => <Row>
          <Button size={buttonSize} view="secondary">
            Действие 4
          </Button>
          <Button size={buttonSize} view="secondary">
            Действие 3
          </Button>
          {groupButton({
      buttonSize
    })}
        </Row>} />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Длинный Title',
  render: () => <PageTitle title="Длинное название страницы, которое не помещается в одну строку и обрезается многоточием" subtitle="Наведите курсор на заголовок, чтобы увидеть его целиком" rightSlot={groupButton} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Хлебные крошки или «Назад»',
  render: () => <Stack>
      <PageTitle breadcrumbs={crumbs} title="Хлебные крошки" />
      <PageTitle title="Кнопка «Назад»" showBackButton onBackClick={noop} />
    </Stack>
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as _,q as a,W as c,b as d,J as f,U as g,L as h,Y as i,V as l,H as m,G as n,K as o,P as p,B as r,Z as s,z as t,X as u};