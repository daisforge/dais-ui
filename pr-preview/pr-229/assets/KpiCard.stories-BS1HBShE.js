import{r as k,b as n}from"./react-UEdzNlUe.js";import{b as ke,c as Ee,a as Le,d as L,s as Ke}from"./showTemplateAction-Blx6AnqX.js";import{s as ie}from"./storySourceDoc-DI6d-aYW.js";import{w as De,e as z}from"./index-Dgmteq0e.js";import{K as v}from"./KpiCard-DGlcNa0W.js";import{L as Ne,p as Ve}from"./LoadStatePreviews-BfS5cMeD.js";import{g as ue,k as Pe}from"./demo-data-BLIJpKmI.js";import"./Switch-iwJiQNeE.js";import"./Table-BkT17Q2N.js";const ze={number:{},comparison:{compare:{base:88,label:"к прошлой неделе"},noChart:"bars"},sparkline:{series:[{label:"10 ноя",value:85},{label:"17 ноя",value:88},{label:"24 ноя",value:92}]},plan:{plan:100,expected:.9}};function E({initialLoadState:e="loading",size:a="s",layout:o="comparison"}){const[r,t]=k.useState(e),s=k.useCallback(async()=>{t("loading"),await new Promise(p=>{window.setTimeout(p,1200)}),t("ready")},[]),i={...ze[o],title:"Доля выполненных заявок",size:a};return r!=="ready"?n.jsxDEV(v,{...i,loadState:r,onRetry:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/examples/LoadStates.tsx",lineNumber:49,columnNumber:12},this):n.jsxDEV(v,{...i,value:92,unit:"%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/examples/LoadStates.tsx",lineNumber:52,columnNumber:10},this)}try{E.displayName="LoadStatesExample",E.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:"KpiCardProps"}},layout:{defaultValue:{value:"comparison"},description:"",name:"layout",required:!1,type:{name:"enum",value:[{value:'"number"'},{value:'"comparison"'},{value:'"sparkline"'},{value:'"plan"'}]}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Ae=`import {
  type ChartCardLoadState,
  KpiCard,
  type KpiCardProps,
} from '@daisforge/ui';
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
`,K=["number","delta","spark","progress"],le=["xs","s"],pe={openDetails:!0,showPeriodSelect:!0},ce={number:"Одно число",delta:"Изменение показателя",spark:"Показатель с мини-графиком",progress:"Выполнение плана"},l={title:"Графики/Аналитические шаблоны/Показатели KPI (KpiCard)",component:v,tags:["!autodocs"],args:{variant:"number",dataset:"original",size:"s",numberLayout:"plain",comparisonLayout:"plain",sparkShape:"line",showValue:!0,showExpected:!0,...pe},argTypes:{variant:{name:"Вариант",options:K,control:{type:"select",labels:ce}},dataset:{name:"Данные",options:["original","alternate"],control:{type:"inline-radio",labels:{original:"Финансы и численность",alternate:"ИТ и поддержка"}}},size:{name:"Размер",options:le,control:{type:"inline-radio",labels:{xs:"XS",s:"S"}}},numberLayout:{name:"Число в S",options:["plain","big"],control:{type:"inline-radio",labels:{plain:"Обычное",big:"Крупное"}}},comparisonLayout:{name:"Сравнение в S",options:["plain","bars","delta"],control:{type:"inline-radio",labels:{plain:"Изменение в подписи",bars:"Две полосы",delta:"Крупная разница"}}},sparkShape:{name:"Мини-график в XS",options:["line","dots","columns"],control:{type:"inline-radio",labels:{line:"Линия",dots:"Точки",columns:"Столбики"}}},better:{name:"Благоприятное изменение",options:["up","down"],control:{type:"inline-radio",labels:{up:"Рост",down:"Снижение"}}},showValue:{name:"Есть значение",control:"boolean"},valueOverride:{name:"Значение показателя",description:"Пустое поле оставляет значение из выбранного набора.",control:"number",if:{arg:"showValue",truthy:!0}},plan:{name:"Плановое значение",description:"Пустое поле оставляет план из выбранного набора.",control:{type:"number",min:1}},showExpected:{name:"Отметка планового темпа",control:"boolean"},expected:{name:"Плановый темп",description:"Доля плана на отчётную дату от 0 до 1. Учитывается, когда включена отметка планового темпа. Пустое поле оставляет долю из выбранного набора.",control:{type:"number",min:0,max:1,step:.01}},width:{name:"Ширина, px",control:{type:"range",min:220,max:400,step:10}},cardRadius:{name:"Скругление, px",control:{type:"range",min:0,max:32,step:1}},accent:Le,toneColor:{name:"Акцент по результату",control:"boolean"},cardGlow:Ee,glow:{name:"Свечение графика",control:{type:"range",min:0,max:1,step:.05}},buttonGlow:{name:"Свечение кнопки в S",control:{type:"range",min:0,max:1,step:.05}},pointGlow:{name:"Свечение точки в S",control:{type:"range",min:0,max:1,step:.05}},fill:{name:"Заливка под линией",control:{type:"range",min:0,max:1,step:.05}},motion:{name:"Анимация",control:"boolean"},valueDigits:ke,openDetails:{name:"Действие «Подробнее»",control:"boolean"},showPeriodSelect:{name:"Выбор периода в шапке",control:"boolean"}}};function Be(e,a=e.variant,o){const r=ue(a,o)[e.dataset],{size:t,cardRadius:s,width:i,glow:p,cardGlow:ge,buttonGlow:fe,pointGlow:xe,fill:Se,sparkShape:ve,accent:Ce,toneColor:we,motion:he}=e,S={...r,size:t,value:e.showValue?e.valueOverride??r.value:null,valueDigits:e.valueDigits,cardRadius:s,width:i,glow:p,cardGlow:ge,buttonGlow:fe,accent:Ce??r.accent,toneColor:we??r.toneColor,motion:he};switch(a){case"delta":return{...S,noChart:e.comparisonLayout,better:e.better??r.better};case"spark":return{...S,sparkShape:ve,fill:Se,pointGlow:xe};case"progress":return{...S,plan:e.plan??r.plan,expected:e.showExpected?e.expected??r.expected:void 0};default:return{...S,noChart:e.numberLayout}}}function C(e,a=e.variant){function o(r){return{value:r,label:Pe[r],props:Be(e,a,r)}}return[o("2026-11"),o("2026-10")]}function A(e){return le.map(a=>C({...e,size:a}))}function B(e){return K.map(a=>C(e,a))}function Ge({periods:e,openDetails:a,showPeriodSelect:o}){const[r,t]=k.useState(e[0].value),s=o&&e.find(i=>i.value===r)||e[0];return n.jsxDEV(v,{...s.props,headerSelect:o?{label:"Период показателя",value:s.value,options:e.map(({label:i,value:p})=>({label:i,value:p})),onChange:t}:void 0,onOpen:a?Ke:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:306,columnNumber:5},this)}function D({cards:e,labels:a,openDetails:o,showPeriodSelect:r}){const t=e.map((s,i)=>({label:a==null?void 0:a[i],periods:r?s:[s[0]]}));return`import { KpiCard, type KpiCardProps } from '@daisforge/ui';${r?`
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
      onOpen={() => window.alert('Нажата стрелка шаблона')}`:""}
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
}`}function N({cards:e,labels:a,openDetails:o,showPeriodSelect:r}){return n.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:10},children:e.map((t,s)=>n.jsxDEV("div",{style:{maxWidth:"100%"},children:[(a==null?void 0:a[s])&&n.jsxDEV("p",{children:a[s]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:406,columnNumber:31},this),n.jsxDEV(Ge,{periods:t,openDetails:o,showPeriodSelect:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:407,columnNumber:11},this)]},t[0].props.title+t[0].props.size,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:402,columnNumber:9},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:393,columnNumber:5},this)}function u(e,a){var o;return{...(o=l.argTypes)==null?void 0:o[e],if:{arg:"variant",eq:a}}}const de={numberLayout:u("numberLayout","number"),comparisonLayout:u("comparisonLayout","delta"),sparkShape:u("sparkShape","spark"),fill:u("fill","spark"),pointGlow:u("pointGlow","spark"),better:u("better","delta"),plan:u("plan","progress"),showExpected:u("showExpected","progress"),expected:u("expected","progress")},V=ie({type:"dynamic"},"lastLevel"),me=["width","cardRadius","accent","toneColor","glow","cardGlow","buttonGlow","motion"],P=["numberLayout","comparisonLayout","sparkShape","fill","pointGlow"],w=["openDetails","showPeriodSelect"],G=["XS","S"],_=K.map(e=>ce[e]);function ye(e,a){return{parameters:{controls:{include:L(l.argTypes,e)},docs:{source:{...V,transform:(o,{args:r})=>D({...r,cards:[C(r,a)]})}}},render:o=>n.jsxDEV(N,{...o,cards:[C(o,a)]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:474,columnNumber:7},this)}}const be=["showValue","valueOverride","valueDigits"];function h(e,a){var t;const{original:o,alternate:r}=ue(e);return{...ye(["dataset","size",...me,...be,...a,...w],e),args:{...pe,variant:e},argTypes:{dataset:{...(t=l.argTypes)==null?void 0:t.dataset,control:{type:"inline-radio",labels:{original:o.title,alternate:r.title}}}}}}const c={name:"Одно число",...h("number",["numberLayout"])},d={name:"Изменение показателя",...h("delta",["comparisonLayout","better"])},m={name:"Показатель с мини-графиком",...h("spark",["sparkShape","fill","pointGlow"])},y={name:"Выполнение плана",...h("progress",["plan","showExpected","expected"])},b={name:"Песочница",args:{cardGlow:.35},...ye(["variant","dataset","size",...me,...P,...be,"better","plan","showExpected","expected",...w]),argTypes:de,play:async({args:e,canvasElement:a})=>{const o=De(a);e.showPeriodSelect&&await z(o.getByRole("combobox",{name:"Период показателя"})).toBeVisible(),e.openDetails&&await z(o.getByRole("button",{name:"Подробнее"})).toBeVisible()}},g={name:"Размеры",argTypes:de,parameters:{controls:{include:L(l.argTypes,["variant","dataset",...P,...w])},docs:{source:{...V,transform:(e,{args:a})=>D({...a,cards:A(a),labels:G})}}},render:e=>n.jsxDEV(N,{...e,cards:A(e),labels:G},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:581,columnNumber:5},void 0)},f={name:"Варианты",parameters:{controls:{include:L(l.argTypes,["dataset","size",...P,"plan","showExpected","expected",...w])},docs:{source:{...V,transform:(e,{args:a})=>D({...a,cards:B(a),labels:_})}}},render:e=>n.jsxDEV(N,{...e,cards:B(e),labels:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:612,columnNumber:5},void 0)},x={name:"Загрузка и ошибка",...ie({code:Ae,type:"code"}),render:()=>n.jsxDEV(Ne,{example:E,controls:[Ve(["s","xs"]),{label:"Содержимое",options:[{label:"Сравнение с базой",props:{layout:"comparison"}},{label:"Одно число",props:{layout:"number"}},{label:"Мини-график",props:{layout:"sparkline"}},{label:"Выполнение плана",props:{layout:"plan"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/KpiCard.stories.tsx",lineNumber:624,columnNumber:5},void 0)};var T,O,j;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Одно число',
  ...variantStory('number', ['numberLayout'])
}`,...(j=(O=c.parameters)==null?void 0:O.docs)==null?void 0:j.source}}};var F,R,$;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Изменение показателя',
  ...variantStory('delta', ['comparisonLayout', 'better'])
}`,...($=(R=d.parameters)==null?void 0:R.docs)==null?void 0:$.source}}};var q,I,W;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Показатель с мини-графиком',
  ...variantStory('spark', ['sparkShape', 'fill', 'pointGlow'])
}`,...(W=(I=m.parameters)==null?void 0:I.docs)==null?void 0:W.source}}};var X,J,M;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Выполнение плана',
  ...variantStory('progress', ['plan', 'showExpected', 'expected'])
}`,...(M=(J=y.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var H,Q,U;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(U=(Q=b.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var Y,Z,ee;g.parameters={...g.parameters,docs:{...(Y=g.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(ee=(Z=g.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,re,oe;f.parameters={...f.parameters,docs:{...(ae=f.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(oe=(re=f.parameters)==null?void 0:re.docs)==null?void 0:oe.source}}};var te,se,ne;x.parameters={...x.parameters,docs:{...(te=x.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...storySourceDoc({
    code: loadStatesCode,
    type: 'code'
  }),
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
}`,...(ne=(se=x.parameters)==null?void 0:se.docs)==null?void 0:ne.source}}};const _e=["Value","Delta","Spark","Progress","Playground","Sizes","Variants","LoadStates"],Xe=Object.freeze(Object.defineProperty({__proto__:null,Delta:d,LoadStates:x,Playground:b,Progress:y,Sizes:g,Spark:m,Value:c,Variants:f,__namedExportsOrder:_e,default:l},Symbol.toStringTag,{value:"Module"}));export{Xe as K,x as L,b as P,g as S,f as V};
