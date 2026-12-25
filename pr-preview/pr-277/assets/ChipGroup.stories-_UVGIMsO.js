import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,jr as i,qr as a,tn as o}from"./vendor-BkL9tTI9.js";import{Gi as s,Jt as c,Ki as l,Wi as u,qi as d,qt as f}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{i as p,n as m,r as h}from"./sddsFinaiStories-CTYydHj-.js";var g,_,v,y,b,x,S;function C(){return(C=e((()=>{m(),t(),o(),d(),s(),c(),g=n(),{views:_,sizes:v}=i(f),y={title:`Data Display/ChipGroup`,decorators:h([a]),argTypes:{size:{options:v,control:{type:`select`},if:{arg:`isCommonChipStyles`,truthy:!0}},view:{options:_,control:{type:`select`},if:{arg:`isCommonChipStyles`,truthy:!0}},gap:{options:[`dense`,`wide`],control:{type:`select`}},shape:{options:[`segmented`,`default`],control:{type:`select`}}},tags:[`!autodocs`,`!test`],parameters:p()},b={args:{itemsCount:5,gap:`dense`,shape:`default`,isWrapped:!1,view:`default`,size:`m`,isCommonChipStyles:!0},argTypes:{...r([`isCommonChipStyles`])},render:({itemsCount:e,...t})=>(0,g.jsx)(u,{...t,children:Array(e).fill(!0).map((e,t)=>(0,g.jsx)(l,{text:`Chip ${t}`,hasClear:!1},`chip_${t}`))})},x={args:{...b.args,isCommonChipStyles:!1},argTypes:{...r([`itemsCount`,`isWrapped`])},render:e=>(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`h3`,{children:`Группа Chip с разными темами`}),(0,g.jsxs)(u,{...e,children:[(0,g.jsx)(l,{text:`Default`,view:`default`,hasClear:!1}),(0,g.jsx)(l,{text:`Clear`,view:`clear`,hasClear:!1}),(0,g.jsx)(l,{text:`Accent`,view:`accent`,hasClear:!1})]}),(0,g.jsx)(`h3`,{children:`Группа Chip с разными размерами`}),(0,g.jsxs)(u,{...e,children:[(0,g.jsx)(l,{text:`Default`,view:`default`,size:`m`,hasClear:!1}),(0,g.jsx)(l,{text:`Clear`,view:`clear`,size:`s`,hasClear:!1}),(0,g.jsx)(l,{text:`Accent`,view:`accent`,size:`xs`,hasClear:!1})]})]})},S=[`Default`,`CustomChips`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    itemsCount: 5,
    gap: 'dense',
    shape: 'default',
    isWrapped: false,
    view: 'default',
    size: 'm',
    isCommonChipStyles: true
  },
  argTypes: {
    ...disableProps(['isCommonChipStyles'])
  },
  render: ({
    itemsCount,
    ...args
  }: StoryProps) => {
    return <ChipGroup {...args}>
                {Array(itemsCount).fill(true).map((_, i) => <Chip text={\`Chip \${i}\`} key={\`chip_\${i}\`} hasClear={false} />)}
            </ChipGroup>;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCommonChipStyles: false
  },
  argTypes: {
    ...disableProps(['itemsCount', 'isWrapped'])
  },
  render: (args: StoryProps) => {
    return <>
                <h3>Группа Chip с разными темами</h3>
                <ChipGroup {...args}>
                    <Chip text="Default" view="default" hasClear={false} />
                    <Chip text="Clear" view="clear" hasClear={false} />
                    <Chip text="Accent" view="accent" hasClear={false} />
                </ChipGroup>

                <h3>Группа Chip с разными размерами</h3>
                <ChipGroup {...args}>
                    <Chip text="Default" view="default" size="m" hasClear={false} />
                    <Chip text="Clear" view="clear" size="s" hasClear={false} />
                    <Chip text="Accent" view="accent" size="xs" hasClear={false} />
                </ChipGroup>
            </>;
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as CustomChips,b as Default,S as __namedExportsOrder,y as default};