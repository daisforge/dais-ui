import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Fl as i,Gr as a,Il as o,qr as s,tn as c}from"./vendor-DypYV3P0.js";import{a as l,o as u}from"./styled-components-q78QE1Vm.js";import{Aa as d,ka as f}from"./@salutejs/sdds-finai-Cak6Qaz_.js";import{i as p,n as m,r as h}from"./sddsFinaiStories-CK6BJCb9.js";var g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{m(),g=t(n(),1),l(),c(),d(),o(),_=r(),{action:v}=__STORYBOOK_MODULE_ACTIONS__,y=v(`onOverlayClick`),b={title:`Overlay/Overlay`,decorators:h([s]),argTypes:{isClickable:{control:{type:`boolean`},table:{defaultValue:{summary:!0}}},withBlur:{control:{type:`boolean`},table:{defaultValue:{summary:!1}}},...a([`onOverlayClick`,`zIndex`])},tags:[`!autodocs`,`!test`],parameters:p()},x=u(f)`
    margin: 1rem;
    width: 15rem;
`,S=u(f)`
    position: fixed;
    top: 50%;
    left: 50%;
    z-index: 101;
    transform: translate(-50%, -50%);
    width: 15rem;
`,C=e=>{let[t,n]=(0,g.useState)(!1);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(x,{text:`Показать overlay`,onClick:()=>n(!0)}),t&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(i,{...e}),(0,_.jsx)(S,{view:`primary`,text:` Скрыть overlay`,onClick:()=>n(!1)})]})]})},w={args:{zIndex:`100`,backgroundColorProperty:`var(--overlay-soft)`,withBlur:!1,transparent:!1,isClickable:!0,onOverlayClick:y},render:e=>(0,_.jsx)(C,{...e})},T=[`Default`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    zIndex: '100',
    backgroundColorProperty: 'var(--overlay-soft)',
    withBlur: false,
    transparent: false,
    isClickable: true,
    onOverlayClick
  },
  render: args => <StoryDefault {...args} />
}`,...w.parameters?.docs?.source}}}})))()}E();export{w as Default,T as __namedExportsOrder,b as default};