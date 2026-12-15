import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-Cnzwz5kc.js";import{C as a,w as o}from"./@sddsjs/sdds_finai-CKJNr741.js";import{aa as s,ia as c}from"./@salutejs/sdds-finai-DLjyO-Pz.js";import{f as l,o as u,u as d}from"./constants-BE2HiUrz.js";import"./color-C4YDvKZV.js";import{n as f,t as p}from"./storySourceDoc-CZAtbknf.js";import{n as m,t as h}from"./PageAlert--c74yx-u.js";import{n as g,t as _}from"./PageLayout-DAEFg515.js";function v({alert:e}){return(0,y.jsxs)(b,{children:[(0,y.jsx)(_,{paddingTop:0,paddingBottom:0,minHeight:`auto`,children:(0,y.jsxs)(x,{children:[(0,y.jsx)(S,{$width:l.x60}),(0,y.jsxs)(C,{children:[(0,y.jsx)(S,{$width:l.x16}),(0,y.jsx)(S,{$width:l.x40}),(0,y.jsx)(S,{$width:l.x40})]}),(0,y.jsxs)(C,{children:[(0,y.jsx)(S,{$width:l.x16}),(0,y.jsx)(S,{$width:l.x16}),(0,y.jsx)(S,{$width:l.x16})]})]})}),e,(0,y.jsx)(_,{paddingTop:l.x8,minHeight:`auto`,children:(0,y.jsxs)(w,{children:[(0,y.jsx)(`div`,{}),(0,y.jsx)(`div`,{}),(0,y.jsx)(`div`,{})]})})]})}var y,b,x,S,C,w;function T(){return(T=e((()=>{u(),g(),o(),r(),y=n(),b=i.div`
  background: ${a.backgroundPrimary};
`,x=i.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-block: ${l.x6};
`,S=i.div`
  width: ${({$width:e})=>e};
  height: ${l.x16};
  border-radius: ${d.s};
  background: ${a.surfaceSolidCard};
`,C=i.div`
  display: flex;
  gap: ${l.x4};
`,w=i.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${l.x8};
  width: 100%;

  & > div {
    height: ${l.x60};
    border-radius: ${d.m};
    background: ${a.surfaceSolidCard};
  }
`;try{v.displayName=`PageFrame`,v.__docgenInfo={description:``,displayName:`PageFrame`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx`,methods:[],props:{alert:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/PageAlert/PageFrame.tsx`,name:`TypeLiteral`}],description:``,name:`alert`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var E=t({Default:()=>M,NewYear:()=>P,Views:()=>N,__namedExportsOrder:()=>F,default:()=>k}),D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{p(),s(),m(),T(),D=n(),{fn:O}=__STORYBOOK_MODULE_TEST__,k={title:`Organisms/PageAlert`,tags:[`!autodocs`],component:h},A=`
import { PageAlert } from '@daisforge/ui';

`,j={layout:`fullscreen`},M={name:`PageAlert`,parameters:{...j,docs:{source:f({preCode:A},`lastLevel`),canvas:{sourceState:`shown`},description:{story:`Алерт на странице: под хедером на всю ширину, контент страницы — в PageLayout.`}}},argTypes:{view:{control:`select`,options:[`info`,`positive`,`negative`,`warning`,`custom`,`newYear`]},title:{control:`text`},description:{control:`text`},hasClose:{name:`hasClose`,description:"Показать кнопку закрытия — в коде передайте `onClose`",control:`boolean`},image:{control:!1},onClose:{control:!1}},args:{view:`info`,title:`Alert Title`,description:`Alert Description`,hasClose:!0,onClose:O()},render:({hasClose:e,onClose:t,...n})=>(0,D.jsx)(v,{alert:(0,D.jsx)(h,{...n,onClose:e?t:void 0})})},N={name:`Все view`,...f({previewSource:`shown`,preCode:A,type:`code`}),render:()=>(0,D.jsxs)(c,{orientation:`vertical`,mainAxisGap:16,children:[(0,D.jsx)(h,{view:`info`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,D.jsx)(h,{view:`positive`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,D.jsx)(h,{view:`negative`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,D.jsx)(h,{view:`warning`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,D.jsx)(h,{view:`newYear`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,D.jsx)(h,{view:`custom`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}})]})},P={name:`NewYear на странице`,parameters:{...j,docs:{source:f({preCode:A,type:`code`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:'Готовый новогодний баннер: `view="newYear"`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик.'}}},render:()=>(0,D.jsx)(v,{alert:(0,D.jsx)(h,{view:`newYear`,onClose:()=>{}})})},F=[`Default`,`Views`,`NewYear`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'PageAlert',
  parameters: {
    ...fullscreen,
    docs: {
      source: storySourceDoc({
        preCode
      }, 'lastLevel'),
      canvas: {
        sourceState: 'shown'
      },
      description: {
        story: 'Алерт на странице: под хедером на всю ширину, контент страницы — в PageLayout.'
      }
    }
  },
  argTypes: {
    view: {
      control: 'select',
      options: ['info', 'positive', 'negative', 'warning', 'custom', 'newYear']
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
    image: {
      control: false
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
    onClose: fn()
  },
  render: ({
    hasClose,
    onClose,
    ...args
  }: PageAlertStoryArgs) => <PageFrame alert={<PageAlert {...args} onClose={hasClose ? onClose : undefined} />} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
      <PageAlert view="newYear" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="custom" title="Alert Title" description="Alert Description" onClose={() => {}} />
    </Flow>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'NewYear на странице',
  parameters: {
    ...fullscreen,
    docs: {
      source: storySourceDoc({
        preCode,
        type: 'code'
      }, 'lastLevel'),
      canvas: {
        sourceState: 'shown'
      },
      description: {
        story: 'Готовый новогодний баннер: \`view="newYear"\`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик.'
      }
    }
  },
  render: () => <PageFrame alert={<PageAlert view="newYear" onClose={() => {}} />} />
}`,...P.parameters?.docs?.source}}}})))()}export{I as n,E as t};