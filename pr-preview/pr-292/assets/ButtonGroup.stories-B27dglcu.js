import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,jr as i,qr as a,tn as o}from"./vendor-ElFmhiow.js";import{Aa as s,Da as c,Ea as l,Oa as u,Ta as d,ka as f}from"./@salutejs/sdds-finai-DIZ7oCIi.js";import{i as p,n as m,r as h}from"./sddsFinaiStories-D6ktobda.js";var g,_,v,y,b,x,S;function C(){return(C=e((()=>{m(),t(),o(),s(),u(),l(),g=n(),{views:_,sizes:v}=i(c),y={title:`Data Entry/ButtonGroup`,decorators:h([a]),argTypes:{size:{options:v,control:{type:`select`}},view:{options:_,control:{type:`select`}},orientation:{options:[`horizontal`,`vertical`],control:{type:`inline-radio`}},gap:{options:[`none`,`dense`,`wide`],control:{type:`select`}},shape:{options:[`segmented`,`default`],control:{type:`select`}},stretching:{options:[`auto`,`filled`],control:{type:`select`}}},tags:[`!autodocs`,`!test`],parameters:p()},b={args:{view:`default`,size:`s`,gap:`dense`,orientation:`horizontal`,shape:`default`,itemsCount:5,stretching:`auto`},render:({itemsCount:e,...t})=>(0,g.jsx)(d,{...t,children:Array(e).fill(!0).map((e,t)=>(0,g.jsx)(f,{text:`Button ${t}`},`Button ${t}`))})},x={args:{...b.args,isCommonButtonStyles:!1},argTypes:{...r([`itemsCount`])},render:e=>(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`h3`,{children:`Группа кнопок с разными темами`}),(0,g.jsxs)(d,{...e,children:[(0,g.jsx)(f,{text:`Primary`,view:`default`}),(0,g.jsx)(f,{text:`Negative`,view:`negative`}),(0,g.jsx)(f,{text:`Positive`,view:`positive`})]}),(0,g.jsx)(`h3`,{children:`Группа кнопок с разными размерами`}),(0,g.jsxs)(d,{...e,children:[(0,g.jsx)(f,{text:`Primary`,view:`default`,size:`s`}),(0,g.jsx)(f,{text:`Negative`,view:`negative`,size:`xs`}),(0,g.jsx)(f,{text:`Positive`,view:`positive`,size:`xxs`})]})]})},S=[`Default`,`CustomButtons`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'default',
    size: 's',
    gap: 'dense',
    orientation: 'horizontal',
    shape: 'default',
    itemsCount: 5,
    stretching: 'auto'
  },
  render: ({
    itemsCount,
    ...args
  }: StoryProps) => {
    return <ButtonGroup {...args}>
                {Array(itemsCount).fill(true).map((_, i) => <Button key={\`Button \${i}\`} text={\`Button \${i}\`} />)}
            </ButtonGroup>;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCommonButtonStyles: false
  },
  argTypes: {
    ...disableProps(['itemsCount'])
  },
  render: (args: StoryProps) => {
    return <>
                <h3>Группа кнопок с разными темами</h3>
                <ButtonGroup {...args}>
                    <Button text="Primary" view="default" />
                    <Button text="Negative" view="negative" />
                    <Button text="Positive" view="positive" />
                </ButtonGroup>

                <h3>Группа кнопок с разными размерами</h3>
                <ButtonGroup {...args}>
                    <Button text="Primary" view="default" size="s" />
                    <Button text="Negative" view="negative" size="xs" />
                    <Button text="Positive" view="positive" size="xxs" />
                </ButtonGroup>
            </>;
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as CustomButtons,b as Default,S as __namedExportsOrder,y as default};