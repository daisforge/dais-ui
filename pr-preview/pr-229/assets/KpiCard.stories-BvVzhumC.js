import{r as k,b as n}from"./react-UEdzNlUe.js";import{a as ye,c as ge,b as w,s as Se}from"./showTemplateAction-B8OYOps7.js";import{s as ve}from"./storySourceDoc-DI6d-aYW.js";import{w as fe,e as P}from"./index-Dgmteq0e.js";import{K as f}from"./KpiCard-Bs11tZT8.js";import{L as xe,p as Ce,l as he}from"./loadStatesSourceDoc-CyzXNiWM.js";import{g as ie,k as ke}from"./demo-data-Dm50UcvP.js";const Ee={number:{},comparison:{compare:{base:88,label:"к прошлой неделе"},noChart:"bars"},sparkline:{series:[{label:"10 ноя",value:85},{label:"17 ноя",value:88},{label:"24 ноя",value:92}]},plan:{plan:100,expected:.9}};function E({initialLoadState:e="loading",size:a="s",layout:t="comparison"}){const[r,s]=k.useState(e),o=k.useCallback(async()=>{s("loading"),await new Promise(u=>{window.setTimeout(u,1200)}),s("ready")},[]),i={...Ee[t],title:"Доля выполненных заявок",size:a};return r!=="ready"?n.jsxDEV(f,{...i,loadState:r,onRetry:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/examples/LoadStates.tsx",lineNumber:49,columnNumber:12},this):n.jsxDEV(f,{...i,value:92,unit:"%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/examples/LoadStates.tsx",lineNumber:52,columnNumber:10},this)}try{E.displayName="LoadStatesExample",E.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:"KpiCardProps"}},layout:{defaultValue:{value:"comparison"},description:"",name:"layout",required:!1,type:{name:"enum",value:[{value:'"number"'},{value:'"comparison"'},{value:'"sparkline"'},{value:'"plan"'}]}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const we=`import {
  KpiCard,
  type KpiCardProps,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

const layouts = {
  number: {},
  comparison: {
    compare: { base: 88, label: 'к прошлой неделе' },
    noChart: 'bars',
  },
  sparkline: {
    series: [
      { label: '10 ноя', value: 85 },
      { label: '17 ноя', value: 88 },
      { label: '24 ноя', value: 92 },
    ],
  },
  plan: { plan: 100, expected: 0.9 },
} satisfies Record<string, Partial<KpiCardProps>>;

export type LoadStatesExampleOptions = Pick<KpiCardProps, 'size'> & {
  layout: keyof typeof layouts;
};

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 's',
  layout = 'comparison',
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

  const props = { ...layouts[layout], title: 'Доля выполненных заявок', size };
  if (loadState !== 'ready') {
    return <KpiCard {...props} loadState={loadState} onRetry={retry} />;
  }

  return <KpiCard {...props} value={92} unit="%" />;
}
`,L=["number","delta","spark","progress"],ue=["xs","s"],le={openDetails:!0,showPeriodSelect:!0},pe={number:"Одно число",delta:"Изменение показателя",spark:"Показатель с мини-графиком",progress:"Выполнение плана"},l={title:"Графики/Аналитические шаблоны/Показатели KPI (KpiCard)",component:f,tags:["!autodocs"],args:{variant:"number",dataset:"original",size:"s",numberLayout:"plain",comparisonLayout:"plain",sparkShape:"line",showValue:!0,showExpected:!0,...le},argTypes:{variant:{name:"Вариант",options:L,control:{type:"select",labels:pe}},dataset:{name:"Данные",options:["original","alternate"],control:{type:"inline-radio",labels:{original:"Финансы и численность",alternate:"ИТ и поддержка"}}},size:{name:"Размер",options:ue,control:{type:"inline-radio",labels:{xs:"XS",s:"S"}}},numberLayout:{name:"Число в S",options:["plain","big"],control:{type:"inline-radio",labels:{plain:"Обычное",big:"Крупное"}}},comparisonLayout:{name:"Сравнение в S",options:["plain","bars","delta"],control:{type:"inline-radio",labels:{plain:"Изменение в подписи",bars:"Две полосы",delta:"Крупная разница"}}},sparkShape:{name:"Мини-график в XS",options:["line","dots","columns"],control:{type:"inline-radio",labels:{line:"Линия",dots:"Точки",columns:"Столбики"}}},better:{name:"Благоприятное изменение",options:["up","down"],control:{type:"inline-radio",labels:{up:"Рост",down:"Снижение"}}},showValue:{name:"Есть значение",control:"boolean"},valueOverride:{name:"Значение показателя",description:"Пустое поле оставляет значение из выбранного набора.",control:"number",if:{arg:"showValue",truthy:!0}},plan:{name:"Плановое значение",description:"Пустое поле оставляет план из выбранного набора.",control:{type:"number",min:1}},showExpected:{name:"Отметка планового темпа",control:"boolean"},expected:{name:"Плановый темп",description:"Доля плана на отчётную дату от 0 до 1. Учитывается, когда включена отметка планового темпа. Пустое поле оставляет долю из выбранного набора.",control:{type:"number",min:0,max:1,step:.01}},accent:ge,valueDigits:ye,openDetails:{name:"Действие «Подробнее»",control:"boolean"},showPeriodSelect:{name:"Выбор периода в шапке",control:"boolean"}}};function Le(e,a=e.variant,t){const r=ie(a,t)[e.dataset],{size:s,sparkShape:o,accent:i}=e,u={...r,size:s,value:e.showValue?e.valueOverride??r.value:null,valueDigits:e.valueDigits??r.valueDigits,accent:i??r.accent};switch(a){case"delta":return{...u,noChart:e.comparisonLayout,better:e.better??r.better};case"spark":return{...u,sparkShape:o};case"progress":return{...u,better:e.better??r.better,plan:e.plan??r.plan,expected:e.showExpected?e.expected??r.expected:void 0};default:return{...u,noChart:e.numberLayout}}}function x(e,a=e.variant){function t(r){return{value:r,label:ke[r],props:Le(e,a,r)}}return[t("2026-11"),t("2026-10")]}function z(e){return ue.map(a=>x({...e,size:a}))}function A(e){return L.map(a=>x(e,a))}function Ke({periods:e,openDetails:a,showPeriodSelect:t}){const[r,s]=k.useState(e[0].value),o=t&&e.find(i=>i.value===r)||e[0];return n.jsxDEV(f,{...o.props,headerSelect:t?{label:"Период показателя",value:o.value,options:e.map(({label:i,value:u})=>({label:i,value:u})),onChange:s}:void 0,action:a?{label:"Подробнее",onClick:Se}:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:249,columnNumber:5},this)}function K({cards:e,labels:a,openDetails:t,showPeriodSelect:r}){const s=e.map((o,i)=>({label:a==null?void 0:a[i],periods:r?o:[o[0]]}));return`import { KpiCard, type KpiCardProps } from '@daisforge/ui';${r?`
import { useState } from 'react';`:""}

type Period = { value: string; label: string; props: KpiCardProps };
const cards: { label?: string; periods: [Period, ...Period[]] }[] = ${JSON.stringify(s,null,2)};

function KpiExample({ periods }: { periods: typeof cards[number]['periods'] }) {${r?`
  const [value, setValue] = useState(periods[0].value);
  const selection = periods.find((period) => period.value === value) ?? periods[0];`:`
  const [selection] = periods;`}
  return (
    <KpiCard
      {...selection.props}${r?`
      headerSelect={{
        label: 'Период показателя',
        value: selection.value,
        options: periods.map(({ label, value }) => ({ label, value })),
        onChange: setValue,
      }}`:""}${t?`
      action={{ label: 'Подробнее', onClick: () => window.alert('Нажата стрелка шаблона') }}`:""}
    />
  );
}

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 10 }}>
      {cards.map(({ label, periods }) => (
        <div key={periods[0].props.title + periods[0].props.size} style={{ maxWidth: '100%' }}>
          {label && <p>{label}</p>}
          <KpiExample periods={periods} />
        </div>
      ))}
    </div>
  );
}`}function D({cards:e,labels:a,openDetails:t,showPeriodSelect:r}){return n.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:10},children:e.map((s,o)=>n.jsxDEV("div",{style:{maxWidth:"100%"},children:[(a==null?void 0:a[o])&&n.jsxDEV("p",{children:a[o]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:353,columnNumber:31},this),n.jsxDEV(Ke,{periods:s,openDetails:t,showPeriodSelect:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:354,columnNumber:11},this)]},s[0].props.title+s[0].props.size,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:349,columnNumber:9},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:340,columnNumber:5},this)}function p(e,a){var t;return{...(t=l.argTypes)==null?void 0:t[e],if:{arg:"variant",eq:a}}}var T;const ce={numberLayout:p("numberLayout","number"),comparisonLayout:p("comparisonLayout","delta"),sparkShape:p("sparkShape","spark"),better:(T=l.argTypes)==null?void 0:T.better,plan:p("plan","progress"),showExpected:p("showExpected","progress"),expected:p("expected","progress")},N=ve({type:"dynamic"},"lastLevel"),de=["accent"],V=["numberLayout","comparisonLayout","sparkShape"],C=["openDetails","showPeriodSelect"],B=["XS","S"],_=L.map(e=>pe[e]);function me(e,a){return{parameters:{controls:{include:w(l.argTypes,e)},docs:{source:{...N,transform:(t,{args:r})=>K({...r,cards:[x(r,a)]})}}},render:t=>n.jsxDEV(D,{...t,cards:[x(t,a)]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:404,columnNumber:7},this)}}const be=["showValue","valueOverride","valueDigits"];function h(e,a){var s;const{original:t,alternate:r}=ie(e);return{...me(["dataset","size",...de,...be,...a,...C],e),args:{...le,variant:e},argTypes:{dataset:{...(s=l.argTypes)==null?void 0:s.dataset,control:{type:"inline-radio",labels:{original:t.title,alternate:r.title}}}}}}const c={name:"Одно число",...h("number",["numberLayout"])},d={name:"Изменение показателя",...h("delta",["comparisonLayout","better"])},m={name:"Показатель с мини-графиком",...h("spark",["sparkShape"])},b={name:"Выполнение плана",...h("progress",["better","plan","showExpected","expected"])},y={name:"Песочница",...me(["variant","dataset","size",...de,...V,...be,"better","plan","showExpected","expected",...C]),argTypes:ce,play:async({args:e,canvasElement:a})=>{const t=fe(a);e.showPeriodSelect&&await P(t.getByRole("combobox",{name:"Период показателя"})).toBeVisible(),e.openDetails&&await P(t.getByRole("button",{name:"Подробнее"})).toBeVisible()}},g={name:"Размеры",argTypes:ce,parameters:{controls:{include:w(l.argTypes,["variant","dataset",...V,...C])},docs:{source:{...N,transform:(e,{args:a})=>K({...a,cards:z(a),labels:B})}}},render:e=>n.jsxDEV(D,{...e,cards:z(e),labels:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:510,columnNumber:5},void 0)},S={name:"Варианты",parameters:{controls:{include:w(l.argTypes,["dataset","size",...V,"plan","showExpected","expected",...C])},docs:{source:{...N,transform:(e,{args:a})=>K({...a,cards:A(a),labels:_})}}},render:e=>n.jsxDEV(D,{...e,cards:A(e),labels:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:541,columnNumber:5},void 0)},v={name:"Загрузка и ошибка",...he(we),render:()=>n.jsxDEV(xe,{example:E,controls:[Ce(["s","xs"]),{label:"Содержимое",options:[{label:"Сравнение с базой",props:{layout:"comparison"}},{label:"Одно число",props:{layout:"number"}},{label:"Мини-график",props:{layout:"sparkline"}},{label:"Выполнение плана",props:{layout:"plan"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:553,columnNumber:5},void 0)};var j,O,F;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Одно число',
  ...variantStory('number', ['numberLayout'])
}`,...(F=(O=c.parameters)==null?void 0:O.docs)==null?void 0:F.source}}};var R,$,q;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Изменение показателя',
  ...variantStory('delta', ['comparisonLayout', 'better'])
}`,...(q=($=d.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var I,W,G;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Показатель с мини-графиком',
  ...variantStory('spark', ['sparkShape'])
}`,...(G=(W=m.parameters)==null?void 0:W.docs)==null?void 0:G.source}}};var X,J,M;b.parameters={...b.parameters,docs:{...(X=b.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Выполнение плана',
  ...variantStory('progress', ['better', 'plan', 'showExpected', 'expected'])
}`,...(M=(J=b.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var H,Q,U;y.parameters={...y.parameters,docs:{...(H=y.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Песочница',
  ...cardStory(['variant', 'dataset', 'size', ...visualArgs, ...layoutArgs, ...valueArgs, 'better', 'plan', 'showExpected', 'expected', ...actionArgs]),
  argTypes: selectionControls,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    if (args.showPeriodSelect) {
      await expect(canvas.getByRole('combobox', {
        name: 'Период показателя'
      })).toBeVisible();
    }
    if (args.openDetails) {
      await expect(canvas.getByRole('button', {
        name: 'Подробнее'
      })).toBeVisible();
    }
  }
}`,...(U=(Q=y.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var Y,Z,ee;g.parameters={...g.parameters,docs:{...(Y=g.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Размеры',
  argTypes: selectionControls,
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, ['variant', 'dataset', ...layoutArgs, ...actionArgs])
    },
    docs: {
      source: {
        ...sourceOptions,
        transform: (_source: string, {
          args
        }: {
          args: KpiStoryArgs;
        }) => getSource({
          ...args,
          cards: getSizes(args),
          labels: sizeLabels
        })
      }
    }
  },
  render: args => <KpiGallery {...args} cards={getSizes(args)} labels={sizeLabels} />
}`,...(ee=(Z=g.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,re,te;S.parameters={...S.parameters,docs:{...(ae=S.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Варианты',
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, ['dataset', 'size', ...layoutArgs, 'plan', 'showExpected', 'expected', ...actionArgs])
    },
    docs: {
      source: {
        ...sourceOptions,
        transform: (_source: string, {
          args
        }: {
          args: KpiStoryArgs;
        }) => getSource({
          ...args,
          cards: getVariants(args),
          labels: galleryVariantLabels
        })
      }
    }
  },
  render: args => <KpiGallery {...args} cards={getVariants(args)} labels={galleryVariantLabels} />
}`,...(te=(re=S.parameters)==null?void 0:re.docs)==null?void 0:te.source}}};var se,oe,ne;v.parameters={...v.parameters,docs:{...(se=v.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['s', 'xs']), {
    label: 'Содержимое',
    options: [{
      label: 'Сравнение с базой',
      props: {
        layout: 'comparison'
      }
    }, {
      label: 'Одно число',
      props: {
        layout: 'number'
      }
    }, {
      label: 'Мини-график',
      props: {
        layout: 'sparkline'
      }
    }, {
      label: 'Выполнение плана',
      props: {
        layout: 'plan'
      }
    }]
  }]} />
}`,...(ne=(oe=v.parameters)==null?void 0:oe.docs)==null?void 0:ne.source}}};const De=["Value","Delta","Spark","Progress","Playground","Sizes","Variants","LoadStates"],Te=Object.freeze(Object.defineProperty({__proto__:null,Delta:d,LoadStates:v,Playground:y,Progress:b,Sizes:g,Spark:m,Value:c,Variants:S,__namedExportsOrder:De,default:l},Symbol.toStringTag,{value:"Module"}));export{Te as K,v as L,y as P,g as S,S as V};
