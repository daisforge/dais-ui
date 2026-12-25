import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,w as a}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as o,Jr as s,ka as c,ui as l}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{c as u,m as d}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{i as f,r as p}from"./TextField-cBr4ULAU.js";import{n as m,t as h}from"./Select-9Reinamr.js";import{n as g,t as _}from"./DocPair-mLINfgkj.js";import{a as v,i as y,n as b,r as x}from"./ScreenSwitch-wibnld3Q.js";import{n as S,t as ee}from"./BlockGradientScroll-D3iHFX9b.js";import{n as te,t as ne}from"./TextArea-CJxkBX-3.js";import{n as re,t as C}from"./ViewportFrame-DURgw__u.js";var w=t({Adaptive:()=>G,FormInBlock:()=>q,NoScroll:()=>X,PairTop:()=>J,Playground:()=>I,ScrollStates:()=>Y,SpacingLive:()=>W,Variants:()=>Z,Window1000:()=>U,Window1440:()=>H,__namedExportsOrder:()=>Q,default:()=>D}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{S(),o(),m(),te(),f(),l(),u(),a(),T=n(),g(),re(),y(),E=r(),D={title:`Organisms/BlockGradientScroll/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},O=`organisms-blockgradientscroll-для-дизайнеров`,k=[`Объект`,`Канал`,`Гипотеза`,`As Is`,`To Be`,`Ответственный`,`Срок`,`Комментарий`],A=({count:e=k.length})=>(0,E.jsx)(`div`,{style:{display:`grid`,gap:d.x6},children:k.slice(0,e).map(e=>(0,E.jsx)(p,{size:`s`,label:e,placeholder:`Введите значение`},e))}),j=()=>(0,E.jsxs)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,gap:d.x4,paddingTop:d.x8},children:[(0,E.jsx)(c,{size:`s`,view:`clear`,children:`Отменить`}),(0,E.jsx)(c,{size:`s`,view:`secondary`,children:`Сохранить`}),(0,E.jsx)(c,{size:`s`,view:`accent`,children:`Далее`})]}),M=e=>e===`white`?i.surfaceSolidCard:i.surfaceSolidPrimary,N=({variant:e=`white`,height:t=260,scroll:n,topGradient:r=!1,footer:i=!0,children:a})=>{let o=(0,T.useRef)(null);return(0,T.useLayoutEffect)(()=>{let e=o.current;e&&n!==void 0&&(e.scrollTop=(e.scrollHeight-e.clientHeight)*n)},[n]),(0,E.jsxs)(`div`,{style:{padding:d.x8,borderRadius:d.x8,backgroundColor:M(e)},children:[(0,E.jsxs)(`div`,{style:{position:`relative`},children:[(0,E.jsx)(ee,{ref:o,variant:e,style:{maxHeight:t,overflowY:`auto`},children:a??(0,E.jsx)(A,{})}),r?(0,E.jsx)(`div`,{"aria-hidden":`true`,style:{position:`absolute`,left:0,right:0,top:0,height:100,pointerEvents:`none`,background:e===`white`?`linear-gradient(to bottom, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 100%)`:`linear-gradient(to bottom, rgb(242, 245, 248) 0%, rgba(242, 245, 248, 0) 100%)`}}):null]}),i?(0,E.jsx)(j,{}):null]})},P={display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(260px, 1fr))`,gap:d.x8,alignItems:`start`},F=({children:e})=>(0,E.jsx)(s,{style:{marginBottom:d.x4},children:e}),I={decorators:[v],name:`Живая настройка`,args:{...b,"Цвет градиента":`white`,Контент:`Не помещается`},argTypes:{...x,"Цвет градиента":{control:`inline-radio`,options:[`white`,`gray`],description:`Под белый или серый фон блока`},Контент:{control:`inline-radio`,options:[`Не помещается`,`Помещается`],description:`Помещается ли контент в блок. Это пример, не свойство компонента`}},render:e=>(0,E.jsx)(`div`,{style:{maxWidth:560},children:(0,E.jsx)(N,{variant:e[`Цвет градиента`],children:(0,E.jsx)(A,{count:e.Контент===`Помещается`?2:k.length})})})},L=`rgb(225, 45, 45)`,R={position:`absolute`,padding:`0 4px`,borderRadius:4,font:`500 11px/16px sans-serif`,color:`#fff`,backgroundColor:L,whiteSpace:`nowrap`},z=({children:e,showWidth:t=!1})=>{let n=(0,T.useRef)(null),[r,i]=(0,T.useState)();return(0,T.useLayoutEffect)(()=>{let e=n.current;if(!e)return;let t=()=>{let t=e.querySelector(`.blockGradientScroll_container`);if(!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),a=getComputedStyle(t,`::after`);i({top:r.bottom-n.top,left:r.left-n.left,height:parseFloat(a.height)||0,width:parseFloat(a.width)||r.width})},r=new ResizeObserver(t);return r.observe(e),t(),document.fonts?.ready.then(t),()=>r.disconnect()},[]),(0,E.jsxs)(`div`,{ref:n,style:{position:`relative`,paddingRight:64},children:[e,r?(0,E.jsxs)(`span`,{"aria-hidden":`true`,children:[(0,E.jsx)(`span`,{style:{position:`absolute`,left:r.left,top:r.top-r.height,width:r.width,height:r.height,outline:`1px dashed ${L}`,pointerEvents:`none`}}),(0,E.jsx)(`span`,{style:{position:`absolute`,left:r.left+r.width+24,top:r.top-r.height,width:4,height:r.height,borderRadius:2,backgroundColor:L}}),(0,E.jsx)(`span`,{style:{...R,left:r.left+r.width+34,top:r.top-r.height/2,transform:`translateY(-50%)`},children:Math.round(r.height)}),t?(0,E.jsx)(`span`,{style:{...R,left:r.left+r.width/2,top:r.top-12,transform:`translate(-50%, -50%)`},children:`ширина ${Math.round(r.width)}`}):null]}):null]})},B={minHeight:`100vh`,padding:32,boxSizing:`border-box`,backgroundColor:i.surfaceSolidPrimary},V={parameters:{layout:`fullscreen`},render:()=>(0,E.jsx)(`div`,{style:B,children:(0,E.jsx)(`div`,{style:{maxWidth:640},children:(0,E.jsx)(z,{showWidth:!0,children:(0,E.jsx)(N,{})})})})},H={...V,name:`Окно 1440 px`},U={...V,name:`Окно 1000 px`},W={name:`Размер градиента на живом компоненте`,render:()=>(0,E.jsx)(C,{storyId:`${O}--window-1440`,width:1440,height:380,visibleWidth:720,caption:`Окно 1440 px`})},G={name:`Версия 1280`,render:()=>(0,E.jsxs)(`div`,{style:P,children:[(0,E.jsx)(C,{storyId:`${O}--window-1440`,width:1440,height:380,visibleWidth:720,caption:`Окно 1440 px: градиент 100 px`}),(0,E.jsx)(C,{storyId:`${O}--window-1000`,width:1e3,height:380,visibleWidth:720,caption:`Окно 1000 px: градиент 60 px`})]})},K=[{value:`1`,label:`Вариант 1`},{value:`2`,label:`Вариант 2`}],q={name:`Форма в блоке со скроллом`,render:()=>(0,E.jsx)(`div`,{style:{maxWidth:640},children:(0,E.jsx)(N,{height:230,children:(0,E.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:d.x6},children:[(0,E.jsx)(h,{size:`s`,label:`Что тестируется`,placeholder:`Выберите объект`,items:K}),(0,E.jsx)(h,{size:`s`,label:`Канал`,placeholder:`Выберите канал`,items:K}),(0,E.jsx)(`div`,{style:{gridColumn:`1 / -1`},children:(0,E.jsx)(ne,{size:`s`,label:`Гипотеза`,placeholder:`Опишите гипотезу`,rightHelper:`0/1000`})}),(0,E.jsx)(p,{size:`s`,label:`As Is`,placeholder:`Введите As Is`,required:!0}),(0,E.jsx)(p,{size:`s`,label:`To Be`,placeholder:`Введите To Be`,required:!0}),(0,E.jsx)(p,{size:`s`,label:`Метрика`,placeholder:`Введите метрику`}),(0,E.jsx)(p,{size:`s`,label:`Срок`,placeholder:`Введите срок`})]})})})},J={name:`Пара: градиент сверху`,render:()=>(0,E.jsx)(_,{goodText:`Скролл посередине: градиент только внизу блока`,badText:`Скролл посередине: градиент и сверху контента`,good:(0,E.jsx)(N,{height:220,scroll:.5,footer:!1}),bad:(0,E.jsx)(N,{height:220,scroll:.5,footer:!1,topGradient:!0})})},Y={name:`Градиент при прокрутке`,render:()=>(0,E.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(200px, 1fr))`,gap:d.x8,alignItems:`start`},children:[{scroll:0,text:`Начало прокрутки: градиент виден`},{scroll:.5,text:`Середина: градиент виден`},{scroll:1,text:`Конец контента: градиента нет`}].map(({scroll:e,text:t})=>(0,E.jsxs)(`div`,{children:[(0,E.jsx)(F,{children:t}),(0,E.jsx)(N,{height:220,scroll:e,footer:!1})]},t))})},X={name:`Контент помещается`,render:()=>(0,E.jsx)(`div`,{style:{maxWidth:560},children:(0,E.jsx)(N,{height:260,children:(0,E.jsx)(A,{count:2})})})},Z={name:`Цвет градиента`,render:()=>(0,E.jsx)(`div`,{style:P,children:[`white`,`gray`].map(e=>(0,E.jsxs)(`div`,{children:[(0,E.jsx)(F,{children:e===`white`?`white на белом фоне`:`gray на сером фоне`}),(0,E.jsx)(`div`,{style:{padding:e===`gray`?d.x8:0,borderRadius:d.x8,backgroundColor:i.surfaceSolidCard},children:(0,E.jsx)(N,{variant:e,height:220,footer:!1})})]},e))})},Q=[`Playground`,`Window1440`,`Window1000`,`SpacingLive`,`Adaptive`,`FormInBlock`,`PairTop`,`ScrollStates`,`NoScroll`,`Variants`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  decorators: [withScreen],
  name: 'Живая настройка',
  args: {
    ...SCREEN_ARGS,
    'Цвет градиента': 'white',
    Контент: 'Не помещается'
  },
  argTypes: {
    ...SCREEN_ARG_TYPES,
    'Цвет градиента': {
      control: 'inline-radio',
      options: ['white', 'gray'],
      description: 'Под белый или серый фон блока'
    },
    Контент: {
      control: 'inline-radio',
      options: ['Не помещается', 'Помещается'],
      description: 'Помещается ли контент в блок. Это пример, не свойство компонента'
    }
  },
  render: args => <div style={{
    maxWidth: 560
  }}>
      <ScrollBlock variant={args['Цвет градиента']}>
        <Fields count={args.Контент === 'Помещается' ? 2 : FIELDS.length} />
      </ScrollBlock>
    </div>
}`,...I.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...WindowStory,
  name: 'Окно 1440 px'
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...WindowStory,
  name: 'Окно 1000 px'
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Размер градиента на живом компоненте',
  render: () => <ViewportFrame storyId={\`\${STORY_ID}--window-1440\`} width={1440} height={380} visibleWidth={720} caption="Окно 1440 px" />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Версия 1280',
  render: () => <div style={twoColumns}>
      <ViewportFrame storyId={\`\${STORY_ID}--window-1440\`} width={1440} height={380} visibleWidth={720} caption="Окно 1440 px: градиент 100 px" />
      <ViewportFrame storyId={\`\${STORY_ID}--window-1000\`} width={1000} height={380} visibleWidth={720} caption="Окно 1000 px: градиент 60 px" />
    </div>
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Форма в блоке со скроллом',
  render: () => <div style={{
    maxWidth: 640
  }}>
      <ScrollBlock height={230}>
        <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: s.x6
      }}>
          <Select size="s" label="Что тестируется" placeholder="Выберите объект" items={SELECT_ITEMS} />
          <Select size="s" label="Канал" placeholder="Выберите канал" items={SELECT_ITEMS} />
          <div style={{
          gridColumn: '1 / -1'
        }}>
            <TextArea size="s" label="Гипотеза" placeholder="Опишите гипотезу" rightHelper="0/1000" />
          </div>
          <TextField size="s" label="As Is" placeholder="Введите As Is" required />
          <TextField size="s" label="To Be" placeholder="Введите To Be" required />
          <TextField size="s" label="Метрика" placeholder="Введите метрику" />
          <TextField size="s" label="Срок" placeholder="Введите срок" />
        </div>
      </ScrollBlock>
    </div>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Пара: градиент сверху',
  render: () => <DocPair goodText="Скролл посередине: градиент только внизу блока" badText="Скролл посередине: градиент и сверху контента" good={<ScrollBlock height={220} scroll={0.5} footer={false} />} bad={<ScrollBlock height={220} scroll={0.5} footer={false} topGradient />} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Градиент при прокрутке',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: s.x8,
    alignItems: 'start'
  }}>
      {[{
      scroll: 0,
      text: 'Начало прокрутки: градиент виден'
    }, {
      scroll: 0.5,
      text: 'Середина: градиент виден'
    }, {
      scroll: 1,
      text: 'Конец контента: градиента нет'
    }].map(({
      scroll,
      text
    }) => <div key={text}>
          <Caption>{text}</Caption>
          <ScrollBlock height={220} scroll={scroll} footer={false} />
        </div>)}
    </div>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Контент помещается',
  render: () => <div style={{
    maxWidth: 560
  }}>
      <ScrollBlock height={260}>
        <Fields count={2} />
      </ScrollBlock>
    </div>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Цвет градиента',
  render: () => <div style={twoColumns}>
      {(['white', 'gray'] as const).map(variant => <div key={variant}>
          <Caption>{variant === 'white' ? 'white на белом фоне' : 'gray на сером фоне'}</Caption>
          <div style={{
        padding: variant === 'gray' ? s.x8 : 0,
        borderRadius: s.x8,
        backgroundColor: surfaceSolidCard
      }}>
            <ScrollBlock variant={variant} height={220} footer={false} />
          </div>
        </div>)}
    </div>
}`,...Z.parameters?.docs?.source}}}})))()}export{J as a,W as c,X as i,Z as l,w as n,I as o,q as r,Y as s,G as t,$ as u};