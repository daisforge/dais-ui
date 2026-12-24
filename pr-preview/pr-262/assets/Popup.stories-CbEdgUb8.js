import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Af as i,Gl as a,Jl as o,Wl as s,kf as c,ql as l,qr as u,tn as d}from"./vendor-BrRotSVu.js";import{a as f,o as p}from"./styled-components-DXVvWkw3.js";import{Aa as m,ka as h,vr as g,yr as _}from"./@salutejs/sdds-finai-BsdYmiZS.js";import{i as v,n as y,r as b}from"./sddsFinaiStories-C9BOQJJU.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{y(),x=t(n(),1),f(),d(),i(),m(),_(),o(),a(),S=r(),C={title:`Overlay/Popup`,component:g,decorators:b([u]),parameters:v({docs:{story:{inline:!1,iframeHeight:`30rem`}},controls:{include:[`placement`,`offsetX`,`offsetY`]}}),argTypes:{placement:{options:[`center`,`top`,`bottom`,`right`,`left`,`top-right`,`top-left`,`bottom-right`,`bottom-left`],control:{type:`select`}},offsetX:{control:{type:`number`},table:{defaultValue:{summary:0}}},offsetY:{control:{type:`number`},table:{defaultValue:{summary:0}}},draggableDisabled:{control:`boolean`},resizableDisabled:{control:`boolean`},resizableDirections:{control:`check`,options:[`top`,`top-right`,`right`,`bottom-right`,`bottom`,`bottom-left`,`left`,`top-left`]},resizableDefaultSize:{control:`object`},resizableHiddenIcons:{control:`check`,options:[`top-right`,`bottom-right`,`bottom-left`,`top-left`]},resizableMinWidth:{control:`number`},resizableMinHeight:{control:`number`},resizableMaxWidth:{control:`number`},resizableMaxHeight:{control:`number`},resizableIconSize:{control:{type:`select`},options:[`xs`,`s`,`m`]}},tags:[`!autodocs`,`!test`]},w=p(h)`
    margin-top: 1rem;
    width: 15rem;
`,T=p.div`
    height: 1200px;
`,E=p.div`
    margin-top: 1rem;
    width: 400px;
    height: 500px;
    background: var(--surface-solid-tertiary);
    position: absolute;

    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 1rem;

    top: 0;
    right: 0;
`,D=p.div`
    background: var(--surface-solid-secondary);
    padding: 1rem;
`,O=p.div`
    background: var(--surface-solid-secondary);
    padding: 1rem;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    border-radius: 1rem;
`,k=p(g)`
    && .${l.root} {
        animation: fadeIn 1s forwards;
    }

    &&.${l.endAnimation} .${l.root} {
        animation: fadeOut 1s forwards;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }

        to {
            opacity: 1;
        }
    }

    @keyframes fadeOut {
        from {
            opacity: 1;
        }

        to {
            opacity: 0;
        }
    }
`,A=p(g)`
    && .${l.root} {
        opacity: 1;
        transition: opacity 0.5s 0.1s;
    }

    &&.${l.endTransition} .${l.root} {
        opacity: 0;
        transition: opacity 0.5s 0.1s;
    }
`,j=({placement:e,offsetX:t,offsetY:n})=>{let[r,i]=x.useState(!1),[a,o]=x.useState(!1),l=x.useRef(null);return(0,S.jsx)(c,{children:(0,S.jsx)(T,{children:(0,S.jsxs)(s,{children:[(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`},children:[(0,S.jsx)(w,{text:`Открыть в document`,onClick:()=>o(!0)}),(0,S.jsx)(w,{text:`Открыть во Frame`,onClick:()=>i(!0)})]}),(0,S.jsx)(k,{id:`popupA`,withAnimation:!0,frame:l,opened:r,placement:e,offset:[t,n],children:(0,S.jsxs)(D,{children:[(0,S.jsx)(h,{onClick:()=>i(!1),children:`Close`}),(0,S.jsx)(S.Fragment,{children:`Content`})]})}),(0,S.jsx)(E,{ref:l,children:(0,S.jsx)(S.Fragment,{children:`Frame`})}),(0,S.jsx)(A,{id:`popupB`,withAnimation:!0,frame:`document`,opened:a,placement:e,offset:[t,n],children:(0,S.jsxs)(D,{children:[(0,S.jsx)(h,{onClick:()=>o(!1),children:`Close`}),(0,S.jsx)(S.Fragment,{children:`Content`})]})})]})})})},M={args:{placement:`center`,offsetX:0,offsetY:0},render:e=>(0,S.jsx)(j,{...e})},N=({placement:e,offsetX:t,offsetY:n,resizableDirections:r,draggableDisabled:i,resizableDisabled:a,resizableHiddenIcons:o,resizableDefaultSize:l,resizableMinWidth:u,resizableMinHeight:d,resizableMaxWidth:f,resizableMaxHeight:p,resizableIconSize:m})=>{let[_,v]=(0,x.useState)(!1);return(0,S.jsx)(c,{children:(0,S.jsx)(T,{children:(0,S.jsxs)(s,{children:[(0,S.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`},children:(0,S.jsx)(w,{text:`Открыть popup`,onClick:()=>v(!0)})}),(0,S.jsx)(g,{id:`popup`,opened:_,placement:e,offset:[t,n],draggable:!i,resizable:{disabled:a,directions:r,hiddenIcons:o,defaultSize:l,minWidth:u,minHeight:d,maxWidth:f,maxHeight:p,iconSize:m},children:(0,S.jsxs)(O,{children:[(0,S.jsx)(S.Fragment,{children:`Content`}),(0,S.jsx)(`br`,{}),(0,S.jsx)(h,{stretching:`filled`,onClick:()=>v(!1),children:`Close`})]})})]})})})},P={name:`Resizable/Draggable`,args:{placement:`center`,offsetX:0,offsetY:0,draggableDisabled:!1,resizableDisabled:!1,resizableDirections:[`bottom-right`],resizableHiddenIcons:[],resizableIconSize:`s`,resizableDefaultSize:{width:200,height:100},resizableMinWidth:200,resizableMinHeight:100},parameters:{controls:{include:[`placement`,`offsetX`,`offsetY`,`draggableDisabled`,`resizableDisabled`,`resizableDirections`,`resizableHiddenIcons`,`resizableDefaultSize`,`resizableMinWidth`,`resizableMinHeight`,`resizableMaxWidth`,`resizableMaxHeight`,`resizableIconSize`]}},render:e=>(0,S.jsx)(N,{...e})},F=[`PopupDemo`,`Resizable`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'center',
    offsetX: 0,
    offsetY: 0
  },
  render: args => <StoryPopup {...args} />
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Resizable/Draggable',
  args: {
    placement: 'center',
    offsetX: 0,
    offsetY: 0,
    draggableDisabled: false,
    resizableDisabled: false,
    resizableDirections: ['bottom-right'],
    resizableHiddenIcons: [],
    resizableIconSize: 's',
    resizableDefaultSize: {
      width: 200,
      height: 100
    },
    resizableMinWidth: 200,
    resizableMinHeight: 100
  },
  parameters: {
    controls: {
      include: ['placement', 'offsetX', 'offsetY', 'draggableDisabled', 'resizableDisabled', 'resizableDirections', 'resizableHiddenIcons', 'resizableDefaultSize', 'resizableMinWidth', 'resizableMinHeight', 'resizableMaxWidth', 'resizableMaxHeight', 'resizableIconSize']
    }
  },
  render: args => <StoryPopupResizable {...args} />
}`,...P.parameters?.docs?.source}}}})))()}I();export{M as PopupDemo,P as Resizable,F as __namedExportsOrder,C as default};