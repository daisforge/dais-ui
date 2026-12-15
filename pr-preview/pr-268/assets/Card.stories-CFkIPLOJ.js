import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,_d as i,gd as a,hd as o,jr as s,qr as c,tn as l}from"./vendor-C3AKnrk9.js";import{a as u,o as d}from"./styled-components-Cnzwz5kc.js";import{Gi as f,Ki as p,Wi as m,aa as h,ia as g,qi as _}from"./@salutejs/sdds-finai-DLjyO-Pz.js";import{i as v,n as y,r as b}from"./sddsFinaiStories-7Tr6P64e.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{y(),t(),l(),u(),h(),f(),i(),_(),x=n(),{views:S,sizes:C}=s(p),w=d.div`
    width: 2rem;
    height: 2rem;
    margin: 1rem;
    border-radius: 50%;

    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--plasma-colors-warning);
`,T=d.div`
    display: flex;
    flex: 1;

    padding: 1rem;
    box-sizing: border-box;

    align-items: center;
    justify-content: center;
`,E=e=>(0,x.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,preserveAspectRatio:`xMinYMin slice`,viewBox:`1 0.5 8 8`,...e,style:{...e.style,background:`var(--text-tertiary)`},children:(0,x.jsx)(`path`,{stroke:`#fff`,strokeDasharray:1,d:`M1 1h7M2 2h7M1 3h7M2 4h7M1 5h7M2 6h7M1 7h7M2 8h7`})}),D={title:`Data Display/Card`,decorators:b([c]),component:m,argTypes:{width:{control:{type:`text`}},view:{options:S,control:{type:`select`}},size:{options:C,control:{type:`inline-radio`}},orientation:{options:[`vertical`,`horizontal`],control:{type:`inline-radio`}},backgroundType:{options:[`none`,`solid`],control:{type:`inline-radio`}},textPosition:{options:[`inner`,`outer`],control:{type:`inline-radio`}},contentPosition:{options:[`inner`,`outer`],control:{type:`inline-radio`}},textAlign:{options:[`left`,`center`,`right`],control:{type:`inline-radio`}},contentAlign:{options:[`left`,`center`,`right`],control:{type:`inline-radio`}},quantity:{options:[1,2,4],control:{type:`inline-radio`}},aspectRatio:{control:{type:`text`}},hasText:{control:{type:`boolean`}},hasContent:{control:{type:`boolean`}},hasImage:{control:{type:`boolean`}},...r([`view`])},tags:[`!autodocs`,`!test`],parameters:v()},O={1:1,2:2,3:3,4:2},k={left:0,top:0,center:1,right:2,bottom:2},A={left:`flex-start`,top:`flex-start`,center:`center`,right:`flex-end`,bottom:`flex-end`},j=({hasContent:e,hasImage:t,hasText:n,text:r,quantity:i,width:s,orientation:c,textPosition:l,contentPosition:u,textAlign:d,contentAlign:f,aspectRatio:p,...h})=>{let _=!(e&&u!==`outer`||!n||!r||l!==`inner`),v=(!n||l===`outer`)&&e&&u===`inner`,y=c===`vertical`?`alignItems`:`justifyContent`,b=(0,x.jsx)(T,{style:{order:k[d],[y]:_?A[d]:`center`},children:r}),S=(0,x.jsx)(T,{style:{order:k[f],[y]:v?A[f]:`center`},children:(0,x.jsx)(g,{itemsPerLine:O[i],itemsCount:i,orientation:c,arrangement:c===`vertical`?`center`:`spaceAround`,alignment:`center`,style:{height:c===`vertical`?`10rem`:`100%`},children:Array(i).fill(null).map((e,t)=>(0,x.jsx)(w,{children:t+1},t))})});return(0,x.jsxs)(m,{...h,orientation:c,style:{width:s},children:[n&&l===`outer`&&b,e&&u===`outer`&&S,(0,x.jsxs)(o,{orientation:c,aspectRatio:p,children:[(0,x.jsxs)(a,{orientation:c,children:[n&&l===`inner`&&b,e&&u===`inner`&&S]}),t&&(0,x.jsx)(E,{width:`100%`,height:`100%`,style:{width:`100%`,height:`100%`}})]})]})},M={args:{width:`500px`,text:`Title`,view:`default`,size:`m`,orientation:`horizontal`,selected:!0,backgroundType:`none`,textPosition:`inner`,contentPosition:`inner`,textAlign:`left`,contentAlign:`left`,hasText:!0,hasContent:!0,hasImage:!0,quantity:2,aspectRatio:`4 / 3`},render:j},N={args:{...M.args,width:`450px`,orientation:`vertical`,textAlign:`top`,contentAlign:`top`},argTypes:{textAlign:{options:[`top`,`center`,`bottom`],control:{type:`inline-radio`}},contentAlign:{options:[`top`,`center`,`bottom`],control:{type:`inline-radio`}}},render:j},P=[`Default`,`Vertical`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}}})))()}F();export{M as Default,N as Vertical,P as __namedExportsOrder,D as default};