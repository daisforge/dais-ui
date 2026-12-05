import{r as L,j as n}from"./react-DYHuXpTF.js";import{a as be,c as ge,b as w,s as Se}from"./showTemplateAction-CsdmAz_s.js";import{s as ve}from"./storySourceDoc-DI6d-aYW.js";import{w as xe,e as K}from"./index-BmaccWcy.js";import{K as x}from"./KpiCard-DiRtMKyN.js";import{L as fe,p as Ce,l as he}from"./loadStatesSourceDoc-Da6MyHSR.js";import{g as ue,k as Le}from"./demo-data-Dm50UcvP.js";const Ee={number:{},comparison:{compare:{base:88,label:"к прошлой неделе"},layout:"bars"},sparkline:{series:[{label:"10 ноя",value:85},{label:"17 ноя",value:88},{label:"24 ноя",value:92}]},plan:{plan:100,expected:.9}};function E({initialLoadState:e="loading",size:a="s",layout:r="comparison"}){const[t,o]=L.useState(e),s=L.useCallback(async()=>{o("loading"),await new Promise(l=>{window.setTimeout(l,1200)}),o("ready")},[]),u={...Ee[r],title:"Доля выполненных заявок",size:a};return t!=="ready"?n.jsx(x,{...u,loadState:t,onRetry:s}):n.jsx(x,{...u,value:92,unit:"%"})}try{E.displayName="LoadStatesExample",E.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:"KpiCardProps"}},layout:{defaultValue:{value:"comparison"},description:"",name:"layout",required:!1,type:{name:"enum",value:[{value:'"number"'},{value:'"comparison"'},{value:'"sparkline"'},{value:'"plan"'}]}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const we=`import {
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
`,D=["number","delta","spark","progress"],le=["xs","s"],ie={openDetails:!0,showPeriodSelect:!0},pe={number:"Одно число",delta:"Изменение показателя",spark:"Показатель с мини-графиком",progress:"Выполнение плана"},i={title:"Графики/KpiCard",component:x,tags:["!autodocs"],args:{variant:"number",dataset:"original",size:"s",numberLayout:"plain",comparisonLayout:"plain",sparkShape:"line",showValue:!0,showExpected:!0,...ie},argTypes:{variant:{name:"Вариант",options:D,control:{type:"select",labels:pe}},dataset:{name:"Данные",options:["original","alternate"],control:{type:"inline-radio",labels:{original:"Финансы и численность",alternate:"ИТ и поддержка"}}},size:{name:"Размер",options:le,control:{type:"inline-radio",labels:{xs:"XS",s:"S"}}},numberLayout:{name:"Число в S",options:["plain","big"],control:{type:"inline-radio",labels:{plain:"Обычное",big:"Крупное"}}},comparisonLayout:{name:"Сравнение в S",options:["plain","bars","delta"],control:{type:"inline-radio",labels:{plain:"Изменение в подписи",bars:"Две полосы",delta:"Крупная разница"}}},sparkShape:{name:"Мини-график в XS",options:["line","dots","columns"],control:{type:"inline-radio",labels:{line:"Линия",dots:"Точки",columns:"Столбики"}}},better:{name:"Благоприятное изменение",options:["up","down"],control:{type:"inline-radio",labels:{up:"Рост",down:"Снижение"}}},showValue:{name:"Есть значение",control:"boolean"},valueOverride:{name:"Значение показателя",description:"Пустое поле оставляет значение из выбранного набора.",control:"number",if:{arg:"showValue",truthy:!0}},plan:{name:"Плановое значение",description:"Пустое поле оставляет план из выбранного набора.",control:{type:"number",min:1}},showExpected:{name:"Отметка планового темпа",control:"boolean"},expected:{name:"Плановый темп",description:"Доля плана на отчётную дату от 0 до 1. Учитывается, когда включена отметка планового темпа. Пустое поле оставляет долю из выбранного набора.",control:{type:"number",min:0,max:1,step:.01}},accent:ge,valueDigits:be,openDetails:{name:"Действие «Подробнее»",control:"boolean"},showPeriodSelect:{name:"Выбор периода в шапке",control:"boolean"}}};function De(e,a=e.variant,r){const t=ue(a,r)[e.dataset],{size:o,sparkShape:s,accent:u}=e,l={...t,size:o,value:e.showValue?e.valueOverride??t.value:null,valueDigits:e.valueDigits??t.valueDigits,accent:u??t.accent};switch(a){case"delta":return{...l,layout:e.comparisonLayout,better:e.better??t.better};case"spark":return{...l,sparkShape:s};case"progress":return{...l,better:e.better??t.better,plan:e.plan??t.plan,expected:e.showExpected?e.expected??t.expected:void 0};default:return{...l,layout:e.numberLayout}}}function f(e,a=e.variant){function r(t){return{value:t,label:Le[t],props:De(e,a,t)}}return[r("2026-11"),r("2026-10")]}function A(e){return le.map(a=>f({...e,size:a}))}function B(e){return D.map(a=>f(e,a))}function ke({periods:e,openDetails:a,showPeriodSelect:r}){const[t,o]=L.useState(e[0].value),s=r&&e.find(u=>u.value===t)||e[0];return n.jsx(x,{...s.props,headerSelect:r?{label:"Период показателя",value:s.value,options:e.map(({label:u,value:l})=>({label:u,value:l})),onChange:o}:void 0,action:a?{label:"Подробнее",onClick:Se}:void 0})}function k({cards:e,labels:a,openDetails:r,showPeriodSelect:t}){const o=e.map((s,u)=>({label:a==null?void 0:a[u],periods:t?s:[s[0]]}));return`import { KpiCard, type KpiCardProps } from '@daisforge/ui';${t?`
import { useState } from 'react';`:""}

type Period = { value: string; label: string; props: KpiCardProps };
const cards: { label?: string; periods: [Period, ...Period[]] }[] = ${JSON.stringify(o,null,2)};

function KpiExample({ periods }: { periods: typeof cards[number]['periods'] }) {${t?`
  const [value, setValue] = useState(periods[0].value);
  const selection = periods.find((period) => period.value === value) ?? periods[0];`:`
  const [selection] = periods;`}
  return (
    <KpiCard
      {...selection.props}${t?`
      headerSelect={{
        label: 'Период показателя',
        value: selection.value,
        options: periods.map(({ label, value }) => ({ label, value })),
        onChange: setValue,
      }}`:""}${r?`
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
}`}function V({cards:e,labels:a,openDetails:r,showPeriodSelect:t}){return n.jsx("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:10},children:e.map((o,s)=>n.jsxs("div",{style:{maxWidth:"100%"},children:[(a==null?void 0:a[s])&&n.jsx("p",{children:a[s]}),n.jsx(ke,{periods:o,openDetails:r,showPeriodSelect:t})]},o[0].props.title+o[0].props.size))})}function p(e,a){var r;return{...(r=i.argTypes)==null?void 0:r[e],if:{arg:"variant",eq:a}}}var j;const ce={numberLayout:p("numberLayout","number"),comparisonLayout:p("comparisonLayout","delta"),sparkShape:p("sparkShape","spark"),better:(j=i.argTypes)==null?void 0:j.better,plan:p("plan","progress"),showExpected:p("showExpected","progress"),expected:p("expected","progress")},z=ve({type:"dynamic"},"lastLevel"),de=["accent"],P=["numberLayout","comparisonLayout","sparkShape"],C=["openDetails","showPeriodSelect"],_=["XS","S"],T=D.map(e=>pe[e]);function me(e,a){return{parameters:{controls:{include:w(i.argTypes,e)},docs:{source:{...z,transform:(r,{args:t})=>k({...t,cards:[f(t,a)]})}}},render:r=>n.jsx(V,{...r,cards:[f(r,a)]})}}const ye=["showValue","valueOverride","valueDigits"];function h(e,a){var o;const{original:r,alternate:t}=ue(e);return{...me(["dataset","size",...de,...ye,...a,...C],e),args:{...ie,variant:e},argTypes:{dataset:{...(o=i.argTypes)==null?void 0:o.dataset,control:{type:"inline-radio",labels:{original:r.title,alternate:t.title}}}}}}const c={name:"Одно число",...h("number",["numberLayout"])},d={name:"Изменение показателя",...h("delta",["comparisonLayout","better"])},m={name:"Показатель с мини-графиком",...h("spark",["sparkShape"])},y={name:"Выполнение плана",...h("progress",["better","plan","showExpected","expected"])},b={name:"Песочница",...me(["variant","dataset","size",...de,...P,...ye,"better","plan","showExpected","expected",...C]),argTypes:ce,play:async({args:e,canvasElement:a})=>{const r=xe(a);e.showPeriodSelect&&await K(r.getByRole("combobox",{name:"Период показателя"})).toBeVisible(),e.openDetails&&await K(r.getByRole("button",{name:"Подробнее"})).toBeVisible()}},g={name:"Размеры",argTypes:ce,parameters:{controls:{include:w(i.argTypes,["variant","dataset",...P,...C])},docs:{source:{...z,transform:(e,{args:a})=>k({...a,cards:A(a),labels:_})}}},render:e=>n.jsx(V,{...e,cards:A(e),labels:_})},S={name:"Варианты",parameters:{controls:{include:w(i.argTypes,["dataset","size",...P,"plan","showExpected","expected",...C])},docs:{source:{...z,transform:(e,{args:a})=>k({...a,cards:B(a),labels:T})}}},render:e=>n.jsx(V,{...e,cards:B(e),labels:T})},v={name:"Загрузка и ошибка",...he(we),render:()=>n.jsx(fe,{example:E,controls:[Ce(["s","xs"]),{label:"Содержимое",options:[{label:"Сравнение с базой",props:{layout:"comparison"}},{label:"Одно число",props:{layout:"number"}},{label:"Мини-график",props:{layout:"sparkline"}},{label:"Выполнение плана",props:{layout:"plan"}}]}]})};var O,F,R;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Одно число',
  ...variantStory('number', ['numberLayout'])
}`,...(R=(F=c.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var N,$,q;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Изменение показателя',
  ...variantStory('delta', ['comparisonLayout', 'better'])
}`,...(q=($=d.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var W,G,I;m.parameters={...m.parameters,docs:{...(W=m.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Показатель с мини-графиком',
  ...variantStory('spark', ['sparkShape'])
}`,...(I=(G=m.parameters)==null?void 0:G.docs)==null?void 0:I.source}}};var X,J,M;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Выполнение плана',
  ...variantStory('progress', ['better', 'plan', 'showExpected', 'expected'])
}`,...(M=(J=y.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var H,Q,U;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(ee=(Z=g.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,te,re;S.parameters={...S.parameters,docs:{...(ae=S.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(re=(te=S.parameters)==null?void 0:te.docs)==null?void 0:re.source}}};var oe,se,ne;v.parameters={...v.parameters,docs:{...(oe=v.parameters)==null?void 0:oe.docs,source:{originalSource:`{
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
}`,...(ne=(se=v.parameters)==null?void 0:se.docs)==null?void 0:ne.source}}};const Ve=["Value","Delta","Spark","Progress","Playground","Sizes","Variants","LoadStates"],je=Object.freeze(Object.defineProperty({__proto__:null,Delta:d,LoadStates:v,Playground:b,Progress:y,Sizes:g,Spark:m,Value:c,Variants:S,__namedExportsOrder:Ve,default:i},Symbol.toStringTag,{value:"Module"}));export{je as K,v as L,b as P,g as S,S as V};
