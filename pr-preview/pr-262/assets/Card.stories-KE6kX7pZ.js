import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,bd as i,jr as a,qr as o,tn as s,xd as c,yd as l}from"./vendor-mZnL3T_n.js";import{a as u,o as d}from"./styled-components-_6ptUK7Z.js";import{Dr as f,jt as p}from"./@sddsjs/sdds_finai-fVx-tUR3.js";import{Gi as m,Ki as h,Wi as g,aa as _,ia as v,qi as y}from"./@salutejs/sdds-finai-B63dY_dw.js";import{i as b,n as x,r as S}from"./sddsFinaiStories-NvyEPhXM.js";var C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{x(),t(),s(),u(),p(),_(),m(),c(),y(),C=n(),{views:w,sizes:T}=a(h),E=d.div`
    width: 2rem;
    height: 2rem;
    margin: 1rem;
    border-radius: 50%;

    display: flex;
    align-items: center;
    justify-content: center;
    background: ${f};
`,D=d.div`
    display: flex;
    flex: 1;

    padding: 1rem;
    box-sizing: border-box;

    align-items: center;
    justify-content: center;
`,O=e=>(0,C.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,preserveAspectRatio:`xMinYMin slice`,viewBox:`1 0.5 8 8`,...e,style:{...e.style,background:`var(--text-tertiary)`},children:(0,C.jsx)(`path`,{stroke:`#fff`,strokeDasharray:1,d:`M1 1h7M2 2h7M1 3h7M2 4h7M1 5h7M2 6h7M1 7h7M2 8h7`})}),k={title:`Data Display/Card`,decorators:S([o]),component:g,argTypes:{width:{control:{type:`text`}},view:{options:w,control:{type:`select`}},size:{options:T,control:{type:`inline-radio`}},orientation:{options:[`vertical`,`horizontal`],control:{type:`inline-radio`}},backgroundType:{options:[`none`,`solid`],control:{type:`inline-radio`}},textPosition:{options:[`inner`,`outer`],control:{type:`inline-radio`}},contentPosition:{options:[`inner`,`outer`],control:{type:`inline-radio`}},textAlign:{options:[`left`,`center`,`right`],control:{type:`inline-radio`}},contentAlign:{options:[`left`,`center`,`right`],control:{type:`inline-radio`}},quantity:{options:[1,2,4],control:{type:`inline-radio`}},aspectRatio:{control:{type:`text`}},hasText:{control:{type:`boolean`}},hasContent:{control:{type:`boolean`}},hasImage:{control:{type:`boolean`}},...r([`view`])},tags:[`!autodocs`,`!test`],parameters:b()},A={1:1,2:2,3:3,4:2},j={left:0,top:0,center:1,right:2,bottom:2},M={left:`flex-start`,top:`flex-start`,center:`center`,right:`flex-end`,bottom:`flex-end`},N=({hasContent:e,hasImage:t,hasText:n,text:r,quantity:a,width:o,orientation:s,textPosition:c,contentPosition:u,textAlign:d,contentAlign:f,aspectRatio:p,...m})=>{let h=!(e&&u!==`outer`||!n||!r||c!==`inner`),_=(!n||c===`outer`)&&e&&u===`inner`,y=s===`vertical`?`alignItems`:`justifyContent`,b=(0,C.jsx)(D,{style:{order:j[d],[y]:h?M[d]:`center`},children:r}),x=(0,C.jsx)(D,{style:{order:j[f],[y]:_?M[f]:`center`},children:(0,C.jsx)(v,{itemsPerLine:A[a],itemsCount:a,orientation:s,arrangement:s===`vertical`?`center`:`spaceAround`,alignment:`center`,style:{height:s===`vertical`?`10rem`:`100%`},children:Array(a).fill(null).map((e,t)=>(0,C.jsx)(E,{children:t+1},t))})});return(0,C.jsxs)(g,{...m,orientation:s,style:{width:o},children:[n&&c===`outer`&&b,e&&u===`outer`&&x,(0,C.jsxs)(l,{orientation:s,aspectRatio:p,children:[(0,C.jsxs)(i,{orientation:s,children:[n&&c===`inner`&&b,e&&u===`inner`&&x]}),t&&(0,C.jsx)(O,{width:`100%`,height:`100%`,style:{width:`100%`,height:`100%`}})]})]})},P={args:{width:`500px`,text:`Title`,view:`default`,size:`m`,orientation:`horizontal`,selected:!0,backgroundType:`none`,textPosition:`inner`,contentPosition:`inner`,textAlign:`left`,contentAlign:`left`,hasText:!0,hasContent:!0,hasImage:!0,quantity:2,aspectRatio:`4 / 3`},render:N},F={args:{...P.args,width:`450px`,orientation:`vertical`,textAlign:`top`,contentAlign:`top`},argTypes:{textAlign:{options:[`top`,`center`,`bottom`],control:{type:`inline-radio`}},contentAlign:{options:[`top`,`center`,`bottom`],control:{type:`inline-radio`}}},render:N},I=[`Default`,`Vertical`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    width: '500px',
    text: 'Title',
    view: 'default',
    size: 'm',
    orientation: 'horizontal',
    selected: true,
    backgroundType: 'none',
    textPosition: 'inner',
    contentPosition: 'inner',
    textAlign: 'left',
    contentAlign: 'left',
    hasText: true,
    hasContent: true,
    hasImage: true,
    quantity: 2,
    aspectRatio: '4 / 3'
  },
  render
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: '450px',
    orientation: 'vertical',
    textAlign: 'top',
    contentAlign: 'top'
  },
  argTypes: {
    textAlign: {
      options: ['top', 'center', 'bottom'],
      control: {
        type: 'inline-radio'
      }
    },
    contentAlign: {
      options: ['top', 'center', 'bottom'],
      control: {
        type: 'inline-radio'
      }
    }
  },
  render
}`,...F.parameters?.docs?.source}}}})))()}L();export{P as Default,F as Vertical,I as __namedExportsOrder,k as default};