import{r as y,j as n}from"./react-DYHuXpTF.js";import{s as E}from"./storySourceDoc-DI6d-aYW.js";import{S as i}from"./ShareBarsCard-DmTD96C4.js";import{L as F,p as V,l as R}from"./loadStatesSourceDoc-C4ZU0Agf.js";import{s as q}from"./showTemplateAction-CsdmAz_s.js";import{a as M,e as N,u as $,c as u}from"./compositionData-C3amJPhH.js";import{C as j}from"./CompositionShowcase-CFY9dP1x.js";import{c as I,a as D}from"./compositionSource-DDG87Ucz.js";function S({initialLoadState:e="loading",size:a="m"}){const[s,r]=y.useState(e),t=y.useCallback(async()=>{r("loading"),await new Promise(o=>{window.setTimeout(o,1200)}),r("ready")},[]);return s!=="ready"?n.jsx(i,{size:a,loadState:s,onRetry:t}):n.jsx(i,{size:a,data:{title:"Заказы по регионам",unit:"шт.",items:[{id:"central",name:"Центр",value:64},{id:"north-west",name:"Северо-Запад",value:58},{id:"south",name:"Юг",value:42}]}})}try{S.displayName="LoadStatesExample",S.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"ShareBarsCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const G=`import {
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
`;function T({scenario:e="expenses",periodSelect:a=!0,pinFirst:s,size:r,shareDigits:t,valueDigits:o,maxParts:m,accent:k}){return{scenario:e,periodSelect:a,props:{size:r,shareDigits:t,valueDigits:o,maxParts:m,accent:k,initialSelection:s?"first":void 0}}}function H(e){const{scenario:a,periodSelect:s,props:r}=T(e),{data:t,periodLabel:o,headerSelect:m}=$(u[a],s);return n.jsx(i,{...r,data:{...t,period:o},periodLabel:o,headerSelect:m,action:{label:"Подробнее",onClick:q}},`${a}:${r.initialSelection??""}`)}const A=[{label:"S — 250 × 250 px",versions:u.expenses,props:{size:"s"}},{label:"M — 510 × 250 px",versions:u.expenses,props:{size:"m"}}],O=[{label:"Начальный выбор первой категории",versions:u.expenses,props:{size:"s",initialSelection:"first",maxParts:4}},{label:"Сравнение с предыдущим периодом",versions:u.support,props:{size:"m",shareDigits:1}},{label:"Пустой набор данных",versions:[{id:"2026-12",label:"Декабрь",data:{title:"Обращения",unit:"шт.",items:[]}}],props:{size:"s"}}],J={title:"Графики/ShareBarsCard",component:i,tags:["!autodocs"],parameters:{controls:{disable:!0}}},C={...M,pinFirst:{name:"Закрепить первую категорию",control:"boolean",description:'Показывает initialSelection="first" при первом рендере.'}},d={name:"Песочница",args:{data:N,scenario:"expenses",periodSelect:!0,pinFirst:!1,size:"s",shareDigits:0,maxParts:5},argTypes:C,parameters:{controls:{disable:!1,include:Object.values(C).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,{args:a})=>{const{scenario:s,periodSelect:r,props:t}=T(a);return I("ShareBarsCard",s,r,t)}}}},render:H},K=D("ShareBarsCard",A),c={name:"Размеры",...E({code:K}),render:()=>n.jsx(j,{card:i,examples:A,totalPeriod:!0})},Q=D("ShareBarsCard",O),p={name:"Варианты",...E({code:Q}),render:()=>n.jsx(j,{card:i,examples:O,totalPeriod:!0})},l={name:"Загрузка и ошибка",...R(G),render:()=>n.jsx(F,{example:S,controls:[V(["m","s"])]})};var g,x,h;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(h=(x=d.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var f,P,v;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: sizesCode
  }),
  render: () => <CompositionShowcase card={ShareBarsCard} examples={sizes} totalPeriod />
}`,...(v=(P=c.parameters)==null?void 0:P.docs)==null?void 0:v.source}}};var L,z,b;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: variantsCode
  }),
  render: () => <CompositionShowcase card={ShareBarsCard} examples={variants} totalPeriod />
}`,...(b=(z=p.parameters)==null?void 0:z.docs)==null?void 0:b.source}}};var B,w,_;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's'])]} />
}`,...(_=(w=l.parameters)==null?void 0:w.docs)==null?void 0:_.source}}};const U=["Playground","Sizes","Variants","LoadStates"],oe=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:l,Playground:d,Sizes:c,Variants:p,__namedExportsOrder:U,default:J},Symbol.toStringTag,{value:"Module"}));export{d as P,oe as S};
