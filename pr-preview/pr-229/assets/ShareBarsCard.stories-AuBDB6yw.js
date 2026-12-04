import{r as h,b as n}from"./react-UEdzNlUe.js";import{s as N}from"./storySourceDoc-DI6d-aYW.js";import{S as i}from"./ShareBarsCard-Df0iNFbj.js";import{L as A,p as O,l as F}from"./loadStatesSourceDoc-CyzXNiWM.js";import{s as R}from"./showTemplateAction-B8OYOps7.js";import{a as q,e as M,u as $,c as p}from"./compositionData-JImkjIvX.js";import{C as E}from"./CompositionShowcase-BF7_D64Z.js";import{c as I,a as D}from"./compositionSource-DZFVQfiZ.js";function S({initialLoadState:e="loading",size:a="m"}){const[s,r]=h.useState(e),o=h.useCallback(async()=>{r("loading"),await new Promise(t=>{window.setTimeout(t,1200)}),r("ready")},[]);return s!=="ready"?n.jsxDEV(i,{size:a,loadState:s,onRetry:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ShareBarsCard/examples/LoadStates.tsx",lineNumber:29,columnNumber:12},this):n.jsxDEV(i,{size:a,data:{title:"Заказы по регионам",unit:"шт.",items:[{id:"central",name:"Центр",value:64},{id:"north-west",name:"Северо-Запад",value:58},{id:"south",name:"Юг",value:42}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ShareBarsCard/examples/LoadStates.tsx",lineNumber:33,columnNumber:5},this)}try{S.displayName="LoadStatesExample",S.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"ShareBarsCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const G=`import {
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
`;function _({scenario:e="expenses",periodSelect:a=!0,pinFirst:s,size:r,shareDigits:o,valueDigits:t,maxParts:m,accent:V}){return{scenario:e,periodSelect:a,props:{size:r,shareDigits:o,valueDigits:t,maxParts:m,accent:V,initialSelection:s?"first":void 0}}}function H(e){const{scenario:a,periodSelect:s,props:r}=_(e),{data:o,periodLabel:t,headerSelect:m}=$(p[a],s);return n.jsxDEV(i,{...r,data:{...o,period:t},periodLabel:t,headerSelect:m,action:{label:"Подробнее",onClick:R}},`${a}:${r.initialSelection??""}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ShareBarsCard/ShareBarsCard.stories.tsx",lineNumber:76,columnNumber:5},this)}const j=[{label:"S — 250 × 250 px",versions:p.expenses,props:{size:"s"}},{label:"M — 510 × 250 px",versions:p.expenses,props:{size:"m"}}],T=[{label:"Начальный выбор первой категории",versions:p.expenses,props:{size:"s",initialSelection:"first",maxParts:4}},{label:"Сравнение с предыдущим периодом",versions:p.support,props:{size:"m",shareDigits:1}},{label:"Пустой набор данных",versions:[{id:"2026-12",label:"Декабрь",data:{title:"Обращения",unit:"шт.",items:[]}}],props:{size:"s"}}],J={title:"Графики/Аналитические шаблоны/Состав целого/Полосы долей (ShareBarsCard)",component:i,tags:["!autodocs"],parameters:{controls:{disable:!0}}},C={...q,pinFirst:{name:"Закрепить первую категорию",control:"boolean",description:'Показывает initialSelection="first" при первом рендере.'}},d={name:"Песочница",args:{data:M,scenario:"expenses",periodSelect:!0,pinFirst:!1,size:"s",shareDigits:0,maxParts:5},argTypes:C,parameters:{controls:{disable:!1,include:Object.values(C).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,{args:a})=>{const{scenario:s,periodSelect:r,props:o}=_(a);return I("ShareBarsCard",s,r,o)}}}},render:H},K=D("ShareBarsCard",j),u={name:"Размеры",...N({code:K}),render:()=>n.jsxDEV(E,{card:i,examples:j,totalPeriod:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ShareBarsCard/ShareBarsCard.stories.tsx",lineNumber:190,columnNumber:5},void 0)},Q=D("ShareBarsCard",T),l={name:"Варианты",...N({code:Q}),render:()=>n.jsxDEV(E,{card:i,examples:T,totalPeriod:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ShareBarsCard/ShareBarsCard.stories.tsx",lineNumber:200,columnNumber:5},void 0)},c={name:"Загрузка и ошибка",...F(G),render:()=>n.jsxDEV(A,{example:S,controls:[O(["m","s"])]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/ShareBarsCard/ShareBarsCard.stories.tsx",lineNumber:208,columnNumber:5},void 0)};var y,f,x;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(x=(f=d.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var g,b,v;u.parameters={...u.parameters,docs:{...(g=u.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: sizesCode
  }),
  render: () => <CompositionShowcase card={ShareBarsCard} examples={sizes} totalPeriod />
}`,...(v=(b=u.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var B,L,P;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: variantsCode
  }),
  render: () => <CompositionShowcase card={ShareBarsCard} examples={variants} totalPeriod />
}`,...(P=(L=l.parameters)==null?void 0:L.docs)==null?void 0:P.source}}};var k,w,z;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's'])]} />
}`,...(z=(w=c.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};const U=["Playground","Sizes","Variants","LoadStates"],te=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:c,Playground:d,Sizes:u,Variants:l,__namedExportsOrder:U,default:J},Symbol.toStringTag,{value:"Module"}));export{d as P,te as S};
