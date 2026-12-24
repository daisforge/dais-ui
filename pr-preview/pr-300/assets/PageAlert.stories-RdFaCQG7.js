import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-BRQT40cP.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as c,aa as ee,ia as l,ka as u}from"./@salutejs/sdds-finai-BiI3BeQo.js";import{c as d,f,m as p,n as te,t as m}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as ne,t as re}from"./getFuncAsString-VkqYB8R3.js";import{n as h,t as ie}from"./storySourceDoc-CZAtbknf.js";import{i as g,n as _,r as v,t as y}from"./PageAlert-Co663QNB.js";import{i as ae,n as oe,r as b,t as se}from"./SplitView-BjohhyAm.js";import{n as x,t as S}from"./PageLayout-BawmlaM2.js";function C({alert:e}){return(0,w.jsxs)(T,{children:[(0,w.jsx)(S,{paddingTop:0,paddingBottom:0,minHeight:`auto`,children:(0,w.jsxs)(E,{children:[(0,w.jsx)(D,{$width:p.x60}),(0,w.jsxs)(O,{children:[(0,w.jsx)(D,{$width:p.x16}),(0,w.jsx)(D,{$width:p.x40}),(0,w.jsx)(D,{$width:p.x40})]}),(0,w.jsxs)(O,{children:[(0,w.jsx)(D,{$width:p.x16}),(0,w.jsx)(D,{$width:p.x16}),(0,w.jsx)(D,{$width:p.x16})]})]})}),e,(0,w.jsx)(S,{paddingTop:p.x8,minHeight:`auto`,children:(0,w.jsxs)(k,{children:[(0,w.jsx)(`div`,{}),(0,w.jsx)(`div`,{}),(0,w.jsx)(`div`,{})]})})]})}var w,T,E,D,O,k;function A(){return(A=e((()=>{d(),x(),s(),i(),w=r(),T=a.div`
  /* Во Flow ширина иначе по содержимому: с алертом шире, без него — уже. */
  width: 100%;
  background: ${o.backgroundPrimary};
`,E=a.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-block: ${p.x6};
`,D=a.div`
  width: ${({$width:e})=>e};
  height: ${p.x16};
  border-radius: ${f.s};
  background: ${o.surfaceSolidCard};
`,O=a.div`
  display: flex;
  gap: ${p.x4};
`,k=a.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${p.x8};
  width: 100%;

  & > div {
    height: ${p.x60};
    border-radius: ${f.m};
    background: ${o.surfaceSolidCard};
  }
`;try{C.displayName=`PageFrame`,C.__docgenInfo={description:``,displayName:`PageFrame`,filePath:`packages/storybook/src/stories/PageAlert/PageFrame.tsx`,methods:[],props:{alert:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/PageAlert/PageFrame.tsx`,name:`TypeLiteral`}],description:``,name:`alert`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var ce=t({Default:()=>V,NewYear:()=>U,Opened:()=>W,Views:()=>H,WithLayout:()=>Z,__namedExportsOrder:()=>Q,default:()=>R});function le(){let[e,t]=(0,j.useState)(!0),[n,r]=(0,j.useState)(!1),i=()=>t(!1);return(0,M.jsxs)(l,{orientation:`vertical`,mainAxisGap:16,children:[(0,M.jsxs)(l,{mainAxisGap:8,children:[(0,M.jsx)(u,{view:`secondary`,size:`s`,text:e?`Скрыть алерт`:`Показать алерт`,onClick:()=>t(e=>!e)}),(0,M.jsx)(u,{view:`secondary`,size:`s`,text:n?`Сменить на плановые работы`:`Сменить на новогодний`,onClick:()=>r(e=>!e)})]}),(0,M.jsx)(C,{alert:n?(0,M.jsx)(y,{opened:e,view:`newYear`,onClose:i}):(0,M.jsx)(y,{opened:e,view:`warning`,title:`Плановые работы`,description:`Сервис будет недоступен 10 августа с 9:00 до 10:00 мск`,onClose:i})})]})}function ue(){return(0,M.jsxs)(G,{children:[(0,M.jsx)(K,{}),(0,M.jsx)(q,{children:(0,M.jsx)(y,{opened:!0,view:`warning`,title:`Плановые работы`,description:`Сервис будет недоступен 10 августа с 9:00 до 10:00 мск`})}),(0,M.jsx)(S,{minHeight:`auto`,children:(0,M.jsx)(se,{"data-testid":`split-view`,mainContent:(0,M.jsx)(J,{}),sidebar:{isOpened:!0,content:(0,M.jsx)(J,{})}})})]})}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),ie(),c(),ee(),_(),g(),oe(),b(),d(),te(),x(),s(),j=n(),i(),A(),M=r(),{expect:N,fn:P,userEvent:F,waitFor:I,within:L}=__STORYBOOK_MODULE_TEST__,R={title:`Layout Organisms/PageAlert`,tags:[`!autodocs`],component:y},z=`
import { PageAlert } from '@daisforge/ui';

`,B={layout:`fullscreen`},V={name:`PageAlert`,parameters:{...B,docs:{source:h({preCode:z},`lastLevel`),canvas:{sourceState:`shown`},description:{story:`Алерт на странице: под хедером на всю ширину, контент страницы — в PageLayout.`}}},argTypes:{view:{control:`select`,options:[`info`,`positive`,`negative`,`warning`,`custom`,`newYear`]},title:{control:`text`},description:{control:`text`},snow:{description:'Падающий снег, только для `view="newYear"`',control:`boolean`},hasClose:{name:`hasClose`,description:"Показать кнопку закрытия — в коде передайте `onClose`",control:`boolean`},image:{control:!1},onClose:{control:!1}},args:{view:`info`,title:`Alert Title`,description:`Alert Description`,snow:!0,hasClose:!0,onClose:P()},render:({hasClose:e,onClose:t,...n})=>(0,M.jsx)(C,{alert:(0,M.jsx)(y,{...n,onClose:e?t:void 0})})},H={name:`Все view`,...h({previewSource:`shown`,preCode:z,type:`code`}),play:async({canvasElement:e})=>{let t=L(e).getByRole(`status`,{name:`Информационный баннер`}),n=t.querySelector(`.${v.icon}`);if(!n)throw Error(`В информационном алерте нет иконки`);let r=e=>{let{top:t,height:n}=e.getBoundingClientRect();return t+n/2};for(let e of[`Alert Title`,`Alert Description`]){let i=L(t).getByText(e);await N(getComputedStyle(i).fontSize).toBe(`16px`),await N(r(i)).toBe(r(n))}},render:()=>(0,M.jsxs)(l,{orientation:`vertical`,mainAxisGap:16,children:[(0,M.jsx)(y,{view:`info`,"aria-label":`Информационный баннер`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,M.jsx)(y,{view:`positive`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,M.jsx)(y,{view:`negative`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,M.jsx)(y,{view:`warning`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,M.jsx)(y,{view:`newYear`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,M.jsx)(y,{view:`custom`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}})]})},U={name:`NewYear на странице`,parameters:{...B,docs:{source:h({preCode:z,type:`code`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:'Готовый новогодний баннер: `view="newYear"`. Иллюстрация 48px в высоту, не шире PageLayout (1920px), дальше — заливка. До 1599px — картинка 1280, с 1600px — 1920; края растворяются в заливке и не ложатся под крестик. По умолчанию около минуты идёт снег: три слоя разной скорости и размера, анимация только `transform`. `snow={false}` его выключает.'}}},render:()=>(0,M.jsx)(C,{alert:(0,M.jsx)(y,{view:`newYear`,onClose:()=>{}})})},W={name:`Управление показом`,parameters:{...B,docs:{source:h({preCode:`
import { Button, Flow, PageAlert } from '@daisforge/ui';
import { useState } from 'react';

import { PageFrame } from './PageFrame';

${re(`packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx`,`OpenedExample`)}
`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:"С `opened` алерт сам задаёт на `html` переменную `--global-page-alert-height`: 48px у открытого, 0px у закрытого. Высота меняется анимацией, после закрытия алерт не рендерится. Вторая кнопка переключает вид на `newYear` и обратно."}}},play:async({canvasElement:e})=>{let t=L(e),n=()=>document.documentElement.style.getPropertyValue(m);await N(n()).toBe(`48px`),await F.click(t.getByRole(`button`,{name:`Закрыть`})),await N(n()).toBe(`0px`),await I(()=>N(t.queryByRole(`alert`)).toBeNull()),await F.click(t.getByRole(`button`,{name:`Показать алерт`})),await N(t.getByRole(`alert`)).toBeTruthy(),await N(n()).toBe(`48px`),await I(()=>N(document.documentElement.getAnimations()).toHaveLength(0))},render:()=>(0,M.jsx)(le,{})},G=a.div`
  --global-header-height: 72px;
  position: relative;
  background: ${o.backgroundPrimary};
`,K=a.div`
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: var(--global-header-height);
  background: ${o.surfaceSolidCard};
`,q=a.div`
  position: absolute;
  top: var(--global-header-height);
  right: 0;
  left: 0;
  z-index: 1;
`,J=a.div`
  height: ${p.x60};
  border-radius: ${f.m};
  background: ${o.surfaceSolidCard};
`,Y=`20px`,X=()=>{document.documentElement.style.removeProperty(`font-size`)},Z={name:`Отступы PageLayout и SplitView`,parameters:{...B,docs:{description:{story:"Шапка и алерт стоят поверх страницы, как fixed в приложении. `PageLayout` с отступом по умолчанию и sticky-сайдбар `SplitView` начинаются сразу под алертом: к высоте шапки прибавляется `--global-page-alert-height`. Высота алерта — 48px при любом шрифте браузера: play-сценарий проверяет стыки при шрифте 20px и возвращает обычный шрифт."}}},beforeEach:()=>X,play:async({canvasElement:e})=>{document.documentElement.style.fontSize=Y;let t=L(e),n=t.getByRole(`alert`),r=t.getByTestId(`split-view`),i=r.parentElement,a=r.querySelector(`.${ae.sidebarBlock}`);if(!i||!a)throw Error(`Нет PageLayout или сайдбара`);let o=t=>t.getBoundingClientRect().top-e.getBoundingClientRect().top,s=e=>Number.parseFloat(e);await N(n.getBoundingClientRect().height).toBe(48),await N(document.documentElement.style.getPropertyValue(m)).toBe(`48px`);let c=o(n)+n.getBoundingClientRect().height;await N(c).toBe(120),await N(s(getComputedStyle(i).paddingTop)).toBe(c),await N(o(r)).toBe(c),await N(s(getComputedStyle(a).top)).toBe(c),X()},render:()=>(0,M.jsx)(ue,{})},Q=[`Default`,`Views`,`NewYear`,`Opened`,`WithLayout`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
        story: 'С \`opened\` алерт сам задаёт на \`html\` переменную \`--global-page-alert-height\`: 48px у открытого, 0px у закрытого. Высота меняется анимацией, после закрытия алерт не рендерится. Вторая кнопка переключает вид на \`newYear\` и обратно.'
      }
    }
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const rootHeight = () => document.documentElement.style.getPropertyValue(PAGE_ALERT_HEIGHT_VAR);
    await expect(rootHeight()).toBe('48px');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Закрыть'
    }));
    await expect(rootHeight()).toBe('0px');
    await waitFor(() => expect(canvas.queryByRole('alert')).toBeNull());
    await userEvent.click(canvas.getByRole('button', {
      name: 'Показать алерт'
    }));
    await expect(canvas.getByRole('alert')).toBeTruthy();
    await expect(rootHeight()).toBe('48px');
    // Скриншот снимается после анимации открытия.
    await waitFor(() => expect(document.documentElement.getAnimations()).toHaveLength(0));
  },
  render: () => <OpenedExample />
}`,...W.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Отступы PageLayout и SplitView',
  parameters: {
    ...fullscreen,
    docs: {
      description: {
        story: 'Шапка и алерт стоят поверх страницы, как fixed в приложении. \`PageLayout\` с отступом по умолчанию и sticky-сайдбар \`SplitView\` начинаются сразу под алертом: к высоте шапки прибавляется \`--global-page-alert-height\`. Высота алерта — 48px при любом шрифте браузера: play-сценарий проверяет стыки при шрифте 20px и возвращает обычный шрифт.'
      }
    }
  },
  // Шрифт меняет только play: в Docs он не запускается. Если play упал до
  // возврата шрифта, сброс — перед следующей story в том же окне.
  beforeEach: () => resetRootFontSize,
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
    await expect(document.documentElement.style.getPropertyValue(PAGE_ALERT_HEIGHT_VAR)).toBe('48px');
    const offset = top(alert) + alert.getBoundingClientRect().height;
    await expect(offset).toBe(72 + 48);
    // Контент PageLayout начинается сразу под алертом, без нахлёста.
    await expect(px(getComputedStyle(pageLayout).paddingTop)).toBe(offset);
    await expect(top(splitView)).toBe(offset);
    // Sticky-сайдбар прилипает под алертом.
    await expect(px(getComputedStyle(sidebar).top)).toBe(offset);

    // Проверка прошла: story и скриншот — с обычным шрифтом.
    resetRootFontSize();
  },
  render: () => <LayoutExample />
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,ce as t};