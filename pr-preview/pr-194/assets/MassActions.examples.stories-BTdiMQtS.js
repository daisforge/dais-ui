import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{C as i,w as a}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as o,Bi as s,Br as c,Jr as l,Vi as u,Vr as d,ka as f,ui as ee}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{_P as te,xy as p}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as ne}from"./icons-D_w98XEK.js";import{c as re,m}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as ie,t as h}from"./MassActions-BXCGMetn.js";import{a as ae,i as oe,n as se,r as ce}from"./ScreenSwitch-wibnld3Q.js";import{n as le,t as g}from"./ViewportFrame-DURgw__u.js";import{n as ue,r as de,t as fe}from"./Measure-ciDwMCl7.js";import{n as pe,t as me}from"./LeftPanel-dUBJHeGy.js";import{n as he,t as ge}from"./MassActionsStatic-DxqPhcbx.js";var _e=t({Anatomy:()=>R,AnatomyScene:()=>L,CenterWithPanels:()=>I,CheckboxStates:()=>W,Collapsed:()=>z,Compression:()=>q,CompressionScene:()=>K,CounterMax:()=>G,Disabled:()=>X,FiveButtons:()=>Y,FiveButtonsScene:()=>J,LeftPanelFooter:()=>Q,Playground:()=>A,ShowHide:()=>H,Spacing1280:()=>N,Spacing1440:()=>M,SpacingLive:()=>P,__namedExportsOrder:()=>ve,default:()=>y}),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,ve;function $(){return($=e((()=>{o(),u(),d(),pe(),ie(),he(),ee(),re(),ne(),a(),_=n(),de(),le(),oe(),v=r(),y={title:`Organisms/MassActions/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},b=`organisms-massactions-для-дизайнеров--`,x=()=>void 0,S=({children:e})=>(0,v.jsx)(l,{style:{color:i.textSecondary,marginBottom:m.x8},children:e}),C={display:`grid`,placeItems:`center`,borderRadius:m.x8,border:`1px dashed ${i.surfaceInfo}`,color:i.surfaceInfo,backgroundColor:i.surfaceAccentMinor},w=(e,t={})=>({type:`button`,view:`secondary`,text:e,onClick:x,...t}),T=e=>({type:`button`,view:`accent`,text:e,onClick:x}),E=[`Экспорт`,`Копировать`,`Переместить`,`Архивировать`,`Заморозить`],D=e=>Array.from(e.querySelectorAll(`div`)).find(e=>{let t=getComputedStyle(e);return t.position===`absolute`&&t.borderTopWidth===`2px`}),O=e=>Array.from(e.querySelectorAll(`button`)).filter(e=>e.getBoundingClientRect().left>-1e3),k=({width:e=`100%`,height:t=140,count:n=9,total:r=12,maxCount:a,checkbox:o=!0,label:s,buttons:c=[w(`Нецелевое 2`),w(`Нецелевое 1`),T(`Целевое действие`)],collapsed:l=!1,openMore:u=!1,children:d})=>{let f=(0,_.useRef)(null);return(0,_.useLayoutEffect)(()=>{if(!l&&!u)return;let e=window.setTimeout(()=>{let e=f.current&&D(f.current);if(!e)return;let t=O(e);l&&t[t.length-1]?.click(),u&&t.find(e=>!e.innerText.trim()&&e!==t[t.length-1])?.click()},700);return()=>window.clearTimeout(e)},[l,u]),(0,v.jsxs)(`div`,{ref:f,style:{position:`relative`,width:e,maxWidth:`100%`,height:t,borderRadius:m.x8,backgroundColor:i.surfaceSolidCard},children:[d,(0,v.jsx)(h,{containerRef:f,selectedCount:n,leftSection:(0,v.jsx)(h.Counter,{selectedCount:n,maxCount:a,label:s,showCheckbox:o,checked:n>=r,indeterminate:n>0&&n<r,onCheckboxChange:x}),buttons:c})]})},A={decorators:[ae],name:`Живая настройка`,args:{...se,Selected:9,Checkbox:!0,Label:`Выбрано`,Buttons:2,Primary:!0,Icons:!1,Disabled:!1,Width:900},argTypes:{...ce,Selected:{control:{type:`number`,min:1,max:999},description:`Число выбранных объектов`},Checkbox:{control:`boolean`,description:`Чекбокс в счётчике`},Label:{control:`text`,description:`Текст счётчика`},Buttons:{control:{type:`range`,min:0,max:5,step:1},description:`Кнопки нецелевых действий (Secondary)`},Primary:{control:`boolean`,description:`Кнопка целевого действия (Primary) справа`},Icons:{control:`boolean`,description:`Иконки в кнопках действий`},Disabled:{control:`boolean`,description:`Первая кнопка заблокирована, подсказка при наведении`},Width:{control:{type:`range`,min:360,max:1200,step:20},description:`Ширина контентного блока, px. Кнопки, которые не помещаются, уходят в «Ещё»`}},render:e=>{let t=e.Icons?{contentLeft:(0,v.jsx)(p,{color:`inherit`})}:{},n=E.slice(0,e.Buttons).map((n,r)=>w(n,e.Disabled&&r===0?{...t,disabled:!0,disabledTooltipProps:{text:`Действие недоступно для выбранных объектов`}}:t));return e.Primary&&n.push({...T(`Отправить`),...t}),(0,v.jsx)(k,{width:e.Width,count:e.Selected,total:Math.max(e.Selected,12),checkbox:e.Checkbox,label:e.Label,buttons:n},`${e.Width}-${e.Buttons}-${e.Primary}-${e.Icons}`)}},j=({width:e})=>{let t=(0,_.useRef)(null),[n,r]=(0,_.useState)();(0,_.useLayoutEffect)(()=>{let e=``,n=window.setInterval(()=>{let n=t.current,i=n&&D(n);if(!n||!i)return;let a=(e,t)=>e?.setAttribute(`data-m`,t),o=O(i),s=i.querySelector(`[class*="Checkbox-styles__StyledTriggerWrapper"]`),c=s?.parentElement?.parentElement;a(i,`panel`),a(s,`checkbox`),a(c?.nextElementSibling,`label`),a(i.querySelector(`.int-container`),`count`),a(i.querySelector(`.plasma-divider-vertical`),`divider`),a(o[0],`b1`),a(o[1],`b2`),a(o[o.length-1],`collapse`);let l=n.getBoundingClientRect(),u=i.getBoundingClientRect(),d={left:u.left-l.left,top:u.top-l.top,width:u.width,height:u.height},f=JSON.stringify(d);f!==e&&(e=f,r(d))},250),i=window.setTimeout(()=>window.clearInterval(n),4e3);return()=>{window.clearInterval(n),window.clearTimeout(i)}},[]);let i=(e,t)=>(0,v.jsx)(`span`,{"data-m":e,style:{position:`absolute`,pointerEvents:`none`,...t}});return(0,v.jsxs)(`div`,{style:{padding:20,width:e},children:[(0,v.jsx)(fe,{gaps:n?[{a:`[data-m="panel"]`,b:`&`,dir:`v`,tone:`outer`},{a:`[data-m="edge-l"]`,b:`[data-m="checkbox"]`,dir:`h`},{a:`[data-m="checkbox"]`,b:`[data-m="label"]`,dir:`h`},{a:`[data-m="label"]`,b:`[data-m="count"]`,dir:`h`},{a:`[data-m="count"]`,b:`[data-m="divider"]`,dir:`h`},{a:`[data-m="divider"]`,b:`[data-m="b1"]`,dir:`h`},{a:`[data-m="b1"]`,b:`[data-m="b2"]`,dir:`h`},{a:`[data-m="collapse"]`,b:`[data-m="edge-r"]`,dir:`h`},{a:`[data-m="edge-t"]`,b:`[data-m="b1"]`,dir:`v`},{a:`[data-m="b1"]`,b:`[data-m="edge-b"]`,dir:`v`}]:[],children:(0,v.jsxs)(`div`,{ref:t,style:{position:`relative`},children:[(0,v.jsx)(k,{height:150,buttons:[w(`Нецелевое 2`),w(`Нецелевое 1`),T(`Целевое действие`)]}),n?(0,v.jsxs)(v.Fragment,{children:[i(`edge-l`,{left:n.left+2,top:n.top,width:0,height:n.height}),i(`edge-r`,{left:n.left+n.width-2,top:n.top,width:0,height:n.height}),i(`edge-t`,{left:n.left,top:n.top+2,width:n.width,height:0}),i(`edge-b`,{left:n.left,top:n.top+n.height-2,width:n.width,height:0})]}):null]})}),(0,v.jsx)(ue,{})]})},M={name:`Замер в окне 1440 px`,parameters:{layout:`fullscreen`},render:()=>(0,v.jsx)(j,{width:900})},N={name:`Замер в окне 1280 px`,parameters:{layout:`fullscreen`},render:()=>(0,v.jsx)(j,{width:900})},P={name:`Отступы на живом компоненте`,render:()=>(0,v.jsxs)(`div`,{style:{display:`grid`,gap:m.x16},children:[(0,v.jsx)(g,{storyId:`${b}spacing-1440`,width:1440,visibleWidth:940,height:250,caption:`Окно 1440 px: кнопки S, высота панели 68 px`}),(0,v.jsx)(g,{storyId:`${b}spacing-1280`,width:1280,visibleWidth:940,height:250,caption:`Окно 1280 px: кнопки XS, высота панели 60 px`})]})},F=()=>(0,v.jsxs)(`div`,{style:{display:`grid`,gap:m.x16},children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(S,{children:`Рядом с Left Panel`}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:m.x8,height:180},children:[(0,v.jsx)(`div`,{style:{...C,width:240,flex:`none`},children:(0,v.jsx)(l,{children:`Left Panel`})}),(0,v.jsx)(`div`,{style:{flex:1,minWidth:0},children:(0,v.jsx)(k,{height:180,buttons:[w(`Экспорт`),T(`Отправить`)]})})]})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(S,{children:`Рядом с открытым Split-view`}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:m.x8,height:180},children:[(0,v.jsx)(`div`,{style:{flex:1,minWidth:0},children:(0,v.jsx)(k,{height:180,buttons:[w(`Экспорт`),T(`Отправить`)]})}),(0,v.jsx)(`div`,{style:{...C,width:280,flex:`none`},children:(0,v.jsx)(l,{children:`Split-view`})})]})]})]}),I={name:`По центру контент-области`,render:()=>(0,v.jsx)(F,{})},L={name:`Состав, окно 1440 px`,parameters:{layout:`fullscreen`},render:()=>(0,v.jsx)(`div`,{style:{padding:20},children:(0,v.jsx)(k,{width:720,height:120,buttons:[w(`Нецелевое 2`),w(`Нецелевое 1`),w(`Нецелевое 3`),T(`Целевое действие`)]})})},R={name:`Состав`,render:()=>(0,v.jsx)(g,{storyId:`${b}anatomy-scene`,width:1440,visibleWidth:760,height:160})},z={name:`Collapsed`,render:()=>(0,v.jsxs)(`div`,{style:{display:`grid`,gap:m.x16},children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(S,{children:`Collapsed = no`}),(0,v.jsx)(k,{height:110})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(S,{children:`Свёрнутая панель`}),(0,v.jsx)(k,{height:110,collapsed:!0})]})]})},B=[`Договор поставки`,`Счёт на оплату`,`Акт сверки`,`Заявка на закупку`,`Отчёт за квартал`],V=()=>{let e=(0,_.useRef)(null),[t,n]=(0,_.useState)([`Счёт на оплату`]),r=e=>n(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),a=t.length===B.length;return(0,v.jsxs)(`div`,{ref:e,style:{position:`relative`,height:330,padding:m.x16,borderRadius:m.x8,backgroundColor:i.surfaceSolidCard},children:[(0,v.jsx)(`div`,{style:{display:`grid`,gap:m.x8},children:B.map(e=>(0,v.jsx)(s,{label:e,checked:t.includes(e),onChange:()=>r(e)},e))}),(0,v.jsx)(h,{containerRef:e,selectedCount:t.length,leftSection:(0,v.jsx)(h.Counter,{selectedCount:t.length,showCheckbox:!0,checked:a,indeterminate:t.length>0&&!a,onCheckboxChange:()=>n(t.length>0&&!a?[...B]:[])}),buttons:[w(`Экспорт`),T(`Отправить`)]})]})},H={name:`Появление и скрытие`,render:()=>(0,v.jsx)(V,{})},U=({children:e})=>(0,v.jsx)(`div`,{style:{display:`inline-flex`,padding:`${m.x12} ${m.x16}`,borderRadius:m.x8,backgroundColor:i.surfaceSolidCard},children:e}),W={name:`Чекбокс в счётчике`,render:()=>(0,v.jsxs)(`div`,{style:{display:`flex`,gap:m.x24,flexWrap:`wrap`},children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(S,{children:`Выбрана часть объектов`}),(0,v.jsx)(U,{children:(0,v.jsx)(h.Counter,{selectedCount:3,showCheckbox:!0,indeterminate:!0,onCheckboxChange:x})})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(S,{children:`Выбраны все объекты`}),(0,v.jsx)(U,{children:(0,v.jsx)(h.Counter,{selectedCount:12,showCheckbox:!0,checked:!0,onCheckboxChange:x})})]})]})},G={name:`Предел числа`,render:()=>(0,v.jsx)(k,{height:110,count:150,total:300,maxCount:99})},K={name:`Кнопки в «Ещё», окно 1440 px`,parameters:{layout:`fullscreen`},render:()=>(0,v.jsx)(`div`,{style:{padding:20},children:(0,v.jsx)(k,{width:600,height:330,openMore:!0,buttons:[...E.map(e=>w(e)),T(`Отправить`)]})})},q={name:`Кнопки в «Ещё»`,render:()=>(0,v.jsx)(g,{storyId:`${b}compression-scene`,width:1440,visibleWidth:640,height:370,caption:`Контентный блок 600 px`})},J={name:`Пять кнопок, окно 1440 px`,parameters:{layout:`fullscreen`},render:()=>(0,v.jsx)(`div`,{style:{padding:20},children:(0,v.jsx)(k,{width:1e3,height:120,buttons:[...E.slice(0,4).map(e=>w(e)),T(`Отправить`)]})})},Y={name:`Пять кнопок`,render:()=>(0,v.jsx)(g,{storyId:`${b}five-buttons-scene`,width:1440,visibleWidth:1040,height:160,caption:`Контентный блок 1000 px`})},X={name:`Блокировка кнопки`,render:()=>(0,v.jsx)(k,{height:200,count:1,total:4,buttons:[w(`Сравнить версии`,{contentLeft:(0,v.jsx)(p,{color:`inherit`}),disabled:!0,disabledTooltipProps:{text:`Выберите 2 версии, чтобы их сравнить`,opened:!0}}),T(`Отправить на согласование`)]})},Z=()=>{let[e,t]=(0,_.useState)(!1);return(0,v.jsx)(`div`,{style:{display:`flex`,height:380},children:(0,v.jsx)(me,{collapseState:[e,t],expandedContent:(0,v.jsxs)(`div`,{style:{height:`100%`,display:`flex`,flexDirection:`column`,padding:m.x8},children:[(0,v.jsx)(l,{style:{color:i.textSecondary},children:`Содержимое Left Panel`}),(0,v.jsxs)(ge,{show:!0,children:[(0,v.jsx)(c,{size:`s`,view:`secondary`,children:(0,v.jsx)(te,{})}),(0,v.jsx)(f,{text:`Label`,contentLeft:(0,v.jsx)(p,{}),size:`s`,view:`secondary`,style:{flexGrow:1}}),(0,v.jsx)(f,{text:`Label`,contentLeft:(0,v.jsx)(p,{}),size:`s`,view:`secondary`,style:{flexGrow:1}})]})]})})})},Q={name:`Mass Actions в Left Panel`,render:()=>(0,v.jsx)(Z,{})},ve=[`Playground`,`Spacing1440`,`Spacing1280`,`SpacingLive`,`CenterWithPanels`,`AnatomyScene`,`Anatomy`,`Collapsed`,`ShowHide`,`CheckboxStates`,`CounterMax`,`CompressionScene`,`Compression`,`FiveButtonsScene`,`FiveButtons`,`Disabled`,`LeftPanelFooter`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  decorators: [withScreen],
  name: 'Живая настройка',
  args: {
    ...SCREEN_ARGS,
    Selected: 9,
    Checkbox: true,
    Label: 'Выбрано',
    Buttons: 2,
    Primary: true,
    Icons: false,
    Disabled: false,
    Width: 900
  },
  argTypes: {
    ...SCREEN_ARG_TYPES,
    Selected: {
      control: {
        type: 'number',
        min: 1,
        max: 999
      },
      description: 'Число выбранных объектов'
    },
    Checkbox: {
      control: 'boolean',
      description: 'Чекбокс в счётчике'
    },
    Label: {
      control: 'text',
      description: 'Текст счётчика'
    },
    Buttons: {
      control: {
        type: 'range',
        min: 0,
        max: 5,
        step: 1
      },
      description: 'Кнопки нецелевых действий (Secondary)'
    },
    Primary: {
      control: 'boolean',
      description: 'Кнопка целевого действия (Primary) справа'
    },
    Icons: {
      control: 'boolean',
      description: 'Иконки в кнопках действий'
    },
    Disabled: {
      control: 'boolean',
      description: 'Первая кнопка заблокирована, подсказка при наведении'
    },
    Width: {
      control: {
        type: 'range',
        min: 360,
        max: 1200,
        step: 20
      },
      description: 'Ширина контентного блока, px. Кнопки, которые не помещаются, уходят в «Ещё»'
    }
  },
  render: args => {
    const icon = args.Icons ? {
      contentLeft: <IconPlasma color="inherit" />
    } : {};
    const buttons: MassActionsButtonProps[] = ACTIONS.slice(0, args.Buttons).map((text, i) => secondary(text, args.Disabled && i === 0 ? {
      ...icon,
      disabled: true,
      disabledTooltipProps: {
        text: 'Действие недоступно для выбранных объектов'
      }
    } : icon));
    if (args.Primary) {
      buttons.push({
        ...primary('Отправить'),
        ...icon
      } as MassActionsButtonProps);
    }
    return <Scene key={\`\${args.Width}-\${args.Buttons}-\${args.Primary}-\${args.Icons}\`} width={args.Width} count={args.Selected} total={Math.max(args.Selected, 12)} checkbox={args.Checkbox} label={args.Label} buttons={buttons} />;
  }
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Замер в окне 1440 px',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <MeasuredScene width={900} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Замер в окне 1280 px',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <MeasuredScene width={900} />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <ViewportFrame storyId={\`\${ID}spacing-1440\`} width={1440} visibleWidth={940} height={250} caption="Окно 1440 px: кнопки S, высота панели 68 px" />
      <ViewportFrame storyId={\`\${ID}spacing-1280\`} width={1280} visibleWidth={940} height={250} caption="Окно 1280 px: кнопки XS, высота панели 60 px" />
    </div>
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'По центру контент-области',
  render: () => <CenterView />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Состав, окно 1440 px',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    padding: 20
  }}>
      <Scene width={720} height={120} buttons={[secondary('Нецелевое 2'), secondary('Нецелевое 1'), secondary('Нецелевое 3'), primary('Целевое действие')]} />
    </div>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Состав',
  render: () => <ViewportFrame storyId={\`\${ID}anatomy-scene\`} width={1440} visibleWidth={760} height={160} />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Collapsed',
  render: () => <div style={{
    display: 'grid',
    gap: s.x16
  }}>
      <div>
        <Caption>Collapsed = no</Caption>
        <Scene height={110} />
      </div>
      <div>
        <Caption>Свёрнутая панель</Caption>
        <Scene height={110} collapsed />
      </div>
    </div>
}`,...z.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Появление и скрытие',
  render: () => <ShowHideView />
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Чекбокс в счётчике',
  render: () => <div style={{
    display: 'flex',
    gap: s.x24,
    flexWrap: 'wrap'
  }}>
      <div>
        <Caption>Выбрана часть объектов</Caption>
        <CounterBox>
          <MassActions.Counter selectedCount={3} showCheckbox indeterminate onCheckboxChange={noop} />
        </CounterBox>
      </div>
      <div>
        <Caption>Выбраны все объекты</Caption>
        <CounterBox>
          <MassActions.Counter selectedCount={12} showCheckbox checked onCheckboxChange={noop} />
        </CounterBox>
      </div>
    </div>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Предел числа',
  render: () => <Scene height={110} count={150} total={300} maxCount={99} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки в «Ещё», окно 1440 px',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    padding: 20
  }}>
      <Scene width={600} height={330} openMore buttons={[...ACTIONS.map(text => secondary(text)), primary('Отправить')]} />
    </div>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки в «Ещё»',
  render: () => <ViewportFrame storyId={\`\${ID}compression-scene\`} width={1440} visibleWidth={640} height={370} caption="Контентный блок 600 px" />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Пять кнопок, окно 1440 px',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    padding: 20
  }}>
      <Scene width={1000} height={120} buttons={[...ACTIONS.slice(0, 4).map(text => secondary(text)), primary('Отправить')]} />
    </div>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Пять кнопок',
  render: () => <ViewportFrame storyId={\`\${ID}five-buttons-scene\`} width={1440} visibleWidth={1040} height={160} caption="Контентный блок 1000 px" />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Блокировка кнопки',
  render: () => <Scene height={200} count={1} total={4} buttons={[secondary('Сравнить версии', {
    contentLeft: <IconPlasma color="inherit" />,
    disabled: true,
    disabledTooltipProps: {
      text: 'Выберите 2 версии, чтобы их сравнить',
      opened: true
    }
  }), primary('Отправить на согласование')]} />
}`,...X.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Mass Actions в Left Panel',
  render: () => <LeftPanelView />
}`,...Q.parameters?.docs?.source}}}})))()}export{q as a,Y as c,A as d,H as f,z as i,Q as l,$ as m,I as n,G as o,P as p,W as r,X as s,R as t,_e as u};