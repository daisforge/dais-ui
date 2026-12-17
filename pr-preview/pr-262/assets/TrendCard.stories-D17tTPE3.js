import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./storySourceDoc-CZAtbknf.js";import{a as o,i as ee,n as te,o as ne,r as re,s as ie,t as s}from"./showTemplateAction-DHzp_p7u.js";import{a as ae,i as oe,n as se,r as ce,t as le}from"./loadStatesSourceDoc-DrORGZch.js";import{i as c,n as l,r as u,t as ue}from"./TrendCard-BKcSUxpa.js";import{a as de,c as fe,i as pe,l as me,n as he,o as ge,r as _e,s as ve,t as ye,u as be}from"./demo-data-CQqJ9jTK.js";function d({initialLoadState:e=`loading`,size:t=`m`,variant:n=`pair`}){let[r,i]=(0,f.useState)(e),a=(0,f.useCallback)(async()=>{i(`loading`),await new Promise(e=>{window.setTimeout(e,1200)}),i(`ready`)},[]);if(r!==`ready`){let e={size:t,loadState:r,onRetry:a};return n===`unknown`?(0,p.jsx)(u,{...e}):(0,p.jsx)(u,{...y[n],...e})}return(0,p.jsx)(u,{...y[n===`unknown`?`pair`:n],size:t})}var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{c(),f=n(),p=r(),m=`Поступления по каналам`,h=`млн ₽`,g=[{name:`Онлайн`},{name:`Офис`}],_=[{id:`2026-01`,label:`Янв`,values:[38,42]},{id:`2026-02`,label:`Фев`,values:[43,40]},{id:`2026-03`,label:`Мар`,values:[48,39]}],v={title:`Поступления онлайн`,year:2026,unit:h,label:g[0].name,months:_.map(({values:e},t)=>({month:t+1,value:e[0]}))},y={pair:{variant:`pair`,data:{title:m,year:2026,unit:h,series:g,points:_}},ends:{variant:`ends`,data:{title:m,year:2026,unit:h,periods:_.map(({label:e})=>e),series:g.map(({name:e},t)=>({id:e,label:e,values:_.map(({values:e})=>e[t]??null)}))}},forecast:{variant:`forecast`,data:{title:v.title,year:v.year,unit:h,currentMonth:v.months.length,periods:[...v.months.map(({month:e,value:t})=>({month:e,actual:t,plan:42})),{month:4,plan:45},{month:5,plan:46},{month:6,plan:47}]}},change:{variant:`change`,data:v},scale:{variant:`scale`,data:v}};try{d.displayName=`LoadStatesExample`,d.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/TrendCard/types.ts`,name:`TrendCardOptions`}],description:`Компоновка карточки.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/TrendCard/types.ts`,name:`TrendCardOptions`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | "l" | undefined`}},variant:{defaultValue:{value:`pair`},declarations:[{fileName:`storybook/src/stories/TrendCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"scale" | "unknown" | "pair" | "ends" | "forecast" | "change" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/TrendCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var xe;function x(){return(x=e((()=>{xe=`import {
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
  pair: {
    variant: 'pair',
    data: { title, year: 2026, unit, series: channels, points },
  },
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
`;try{LoadStatesExample.displayName=`LoadStatesExample`,LoadStatesExample.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`packages/storybook/src/stories/TrendCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/TrendCard/types.ts`,name:`TrendCardOptions`}],description:`Компоновка карточки.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/TrendCard/types.ts`,name:`TrendCardOptions`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | "l" | undefined`}},variant:{defaultValue:{value:`pair`},declarations:[{fileName:`storybook/src/stories/TrendCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"scale" | "unknown" | "pair" | "ends" | "forecast" | "change" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/TrendCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}function S(e){let t=e.map(({reports:e},t)=>`const reports${t+1} = ${JSON.stringify(e,null,2)} satisfies Reports;`),n=e.map(({label:e},t)=>`      <div style={{ maxWidth: '100%' }}>
        <p>{${JSON.stringify(e)}}</p>
        <ExampleCard reports={reports${t+1}} />
      </div>`);return`import { TrendCard, type TrendCardProps } from '@daisforge/ui';
import { useState } from 'react';

type Report = { label: string; value: string; props: TrendCardProps };
type Reports = readonly [Report, Report];

${t.join(`

`)}

function ExampleCard({ reports }: { reports: Reports }) {
  const [period, setPeriod] = useState(reports[0].value);
  const report = reports.find(({ value }) => value === period) ?? reports[0];
  const options = reports.map(({ label, value }) => ({ label, value }));

  return (
    <TrendCard
      {...report.props}
      periodLabel={report.label}
      action={${re.action}}
      headerSelect={{ label: 'Период', value: report.value, options, onChange: setPeriod }}
    />
  );
}

export default function Example() {
  return (
${e.length===1?`    <ExampleCard reports={reports1} />`:`    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 10 }}>
${n.join(`
`)}
    </div>`}
  );
}`}function C(){return(C=e((()=>{s()})))()}var Se=t({Change:()=>Y,Ends:()=>K,Forecast:()=>q,LoadStates:()=>$,Pair:()=>G,Playground:()=>X,Scale:()=>J,Sizes:()=>Z,Variants:()=>Q,__namedExportsOrder:()=>Te,default:()=>B});function w(e,t=`Данные`){return{name:t,options:Object.keys(e),control:{type:`select`,labels:e}}}function T(e,t,n){return t===`provided`?{...e,currentMonth:n,forecastMode:t}:{...e,currentMonth:n,forecastMode:t,periods:e.periods.map(({month:e,actual:t,plan:n})=>({month:e,actual:t,plan:n}))}}function Ce(e,t=e.variant){let{size:n,accent:r,valueDigits:i}=e,a={size:n,accent:r,valueDigits:i};switch(t){case`ends`:return{...a,variant:t,better:e.better,data:he[e.endsDataset]};case`forecast`:{let n=_e[e.forecastDataset];return{...a,variant:t,better:e.better,data:T(n,e.forecastMode??n.forecastMode,e.forecastMonth??n.currentMonth)}}case`change`:return{...a,variant:t,data:ye[e.changeDataset],currentMonth:e.changeMonth,better:e.better};case`scale`:return{...a,variant:t,data:fe[e.scaleDataset],currentMonth:e.scaleMonth};default:return{...a,variant:`pair`,better:e.better,data:be[e.pairDataset]}}}function we(e,t){return{...e,year:e.year-1,months:t.map((e,t)=>({month:t+1,value:e}))}}function E(e,t=e.variant){let n=Ce(e,t),r,i,a;switch(n.variant){case`pair`:{let{data:t}=n,o=t.points.slice(0,Math.ceil(t.points.length/2));r=me[e.pairDataset],i=`По ${o[o.length-1]?.label}`,a={...n,data:{...t,points:o}};break}case`ends`:{let{data:e}=n,t=e.periods.slice(0,Math.ceil(e.periods.length/2));r=`${e.year}`,i=`До ${t[t.length-1]}`,a={...n,data:{...e,periods:t,series:e.series.map(e=>({...e,values:e.values.slice(0,t.length)}))}};break}case`forecast`:{let{currentMonth:t,forecastMode:o}=n.data;a={...n,data:T(ge[e.forecastDataset],o,t)},r=String(n.data.year),i=String(a.data.year);break}default:{let t=n.variant===`change`?de[e.changeDataset]:ve[e.scaleDataset];a={...n,data:we(n.data,t)},r=String(n.data.year),i=String(a.data.year);break}}return[{label:r,value:`current`,props:n},{label:i,value:`previous`,props:a}]}function D(e){return l.map(t=>({label:t.toUpperCase(),reports:E({...e,size:t})}))}function O(e){return I.map(t=>({label:F[t],reports:E(e,t)}))}function k({reports:e}){let[t,n]=(0,N.useState)(e[0].value),r=e.find(({value:e})=>e===t)??e[0],i=e.map(({label:e,value:t})=>({label:e,value:t}));return(0,P.jsx)(u,{...r.props,periodLabel:r.label,action:{label:`Подробнее`,onClick:te},headerSelect:{label:`Период`,value:r.value,options:i,onChange:n}})}function A({cards:e}){return(0,P.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:10},children:e.map(({label:e,reports:t})=>(0,P.jsxs)(`div`,{style:{maxWidth:`100%`},children:[(0,P.jsx)(`p`,{children:e}),(0,P.jsx)(k,{reports:t},t[0].props.data.title)]},e))})}function j(e,t){return{...B.argTypes?.[e],if:{arg:`variant`,eq:t}}}function M(e,t){return{...t&&{args:{variant:t}},parameters:{controls:{include:o(B.argTypes,e)},docs:{source:{...H,transform:(e,{args:n})=>S([{reports:E(n,t)}])}}},render:e=>{let n=E(e,t);return(0,P.jsx)(k,{reports:n},n[0].props.data.title)}}}var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,Te;function Ee(){return(Ee=e((()=>{ie(),a(),c(),ue(),N=n(),oe(),le(),s(),pe(),b(),x(),C(),P=r(),F={pair:`Сравнение двух рядов`,ends:`Подписи у концов линий`,forecast:`Прогноз пунктиром`,scale:`Шкала по данным`,change:`Изменение от начала года`},I=[`pair`,`ends`,`forecast`,`scale`,`change`],L={pairDataset:w({balances:`Остатки на счетах`,support:`Обращения поддержки`},`Два ряда`),endsDataset:w({original:`Продажи по каналам`,alternate:`Платежи по каналам`,external:`Обращения по неделям`},`Ряды с подписями`),forecastDataset:w({original:`Продажи`,alternate:`Новые клиенты`,provided:`Обращения с внешним прогнозом`},`Факт, план и прогноз`),changeDataset:w({original:`Продажи`,alternate:`Объём переводов`,operating:`Операционный результат`},`Изменение с января`),scaleDataset:w({original:`Численность`,alternate:`Активные карты`,resolutionRate:`Доля решённых обращений`},`Шкала по данным`)},R=Object.keys(L),z=[`accent`,`better`,`valueDigits`],B={title:`Графики/TrendCard`,component:u,tags:[`!autodocs`],args:{variant:`pair`,size:`s`,pairDataset:`balances`,endsDataset:`original`,forecastDataset:`original`,changeDataset:`original`,scaleDataset:`original`},argTypes:{...L,variant:{name:`Вариант`,options:I,control:{type:`select`,labels:F}},size:{name:`Размер`,options:l,control:{type:`inline-radio`,labels:{s:`S`,m:`M`,l:`L`}}},accent:ee,valueDigits:ne,forecastMode:{...w({trend:`По тренду`,provided:`Из данных`},`Источник прогноза`),description:`Внешние прогнозные значения есть в наборе «Обращения с внешним прогнозом».`},forecastMonth:{name:`Текущий месяц прогноза`,description:`Введите номер от 1 до 12. Пустое значение берётся из набора.`,control:{type:`number`,min:1,max:12,step:1}},better:w({up:`Выше — лучше`,down:`Ниже — лучше`},`Оценка изменения`),changeMonth:{name:`Конец окна сравнения с январём`,description:`Введите номер от 1 до 12. По умолчанию используется последний месяц набора.`,control:{type:`number`,min:1,max:12,step:1}},scaleMonth:{name:`Конец окна шкалы`,description:`Введите номер от 1 до 12. По умолчанию используется последний месяц набора.`,control:{type:`number`,min:1,max:12,step:1}}}},V={pairDataset:j(`pairDataset`,`pair`),endsDataset:j(`endsDataset`,`ends`),forecastDataset:j(`forecastDataset`,`forecast`),changeDataset:j(`changeDataset`,`change`),scaleDataset:j(`scaleDataset`,`scale`),forecastMode:j(`forecastMode`,`forecast`),forecastMonth:j(`forecastMonth`,`forecast`),changeMonth:j(`changeMonth`,`change`),better:{...B.argTypes?.better,if:{arg:`variant`,neq:`scale`}},scaleMonth:j(`scaleMonth`,`scale`)},H=i({type:`dynamic`},`lastLevel`),U=[`forecastMode`,`forecastMonth`,`changeMonth`,`scaleMonth`],W=[`size`,`accent`,`valueDigits`],G={name:`Сравнение двух рядов`,...M([`pairDataset`,...W,`better`],`pair`)},K={name:`Подписи у концов линий`,...M([`endsDataset`,...W,`better`],`ends`)},q={name:`Прогноз пунктиром`,...M([`forecastDataset`,...W,`better`,`forecastMode`,`forecastMonth`],`forecast`)},J={name:`Шкала по данным`,...M([`scaleDataset`,...W,`scaleMonth`],`scale`)},Y={name:`Изменение от начала года`,...M([`changeDataset`,...W,`changeMonth`,`better`],`change`)},X={name:`Песочница`,...M([`variant`,`size`,...R,...z,...U]),argTypes:V},Z={name:`Размеры`,argTypes:V,parameters:{controls:{include:o(B.argTypes,[`variant`,...R])},docs:{source:{...H,transform:(e,{args:t})=>S(D(t))}},screenshot:{reducedMotion:!0}},render:e=>(0,P.jsx)(A,{cards:D(e)})},Q={name:`Варианты`,parameters:{controls:{include:o(B.argTypes,[`size`,...R,...U])},docs:{source:{...H,transform:(e,{args:t})=>S(O(t))}},screenshot:{reducedMotion:!0}},render:e=>(0,P.jsx)(A,{cards:O(e)})},$={name:`Загрузка и ошибка`,...se(xe),render:()=>(0,P.jsx)(ce,{example:d,controls:[ae([`m`,`s`,`l`]),{label:`Вариант`,options:[...[`pair`,`ends`,`forecast`,`change`,`scale`].map(e=>({label:F[e],props:{variant:e}})),{label:`Вариант станет известен после загрузки`,props:{variant:`unknown`}}]}]})},Te=[`Pair`,`Ends`,`Forecast`,`Scale`,`Change`,`Playground`,`Sizes`,`Variants`,`LoadStates`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Сравнение двух рядов',
  ...cardStory(['pairDataset', ...lineArgs, 'better'], 'pair')
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Подписи у концов линий',
  ...cardStory(['endsDataset', ...lineArgs, 'better'], 'ends')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Прогноз пунктиром',
  ...cardStory(['forecastDataset', ...lineArgs, 'better', 'forecastMode', 'forecastMonth'], 'forecast')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Шкала по данным',
  ...cardStory(['scaleDataset', ...lineArgs, 'scaleMonth'], 'scale')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Изменение от начала года',
  ...cardStory(['changeDataset', ...lineArgs, 'changeMonth', 'better'], 'change')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  ...cardStory(['variant', 'size', ...datasetArgs, ...appearanceArgs, ...stateArgs]),
  argTypes: selectionControls
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
    },
    // Галерея одновременно анимирует несколько графиков Recharts: программный
    // рендерер стенда отрисовывает кадры JS-анимации секундами, и захват
    // расходует на ожидание большую часть бюджета.
    screenshot: {
      reducedMotion: true
    }
  },
  render: args => <TrendGallery cards={getSizes(args)} />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
    },
    // Галерея одновременно анимирует несколько графиков Recharts: программный
    // рендерер стенда отрисовывает кадры JS-анимации секундами, и захват
    // расходует на ожидание большую часть бюджета.
    screenshot: {
      reducedMotion: true
    }
  },
  render: args => <TrendGallery cards={getVariants(args)} />
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}export{G as a,Z as c,Ee as d,$ as i,Se as l,K as n,X as o,q as r,J as s,Y as t,Q as u};