import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Df as i,Hl as ee,Of as a,Ul as te}from"./vendor-DIr9kBUf.js";import{C as o,w as ne}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as re,Br as ie,Jr as s,Vr as c,Yr as l,aa as u,ia as ae,it as d,ka as f,rt as p,ui as oe}from"./@salutejs/sdds-finai-CkYu3YtW.js";import{DM as se,xy as ce}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as le}from"./icons-D_w98XEK.js";import{c as ue,m}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{i as de,r as fe}from"./TextField-cBr4ULAU.js";import{n as pe,t as me}from"./Select-9Reinamr.js";import{n as he,t as h}from"./DocPair-mLINfgkj.js";import{n as ge,t as _e}from"./EdgeMeasure-CnkrPZSp.js";import{n as ve,t as g}from"./PopupDF-CB-Pe11g.js";var ye=t({Back:()=>Y,BodyCustom:()=>Q,BodyScroll:()=>Z,Close:()=>J,Description:()=>q,Draggable:()=>W,FooterLink:()=>$,FooterToggle:()=>V,HeaderToggle:()=>B,LongTitle:()=>K,PairHeight:()=>M,PairTitle:()=>G,PairUse:()=>j,Placements:()=>R,Playground:()=>A,Resize:()=>U,ResizeCorners:()=>z,ResizeIconToggle:()=>H,Sizes:()=>I,SpacingLive:()=>F,SubHeader:()=>X,__namedExportsOrder:()=>Ee,default:()=>y}),_,v,y,be,b,x,S,xe,Se,C,w,T,E,D,O,k,A,j,M,N,Ce,P,F,I,L,R,z,B,V,H,U,W,G,we,Te,K,q,J,Y,X,Z,Q,$,Ee;function De(){return(De=e((()=>{re(),u(),c(),d(),te(),ve(),pe(),a(),de(),oe(),ue(),le(),ne(),_=n(),he(),ge(),v=r(),y={title:`Organisms/PopupDF/Для дизайнеров`,tags:[`!autodocs`,`!dev`],parameters:{layout:`padded`,docs:{canvas:{sourceState:`none`}}}},be={padding:`8px 12px`,borderRadius:m.x2,border:`1px dashed ${o.surfaceInfo}`,color:o.surfaceInfo,backgroundColor:o.surfaceAccentMinor,whiteSpace:`nowrap`},b=({children:e,className:t})=>(0,v.jsx)(`div`,{className:t,style:be,children:(0,v.jsx)(s,{children:e})}),x={l:`s`,m:`xs`,s:`xxs`},S={l:m.x8,m:m.x6,s:m.x4},xe=({size:e,link:t=!1})=>(0,v.jsxs)(`div`,{style:{width:`100%`,display:`flex`,justifyContent:`flex-end`,alignItems:`center`,gap:S[e]},children:[t?(0,v.jsx)(p,{href:`/`,size:x[e],onClick:e=>e.preventDefault(),children:`LinkButton`}):null,(0,v.jsxs)(ae,{mainAxisGap:m.x2,children:[(0,v.jsx)(f,{size:x[e],view:`secondary`,children:`Отменить`}),(0,v.jsx)(f,{size:x[e],view:`accent`,children:`Добавить`})]})]}),Se=[{value:`1`,label:`Вариант 1`},{value:`2`,label:`Вариант 2`}],C=({count:e=3})=>(0,v.jsx)(`div`,{style:{display:`grid`,gap:m.x6},children:Array.from({length:e},(e,t)=>t%3==2?(0,v.jsxs)(`div`,{style:{display:`flex`,gap:m.x4,alignItems:`flex-end`},children:[(0,v.jsx)(`div`,{style:{flex:1},children:(0,v.jsx)(fe,{size:`s`,label:`Текст`,placeholder:`Введите текст`})}),(0,v.jsx)(ie,{size:`s`,view:`secondary`,children:(0,v.jsx)(se,{size:`s`,color:`inherit`})})]},t):(0,v.jsx)(me,{size:`s`,label:`Текст`,placeholder:`Выберите значение`,items:Se},t))}),w=({height:e=320,children:t})=>{let n=(0,_.useRef)(null);return(0,v.jsx)(i,{children:(0,v.jsx)(ee,{children:(0,v.jsx)(`div`,{ref:n,style:{position:`relative`,height:e,borderRadius:m.x8,overflow:`hidden`,backgroundColor:o.surfaceSolidPrimary},children:t(n)})})})},T=({frame:e,size:t=`m`,placement:n=`center`,width:r=340,height:i,header:ee=!0,title:a=`Ещё фильтры`,description:te=`Подзаголовок, если нужен`,close:o=!0,subHeader:ne,back:re=!1,footer:ie=!0,link:s=!1,resize:c=!1,draggable:l=!1,body:u,className:ae})=>{let[d,p]=(0,_.useState)(!0);return(0,v.jsxs)(v.Fragment,{children:[d?null:(0,v.jsx)(`div`,{style:{position:`absolute`,left:16,top:16},children:(0,v.jsx)(f,{size:`xs`,view:`secondary`,onClick:()=>p(!0),children:`Открыть PopupDF`})}),(0,v.jsxs)(g,{className:ae,opened:d,onToggle:p,frame:e,placement:n,size:t,draggable:l,resizable:c?{defaultSize:{width:r,height:i??240}}:void 0,style:c?void 0:i?{width:r,height:i,display:`grid`,gridTemplateRows:`minmax(0, 1fr)`,gridTemplateColumns:`minmax(0, 1fr)`}:{width:r},children:[ee?(0,v.jsx)(g.Header,{className:`pdf-header`,title:a,description:te,showCloseButton:o,subHeader:ne,onBackButtonClick:re?()=>void 0:void 0}):null,(0,v.jsx)(g.Body,{className:`pdf-body`,children:u??(0,v.jsx)(b,{children:`Custom slot`})}),ie?(0,v.jsx)(g.Footer,{className:`pdf-footer`,children:(0,v.jsx)(xe,{size:t,link:s})}):null]})]})},E=({children:e})=>(0,v.jsx)(s,{style:{marginBottom:m.x4},children:e}),D=e=>({display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(${e}px, 1fr))`,gap:m.x8,alignItems:`start`}),O=({height:e=300,items:t})=>(0,v.jsx)(`div`,{style:D(320),children:t.map(({caption:t,props:n})=>(0,v.jsxs)(`div`,{children:[(0,v.jsx)(E,{children:t}),(0,v.jsx)(w,{height:e,children:e=>(0,v.jsx)(T,{frame:e,width:300,...n})})]},t))}),k=[`center`,`top`,`bottom`,`left`,`right`,`top-left`,`top-right`,`bottom-left`,`bottom-right`],A={name:`Живая настройка`,args:{Size:`m`,Placement:`center`,Header:!0,Description:!0,Close:!0,Back:!1,subHeader:!1,Footer:!0,LinkButton:!1,ResizeIcon:!1,Draggable:!1},argTypes:{Size:{control:`inline-radio`,options:[`s`,`m`,`l`],description:`Размер окна`},Placement:{control:`select`,options:k,description:`Положение окна на экране`},Header:{control:`boolean`,description:`Шапка окна`},Description:{control:`boolean`,description:`Описание под заголовком`,if:{arg:`Header`,truthy:!0}},Close:{control:`boolean`,description:`Кнопка закрытия`,if:{arg:`Header`,truthy:!0}},Back:{control:`boolean`,description:`Кнопка «Назад»`,if:{arg:`Header`,truthy:!0}},subHeader:{control:`boolean`,description:`Кастомный контент под заголовком`,if:{arg:`Header`,truthy:!0}},Footer:{control:`boolean`,description:`Блок с кнопками внизу окна`},LinkButton:{control:`boolean`,description:`Дополнительная кнопка Link Button`,if:{arg:`Footer`,truthy:!0}},ResizeIcon:{control:`boolean`,description:`Иконка ресайза: пользователь тянет окно и меняет размер`},Draggable:{control:`boolean`,description:`Пользователь перетаскивает окно мышью`}},render:e=>(0,v.jsx)(w,{height:440,children:t=>(0,v.jsx)(T,{frame:t,size:e.Size,placement:e.Placement,width:396,header:e.Header,description:e.Description?`Подзаголовок, если нужен`:null,close:e.Close,back:e.Back,subHeader:e.subHeader?(0,v.jsx)(b,{children:`subHeader`}):void 0,footer:e.Footer,link:e.LinkButton,resize:e.ResizeIcon,draggable:e.Draggable,body:(0,v.jsx)(C,{count:2})},`${e.Size}-${e.Placement}-${String(e.ResizeIcon)}`)})},j={name:`Пара: когда не использовать`,render:()=>(0,v.jsx)(h,{goodText:`Объёмный контент и действие: поля формы и кнопки`,badText:`Одна короткая справочная фраза`,good:(0,v.jsx)(w,{height:340,children:e=>(0,v.jsx)(T,{frame:e,width:280,body:(0,v.jsx)(C,{count:2})})}),bad:(0,v.jsx)(w,{height:340,children:e=>(0,v.jsx)(T,{frame:e,width:280,title:`Подсказка`,description:null,footer:!1,body:(0,v.jsx)(s,{children:`Сумма указана без НДС`})})})})},M={name:`Пара: длинный контент`,render:()=>(0,v.jsx)(h,{goodText:`Высота окна ограничена, Body прокручивается, кнопки на месте`,badText:`Окно выше видимой области, кнопки ушли за край`,good:(0,v.jsx)(w,{height:340,children:e=>(0,v.jsx)(T,{frame:e,width:280,height:300,body:(0,v.jsx)(C,{count:6})})}),bad:(0,v.jsx)(w,{height:340,children:e=>(0,v.jsx)(T,{frame:e,width:280,placement:`top`,body:(0,v.jsx)(C,{count:6})})})})},N=`.popup-base-root > div > div`,Ce=[{a:N,ae:`top`,b:`.pdf-header`,be:`top`},{a:N,ae:`left`,b:`.pdf-header`,be:`left`},{a:`button[title="Назад"]`,ae:`right`,b:`.pdf-title`,be:`left`},{a:`.pdf-title`,ae:`bottom`,b:`.pdf-desc`,be:`top`},{a:`.pdf-desc`,ae:`bottom`,b:`.pdf-sub`,be:`top`},{a:`.pdf-header`,ae:`bottom`,b:`.pdf-body`,be:`top`},{a:`.pdf-body`,ae:`bottom`,b:`.pdf-footer`,be:`top`},{a:`.pdf-footer`,ae:`bottom`,b:N,be:`bottom`}],P=({size:e})=>(0,v.jsx)(_e,{gaps:Ce,children:(0,v.jsx)(w,{height:330,children:t=>(0,v.jsx)(T,{frame:t,size:e,width:340,back:!0,title:(0,v.jsx)(`div`,{className:`pdf-title`,children:`Ещё фильтры`}),description:(0,v.jsx)(l,{className:`pdf-desc`,children:`Подзаголовок, если нужен`}),subHeader:(0,v.jsx)(b,{className:`pdf-sub`,children:`subHeader`})})})}),F={name:`Отступы на живом компоненте`,render:()=>(0,v.jsxs)(`div`,{style:D(380),children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(E,{children:`Размер M`}),(0,v.jsx)(P,{size:`m`})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(E,{children:`Размер S`}),(0,v.jsx)(P,{size:`s`})]})]})},I={name:`Размеры S, M, L`,render:()=>(0,v.jsx)(w,{height:300,children:e=>(0,v.jsx)(v.Fragment,{children:[[`s`,`left`],[`m`,`center`],[`l`,`right`]].map(([t,n])=>(0,v.jsx)(T,{frame:e,size:t,placement:n,width:260,title:`Размер ${t.toUpperCase()}`},t))})})},L=({frame:e,placement:t,resize:n=!1})=>(0,v.jsx)(T,{frame:e,size:`s`,placement:t,width:180,height:n?110:void 0,title:t,description:null,footer:!1,resize:n,body:(0,v.jsx)(l,{children:`PopupDF`})}),R={name:`Положение на экране`,render:()=>(0,v.jsx)(w,{height:400,children:e=>(0,v.jsx)(v.Fragment,{children:[`center`,`top`,`bottom`,`left`,`right`].map(t=>(0,v.jsx)(L,{frame:e,placement:t},t))})})},z={name:`Иконка ресайза в разных углах`,render:()=>(0,v.jsx)(w,{height:360,children:e=>(0,v.jsx)(v.Fragment,{children:[`top-left`,`top-right`,`bottom-left`,`bottom-right`].map(t=>(0,v.jsx)(L,{frame:e,placement:t,resize:!0},t))})})},B={name:`Header`,render:()=>(0,v.jsx)(O,{items:[{caption:`Header включён`,props:{}},{caption:`Header выключен`,props:{header:!1}}]})},V={name:`Footer`,render:()=>(0,v.jsx)(O,{items:[{caption:`Footer включён`,props:{}},{caption:`Footer выключен`,props:{footer:!1}}]})},H={name:`ResizeIcon`,render:()=>(0,v.jsx)(O,{items:[{caption:`ResizeIcon включена: иконка в правом нижнем углу`,props:{resize:!0,height:200}},{caption:`ResizeIcon выключена`,props:{}}]})},U={name:`Resize`,render:()=>(0,v.jsxs)(`div`,{children:[(0,v.jsx)(E,{children:`Потяните окно за иконку в правом нижнем углу`}),(0,v.jsx)(w,{height:380,children:e=>(0,v.jsx)(T,{frame:e,placement:`top-left`,width:320,height:220,resize:!0})})]})},W={name:`Draggable`,render:()=>(0,v.jsxs)(`div`,{children:[(0,v.jsx)(E,{children:`Перетащите окно мышью в другое место`}),(0,v.jsx)(w,{height:360,children:e=>(0,v.jsx)(T,{frame:e,width:320,draggable:!0})})]})},G={name:`Пара: заголовок`,render:()=>(0,v.jsx)(h,{goodText:`В Header всегда есть Title`,badText:`Header без Title: только описание и крестик`,good:(0,v.jsx)(w,{height:260,children:e=>(0,v.jsx)(T,{frame:e,width:280})}),bad:(0,v.jsx)(w,{height:260,children:e=>(0,v.jsx)(T,{frame:e,width:280,title:null})})})},we=`Фильтры по аналитике продаж за квартал по всем подразделениям и каналам`,Te=`Выберите блок, трайб и аллокацию, чтобы увидеть данные по плану продаж за выбранный квартал с разбивкой по каналам`,K={name:`Длинный Title`,render:()=>(0,v.jsx)(w,{height:260,children:e=>(0,v.jsx)(T,{frame:e,width:300,title:we,description:null})})},q={name:`Description`,render:()=>(0,v.jsx)(`div`,{style:D(260),children:[{caption:`С описанием`,description:`Подзаголовок, если нужен`},{caption:`Без описания`,description:null},{caption:`Длинное описание: 2 строки и подсказка`,description:Te}].map(({caption:e,description:t})=>(0,v.jsxs)(`div`,{children:[(0,v.jsx)(E,{children:e}),(0,v.jsx)(w,{height:240,children:e=>(0,v.jsx)(T,{frame:e,width:250,description:t,footer:!1})})]},e))})},J={name:`Close`,render:()=>(0,v.jsx)(O,{height:240,items:[{caption:`Close включена`,props:{footer:!1}},{caption:`Close выключена`,props:{footer:!1,close:!1}}]})},Y={name:`Back`,render:()=>(0,v.jsx)(w,{height:240,children:e=>(0,v.jsx)(T,{frame:e,width:320,back:!0,footer:!1})})},X={name:`subHeader`,render:()=>(0,v.jsx)(w,{height:280,children:e=>(0,v.jsx)(T,{frame:e,width:340,footer:!1,subHeader:(0,v.jsxs)(`div`,{style:{display:`flex`,gap:m.x4,alignItems:`center`,color:o.surfaceInfo},children:[(0,v.jsx)(ce,{size:`xs`,color:`inherit`}),(0,v.jsx)(s,{children:`Кастомный слот`})]})})})},Z={name:`Scroll в Body`,render:()=>(0,v.jsx)(w,{height:360,children:e=>(0,v.jsx)(T,{frame:e,width:320,height:320,body:(0,v.jsx)(C,{count:6})})})},Q={name:`Custom в Body`,render:()=>(0,v.jsx)(w,{height:380,children:e=>(0,v.jsx)(T,{frame:e,width:340,body:(0,v.jsx)(C,{count:3})})})},$={name:`LinkButton`,render:()=>(0,v.jsx)(O,{height:260,items:[{caption:`Две кнопки`,props:{}},{caption:`С LinkButton`,props:{link:!0,width:340}}]})},Ee=[`Playground`,`PairUse`,`PairHeight`,`SpacingLive`,`Sizes`,`Placements`,`ResizeCorners`,`HeaderToggle`,`FooterToggle`,`ResizeIconToggle`,`Resize`,`Draggable`,`PairTitle`,`LongTitle`,`Description`,`Close`,`Back`,`SubHeader`,`BodyScroll`,`BodyCustom`,`FooterLink`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Живая настройка',
  args: {
    Size: 'm',
    Placement: 'center',
    Header: true,
    Description: true,
    Close: true,
    Back: false,
    subHeader: false,
    Footer: true,
    LinkButton: false,
    ResizeIcon: false,
    Draggable: false
  },
  argTypes: {
    Size: {
      control: 'inline-radio',
      options: ['s', 'm', 'l'],
      description: 'Размер окна'
    },
    Placement: {
      control: 'select',
      options: PLACEMENTS,
      description: 'Положение окна на экране'
    },
    Header: {
      control: 'boolean',
      description: 'Шапка окна'
    },
    Description: {
      control: 'boolean',
      description: 'Описание под заголовком',
      if: {
        arg: 'Header',
        truthy: true
      }
    },
    Close: {
      control: 'boolean',
      description: 'Кнопка закрытия',
      if: {
        arg: 'Header',
        truthy: true
      }
    },
    Back: {
      control: 'boolean',
      description: 'Кнопка «Назад»',
      if: {
        arg: 'Header',
        truthy: true
      }
    },
    subHeader: {
      control: 'boolean',
      description: 'Кастомный контент под заголовком',
      if: {
        arg: 'Header',
        truthy: true
      }
    },
    Footer: {
      control: 'boolean',
      description: 'Блок с кнопками внизу окна'
    },
    LinkButton: {
      control: 'boolean',
      description: 'Дополнительная кнопка Link Button',
      if: {
        arg: 'Footer',
        truthy: true
      }
    },
    ResizeIcon: {
      control: 'boolean',
      description: 'Иконка ресайза: пользователь тянет окно и меняет размер'
    },
    Draggable: {
      control: 'boolean',
      description: 'Пользователь перетаскивает окно мышью'
    }
  },
  render: args => <Stage height={440}>
      {frame => <Window key={\`\${args.Size}-\${args.Placement}-\${String(args.ResizeIcon)}\`} frame={frame} size={args.Size} placement={args.Placement} width={396} header={args.Header} description={args.Description ? 'Подзаголовок, если нужен' : null} close={args.Close} back={args.Back} subHeader={args.subHeader ? <SlotStub>subHeader</SlotStub> : undefined} footer={args.Footer} link={args.LinkButton} resize={args.ResizeIcon} draggable={args.Draggable} body={<FilterFields count={2} />} />}
    </Stage>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Пара: когда не использовать',
  render: () => <DocPair goodText="Объёмный контент и действие: поля формы и кнопки" badText="Одна короткая справочная фраза" good={<Stage height={340}>
          {frame => <Window frame={frame} width={280} body={<FilterFields count={2} />} />}
        </Stage>} bad={<Stage height={340}>
          {frame => <Window frame={frame} width={280} title="Подсказка" description={null} footer={false} body={<BodyS>Сумма указана без НДС</BodyS>} />}
        </Stage>} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Пара: длинный контент',
  render: () => <DocPair goodText="Высота окна ограничена, Body прокручивается, кнопки на месте" badText="Окно выше видимой области, кнопки ушли за край" good={<Stage height={340}>
          {frame => <Window frame={frame} width={280} height={300} body={<FilterFields count={6} />} />}
        </Stage>} bad={<Stage height={340}>
          {frame => <Window frame={frame} width={280} placement="top" body={<FilterFields count={6} />} />}
        </Stage>} />
}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Отступы на живом компоненте',
  render: () => <div style={columns(380)}>
      <div>
        <Caption>Размер M</Caption>
        <SpacingWindow size="m" />
      </div>
      <div>
        <Caption>Размер S</Caption>
        <SpacingWindow size="s" />
      </div>
    </div>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Размеры S, M, L',
  render: () => <Stage height={300}>
      {frame => <>
          {([['s', 'left'], ['m', 'center'], ['l', 'right']] as const).map(([size, placement]) => <Window key={size} frame={frame} size={size} placement={placement} width={260} title={\`Размер \${size.toUpperCase()}\`} />)}
        </>}
    </Stage>
}`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Положение на экране',
  render: () => <Stage height={400}>
      {frame => <>
          {(['center', 'top', 'bottom', 'left', 'right'] as const).map(placement => <Mini key={placement} frame={frame} placement={placement} />)}
        </>}
    </Stage>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Иконка ресайза в разных углах',
  render: () => <Stage height={360}>
      {frame => <>
          {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const).map(placement => <Mini key={placement} frame={frame} placement={placement} resize />)}
        </>}
    </Stage>
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Header',
  render: () => <Duo items={[{
    caption: 'Header включён',
    props: {}
  }, {
    caption: 'Header выключен',
    props: {
      header: false
    }
  }]} />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Footer',
  render: () => <Duo items={[{
    caption: 'Footer включён',
    props: {}
  }, {
    caption: 'Footer выключен',
    props: {
      footer: false
    }
  }]} />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'ResizeIcon',
  render: () => <Duo items={[{
    caption: 'ResizeIcon включена: иконка в правом нижнем углу',
    props: {
      resize: true,
      height: 200
    }
  }, {
    caption: 'ResizeIcon выключена',
    props: {}
  }]} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Resize',
  render: () => <div>
      <Caption>Потяните окно за иконку в правом нижнем углу</Caption>
      <Stage height={380}>
        {frame => <Window frame={frame} placement="top-left" width={320} height={220} resize />}
      </Stage>
    </div>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Draggable',
  render: () => <div>
      <Caption>Перетащите окно мышью в другое место</Caption>
      <Stage height={360}>{frame => <Window frame={frame} width={320} draggable />}</Stage>
    </div>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Пара: заголовок',
  render: () => <DocPair goodText="В Header всегда есть Title" badText="Header без Title: только описание и крестик" good={<Stage height={260}>{frame => <Window frame={frame} width={280} />}</Stage>} bad={<Stage height={260}>{frame => <Window frame={frame} width={280} title={null} />}</Stage>} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Длинный Title',
  render: () => <Stage height={260}>{frame => <Window frame={frame} width={300} title={LONG_TITLE} description={null} />}</Stage>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Description',
  render: () => <div style={columns(260)}>
      {[{
      caption: 'С описанием',
      description: 'Подзаголовок, если нужен'
    }, {
      caption: 'Без описания',
      description: null
    }, {
      caption: 'Длинное описание: 2 строки и подсказка',
      description: LONG_DESCRIPTION
    }].map(({
      caption,
      description
    }) => <div key={caption}>
          <Caption>{caption}</Caption>
          <Stage height={240}>
            {frame => <Window frame={frame} width={250} description={description} footer={false} />}
          </Stage>
        </div>)}
    </div>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Close',
  render: () => <Duo height={240} items={[{
    caption: 'Close включена',
    props: {
      footer: false
    }
  }, {
    caption: 'Close выключена',
    props: {
      footer: false,
      close: false
    }
  }]} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Back',
  render: () => <Stage height={240}>{frame => <Window frame={frame} width={320} back footer={false} />}</Stage>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'subHeader',
  render: () => <Stage height={280}>
      {frame => <Window frame={frame} width={340} footer={false} subHeader={<div style={{
      display: 'flex',
      gap: s.x4,
      alignItems: 'center',
      color: surfaceInfo
    }}>
              <IconPlasma size="xs" color="inherit" />
              <BodyS>Кастомный слот</BodyS>
            </div>} />}
    </Stage>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Scroll в Body',
  render: () => <Stage height={360}>
      {frame => <Window frame={frame} width={320} height={320} body={<FilterFields count={6} />} />}
    </Stage>
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Custom в Body',
  render: () => <Stage height={380}>{frame => <Window frame={frame} width={340} body={<FilterFields count={3} />} />}</Stage>
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'LinkButton',
  render: () => <Duo height={260} items={[{
    caption: 'Две кнопки',
    props: {}
  }, {
    caption: 'С LinkButton',
    props: {
      link: true,
      width: 340
    }
  }]} />
}`,...$.parameters?.docs?.source}}}})))()}export{De as C,X as S,U as _,q as a,I as b,V as c,M as d,G as f,ye as g,A as h,J as i,B as l,R as m,Q as n,W as o,j as p,Z as r,$ as s,Y as t,K as u,z as v,F as x,H as y};