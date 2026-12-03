import{r as A,b as c}from"./react-UEdzNlUe.js";import{t as Ee,b as Me,c as Ae,a as Pe,d as z,s as Ve}from"./showTemplateAction-Blx6AnqX.js";import{s as ve}from"./storySourceDoc-DI6d-aYW.js";import{T as k,t as be}from"./TrendCard-D1NvCXoW.js";import{L as ze,p as je}from"./LoadStatePreviews-BfS5cMeD.js";import{c as _e,d as Re,p as Oe,t as Fe,a as $e,r as Be,b as Ge,f as qe,e as We}from"./demo-data-Cqsawe3F.js";import"./Switch-iwJiQNeE.js";import"./Table-BkT17Q2N.js";const B="Поступления по каналам",L="млн ₽",P=[{name:"Онлайн"},{name:"Офис"}],N=[{id:"2026-01",label:"Янв",values:[38,42]},{id:"2026-02",label:"Фев",values:[43,40]},{id:"2026-03",label:"Мар",values:[48,39]}],p={title:"Поступления онлайн",year:2026,unit:L,label:P[0].name,months:N.map(({values:e},a)=>({month:a+1,value:e[0]}))},G={pair:{variant:"pair",data:{title:B,unit:L,series:P,points:N}},ends:{variant:"ends",data:{title:B,year:2026,unit:L,periods:N.map(({label:e})=>e),series:P.map(({name:e},a)=>({id:e,label:e,values:N.map(({values:r})=>r[a]??null)}))}},forecast:{variant:"forecast",data:{title:p.title,year:p.year,unit:L,currentMonth:p.months.length,periods:[...p.months.map(({month:e,value:a})=>({month:e,actual:a,plan:42})),{month:4,plan:45},{month:5,plan:46},{month:6,plan:47}]}},change:{variant:"change",data:p},scale:{variant:"scale",data:p}};function V({initialLoadState:e="loading",size:a="m",variant:r="pair"}){const[t,n]=A.useState(e),s=A.useCallback(async()=>{n("loading"),await new Promise(u=>{window.setTimeout(u,1200)}),n("ready")},[]);if(t!=="ready"){const u={size:a,loadState:t,onRetry:s};return r==="unknown"?c.jsxDEV(k,{...u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:91,columnNumber:7},this):c.jsxDEV(k,{...G[r],...u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:93,columnNumber:7},this)}return c.jsxDEV(k,{...G[r==="unknown"?"pair":r],size:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx",lineNumber:98,columnNumber:5},this)}try{V.displayName="LoadStatesExample",V.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"TrendCardProps"}},variant:{defaultValue:{value:"pair"},description:"",name:"variant",required:!1,type:{name:"any"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Ie=`import {
  type ChartCardLoadState,
  TrendCard,
  type TrendCardProps,
} from '@daisforge/ui';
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
`;function j(e){const a=e.map(({reports:t},n)=>`const reports${n+1} = ${JSON.stringify(t,null,2)} satisfies Reports;`),r=e.map(({label:t},n)=>`      <div style={{ maxWidth: '100%' }}>
        <p>{${JSON.stringify(t)}}</p>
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
      action={${Ee.action}}
      headerSelect={{ label: 'Период', value: report.value, options, onChange: setPeriod }}
    />
  );
}

export default function Example() {
  return (
${e.length===1?"    <ExampleCard reports={reports1} />":`    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 10 }}>
${r.join(`
`)}
    </div>`}
  );
}`}const _={pair:"Сравнение двух рядов",ends:"Подписи у концов линий",forecast:"Прогноз пунктиром",scale:"Шкала по данным",change:"Изменение от начала года"},Se=["pair","ends","forecast","scale","change"];function d(e,a="Данные"){return{name:a,options:Object.keys(e),control:{type:"select",labels:e}}}const Ce={pairDataset:d({balances:"Остатки на счетах",support:"Обращения поддержки"},"Два ряда"),endsDataset:d({original:"Продажи по каналам",alternate:"Платежи по каналам",external:"Обращения по неделям"},"Ряды с подписями"),forecastDataset:d({original:"Продажи",alternate:"Новые клиенты",provided:"Обращения с внешним прогнозом"},"Факт, план и прогноз"),changeDataset:d({original:"Продажи",alternate:"Объём переводов",operating:"Операционный результат"},"Изменение с января"),scaleDataset:d({original:"Численность",alternate:"Активные карты",resolutionRate:"Доля решённых обращений"},"Шкала по данным")},R=Object.keys(Ce),Je=["cardRadius","accent","cardGlow","curve","stroke","fill","glow","ticks","motion","valueDigits"],T={title:"Графики/Аналитические шаблоны/Динамика (TrendCard)",component:k,tags:["!autodocs"],args:{variant:"pair",size:"s",pairDataset:"balances",endsDataset:"original",forecastDataset:"original",changeDataset:"original",scaleDataset:"original",motion:!0,cardGlow:.35},argTypes:{...Ce,variant:{name:"Вариант",options:Se,control:{type:"select",labels:_}},size:{name:"Размер",options:be,control:{type:"inline-radio",labels:{s:"S",m:"M",l:"L"}}},cardRadius:{name:"Скругление, px",control:{type:"range",min:0,max:32,step:1}},accent:Pe,cardGlow:Ae,curve:d({straight:"Прямая",smooth:"Сглаженная"},"Линия"),stroke:{name:"Толщина линии, px",control:{type:"range",min:1,max:5,step:.5}},fill:{name:"Заливка под линией",description:"Варианты forecast, change и scale.",control:{type:"range",min:0,max:1,step:.05}},glow:{name:"Свечение точки",control:{type:"range",min:0,max:1,step:.05}},ticks:d({skip:"Прореженные",quarters:"По кварталам"},"Подписи оси"),motion:{name:"Анимация",control:"boolean"},valueDigits:Me,forecastMode:{...d({trend:"По тренду",provided:"Из данных"},"Источник прогноза"),description:"Внешние прогнозные значения есть в наборе «Обращения с внешним прогнозом»."},forecastMonth:{name:"Текущий месяц прогноза",description:"Введите номер от 1 до 12. Пустое значение берётся из набора.",control:{type:"number",min:1,max:12,step:1}},changeMonth:{name:"Конец окна сравнения с январём",description:"Введите номер от 1 до 12. По умолчанию используется последний месяц набора.",control:{type:"number",min:1,max:12,step:1}},scaleMonth:{name:"Конец окна шкалы",description:"Введите номер от 1 до 12. По умолчанию используется последний месяц набора.",control:{type:"number",min:1,max:12,step:1}}}};function Ue(e,a=e.variant){const{size:r,cardRadius:t,motion:n,accent:s,cardGlow:u,valueDigits:o,curve:i,stroke:w,fill:we,glow:Le,ticks:Ne}=e,g={size:r,cardRadius:t,motion:n,accent:s,cardGlow:u,appearance:{curve:i,stroke:w,fill:we,glow:Le,ticks:Ne},valueDigits:o};switch(a){case"ends":return{...g,variant:a,data:We[e.endsDataset]};case"forecast":{const M=qe[e.forecastDataset];return{...g,variant:a,data:{...M,currentMonth:e.forecastMonth??M.currentMonth,forecastMode:e.forecastMode??M.forecastMode}}}case"change":return{...g,variant:a,data:Ge[e.changeDataset],currentMonth:e.changeMonth};case"scale":return{...g,variant:a,data:Be[e.scaleDataset],currentMonth:e.scaleMonth};default:return{...g,variant:"pair",data:$e[e.pairDataset]}}}function He(e,a){return{...e,year:e.year-1,months:a.map((r,t)=>({month:t+1,value:r}))}}function E(e,a=e.variant){var u;const r=Ue(e,a);let t,n,s;switch(r.variant){case"pair":{const{data:o}=r,i=o.points.slice(0,Math.ceil(o.points.length/2));t=Fe[e.pairDataset],n=`По ${(u=i[i.length-1])==null?void 0:u.label}`,s={...r,data:{...o,points:i}};break}case"ends":{const{data:o}=r,i=o.periods.slice(0,Math.ceil(o.periods.length/2));t=`${o.year}`,n=`До ${i[i.length-1]}`,s={...r,data:{...o,periods:i,series:o.series.map(w=>({...w,values:w.values.slice(0,i.length)}))}};break}case"forecast":{const{currentMonth:o,forecastMode:i}=r.data;s={...r,data:{...Oe[e.forecastDataset],currentMonth:o,forecastMode:i}},t=String(r.data.year),n=String(s.data.year);break}default:{const o=r.variant==="change"?_e[e.changeDataset]:Re[e.scaleDataset];s={...r,data:He(r.data,o)},t=String(r.data.year),n=String(s.data.year);break}}return[{label:t,value:"current",props:r},{label:n,value:"previous",props:s}]}function q(e){return be.map(a=>({label:a.toUpperCase(),reports:E({...e,size:a})}))}function W(e){return Se.map(a=>({label:_[a],reports:E(e,a)}))}function De({reports:e}){const[a,r]=A.useState(e[0].value),t=e.find(({value:s})=>s===a)??e[0],n=e.map(({label:s,value:u})=>({label:s,value:u}));return c.jsxDEV(k,{...t.props,periodLabel:t.label,action:{label:"Подробнее",onClick:Ve},headerSelect:{label:"Период",value:t.value,options:n,onChange:r}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:392,columnNumber:5},this)}function xe({cards:e}){return c.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:10},children:e.map(({label:a,reports:r})=>c.jsxDEV("div",{style:{maxWidth:"100%"},children:[c.jsxDEV("p",{children:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:422,columnNumber:11},this),c.jsxDEV(De,{reports:r},r[0].props.data.title,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:423,columnNumber:11},this)]},a,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:421,columnNumber:9},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:412,columnNumber:5},this)}function l(e,a){var r;return{...(r=T.argTypes)==null?void 0:r[e],if:{arg:"variant",eq:a}}}const ke={pairDataset:l("pairDataset","pair"),endsDataset:l("endsDataset","ends"),forecastDataset:l("forecastDataset","forecast"),changeDataset:l("changeDataset","change"),scaleDataset:l("scaleDataset","scale"),forecastMode:l("forecastMode","forecast"),forecastMonth:l("forecastMonth","forecast"),changeMonth:l("changeMonth","change"),scaleMonth:l("scaleMonth","scale")},O=ve({type:"dynamic"},"lastLevel"),Te=["forecastMode","forecastMonth","changeMonth","scaleMonth"];function m(e,a){return{...a&&{args:{variant:a}},parameters:{controls:{include:z(T.argTypes,e)},docs:{source:{...O,transform:(r,{args:t})=>j([{reports:E(t,a)}])}}},render:r=>{const t=E(r,a);return c.jsxDEV(De,{reports:t},t[0].props.data.title,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:481,columnNumber:9},this)}}}const F=["size","cardRadius","curve","stroke","motion","valueDigits"],$=[...F,"fill","glow","ticks"],h={name:"Сравнение двух рядов",...m(["pairDataset",...F,"glow"],"pair")},f={name:"Подписи у концов линий",...m(["endsDataset",...F,"ticks"],"ends")},y={name:"Прогноз пунктиром",...m(["forecastDataset",...$,"forecastMode","forecastMonth"],"forecast")},v={name:"Шкала по данным",...m(["scaleDataset",...$,"scaleMonth"],"scale")},b={name:"Изменение от начала года",...m(["changeDataset",...$,"changeMonth"],"change")},S={name:"Песочница",...m(["variant","size",...R,...Je,...Te]),argTypes:ke},C={name:"Размеры",argTypes:ke,parameters:{controls:{include:z(T.argTypes,["variant",...R])},docs:{source:{...O,transform:(e,{args:a})=>j(q(a))}}},render:e=>c.jsxDEV(xe,{cards:q(e)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:555,columnNumber:21},void 0)},D={name:"Варианты",parameters:{controls:{include:z(T.argTypes,["size",...R,...Te])},docs:{source:{...O,transform:(e,{args:a})=>j(W(a))}}},render:e=>c.jsxDEV(xe,{cards:W(e)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:576,columnNumber:21},void 0)},x={name:"Загрузка и ошибка",...ve({code:Ie,type:"code"}),render:()=>c.jsxDEV(ze,{example:V,controls:[je(["m","s","l"]),{label:"Вариант",options:[...["pair","ends","forecast","change","scale"].map(e=>({label:_[e],props:{variant:e}})),{label:"Вариант станет известен после загрузки",props:{variant:"unknown"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TrendCard/TrendCard.stories.tsx",lineNumber:583,columnNumber:5},void 0)};var I,J,U;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Сравнение двух рядов',
  ...cardStory(['pairDataset', ...lineArgs, 'glow'], 'pair')
}`,...(U=(J=h.parameters)==null?void 0:J.docs)==null?void 0:U.source}}};var H,K,Q;f.parameters={...f.parameters,docs:{...(H=f.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Подписи у концов линий',
  ...cardStory(['endsDataset', ...lineArgs, 'ticks'], 'ends')
}`,...(Q=(K=f.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var X,Y,Z;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Прогноз пунктиром',
  ...cardStory(['forecastDataset', ...calendarLineArgs, 'forecastMode', 'forecastMonth'], 'forecast')
}`,...(Z=(Y=y.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ae,re;v.parameters={...v.parameters,docs:{...(ee=v.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  name: 'Шкала по данным',
  ...cardStory(['scaleDataset', ...calendarLineArgs, 'scaleMonth'], 'scale')
}`,...(re=(ae=v.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};var te,ne,se;b.parameters={...b.parameters,docs:{...(te=b.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'Изменение от начала года',
  ...cardStory(['changeDataset', ...calendarLineArgs, 'changeMonth'], 'change')
}`,...(se=(ne=b.parameters)==null?void 0:ne.docs)==null?void 0:se.source}}};var oe,ie,ce;S.parameters={...S.parameters,docs:{...(oe=S.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'Песочница',
  ...cardStory(['variant', 'size', ...datasetArgs, ...appearanceArgs, ...stateArgs]),
  argTypes: selectionControls
}`,...(ce=(ie=S.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var ue,le,de;C.parameters={...C.parameters,docs:{...(ue=C.parameters)==null?void 0:ue.docs,source:{originalSource:`{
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
}`,...(de=(le=C.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var pe,me,ge;D.parameters={...D.parameters,docs:{...(pe=D.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(ge=(me=D.parameters)==null?void 0:me.docs)==null?void 0:ge.source}}};var he,fe,ye;x.parameters={...x.parameters,docs:{...(he=x.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...storySourceDoc({
    code: loadStatesCode,
    type: 'code'
  }),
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
}`,...(ye=(fe=x.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};const Ke=["Pair","Ends","Forecast","Scale","Change","Playground","Sizes","Variants","LoadStates"],sa=Object.freeze(Object.defineProperty({__proto__:null,Change:b,Ends:f,Forecast:y,LoadStates:x,Pair:h,Playground:S,Scale:v,Sizes:C,Variants:D,__namedExportsOrder:Ke,default:T},Symbol.toStringTag,{value:"Module"}));export{x as L,S as P,C as S,sa as T,D as V};
