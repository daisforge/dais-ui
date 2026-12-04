import{r as A,b as c}from"./react-UEdzNlUe.js";import{t as Ne,b as Me,c as Ae,a as Pe,d as z,s as Ve}from"./showTemplateAction-msSe35X6.js";import{s as ze}from"./storySourceDoc-DI6d-aYW.js";import{T as k,t as be}from"./TrendCard-BeNCBNoG.js";import{L as je,p as _e,l as Re}from"./loadStatesSourceDoc-DYxqwbr-.js";import{p as Ge,a as Oe,b as Fe,t as $e,c as Be,r as qe,d as We,f as Ie,e as Je}from"./demo-data-DnIbguGO.js";const $="Поступления по каналам",L="млн ₽",P=[{name:"Онлайн"},{name:"Офис"}],E=[{id:"2026-01",label:"Янв",values:[38,42]},{id:"2026-02",label:"Фев",values:[43,40]},{id:"2026-03",label:"Мар",values:[48,39]}],p={title:"Поступления онлайн",year:2026,unit:L,label:P[0].name,months:E.map(({values:e},a)=>({month:a+1,value:e[0]}))},B={pair:{variant:"pair",data:{title:$,unit:L,series:P,points:E}},ends:{variant:"ends",data:{title:$,year:2026,unit:L,periods:E.map(({label:e})=>e),series:P.map(({name:e},a)=>({id:e,label:e,values:E.map(({values:t})=>t[a]??null)}))}},forecast:{variant:"forecast",data:{title:p.title,year:p.year,unit:L,currentMonth:p.months.length,periods:[...p.months.map(({month:e,value:a})=>({month:e,actual:a,plan:42})),{month:4,plan:45},{month:5,plan:46},{month:6,plan:47}]}},change:{variant:"change",data:p},scale:{variant:"scale",data:p}};function V({initialLoadState:e="loading",size:a="m",variant:t="pair"}){const[r,n]=A.useState(e),s=A.useCallback(async()=>{n("loading"),await new Promise(u=>{window.setTimeout(u,1200)}),n("ready")},[]);if(r!=="ready"){const u={size:a,loadState:r,onRetry:s};return t==="unknown"?c.jsxDEV(k,{...u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:91,columnNumber:7},this):c.jsxDEV(k,{...B[t],...u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:93,columnNumber:7},this)}return c.jsxDEV(k,{...B[t==="unknown"?"pair":t],size:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:98,columnNumber:5},this)}try{V.displayName="LoadStatesExample",V.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"TrendCardProps"}},variant:{defaultValue:{value:"pair"},description:"",name:"variant",required:!1,type:{name:"any"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Ue=`import {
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
`;function j(e){const a=e.map(({reports:r},n)=>`const reports${n+1} = ${JSON.stringify(r,null,2)} satisfies Reports;`),t=e.map(({label:r},n)=>`      <div style={{ maxWidth: '100%' }}>
        <p>{${JSON.stringify(r)}}</p>
        <ExampleCard reports={reports${n+1}} />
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
      action={${Ne.action}}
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
}`}const _={pair:"Сравнение двух рядов",ends:"Подписи у концов линий",forecast:"Прогноз пунктиром",scale:"Шкала по данным",change:"Изменение от начала года"},ye=["pair","ends","forecast","scale","change"];function d(e,a="Данные"){return{name:a,options:Object.keys(e),control:{type:"select",labels:e}}}const Ce={pairDataset:d({balances:"Остатки на счетах",support:"Обращения поддержки"},"Два ряда"),endsDataset:d({original:"Продажи по каналам",alternate:"Платежи по каналам",external:"Обращения по неделям"},"Ряды с подписями"),forecastDataset:d({original:"Продажи",alternate:"Новые клиенты",provided:"Обращения с внешним прогнозом"},"Факт, план и прогноз"),changeDataset:d({original:"Продажи",alternate:"Объём переводов",operating:"Операционный результат"},"Изменение с января"),scaleDataset:d({original:"Численность",alternate:"Активные карты",resolutionRate:"Доля решённых обращений"},"Шкала по данным")},R=Object.keys(Ce),He=["cardRadius","accent","cardGlow","curve","stroke","fill","pointGlow","ticks","motion","valueDigits"],T={title:"Графики/Аналитические шаблоны/Динамика (TrendCard)",component:k,tags:["!autodocs"],args:{variant:"pair",size:"s",pairDataset:"balances",endsDataset:"original",forecastDataset:"original",changeDataset:"original",scaleDataset:"original",motion:!0,cardGlow:.35},argTypes:{...Ce,variant:{name:"Вариант",options:ye,control:{type:"select",labels:_}},size:{name:"Размер",options:be,control:{type:"inline-radio",labels:{s:"S",m:"M",l:"L"}}},cardRadius:{name:"Скругление, px",control:{type:"range",min:0,max:32,step:1}},accent:Pe,cardGlow:Ae,curve:d({straight:"Прямая",smooth:"Сглаженная"},"Линия"),stroke:{name:"Толщина линии, px",control:{type:"range",min:1,max:5,step:.5}},fill:{name:"Заливка под линией",description:"Варианты forecast, change и scale.",control:{type:"range",min:0,max:1,step:.05}},pointGlow:{name:"Свечение точки",control:{type:"range",min:0,max:1,step:.05}},ticks:d({skip:"Прореженные",quarters:"По кварталам"},"Подписи оси"),motion:{name:"Анимация",control:"boolean"},valueDigits:Me,forecastMode:{...d({trend:"По тренду",provided:"Из данных"},"Источник прогноза"),description:"Внешние прогнозные значения есть в наборе «Обращения с внешним прогнозом»."},forecastMonth:{name:"Текущий месяц прогноза",description:"Введите номер от 1 до 12. Пустое значение берётся из набора.",control:{type:"number",min:1,max:12,step:1}},better:d({up:"Выше — лучше",down:"Ниже — лучше"},"Оценка изменения"),changeMonth:{name:"Конец окна сравнения с январём",description:"Введите номер от 1 до 12. По умолчанию используется последний месяц набора.",control:{type:"number",min:1,max:12,step:1}},scaleMonth:{name:"Конец окна шкалы",description:"Введите номер от 1 до 12. По умолчанию используется последний месяц набора.",control:{type:"number",min:1,max:12,step:1}}}};function Se(e,a,t){return a==="provided"?{...e,currentMonth:t,forecastMode:a}:{...e,currentMonth:t,forecastMode:a,periods:e.periods.map(({month:r,actual:n,plan:s})=>({month:r,actual:n,plan:s}))}}function Ke(e,a=e.variant){const{size:t,cardRadius:r,motion:n,accent:s,cardGlow:u,valueDigits:o,curve:i,stroke:w,fill:we,pointGlow:Le,ticks:Ee}=e,g={size:t,cardRadius:r,motion:n,accent:s,cardGlow:u,appearance:{curve:i,stroke:w,fill:we,pointGlow:Le,ticks:Ee},valueDigits:o};switch(a){case"ends":return{...g,variant:a,data:Je[e.endsDataset]};case"forecast":{const M=Ie[e.forecastDataset];return{...g,variant:a,data:Se(M,e.forecastMode??M.forecastMode,e.forecastMonth??M.currentMonth)}}case"change":return{...g,variant:a,data:We[e.changeDataset],currentMonth:e.changeMonth,better:e.better};case"scale":return{...g,variant:a,data:qe[e.scaleDataset],currentMonth:e.scaleMonth};default:return{...g,variant:"pair",data:Be[e.pairDataset]}}}function Qe(e,a){return{...e,year:e.year-1,months:a.map((t,r)=>({month:r+1,value:t}))}}function N(e,a=e.variant){var u;const t=Ke(e,a);let r,n,s;switch(t.variant){case"pair":{const{data:o}=t,i=o.points.slice(0,Math.ceil(o.points.length/2));r=$e[e.pairDataset],n=`По ${(u=i[i.length-1])==null?void 0:u.label}`,s={...t,data:{...o,points:i}};break}case"ends":{const{data:o}=t,i=o.periods.slice(0,Math.ceil(o.periods.length/2));r=`${o.year}`,n=`До ${i[i.length-1]}`,s={...t,data:{...o,periods:i,series:o.series.map(w=>({...w,values:w.values.slice(0,i.length)}))}};break}case"forecast":{const{currentMonth:o,forecastMode:i}=t.data;s={...t,data:Se(Fe[e.forecastDataset],i,o)},r=String(t.data.year),n=String(s.data.year);break}default:{const o=t.variant==="change"?Ge[e.changeDataset]:Oe[e.scaleDataset];s={...t,data:Qe(t.data,o)},r=String(t.data.year),n=String(s.data.year);break}}return[{label:r,value:"current",props:t},{label:n,value:"previous",props:s}]}function q(e){return be.map(a=>({label:a.toUpperCase(),reports:N({...e,size:a})}))}function W(e){return ye.map(a=>({label:_[a],reports:N(e,a)}))}function De({reports:e}){const[a,t]=A.useState(e[0].value),r=e.find(({value:s})=>s===a)??e[0],n=e.map(({label:s,value:u})=>({label:s,value:u}));return c.jsxDEV(k,{...r.props,periodLabel:r.label,action:{label:"Подробнее",onClick:Ve},headerSelect:{label:"Период",value:r.value,options:n,onChange:t}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:419,columnNumber:5},this)}function xe({cards:e}){return c.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:10},children:e.map(({label:a,reports:t})=>c.jsxDEV("div",{style:{maxWidth:"100%"},children:[c.jsxDEV("p",{children:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:449,columnNumber:11},this),c.jsxDEV(De,{reports:t},t[0].props.data.title,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:450,columnNumber:11},this)]},a,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:448,columnNumber:9},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:439,columnNumber:5},this)}function l(e,a){var t;return{...(t=T.argTypes)==null?void 0:t[e],if:{arg:"variant",eq:a}}}const ke={pairDataset:l("pairDataset","pair"),endsDataset:l("endsDataset","ends"),forecastDataset:l("forecastDataset","forecast"),changeDataset:l("changeDataset","change"),scaleDataset:l("scaleDataset","scale"),forecastMode:l("forecastMode","forecast"),forecastMonth:l("forecastMonth","forecast"),changeMonth:l("changeMonth","change"),better:l("better","change"),scaleMonth:l("scaleMonth","scale")},G=ze({type:"dynamic"},"lastLevel"),Te=["forecastMode","forecastMonth","changeMonth","scaleMonth"];function m(e,a){return{...a&&{args:{variant:a}},parameters:{controls:{include:z(T.argTypes,e)},docs:{source:{...G,transform:(t,{args:r})=>j([{reports:N(r,a)}])}}},render:t=>{const r=N(t,a);return c.jsxDEV(De,{reports:r},r[0].props.data.title,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:509,columnNumber:9},this)}}}const O=["size","cardRadius","curve","stroke","motion","valueDigits"],F=[...O,"fill","pointGlow","ticks"],h={name:"Сравнение двух рядов",...m(["pairDataset",...O,"pointGlow"],"pair")},f={name:"Подписи у концов линий",...m(["endsDataset",...O,"ticks"],"ends")},v={name:"Прогноз пунктиром",...m(["forecastDataset",...F,"forecastMode","forecastMonth"],"forecast")},b={name:"Шкала по данным",...m(["scaleDataset",...F,"scaleMonth"],"scale")},y={name:"Изменение от начала года",...m(["changeDataset",...F,"changeMonth","better"],"change")},C={name:"Песочница",...m(["variant","size",...R,...He,...Te]),argTypes:ke},S={name:"Размеры",argTypes:ke,parameters:{controls:{include:z(T.argTypes,["variant",...R])},docs:{source:{...G,transform:(e,{args:a})=>j(q(a))}}},render:e=>c.jsxDEV(xe,{cards:q(e)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:586,columnNumber:21},void 0)},D={name:"Варианты",parameters:{controls:{include:z(T.argTypes,["size",...R,...Te])},docs:{source:{...G,transform:(e,{args:a})=>j(W(a))}}},render:e=>c.jsxDEV(xe,{cards:W(e)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:607,columnNumber:21},void 0)},x={name:"Загрузка и ошибка",...Re(Ue),render:()=>c.jsxDEV(je,{example:V,controls:[_e(["m","s","l"]),{label:"Вариант",options:[...["pair","ends","forecast","change","scale"].map(e=>({label:_[e],props:{variant:e}})),{label:"Вариант станет известен после загрузки",props:{variant:"unknown"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:614,columnNumber:5},void 0)};var I,J,U;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Сравнение двух рядов',
  ...cardStory(['pairDataset', ...lineArgs, 'pointGlow'], 'pair')
}`,...(U=(J=h.parameters)==null?void 0:J.docs)==null?void 0:U.source}}};var H,K,Q;f.parameters={...f.parameters,docs:{...(H=f.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Подписи у концов линий',
  ...cardStory(['endsDataset', ...lineArgs, 'ticks'], 'ends')
}`,...(Q=(K=f.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var X,Y,Z;v.parameters={...v.parameters,docs:{...(X=v.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Прогноз пунктиром',
  ...cardStory(['forecastDataset', ...calendarLineArgs, 'forecastMode', 'forecastMonth'], 'forecast')
}`,...(Z=(Y=v.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ae,te;b.parameters={...b.parameters,docs:{...(ee=b.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Шкала по данным',
  ...cardStory(['scaleDataset', ...calendarLineArgs, 'scaleMonth'], 'scale')
}`,...(te=(ae=b.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};var re,ne,se;y.parameters={...y.parameters,docs:{...(re=y.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: 'Изменение от начала года',
  ...cardStory(['changeDataset', ...calendarLineArgs, 'changeMonth', 'better'], 'change')
}`,...(se=(ne=y.parameters)==null?void 0:ne.docs)==null?void 0:se.source}}};var oe,ie,ce;C.parameters={...C.parameters,docs:{...(oe=C.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'Песочница',
  ...cardStory(['variant', 'size', ...datasetArgs, ...appearanceArgs, ...stateArgs]),
  argTypes: selectionControls
}`,...(ce=(ie=C.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var ue,le,de;S.parameters={...S.parameters,docs:{...(ue=S.parameters)==null?void 0:ue.docs,source:{originalSource:`{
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
}`,...(de=(le=S.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var pe,me,ge;D.parameters={...D.parameters,docs:{...(pe=D.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(ge=(me=D.parameters)==null?void 0:me.docs)==null?void 0:ge.source}}};var he,fe,ve;x.parameters={...x.parameters,docs:{...(he=x.parameters)==null?void 0:he.docs,source:{originalSource:`{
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
}`,...(ve=(fe=x.parameters)==null?void 0:fe.docs)==null?void 0:ve.source}}};const Xe=["Pair","Ends","Forecast","Scale","Change","Playground","Sizes","Variants","LoadStates"],sa=Object.freeze(Object.defineProperty({__proto__:null,Change:y,Ends:f,Forecast:v,LoadStates:x,Pair:h,Playground:C,Scale:b,Sizes:S,Variants:D,__namedExportsOrder:Xe,default:T},Symbol.toStringTag,{value:"Module"}));export{y as C,f as E,v as F,x as L,h as P,b as S,sa as T,D as V,C as a,S as b};
