import{b as e}from"./react-UEdzNlUe.js";import{s as u}from"./storySourceDoc-DI6d-aYW.js";import{d as l,D as y}from"./usefulKnowledgeStory-B5Ngc-hQ.js";import{U as a}from"./UsefulKnowledgeButton-CCi8QG40.js";import{E as k}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{F as i,k as K,r as v}from"./@salutejs/sdds-finai-DcpuUoX7.js";const h={title:"Локальные компоненты/UsefulKnowledgeButton",component:a,tags:["!autodocs"],decorators:[s=>e.jsxDEV(y,{children:e.jsxDEV(s,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:20,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:19,columnNumber:7},void 0)]},o={name:"Кнопка «Полезно знать»",args:{contentId:l},...u({code:'<UsefulKnowledgeButton contentId="my-tasks-list" />',previewSource:"shown"})},n={name:"Компактный вид",args:{contentId:l,compact:!0},...u({code:'<UsefulKnowledgeButton contentId="my-tasks-list" compact />',previewSource:"shown"})},t={name:"Размеры",args:{contentId:l},render:s=>e.jsxDEV(i,{orientation:"vertical",mainAxisGap:24,alignment:"start",children:["s","xs","xxs"].map(r=>e.jsxDEV(i,{orientation:"vertical",mainAxisGap:8,children:[e.jsxDEV(K,{color:k,children:["Размер: ",r]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:53,columnNumber:11},void 0),e.jsxDEV(i,{mainAxisGap:16,alignment:"center",children:[e.jsxDEV(a,{...s,size:r,compact:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:55,columnNumber:13},void 0),e.jsxDEV(v,{orientation:"vertical","aria-hidden":!0,style:{height:24}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:56,columnNumber:13},void 0),e.jsxDEV(a,{...s,size:r,compact:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:61,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:54,columnNumber:11},void 0)]},r,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:52,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/UsefulKnowledgeButton/UsefulKnowledgeButton.stories.tsx",lineNumber:50,columnNumber:5},void 0),...u({code:`<Flow orientation="vertical" mainAxisGap={24} alignment="start">
  {(['s', 'xs', 'xxs'] as const).map((size) => (
    <Flow key={size} orientation="vertical" mainAxisGap={8}>
      <BodyXS color={textSecondary}>Размер: {size}</BodyXS>
      <Flow mainAxisGap={16} alignment="center">
        <UsefulKnowledgeButton contentId="my-tasks-list" size={size} />
        <Divider orientation="vertical" aria-hidden style={{ height: 24 }} />
        <UsefulKnowledgeButton contentId="my-tasks-list" size={size} compact />
      </Flow>
    </Flow>
  ))}
</Flow>`,previewSource:"shown"})};var d,c,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Кнопка «Полезно знать»',
  args: {
    contentId: demoKnowledgeContentId
  },
  ...storySourceDoc({
    code: '<UsefulKnowledgeButton contentId="my-tasks-list" />',
    previewSource: 'shown'
  })
}`,...(m=(c=o.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var w,g,p;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Компактный вид',
  args: {
    contentId: demoKnowledgeContentId,
    compact: true
  },
  ...storySourceDoc({
    code: '<UsefulKnowledgeButton contentId="my-tasks-list" compact />',
    previewSource: 'shown'
  })
}`,...(p=(g=n.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var f,x,B;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Размеры',
  args: {
    contentId: demoKnowledgeContentId
  },
  render: args => <Flow orientation="vertical" mainAxisGap={24} alignment="start">
      {(['s', 'xs', 'xxs'] as const).map(size => <Flow key={size} orientation="vertical" mainAxisGap={8}>
          <BodyXS color={textSecondary}>Размер: {size}</BodyXS>
          <Flow mainAxisGap={16} alignment="center">
            <UsefulKnowledgeButton {...args} size={size} compact={false} />
            <Divider orientation="vertical" aria-hidden style={{
          height: 24
        }} />
            <UsefulKnowledgeButton {...args} size={size} compact />
          </Flow>
        </Flow>)}
    </Flow>,
  ...storySourceDoc({
    code: \`<Flow orientation="vertical" mainAxisGap={24} alignment="start">
  {(['s', 'xs', 'xxs'] as const).map((size) => (
    <Flow key={size} orientation="vertical" mainAxisGap={8}>
      <BodyXS color={textSecondary}>Размер: {size}</BodyXS>
      <Flow mainAxisGap={16} alignment="center">
        <UsefulKnowledgeButton contentId="my-tasks-list" size={size} />
        <Divider orientation="vertical" aria-hidden style={{ height: 24 }} />
        <UsefulKnowledgeButton contentId="my-tasks-list" size={size} compact />
      </Flow>
    </Flow>
  ))}
</Flow>\`,
    previewSource: 'shown'
  })
}`,...(B=(x=t.parameters)==null?void 0:x.docs)==null?void 0:B.source}}};const b=["Basic","Compact","Sizes"],I=Object.freeze(Object.defineProperty({__proto__:null,Basic:o,Compact:n,Sizes:t,__namedExportsOrder:b,default:h},Symbol.toStringTag,{value:"Module"}));export{I as B};
