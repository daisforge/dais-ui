import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./storySourceDoc-CZAtbknf.js";import{n as o,t as s}from"./showTemplateAction-CU99oQyr.js";import{i as c,n as l,r as u,t as d}from"./loadStatesSourceDoc-CYJWsHW_.js";import{n as f,t as p}from"./TreemapCard-DkNwVQLI.js";import{a as m,i as h,n as g,r as _,t as v}from"./compositionData-wgBfVILm.js";import{r as y,t as b}from"./compositionSource-DxMQyNnK.js";var x;function S(){return(S=e((()=>{x=`import { type CompositionCardData, TreemapCard } from '@daisforge/ui';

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
`})))()}function C({initialLoadState:e=`loading`}){let[t,n]=(0,w.useState)(e),r=(0,w.useCallback)(async()=>{n(`loading`),await new Promise(e=>{window.setTimeout(e,1200)}),n(`ready`)},[]);return t===`ready`?(0,T.jsx)(p,{data:{title:`Обращения по каналам`,unit:`шт.`,items:[{id:`chat`,name:`Чат`,value:540},{id:`phone`,name:`Телефон`,value:300},{id:`email`,name:`Почта`,value:180},{id:`portal`,name:`Портал`,value:120}]}}):(0,T.jsx)(p,{loadState:t,onRetry:r})}var w,T;function E(){return(E=e((()=>{f(),w=n(),T=r();try{C.displayName=`LoadStatesExample`,C.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/examples/LoadStates.tsx`,methods:[],props:{initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/TreemapCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var D;function O(){return(O=e((()=>{D=`import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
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
`;try{LoadStatesExample.displayName=`LoadStatesExample`,LoadStatesExample.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/examples/LoadStates.tsx`,methods:[],props:{initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/TreemapCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var k=t({Expenses:()=>I,LoadStates:()=>L,Playground:()=>F,__namedExportsOrder:()=>R,default:()=>N});function A({scenario:e=`expenses`,periodSelect:t=!0,shareDigits:n,valueDigits:r,maxParts:i,pinFirst:a,accent:o}){return{scenario:e,periodSelect:t,props:{shareDigits:n,valueDigits:r,maxParts:i,initialSelection:a?`first`:void 0,accent:o}}}function j(e){let{scenario:t,periodSelect:n,props:r}=A(e),i=m(g[t],n);return(0,M.jsx)(p,{...r,...i,action:{label:`Подробнее`,onClick:o}},`${t}:${r.initialSelection??``}`)}var M,N,P,F,I,L,R;function z(){return(z=e((()=>{a(),f(),c(),d(),s(),h(),y(),S(),E(),O(),M=r(),N={title:`Графики/TreemapCard`,component:p,tags:[`!autodocs`],parameters:{controls:{disable:!0}}},P={scenario:v.scenario,periodSelect:v.periodSelect,shareDigits:v.shareDigits,valueDigits:v.valueDigits,maxParts:v.maxParts,accent:v.accent,pinFirst:{name:`Закрепить первую категорию`,description:`Показывает initialSelection="first" при первом рендере.`,control:`boolean`}},F={name:`Песочница`,args:{data:_,scenario:`expenses`,periodSelect:!0,pinFirst:!1,shareDigits:0,maxParts:5},argTypes:P,parameters:{controls:{disable:!1,include:Object.values(P).map(({name:e})=>e)},docs:{source:{type:`dynamic`,transform:(e,{args:t})=>{let{scenario:n,periodSelect:r,props:i}=A(t);return b(`TreemapCard`,n,r,i)}}}},render:j},I={name:`Структура расходов`,...i({code:x,type:`code`}),render:()=>(0,M.jsx)(p,{data:{title:_.title,unit:_.unit,previousTotal:_.previousTotal,comparisonLabel:`к 2025 году`,items:_.items.filter(({id:e})=>e!==`travel`)},periodLabel:`за 2026 год`})},L={name:`Загрузка и ошибка`,...l(D),render:()=>(0,M.jsx)(u,{example:C,controls:[]})},R=[`Playground`,`Expenses`,`LoadStates`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews example={LoadStatesExample} controls={[]} />
}`,...L.parameters?.docs?.source}}}})))()}export{k as n,z as r,F as t};