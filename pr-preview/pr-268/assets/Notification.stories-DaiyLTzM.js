import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Gl as i,Wl as a,Yr as o,jl as s,kl as c,tn as l}from"./vendor-BW9MNfFy.js";import{Na as u,Or as d,Pa as f,Qt as p,Xt as m,Zt as h,kr as g}from"./@salutejs/sdds-finai-kbLcfHy0.js";import{T3 as _,X3 as v,Z3 as y,w3 as b}from"./@salutejs/plasma-icons-CbvY0Td7.js";import{i as x,n as S,r as C}from"./sddsFinaiStories-DoOjmMB-.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{S(),w=t(n(),1),y(),_(),l(),s(),f(),g(),i(),p(),T=r(),{action:E}=__STORYBOOK_MODULE_ACTIONS__,D=[`Выполнено`,`Внимание`,`Ошибка`],O=[`SSH ключ успешно скопирован`,`Нельзя скопировать SSH ключ`,`Не удалось скопировать SSH ключ`],k=[`xs`,`xxs`],A=[`top`,`left`],j=[`center`,`top`,`bottom`,`right`,`left`,`top-right`,`top-left`,`bottom-right`,`bottom-left`],M=[`default`,`negative`,`positive`,`warning`,`info`],N=`JavaScript frameworks are an essential part of modern front-end web development,
providing developers with proven tools for building scalable, interactive web applications.
`,P=e=>({title:D[e%3],children:O[e%3],size:k[e%2],iconPlacement:A[e%2],onTimeoutClose:()=>{E(`onTimeoutClose`)(`Callback, вызываемый при автоматическом закрытии по timeout.`)}}),F=[`top`,`left`],I={title:`Overlay/Notification`,decorators:C([o]),tags:[`!autodocs`,`!test`],parameters:x()},L=({title:e,children:t,iconPlacement:n,size:r,layout:i,showLeftIcon:a,iconColor:o,enableCustomCloseIcon:s,...c})=>(0,T.jsx)(m,{title:e,icon:a?(0,T.jsx)(v,{color:o||`inherit`}):``,iconPlacement:n,actions:(0,T.jsx)(u,{text:`text`,size:i===`horizontal`?`xs`:r,stretch:i===`vertical`&&r===`xs`}),size:r,layout:i,...s&&{customCloseIcon:(0,T.jsx)(b,{color:o||`inherit`})},...c,children:t}),R={argTypes:{iconPlacement:{options:F,control:{type:`select`}},size:{options:[`xs`,`xxs`],control:{type:`select`}},layout:{options:[`vertical`,`horizontal`],control:{type:`select`}},view:{options:M,control:{type:`select`}},textColor:{control:`color`},titleColor:{control:`color`},iconColor:{control:`color`},backgroundColor:{control:`color`},enableCustomCloseIcon:{control:{type:`boolean`},if:{arg:`showCloseIcon`,truthy:!0}}},args:{title:`Title`,children:N,showCloseIcon:!0,enableCustomCloseIcon:!1,showLeftIcon:!0,iconPlacement:`top`,layout:`vertical`,view:`default`,size:`xs`},render:e=>(0,T.jsx)(L,{...e})},z=({timeout:e,placement:t,enableCustomCloseIcon:n,...r})=>{let i=(0,w.useRef)(0),a=(0,w.useCallback)(()=>{c({icon:(0,T.jsx)(v,{color:`inherit`}),...n&&{customCloseIcon:(0,T.jsx)(b,{color:`inherit`})},...r,...P(i.current)},e),i.current++},[i,r]);return(0,T.jsx)(h,{placement:t,children:(0,T.jsx)(u,{text:`Добавить уведомление`,onClick:a})})},B={argTypes:{layout:{options:[`vertical`,`horizontal`],control:{type:`select`}},placement:{options:j,control:{type:`select`}},enableCustomCloseIcon:{control:{type:`boolean`},if:{arg:`showCloseIcon`,truthy:!0}}},args:{timeout:3e3,role:`alert`,layout:`vertical`,placement:`bottom-right`,enableCustomCloseIcon:!1,showCloseIcon:!0},render:e=>(0,T.jsx)(z,{...e})},V=({timeout:e,placement:t})=>{let[n,r]=(0,w.useState)(!1),i=(0,w.useRef)(0),o=(0,w.useCallback)(()=>{c(P(i.current),e),i.current++},[i]);return(0,T.jsx)(h,{placement:t,children:(0,T.jsxs)(a,{children:[(0,T.jsx)(u,{text:`Open modal`,onClick:()=>r(!0)}),(0,T.jsxs)(d,{opened:n,onClose:()=>r(!1),children:[(0,T.jsx)(`div`,{children:`Hello!`}),(0,T.jsx)(u,{view:`default`,text:`Add notification`,onClick:o})]})]})})},H={args:{timeout:3500,placement:`bottom-right`},argTypes:{placement:{options:j,control:{type:`select`}}},render:e=>(0,T.jsx)(V,{...e})},U=[`Default`,`LiveDemo`,`WithModal`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  argTypes: {
    iconPlacement: {
      options: placements,
      control: {
        type: 'select'
      }
    },
    size: {
      options: ['xs', 'xxs'],
      control: {
        type: 'select'
      }
    },
    layout: {
      options: ['vertical', 'horizontal'],
      control: {
        type: 'select'
      }
    },
    view: {
      options: views,
      control: {
        type: 'select'
      }
    },
    textColor: {
      control: 'color'
    },
    titleColor: {
      control: 'color'
    },
    iconColor: {
      control: 'color'
    },
    backgroundColor: {
      control: 'color'
    },
    enableCustomCloseIcon: {
      control: {
        type: 'boolean'
      },
      if: {
        arg: 'showCloseIcon',
        truthy: true
      }
    }
  },
  args: {
    title: 'Title',
    children: longText,
    showCloseIcon: true,
    enableCustomCloseIcon: false,
    showLeftIcon: true,
    iconPlacement: 'top',
    layout: 'vertical',
    view: 'default',
    size: 'xs'
  },
  render: args => <StoryDefault {...args} />
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  argTypes: {
    layout: {
      options: ['vertical', 'horizontal'],
      control: {
        type: 'select'
      }
    },
    placement: {
      options: notificationsPlacements,
      control: {
        type: 'select'
      }
    },
    enableCustomCloseIcon: {
      control: {
        type: 'boolean'
      },
      if: {
        arg: 'showCloseIcon',
        truthy: true
      }
    }
  },
  args: {
    timeout: 3000,
    role: 'alert',
    layout: 'vertical',
    placement: 'bottom-right',
    enableCustomCloseIcon: false,
    showCloseIcon: true
  },
  render: args => <StoryLiveDemo {...args} />
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    timeout: 3500,
    placement: 'bottom-right'
  },
  argTypes: {
    placement: {
      options: notificationsPlacements,
      control: {
        type: 'select'
      }
    }
  },
  render: args => <StoryWithModal {...args} />
}`,...H.parameters?.docs?.source}}}})))()}W();export{R as Default,B as LiveDemo,H as WithModal,U as __namedExportsOrder,I as default};