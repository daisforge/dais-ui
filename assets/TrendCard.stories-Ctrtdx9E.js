import{r as P,j as c}from"./react-DYHuXpTF.js";import{t as Te,a as Le,c as Me,b as j,s as Ee}from"./showTemplateAction-CsdmAz_s.js";import{s as Ae}from"./storySourceDoc-DI6d-aYW.js";import{T,t as fe}from"./TrendCard-D4Dr6aAT.js";import{L as Pe,p as we,l as ze}from"./loadStatesSourceDoc-Da6MyHSR.js";import{p as je,a as ke,b as _e,t as Re,c as Oe,r as Ve,d as Fe,f as $e,e as Be}from"./demo-data-DnIbguGO.js";const F="Поступления по каналам",M="млн ₽",w=[{name:"Онлайн"},{name:"Офис"}],E=[{id:"2026-01",label:"Янв",values:[38,42]},{id:"2026-02",label:"Фев",values:[43,40]},{id:"2026-03",label:"Мар",values:[48,39]}],p={title:"Поступления онлайн",year:2026,unit:M,label:w[0].name,months:E.map(({values:e},a)=>({month:a+1,value:e[0]}))},$={pair:{variant:"pair",data:{title:F,unit:M,series:w,points:E}},ends:{variant:"ends",data:{title:F,year:2026,unit:M,periods:E.map(({label:e})=>e),series:w.map(({name:e},a)=>({id:e,label:e,values:E.map(({values:t})=>t[a]??null)}))}},forecast:{variant:"forecast",data:{title:p.title,year:p.year,unit:M,currentMonth:p.months.length,periods:[...p.months.map(({month:e,value:a})=>({month:e,actual:a,plan:42})),{month:4,plan:45},{month:5,plan:46},{month:6,plan:47}]}},change:{variant:"change",data:p},scale:{variant:"scale",data:p}};function z({initialLoadState:e="loading",size:a="m",variant:t="pair"}){const[n,s]=P.useState(e),r=P.useCallback(async()=>{s("loading"),await new Promise(o=>{window.setTimeout(o,1200)}),s("ready")},[]);if(n!=="ready"){const o={size:a,loadState:n,onRetry:r};return t==="unknown"?c.jsx(T,{...o}):c.jsx(T,{...$[t],...o})}return c.jsx(T,{...$[t==="unknown"?"pair":t],size:a})}try{z.displayName="LoadStatesExample",z.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"TrendCardProps"}},variant:{defaultValue:{value:"pair"},description:"",name:"variant",required:!1,type:{name:"any"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Ne=`import {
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
`;function k(e){const a=e.map(({reports:n},s)=>`const reports${s+1} = ${JSON.stringify(n,null,2)} satisfies Reports;`),t=e.map(({label:n},s)=>`      <div style={{ maxWidth: '100%' }}>
        <p>{${JSON.stringify(n)}}</p>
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
}`}const _={pair:"Сравнение двух рядов",ends:"Подписи у концов линий",forecast:"Прогноз пунктиром",scale:"Шкала по данным",change:"Изменение от начала года"},ve=["pair","ends","forecast","scale","change"];function d(e,a="Данные"){return{name:a,options:Object.keys(e),control:{type:"select",labels:e}}}const Se={pairDataset:d({balances:"Остатки на счетах",support:"Обращения поддержки"},"Два ряда"),endsDataset:d({original:"Продажи по каналам",alternate:"Платежи по каналам",external:"Обращения по неделям"},"Ряды с подписями"),forecastDataset:d({original:"Продажи",alternate:"Новые клиенты",provided:"Обращения с внешним прогнозом"},"Факт, план и прогноз"),changeDataset:d({original:"Продажи",alternate:"Объём переводов",operating:"Операционный результат"},"Изменение с января"),scaleDataset:d({original:"Численность",alternate:"Активные карты",resolutionRate:"Доля решённых обращений"},"Шкала по данным")},R=Object.keys(Se),qe=["accent","better","valueDigits"],m={title:"Графики/TrendCard",component:T,tags:["!autodocs"],args:{variant:"pair",size:"s",pairDataset:"balances",endsDataset:"original",forecastDataset:"original",changeDataset:"original",scaleDataset:"original"},argTypes:{...Se,variant:{name:"Вариант",options:ve,control:{type:"select",labels:_}},size:{name:"Размер",options:fe,control:{type:"inline-radio",labels:{s:"S",m:"M",l:"L"}}},accent:Me,valueDigits:Le,forecastMode:{...d({trend:"По тренду",provided:"Из данных"},"Источник прогноза"),description:"Внешние прогнозные значения есть в наборе «Обращения с внешним прогнозом»."},forecastMonth:{name:"Текущий месяц прогноза",description:"Введите номер от 1 до 12. Пустое значение берётся из набора.",control:{type:"number",min:1,max:12,step:1}},better:d({up:"Выше — лучше",down:"Ниже — лучше"},"Оценка изменения"),changeMonth:{name:"Конец окна сравнения с январём",description:"Введите номер от 1 до 12. По умолчанию используется последний месяц набора.",control:{type:"number",min:1,max:12,step:1}},scaleMonth:{name:"Конец окна шкалы",description:"Введите номер от 1 до 12. По умолчанию используется последний месяц набора.",control:{type:"number",min:1,max:12,step:1}}}};function ye(e,a,t){return a==="provided"?{...e,currentMonth:t,forecastMode:a}:{...e,currentMonth:t,forecastMode:a,periods:e.periods.map(({month:n,actual:s,plan:r})=>({month:n,actual:s,plan:r}))}}function We(e,a=e.variant){const{size:t,accent:n,valueDigits:s}=e,r={size:t,accent:n,valueDigits:s};switch(a){case"ends":return{...r,variant:a,better:e.better,data:Be[e.endsDataset]};case"forecast":{const o=$e[e.forecastDataset];return{...r,variant:a,better:e.better,data:ye(o,e.forecastMode??o.forecastMode,e.forecastMonth??o.currentMonth)}}case"change":return{...r,variant:a,data:Fe[e.changeDataset],currentMonth:e.changeMonth,better:e.better};case"scale":return{...r,variant:a,data:Ve[e.scaleDataset],currentMonth:e.scaleMonth};default:return{...r,variant:"pair",better:e.better,data:Oe[e.pairDataset]}}}function Ge(e,a){return{...e,year:e.year-1,months:a.map((t,n)=>({month:n+1,value:t}))}}function A(e,a=e.variant){var o;const t=We(e,a);let n,s,r;switch(t.variant){case"pair":{const{data:i}=t,l=i.points.slice(0,Math.ceil(i.points.length/2));n=Re[e.pairDataset],s=`По ${(o=l[l.length-1])==null?void 0:o.label}`,r={...t,data:{...i,points:l}};break}case"ends":{const{data:i}=t,l=i.periods.slice(0,Math.ceil(i.periods.length/2));n=`${i.year}`,s=`До ${l[l.length-1]}`,r={...t,data:{...i,periods:l,series:i.series.map(V=>({...V,values:V.values.slice(0,l.length)}))}};break}case"forecast":{const{currentMonth:i,forecastMode:l}=t.data;r={...t,data:ye(_e[e.forecastDataset],l,i)},n=String(t.data.year),s=String(r.data.year);break}default:{const i=t.variant==="change"?je[e.changeDataset]:ke[e.scaleDataset];r={...t,data:Ge(t.data,i)},n=String(t.data.year),s=String(r.data.year);break}}return[{label:n,value:"current",props:t},{label:s,value:"previous",props:r}]}function B(e){return fe.map(a=>({label:a.toUpperCase(),reports:A({...e,size:a})}))}function N(e){return ve.map(a=>({label:_[a],reports:A(e,a)}))}function be({reports:e}){const[a,t]=P.useState(e[0].value),n=e.find(({value:r})=>r===a)??e[0],s=e.map(({label:r,value:o})=>({label:r,value:o}));return c.jsx(T,{...n.props,periodLabel:n.label,action:{label:"Подробнее",onClick:Ee},headerSelect:{label:"Период",value:n.value,options:s,onChange:t}})}function Ce({cards:e}){return c.jsx("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:10},children:e.map(({label:a,reports:t})=>c.jsxs("div",{style:{maxWidth:"100%"},children:[c.jsx("p",{children:a}),c.jsx(be,{reports:t},t[0].props.data.title)]},a))})}function u(e,a){var t;return{...(t=m.argTypes)==null?void 0:t[e],if:{arg:"variant",eq:a}}}var q;const De={pairDataset:u("pairDataset","pair"),endsDataset:u("endsDataset","ends"),forecastDataset:u("forecastDataset","forecast"),changeDataset:u("changeDataset","change"),scaleDataset:u("scaleDataset","scale"),forecastMode:u("forecastMode","forecast"),forecastMonth:u("forecastMonth","forecast"),changeMonth:u("changeMonth","change"),better:{...(q=m.argTypes)==null?void 0:q.better,if:{arg:"variant",neq:"scale"}},scaleMonth:u("scaleMonth","scale")},O=Ae({type:"dynamic"},"lastLevel"),xe=["forecastMode","forecastMonth","changeMonth","scaleMonth"];function g(e,a){return{...a&&{args:{variant:a}},parameters:{controls:{include:j(m.argTypes,e)},docs:{source:{...O,transform:(t,{args:n})=>k([{reports:A(n,a)}])}}},render:t=>{const n=A(t,a);return c.jsx(be,{reports:n},n[0].props.data.title)}}}const L=["size","accent","valueDigits"],h={name:"Сравнение двух рядов",...g(["pairDataset",...L,"better"],"pair")},f={name:"Подписи у концов линий",...g(["endsDataset",...L,"better"],"ends")},v={name:"Прогноз пунктиром",...g(["forecastDataset",...L,"better","forecastMode","forecastMonth"],"forecast")},S={name:"Шкала по данным",...g(["scaleDataset",...L,"scaleMonth"],"scale")},y={name:"Изменение от начала года",...g(["changeDataset",...L,"changeMonth","better"],"change")},b={name:"Песочница",...g(["variant","size",...R,...qe,...xe]),argTypes:De},C={name:"Размеры",argTypes:De,parameters:{controls:{include:j(m.argTypes,["variant",...R])},docs:{source:{...O,transform:(e,{args:a})=>k(B(a))}}},render:e=>c.jsx(Ce,{cards:B(e)})},D={name:"Варианты",parameters:{controls:{include:j(m.argTypes,["size",...R,...xe])},docs:{source:{...O,transform:(e,{args:a})=>k(N(a))}}},render:e=>c.jsx(Ce,{cards:N(e)})},x={name:"Загрузка и ошибка",...ze(Ne),render:()=>c.jsx(Pe,{example:z,controls:[we(["m","s","l"]),{label:"Вариант",options:[...["pair","ends","forecast","change","scale"].map(e=>({label:_[e],props:{variant:e}})),{label:"Вариант станет известен после загрузки",props:{variant:"unknown"}}]}]})};var W,G,I;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Сравнение двух рядов',
  ...cardStory(['pairDataset', ...lineArgs, 'better'], 'pair')
}`,...(I=(G=h.parameters)==null?void 0:G.docs)==null?void 0:I.source}}};var J,U,H;f.parameters={...f.parameters,docs:{...(J=f.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Подписи у концов линий',
  ...cardStory(['endsDataset', ...lineArgs, 'better'], 'ends')
}`,...(H=(U=f.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};var K,Q,X;v.parameters={...v.parameters,docs:{...(K=v.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Прогноз пунктиром',
  ...cardStory(['forecastDataset', ...lineArgs, 'better', 'forecastMode', 'forecastMonth'], 'forecast')
}`,...(X=(Q=v.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,Z,ee;S.parameters={...S.parameters,docs:{...(Y=S.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Шкала по данным',
  ...cardStory(['scaleDataset', ...lineArgs, 'scaleMonth'], 'scale')
}`,...(ee=(Z=S.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,te,ne;y.parameters={...y.parameters,docs:{...(ae=y.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Изменение от начала года',
  ...cardStory(['changeDataset', ...lineArgs, 'changeMonth', 'better'], 'change')
}`,...(ne=(te=y.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var re,se,oe;b.parameters={...b.parameters,docs:{...(re=b.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: 'Песочница',
  ...cardStory(['variant', 'size', ...datasetArgs, ...appearanceArgs, ...stateArgs]),
  argTypes: selectionControls
}`,...(oe=(se=b.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ie,ce,le;C.parameters={...C.parameters,docs:{...(ie=C.parameters)==null?void 0:ie.docs,source:{originalSource:`{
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
}`,...(le=(ce=C.parameters)==null?void 0:ce.docs)==null?void 0:le.source}}};var ue,de,pe;D.parameters={...D.parameters,docs:{...(ue=D.parameters)==null?void 0:ue.docs,source:{originalSource:`{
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
}`,...(he=(ge=x.parameters)==null?void 0:ge.docs)==null?void 0:he.source}}};const Ie=["Pair","Ends","Forecast","Scale","Change","Playground","Sizes","Variants","LoadStates"],Ye=Object.freeze(Object.defineProperty({__proto__:null,Change:y,Ends:f,Forecast:v,LoadStates:x,Pair:h,Playground:b,Scale:S,Sizes:C,Variants:D,__namedExportsOrder:Ie,default:m},Symbol.toStringTag,{value:"Module"}));export{y as C,f as E,v as F,x as L,h as P,S,Ye as T,D as V,b as a,C as b};
