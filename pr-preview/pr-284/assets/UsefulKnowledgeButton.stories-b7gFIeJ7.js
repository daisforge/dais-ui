import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{C as r,w as i}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Yr as a,aa as o,ia as s,ma as c,pa as l,ui as u}from"./@salutejs/sdds-finai-DSdQcM4J.js";import"./color-C4YDvKZV.js";import{n as d,t as f}from"./UsefulKnowledgeButton-Q0XlUbn3.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";import{i as h,r as g,t as _}from"./usefulKnowledgeStory-CQ0V2trp.js";var v=t({Basic:()=>x,Compact:()=>S,Sizes:()=>C,__namedExportsOrder:()=>w,default:()=>b}),y,b,x,S,C,w;function T(){return(T=e((()=>{m(),h(),c(),o(),u(),d(),i(),y=n(),b={title:`Локальные компоненты/UsefulKnowledgeButton`,component:f,tags:[`!autodocs`],decorators:[e=>(0,y.jsx)(_,{children:(0,y.jsx)(e,{})})]},x={name:`Кнопка «Полезно знать»`,args:{contentId:g},...p({code:`<UsefulKnowledgeButton contentId="my-tasks-list" />`,previewSource:`shown`})},S={name:`Компактный вид`,args:{contentId:g,compact:!0},...p({code:`<UsefulKnowledgeButton contentId="my-tasks-list" compact />`,previewSource:`shown`})},C={name:`Размеры`,args:{contentId:g},render:e=>(0,y.jsx)(s,{orientation:`vertical`,mainAxisGap:24,alignment:`start`,children:[`s`,`xs`,`xxs`].map(t=>(0,y.jsxs)(s,{orientation:`vertical`,mainAxisGap:8,children:[(0,y.jsxs)(a,{color:r.textSecondary,children:[`Размер: `,t]}),(0,y.jsxs)(s,{mainAxisGap:16,alignment:`center`,children:[(0,y.jsx)(f,{...e,size:t,compact:!1}),(0,y.jsx)(l,{orientation:`vertical`,"aria-hidden":!0,style:{height:24}}),(0,y.jsx)(f,{...e,size:t,compact:!0})]})]},t))}),...p({code:`<Flow orientation="vertical" mainAxisGap={24} alignment="start">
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
</Flow>`,previewSource:`shown`})},w=[`Basic`,`Compact`,`Sizes`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка «Полезно знать»',
  args: {
    contentId: demoKnowledgeContentId
  },
  ...storySourceDoc({
    code: '<UsefulKnowledgeButton contentId="my-tasks-list" />',
    previewSource: 'shown'
  })
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Компактный вид',
  args: {
    contentId: demoKnowledgeContentId,
    compact: true
  },
  ...storySourceDoc({
    code: '<UsefulKnowledgeButton contentId="my-tasks-list" compact />',
    previewSource: 'shown'
  })
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,v as t};