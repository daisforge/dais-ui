import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,jr as i,qr as a,tn as o}from"./vendor-BpXYzSAx.js";import{cn as s,ln as c,sn as l,un as u}from"./@salutejs/sdds-finai-j9HPtmNA.js";import{i as d,r as f}from"./TextField-CekZzbQ8.js";import{i as p,n as m,r as h}from"./sddsFinaiStories-BYa32QLB.js";var g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{m(),t(),o(),d(),s(),u(),g=n(),{sizes:_}=i(c),v=[`horizontal`,`vertical`],y=[`dense`,`wide`],b=[`none`,`dense`],x={title:`Data Entry/TextFieldGroup`,decorators:h([a]),argTypes:{size:{options:_,control:{type:`select`}},orientation:{options:v,control:{type:`inline-radio`}},shape:{options:[`segmented`,`default`],control:{type:`select`}},stretching:{options:[`auto`,`filled`],control:{type:`select`}},...r([`gap`])},tags:[`!autodocs`,`!test`],parameters:p()},S={argTypes:{gapDefaultShape:{options:y,control:{type:`select`},if:{arg:`shape`,eq:`default`}},gapSegmentedShape:{options:b,control:{type:`select`},if:{arg:`shape`,eq:`segmented`}}},args:{size:`s`,shape:`default`,gapDefaultShape:`dense`,gapSegmentedShape:`dense`,orientation:`horizontal`,itemsCount:5,stretching:`auto`},render:({itemsCount:e,gapDefaultShape:t,gapSegmentedShape:n,...r})=>(0,g.jsx)(l,{...r,gap:t||n,children:Array(e).fill(!0).map((e,t)=>(0,g.jsx)(f,{placeholder:`input #${t}`}))})},C={args:{...S.args,isCommonTextFieldStyles:!1},argTypes:{...S.argTypes,...r([`itemsCount`])},render:({gapDefaultShape:e,gapSegmentedShape:t,...n})=>(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`h3`,{children:`Группа TextField с разными размерами`}),(0,g.jsxs)(l,{...n,gap:e||t,children:[(0,g.jsx)(f,{placeholder:`Размер s`,size:`s`}),(0,g.jsx)(f,{placeholder:`Размер xs`,size:`xs`})]})]})},w=[`Default`,`CustomTextFields`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  argTypes: {
    gapDefaultShape: {
      options: gapDefaultValues,
      control: {
        type: 'select'
      },
      if: {
        arg: 'shape',
        eq: 'default'
      }
    },
    gapSegmentedShape: {
      options: gapSegmentedValues,
      control: {
        type: 'select'
      },
      if: {
        arg: 'shape',
        eq: 'segmented'
      }
    }
  },
  args: {
    size: 's',
    shape: 'default',
    gapDefaultShape: 'dense',
    gapSegmentedShape: 'dense',
    orientation: 'horizontal',
    itemsCount: 5,
    stretching: 'auto'
  },
  render: ({
    itemsCount,
    gapDefaultShape,
    gapSegmentedShape,
    ...args
  }: StoryProps) => {
    return <TextFieldGroup {...args} gap={(gapDefaultShape || gapSegmentedShape) as any}>
                {Array(itemsCount).fill(true).map((_, i) => <TextField placeholder={\`input #\${i}\`} />)}
            </TextFieldGroup>;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCommonTextFieldStyles: false
  },
  argTypes: {
    ...Default.argTypes,
    ...disableProps(['itemsCount'])
  },
  render: ({
    gapDefaultShape,
    gapSegmentedShape,
    ...args
  }: StoryProps) => {
    return <>
                <h3>Группа TextField с разными размерами</h3>
                <TextFieldGroup {...args} gap={(gapDefaultShape || gapSegmentedShape) as any}>
                    <TextField placeholder="Размер s" size="s" />
                    <TextField placeholder="Размер xs" size="xs" />
                </TextFieldGroup>
            </>;
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as CustomTextFields,S as Default,w as __namedExportsOrder,x as default};