import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./storySourceDoc-CZAtbknf.js";import{n as o,t as s}from"./showTemplateAction-DHzp_p7u.js";import{a as c,i as l,n as u,r as d,t as f}from"./loadStatesSourceDoc-Cp2TlbU9.js";import{n as p,t as m}from"./DonutCard-BF_c4Tax.js";import{a as h,i as g,n as _,r as v,t as y}from"./compositionData-D3xfwFtL.js";import{n as b,t as x}from"./CompositionShowcase-DFuvNZ95.js";import{n as S,r as C,t as w}from"./compositionSource-DpMdfyX7.js";function T({initialLoadState:e=`loading`,size:t=`m`,layout:n=`list`}){let[r,i]=(0,E.useState)(e),a=(0,E.useCallback)(async()=>{i(`loading`),await new Promise(e=>{window.setTimeout(e,1200)}),i(`ready`)},[]);return r===`ready`?(0,D.jsx)(m,{size:t,layout:n,data:{title:`Заявки по каналам`,unit:`шт.`,items:[{id:`web`,name:`Сайт`,value:64},{id:`phone`,name:`Телефон`,value:27},{id:`office`,name:`Офис`,value:19}]}}):(0,D.jsx)(m,{size:t,layout:n,loadState:r,onRetry:a})}var E,D;function O(){return(O=e((()=>{p(),E=n(),D=r();try{T.displayName=`LoadStatesExample`,T.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`packages/storybook/src/stories/DonutCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/model/composition/types.ts`,name:`BaseCompositionCardProps`}],description:`S — 250 × 250 px, M — 510 × 250 px.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/model/composition/types.ts`,name:`BaseCompositionCardProps`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | undefined`}},layout:{defaultValue:{value:`list`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/DonutCard/types.ts`,name:`DonutCardProps`}],description:`caps — проценты у дуг в S, в M доли только в списке. list — список с долями.`,name:`layout`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/DonutCard/types.ts`,name:`DonutCardProps`},required:!1,tags:{default:`'caps'`},type:{name:`"list" | "caps" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/DonutCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var k;function A(){return(A=e((()=>{k=`import {
  DonutCard,
  type DonutCardProps,
} from '@ui-kit/components/Charts/ChartCards/DonutCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<DonutCardProps, 'size' | 'layout'>;

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 'm',
  layout = 'list',
}: Partial<LoadStatesExampleOptions> & {
  initialLoadState?: ChartCardLoadState;
}) {
  const [loadState, setLoadState] =
    useState<ChartCardLoadState>(initialLoadState);

  const retry = useCallback(async () => {
    setLoadState('loading');
    // Имитируем задержку запроса с успешным ответом.
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setLoadState('ready');
  }, []);

  if (loadState !== 'ready') {
    return (
      <DonutCard
        size={size}
        layout={layout}
        loadState={loadState}
        onRetry={retry}
      />
    );
  }

  return (
    <DonutCard
      size={size}
      layout={layout}
      data={{
        title: 'Заявки по каналам',
        unit: 'шт.',
        items: [
          { id: 'web', name: 'Сайт', value: 64 },
          { id: 'phone', name: 'Телефон', value: 27 },
          { id: 'office', name: 'Офис', value: 19 },
        ],
      }}
    />
  );
}
`;try{LoadStatesExample.displayName=`LoadStatesExample`,LoadStatesExample.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`packages/storybook/src/stories/DonutCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/model/composition/types.ts`,name:`BaseCompositionCardProps`}],description:`S — 250 × 250 px, M — 510 × 250 px.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/model/composition/types.ts`,name:`BaseCompositionCardProps`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | undefined`}},layout:{defaultValue:{value:`list`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/DonutCard/types.ts`,name:`DonutCardProps`}],description:`caps — проценты у дуг в S, в M доли только в списке. list — список с долями.`,name:`layout`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/DonutCard/types.ts`,name:`DonutCardProps`},required:!1,tags:{default:`'caps'`},type:{name:`"list" | "caps" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/DonutCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var j=t({LoadStates:()=>Z,Playground:()=>U,Sizes:()=>G,Titles:()=>X,Variants:()=>q,__namedExportsOrder:()=>Q,default:()=>V});function M({scenario:e=`expenses`,periodSelect:t=!0,size:n,layout:r,shareDigits:i,valueDigits:a,maxParts:o,accent:s}){return{scenario:e,periodSelect:t,props:{size:n,layout:r,shareDigits:i,valueDigits:a,maxParts:o,accent:s}}}function N(e){let{scenario:t,periodSelect:n,props:r}=M(e),i=h(_[t],n);return(0,P.jsx)(m,{...r,...i,action:{label:`Подробнее`,onClick:o}})}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{a(),p(),l(),f(),s(),g(),b(),C(),O(),A(),P=r(),{expect:F,userEvent:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,z=[{label:`S — 250 × 250 px`,versions:_.expenses,props:{size:`s`}},{label:`M — 510 × 250 px`,versions:_.expenses,props:{size:`m`}}],B=[{label:`Список категорий в S`,versions:_.expenses,props:{size:`s`,layout:`list`,maxParts:4}},{label:`Список категорий со значениями в M`,versions:_.support,props:{size:`m`,layout:`list`,shareDigits:1}},{label:`Пустой набор данных`,versions:[{id:`2027`,label:`2027`,data:{title:`Расходы`,unit:`млн ₽`,items:[]}}],props:{size:`s`}}],V={title:`Charts/DonutCard`,component:m,tags:[`!autodocs`],parameters:{controls:{disable:!0}}},H={...y,layout:{name:`Раскладка`,control:{type:`inline-radio`,labels:{caps:`Проценты у дуг`,list:`Список категорий`}},options:[`caps`,`list`],description:`Проценты у дуг или список категорий.`}},U={name:`Песочница`,args:{data:v,scenario:`expenses`,periodSelect:!0,size:`s`,layout:`caps`,shareDigits:0,maxParts:5},argTypes:H,parameters:{controls:{disable:!1,include:Object.values(H).map(({name:e})=>e)},docs:{source:{type:`dynamic`,transform:(e,{args:t})=>{let{scenario:n,periodSelect:r,props:i}=M(t);return w(`DonutCard`,n,r,i)}}}},render:N},W=S(`DonutCard`,z),G={name:`Размеры`,...i({code:W}),render:()=>(0,P.jsx)(x,{card:m,examples:z})},K=S(`DonutCard`,B),q={name:`Варианты`,...i({code:K}),render:()=>(0,P.jsx)(x,{card:m,examples:B})},J={title:`Расходы на содержание инфраструктуры и обслуживание информационных систем во всех регионах присутствия`,shortTitle:`Расходы на инфраструктуру и обслуживание информационных систем во всех регионах`,period:`За ноябрь`,items:[{id:`infra`,name:`Инфраструктура`,value:72},{id:`it`,name:`Обслуживание`,value:28}]},Y={text:`Текущие расходы по данным финансового отчёта`,mouseEnterDelay:100},X={name:`Длинные заголовки`,...i({code:`import { DonutCard } from '@daisforge/ui';

const data = ${JSON.stringify(J,null,2)};

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <DonutCard data={data} />
      <DonutCard
        data={data}
        titleLines={3}
        titleTooltipProps={${JSON.stringify(Y)}}
      />
    </div>
  );
}`}),render:()=>(0,P.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:24},children:[(0,P.jsx)(m,{data:J}),(0,P.jsx)(m,{data:J,titleLines:3,titleTooltipProps:Y})]}),play:async({canvasElement:e})=>{let{ownerDocument:t}=e;await t.fonts.ready;let n=R(e),r=R(t.body),i=()=>{let[e,t]=n.getAllByRole(`heading`,{name:e=>e.replace(/\u00a0/g,` `)===J.shortTitle,level:3});if(!e||!t)throw Error(`В примере должны быть оба заголовка`);return[e,t]},[a,o]=i(),s=e=>Math.round(e.clientHeight/parseFloat(getComputedStyle(e).lineHeight));await F(s(a)).toBe(2),await F(s(o)).toBe(3),await F(a).not.toHaveAttribute(`title`),await I.hover(a),await L(async()=>{await F(r.getByText(J.title)).toBeVisible()}),await I.unhover(i()[0]),await I.hover(o),await L(async()=>{await F(r.getByText(Y.text)).toBeVisible()}),await I.unhover(i()[1])}},Z={name:`Загрузка и ошибка`,...u(k),render:()=>(0,P.jsx)(d,{example:T,controls:[c([`m`,`s`]),{label:`Раскладка`,options:[{label:`Список категорий`,props:{layout:`list`}},{label:`Проценты у дуг`,props:{layout:`caps`}}]}]}),play:async({canvasElement:e})=>{}},Q=[`Playground`,`Sizes`,`Variants`,`Titles`,`LoadStates`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    size: 's',
    layout: 'caps',
    shareDigits: 0,
    maxParts: 5
  },
  argTypes: playgroundArgTypes,
  parameters: {
    controls: {
      disable: false,
      include: Object.values(playgroundArgTypes).map(({
        name
      }) => name)
    },
    docs: {
      source: {
        type: 'dynamic',
        transform: (_source: string, {
          args
        }: StoryContext<StoryArgs>) => {
          const {
            scenario,
            periodSelect,
            props
          } = getPlaygroundProps(args);
          return compositionPlaygroundSource('DonutCard', scenario, periodSelect, props);
        }
      }
    }
  },
  render: DonutPlayground
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: sizesCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={sizes} />
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: variantsCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={variants} />
}`,...q.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Длинные заголовки',
  ...storySourceDoc({
    code: \`import { DonutCard } from '@daisforge/ui';

const data = \${JSON.stringify(titleData, null, 2)};

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <DonutCard data={data} />
      <DonutCard
        data={data}
        titleLines={3}
        titleTooltipProps={\${JSON.stringify(titleTooltipProps)}}
      />
    </div>
  );
}\`
  }),
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 24
  }}>
      <DonutCard data={titleData} />
      <DonutCard data={titleData} titleLines={3} titleTooltipProps={titleTooltipProps} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const {
      ownerDocument
    } = canvasElement;
    await ownerDocument.fonts.ready;
    const canvas = within(canvasElement);
    const page = within(ownerDocument.body);
    const getHeadings = (): [HTMLElement, HTMLElement] => {
      const [first, second] = canvas.getAllByRole('heading', {
        name: name => name.replace(/\\u00a0/g, ' ') === titleData.shortTitle,
        level: 3
      });
      if (!first || !second) {
        throw new Error('В примере должны быть оба заголовка');
      }
      return [first, second];
    };
    const [defaultHeading, customHeading] = getHeadings();
    const getLineCount = (heading: HTMLElement) => Math.round(heading.clientHeight / parseFloat(getComputedStyle(heading).lineHeight));
    await expect(getLineCount(defaultHeading)).toBe(2);
    await expect(getLineCount(customHeading)).toBe(3);
    await expect(defaultHeading).not.toHaveAttribute('title');
    await userEvent.hover(defaultHeading);
    await waitFor(async () => {
      await expect(page.getByText(titleData.title)).toBeVisible();
    });
    await userEvent.unhover(getHeadings()[0]);
    await userEvent.hover(customHeading);
    await waitFor(async () => {
      await expect(page.getByText(titleTooltipProps.text)).toBeVisible();
    });
    await userEvent.unhover(getHeadings()[1]);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's']), {
    label: 'Раскладка',
    options: [{
      label: 'Список категорий',
      props: {
        layout: 'list'
      }
    }, {
      label: 'Проценты у дуг',
      props: {
        layout: 'caps'
      }
    }]
  }]} />,
  play: async ({
    canvasElement
  }) => {
    if (process.env.STORYBOOK_SCREENSHOT_TEST !== '1') return;
    const canvas = within(canvasElement);
    const options = within(canvasElement.ownerDocument.body);
    const size = canvas.getByRole('combobox', {
      name: 'Размер карточки'
    });
    const layout = canvas.getByRole('combobox', {
      name: 'Раскладка'
    });
    size.focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await expect(size).toHaveTextContent('S');
    await expect(canvas.getByRole('article')).toHaveStyle({
      width: '250px'
    });
    await userEvent.click(layout);
    await userEvent.click(options.getByRole('treeitem', {
      name: 'Проценты у дуг'
    }));
    await expect(layout).toHaveTextContent('Проценты у дуг');
    await expect(size).toHaveTextContent('S');
    await expect(canvas.getByRole('status')).toHaveTextContent('Загрузка данных');
    await userEvent.click(layout);
    await userEvent.click(options.getByRole('treeitem', {
      name: 'Список категорий'
    }));
    await userEvent.click(size);
    await userEvent.click(options.getByRole('treeitem', {
      name: 'M'
    }));
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{U as n,$ as r,j as t};