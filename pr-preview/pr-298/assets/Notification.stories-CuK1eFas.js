import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Hl as i,Ul as a,qr as o,tn as s}from"./vendor-DwFEBQhZ.js";import{Aa as c,Jt as l,Tr as u,ka as d,qt as f,wr as p}from"./@salutejs/sdds-finai-BoTrrmK8.js";import{T3 as m,X3 as h,Z3 as g,w3 as _}from"./@salutejs/plasma-icons-BwmVxv9d.js";import{i as v,n as y,r as b}from"./sddsFinaiStories-BBgEWaPI.js";import{i as x,n as S,r as C,t as w}from"./Notification-CDRzED7J.js";var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{y(),T=t(n(),1),g(),m(),s(),x(),S(),l(),c(),u(),a(),E=r(),{action:D}=__STORYBOOK_MODULE_ACTIONS__,O=[`Выполнено`,`Внимание`,`Ошибка`],k=[`SSH ключ успешно скопирован`,`Нельзя скопировать SSH ключ`,`Не удалось скопировать SSH ключ`],A=[`xs`,`xxs`],j=[`top`,`left`],M=[`center`,`top`,`bottom`,`right`,`left`,`top-right`,`top-left`,`bottom-right`,`bottom-left`],N=[`default`,`negative`,`positive`,`warning`,`info`],P=`JavaScript frameworks are an essential part of modern front-end web development,
providing developers with proven tools for building scalable, interactive web applications.
`,F=e=>({title:O[e%3],children:k[e%3],size:A[e%2],iconPlacement:j[e%2],onTimeoutClose:()=>{D(`onTimeoutClose`)(`Callback, вызываемый при автоматическом закрытии по timeout.`)}}),I=[`top`,`left`],L={title:`Overlay/Notification`,decorators:b([o]),tags:[`!autodocs`,`!test`],parameters:v()},R=({title:e,children:t,iconPlacement:n,size:r,layout:i,showLeftIcon:a,iconColor:o,enableCustomCloseIcon:s,...c})=>(0,E.jsx)(w,{title:e,icon:a?(0,E.jsx)(h,{color:o||`inherit`}):``,iconPlacement:n,actions:(0,E.jsx)(d,{text:`text`,size:i===`horizontal`?`xs`:r,stretch:i===`vertical`&&r===`xs`}),size:r,layout:i,...s&&{customCloseIcon:(0,E.jsx)(_,{color:o||`inherit`})},...c,children:t}),z={argTypes:{iconPlacement:{options:I,control:{type:`select`}},size:{options:[`xs`,`xxs`],control:{type:`select`}},layout:{options:[`vertical`,`horizontal`],control:{type:`select`}},view:{options:N,control:{type:`select`}},textColor:{control:`color`},titleColor:{control:`color`},iconColor:{control:`color`},backgroundColor:{control:`color`},enableCustomCloseIcon:{control:{type:`boolean`},if:{arg:`showCloseIcon`,truthy:!0}}},args:{title:`Title`,children:P,showCloseIcon:!0,enableCustomCloseIcon:!1,showLeftIcon:!0,iconPlacement:`top`,layout:`vertical`,view:`default`,size:`xs`},render:e=>(0,E.jsx)(R,{...e})},B=({timeout:e,placement:t,enableCustomCloseIcon:n,...r})=>{let i=(0,T.useRef)(0),a=(0,T.useCallback)(()=>{C({icon:(0,E.jsx)(h,{color:`inherit`}),...n&&{customCloseIcon:(0,E.jsx)(_,{color:`inherit`})},...r,...F(i.current)},e),i.current++},[i,r]);return(0,E.jsx)(f,{placement:t,children:(0,E.jsx)(d,{text:`Добавить уведомление`,onClick:a})})},V={argTypes:{layout:{options:[`vertical`,`horizontal`],control:{type:`select`}},placement:{options:M,control:{type:`select`}},enableCustomCloseIcon:{control:{type:`boolean`},if:{arg:`showCloseIcon`,truthy:!0}}},args:{timeout:3e3,role:`alert`,layout:`vertical`,placement:`bottom-right`,enableCustomCloseIcon:!1,showCloseIcon:!0},render:e=>(0,E.jsx)(B,{...e})},H=({timeout:e,placement:t})=>{let[n,r]=(0,T.useState)(!1),a=(0,T.useRef)(0),o=(0,T.useCallback)(()=>{C(F(a.current),e),a.current++},[a]);return(0,E.jsx)(f,{placement:t,children:(0,E.jsxs)(i,{children:[(0,E.jsx)(d,{text:`Open modal`,onClick:()=>r(!0)}),(0,E.jsxs)(p,{opened:n,onClose:()=>r(!1),children:[(0,E.jsx)(`div`,{children:`Hello!`}),(0,E.jsx)(d,{view:`default`,text:`Add notification`,onClick:o})]})]})})},U={args:{timeout:3500,placement:`bottom-right`},argTypes:{placement:{options:M,control:{type:`select`}}},render:e=>(0,E.jsx)(H,{...e})},W=[`Default`,`LiveDemo`,`WithModal`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}}})))()}G();export{z as Default,V as LiveDemo,U as WithModal,W as __namedExportsOrder,L as default};