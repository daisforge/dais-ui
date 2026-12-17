import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-B-XZhjbA.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as c,aa as ee,ia as l,ka as u}from"./@salutejs/sdds-finai-U-QjT7rt.js";import{c as d,f,m as p,n as te,t as m}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as ne,t as re}from"./getFuncAsString-CisVH8gG.js";import{n as h,t as g}from"./storySourceDoc-CZAtbknf.js";import{i as _,n as v,r as y,t as b}from"./PageAlert-Jz0gp18X.js";import{i as ie,n as ae,r as x,t as oe}from"./SplitView-CEOvSCMn.js";import{n as S,t as C}from"./PageLayout-DXeSDf-l.js";function w({alert:e}){return(0,T.jsxs)(E,{children:[(0,T.jsx)(C,{paddingTop:0,paddingBottom:0,minHeight:`auto`,children:(0,T.jsxs)(D,{children:[(0,T.jsx)(O,{$width:p.x60}),(0,T.jsxs)(k,{children:[(0,T.jsx)(O,{$width:p.x16}),(0,T.jsx)(O,{$width:p.x40}),(0,T.jsx)(O,{$width:p.x40})]}),(0,T.jsxs)(k,{children:[(0,T.jsx)(O,{$width:p.x16}),(0,T.jsx)(O,{$width:p.x16}),(0,T.jsx)(O,{$width:p.x16})]})]})}),e,(0,T.jsx)(C,{paddingTop:p.x8,minHeight:`auto`,children:(0,T.jsxs)(A,{children:[(0,T.jsx)(`div`,{}),(0,T.jsx)(`div`,{}),(0,T.jsx)(`div`,{})]})})]})}var T,E,D,O,k,A;function j(){return(j=e((()=>{d(),S(),s(),i(),T=r(),E=a.div`
  /* Во Flow ширина иначе по содержимому: с алертом шире, без него — уже. */
  width: 100%;
  background: ${o.backgroundPrimary};
`,D=a.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-block: ${p.x6};
`,O=a.div`
  width: ${({$width:e})=>e};
  height: ${p.x16};
  border-radius: ${f.s};
  background: ${o.surfaceSolidCard};
`,k=a.div`
  display: flex;
  gap: ${p.x4};
`,A=a.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${p.x8};
  width: 100%;

  & > div {
    height: ${p.x60};
    border-radius: ${f.m};
    background: ${o.surfaceSolidCard};
  }
`;try{w.displayName=`PageFrame`,w.__docgenInfo={description:``,displayName:`PageFrame`,filePath:`packages/storybook/src/stories/PageAlert/PageFrame.tsx`,methods:[],props:{alert:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/PageAlert/PageFrame.tsx`,name:`TypeLiteral`}],description:``,name:`alert`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var se=t({Default:()=>H,NewYear:()=>W,Opened:()=>G,Views:()=>U,WithLayout:()=>Z,__namedExportsOrder:()=>Q,default:()=>z});function ce(){let[e,t]=(0,M.useState)(!0),[n,r]=(0,M.useState)(!1),i=()=>t(!1);return(0,N.jsxs)(l,{orientation:`vertical`,mainAxisGap:16,children:[(0,N.jsxs)(l,{mainAxisGap:8,children:[(0,N.jsx)(u,{view:`secondary`,size:`s`,text:e?`Скрыть алерт`:`Показать алерт`,onClick:()=>t(e=>!e)}),(0,N.jsx)(u,{view:`secondary`,size:`s`,text:n?`Сменить на плановые работы`:`Сменить на новогодний`,onClick:()=>r(e=>!e)})]}),(0,N.jsx)(w,{alert:n?(0,N.jsx)(b,{opened:e,view:`newYear`,onClose:i}):(0,N.jsx)(b,{opened:e,view:`warning`,title:`Плановые работы`,description:`Сервис будет недоступен 10 августа с 9:00 до 10:00 мск`,onClose:i})})]})}function le(){return(0,N.jsxs)(K,{children:[(0,N.jsx)(q,{}),(0,N.jsx)(J,{children:(0,N.jsx)(b,{opened:!0,view:`warning`,title:`Плановые работы`,description:`Сервис будет недоступен 10 августа с 9:00 до 10:00 мск`})}),(0,N.jsx)(C,{minHeight:`auto`,children:(0,N.jsx)(oe,{"data-testid":`split-view`,mainContent:(0,N.jsx)(Y,{}),sidebar:{isOpened:!0,content:(0,N.jsx)(Y,{})}})})]})}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),g(),c(),ee(),v(),_(),ae(),x(),d(),te(),S(),s(),M=n(),i(),j(),N=r(),{expect:P,fn:F,userEvent:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,z={title:`Локальные компоненты/PageAlert`,tags:[`!autodocs`],component:b},B=`
import { PageAlert } from '@daisforge/ui';

`,V={layout:`fullscreen`},H={name:`PageAlert`,parameters:{...V,docs:{source:h({preCode:B},`lastLevel`),canvas:{sourceState:`shown`},description:{story:`Алерт на странице: под хедером на всю ширину, контент страницы — в PageLayout.`}}},argTypes:{view:{control:`select`,options:[`info`,`positive`,`negative`,`warning`,`custom`,`newYear`]},title:{control:`text`},description:{control:`text`},snow:{description:'Падающий снег, только для `view="newYear"`',control:`boolean`},hasClose:{name:`hasClose`,description:"Показать кнопку закрытия — в коде передайте `onClose`",control:`boolean`},image:{control:!1},onClose:{control:!1}},args:{view:`info`,title:`Alert Title`,description:`Alert Description`,snow:!0,hasClose:!0,onClose:F()},render:({hasClose:e,onClose:t,...n})=>(0,N.jsx)(w,{alert:(0,N.jsx)(b,{...n,onClose:e?t:void 0})})},U={name:`Все view`,...h({previewSource:`shown`,preCode:B,type:`code`}),play:async({canvasElement:e})=>{let t=R(e).getByRole(`status`,{name:`Информационный баннер`}),n=t.querySelector(`.${y.icon}`);if(!n)throw Error(`В информационном алерте нет иконки`);let r=e=>{let{top:t,height:n}=e.getBoundingClientRect();return t+n/2};for(let e of[`Alert Title`,`Alert Description`]){let i=R(t).getByText(e);await P(getComputedStyle(i).fontSize).toBe(`16px`),await P(r(i)).toBe(r(n))}},render:()=>(0,N.jsxs)(l,{orientation:`vertical`,mainAxisGap:16,children:[(0,N.jsx)(b,{view:`info`,"aria-label":`Информационный баннер`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,N.jsx)(b,{view:`positive`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,N.jsx)(b,{view:`negative`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,N.jsx)(b,{view:`warning`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,N.jsx)(b,{view:`newYear`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,N.jsx)(b,{view:`custom`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}})]})},W={name:`NewYear на странице`,parameters:{...V,docs:{source:h({preCode:B,type:`code`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:'Готовый новогодний баннер: `view="newYear"`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик. По умолчанию около минуты идёт снег: три слоя разной скорости и размера, анимация только `transform`. `snow={false}` его выключает.'}}},render:()=>(0,N.jsx)(w,{alert:(0,N.jsx)(b,{view:`newYear`,onClose:()=>{}})})},G={name:`Управление показом`,parameters:{...V,docs:{source:h({preCode:`
import { Button, Flow, PageAlert } from '@daisforge/ui';
import { useState } from 'react';

import { PageFrame } from './PageFrame';

${re(`packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx`,`OpenedExample`)}
`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:"С `opened` алерт сам задаёт на `body` переменную `--global-page-alert-height`: 48px у открытого, 0px у закрытого. Высота меняется анимацией, после закрытия алерт не рендерится. Вторая кнопка переключает вид на `newYear` и обратно."}}},play:async({canvasElement:e})=>{let t=R(e),n=()=>document.body.style.getPropertyValue(m);await P(n()).toBe(`48px`),await I.click(t.getByRole(`button`,{name:`Закрыть`})),await P(n()).toBe(`0px`),await L(()=>P(t.queryByRole(`alert`)).toBeNull()),await I.click(t.getByRole(`button`,{name:`Показать алерт`})),await P(t.getByRole(`alert`)).toBeTruthy(),await P(n()).toBe(`48px`),await L(()=>P(document.body.getAnimations()).toHaveLength(0))},render:()=>(0,N.jsx)(ce,{})},K=a.div`
  --global-header-height: 72px;
  position: relative;
  background: ${o.backgroundPrimary};
`,q=a.div`
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: var(--global-header-height);
  background: ${o.surfaceSolidCard};
`,J=a.div`
  position: absolute;
  top: var(--global-header-height);
  right: 0;
  left: 0;
  z-index: 1;
`,Y=a.div`
  height: ${p.x60};
  border-radius: ${f.m};
  background: ${o.surfaceSolidCard};
`,X=`20px`,Z={name:`Отступы PageLayout и SplitView`,parameters:{...V,docs:{description:{story:"Шапка и алерт стоят поверх страницы, как fixed в приложении. `PageLayout` с отступом по умолчанию и sticky-сайдбар `SplitView` начинаются сразу под алертом: к высоте шапки прибавляется `--global-page-alert-height`. Высота алерта — 48px при любом шрифте браузера, play-сценарий проверяет стыки при шрифте 20px."}}},beforeEach:()=>()=>{document.documentElement.style.removeProperty(`font-size`)},play:async({canvasElement:e})=>{document.documentElement.style.fontSize=X;let t=R(e),n=t.getByRole(`alert`),r=t.getByTestId(`split-view`),i=r.parentElement,a=r.querySelector(`.${ie.sidebarBlock}`);if(!i||!a)throw Error(`Нет PageLayout или сайдбара`);let o=t=>t.getBoundingClientRect().top-e.getBoundingClientRect().top,s=e=>Number.parseFloat(e);await P(n.getBoundingClientRect().height).toBe(48),await P(document.body.style.getPropertyValue(m)).toBe(`48px`);let c=o(n)+n.getBoundingClientRect().height;await P(c).toBe(120),await P(s(getComputedStyle(i).paddingTop)).toBe(c),await P(o(r)).toBe(c),await P(s(getComputedStyle(a).top)).toBe(c)},render:()=>(0,N.jsx)(le,{})},Q=[`Default`,`Views`,`NewYear`,`Opened`,`WithLayout`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Отступы PageLayout и SplitView',
  parameters: {
    ...fullscreen,
    docs: {
      description: {
        story: 'Шапка и алерт стоят поверх страницы, как fixed в приложении. \`PageLayout\` с отступом по умолчанию и sticky-сайдбар \`SplitView\` начинаются сразу под алертом: к высоте шапки прибавляется \`--global-page-alert-height\`. Высота алерта — 48px при любом шрифте браузера, play-сценарий проверяет стыки при шрифте 20px.'
      }
    }
  },
  // Шрифт меняет только play: в Docs он не запускается. Сброс — перед
  // следующей story в том же окне.
  beforeEach: () => () => {
    document.documentElement.style.removeProperty('font-size');
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    document.documentElement.style.fontSize = ROOT_FONT_SIZE;
    const canvas = within(canvasElement);
    const alert = canvas.getByRole('alert');
    const splitView = canvas.getByTestId('split-view');
    const pageLayout = splitView.parentElement;
    const sidebar = splitView.querySelector(\`.\${splitViewClassNames.sidebarBlock}\`);
    if (!pageLayout || !sidebar) throw new Error('Нет PageLayout или сайдбара');
    const top = (element: Element) => element.getBoundingClientRect().top - canvasElement.getBoundingClientRect().top;
    const px = (value: string) => Number.parseFloat(value);

    // Крупный шрифт не растягивает алерт: высота совпадает с переменной.
    await expect(alert.getBoundingClientRect().height).toBe(48);
    await expect(document.body.style.getPropertyValue(PAGE_ALERT_HEIGHT_VAR)).toBe('48px');
    const offset = top(alert) + alert.getBoundingClientRect().height;
    await expect(offset).toBe(72 + 48);
    // Контент PageLayout начинается сразу под алертом, без нахлёста.
    await expect(px(getComputedStyle(pageLayout).paddingTop)).toBe(offset);
    await expect(top(splitView)).toBe(offset);
    // Sticky-сайдбар прилипает под алертом.
    await expect(px(getComputedStyle(sidebar).top)).toBe(offset);
  },
  render: () => <LayoutExample />
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,se as t};