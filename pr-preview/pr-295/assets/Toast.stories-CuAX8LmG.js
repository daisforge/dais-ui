import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,Js as i,Ys as a,jr as o,qr as s,tn as c}from"./vendor-oMduCzsR.js";import{a as l,o as u}from"./styled-components-CMV6qvmi.js";import{Aa as d,an as f,in as p,ka as m,nn as h,on as g,rn as _}from"./@salutejs/sdds-finai-DtjNvnZB.js";import{i as v,n as y,r as b}from"./sddsFinaiStories-DC9LERgU.js";var x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{y(),t(),l(),c(),d(),p(),i(),g(),x=n(),{action:S}=__STORYBOOK_MODULE_ACTIONS__,{views:C}=o(f),w={title:`Overlay/Toast`,decorators:b([s]),argTypes:{view:{options:C,control:{type:`select`}},textColor:{control:`color`},...r([`textColor`,`closeIconType`,`size`,`role`,`onShow`,`onHide`,`contentLeft`])},tags:[`!autodocs`,`!test`],parameters:v()},T=e=>(0,x.jsx)(`svg`,{width:`100%`,viewBox:`0 0 24 24`,fill:`none`,...e,children:(0,x.jsx)(`path`,{d:`M11.501 21.28c1.088 0 1.978-.889 1.978-1.977H9.524c0 1.088.88 1.978 1.977 1.978zm5.933-5.932v-4.944c0-3.035-1.622-5.576-4.45-6.248v-.673c0-.82-.662-1.483-1.483-1.483-.82 0-1.483.662-1.483 1.483v.672c-2.838.673-4.45 3.204-4.45 6.25v4.943l-1.275 1.276c-.623.623-.188 1.69.692 1.69h13.022c.88 0 1.325-1.067.702-1.69l-1.275-1.276z`,fill:`currentColor`})}),E=u.div`
    transform: translateX(50%);
`,D=u.div`
    display: flex;
    gap: 0.5rem;
`,O={args:{text:`Текст всплывающего уведомления`,textColor:void 0,view:`default`,closeIconType:`default`,size:`m`,hasClose:!0,enableContentLeft:!0,pilled:!1},render:({enableContentLeft:e,...t})=>(0,x.jsx)(E,{children:(0,x.jsx)(h,{contentLeft:e&&(0,x.jsx)(T,{width:`1rem`,height:`1rem`}),...t})})},k=({text:e,position:t,timeout:n,fade:r,offset:i,pilled:o,view:s,size:c,hasClose:l,enableContentLeft:u,closeIconType:d,textColor:f})=>{let{showToast:p,hideToast:h}=a(),g=u&&(0,x.jsx)(T,{width:`1rem`,height:`1rem`});return(0,x.jsxs)(D,{children:[(0,x.jsx)(m,{onClick:h,children:`Скрыть уведомление`}),(0,x.jsx)(m,{onClick:()=>{p({text:e,position:t,offset:i,timeout:n,fade:r,contentLeft:g,pilled:o,view:s,size:c,hasClose:l,closeIconType:d,textColor:f,onHide:S(`onHide`),onShow:S(`onShow`)})},children:`Показать уведомление`})]})},A={argTypes:{position:{options:[`top`,`bottom`],control:{type:`inline-radio`}}},args:{...O.args,position:`bottom`,fade:!0,offset:0,timeout:3e3,role:`alert`},parameters:{chromatic:{disable:!0}},render:e=>(0,x.jsx)(_,{children:(0,x.jsx)(k,{...e})})},j=[`ToastComponent`,`LiveDemo`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Текст всплывающего уведомления',
    textColor: undefined,
    view: 'default',
    closeIconType: 'default',
    size: 'm',
    hasClose: true,
    enableContentLeft: true,
    pilled: false
  },
  render: ({
    enableContentLeft,
    ...args
  }) => <ToastContainer>
            <Toast contentLeft={enableContentLeft && <BellIcon width="1rem" height="1rem" />} {...args} />
        </ToastContainer>
}`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  argTypes: {
    position: {
      options: ['top', 'bottom'],
      control: {
        type: 'inline-radio'
      }
    }
  },
  args: {
    ...ToastComponent.args,
    position: 'bottom',
    fade: true,
    offset: 0,
    timeout: 3000,
    role: 'alert'
  },
  parameters: {
    chromatic: {
      disable: true
    }
  },
  render: args => <ToastProvider>
            <StoryLiveDemo {...args} />
        </ToastProvider>
}`,...A.parameters?.docs?.source}}}})))()}M();export{A as LiveDemo,O as ToastComponent,j as __namedExportsOrder,w as default};