import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./storySourceDoc-CZAtbknf.js";import{n as o,t as s}from"./showTemplateAction-CU99oQyr.js";import{a as c,i as l,n as u,r as d,t as f}from"./loadStatesSourceDoc-CYJWsHW_.js";import{n as p,t as m}from"./ShareBarsCard-Dp05_J9M.js";import{a as h,i as g,n as _,r as v,t as y}from"./compositionData-wgBfVILm.js";import{n as b,t as x}from"./CompositionShowcase-B6beACyN.js";import{n as S,r as C,t as w}from"./compositionSource-DxMQyNnK.js";function T({initialLoadState:e=`loading`,size:t=`m`}){let[n,r]=(0,E.useState)(e),i=(0,E.useCallback)(async()=>{r(`loading`),await new Promise(e=>{window.setTimeout(e,1200)}),r(`ready`)},[]);return n===`ready`?(0,D.jsx)(m,{size:t,data:{title:`Заказы по регионам`,unit:`шт.`,items:[{id:`central`,name:`Центр`,value:64},{id:`north-west`,name:`Северо-Запад`,value:58},{id:`south`,name:`Юг`,value:42}]}}):(0,D.jsx)(m,{size:t,loadState:n,onRetry:i})}var E,D;function O(){return(O=e((()=>{p(),E=n(),D=r();try{T.displayName=`LoadStatesExample`,T.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ShareBarsCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/model/composition/types.ts`,name:`BaseCompositionCardProps`}],description:`S — 250 × 250 px, M — 510 × 250 px.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/model/composition/types.ts`,name:`BaseCompositionCardProps`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/ShareBarsCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var k;function A(){return(A=e((()=>{k=`import {
  ShareBarsCard,
  type ShareBarsCardProps,
} from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<ShareBarsCardProps, 'size'>;

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 'm',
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
    return <ShareBarsCard size={size} loadState={loadState} onRetry={retry} />;
  }

  return (
    <ShareBarsCard
      size={size}
      data={{
        title: 'Заказы по регионам',
        unit: 'шт.',
        items: [
          { id: 'central', name: 'Центр', value: 64 },
          { id: 'north-west', name: 'Северо-Запад', value: 58 },
          { id: 'south', name: 'Юг', value: 42 },
        ],
      }}
    />
  );
}
`;try{LoadStatesExample.displayName=`LoadStatesExample`,LoadStatesExample.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ShareBarsCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/model/composition/types.ts`,name:`BaseCompositionCardProps`}],description:`S — 250 × 250 px, M — 510 × 250 px.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/model/composition/types.ts`,name:`BaseCompositionCardProps`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/ShareBarsCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var j=t({LoadStates:()=>W,Playground:()=>z,Sizes:()=>V,Variants:()=>U,__namedExportsOrder:()=>G,default:()=>L});function M({scenario:e=`expenses`,periodSelect:t=!0,pinFirst:n,size:r,shareDigits:i,valueDigits:a,maxParts:o,accent:s}){return{scenario:e,periodSelect:t,props:{size:r,shareDigits:i,valueDigits:a,maxParts:o,accent:s,initialSelection:n?`first`:void 0}}}function N(e){let{scenario:t,periodSelect:n,props:r}=M(e),{data:i,periodLabel:a,headerSelect:s}=h(_[t],n);return(0,P.jsx)(m,{...r,data:{...i,period:a},periodLabel:a,headerSelect:s,action:{label:`Подробнее`,onClick:o}},`${t}:${r.initialSelection??``}`)}var P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{a(),p(),l(),f(),s(),g(),b(),C(),O(),A(),P=r(),F=[{label:`S — 250 × 250 px`,versions:_.expenses,props:{size:`s`}},{label:`M — 510 × 250 px`,versions:_.expenses,props:{size:`m`}}],I=[{label:`Начальный выбор первой категории`,versions:_.expenses,props:{size:`s`,initialSelection:`first`,maxParts:4}},{label:`Сравнение с предыдущим периодом`,versions:_.support,props:{size:`m`,shareDigits:1}},{label:`Пустой набор данных`,versions:[{id:`2026-12`,label:`Декабрь`,data:{title:`Обращения`,unit:`шт.`,items:[]}}],props:{size:`s`}}],L={title:`Графики/ShareBarsCard`,component:m,tags:[`!autodocs`],parameters:{controls:{disable:!0}}},R={...y,pinFirst:{name:`Закрепить первую категорию`,control:`boolean`,description:`Показывает initialSelection="first" при первом рендере.`}},z={name:`Песочница`,args:{data:v,scenario:`expenses`,periodSelect:!0,pinFirst:!1,size:`s`,shareDigits:0,maxParts:5},argTypes:R,parameters:{controls:{disable:!1,include:Object.values(R).map(({name:e})=>e)},docs:{source:{type:`dynamic`,transform:(e,{args:t})=>{let{scenario:n,periodSelect:r,props:i}=M(t);return w(`ShareBarsCard`,n,r,i)}}}},render:N},B=S(`ShareBarsCard`,F),V={name:`Размеры`,...i({code:B}),render:()=>(0,P.jsx)(x,{card:m,examples:F})},H=S(`ShareBarsCard`,I),U={name:`Варианты`,...i({code:H}),render:()=>(0,P.jsx)(x,{card:m,examples:I})},W={name:`Загрузка и ошибка`,...u(k),render:()=>(0,P.jsx)(d,{example:T,controls:[c([`m`,`s`])]})},G=[`Playground`,`Sizes`,`Variants`,`LoadStates`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    pinFirst: false,
    size: 's',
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
          return compositionPlaygroundSource('ShareBarsCard', scenario, periodSelect, props);
        }
      }
    }
  },
  render: ShareBarsPlayground
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: sizesCode
  }),
  render: () => <CompositionShowcase card={ShareBarsCard} examples={sizes} />
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: variantsCode
  }),
  render: () => <CompositionShowcase card={ShareBarsCard} examples={variants} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's'])]} />
}`,...W.parameters?.docs?.source}}}})))()}export{j as n,K as r,z as t};