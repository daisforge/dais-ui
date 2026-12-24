import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Df as i,Gl as a,Gr as o,Hl as s,Kl as c,Ml as l,Nl as u,Of as d,Ul as f,qr as p,tn as m}from"./vendor-CMEBp4W4.js";import{a as h,n as g,o as _}from"./styled-components-CTV80WJk.js";import{Aa as v,Tr as y,ka as b,wr as x}from"./@salutejs/sdds-finai-DwTdXJ_r.js";import{i as S,r as C}from"./TextField-BWw0XSFN.js";import{i as w,n as T,r as E}from"./sddsFinaiStories-BR_EDgnx.js";var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{T(),D=t(n(),1),h(),m(),d(),v(),S(),f(),c(),y(),u(),O=r(),k={title:`Overlay/Modal`,decorators:E([p]),parameters:w({docs:{story:{inline:!1,iframeHeight:`30rem`}}}),argTypes:{...o([`hasBody`]),placement:{options:[`center`,`top`,`bottom`,`right`,`left`,`top-right`,`top-left`,`bottom-right`,`bottom-left`],control:{type:`select`},table:{defaultValue:{summary:`center`}}},offsetX:{control:{type:`number`},table:{defaultValue:{summary:0}}},offsetY:{control:{type:`number`},table:{defaultValue:{summary:0}}},closeOnEsc:{control:{type:`boolean`},table:{defaultValue:{summary:!0}}},closeOnOverlayClick:{control:{type:`boolean`},table:{defaultValue:{summary:!0}}},withBlur:{control:{type:`boolean`},table:{defaultValue:{summary:!1}}},draggableDisabled:{control:`boolean`},resizableDisabled:{control:`boolean`},resizableDirections:{control:`check`,options:[`top`,`top-right`,`right`,`bottom-right`,`bottom`,`bottom-left`,`left`,`top-left`]},resizableHiddenIcons:{control:`check`,options:[`top-right`,`bottom-right`,`bottom-left`,`top-left`]},resizableDefaultSize:{control:`object`},resizableMinWidth:{control:`number`},resizableMinHeight:{control:`number`},resizableMaxWidth:{control:`number`},resizableMaxHeight:{control:`number`},resizableIconSize:{control:{type:`select`},options:[`xs`,`s`,`m`]}},tags:[`!autodocs`,`!test`]},A=_(b)`
    margin-top: 1rem;
    width: 15rem;
`,j=_.div`
    height: 1200px;
`,M=_.div`
    background: var(--surface-solid-secondary);
    padding: 1rem;
`,N=_.div`
    display: flex;
    flex-direction: column;
`,P=_(x)`
    && > .${a.root}, .${l.overlay} {
        animation: fadeIn 1s forwards;
    }

    &&.${a.endAnimation} .${a.root} {
        animation: fadeOut 1s forwards;
    }

    &&.${a.endAnimation} .${l.overlay} {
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
`,F=({placement:e,offsetX:t,offsetY:n,...r})=>{let[a,o]=(0,D.useState)(!1),[c,l]=(0,D.useState)(!1),[u,d]=(0,D.useState)(!1);return(0,O.jsx)(i,{children:(0,O.jsx)(j,{children:(0,O.jsxs)(s,{children:[(0,O.jsx)(N,{children:(0,O.jsx)(A,{text:`Открыть A`,onClick:()=>o(!0)})}),(0,O.jsxs)(P,{id:`modalA`,frame:`theme-root`,withAnimation:!0,onClose:()=>o(!1),opened:a,placement:e,offset:[t,n],hasBody:!0,...r,children:[(0,O.jsx)(b,{onClick:()=>o(!1),children:`Close`}),(0,O.jsx)(N,{children:(0,O.jsx)(A,{text:`Открыть B`,onClick:()=>l(!0)})}),(0,O.jsxs)(x,{id:`modalB`,frame:`theme-root`,onClose:()=>l(!1),opened:c,placement:`left`,offset:[t,n],hasBody:!0,...r,children:[(0,O.jsx)(b,{style:{marginRight:`1rem`},onClick:()=>l(!1),children:`Close`}),(0,O.jsx)(N,{children:(0,O.jsx)(A,{text:`Открыть C`,onClick:()=>d(!0)})}),(0,O.jsxs)(x,{id:`modalC`,frame:`theme-root`,onClose:()=>d(!1),opened:u,placement:`top`,offset:[t,n],hasBody:!0,...r,children:[(0,O.jsx)(b,{style:{marginRight:`1rem`},onClick:()=>d(!1),children:`Close`}),(0,O.jsx)(O.Fragment,{children:`Content`})]})]})]})]})})})},I=({placement:e,offsetX:t,offsetY:n,...r})=>{let[a,o]=(0,D.useState)(!1),[c,l]=(0,D.useState)(!1),[u,d]=(0,D.useState)(!1);return(0,O.jsx)(i,{children:(0,O.jsx)(j,{children:(0,O.jsxs)(s,{children:[(0,O.jsx)(N,{children:(0,O.jsx)(A,{text:`Открыть A`,onClick:()=>o(!0)})}),(0,O.jsx)(P,{id:`modalA`,frame:`theme-root`,withAnimation:!0,onClose:()=>o(!1),opened:a,placement:e,offset:[t,n],...r,children:(0,O.jsxs)(M,{children:[(0,O.jsx)(b,{onClick:()=>o(!1),children:`Close`}),(0,O.jsx)(N,{children:(0,O.jsx)(A,{text:`Открыть B`,onClick:()=>l(!0)})}),(0,O.jsx)(x,{id:`modalB`,frame:`theme-root`,onClose:()=>l(!1),opened:c,placement:`left`,offset:[t,n],...r,children:(0,O.jsxs)(M,{children:[(0,O.jsx)(b,{style:{marginRight:`1rem`},onClick:()=>l(!1),children:`Close`}),(0,O.jsx)(N,{children:(0,O.jsx)(A,{text:`Открыть C`,onClick:()=>d(!0)})}),(0,O.jsx)(x,{id:`modalC`,frame:`theme-root`,onClose:()=>d(!1),opened:u,placement:`top`,offset:[t,n],...r,children:(0,O.jsxs)(M,{children:[(0,O.jsx)(b,{style:{marginRight:`1rem`},onClick:()=>d(!1),children:`Close`}),(0,O.jsx)(O.Fragment,{children:`Content`})]})})]})})]})})]})})})},L={args:{placement:`center`,withBlur:!1,closeOnEsc:!0,closeOnOverlayClick:!0,offsetX:0,offsetY:0,hasClose:!0},argTypes:{hasClose:{control:{type:`boolean`}}},render:e=>(0,O.jsx)(F,{...e})},R={args:{placement:`center`,withBlur:!1,closeOnEsc:!0,closeOnOverlayClick:!0,offsetX:0,offsetY:0},render:e=>(0,O.jsx)(I,{...e})},z=_(x)`
    /* stylelint-disable */
    ${({placement:e})=>e===`center`?g`
                  --initial-position: -50%, 100%;
                  --end-position: -50%, -50%;
              `:g`
                  --initial-position: 0, 100%;
                  --end-position: 0, -50%;
              `}

    && .${a.root} {
        animation: fadeIn 1s forwards;
    }

    &&.${a.endAnimation} .${a.root} {
        animation: fadeOut 1s forwards;
    }

    && .${l.overlay} {
        animation: overlayFadeIn 1s forwards;
    }

    &&.${a.endAnimation} .${l.overlay} {
        animation: overlayFadeOut 1s forwards;
    }
    /* stylelint-enable */

    @keyframes overlayFadeIn {
        from {
            opacity: 0;
        }

        to {
            opacity: 1;
        }
    }

    @keyframes overlayFadeOut {
        from {
            opacity: 1;
        }

        to {
            opacity: 0;
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translate(var(--initial-position));
        }

        to {
            opacity: 1;
            transform: translate(var(--end-position));
        }
    }

    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translate(var(--end-position));
        }

        to {
            opacity: 0;
            transform: translate(var(--initial-position));
        }
    }
`,B=({placement:e,offsetX:t,offsetY:n,...r})=>{let a=(0,D.useRef)(null),[o,c]=(0,D.useState)(!1),l=(0,D.useCallback)(()=>{c(!1)},[]);return(0,O.jsx)(i,{children:(0,O.jsxs)(s,{children:[(0,O.jsx)(b,{view:`default`,text:`Открыть новое модальное окно`,onClick:()=>c(!o)}),(0,O.jsx)(z,{id:`modal`,frame:`theme-root`,withAnimation:!0,onClose:()=>c(!1),opened:o,placement:e,offset:[t,n],initialFocusRef:a,...r,children:(0,O.jsxs)(M,{children:[(0,O.jsx)(C,{value:`Text`,onChange:()=>{}}),(0,O.jsx)(C,{ref:a,value:`Text2`,onChange:()=>{}}),(0,O.jsx)(b,{text:`Закрыть`,onClick:l})]})})]})})},V={args:{placement:`bottom`,withAnimation:!0,withBlur:!1,closeOnEsc:!0,closeOnOverlayClick:!0,offsetX:0,offsetY:0},render:e=>(0,O.jsx)(B,{...e})},H=({placement:e,offsetX:t,offsetY:n,resizableDirections:r,draggableDisabled:a,resizableDisabled:o,resizableHiddenIcons:c,resizableDefaultSize:l,resizableMinWidth:u,resizableMinHeight:d,resizableMaxWidth:f,resizableMaxHeight:p,resizableIconSize:m,...h})=>{let[g,_]=(0,D.useState)(!1);return(0,O.jsx)(i,{children:(0,O.jsx)(j,{children:(0,O.jsxs)(s,{children:[(0,O.jsx)(b,{text:`Открыть`,onClick:()=>_(!0)}),(0,O.jsxs)(x,{frame:`theme-root`,onClose:()=>_(!1),opened:g,placement:e,offset:[t,n],hasBody:!0,draggable:!a,resizable:{disabled:o,directions:r,hiddenIcons:c,defaultSize:l,minWidth:u,minHeight:d,maxWidth:f,maxHeight:p,iconSize:m},...h,children:[`Content`,(0,O.jsx)(`br`,{}),(0,O.jsx)(b,{stretching:`filled`,onClick:()=>_(!1),children:`Close`})]})]})})})},U={name:`Resizable/Draggable`,args:{placement:`center`,withBlur:!1,closeOnEsc:!0,closeOnOverlayClick:!0,offsetX:0,offsetY:0,hasClose:!0,draggableDisabled:!1,resizableDisabled:!1,resizableDirections:[`bottom-right`],resizableHiddenIcons:[],resizableIconSize:`s`,resizableDefaultSize:{width:300,height:150},resizableMinWidth:300,resizableMinHeight:150},argTypes:{hasClose:{control:{type:`boolean`}}},parameters:{controls:{include:[`placement`,`withBlur`,`closeOnEsc`,`closeOnOverlayClick`,`offsetX`,`offsetY`,`hasClose`,`draggableDisabled`,`resizableDisabled`,`resizableDirections`,`resizableHiddenIcons`,`resizableDefaultSize`,`resizableMinWidth`,`resizableMinHeight`,`resizableMaxWidth`,`resizableMaxHeight`,`resizableIconSize`]}},render:e=>(0,O.jsx)(H,{...e})},W=[`Default`,`CustomModalDemo`,`ModalBottomAnimation`,`Resizable`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'center',
    withBlur: false,
    closeOnEsc: true,
    closeOnOverlayClick: true,
    offsetX: 0,
    offsetY: 0,
    hasClose: true
  },
  argTypes: {
    hasClose: {
      control: {
        type: 'boolean'
      }
    }
  },
  render: args => <StoryModalDemo {...args} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'center',
    withBlur: false,
    closeOnEsc: true,
    closeOnOverlayClick: true,
    offsetX: 0,
    offsetY: 0
  },
  render: args => <StoryCustomModalDemo {...args} />
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'bottom',
    withAnimation: true,
    withBlur: false,
    closeOnEsc: true,
    closeOnOverlayClick: true,
    offsetX: 0,
    offsetY: 0
  },
  render: args => <StoryModalAnimationDemo {...args} />
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Resizable/Draggable',
  args: {
    placement: 'center',
    withBlur: false,
    closeOnEsc: true,
    closeOnOverlayClick: true,
    offsetX: 0,
    offsetY: 0,
    hasClose: true,
    draggableDisabled: false,
    resizableDisabled: false,
    resizableDirections: ['bottom-right'],
    resizableHiddenIcons: [],
    resizableIconSize: 's',
    resizableDefaultSize: {
      width: 300,
      height: 150
    },
    resizableMinWidth: 300,
    resizableMinHeight: 150
  },
  argTypes: {
    hasClose: {
      control: {
        type: 'boolean'
      }
    }
  },
  parameters: {
    controls: {
      include: ['placement', 'withBlur', 'closeOnEsc', 'closeOnOverlayClick', 'offsetX', 'offsetY', 'hasClose', 'draggableDisabled', 'resizableDisabled', 'resizableDirections', 'resizableHiddenIcons', 'resizableDefaultSize', 'resizableMinWidth', 'resizableMinHeight', 'resizableMaxWidth', 'resizableMaxHeight', 'resizableIconSize']
    }
  },
  render: args => <StoryModalResizable {...args} />
}`,...U.parameters?.docs?.source}}}})))()}G();export{R as CustomModalDemo,L as Default,V as ModalBottomAnimation,U as Resizable,W as __namedExportsOrder,k as default};