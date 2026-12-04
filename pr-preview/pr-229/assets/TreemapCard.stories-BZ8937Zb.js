import{r as c,b as l}from"./react-UEdzNlUe.js";import{s as D}from"./storySourceDoc-DI6d-aYW.js";import{T as m}from"./TreemapCard-vozmuPiA.js";import{L as N,l as _}from"./loadStatesSourceDoc-Cav8ZTRR.js";import{s as j}from"./showTemplateAction-hFPcrXnU.js";import{a as n,e as s,u as A,c as R}from"./compositionData-DUcD_E1h.js";import{c as V}from"./compositionSource-msEER8Dc.js";const O=`import { type CompositionCardData, TreemapCard } from '@daisforge/ui';

const data: CompositionCardData = {
  title: 'Расходы по статьям',
  unit: 'млн ₽',
  previousTotal: 364,
  comparisonLabel: 'к 2025 году',
  items: [
    { id: 'payroll', name: 'Оплата труда', value: 179 },
    { id: 'it', name: 'ИТ', value: 90 },
    { id: 'rent', name: 'Аренда', value: 50 },
    { id: 'marketing', name: 'Маркетинг', value: 48 },
    { id: 'training', name: 'Обучение', value: 12 },
    { id: 'telecom', name: 'Связь', value: 9 },
  ],
};

export function ExpensesExample() {
  return <TreemapCard data={data} periodLabel="за 2026 год" />;
}
`;function p({initialLoadState:e="loading"}){const[a,r]=c.useState(e),t=c.useCallback(async()=>{r("loading"),await new Promise(o=>{window.setTimeout(o,1200)}),r("ready")},[]);return a!=="ready"?l.jsxDEV(m,{loadState:a,onRetry:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/examples/LoadStates.tsx",lineNumber:23,columnNumber:12},this):l.jsxDEV(m,{data:{title:"Обращения по каналам",unit:"шт.",items:[{id:"chat",name:"Чат",value:540},{id:"phone",name:"Телефон",value:300},{id:"email",name:"Почта",value:180},{id:"portal",name:"Портал",value:120}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/examples/LoadStates.tsx",lineNumber:27,columnNumber:5},this)}try{p.displayName="LoadStatesExample",p.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const F=`import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export function LoadStatesExample({
  initialLoadState = 'loading',
}: {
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
    return <TreemapCard loadState={loadState} onRetry={retry} />;
  }

  return (
    <TreemapCard
      data={{
        title: 'Обращения по каналам',
        unit: 'шт.',
        items: [
          { id: 'chat', name: 'Чат', value: 540 },
          { id: 'phone', name: 'Телефон', value: 300 },
          { id: 'email', name: 'Почта', value: 180 },
          { id: 'portal', name: 'Портал', value: 120 },
        ],
      }}
    />
  );
}
`;function h({scenario:e="expenses",periodSelect:a=!0,shareDigits:r,valueDigits:t,maxParts:o,pinFirst:E,cardRadius:k,accent:P,cardGlow:w}){return{scenario:e,periodSelect:a,props:{shareDigits:r,valueDigits:t,maxParts:o,initialSelection:E?"first":void 0,cardRadius:k,accent:P,cardGlow:w}}}function G(e){const{scenario:a,periodSelect:r,props:t}=h(e),o=A(R[a],r);return l.jsxDEV(m,{...t,...o,action:{label:"Подробнее",onClick:j}},`${a}:${t.initialSelection??""}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/TreemapCard.stories.tsx",lineNumber:67,columnNumber:5},this)}const $={title:"Графики/Аналитические шаблоны/Состав целого/Мозаика (TreemapCard)",component:m,tags:["!autodocs"],parameters:{controls:{disable:!0}}},S={scenario:n.scenario,periodSelect:n.periodSelect,shareDigits:n.shareDigits,valueDigits:n.valueDigits,maxParts:n.maxParts,cardRadius:n.cardRadius,accent:n.accent,cardGlow:n.cardGlow,pinFirst:{name:"Закрепить первую категорию",description:'Показывает initialSelection="first" при первом рендере.',control:"boolean"}},i={name:"Песочница",args:{data:s,scenario:"expenses",periodSelect:!0,pinFirst:!1,shareDigits:0,maxParts:5,cardRadius:20,cardGlow:.35},argTypes:S,parameters:{controls:{disable:!1,include:Object.values(S).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,{args:a})=>{const{scenario:r,periodSelect:t,props:o}=h(a);return V("TreemapCard",r,t,o)}}}},render:G},d={name:"Структура расходов",...D({code:O,type:"code"}),render:()=>l.jsxDEV(m,{data:{title:s.title,unit:s.unit,previousTotal:s.previousTotal,comparisonLabel:"к 2025 году",items:s.items.filter(({id:e})=>e!=="travel")},periodLabel:"за 2026 год"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/TreemapCard.stories.tsx",lineNumber:143,columnNumber:5},void 0)},u={name:"Загрузка и ошибка",..._(F),render:()=>l.jsxDEV(N,{example:p,controls:[]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/TreemapCard.stories.tsx",lineNumber:159,columnNumber:17},void 0)};var y,g,f;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    pinFirst: false,
    shareDigits: 0,
    maxParts: 5,
    cardRadius: 20,
    cardGlow: 0.35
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
          return compositionPlaygroundSource('TreemapCard', scenario, periodSelect, props);
        }
      }
    }
  },
  render: TreemapPlayground
}`,...(f=(g=i.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var x,C,T;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Структура расходов',
  ...storySourceDoc({
    code: expensesCode,
    type: 'code'
  }),
  render: () => <TreemapCard data={{
    title: expenses.title,
    unit: expenses.unit,
    previousTotal: expenses.previousTotal,
    comparisonLabel: 'к 2025 году',
    items: expenses.items.filter(({
      id
    }) => id !== 'travel')
  }} periodLabel="за 2026 год" />
}`,...(T=(C=d.parameters)==null?void 0:C.docs)==null?void 0:T.source}}};var v,b,L;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews example={LoadStatesExample} controls={[]} />
}`,...(L=(b=u.parameters)==null?void 0:b.docs)==null?void 0:L.source}}};const q=["Playground","Expenses","LoadStates"],U=Object.freeze(Object.defineProperty({__proto__:null,Expenses:d,LoadStates:u,Playground:i,__namedExportsOrder:q,default:$},Symbol.toStringTag,{value:"Module"}));export{i as P,U as T};
