import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Nr as i,Yr as a,qr as o,tn as s}from"./vendor-BW9MNfFy.js";import{a as c,n as l,o as u}from"./styled-components-Bjgjcwps.js";import{Gn as d,Hn as f,Na as p,Pa as m,Un as h,Wn as g,Xr as _,mi as v}from"./@salutejs/sdds-finai-kbLcfHy0.js";import{i as y,n as b,r as x}from"./sddsFinaiStories-DoOjmMB-.js";function S(){return(S=e((()=>{s()})))()}var C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{b(),C=t(n(),1),c(),s(),S(),m(),v(),h(),d(),w=r(),{views:T,sizes:E}=i(g),D={title:`Data Display/Spinner`,decorators:x([a]),component:f,argTypes:{size:{options:E,control:{type:`select`}},view:{options:T,control:{type:`select`}},...o([`color`,`theme`,`as`,`forwardedAs`])},tags:[`!autodocs`,`!test`],parameters:y()},O={args:{size:`m`,view:`default`}},k=u.div`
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

    ${({$loading:e})=>e&&l`
            &::after {
                display: block;
            }
        `}
`,A=u(f)`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
`,j=e=>{let[t,n]=(0,C.useState)(!1),r=(0,C.useRef)(null);return(0,C.useEffect)(()=>{t&&(r.current&&clearTimeout(r.current),r.current=setTimeout(()=>n(!1),1e4))},[t]),(0,w.jsxs)(k,{$loading:t,children:[(0,w.jsx)(_,{id:`example-live-text`,mb:`8x`,children:`При нажатии кнопки приложение будет на 10 секунд переведено в состояние загрузки, отображая при этом индикатор Spinner, который не может быть сфокусирован и не доступен для взаимодействия. Через 10 секунд кнопку снова станет возможно нажать.`}),(0,w.jsx)(p,{text:t?`Загрузка`:`Нажмите`,onClick:()=>n(!0),"aria-busy":t,"aria-describedby":`example-live-text`,disabled:t}),t&&(0,w.jsx)(A,{...e})]})},M={render:e=>(0,w.jsx)(j,{...e})},N={argTypes:{...o([`size`]),width:{control:{type:`text`}},height:{control:{type:`text`}}},args:{width:`100px`,height:`100px`}},P=[`Default`,`Live`,`CustomSize`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'm',
    view: 'default'
  }
}`,...O.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}}})))()}F();export{N as CustomSize,O as Default,M as Live,P as __namedExportsOrder,D as default};