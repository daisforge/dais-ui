import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Mf as r,Nf as i,Xc as a,Zc as o,jf as s,jr as c,kr as l,zt as u}from"./vendor-BNYgE0kf.js";import{a as d,o as f}from"./styled-components-DgylYlVj.js";import{Jr as p,ga as m,ha as h,n as g,t as _,ui as v}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{i as y,n as b,r as x}from"./sddsFinaiStories-56fZXwEl.js";var S;function C(){return(C=e((()=>{S=()=>{let{IS_DRAFT:e=!1}={BASE_URL:`/dais-ui/pr-preview/pr-301/`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,STORYBOOK:`true`,STORYBOOK_BASE_PATH:`/dais-ui/pr-preview/pr-301/`};return e}})))()}var w;function T(){return(T=e((()=>{r(),w=(e,t)=>s(i(e,t))})))()}var E,D,O,k,A,j,M;function N(){return(N=e((()=>{b(),t(),d(),u(),o(),v(),C(),T(),m(),g(),E=n(),D=S()?_:h,O=w(a,D),k={title:`Data Display/Divider`,decorators:x([c]),argTypes:{orientation:{options:[`horizontal`,`vertical`],control:{type:`select`},table:{defaultValue:{summary:`horizontal`}}},view:{options:[`default`,`dark`,`light`,`inverse`],control:{type:`select`},table:{defaultValue:{summary:`default`}}},...l([`size`])},tags:[`!autodocs`,`!test`],parameters:y()},A=f.div`
    display: inline-flex;
    gap: 0.5rem;
    padding: 1rem;
    background: #aab1e9;
    align-items: center;
    justify-content: center;
    flex-direction: ${e=>e.orientation===`horizontal`?`column`:`row`};
`,j={args:{view:`default`,orientation:`horizontal`,length:`100%`},render:e=>(0,E.jsxs)(A,{orientation:e.orientation,children:[(0,E.jsx)(p,{children:`Before`}),(0,E.jsx)(O,{...e}),(0,E.jsx)(p,{children:`After`})]})},M=[`Default`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'default',
    orientation: 'horizontal',
    length: '100%'
  },
  render: args => <StyledWrapper orientation={args.orientation}>
            <BodyS>Before</BodyS>
            <Divider {...args} />
            <BodyS>After</BodyS>
        </StyledWrapper>
}`,...j.parameters?.docs?.source}}}})))()}N();export{j as Default,M as __namedExportsOrder,k as default};