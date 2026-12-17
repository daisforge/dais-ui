import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,jr as i,tn as a}from"./vendor-BCPNEE5S.js";import{Ba as o,Ha as s,Va as c,za as l}from"./@salutejs/sdds-finai-DPyjS4Kg.js";import{i as u,n as d,r as f}from"./sddsFinaiStories-Cn-MkA9X.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{d(),t(),a(),o(),s(),p=n(),{views:m,sizes:h}=i(c),g={title:`Data Display/Avatar`,component:l,argTypes:{view:{control:`inline-radio`,options:m},size:{control:`select`,options:h},status:{control:`select`,options:[`active`,`inactive`]},type:{control:`select`,options:[``,`badge`,`counter`],if:{arg:`hasExtra`,truthy:!0}},shape:{control:`select`,options:[`circled`]},extraPlacement:{control:`select`,options:[`top-left`,`top-right`,`bottom-left`,`bottom-right`],if:{arg:`hasExtra`,truthy:!0}},counterView:{control:`select`,options:[`default`,`accent`,`positive`,`warning`,`negative`,`dark`,`light`],if:{arg:`type`,eq:`counter`}},count:{control:`number`,if:{arg:`type`,eq:`counter`}},maxCount:{control:`number`,if:{arg:`type`,eq:`counter`}},badgeView:{control:`select`,options:[`default`,`accent`,`positive`,`warning`,`negative`,`dark`,`light`],if:{arg:`type`,eq:`badge`}},text:{control:`text`,if:{arg:`type`,eq:`badge`}},customColor:{control:`color`,if:{arg:`type`,eq:`badge`}},customBackgroundColor:{control:`color`,if:{arg:`type`,eq:`badge`}},pilled:{control:`boolean`,if:{arg:`type`,eq:`badge`}}},tags:[`!autodocs`,`!test`],parameters:u(),decorators:f()},_=e=>(0,p.jsx)(`svg`,{width:`100%`,viewBox:`0 0 24 24`,fill:`none`,...e,children:(0,p.jsx)(`path`,{d:`M11.501 21.28c1.088 0 1.978-.889 1.978-1.977H9.524c0 1.088.88 1.978 1.977 1.978zm5.933-5.932v-4.944c0-3.035-1.622-5.576-4.45-6.248v-.673c0-.82-.662-1.483-1.483-1.483-.82 0-1.483.662-1.483 1.483v.672c-2.838.673-4.45 3.204-4.45 6.25v4.943l-1.275 1.276c-.623.623-.188 1.69.692 1.69h13.022c.88 0 1.325-1.067.702-1.69l-1.275-1.276z`,fill:`currentColor`})}),v={args:{view:`default`,size:`xxl`,name:`Иван Фадеев`,url:`https://avatars.githubusercontent.com/u/1813468?v=4`,isScalable:!1,hasExtra:!1,extraPlacement:`top-right`,type:void 0,counterView:`accent`,count:3,maxCount:10,badgeView:`accent`,text:`31`,pilled:!0,enableContentLeft:!1,enableContentRight:!1,shape:`circled`,customBorderRadius:``},argTypes:{enableContentLeft:{control:{type:`boolean`},if:{arg:`type`,eq:`badge`}},enableContentRight:{control:{type:`boolean`},if:{arg:`type`,eq:`badge`}},...r([`focused`,`view`,`shape`])},render:({enableContentLeft:e,enableContentRight:t,size:n,...r})=>{let i=()=>{switch(n){case`xxl`:return`1rem`;case`m`:return`0.625rem`;default:return`0.75rem`}};return(0,p.jsx)(p.Fragment,{children:(0,p.jsx)(l,{contentLeft:e?(0,p.jsx)(_,{width:i(),height:i()}):void 0,contentRight:!e&&t?(0,p.jsx)(_,{width:i(),height:i()}):void 0,size:n,...r})})}},y={args:{role:`button`,name:`Иван Фадеев`,tabIndex:0,view:`default`,size:`xxl`,status:`active`,focused:!0,hasExtra:!1,extraPlacement:`top-right`,type:void 0,counterView:`accent`,count:3,maxCount:10,badgeView:`accent`,text:`31`,shape:`circled`},argTypes:{...r([`view`,`shape`])}},b=[`Default`,`Accessibility`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'default',
    size: 'xxl',
    name: 'Иван Фадеев',
    url: 'https://avatars.githubusercontent.com/u/1813468?v=4',
    isScalable: false,
    hasExtra: false,
    extraPlacement: 'top-right',
    type: undefined,
    counterView: 'accent',
    count: 3,
    maxCount: 10,
    badgeView: 'accent',
    text: '31',
    pilled: true,
    enableContentLeft: false,
    enableContentRight: false,
    shape: 'circled',
    customBorderRadius: ''
  },
  argTypes: {
    enableContentLeft: {
      control: {
        type: 'boolean'
      },
      if: {
        arg: 'type',
        eq: 'badge'
      }
    },
    enableContentRight: {
      control: {
        type: 'boolean'
      },
      if: {
        arg: 'type',
        eq: 'badge'
      }
    },
    ...disableProps(['focused', 'view', 'shape'])
  },
  render: ({
    enableContentLeft,
    enableContentRight,
    size,
    ...rest
  }: StoryProps) => {
    const iconSize = () => {
      switch (size) {
        case 'xxl':
          return '1rem';
        case 'm':
          return '0.625rem';
        default:
          return '0.75rem';
      }
    };
    return <>
                <Avatar contentLeft={enableContentLeft ? <BellIcon width={iconSize()} height={iconSize()} /> : undefined} contentRight={!enableContentLeft && enableContentRight ? <BellIcon width={iconSize()} height={iconSize()} /> : undefined} size={size} {...rest} />
            </>;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    role: 'button',
    name: 'Иван Фадеев',
    tabIndex: 0,
    view: 'default',
    size: 'xxl',
    status: 'active',
    focused: true,
    hasExtra: false,
    extraPlacement: 'top-right',
    type: undefined,
    counterView: 'accent',
    count: 3,
    maxCount: 10,
    badgeView: 'accent',
    text: '31',
    shape: 'circled'
  },
  argTypes: {
    ...disableProps(['view', 'shape'])
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Accessibility,v as Default,b as __namedExportsOrder,g as default};