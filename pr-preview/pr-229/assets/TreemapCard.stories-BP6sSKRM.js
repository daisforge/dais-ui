import{b as s,r as c}from"./react-UEdzNlUe.js";import{s as L}from"./storySourceDoc-DI6d-aYW.js";import{T as l}from"./TreemapCard-8O9WARDW.js";import{L as N}from"./LoadStatePreviews-Bvgrc_ya.js";import{s as _}from"./showTemplateAction-Blx6AnqX.js";import{a as t,e as D,u as j,c as A}from"./compositionData-UNeh6XU3.js";import{c as R}from"./compositionSource-BhEj4unj.js";import"./Switch-iwJiQNeE.js";import"./Table-jQ9G6fra.js";const V={title:"Расходы по статьям",unit:"млн ₽",previousTotal:364,comparisonLabel:"к 2025 году",items:[{id:"payroll",name:"Оплата труда",value:179},{id:"it",name:"ИТ",value:90},{id:"rent",name:"Аренда",value:50},{id:"marketing",name:"Маркетинг",value:48},{id:"training",name:"Обучение",value:12},{id:"telecom",name:"Связь",value:9}]};function O(){return s.jsxDEV(l,{data:V,periodLabel:"за 2026 год"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/examples/Expenses.tsx",lineNumber:19,columnNumber:10},this)}const F=`import { type CompositionCardData, TreemapCard } from '@daisforge/ui';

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
`;function m({initialLoadState:e="loading"}){const[a,r]=c.useState(e),o=c.useCallback(async()=>{r("loading"),await new Promise(n=>{window.setTimeout(n,1200)}),r("ready")},[]);return a!=="ready"?s.jsxDEV(l,{loadState:a,onRetry:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/examples/LoadStates.tsx",lineNumber:22,columnNumber:12},this):s.jsxDEV(l,{data:{title:"Обращения по каналам",unit:"шт.",items:[{id:"chat",name:"Чат",value:540},{id:"phone",name:"Телефон",value:300},{id:"email",name:"Почта",value:180},{id:"portal",name:"Портал",value:120}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/examples/LoadStates.tsx",lineNumber:26,columnNumber:5},this)}try{m.displayName="LoadStatesExample",m.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const G=`import { type ChartCardLoadState, TreemapCard } from '@daisforge/ui';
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
`;function E({scenario:e="expenses",periodSelect:a=!0,digits:r,valueDigits:o,maxParts:n,pinFirst:k,cardRadius:P,accent:w,cardGlow:h}){return{scenario:e,periodSelect:a,props:{digits:r,valueDigits:o,maxParts:n,initialSelection:k?"first":void 0,cardRadius:P,accent:w,cardGlow:h}}}function $(e){const{scenario:a,periodSelect:r,props:o}=E(e),n=j(A[a],r);return s.jsxDEV(l,{...o,...n,action:{label:"Подробнее",onClick:_}},`${a}:${o.initialSelection??""}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/TreemapCard.stories.tsx",lineNumber:67,columnNumber:5},this)}const q={title:"Графики/Аналитические шаблоны/Состав целого/Мозаика (TreemapCard)",component:l,tags:["!autodocs"],parameters:{controls:{disable:!0}}},p={scenario:t.scenario,periodSelect:t.periodSelect,digits:t.digits,valueDigits:t.valueDigits,maxParts:t.maxParts,cardRadius:t.cardRadius,accent:t.accent,cardGlow:t.cardGlow,pinFirst:{name:"Закрепить первую категорию",description:'Показывает initialSelection="first" при первом рендере.',control:"boolean"}},i={name:"Песочница",args:{data:D,scenario:"expenses",periodSelect:!0,pinFirst:!1,digits:0,maxParts:5,cardRadius:20,cardGlow:.35},argTypes:p,parameters:{controls:{disable:!1,include:Object.values(p).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,{args:a})=>{const{scenario:r,periodSelect:o,props:n}=E(a);return R("TreemapCard",r,o,n)}}}},render:$},d={name:"Структура расходов",...L({code:F,type:"code"}),render:()=>s.jsxDEV(O,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/TreemapCard.stories.tsx",lineNumber:142,columnNumber:17},void 0)},u={name:"Загрузка и ошибка",...L({code:G,type:"code"}),render:()=>s.jsxDEV(N,{example:m,controls:[]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TreemapCard/TreemapCard.stories.tsx",lineNumber:148,columnNumber:17},void 0)};var S,y,g;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    pinFirst: false,
    digits: 0,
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
}`,...(g=(y=i.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var x,f,C;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Структура расходов',
  ...storySourceDoc({
    code: expensesCode,
    type: 'code'
  }),
  render: () => <ExpensesExample />
}`,...(C=(f=d.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var v,b,T;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...storySourceDoc({
    code: loadStatesCode,
    type: 'code'
  }),
  render: () => <LoadStatePreviews example={LoadStatesExample} controls={[]} />
}`,...(T=(b=u.parameters)==null?void 0:b.docs)==null?void 0:T.source}}};const z=["Playground","Expenses","LoadStates"],Y=Object.freeze(Object.defineProperty({__proto__:null,Expenses:d,LoadStates:u,Playground:i,__namedExportsOrder:z,default:q},Symbol.toStringTag,{value:"Module"}));export{i as P,Y as T};
