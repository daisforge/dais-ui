import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./storySourceDoc-CZAtbknf.js";import{a as o,i as s,n as ee,o as c,s as te,t as ne}from"./showTemplateAction-CU99oQyr.js";import{a as re,i as ie,n as ae,r as oe,t as se}from"./loadStatesSourceDoc-CYJWsHW_.js";import{n as l,t as u}from"./KpiCard-BWRa8IQ0.js";import{n as ce,r as le,t as d}from"./demo-data-DfrPZ-OO.js";function f({initialLoadState:e=`loading`,size:t=`s`,layout:n=`comparison`}){let[r,i]=(0,p.useState)(e),a=(0,p.useCallback)(async()=>{i(`loading`),await new Promise(e=>{window.setTimeout(e,1200)}),i(`ready`)},[]),o={...h[n],title:`Доля выполненных заявок`,size:t};return r===`ready`?(0,m.jsx)(u,{...o,value:92,unit:`%`}):(0,m.jsx)(u,{...o,loadState:r,onRetry:a})}var p,m,h;function g(){return(g=e((()=>{l(),p=n(),m=r(),h={number:{},comparison:{compare:{base:88,label:`к прошлой неделе`},layout:`bars`},sparkline:{series:[{label:`10 ноя`,value:85},{label:`17 ноя`,value:88},{label:`24 ноя`,value:92}]},plan:{plan:100}};try{f.displayName=`LoadStatesExample`,f.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`s`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/KpiCard/types.ts`,name:`KpiCardProps`}],description:`Размер карточки.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/KpiCard/types.ts`,name:`KpiCardProps`},required:!1,tags:{default:`'s'`},type:{name:`KpiCardSize | undefined`}},layout:{defaultValue:{value:`comparison`},declarations:[{fileName:`storybook/src/stories/KpiCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`layout`,required:!1,tags:{},type:{name:`"number" | "plan" | "comparison" | "sparkline" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/KpiCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var _;function v(){return(v=e((()=>{_=`import {
  KpiCard,
  type KpiCardProps,
} from '@ui-kit/components/Charts/ChartCards/KpiCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

const layouts = {
  number: {},
  comparison: {
    compare: { base: 88, label: 'к прошлой неделе' },
    layout: 'bars',
  },
  sparkline: {
    series: [
      { label: '10 ноя', value: 85 },
      { label: '17 ноя', value: 88 },
      { label: '24 ноя', value: 92 },
    ],
  },
  plan: { plan: 100 },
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
`;try{LoadStatesExample.displayName=`LoadStatesExample`,LoadStatesExample.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/KpiCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`s`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/KpiCard/types.ts`,name:`KpiCardProps`}],description:`Размер карточки.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/KpiCard/types.ts`,name:`KpiCardProps`},required:!1,tags:{default:`'s'`},type:{name:`KpiCardSize | undefined`}},layout:{defaultValue:{value:`comparison`},declarations:[{fileName:`storybook/src/stories/KpiCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`layout`,required:!1,tags:{},type:{name:`"number" | "plan" | "comparison" | "sparkline" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/KpiCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var ue=t({Delta:()=>G,LoadStates:()=>Z,Playground:()=>J,Progress:()=>q,Sizes:()=>Y,Spark:()=>K,Value:()=>W,Variants:()=>X,__namedExportsOrder:()=>Q,default:()=>F});function de(e,t=e.variant,n){let r=d(t,n)[e.dataset],{size:i,sparkShape:a,accent:o}=e,s={...r,size:i,value:e.showValue?e.valueOverride??r.value:null,valueDigits:e.valueDigits??r.valueDigits,accent:o??r.accent};switch(t){case`delta`:return{...s,layout:e.comparisonLayout,better:e.better??r.better};case`spark`:return{...s,sparkShape:a};case`progress`:return{...s,better:e.better??r.better,plan:e.plan??r.plan,expected:e.expected};default:return{...s,layout:e.numberLayout}}}function y(e,t=e.variant){function n(n){return{value:n,label:le[n],props:de(e,t,n)}}return[n(`2026-11`),n(`2026-10`)]}function b(e){return M.map(t=>y({...e,size:t}))}function x(e){return j.map(t=>y(e,t))}function fe({periods:e,openDetails:t,showPeriodSelect:n}){let[r,i]=(0,D.useState)(e[0].value),a=n&&e.find(e=>e.value===r)||e[0];return(0,O.jsx)(u,{...a.props,headerSelect:n?{label:`Период показателя`,value:a.value,options:e.map(({label:e,value:t})=>({label:e,value:t})),onChange:i}:void 0,action:t?{label:`Подробнее`,onClick:ee}:void 0})}function S({cards:e,labels:t,openDetails:n,showPeriodSelect:r}){let i=e.map((e,n)=>({label:t?.[n],periods:r?e:[e[0]]}));return`import { KpiCard, type KpiCardProps } from '@daisforge/ui';${r?`
import { useState } from 'react';`:``}

type Period = { value: string; label: string; props: KpiCardProps };
const cards: { label?: string; periods: [Period, ...Period[]] }[] = ${JSON.stringify(i,null,2)};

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
      }}`:``}${n?`
      action={{ label: 'Подробнее', onClick: () => window.alert('Нажата стрелка шаблона') }}`:``}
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
}`}function C({cards:e,labels:t,openDetails:n,showPeriodSelect:r}){return(0,O.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:10},children:e.map((e,i)=>(0,O.jsxs)(`div`,{style:{maxWidth:`100%`},children:[t?.[i]&&(0,O.jsx)(`p`,{children:t[i]}),(0,O.jsx)(fe,{periods:e,openDetails:n,showPeriodSelect:r})]},e[0].props.title+e[0].props.size))})}function w(e,t){return{...F.argTypes?.[e],if:{arg:`variant`,eq:t}}}function T(e,t){return{parameters:{controls:{include:o(F.argTypes,e)},docs:{source:{...L,transform:(e,{args:n})=>S({...n,cards:[y(n,t)]})}}},render:e=>(0,O.jsx)(C,{...e,cards:[y(e,t)]})}}function E(e,t,n){let{original:r,alternate:i}=d(e);return{...T([`dataset`,`size`,...R,...U,...t,...B],e),args:{...N,variant:e,...n},argTypes:{dataset:{...F.argTypes?.dataset,control:{type:`inline-radio`,labels:{original:r.title,alternate:i.title}}}}}}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),a(),l(),D=n(),ie(),se(),ne(),ce(),g(),v(),O=r(),{expect:k,within:A}=__STORYBOOK_MODULE_TEST__,j=[`number`,`delta`,`spark`,`progress`],M=[`xs`,`s`],N={openDetails:!0,showPeriodSelect:!0},P={number:`Одно число`,delta:`Изменение показателя`,spark:`Показатель с мини-графиком`,progress:`Выполнение плана`},F={title:`Графики/KpiCard`,component:u,tags:[`!autodocs`],args:{variant:`number`,dataset:`original`,size:`s`,numberLayout:`plain`,comparisonLayout:`plain`,sparkShape:`line`,showValue:!0,...N},argTypes:{variant:{name:`Вариант`,options:j,control:{type:`select`,labels:P}},dataset:{name:`Данные`,options:[`original`,`alternate`],control:{type:`inline-radio`,labels:{original:`Финансы и численность`,alternate:`ИТ и поддержка`}}},size:{name:`Размер`,options:M,control:{type:`inline-radio`,labels:{xs:`XS`,s:`S`}}},numberLayout:{name:`Число в S`,options:[`plain`,`big`],control:{type:`inline-radio`,labels:{plain:`Обычное`,big:`Крупное`}}},comparisonLayout:{name:`Сравнение в S`,options:[`plain`,`bars`,`delta`],control:{type:`inline-radio`,labels:{plain:`Изменение в подписи`,bars:`Две полосы`,delta:`Крупная разница`}}},sparkShape:{name:`Мини-график в XS`,options:[`line`,`dots`,`columns`],control:{type:`inline-radio`,labels:{line:`Линия`,dots:`Точки`,columns:`Столбики`}}},better:{name:`Благоприятное изменение`,options:[`up`,`down`],control:{type:`inline-radio`,labels:{up:`Рост`,down:`Снижение`}}},showValue:{name:`Есть значение`,control:`boolean`},valueOverride:{name:`Значение показателя`,description:`Пустое поле оставляет значение из выбранного набора.`,control:`number`,if:{arg:`showValue`,truthy:!0}},plan:{name:`Плановое значение`,description:`Пустое поле оставляет план из выбранного набора.`,control:{type:`number`,min:1}},accent:s,valueDigits:c,openDetails:{name:`Действие «Подробнее»`,control:`boolean`},showPeriodSelect:{name:`Выбор периода в шапке`,control:`boolean`}}},I={numberLayout:w(`numberLayout`,`number`),comparisonLayout:w(`comparisonLayout`,`delta`),sparkShape:w(`sparkShape`,`spark`),better:F.argTypes?.better,plan:w(`plan`,`progress`)},L=i({type:`dynamic`},`lastLevel`),R=[`accent`],z=[`numberLayout`,`comparisonLayout`,`sparkShape`],B=[`openDetails`,`showPeriodSelect`],V=[`XS`,`S`],H=j.map(e=>P[e]),U=[`showValue`,`valueOverride`,`valueDigits`],W={name:`Одно число`,...E(`number`,[`numberLayout`])},G={name:`Изменение показателя`,...E(`delta`,[`comparisonLayout`,`better`])},K={name:`Показатель с мини-графиком`,...E(`spark`,[`sparkShape`])},q={name:`Выполнение плана`,...E(`progress`,[`better`,`plan`],{expected:.85})},J={name:`Песочница`,...T([`variant`,`dataset`,`size`,...R,...z,...U,`better`,`plan`,...B]),argTypes:I,play:async({args:e,canvasElement:t})=>{let n=A(t);e.showPeriodSelect&&await k(n.getByRole(`combobox`,{name:`Период показателя`})).toBeVisible(),e.openDetails&&await k(n.getByRole(`button`,{name:`Подробнее`})).toBeVisible()}},Y={name:`Размеры`,argTypes:I,parameters:{controls:{include:o(F.argTypes,[`variant`,`dataset`,...z,...B])},docs:{source:{...L,transform:(e,{args:t})=>S({...t,cards:b(t),labels:V})}}},render:e=>(0,O.jsx)(C,{...e,cards:b(e),labels:V})},X={name:`Варианты`,parameters:{controls:{include:o(F.argTypes,[`dataset`,`size`,...z,`plan`,...B])},docs:{source:{...L,transform:(e,{args:t})=>S({...t,cards:x(t),labels:H})}}},render:e=>(0,O.jsx)(C,{...e,cards:x(e),labels:H})},Z={name:`Загрузка и ошибка`,...ae(_),render:()=>(0,O.jsx)(oe,{example:f,controls:[re([`s`,`xs`]),{label:`Содержимое`,options:[{label:`Сравнение с базой`,props:{layout:`comparison`}},{label:`Одно число`,props:{layout:`number`}},{label:`Мини-график`,props:{layout:`sparkline`}},{label:`Выполнение плана`,props:{layout:`plan`}}]}]})},Q=[`Value`,`Delta`,`Spark`,`Progress`,`Playground`,`Sizes`,`Variants`,`LoadStates`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Одно число',
  ...variantStory('number', ['numberLayout'])
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Изменение показателя',
  ...variantStory('delta', ['comparisonLayout', 'better'])
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Показатель с мини-графиком',
  ...variantStory('spark', ['sparkShape'])
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Выполнение плана',
  ...variantStory('progress', ['better', 'plan'], {
    expected: 0.85
  })
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  ...cardStory(['variant', 'dataset', 'size', ...visualArgs, ...layoutArgs, ...valueArgs, 'better', 'plan', ...actionArgs]),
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Варианты',
  parameters: {
    controls: {
      include: chartCardControlNames(meta.argTypes, ['dataset', 'size', ...layoutArgs, 'plan', ...actionArgs])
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{X as a,Y as i,Z as n,$ as o,J as r,ue as t};