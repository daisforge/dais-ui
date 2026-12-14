import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Ks as r,Nr as i,Yr as a,qr as o,qs as s,tn as c}from"./vendor-BW9MNfFy.js";import{a as l,o as u}from"./styled-components-Bjgjcwps.js";import{Na as d,Pa as f,cn as p,ln as m,on as h,sn as g,un as _}from"./@salutejs/sdds-finai-kbLcfHy0.js";import{i as v,n as y,r as b}from"./sddsFinaiStories-DoOjmMB-.js";var x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{y(),t(),l(),c(),f(),p(),r(),_(),x=n(),{action:S}=__STORYBOOK_MODULE_ACTIONS__,{views:C}=i(m),w={title:`Overlay/Toast`,decorators:b([a]),argTypes:{view:{options:C,control:{type:`select`}},textColor:{control:`color`},...o([`textColor`,`closeIconType`,`size`,`role`,`onShow`,`onHide`,`contentLeft`])},tags:[`!autodocs`,`!test`],parameters:v()},T=e=>(0,x.jsx)(`svg`,{width:`100%`,viewBox:`0 0 24 24`,fill:`none`,...e,children:(0,x.jsx)(`path`,{d:`M11.501 21.28c1.088 0 1.978-.889 1.978-1.977H9.524c0 1.088.88 1.978 1.977 1.978zm5.933-5.932v-4.944c0-3.035-1.622-5.576-4.45-6.248v-.673c0-.82-.662-1.483-1.483-1.483-.82 0-1.483.662-1.483 1.483v.672c-2.838.673-4.45 3.204-4.45 6.25v4.943l-1.275 1.276c-.623.623-.188 1.69.692 1.69h13.022c.88 0 1.325-1.067.702-1.69l-1.275-1.276z`,fill:`currentColor`})}),E=u.div`
    transform: translateX(50%);
`,D=u.div`
    display: flex;
    gap: 0.5rem;
`,O={args:{text:`Текст всплывающего уведомления`,textColor:void 0,view:`default`,closeIconType:`default`,size:`m`,hasClose:!0,enableContentLeft:!0,pilled:!1},render:({enableContentLeft:e,...t})=>(0,x.jsx)(E,{children:(0,x.jsx)(h,{contentLeft:e&&(0,x.jsx)(T,{width:`1rem`,height:`1rem`}),...t})})},k=({text:e,position:t,timeout:n,fade:r,offset:i,pilled:a,view:o,size:c,hasClose:l,enableContentLeft:u,closeIconType:f,textColor:p})=>{let{showToast:m,hideToast:h}=s(),g=u&&(0,x.jsx)(T,{width:`1rem`,height:`1rem`});return(0,x.jsxs)(D,{children:[(0,x.jsx)(d,{onClick:h,children:`Скрыть уведомление`}),(0,x.jsx)(d,{onClick:()=>{m({text:e,position:t,offset:i,timeout:n,fade:r,contentLeft:g,pilled:a,view:o,size:c,hasClose:l,closeIconType:f,textColor:p,onHide:S(`onHide`),onShow:S(`onShow`)})},children:`Показать уведомление`})]})},A={argTypes:{position:{options:[`top`,`bottom`],control:{type:`inline-radio`}}},args:{...O.args,position:`bottom`,fade:!0,offset:0,timeout:3e3,role:`alert`},parameters:{chromatic:{disable:!0}},render:e=>(0,x.jsx)(g,{children:(0,x.jsx)(k,{...e})})},j=[`ToastComponent`,`LiveDemo`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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