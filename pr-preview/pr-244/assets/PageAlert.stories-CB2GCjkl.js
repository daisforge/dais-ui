import{b as e}from"./react-UEdzNlUe.js";import{s as i}from"./storySourceDoc-DI6d-aYW.js";import{b as k}from"./index-Dgmteq0e.js";import{P as r}from"./PageAlert-D192W9XY.js";import{F as C}from"./@salutejs/sdds-finai-_scqjQWU.js";import{i as D}from"./utils-DQMZXMwj.js";const x="/dais-ui/pr-preview/pr-244/assets/new-year-1280-D4vVcjp8.webp",A="/dais-ui/pr-preview/pr-244/assets/new-year-1920-43ARnc4K.webp",E="/dais-ui/pr-preview/pr-244/assets/new-year-2560-D66fRD56.webp",P={title:"Локальные компоненты/PageAlert",tags:["!autodocs"],component:r},f=`
import { PageAlert } from '@daisforge/ui';

`,o={name:"PageAlert",...i({previewSource:"shown",preCode:f}),argTypes:{view:{control:"select",options:["info","positive","negative","warning","custom"]},title:{control:"text"},description:{control:"text"},hasClose:{name:"hasClose",description:"Показать кнопку закрытия — в коде передайте `onClose`",control:"boolean"},backgroundImage:{description:'Фон для `view="custom"`',options:["none","newYear"],mapping:{none:void 0,newYear:A},control:{type:"select",labels:{none:"Нет",newYear:"Новый год"}}},onClose:{control:!1}},args:{view:"info",title:"Alert Title",description:"Alert Description",hasClose:!0,backgroundImage:"none",onClose:k()},render:({hasClose:n,onClose:b,...v})=>e.jsxDEV(r,{...v,onClose:n?b:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:65,columnNumber:5},void 0)},u={name:"Все view",...i({previewSource:"shown",preCode:f,type:"code"}),render:()=>e.jsxDEV(C,{orientation:"vertical",mainAxisGap:16,children:[e.jsxDEV(r,{view:"info",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:74,columnNumber:7},void 0),e.jsxDEV(r,{view:"positive",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:80,columnNumber:7},void 0),e.jsxDEV(r,{view:"negative",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:86,columnNumber:7},void 0),e.jsxDEV(r,{view:"warning",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:92,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:73,columnNumber:5},void 0)},y=n=>n==="xxl"?E:n==="xl"?A:x;function I(){const{breakpoint:n}=D();return e.jsxDEV(r,{view:"custom",backgroundImage:y(n),title:"Команда FinAI поздравляет вас с Новым годом!",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:116,columnNumber:5},this)}const t={name:"Custom с фоновым изображением",...i({previewSource:"shown",type:"code",code:`
import { PageAlert } from '@daisforge/ui';
import { type Breakpoint, useBreakpoint } from '@daisforge/ui/utils';

import newYearImage1280 from './images/new-year-1280.webp';
import newYearImage1920 from './images/new-year-1920.webp';
import newYearImage2560 from './images/new-year-2560.webp';

// Своя картинка на каждый диапазон ширины, чтобы декор не уходил под кнопку закрытия
const getNewYearImage = (breakpoint: Breakpoint) => {
  if (breakpoint === 'xxl') return newYearImage2560; // 1921–2560px
  if (breakpoint === 'xl') return newYearImage1920; // 1281–1920px
  return newYearImage1280; // до 1280px
};

// useBreakpoint работает внутри BreakpointProvider — оберните им приложение
function NewYearAlert({ onClose }: { onClose: () => void }) {
  const { breakpoint } = useBreakpoint();

  return (
    <PageAlert
      view="custom"
      backgroundImage={getNewYearImage(breakpoint)}
      title="Команда FinAI поздравляет вас с Новым годом!"
      onClose={onClose}
    />
  );
}
`}),render:()=>e.jsxDEV(I,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:160,columnNumber:17},void 0)};var s,a,l;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
        newYear: newYearImage1920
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
}`,...(l=(a=o.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};var m,p,c;u.parameters={...u.parameters,docs:{...(m=u.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(c=(p=u.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var g,d,w;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Custom с фоновым изображением',
  ...storySourceDoc({
    previewSource: 'shown',
    type: 'code',
    code: \`
import { PageAlert } from '@daisforge/ui';
import { type Breakpoint, useBreakpoint } from '@daisforge/ui/utils';

import newYearImage1280 from './images/new-year-1280.webp';
import newYearImage1920 from './images/new-year-1920.webp';
import newYearImage2560 from './images/new-year-2560.webp';

// Своя картинка на каждый диапазон ширины, чтобы декор не уходил под кнопку закрытия
const getNewYearImage = (breakpoint: Breakpoint) => {
  if (breakpoint === 'xxl') return newYearImage2560; // 1921–2560px
  if (breakpoint === 'xl') return newYearImage1920; // 1281–1920px
  return newYearImage1280; // до 1280px
};

// useBreakpoint работает внутри BreakpointProvider — оберните им приложение
function NewYearAlert({ onClose }: { onClose: () => void }) {
  const { breakpoint } = useBreakpoint();

  return (
    <PageAlert
      view="custom"
      backgroundImage={getNewYearImage(breakpoint)}
      title="Команда FinAI поздравляет вас с Новым годом!"
      onClose={onClose}
    />
  );
}
\`
  }),
  render: () => <CustomExample />
}`,...(w=(d=t.parameters)==null?void 0:d.docs)==null?void 0:w.source}}};const N=["Default","Views","Custom"],j=Object.freeze(Object.defineProperty({__proto__:null,Custom:t,Default:o,Views:u,__namedExportsOrder:N,default:P},Symbol.toStringTag,{value:"Module"}));export{j as P};
