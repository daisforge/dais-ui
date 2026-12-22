import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Gr as i,qr as a,tn as o}from"./vendor-oMduCzsR.js";import{a as s,o as c}from"./styled-components-CMV6qvmi.js";import{Aa as l,ka as u}from"./@salutejs/sdds-finai-DtjNvnZB.js";import{mf as d,pf as f}from"./@salutejs/plasma-icons-D48lM5xF.js";import{i as p,r as m}from"./Tooltip-5WVuFt4k.js";import{i as h,n as g,r as _}from"./sddsFinaiStories-C_ejCruI.js";var v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{g(),v=t(n(),1),s(),d(),o(),l(),p(),y=r(),b=[`top`,`top-start`,`top-end`,`bottom`,`bottom-start`,`bottom-end`,`left`,`left-start`,`left-end`,`right`,`right-start`,`right-end`,`auto`],x=[`target`,`children`,`text`,`opened`,`isOpen`,`isVisible`,`offset`,`frame`,`view`,`zIndex`,`minWidth`,`maxWidth`,`contentLeft`,`onDismiss`],S={title:`Overlay/Tooltip`,decorators:_([a]),component:m,tags:[`!autodocs`,`!test`],parameters:h()},C=c.div`
    display: grid;
    grid-template-columns: repeat(3, max-content);
    grid-gap: 1rem 3.5rem;
    justify-content: center;

    padding: 3.5rem 6rem;
`,w=e=>(0,y.jsxs)(C,{children:[(0,y.jsx)(m,{target:(0,y.jsx)(m,{contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),target:(0,y.jsx)(u,{children:`Btn`}),placement:`left`,opened:!0,text:`left`,...e}),placement:`top-start`,opened:!0,text:`top-start`,view:`default`,contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),...e}),(0,y.jsx)(m,{contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),target:(0,y.jsx)(u,{children:`Btn`}),placement:`top`,opened:!0,text:`top`,...e}),(0,y.jsx)(m,{target:(0,y.jsx)(m,{contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),target:(0,y.jsx)(u,{children:`Btn`}),placement:`right`,opened:!0,text:`right`,...e}),placement:`top-end`,opened:!0,text:`top-end`,contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),...e}),(0,y.jsx)(m,{contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),target:(0,y.jsx)(u,{children:`Btn`}),placement:`bottom-start`,opened:!0,text:`bottom-start`,...e}),(0,y.jsx)(m,{contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),target:(0,y.jsx)(u,{children:`Btn`}),placement:`bottom`,opened:!0,text:`bottom`,...e}),(0,y.jsx)(m,{contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),target:(0,y.jsx)(u,{children:`Btn`}),placement:`bottom-end`,opened:!0,text:`bottom-end`,...e})]}),T={argTypes:{size:{options:[`m`,`s`],control:{type:`select`}},enableContentLeft:{control:{type:`boolean`}},...i([...x,`placement`])},args:{maxWidth:10,minWidth:3,hasArrow:!0,usePortal:!1,animated:!0,size:`m`,enableContentLeft:!1},render:e=>(0,y.jsx)(w,{...e})},E=c.div`
    display: flex;
    padding: 10rem;
`,D=e=>{let[t,n]=(0,v.useState)(!1);return(0,y.jsx)(y.Fragment,{children:(0,y.jsx)(E,{children:(0,y.jsx)(m,{target:(0,y.jsx)(u,{onClick:()=>n(!t),children:`Show tooltip`}),contentLeft:e.enableContentLeft&&(0,y.jsx)(f,{size:`xs`}),...e,id:`example-tooltip-firstname`,text:`Tooltip text`,opened:t})})})},O={argTypes:{placement:{options:b,control:{type:`select`},mapping:b},size:{options:[`m`,`s`],control:{type:`select`}},enableContentLeft:{control:{type:`boolean`}},...i(x)},args:{placement:`bottom`,maxWidth:10,minWidth:3,hasArrow:!0,usePortal:!1,animated:!0,size:`m`,enableContentLeft:!1},render:e=>(0,y.jsx)(D,{...e})},k=[`Default`,`Live`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  argTypes: {
    size: {
      options: ['m', 's'],
      control: {
        type: 'select'
      }
    },
    enableContentLeft: {
      control: {
        type: 'boolean'
      }
    },
    ...disableProps([...disabledProps, 'placement'])
  },
  args: {
    maxWidth: 10,
    minWidth: 3,
    hasArrow: true,
    usePortal: false,
    animated: true,
    size: 'm',
    enableContentLeft: false
  },
  render: args => <StoryDefault {...args} />
}`,...T.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  argTypes: {
    placement: {
      options: placements,
      control: {
        type: 'select'
      },
      mapping: placements
    },
    size: {
      options: ['m', 's'],
      control: {
        type: 'select'
      }
    },
    enableContentLeft: {
      control: {
        type: 'boolean'
      }
    },
    ...disableProps(disabledProps)
  },
  args: {
    placement: 'bottom',
    maxWidth: 10,
    minWidth: 3,
    hasArrow: true,
    usePortal: false,
    animated: true,
    size: 'm',
    enableContentLeft: false
  },
  render: args => <StoryLive {...args} />
}`,...O.parameters?.docs?.source}}}})))()}A();export{T as Default,O as Live,k as __namedExportsOrder,S as default};