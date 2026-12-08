import{b as e}from"./react-UEdzNlUe.js";import{s as i}from"./storySourceDoc-DI6d-aYW.js";import{b}from"./index-Dgmteq0e.js";import{P as o}from"./PageAlert-DNiXbyxx.js";import{F as D}from"./@salutejs/sdds-finai-_scqjQWU.js";const w="/dais-ui/pr-preview/pr-244/assets/new-year-43ARnc4K.webp",P={title:"Локальные компоненты/PageAlert",tags:["!autodocs"],component:o},A=`
import { PageAlert } from '@daisforge/ui';

`,r={name:"PageAlert",...i({previewSource:"shown",preCode:A}),argTypes:{view:{control:"select",options:["info","positive","negative","warning","custom"]},title:{control:"text"},description:{control:"text"},hasClose:{name:"hasClose",description:"Показать кнопку закрытия — в коде передайте `onClose`",control:"boolean"},backgroundImage:{description:'Фон для `view="custom"`',options:["none","newYear"],mapping:{none:void 0,newYear:w},control:{type:"select",labels:{none:"Нет",newYear:"Новый год"}}},onClose:{control:!1}},args:{view:"info",title:"Alert Title",description:"Alert Description",hasClose:!0,backgroundImage:"none",onClose:b()},render:({hasClose:f,onClose:v,...C})=>e.jsxDEV(o,{...C,onClose:f?v:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:62,columnNumber:5},void 0)},n={name:"Все view",...i({previewSource:"shown",preCode:A,type:"code"}),render:()=>e.jsxDEV(D,{orientation:"vertical",mainAxisGap:16,children:[e.jsxDEV(o,{view:"info",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:71,columnNumber:7},void 0),e.jsxDEV(o,{view:"positive",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:77,columnNumber:7},void 0),e.jsxDEV(o,{view:"negative",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:83,columnNumber:7},void 0),e.jsxDEV(o,{view:"warning",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:89,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:70,columnNumber:5},void 0)},t={name:"Custom с фоновым изображением",...i({previewSource:"shown",type:"code",preCode:`
import { PageAlert } from '@daisforge/ui';
import newYearImage from './images/new-year.webp';

`}),render:()=>e.jsxDEV(o,{view:"custom",backgroundImage:w,title:"Команда FinAI поздравляет вас с Новым годом!",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:111,columnNumber:5},void 0)};var s,u,a;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'PageAlert',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  argTypes: {
    view: {
      control: 'select',
      options: ['info', 'positive', 'negative', 'warning', 'custom']
    },
    title: {
      control: 'text'
    },
    description: {
      control: 'text'
    },
    hasClose: {
      name: 'hasClose',
      description: 'Показать кнопку закрытия — в коде передайте \`onClose\`',
      control: 'boolean'
    },
    backgroundImage: {
      description: 'Фон для \`view="custom"\`',
      options: ['none', 'newYear'],
      mapping: {
        none: undefined,
        newYear: newYearImage
      },
      control: {
        type: 'select',
        labels: {
          none: 'Нет',
          newYear: 'Новый год'
        }
      }
    },
    onClose: {
      control: false
    }
  },
  args: {
    view: 'info',
    title: 'Alert Title',
    description: 'Alert Description',
    hasClose: true,
    backgroundImage: 'none',
    onClose: fn()
  },
  render: ({
    hasClose,
    onClose,
    ...args
  }: PageAlertStoryArgs) => <PageAlert {...args} onClose={hasClose ? onClose : undefined} />
}`,...(a=(u=r.parameters)==null?void 0:u.docs)==null?void 0:a.source}}};var l,c,m;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Все view',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode,
    type: 'code'
  }),
  render: () => <Flow orientation="vertical" mainAxisGap={16}>
      <PageAlert view="info" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="positive" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="negative" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="warning" title="Alert Title" description="Alert Description" onClose={() => {}} />
    </Flow>
}`,...(m=(c=n.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var p,d,g;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Custom с фоновым изображением',
  ...storySourceDoc({
    previewSource: 'shown',
    type: 'code',
    preCode: \`
import { PageAlert } from '@daisforge/ui';
import newYearImage from './images/new-year.webp';

\`
  }),
  render: () => <PageAlert view="custom" backgroundImage={newYearImage} title="Команда FinAI поздравляет вас с Новым годом!" onClose={() => {}} />
}`,...(g=(d=t.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};const k=["Default","Views","Custom"],S=Object.freeze(Object.defineProperty({__proto__:null,Custom:t,Default:r,Views:n,__namedExportsOrder:k,default:P},Symbol.toStringTag,{value:"Module"}));export{S as P};
