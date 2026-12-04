import{r as k,b as n}from"./react-UEdzNlUe.js";import{b as we,c as ke,a as Ee,d as L,s as Le}from"./showTemplateAction-msSe35X6.js";import{s as Ke}from"./storySourceDoc-DI6d-aYW.js";import{w as De,e as z}from"./index-Dgmteq0e.js";import{K as v}from"./KpiCard-Cp2KFCEj.js";import{L as Ne,p as Ve,l as Pe}from"./loadStatesSourceDoc-DYxqwbr-.js";import{g as ie,k as ze}from"./demo-data-hyzJAfJX.js";const Ae={number:{},comparison:{compare:{base:88,label:"к прошлой неделе"},noChart:"bars"},sparkline:{series:[{label:"10 ноя",value:85},{label:"17 ноя",value:88},{label:"24 ноя",value:92}]},plan:{plan:100,expected:.9}};function E({initialLoadState:e="loading",size:a="s",layout:o="comparison"}){const[r,t]=k.useState(e),s=k.useCallback(async()=>{t("loading"),await new Promise(p=>{window.setTimeout(p,1200)}),t("ready")},[]),i={...Ae[o],title:"Доля выполненных заявок",size:a};return r!=="ready"?n.jsxDEV(v,{...i,loadState:r,onRetry:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/examples/LoadStates.tsx",lineNumber:49,columnNumber:12},this):n.jsxDEV(v,{...i,value:92,unit:"%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/examples/LoadStates.tsx",lineNumber:52,columnNumber:10},this)}try{E.displayName="LoadStatesExample",E.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:"KpiCardProps"}},layout:{defaultValue:{value:"comparison"},description:"",name:"layout",required:!1,type:{name:"enum",value:[{value:'"number"'},{value:'"comparison"'},{value:'"sparkline"'},{value:'"plan"'}]}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Ge=`import {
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
`,K=["number","delta","spark","progress"],ue=["xs","s"],le={openDetails:!0,showPeriodSelect:!0},pe={number:"Одно число",delta:"Изменение показателя",spark:"Показатель с мини-графиком",progress:"Выполнение плана"},l={title:"Графики/Аналитические шаблоны/Показатели KPI (KpiCard)",component:v,tags:["!autodocs"],args:{variant:"number",dataset:"original",size:"s",numberLayout:"plain",comparisonLayout:"plain",sparkShape:"line",showValue:!0,showExpected:!0,...le},argTypes:{variant:{name:"Вариант",options:K,control:{type:"select",labels:pe}},dataset:{name:"Данные",options:["original","alternate"],control:{type:"inline-radio",labels:{original:"Финансы и численность",alternate:"ИТ и поддержка"}}},size:{name:"Размер",options:ue,control:{type:"inline-radio",labels:{xs:"XS",s:"S"}}},numberLayout:{name:"Число в S",options:["plain","big"],control:{type:"inline-radio",labels:{plain:"Обычное",big:"Крупное"}}},comparisonLayout:{name:"Сравнение в S",options:["plain","bars","delta"],control:{type:"inline-radio",labels:{plain:"Изменение в подписи",bars:"Две полосы",delta:"Крупная разница"}}},sparkShape:{name:"Мини-график в XS",options:["line","dots","columns"],control:{type:"inline-radio",labels:{line:"Линия",dots:"Точки",columns:"Столбики"}}},better:{name:"Благоприятное изменение",options:["up","down"],control:{type:"inline-radio",labels:{up:"Рост",down:"Снижение"}}},showValue:{name:"Есть значение",control:"boolean"},valueOverride:{name:"Значение показателя",description:"Пустое поле оставляет значение из выбранного набора.",control:"number",if:{arg:"showValue",truthy:!0}},plan:{name:"Плановое значение",description:"Пустое поле оставляет план из выбранного набора.",control:{type:"number",min:1}},showExpected:{name:"Отметка планового темпа",control:"boolean"},expected:{name:"Плановый темп",description:"Доля плана на отчётную дату от 0 до 1. Учитывается, когда включена отметка планового темпа. Пустое поле оставляет долю из выбранного набора.",control:{type:"number",min:0,max:1,step:.01}},width:{name:"Ширина, px",control:{type:"range",min:220,max:400,step:10}},cardRadius:{name:"Скругление, px",control:{type:"range",min:0,max:32,step:1}},accent:Ee,toneColor:{name:"Акцент по результату",control:"boolean"},cardGlow:ke,chartGlow:{name:"Свечение графика",control:{type:"range",min:0,max:1,step:.05}},buttonGlow:{name:"Свечение кнопки в S",control:{type:"range",min:0,max:1,step:.05}},pointGlow:{name:"Свечение точки в S",control:{type:"range",min:0,max:1,step:.05}},fill:{name:"Заливка под линией",control:{type:"range",min:0,max:1,step:.05}},motion:{name:"Анимация",control:"boolean"},valueDigits:we,openDetails:{name:"Действие «Подробнее»",control:"boolean"},showPeriodSelect:{name:"Выбор периода в шапке",control:"boolean"}}};function Be(e,a=e.variant,o){const r=ie(a,o)[e.dataset],{size:t,cardRadius:s,width:i,chartGlow:p,cardGlow:ye,buttonGlow:ge,pointGlow:Se,fill:fe,sparkShape:xe,accent:ve,toneColor:Ce,motion:he}=e,x={...r,size:t,value:e.showValue?e.valueOverride??r.value:null,valueDigits:e.valueDigits??r.valueDigits,cardRadius:s,width:i,chartGlow:p,cardGlow:ye,buttonGlow:ge,accent:ve??r.accent,toneColor:Ce??r.toneColor,motion:he};switch(a){case"delta":return{...x,noChart:e.comparisonLayout,better:e.better??r.better};case"spark":return{...x,sparkShape:xe,fill:fe,pointGlow:Se};case"progress":return{...x,plan:e.plan??r.plan,expected:e.showExpected?e.expected??r.expected:void 0};default:return{...x,noChart:e.numberLayout}}}function C(e,a=e.variant){function o(r){return{value:r,label:ze[r],props:Be(e,a,r)}}return[o("2026-11"),o("2026-10")]}function A(e){return ue.map(a=>C({...e,size:a}))}function G(e){return K.map(a=>C(e,a))}function _e({periods:e,openDetails:a,showPeriodSelect:o}){const[r,t]=k.useState(e[0].value),s=o&&e.find(i=>i.value===r)||e[0];return n.jsxDEV(v,{...s.props,headerSelect:o?{label:"Период показателя",value:s.value,options:e.map(({label:i,value:p})=>({label:i,value:p})),onChange:t}:void 0,action:a?{label:"Подробнее",onClick:Le}:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:307,columnNumber:5},this)}function D({cards:e,labels:a,openDetails:o,showPeriodSelect:r}){const t=e.map((s,i)=>({label:a==null?void 0:a[i],periods:r?s:[s[0]]}));return`import { KpiCard, type KpiCardProps } from '@daisforge/ui';${r?`
import { useState } from 'react';`:""}

type Period = { value: string; label: string; props: KpiCardProps };
const cards: { label?: string; periods: [Period, ...Period[]] }[] = ${JSON.stringify(t,null,2)};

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
      }}`:""}${o?`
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
}`}function N({cards:e,labels:a,openDetails:o,showPeriodSelect:r}){return n.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:10},children:e.map((t,s)=>n.jsxDEV("div",{style:{maxWidth:"100%"},children:[(a==null?void 0:a[s])&&n.jsxDEV("p",{children:a[s]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:411,columnNumber:31},this),n.jsxDEV(_e,{periods:t,openDetails:o,showPeriodSelect:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:412,columnNumber:11},this)]},t[0].props.title+t[0].props.size,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:407,columnNumber:9},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:398,columnNumber:5},this)}function u(e,a){var o;return{...(o=l.argTypes)==null?void 0:o[e],if:{arg:"variant",eq:a}}}const ce={numberLayout:u("numberLayout","number"),comparisonLayout:u("comparisonLayout","delta"),sparkShape:u("sparkShape","spark"),fill:u("fill","spark"),pointGlow:u("pointGlow","spark"),better:u("better","delta"),plan:u("plan","progress"),showExpected:u("showExpected","progress"),expected:u("expected","progress")},V=Ke({type:"dynamic"},"lastLevel"),de=["width","cardRadius","accent","toneColor","chartGlow","cardGlow","buttonGlow","motion"],P=["numberLayout","comparisonLayout","sparkShape","fill","pointGlow"],h=["openDetails","showPeriodSelect"],B=["XS","S"],_=K.map(e=>pe[e]);function me(e,a){return{parameters:{controls:{include:L(l.argTypes,e)},docs:{source:{...V,transform:(o,{args:r})=>D({...r,cards:[C(r,a)]})}}},render:o=>n.jsxDEV(N,{...o,cards:[C(o,a)]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:479,columnNumber:7},this)}}const be=["showValue","valueOverride","valueDigits"];function w(e,a){var t;const{original:o,alternate:r}=ie(e);return{...me(["dataset","size",...de,...be,...a,...h],e),args:{...le,variant:e},argTypes:{dataset:{...(t=l.argTypes)==null?void 0:t.dataset,control:{type:"inline-radio",labels:{original:o.title,alternate:r.title}}}}}}const c={name:"Одно число",...w("number",["numberLayout"])},d={name:"Изменение показателя",...w("delta",["comparisonLayout","better"])},m={name:"Показатель с мини-графиком",...w("spark",["sparkShape","fill","pointGlow"])},b={name:"Выполнение плана",...w("progress",["plan","showExpected","expected"])},y={name:"Песочница",args:{cardGlow:.35},...me(["variant","dataset","size",...de,...P,...be,"better","plan","showExpected","expected",...h]),argTypes:ce,play:async({args:e,canvasElement:a})=>{const o=De(a);e.showPeriodSelect&&await z(o.getByRole("combobox",{name:"Период показателя"})).toBeVisible(),e.openDetails&&await z(o.getByRole("button",{name:"Подробнее"})).toBeVisible()}},g={name:"Размеры",argTypes:ce,parameters:{controls:{include:L(l.argTypes,["variant","dataset",...P,...h])},docs:{source:{...V,transform:(e,{args:a})=>D({...a,cards:A(a),labels:B})}}},render:e=>n.jsxDEV(N,{...e,cards:A(e),labels:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:586,columnNumber:5},void 0)},S={name:"Варианты",parameters:{controls:{include:L(l.argTypes,["dataset","size",...P,"plan","showExpected","expected",...h])},docs:{source:{...V,transform:(e,{args:a})=>D({...a,cards:G(a),labels:_})}}},render:e=>n.jsxDEV(N,{...e,cards:G(e),labels:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:617,columnNumber:5},void 0)},f={name:"Загрузка и ошибка",...Pe(Ge),render:()=>n.jsxDEV(Ne,{example:E,controls:[Ve(["s","xs"]),{label:"Содержимое",options:[{label:"Сравнение с базой",props:{layout:"comparison"}},{label:"Одно число",props:{layout:"number"}},{label:"Мини-график",props:{layout:"sparkline"}},{label:"Выполнение плана",props:{layout:"plan"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:629,columnNumber:5},void 0)};var T,j,O;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Одно число',
  ...variantStory('number', ['numberLayout'])
}`,...(O=(j=c.parameters)==null?void 0:j.docs)==null?void 0:O.source}}};var F,R,$;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Изменение показателя',
  ...variantStory('delta', ['comparisonLayout', 'better'])
}`,...($=(R=d.parameters)==null?void 0:R.docs)==null?void 0:$.source}}};var q,I,W;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Показатель с мини-графиком',
  ...variantStory('spark', ['sparkShape', 'fill', 'pointGlow'])
}`,...(W=(I=m.parameters)==null?void 0:I.docs)==null?void 0:W.source}}};var X,J,M;b.parameters={...b.parameters,docs:{...(X=b.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Выполнение плана',
  ...variantStory('progress', ['plan', 'showExpected', 'expected'])
}`,...(M=(J=b.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var H,Q,U;y.parameters={...y.parameters,docs:{...(H=y.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Песочница',
  args: {
    cardGlow: 0.35
  },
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
}`,...(ee=(Z=g.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,re,oe;S.parameters={...S.parameters,docs:{...(ae=S.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(oe=(re=S.parameters)==null?void 0:re.docs)==null?void 0:oe.source}}};var te,se,ne;f.parameters={...f.parameters,docs:{...(te=f.parameters)==null?void 0:te.docs,source:{originalSource:`{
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
}`,...(ne=(se=f.parameters)==null?void 0:se.docs)==null?void 0:ne.source}}};const Te=["Value","Delta","Spark","Progress","Playground","Sizes","Variants","LoadStates"],We=Object.freeze(Object.defineProperty({__proto__:null,Delta:d,LoadStates:f,Playground:y,Progress:b,Sizes:g,Spark:m,Value:c,Variants:S,__namedExportsOrder:Te,default:l},Symbol.toStringTag,{value:"Module"}));export{We as K,f as L,y as P,g as S,S as V};
