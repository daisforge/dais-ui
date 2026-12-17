import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,da as i,jr as a,tn as o,ua as s}from"./vendor-CEO3sXPb.js";import{a as c,o as l}from"./styled-components-B-XZhjbA.js";import{H as u,U as d,V as f,W as p}from"./@salutejs/sdds-finai-U-QjT7rt.js";import{gV as m,hV as h}from"./@salutejs/plasma-icons-CkPFWzZ0.js";import{i as g,n as _,r as v}from"./sddsFinaiStories-CwH8bb6V.js";var y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{_(),t(),m(),c(),o(),p(),u(),i(),y=n(),{action:b}=__STORYBOOK_MODULE_ACTIONS__,x=b(`onKeyDown`),S=b(`onKeyListDown`),{views:C,sizes:w}=a(d),T=l(h)`
    transform: rotate(0deg);
`,E={title:`Data Display/List`,component:f,argTypes:{size:{options:w,control:{type:`select`}},view:{options:C,control:{type:`select`}},variant:{options:[`normal`,`tight`],control:{type:`select`}},hasDivider:{control:{type:`boolean`}},...r([`view`])},tags:[`!autodocs`,`!test`],parameters:g(),decorators:v()},D={args:{view:`default`,size:`m`,variant:`normal`,disabled:!1,hasDivider:!1},render:({view:e,size:t,...n})=>(0,y.jsxs)(f,{view:e,size:t,onKeyDown:S,...n,children:[(0,y.jsx)(s,{contentRight:(0,y.jsx)(T,{color:`inherit`,size:`xs`}),onKeyDown:x,children:`Test Item 1`}),(0,y.jsx)(s,{contentRight:(0,y.jsx)(T,{color:`inherit`,size:`xs`}),onKeyDown:x,children:`Test Item 2`}),(0,y.jsx)(s,{contentRight:(0,y.jsx)(T,{color:`inherit`,size:`xs`}),disabled:!0,children:`Test Item 3`}),(0,y.jsx)(s,{contentRight:(0,y.jsx)(T,{color:`inherit`,size:`xs`}),onKeyDown:x,children:`Test Item 4`})]})},O=[`Default`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'default',
    size: 'm',
    variant: 'normal',
    disabled: false,
    hasDivider: false
  },
  render: ({
    view,
    size,
    ...rest
  }) => {
    return <List view={view} size={size} onKeyDown={onKeyListDown} {...rest}>
                <ListItem contentRight={<ChevronRight color="inherit" size="xs" />} onKeyDown={onKeyDown}>
                    Test Item 1
                </ListItem>
                <ListItem contentRight={<ChevronRight color="inherit" size="xs" />} onKeyDown={onKeyDown}>
                    Test Item 2
                </ListItem>
                <ListItem contentRight={<ChevronRight color="inherit" size="xs" />} disabled>
                    Test Item 3
                </ListItem>
                <ListItem contentRight={<ChevronRight color="inherit" size="xs" />} onKeyDown={onKeyDown}>
                    Test Item 4
                </ListItem>
            </List>;
  }
}`,...D.parameters?.docs?.source}}}})))()}k();export{D as Default,O as __namedExportsOrder,E as default};