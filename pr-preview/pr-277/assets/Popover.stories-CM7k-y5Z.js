import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Bf as i,If as a,Lf as o,Rf as s,Vf as c,zf as l}from"./vendor-BkL9tTI9.js";import{Cn as u,Dn as d,On as f,Xi as p,Zi as m,ca as h,da as g,la as _,ua as v,wn as y}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{i as b,n as x,r as S}from"./sddsFinaiStories-CHjSYBkU.js";var C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{x(),C=t(n(),1),m(),o(),c(),l(),g(),_(),f(),y(),w=r(),T={title:`_Beta/Overlay/Popover`,component:u,argTypes:{appearance:{options:[`default`,`closeInner`],control:{type:`select`}},placement:{options:[`top`,`top-start`,`top-end`,`right`,`right-start`,`right-end`,`bottom`,`bottom-start`,`bottom-end`,`left`,`left-start`,`left-end`],control:{type:`select`}},trigger:{options:[`click`,`hover`,`focus`],control:{type:`select`}},defaultOpened:{control:{type:`boolean`}},hasTail:{control:{type:`boolean`}},flip:{control:{type:`boolean`}},shift:{control:{type:`boolean`}},offset:{control:{type:`number`}},outsideClick:{control:{type:`boolean`}},delayOpen:{control:{type:`number`}},delayClose:{control:{type:`number`}},view:{options:[`action`,`info`],control:{type:`select`}},size:{options:[`m`,`s`],control:{type:`select`}}},args:{appearance:`default`,placement:`bottom`,trigger:`click`,defaultOpened:!1,hasTail:!0,flip:!1,shift:!1,offset:0,outsideClick:!0,delayOpen:0,delayClose:0,view:`action`,size:`m`},tags:[`!autodocs`,`!test`],parameters:b(),decorators:S()},E=e=>(C.useEffect(()=>{window.scrollTo((document.documentElement.scrollWidth-window.innerWidth)/2,(document.documentElement.scrollHeight-window.innerHeight)/2)},[]),(0,w.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`,width:`400vw`,height:`400vh`},children:(0,w.jsx)(u,{...e,target:(0,w.jsx)(v,{children:`Target`}),children:(0,w.jsx)(d,{view:e.view===`action`?void 0:`onDark`,children:(0,w.jsx)(p,{size:`m`,children:(0,w.jsxs)(a,{children:[(0,w.jsx)(i,{children:`Title`}),(0,w.jsx)(s,{children:`Description`}),(0,w.jsxs)(h,{style:{marginTop:`10px`},isCommonButtonStyles:!1,children:[(0,w.jsx)(v,{view:e.view===`action`?`accent`:`default`,children:`Label`}),(0,w.jsx)(v,{view:`secondary`,children:`Label`})]})]})})})})})),D={render:e=>(0,w.jsx)(E,{...e})},O=e=>{let{resizableDirections:t,resizableHiddenIcons:n,resizableDefaultSize:r,resizableMinWidth:i,resizableMinHeight:a,resizableMaxWidth:o,resizableMaxHeight:s,resizableIconSize:c,...l}=e;C.useEffect(()=>{window.scrollTo((document.documentElement.scrollWidth-window.innerWidth)/2,(document.documentElement.scrollHeight-window.innerHeight)/2)},[]);let d=[{num:1,color:`#e74c3c`},{num:2,color:`#3498db`},{num:3,color:`#f1c40f`},{num:4,color:`#27ae60`}];return(0,w.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`,width:`400vw`,height:`400vh`},children:(0,w.jsx)(u,{...l,resizable:{directions:t,hiddenIcons:n,defaultSize:r,minWidth:i,minHeight:a,maxWidth:o,maxHeight:s,iconSize:c},target:(0,w.jsx)(v,{children:`Target`}),children:(0,w.jsx)(`div`,{style:{width:`100%`,height:`100%`,display:`grid`,gridTemplateColumns:`1fr 1fr`,gridTemplateRows:`1fr 1fr`},children:d.map(({num:e,color:t})=>(0,w.jsx)(`div`,{style:{background:t,color:`white`,fontSize:`4vw`,display:`flex`,justifyContent:`center`,alignItems:`center`},children:e},e))})})})},k={argTypes:{resizableDirections:{control:`check`,options:[`top`,`top-right`,`right`,`bottom-right`,`bottom`,`bottom-left`,`left`,`top-left`]},resizableDefaultSize:{control:`object`},resizableHiddenIcons:{control:`check`,options:[`top-right`,`bottom-right`,`bottom-left`,`top-left`]},resizableMinWidth:{control:`number`},resizableMinHeight:{control:`number`},resizableMaxWidth:{control:`number`},resizableMaxHeight:{control:`number`},resizableIconSize:{control:{type:`select`},options:[`xs`,`s`,`m`]}},args:{resizableDirections:[`bottom-right`],resizableHiddenIcons:[],resizableIconSize:`s`,resizableDefaultSize:{width:300,height:300},resizableMinWidth:300,resizableMinHeight:300},render:e=>(0,w.jsx)(O,{...e})},A=[`Default`,`Resizable`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: (args: StoryProps) => <StoryDefault {...args} />
}`,...D.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  argTypes: {
    resizableDirections: {
      control: 'check',
      options: ['top', 'top-right', 'right', 'bottom-right', 'bottom', 'bottom-left', 'left', 'top-left']
    },
    resizableDefaultSize: {
      control: 'object'
    },
    resizableHiddenIcons: {
      control: 'check',
      options: ['top-right', 'bottom-right', 'bottom-left', 'top-left']
    },
    resizableMinWidth: {
      control: 'number'
    },
    resizableMinHeight: {
      control: 'number'
    },
    resizableMaxWidth: {
      control: 'number'
    },
    resizableMaxHeight: {
      control: 'number'
    },
    resizableIconSize: {
      control: {
        type: 'select'
      },
      options: ['xs', 's', 'm']
    }
  },
  args: {
    resizableDirections: ['bottom-right'],
    resizableHiddenIcons: [],
    resizableIconSize: 's',
    resizableDefaultSize: {
      width: 300,
      height: 300
    },
    resizableMinWidth: 300,
    resizableMinHeight: 300
  },
  render: (args: StoryProps) => <StoryResizable {...args} />
}`,...k.parameters?.docs?.source}}}})))()}j();export{D as Default,k as Resizable,A as __namedExportsOrder,T as default};