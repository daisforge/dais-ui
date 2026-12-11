import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./storySourceDoc-CZAtbknf.js";import{n as o,t as s}from"./showTemplateAction-DCPBnqTb.js";import{a as c,i as l,n as u,r as d,t as f}from"./loadStatesSourceDoc-DmSOEzzJ.js";import{n as p,t as m}from"./DonutCard-C_Xj5SUz.js";import{a as h,i as g,n as _,r as v,t as y}from"./compositionData-Bk80iaSD.js";import{n as b,t as x}from"./CompositionShowcase-pjSP1DZD.js";import{n as S,r as C,t as w}from"./compositionSource-CAGX7Gec.js";function T({initialLoadState:e=`loading`,size:t=`m`,layout:n=`list`}){let[r,i]=(0,E.useState)(e),a=(0,E.useCallback)(async()=>{i(`loading`),await new Promise(e=>{window.setTimeout(e,1200)}),i(`ready`)},[]);return r===`ready`?(0,D.jsx)(m,{size:t,layout:n,data:{title:`Заявки по каналам`,unit:`шт.`,items:[{id:`web`,name:`Сайт`,value:64},{id:`phone`,name:`Телефон`,value:27},{id:`office`,name:`Офис`,value:19}]}}):(0,D.jsx)(m,{size:t,layout:n,loadState:r,onRetry:a})}var E,D;function O(){return(O=e((()=>{p(),E=n(),D=r()})))()}var k;function A(){return(A=e((()=>{k=`import {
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
`})))()}var j=t({LoadStates:()=>q,Playground:()=>H,Sizes:()=>W,Variants:()=>K,__namedExportsOrder:()=>J,default:()=>B});function M({scenario:e=`expenses`,periodSelect:t=!0,size:n,layout:r,shareDigits:i,valueDigits:a,maxParts:o,accent:s}){return{scenario:e,periodSelect:t,props:{size:n,layout:r,shareDigits:i,valueDigits:a,maxParts:o,accent:s}}}function N(e){let{scenario:t,periodSelect:n,props:r}=M(e),i=h(_[t],n);return(0,P.jsx)(m,{...r,...i,action:{label:`Подробнее`,onClick:o}})}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{a(),p(),l(),f(),s(),g(),b(),C(),O(),A(),P=r(),{expect:F,userEvent:I,within:L}=__STORYBOOK_MODULE_TEST__,R=[{label:`S — 250 × 250 px`,versions:_.expenses,props:{size:`s`}},{label:`M — 510 × 250 px`,versions:_.expenses,props:{size:`m`}}],z=[{label:`Список категорий в S`,versions:_.expenses,props:{size:`s`,layout:`list`,maxParts:4}},{label:`Список категорий со значениями в M`,versions:_.support,props:{size:`m`,layout:`list`,shareDigits:1}},{label:`Пустой набор данных`,versions:[{id:`2027`,label:`2027`,data:{title:`Расходы`,unit:`млн ₽`,items:[]}}],props:{size:`s`}}],B={title:`Графики/DonutCard`,component:m,tags:[`!autodocs`],parameters:{controls:{disable:!0}}},V={...y,layout:{name:`Раскладка`,control:{type:`inline-radio`,labels:{caps:`Проценты у дуг`,list:`Список категорий`}},options:[`caps`,`list`],description:`Проценты у дуг или список категорий.`}},H={name:`Песочница`,args:{data:v,scenario:`expenses`,periodSelect:!0,size:`s`,layout:`caps`,shareDigits:0,maxParts:5},argTypes:V,parameters:{controls:{disable:!1,include:Object.values(V).map(({name:e})=>e)},docs:{source:{type:`dynamic`,transform:(e,{args:t})=>{let{scenario:n,periodSelect:r,props:i}=M(t);return w(`DonutCard`,n,r,i)}}}},render:N},U=S(`DonutCard`,R),W={name:`Размеры`,...i({code:U}),render:()=>(0,P.jsx)(x,{card:m,examples:R})},G=S(`DonutCard`,z),K={name:`Варианты`,...i({code:G}),render:()=>(0,P.jsx)(x,{card:m,examples:z})},q={name:`Загрузка и ошибка`,...u(k),render:()=>(0,P.jsx)(d,{example:T,controls:[c([`m`,`s`]),{label:`Раскладка`,options:[{label:`Список категорий`,props:{layout:`list`}},{label:`Проценты у дуг`,props:{layout:`caps`}}]}]}),play:async({canvasElement:e})=>{}},J=[`Playground`,`Sizes`,`Variants`,`LoadStates`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: sizesCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={sizes} />
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: variantsCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={variants} />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}}})))()}export{H as n,Y as r,j as t};