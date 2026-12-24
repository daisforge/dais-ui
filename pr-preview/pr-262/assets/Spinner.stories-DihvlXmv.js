import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Gr as i,jr as a,qr as o,tn as s}from"./vendor-BrRotSVu.js";import{a as c,n as l,o as u}from"./styled-components-DXVvWkw3.js";import{Aa as d,Bn as f,Kr as p,Rn as m,Vn as h,ka as g,ui as _,zn as v}from"./@salutejs/sdds-finai-BsdYmiZS.js";import{i as y,n as b,r as x}from"./sddsFinaiStories-C9BOQJJU.js";var S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{b(),S=t(n(),1),c(),s(),d(),_(),h(),v(),C=r(),{views:w,sizes:T}=a(f),E={title:`Data Display/Spinner`,decorators:x([o]),component:m,argTypes:{size:{options:T,control:{type:`select`}},view:{options:w,control:{type:`select`}},...i([`color`,`theme`,`as`,`forwardedAs`])},tags:[`!autodocs`,`!test`],parameters:y()},D={args:{size:`m`,view:`default`}},O=l`
    &::after {
        display: block;
    }
`,k=u.div`
    &::after {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;

        content: '';
        display: none;
        background: var(--surface-transparent-primary);
    }

    ${({$loading:e})=>e&&O}
`,A=u(m)`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
`,j=e=>{let[t,n]=(0,S.useState)(!1),r=(0,S.useRef)(null);return(0,S.useEffect)(()=>{t&&(r.current&&clearTimeout(r.current),r.current=setTimeout(()=>n(!1),1e4))},[t]),(0,C.jsxs)(k,{$loading:t,children:[(0,C.jsx)(p,{id:`example-live-text`,mb:`8x`,children:`При нажатии кнопки приложение будет на 10 секунд переведено в состояние загрузки, отображая при этом индикатор Spinner, который не может быть сфокусирован и не доступен для взаимодействия. Через 10 секунд кнопку снова станет возможно нажать.`}),(0,C.jsx)(g,{text:t?`Загрузка`:`Нажмите`,onClick:()=>n(!0),"aria-busy":t,"aria-describedby":`example-live-text`,disabled:t}),t&&(0,C.jsx)(A,{...e})]})},M={render:e=>(0,C.jsx)(j,{...e})},N={argTypes:{...i([`size`]),width:{control:{type:`text`}},height:{control:{type:`text`}}},args:{width:`100px`,height:`100px`}},P=[`Default`,`Live`,`CustomSize`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'm',
    view: 'default'
  }
}`,...D.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => <StoryLive {...args} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  argTypes: {
    ...disableProps(['size']),
    width: {
      control: {
        type: 'text'
      }
    },
    height: {
      control: {
        type: 'text'
      }
    }
  },
  args: {
    width: '100px',
    height: '100px'
  }
}`,...N.parameters?.docs?.source}}}})))()}F();export{N as CustomSize,D as Default,M as Live,P as __namedExportsOrder,E as default};