import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-BfWV8QfK.js";import{_i as a,gi as o}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{f as s,o as c,u as l}from"./constants-hzZtYMlZ.js";import{di as u,ui as d}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as f,t as p}from"./storySourceDoc-CZAtbknf.js";import{i as m,n as h,r as g,t as _}from"./PageAlert-wLNCAkpM.js";import{n as v,t as y}from"./PageLayout-CD5hAmbW.js";function b({alert:e}){return(0,x.jsxs)(S,{children:[(0,x.jsx)(y,{paddingTop:0,paddingBottom:0,minHeight:`auto`,children:(0,x.jsxs)(C,{children:[(0,x.jsx)(w,{$width:s.x60}),(0,x.jsxs)(T,{children:[(0,x.jsx)(w,{$width:s.x16}),(0,x.jsx)(w,{$width:s.x40}),(0,x.jsx)(w,{$width:s.x40})]}),(0,x.jsxs)(T,{children:[(0,x.jsx)(w,{$width:s.x16}),(0,x.jsx)(w,{$width:s.x16}),(0,x.jsx)(w,{$width:s.x16})]})]})}),e,(0,x.jsx)(y,{paddingTop:s.x8,minHeight:`auto`,children:(0,x.jsxs)(E,{children:[(0,x.jsx)(`div`,{}),(0,x.jsx)(`div`,{}),(0,x.jsx)(`div`,{})]})})]})}var x,S,C,w,T,E;function D(){return(D=e((()=>{c(),v(),u(),r(),x=n(),S=i.div`
  background: ${d.backgroundPrimary};
`,C=i.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-block: ${s.x6};
`,w=i.div`
  width: ${({$width:e})=>e};
  height: ${s.x16};
  border-radius: ${l.s};
  background: ${d.surfaceSolidCard};
`,T=i.div`
  display: flex;
  gap: ${s.x4};
`,E=i.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${s.x8};
  width: 100%;

  & > div {
    height: ${s.x60};
    border-radius: ${l.m};
    background: ${d.surfaceSolidCard};
  }
`;try{b.displayName=`PageFrame`,b.__docgenInfo={description:``,displayName:`PageFrame`,filePath:`packages/storybook/src/stories/PageAlert/PageFrame.tsx`,methods:[],props:{alert:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/PageAlert/PageFrame.tsx`,name:`TypeLiteral`}],description:``,name:`alert`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var O=t({Default:()=>I,NewYear:()=>R,Views:()=>L,__namedExportsOrder:()=>z,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{p(),a(),h(),m(),D(),k=n(),{expect:A,fn:j,within:M}=__STORYBOOK_MODULE_TEST__,N={title:`Локальные компоненты/PageAlert`,tags:[`!autodocs`],component:_},P=`
import { PageAlert } from '@daisforge/ui';

`,F={layout:`fullscreen`},I={name:`PageAlert`,parameters:{...F,docs:{source:f({preCode:P},`lastLevel`),canvas:{sourceState:`shown`},description:{story:`Алерт на странице: под хедером на всю ширину, контент страницы — в PageLayout.`}}},argTypes:{view:{control:`select`,options:[`info`,`positive`,`negative`,`warning`,`custom`,`newYear`]},title:{control:`text`},description:{control:`text`},hasClose:{name:`hasClose`,description:"Показать кнопку закрытия — в коде передайте `onClose`",control:`boolean`},image:{control:!1},onClose:{control:!1}},args:{view:`info`,title:`Alert Title`,description:`Alert Description`,hasClose:!0,onClose:j()},render:({hasClose:e,onClose:t,...n})=>(0,k.jsx)(b,{alert:(0,k.jsx)(_,{...n,onClose:e?t:void 0})})},L={name:`Все view`,...f({previewSource:`shown`,preCode:P,type:`code`}),play:async({canvasElement:e})=>{let t=M(e).getByRole(`status`,{name:`Информационный баннер`}),n=t.querySelector(`.${g.icon}`);if(!n)throw Error(`В информационном алерте нет иконки`);let r=e=>{let{top:t,height:n}=e.getBoundingClientRect();return t+n/2};for(let e of[`Alert Title`,`Alert Description`]){let i=M(t).getByText(e);await A(getComputedStyle(i).fontSize).toBe(`16px`),await A(r(i)).toBe(r(n))}},render:()=>(0,k.jsxs)(o,{orientation:`vertical`,mainAxisGap:16,children:[(0,k.jsx)(_,{view:`info`,"aria-label":`Информационный баннер`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,k.jsx)(_,{view:`positive`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,k.jsx)(_,{view:`negative`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,k.jsx)(_,{view:`warning`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,k.jsx)(_,{view:`newYear`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,k.jsx)(_,{view:`custom`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}})]})},R={name:`NewYear на странице`,parameters:{...F,docs:{source:f({preCode:P,type:`code`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:'Готовый новогодний баннер: `view="newYear"`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик.'}}},render:()=>(0,k.jsx)(b,{alert:(0,k.jsx)(_,{view:`newYear`,onClose:()=>{}})})},z=[`Default`,`Views`,`NewYear`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Все view',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode,
    type: 'code'
  }),
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const alert = within(canvasElement).getByRole('status', {
      name: 'Информационный баннер'
    });
    const icon = alert.querySelector(\`.\${pageAlertClassNames.icon}\`);
    if (!icon) throw new Error('В информационном алерте нет иконки');
    const centerY = (element: Element) => {
      const {
        top,
        height
      } = element.getBoundingClientRect();
      return top + height / 2;
    };
    for (const text of ['Alert Title', 'Alert Description']) {
      const element = within(alert).getByText(text);
      await expect(getComputedStyle(element).fontSize).toBe('16px');
      await expect(centerY(element)).toBe(centerY(icon));
    }
  },
  render: () => <Flow orientation="vertical" mainAxisGap={16}>
      <PageAlert view="info" aria-label="Информационный баннер" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="positive" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="negative" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="warning" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="newYear" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="custom" title="Alert Title" description="Alert Description" onClose={() => {}} />
    </Flow>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}}})))()}export{B as n,O as t};