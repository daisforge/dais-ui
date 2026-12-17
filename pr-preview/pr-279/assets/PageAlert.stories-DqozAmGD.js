import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-B-XZhjbA.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as c,aa as l,ia as u,ka as d}from"./@salutejs/sdds-finai-U-QjT7rt.js";import{c as f,f as p,m,n as h,t as g}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as _,t as v}from"./getFuncAsString-CisVH8gG.js";import{n as y,t as b}from"./storySourceDoc-CZAtbknf.js";import{i as x,n as S,r as C,t as w}from"./PageAlert-BG0fVfhs.js";import{n as T,t as E}from"./PageLayout-DED2tejG.js";function D({alert:e}){return(0,O.jsxs)(k,{children:[(0,O.jsx)(E,{paddingTop:0,paddingBottom:0,minHeight:`auto`,children:(0,O.jsxs)(A,{children:[(0,O.jsx)(j,{$width:m.x60}),(0,O.jsxs)(M,{children:[(0,O.jsx)(j,{$width:m.x16}),(0,O.jsx)(j,{$width:m.x40}),(0,O.jsx)(j,{$width:m.x40})]}),(0,O.jsxs)(M,{children:[(0,O.jsx)(j,{$width:m.x16}),(0,O.jsx)(j,{$width:m.x16}),(0,O.jsx)(j,{$width:m.x16})]})]})}),e,(0,O.jsx)(E,{paddingTop:m.x8,minHeight:`auto`,children:(0,O.jsxs)(N,{children:[(0,O.jsx)(`div`,{}),(0,O.jsx)(`div`,{}),(0,O.jsx)(`div`,{})]})})]})}var O,k,A,j,M,N;function P(){return(P=e((()=>{f(),T(),s(),i(),O=r(),k=a.div`
  /* Во Flow ширина иначе по содержимому: с алертом шире, без него — уже. */
  width: 100%;
  background: ${o.backgroundPrimary};
`,A=a.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-block: ${m.x6};
`,j=a.div`
  width: ${({$width:e})=>e};
  height: ${m.x16};
  border-radius: ${p.s};
  background: ${o.surfaceSolidCard};
`,M=a.div`
  display: flex;
  gap: ${m.x4};
`,N=a.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${m.x8};
  width: 100%;

  & > div {
    height: ${m.x60};
    border-radius: ${p.m};
    background: ${o.surfaceSolidCard};
  }
`;try{D.displayName=`PageFrame`,D.__docgenInfo={description:``,displayName:`PageFrame`,filePath:`packages/storybook/src/stories/PageAlert/PageFrame.tsx`,methods:[],props:{alert:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/PageAlert/PageFrame.tsx`,name:`TypeLiteral`}],description:``,name:`alert`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var F=t({Default:()=>q,NewYear:()=>Y,Opened:()=>X,Views:()=>J,__namedExportsOrder:()=>Z,default:()=>W});function I(){let[e,t]=(0,L.useState)(!0),[n,r]=(0,L.useState)(!1),i=()=>t(!1);return(0,R.jsxs)(u,{orientation:`vertical`,mainAxisGap:16,children:[(0,R.jsxs)(u,{mainAxisGap:8,children:[(0,R.jsx)(d,{view:`secondary`,size:`s`,text:e?`Скрыть алерт`:`Показать алерт`,onClick:()=>t(e=>!e)}),(0,R.jsx)(d,{view:`secondary`,size:`s`,text:n?`Сменить на плановые работы`:`Сменить на новогодний`,onClick:()=>r(e=>!e)})]}),(0,R.jsx)(D,{alert:n?(0,R.jsx)(w,{opened:e,view:`newYear`,onClose:i}):(0,R.jsx)(w,{opened:e,view:`warning`,title:`Плановые работы`,description:`Сервис будет недоступен 10 августа с 9:00 до 10:00 мск`,onClose:i})})]})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{_(),b(),c(),l(),S(),x(),h(),L=n(),P(),R=r(),{expect:z,fn:B,userEvent:V,waitFor:H,within:U}=__STORYBOOK_MODULE_TEST__,W={title:`Локальные компоненты/PageAlert`,tags:[`!autodocs`],component:w},G=`
import { PageAlert } from '@daisforge/ui';

`,K={layout:`fullscreen`},q={name:`PageAlert`,parameters:{...K,docs:{source:y({preCode:G},`lastLevel`),canvas:{sourceState:`shown`},description:{story:`Алерт на странице: под хедером на всю ширину, контент страницы — в PageLayout.`}}},argTypes:{view:{control:`select`,options:[`info`,`positive`,`negative`,`warning`,`custom`,`newYear`]},title:{control:`text`},description:{control:`text`},snow:{description:'Падающий снег, только для `view="newYear"`',control:`boolean`},hasClose:{name:`hasClose`,description:"Показать кнопку закрытия — в коде передайте `onClose`",control:`boolean`},image:{control:!1},onClose:{control:!1}},args:{view:`info`,title:`Alert Title`,description:`Alert Description`,snow:!0,hasClose:!0,onClose:B()},render:({hasClose:e,onClose:t,...n})=>(0,R.jsx)(D,{alert:(0,R.jsx)(w,{...n,onClose:e?t:void 0})})},J={name:`Все view`,...y({previewSource:`shown`,preCode:G,type:`code`}),play:async({canvasElement:e})=>{let t=U(e).getByRole(`status`,{name:`Информационный баннер`}),n=t.querySelector(`.${C.icon}`);if(!n)throw Error(`В информационном алерте нет иконки`);let r=e=>{let{top:t,height:n}=e.getBoundingClientRect();return t+n/2};for(let e of[`Alert Title`,`Alert Description`]){let i=U(t).getByText(e);await z(getComputedStyle(i).fontSize).toBe(`16px`),await z(r(i)).toBe(r(n))}},render:()=>(0,R.jsxs)(u,{orientation:`vertical`,mainAxisGap:16,children:[(0,R.jsx)(w,{view:`info`,"aria-label":`Информационный баннер`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,R.jsx)(w,{view:`positive`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,R.jsx)(w,{view:`negative`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,R.jsx)(w,{view:`warning`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,R.jsx)(w,{view:`newYear`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,R.jsx)(w,{view:`custom`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}})]})},Y={name:`NewYear на странице`,parameters:{...K,docs:{source:y({preCode:G,type:`code`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:'Готовый новогодний баннер: `view="newYear"`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик. По умолчанию около минуты идёт снег: три слоя разной скорости и размера, анимация только `transform`. `snow={false}` его выключает.'}}},render:()=>(0,R.jsx)(D,{alert:(0,R.jsx)(w,{view:`newYear`,onClose:()=>{}})})},X={name:`Управление показом`,parameters:{...K,docs:{source:y({preCode:`
import { Button, Flow, PageAlert } from '@daisforge/ui';
import { useState } from 'react';

import { PageFrame } from './PageFrame';

${v(`packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx`,`OpenedExample`)}
`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:"С `opened` алерт сам задаёт на `body` переменную `--global-page-alert-height`: 48px у открытого, 0px у закрытого. Высота меняется анимацией, после закрытия алерт не рендерится. Вторая кнопка переключает вид на `newYear` и обратно."}}},play:async({canvasElement:e})=>{let t=U(e),n=()=>document.body.style.getPropertyValue(g);await z(n()).toBe(`48px`),await V.click(t.getByRole(`button`,{name:`Закрыть`})),await z(n()).toBe(`0px`),await H(()=>z(t.queryByRole(`alert`)).toBeNull()),await V.click(t.getByRole(`button`,{name:`Показать алерт`})),await z(t.getByRole(`alert`)).toBeTruthy(),await z(n()).toBe(`48px`),await H(()=>z(document.body.getAnimations()).toHaveLength(0))},render:()=>(0,R.jsx)(I,{})},Z=[`Default`,`Views`,`NewYear`,`Opened`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
    snow: {
      description: 'Падающий снег, только для \`view="newYear"\`',
      control: 'boolean'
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
    snow: true,
    hasClose: true,
    onClose: fn()
  },
  render: ({
    hasClose,
    onClose,
    ...args
  }: PageAlertStoryArgs) => <PageFrame alert={<PageAlert {...args} onClose={hasClose ? onClose : undefined} />} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
        story: 'Готовый новогодний баннер: \`view="newYear"\`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик. По умолчанию около минуты идёт снег: три слоя разной скорости и размера, анимация только \`transform\`. \`snow={false}\` его выключает.'
      }
    }
  },
  render: () => <PageFrame alert={<PageAlert view="newYear" onClose={() => {}} />} />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Управление показом',
  parameters: {
    ...fullscreen,
    docs: {
      source: storySourceDoc({
        preCode: \`
import { Button, Flow, PageAlert } from '@daisforge/ui';
import { useState } from 'react';

import { PageFrame } from './PageFrame';

\${getFuncAsString('packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx', 'OpenedExample')}
\`
      }, 'lastLevel'),
      canvas: {
        sourceState: 'shown'
      },
      description: {
        story: 'С \`opened\` алерт сам задаёт на \`body\` переменную \`--global-page-alert-height\`: 48px у открытого, 0px у закрытого. Высота меняется анимацией, после закрытия алерт не рендерится. Вторая кнопка переключает вид на \`newYear\` и обратно.'
      }
    }
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const bodyHeight = () => document.body.style.getPropertyValue(PAGE_ALERT_HEIGHT_VAR);
    await expect(bodyHeight()).toBe('48px');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Закрыть'
    }));
    await expect(bodyHeight()).toBe('0px');
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
    await userEvent.click(canvas.getByRole('button', {
      name: 'Показать алерт'
    }));
    await expect(canvas.getByRole('alert')).toBeTruthy();
    await expect(bodyHeight()).toBe('48px');
    // Скриншот снимается после анимации открытия.
    await waitFor(() => expect(document.body.getAnimations()).toHaveLength(0));
  },
  render: () => <OpenedExample />
}`,...X.parameters?.docs?.source}}}})))()}export{Q as n,F as t};