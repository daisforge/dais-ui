import{r as m,j as p}from"./react-DYHuXpTF.js";import{s as _}from"./storySourceDoc-DI6d-aYW.js";import{T as l}from"./TreemapCard-sG_VULjn.js";import{L as D,l as j}from"./loadStatesSourceDoc-Da6MyHSR.js";import{s as w}from"./showTemplateAction-CsdmAz_s.js";import{a as o,e as s,u as A,c as k}from"./compositionData-C3amJPhH.js";import{c as O}from"./compositionSource-DDG87Ucz.js";const F=`import { type CompositionCardData, TreemapCard } from '@daisforge/ui';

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
`;function c({initialLoadState:e="loading"}){const[a,t]=m.useState(e),n=m.useCallback(async()=>{t("loading"),await new Promise(r=>{window.setTimeout(r,1200)}),t("ready")},[]);return a!=="ready"?p.jsx(l,{loadState:a,onRetry:n}):p.jsx(l,{data:{title:"Обращения по каналам",unit:"шт.",items:[{id:"chat",name:"Чат",value:540},{id:"phone",name:"Телефон",value:300},{id:"email",name:"Почта",value:180},{id:"portal",name:"Портал",value:120}]}})}try{c.displayName="LoadStatesExample",c.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const R=`import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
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
`;function b({scenario:e="expenses",periodSelect:a=!0,shareDigits:t,valueDigits:n,maxParts:r,pinFirst:E,accent:h}){return{scenario:e,periodSelect:a,props:{shareDigits:t,valueDigits:n,maxParts:r,initialSelection:E?"first":void 0,accent:h}}}function N(e){const{scenario:a,periodSelect:t,props:n}=b(e),r=A(k[a],t);return p.jsx(l,{...n,...r,action:{label:"Подробнее",onClick:w}},`${a}:${n.initialSelection??""}`)}const $={title:"Графики/TreemapCard",component:l,tags:["!autodocs"],parameters:{controls:{disable:!0}}},S={scenario:o.scenario,periodSelect:o.periodSelect,shareDigits:o.shareDigits,valueDigits:o.valueDigits,maxParts:o.maxParts,accent:o.accent,pinFirst:{name:"Закрепить первую категорию",description:'Показывает initialSelection="first" при первом рендере.',control:"boolean"}},i={name:"Песочница",args:{data:s,scenario:"expenses",periodSelect:!0,pinFirst:!1,shareDigits:0,maxParts:5},argTypes:S,parameters:{controls:{disable:!1,include:Object.values(S).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,{args:a})=>{const{scenario:t,periodSelect:n,props:r}=b(a);return O("TreemapCard",t,n,r)}}}},render:N},d={name:"Структура расходов",..._({code:F,type:"code"}),render:()=>p.jsx(l,{data:{title:s.title,unit:s.unit,previousTotal:s.previousTotal,comparisonLabel:"к 2025 году",items:s.items.filter(({id:e})=>e!=="travel")},periodLabel:"за 2026 год"})},u={name:"Загрузка и ошибка",...j(R),render:()=>p.jsx(D,{example:c,controls:[]})};var y,g,x;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    pinFirst: false,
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
          return compositionPlaygroundSource('TreemapCard', scenario, periodSelect, props);
        }
      }
    }
  },
  render: TreemapPlayground
}`,...(x=(g=i.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var C,f,v;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(v=(f=d.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var T,L,P;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews example={LoadStatesExample} controls={[]} />
}`,...(P=(L=u.parameters)==null?void 0:L.docs)==null?void 0:P.source}}};const q=["Playground","Expenses","LoadStates"],K=Object.freeze(Object.defineProperty({__proto__:null,Expenses:d,LoadStates:u,Playground:i,__namedExportsOrder:q,default:$},Symbol.toStringTag,{value:"Module"}));export{i as P,K as T};
