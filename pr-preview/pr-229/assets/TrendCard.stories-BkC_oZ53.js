import{r as w,b as u}from"./react-UEdzNlUe.js";import{t as Te,a as ke,c as Ee,b as P,s as Ne}from"./showTemplateAction-B8OYOps7.js";import{s as Le}from"./storySourceDoc-DI6d-aYW.js";import{T,t as fe}from"./TrendCard-GlflOdvB.js";import{L as we,p as Me,l as Ae}from"./loadStatesSourceDoc-CyzXNiWM.js";import{p as Pe,a as Ve,b as ze,t as je,c as _e,r as Re,d as Oe,f as Fe,e as $e}from"./demo-data-DnIbguGO.js";const O="Поступления по каналам",E="млн ₽",M=[{name:"Онлайн"},{name:"Офис"}],N=[{id:"2026-01",label:"Янв",values:[38,42]},{id:"2026-02",label:"Фев",values:[43,40]},{id:"2026-03",label:"Мар",values:[48,39]}],p={title:"Поступления онлайн",year:2026,unit:E,label:M[0].name,months:N.map(({values:e},a)=>({month:a+1,value:e[0]}))},F={pair:{variant:"pair",data:{title:O,unit:E,series:M,points:N}},ends:{variant:"ends",data:{title:O,year:2026,unit:E,periods:N.map(({label:e})=>e),series:M.map(({name:e},a)=>({id:e,label:e,values:N.map(({values:t})=>t[a]??null)}))}},forecast:{variant:"forecast",data:{title:p.title,year:p.year,unit:E,currentMonth:p.months.length,periods:[...p.months.map(({month:e,value:a})=>({month:e,actual:a,plan:42})),{month:4,plan:45},{month:5,plan:46},{month:6,plan:47}]}},change:{variant:"change",data:p},scale:{variant:"scale",data:p}};function A({initialLoadState:e="loading",size:a="m",variant:t="pair"}){const[r,s]=w.useState(e),n=w.useCallback(async()=>{s("loading"),await new Promise(o=>{window.setTimeout(o,1200)}),s("ready")},[]);if(r!=="ready"){const o={size:a,loadState:r,onRetry:n};return t==="unknown"?u.jsxDEV(T,{...o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:91,columnNumber:7},this):u.jsxDEV(T,{...F[t],...o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:93,columnNumber:7},this)}return u.jsxDEV(T,{...F[t==="unknown"?"pair":t],size:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:98,columnNumber:5},this)}try{A.displayName="LoadStatesExample",A.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"TrendCardProps"}},variant:{defaultValue:{value:"pair"},description:"",name:"variant",required:!1,type:{name:"any"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Be=`import {
  TrendCard,
  type TrendCardProps,
} from '@ui-kit/components/Charts/ChartCards/TrendCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<TrendCardProps, 'size'> & {
  variant: TrendCardProps['variant'] | 'unknown';
};

const title = 'Поступления по каналам';
const unit = 'млн ₽';
const channels = [{ name: 'Онлайн' }, { name: 'Офис' }] as const;
const points = [
  { id: '2026-01', label: 'Янв', values: [38, 42] },
  { id: '2026-02', label: 'Фев', values: [43, 40] },
  { id: '2026-03', label: 'Мар', values: [48, 39] },
] as const;
const online = {
  title: 'Поступления онлайн',
  year: 2026,
  unit,
  label: channels[0].name,
  months: points.map(({ values }, index) => ({
    month: index + 1,
    value: values[0],
  })),
};
const examples = {
  pair: { variant: 'pair', data: { title, unit, series: channels, points } },
  ends: {
    variant: 'ends',
    data: {
      title,
      year: 2026,
      unit,
      periods: points.map(({ label }) => label),
      series: channels.map(({ name }, index) => ({
        id: name,
        label: name,
        values: points.map(({ values }) => values[index] ?? null),
      })),
    },
  },
  forecast: {
    variant: 'forecast',
    data: {
      title: online.title,
      year: online.year,
      unit,
      currentMonth: online.months.length,
      periods: [
        ...online.months.map(({ month, value }) => ({
          month,
          actual: value,
          plan: 42,
        })),
        { month: 4, plan: 45 },
        { month: 5, plan: 46 },
        { month: 6, plan: 47 },
      ],
    },
  },
  change: { variant: 'change', data: online },
  scale: { variant: 'scale', data: online },
} satisfies Record<TrendCardProps['variant'], TrendCardProps>;

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 'm',
  variant = 'pair',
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
    const pending = { size, loadState, onRetry: retry };
    return variant === 'unknown' ? (
      <TrendCard {...pending} />
    ) : (
      <TrendCard {...examples[variant]} {...pending} />
    );
  }

  return (
    <TrendCard
      {...examples[variant === 'unknown' ? 'pair' : variant]}
      size={size}
    />
  );
}
`;function V(e){const a=e.map(({reports:r},s)=>`const reports${s+1} = ${JSON.stringify(r,null,2)} satisfies Reports;`),t=e.map(({label:r},s)=>`      <div style={{ maxWidth: '100%' }}>
        <p>{${JSON.stringify(r)}}</p>
        <ExampleCard reports={reports${s+1}} />
      </div>`);return`import { TrendCard, type TrendCardProps } from '@daisforge/ui';
import { useState } from 'react';

type Report = { label: string; value: string; props: TrendCardProps };
type Reports = readonly [Report, Report];

${a.join(`

`)}

function ExampleCard({ reports }: { reports: Reports }) {
  const [period, setPeriod] = useState(reports[0].value);
  const report = reports.find(({ value }) => value === period) ?? reports[0];
  const options = reports.map(({ label, value }) => ({ label, value }));

  return (
    <TrendCard
      {...report.props}
      periodLabel={report.label}
      action={${Te.action}}
      headerSelect={{ label: 'Период', value: report.value, options, onChange: setPeriod }}
    />
  );
}

export default function Example() {
  return (
${e.length===1?"    <ExampleCard reports={reports1} />":`    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 10 }}>
${t.join(`
`)}
    </div>`}
  );
}`}const z={pair:"Сравнение двух рядов",ends:"Подписи у концов линий",forecast:"Прогноз пунктиром",scale:"Шкала по данным",change:"Изменение от начала года"},be=["pair","ends","forecast","scale","change"];function d(e,a="Данные"){return{name:a,options:Object.keys(e),control:{type:"select",labels:e}}}const ve={pairDataset:d({balances:"Остатки на счетах",support:"Обращения поддержки"},"Два ряда"),endsDataset:d({original:"Продажи по каналам",alternate:"Платежи по каналам",external:"Обращения по неделям"},"Ряды с подписями"),forecastDataset:d({original:"Продажи",alternate:"Новые клиенты",provided:"Обращения с внешним прогнозом"},"Факт, план и прогноз"),changeDataset:d({original:"Продажи",alternate:"Объём переводов",operating:"Операционный результат"},"Изменение с января"),scaleDataset:d({original:"Численность",alternate:"Активные карты",resolutionRate:"Доля решённых обращений"},"Шкала по данным")},j=Object.keys(ve),qe=["accent","better","valueDigits"],m={title:"Графики/Аналитические шаблоны/Динамика (TrendCard)",component:T,tags:["!autodocs"],args:{variant:"pair",size:"s",pairDataset:"balances",endsDataset:"original",forecastDataset:"original",changeDataset:"original",scaleDataset:"original"},argTypes:{...ve,variant:{name:"Вариант",options:be,control:{type:"select",labels:z}},size:{name:"Размер",options:fe,control:{type:"inline-radio",labels:{s:"S",m:"M",l:"L"}}},accent:Ee,valueDigits:ke,forecastMode:{...d({trend:"По тренду",provided:"Из данных"},"Источник прогноза"),description:"Внешние прогнозные значения есть в наборе «Обращения с внешним прогнозом»."},forecastMonth:{name:"Текущий месяц прогноза",description:"Введите номер от 1 до 12. Пустое значение берётся из набора.",control:{type:"number",min:1,max:12,step:1}},better:d({up:"Выше — лучше",down:"Ниже — лучше"},"Оценка изменения"),changeMonth:{name:"Конец окна сравнения с январём",description:"Введите номер от 1 до 12. По умолчанию используется последний месяц набора.",control:{type:"number",min:1,max:12,step:1}},scaleMonth:{name:"Конец окна шкалы",description:"Введите номер от 1 до 12. По умолчанию используется последний месяц набора.",control:{type:"number",min:1,max:12,step:1}}}};function ye(e,a,t){return a==="provided"?{...e,currentMonth:t,forecastMode:a}:{...e,currentMonth:t,forecastMode:a,periods:e.periods.map(({month:r,actual:s,plan:n})=>({month:r,actual:s,plan:n}))}}function We(e,a=e.variant){const{size:t,accent:r,valueDigits:s}=e,n={size:t,accent:r,valueDigits:s};switch(a){case"ends":return{...n,variant:a,better:e.better,data:$e[e.endsDataset]};case"forecast":{const o=Fe[e.forecastDataset];return{...n,variant:a,better:e.better,data:ye(o,e.forecastMode??o.forecastMode,e.forecastMonth??o.currentMonth)}}case"change":return{...n,variant:a,data:Oe[e.changeDataset],currentMonth:e.changeMonth,better:e.better};case"scale":return{...n,variant:a,data:Re[e.scaleDataset],currentMonth:e.scaleMonth};default:return{...n,variant:"pair",better:e.better,data:_e[e.pairDataset]}}}function Ge(e,a){return{...e,year:e.year-1,months:a.map((t,r)=>({month:r+1,value:t}))}}function L(e,a=e.variant){var o;const t=We(e,a);let r,s,n;switch(t.variant){case"pair":{const{data:i}=t,l=i.points.slice(0,Math.ceil(i.points.length/2));r=je[e.pairDataset],s=`По ${(o=l[l.length-1])==null?void 0:o.label}`,n={...t,data:{...i,points:l}};break}case"ends":{const{data:i}=t,l=i.periods.slice(0,Math.ceil(i.periods.length/2));r=`${i.year}`,s=`До ${l[l.length-1]}`,n={...t,data:{...i,periods:l,series:i.series.map(R=>({...R,values:R.values.slice(0,l.length)}))}};break}case"forecast":{const{currentMonth:i,forecastMode:l}=t.data;n={...t,data:ye(ze[e.forecastDataset],l,i)},r=String(t.data.year),s=String(n.data.year);break}default:{const i=t.variant==="change"?Pe[e.changeDataset]:Ve[e.scaleDataset];n={...t,data:Ge(t.data,i)},r=String(t.data.year),s=String(n.data.year);break}}return[{label:r,value:"current",props:t},{label:s,value:"previous",props:n}]}function $(e){return fe.map(a=>({label:a.toUpperCase(),reports:L({...e,size:a})}))}function B(e){return be.map(a=>({label:z[a],reports:L(e,a)}))}function Se({reports:e}){const[a,t]=w.useState(e[0].value),r=e.find(({value:n})=>n===a)??e[0],s=e.map(({label:n,value:o})=>({label:n,value:o}));return u.jsxDEV(T,{...r.props,periodLabel:r.label,action:{label:"Подробнее",onClick:Ne},headerSelect:{label:"Период",value:r.value,options:s,onChange:t}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:359,columnNumber:5},this)}function Ce({cards:e}){return u.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:10},children:e.map(({label:a,reports:t})=>u.jsxDEV("div",{style:{maxWidth:"100%"},children:[u.jsxDEV("p",{children:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:389,columnNumber:11},this),u.jsxDEV(Se,{reports:t},t[0].props.data.title,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:390,columnNumber:11},this)]},a,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:388,columnNumber:9},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:379,columnNumber:5},this)}function c(e,a){var t;return{...(t=m.argTypes)==null?void 0:t[e],if:{arg:"variant",eq:a}}}var q;const De={pairDataset:c("pairDataset","pair"),endsDataset:c("endsDataset","ends"),forecastDataset:c("forecastDataset","forecast"),changeDataset:c("changeDataset","change"),scaleDataset:c("scaleDataset","scale"),forecastMode:c("forecastMode","forecast"),forecastMonth:c("forecastMonth","forecast"),changeMonth:c("changeMonth","change"),better:{...(q=m.argTypes)==null?void 0:q.better,if:{arg:"variant",neq:"scale"}},scaleMonth:c("scaleMonth","scale")},_=Le({type:"dynamic"},"lastLevel"),xe=["forecastMode","forecastMonth","changeMonth","scaleMonth"];function g(e,a){return{...a&&{args:{variant:a}},parameters:{controls:{include:P(m.argTypes,e)},docs:{source:{..._,transform:(t,{args:r})=>V([{reports:L(r,a)}])}}},render:t=>{const r=L(t,a);return u.jsxDEV(Se,{reports:r},r[0].props.data.title,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:449,columnNumber:9},this)}}}const k=["size","accent","valueDigits"],h={name:"Сравнение двух рядов",...g(["pairDataset",...k,"better"],"pair")},f={name:"Подписи у концов линий",...g(["endsDataset",...k,"better"],"ends")},b={name:"Прогноз пунктиром",...g(["forecastDataset",...k,"better","forecastMode","forecastMonth"],"forecast")},v={name:"Шкала по данным",...g(["scaleDataset",...k,"scaleMonth"],"scale")},y={name:"Изменение от начала года",...g(["changeDataset",...k,"changeMonth","better"],"change")},S={name:"Песочница",...g(["variant","size",...j,...qe,...xe]),argTypes:De},C={name:"Размеры",argTypes:De,parameters:{controls:{include:P(m.argTypes,["variant",...j])},docs:{source:{..._,transform:(e,{args:a})=>V($(a))}}},render:e=>u.jsxDEV(Ce,{cards:$(e)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:518,columnNumber:21},void 0)},D={name:"Варианты",parameters:{controls:{include:P(m.argTypes,["size",...j,...xe])},docs:{source:{..._,transform:(e,{args:a})=>V(B(a))}}},render:e=>u.jsxDEV(Ce,{cards:B(e)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:539,columnNumber:21},void 0)},x={name:"Загрузка и ошибка",...Ae(Be),render:()=>u.jsxDEV(we,{example:A,controls:[Me(["m","s","l"]),{label:"Вариант",options:[...["pair","ends","forecast","change","scale"].map(e=>({label:z[e],props:{variant:e}})),{label:"Вариант станет известен после загрузки",props:{variant:"unknown"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:546,columnNumber:5},void 0)};var W,G,I;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Сравнение двух рядов',
  ...cardStory(['pairDataset', ...lineArgs, 'better'], 'pair')
}`,...(I=(G=h.parameters)==null?void 0:G.docs)==null?void 0:I.source}}};var J,U,H;f.parameters={...f.parameters,docs:{...(J=f.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Подписи у концов линий',
  ...cardStory(['endsDataset', ...lineArgs, 'better'], 'ends')
}`,...(H=(U=f.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};var K,Q,X;b.parameters={...b.parameters,docs:{...(K=b.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Прогноз пунктиром',
  ...cardStory(['forecastDataset', ...lineArgs, 'better', 'forecastMode', 'forecastMonth'], 'forecast')
}`,...(X=(Q=b.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,Z,ee;v.parameters={...v.parameters,docs:{...(Y=v.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Шкала по данным',
  ...cardStory(['scaleDataset', ...lineArgs, 'scaleMonth'], 'scale')
}`,...(ee=(Z=v.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,te,re;y.parameters={...y.parameters,docs:{...(ae=y.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Изменение от начала года',
  ...cardStory(['changeDataset', ...lineArgs, 'changeMonth', 'better'], 'change')
}`,...(re=(te=y.parameters)==null?void 0:te.docs)==null?void 0:re.source}}};var ne,se,oe;S.parameters={...S.parameters,docs:{...(ne=S.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'Песочница',
  ...cardStory(['variant', 'size', ...datasetArgs, ...appearanceArgs, ...stateArgs]),
  argTypes: selectionControls
}`,...(oe=(se=S.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ie,ue,le;C.parameters={...C.parameters,docs:{...(ie=C.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  name: 'Размеры',
  argTypes: selectionControls,
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, ['variant', ...datasetArgs])
    },
    docs: {
      source: {
        ...sourceOptions,
        transform: (_source: string, {
          args
        }: {
          args: TrendStoryArgs;
        }) => trendSource(getSizes(args))
      }
    }
  },
  render: args => <TrendGallery cards={getSizes(args)} />
}`,...(le=(ue=C.parameters)==null?void 0:ue.docs)==null?void 0:le.source}}};var ce,de,pe;D.parameters={...D.parameters,docs:{...(ce=D.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'Варианты',
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, ['size', ...datasetArgs, ...stateArgs])
    },
    docs: {
      source: {
        ...sourceOptions,
        transform: (_source: string, {
          args
        }: {
          args: TrendStoryArgs;
        }) => trendSource(getVariants(args))
      }
    }
  },
  render: args => <TrendGallery cards={getVariants(args)} />
}`,...(pe=(de=D.parameters)==null?void 0:de.docs)==null?void 0:pe.source}}};var me,ge,he;x.parameters={...x.parameters,docs:{...(me=x.parameters)==null?void 0:me.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's', 'l']), {
    label: 'Вариант',
    options: [...(['pair', 'ends', 'forecast', 'change', 'scale'] as const).map(variant => ({
      label: variantLabels[variant],
      props: {
        variant
      }
    })), {
      label: 'Вариант станет известен после загрузки',
      props: {
        variant: 'unknown'
      }
    }]
  }]} />
}`,...(he=(ge=x.parameters)==null?void 0:ge.docs)==null?void 0:he.source}}};const Ie=["Pair","Ends","Forecast","Scale","Change","Playground","Sizes","Variants","LoadStates"],Ye=Object.freeze(Object.defineProperty({__proto__:null,Change:y,Ends:f,Forecast:b,LoadStates:x,Pair:h,Playground:S,Scale:v,Sizes:C,Variants:D,__namedExportsOrder:Ie,default:m},Symbol.toStringTag,{value:"Module"}));export{y as C,f as E,b as F,x as L,h as P,v as S,Ye as T,D as V,S as a,C as b};
