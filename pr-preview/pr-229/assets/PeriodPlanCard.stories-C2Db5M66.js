import{r as _,b as d}from"./react-UEdzNlUe.js";import{a as ie,c as ue,s as le}from"./showTemplateAction-BCHVaACs.js";import{s as Z}from"./storySourceDoc-DI6d-aYW.js";import{w as h,e as C,a as de}from"./index-Dgmteq0e.js";import{P as V,p as E,i as ce}from"./PeriodPlanCard-CBmrUSRC.js";import{L as pe,p as me,l as ge}from"./loadStatesSourceDoc-DYxqwbr-.js";import{r as y}from"./data-BSK7nbLP.js";function j({initialLoadState:e="loading",size:a="m"}){const[n,t]=_.useState(e),o=_.useCallback(async()=>{t("loading"),await new Promise(s=>{window.setTimeout(s,1200)}),t("ready")},[]);return n!=="ready"?d.jsxDEV(V,{size:a,loadState:n,onRetry:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx",lineNumber:29,columnNumber:12},this):d.jsxDEV(V,{size:a,data:{title:"Отгружено заказов",unit:"шт.",targetPerPeriod:80,currentPeriodId:"2026-03",periods:[{id:"2026-01",label:"Янв",actual:73},{id:"2026-02",label:"Фев",actual:89},{id:"2026-03",label:"Мар",actual:86}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx",lineNumber:33,columnNumber:5},this)}try{j.displayName="LoadStatesExample",j.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"PeriodPlanCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const be=`import {
  PeriodPlanCard,
  type PeriodPlanCardProps,
} from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<PeriodPlanCardProps, 'size'>;

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 'm',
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
    return <PeriodPlanCard size={size} loadState={loadState} onRetry={retry} />;
  }

  return (
    <PeriodPlanCard
      size={size}
      data={{
        title: 'Отгружено заказов',
        unit: 'шт.',
        targetPerPeriod: 80,
        currentPeriodId: '2026-03',
        periods: [
          { id: '2026-01', label: 'Янв', actual: 73 },
          { id: '2026-02', label: 'Фев', actual: 89 },
          { id: '2026-03', label: 'Мар', actual: 86 },
        ],
      }}
    />
  );
}
`,{useArgs:Pe}=__STORYBOOK_MODULE_PREVIEW_API__,Se={title:"Графики/Аналитические шаблоны/Факт и план/Факт по периодам и общий план (PeriodPlanCard)",component:V,tags:["!autodocs"]},T="Продажи корпоративным клиентам по долгосрочным договорам";function B({scenario:e="sales",size:a="m",title:n,selection:t,onSelectionChange:o,accent:s,valueDigits:p,appearance:m,tooltip:g,showAction:i=!0,showRangeSelect:b=!0}){const u=y[e],[c,f]=_.useState(t),P=t??c,N=o??f,S=u.find(({value:r})=>r===(P==null?void 0:P.rangeValue))??u[0],l=n?{...S.data,title:n}:S.data,w=l.periods.find(({id:r})=>r===(P==null?void 0:P.periodId))??l.periods.find(({id:r})=>r===l.currentPeriodId),$=(w==null?void 0:w.id)??l.currentPeriodId;return d.jsxDEV(V,{data:l,periodLabel:S.label,size:a,accent:s,valueDigits:p,appearance:m,tooltip:g,selectedPeriodId:$,onSelectedPeriodChange:r=>N({rangeValue:S.value,periodId:r}),headerSelect:b?{label:e==="sales"?"Год продаж":"Неделя обращений",value:S.value,options:u.map(({label:r,value:O})=>({label:r,value:O})),onChange:r=>N({rangeValue:r})}:void 0,action:i?{label:`Действие шаблона «${l.title}»`,onClick:le}:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:83,columnNumber:5},this)}function ee({children:e}){return d.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"start"},children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:119,columnNumber:5},this)}async function ae(e,a){const n=await h(e).findAllByRole("article",{name:a});await C(n).toHaveLength(E.length),await de(async()=>{const t=n.map(o=>{var f;const s=o.querySelector(".recharts-surface"),p=o.querySelectorAll(".recharts-bar-rectangle path"),m=h(o).getByRole("button",{name:/Действие шаблона/}),g=o.getBoundingClientRect(),i=m.getBoundingClientRect(),b=h(o).getByRole("heading",{level:4}).getBoundingClientRect(),u=h(o).getByRole("combobox").getBoundingClientRect(),c=(f=o.querySelector("header"))==null?void 0:f.getBoundingClientRect();return{plot:((s==null?void 0:s.getBoundingClientRect().height)??0)>64,bars:p.length>1,action:i.bottom<=g.bottom&&i.right<=g.right,header:c!=null&&Math.abs(u.top-c.top)<2&&Math.abs(u.right-c.right)<2&&b.right<=u.left}});await C(t).toEqual(n.map(()=>({plot:!0,bars:!0,action:!0,header:!0})))})}function x(e){return`period-${e}`}const L=[...y.sales,...y.support],ne=Object.fromEntries(L.map(({value:e,data:a})=>[x(e),a.currentPeriodId])),ye=Object.fromEntries(L.map(({value:e,data:a})=>[x(e),{name:"Выбранный период",if:{arg:"rangeValue",eq:e},options:a.periods.map(({id:n})=>n),control:{type:"select",labels:Object.fromEntries(a.periods.map(({id:n,fullLabel:t,label:o})=>[n,t??o]))}}])),R={rangeValue:y.sales[0].value,size:"m",...ne,showAction:!0,showRangeSelect:!0,showDataTooltip:!0,tooltipShowDelay:300,tooltipAnimated:!0,...ce};function te(e){return y.support.some(({value:a})=>a===e)?"support":"sales"}function oe({bandFill:e,labels:a}){return{bandFill:e,labels:a}}function re({showDataTooltip:e,tooltipShowDelay:a,tooltipAnimated:n}){return e?{showDelay:a,animated:n}:!1}function I(e,{sizes:a=[e.size],title:n,name:t="PeriodPlanExample",includePreamble:o=!0}={}){const{rangeValue:s,accent:p,valueDigits:m,showAction:g,showRangeSelect:i}=e,b=te(s),u=y[b],c=u.find(({value:v})=>v===s)??u[0],f=i?u:[c],P=e[x(c.value)]??c.data.currentPeriodId,N=b==="sales"?"Год продаж":"Неделя обращений",S=f.map(v=>n?{...v,data:{...v.data,title:n}}:v),l=a.length>1,w=`data={data}
      periodLabel={range.label}${p?`
      accent=${JSON.stringify(p)}`:""}${m===void 0?"":`
      valueDigits={${m}}`}
      appearance={${JSON.stringify(oe(e))}}
      tooltip={${JSON.stringify(re(e))}}
      selectedPeriodId={selectedPeriodId}
      onSelectedPeriodChange={(periodId) => setSelection({ rangeValue: range.value, periodId })}${i?`
      headerSelect={{
        label: ${JSON.stringify(N)},
        value: range.value,
        options: ranges.map(({ label, value }) => ({ label, value })),
        onChange: (rangeValue) => setSelection({ rangeValue }),
      }}`:""}${g?`
      action={{
        label: 'Действие шаблона «' + data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`:""}`,$=`import { PeriodPlanCard, type PeriodPlanData${l?", type PeriodPlanSize":""} } from '@daisforge/ui';
import { useState } from 'react';

`,r=JSON.stringify(S,null,2).replace(/\n/g,`
  `),O=l?`function ${t}Card({ size }: { size: PeriodPlanSize })`:`export function ${t}()`,se=l?`

export function ${t}() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {(${JSON.stringify(a)} as const).map((size) => (
        <${t}Card key={size} size={size} />
      ))}
    </div>
  );
}`:"";return`${o?$:""}${O} {
  const ranges: { value: string; label: string; data: PeriodPlanData }[] = ${r};
  const [selection, setSelection] = useState<{ rangeValue: string; periodId?: string }>({
    rangeValue: ${JSON.stringify(c.value)},
    periodId: ${JSON.stringify(P)},
  });
  const range = ranges.find(({ value }) => value === selection.rangeValue) ?? ranges[0]!;
  const { data } = range;
  const selectedPeriodId = selection.periodId ?? data.currentPeriodId;

  return (
    <PeriodPlanCard
      size=${l?"{size}":JSON.stringify(a[0])}
      ${w}
    />
  );
}${se}`}const D={name:"Песочница",parameters:{docs:{description:{story:"Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован."},source:{type:"dynamic",transform:(e,a)=>I(a.args)}}},args:R,argTypes:{data:{table:{disable:!0}},size:{name:"Размер",options:E,control:"inline-radio"},headerSelect:{table:{disable:!0}},periodLabel:{table:{disable:!0}},action:{table:{disable:!0}},appearance:{table:{disable:!0}},tooltip:{table:{disable:!0}},selectedPeriodId:{table:{disable:!0}},onSelectedPeriodChange:{table:{disable:!0}},rangeValue:{name:"Набор данных",options:L.map(({value:e})=>e),control:{type:"select",labels:Object.fromEntries(L.map(({value:e,label:a,data:n})=>[e,`${n.title} · ${a}`]))}},...ye,showAction:{name:"Кнопка действия",control:"boolean"},showRangeSelect:{name:"Переключатель диапазона",control:"boolean"},accent:ue,valueDigits:ie,bandFill:{name:"Ширина столбцов, %",control:{type:"range",min:30,max:90,step:2}},labels:{name:"Значения над столбцами",control:"boolean"},showDataTooltip:{name:"Подсказки над столбцами",control:"boolean"},tooltipShowDelay:{name:"Задержка подсказки, мс",if:{arg:"showDataTooltip"},control:{type:"number",min:0,step:50}},tooltipAnimated:{name:"Плавное появление подсказки",if:{arg:"showDataTooltip"},control:"boolean"}},render:function(){const[a,n]=Pe(),{rangeValue:t,accent:o,valueDigits:s,size:p,showAction:m,showRangeSelect:g}=a;return d.jsxDEV(B,{size:p,scenario:te(t),selection:{rangeValue:t,periodId:a[x(t)]},onSelectionChange:({rangeValue:i,periodId:b})=>n({rangeValue:i,[x(i)]:b??ne[x(i)]}),accent:o,valueDigits:s,appearance:oe(a),tooltip:re(a),showAction:m,showRangeSelect:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:421,columnNumber:7},this)},play:async({args:e,canvasElement:a})=>{const n=h(a);await C(await n.findByRole("button",{name:/^Ноябрь 2026/,pressed:!0})).toHaveAccessibleName(/84/),await C(n.queryByRole("tree")).not.toBeInTheDocument(),e.showAction&&await C(n.getByRole("button",{name:/Действие шаблона/})).toBeVisible()}},z={name:"Размеры",...Z({code:I(R,{sizes:E})}),render:()=>d.jsxDEV(ee,{children:E.map(e=>d.jsxDEV(B,{size:e},e,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:466,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:464,columnNumber:5},void 0),play:({canvasElement:e})=>ae(e,"Продажи")},A={name:"Варианты",...Z({code:[I(R,{sizes:E,title:T,name:"LongTitleExample"}),I({...R,size:"s",rangeValue:y.support[0].value},{name:"SupportExample",includePreamble:!1})].join(`

`)}),render:()=>d.jsxDEV(ee,{children:[E.map(e=>d.jsxDEV(B,{size:e,title:T},e,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:498,columnNumber:9},void 0)),d.jsxDEV(B,{scenario:"support",size:"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:500,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:496,columnNumber:5},void 0),play:async({canvasElement:e})=>{await ae(e,T),await C(h(e).getByRole("article",{name:"Обработано обращений"})).toBeVisible()}},k={name:"Загрузка и ошибка",...ge(be),render:()=>d.jsxDEV(pe,{example:j,controls:[me(["m","s","l"])]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:517,columnNumber:5},void 0)};var F,q,J;D.parameters={...D.parameters,docs:{...(F=D.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Песочница',
  parameters: {
    docs: {
      description: {
        story: 'Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован.'
      },
      source: {
        type: 'dynamic',
        transform: (_source: string, context: {
          args: PlaygroundArgs;
        }) => exampleSource(context.args)
      }
    }
  },
  args: defaultArgs,
  argTypes: {
    data: {
      table: {
        disable: true
      }
    },
    size: {
      name: 'Размер',
      options: periodPlanSizes,
      control: 'inline-radio'
    },
    headerSelect: {
      table: {
        disable: true
      }
    },
    periodLabel: {
      table: {
        disable: true
      }
    },
    action: {
      table: {
        disable: true
      }
    },
    appearance: {
      table: {
        disable: true
      }
    },
    tooltip: {
      table: {
        disable: true
      }
    },
    selectedPeriodId: {
      table: {
        disable: true
      }
    },
    onSelectedPeriodChange: {
      table: {
        disable: true
      }
    },
    rangeValue: {
      name: 'Набор данных',
      options: demoRanges.map(({
        value
      }) => value),
      control: {
        type: 'select',
        labels: Object.fromEntries(demoRanges.map(({
          value,
          label,
          data
        }) => [value, \`\${data.title} · \${label}\`]))
      }
    },
    ...periodControls,
    showAction: {
      name: 'Кнопка действия',
      control: 'boolean'
    },
    showRangeSelect: {
      name: 'Переключатель диапазона',
      control: 'boolean'
    },
    accent: chartCardAccentControl,
    valueDigits: chartCardValueDigitsControl,
    bandFill: {
      name: 'Ширина столбцов, %',
      control: {
        type: 'range',
        min: 30,
        max: 90,
        step: 2
      }
    },
    labels: {
      name: 'Значения над столбцами',
      control: 'boolean'
    },
    showDataTooltip: {
      name: 'Подсказки над столбцами',
      control: 'boolean'
    },
    tooltipShowDelay: {
      name: 'Задержка подсказки, мс',
      if: {
        arg: 'showDataTooltip'
      },
      control: {
        type: 'number',
        min: 0,
        step: 50
      }
    },
    tooltipAnimated: {
      name: 'Плавное появление подсказки',
      if: {
        arg: 'showDataTooltip'
      },
      control: 'boolean'
    }
  },
  render: function Render() {
    const [args, updateArgs] = useArgs<PlaygroundArgs>();
    const {
      rangeValue,
      accent,
      valueDigits,
      size,
      showAction,
      showRangeSelect
    } = args;
    return <PeriodPlanExample size={size} scenario={getScenario(rangeValue)} selection={{
      rangeValue,
      periodId: args[periodArg(rangeValue)]
    }} onSelectionChange={({
      rangeValue: nextRange,
      periodId
    }) => updateArgs({
      rangeValue: nextRange,
      [periodArg(nextRange)]: periodId ?? defaultPeriods[periodArg(nextRange)]
    })} accent={accent} valueDigits={valueDigits} appearance={getAppearance(args)} tooltip={getTooltip(args)} showAction={showAction} showRangeSelect={showRangeSelect} />;
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole('button', {
      name: /^Ноябрь 2026/,
      pressed: true
    })).toHaveAccessibleName(/84/);
    await expect(canvas.queryByRole('tree')).not.toBeInTheDocument();
    if (args.showAction) {
      await expect(canvas.getByRole('button', {
        name: /Действие шаблона/
      })).toBeVisible();
    }
  }
}`,...(J=(q=D.parameters)==null?void 0:q.docs)==null?void 0:J.source}}};var M,H,W;z.parameters={...z.parameters,docs:{...(M=z.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: exampleSource(defaultArgs, {
      sizes: periodPlanSizes
    })
  }),
  render: () => <SizeExamples>
      {periodPlanSizes.map(size => <PeriodPlanExample key={size} size={size} />)}
    </SizeExamples>,
  play: ({
    canvasElement
  }) => checkSizeLayouts(canvasElement, 'Продажи')
}`,...(W=(H=z.parameters)==null?void 0:H.docs)==null?void 0:W.source}}};var G,K,U;A.parameters={...A.parameters,docs:{...(G=A.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: [exampleSource(defaultArgs, {
      sizes: periodPlanSizes,
      title: longTitle,
      name: 'LongTitleExample'
    }), exampleSource({
      ...defaultArgs,
      size: 's',
      rangeValue: rangesByScenario.support[0].value
    }, {
      name: 'SupportExample',
      includePreamble: false
    })].join('\\n\\n')
  }),
  render: () => <SizeExamples>
      {periodPlanSizes.map(size => <PeriodPlanExample key={size} size={size} title={longTitle} />)}
      <PeriodPlanExample scenario="support" size="s" />
    </SizeExamples>,
  play: async ({
    canvasElement
  }) => {
    await checkSizeLayouts(canvasElement, longTitle);
    await expect(within(canvasElement).getByRole('article', {
      name: 'Обработано обращений'
    })).toBeVisible();
  }
}`,...(U=(K=A.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,Q,X;k.parameters={...k.parameters,docs:{...(Y=k.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's', 'l'])]} />
}`,...(X=(Q=k.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};const fe=["Playground","Sizes","Variants","LoadStates"],ze=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:k,Playground:D,Sizes:z,Variants:A,__namedExportsOrder:fe,default:Se},Symbol.toStringTag,{value:"Module"}));export{ze as P,D as a};
