import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,Xs as i,Zs as a,jr as o,tn as s}from"./vendor-BkL9tTI9.js";import{a as c,o as l}from"./styled-components-Ld94tcEN.js";import{Jr as u,Yr as d,b as f,y as p}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{gV as m,hV as h}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{i as g,n as _,r as v}from"./sddsFinaiStories-B53O-GAj.js";var y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{_(),t(),m(),c(),s(),f(),d(),a(),y=n(),{action:b}=__STORYBOOK_MODULE_ACTIONS__,x=b(`onKeyDown`),S=b(`onKeyListDown`),{views:C,sizes:w}=o(p),T=l(h)`
    transform: rotate(0deg);
`,E={title:`Data Display/List`,component:u,argTypes:{size:{options:w,control:{type:`select`}},view:{options:C,control:{type:`select`}},variant:{options:[`normal`,`tight`],control:{type:`select`}},hasDivider:{control:{type:`boolean`}},...r([`view`])},tags:[`!autodocs`,`!test`],parameters:g(),decorators:v()},D={args:{view:`default`,size:`m`,variant:`normal`,disabled:!1,hasDivider:!1},render:({view:e,size:t,...n})=>(0,y.jsxs)(u,{view:e,size:t,onKeyDown:S,...n,children:[(0,y.jsx)(i,{contentRight:(0,y.jsx)(T,{color:`inherit`,size:`xs`}),onKeyDown:x,children:`Test Item 1`}),(0,y.jsx)(i,{contentRight:(0,y.jsx)(T,{color:`inherit`,size:`xs`}),onKeyDown:x,children:`Test Item 2`}),(0,y.jsx)(i,{contentRight:(0,y.jsx)(T,{color:`inherit`,size:`xs`}),disabled:!0,children:`Test Item 3`}),(0,y.jsx)(i,{contentRight:(0,y.jsx)(T,{color:`inherit`,size:`xs`}),onKeyDown:x,children:`Test Item 4`})]})},O=[`Default`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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