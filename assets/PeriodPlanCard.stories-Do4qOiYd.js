import{r as F,j as d}from"./react-DYHuXpTF.js";import{a as se,c as ie,s as le}from"./showTemplateAction-CsdmAz_s.js";import{s as Z}from"./storySourceDoc-DI6d-aYW.js";import{w as f,e as C,a as de}from"./index-Cg_e92qv.js";import{P as R,p as E,i as ce}from"./PeriodPlanCard-CyAnsMhw.js";import{L as pe,p as ge,l as me}from"./loadStatesSourceDoc-C4ZU0Agf.js";import{r as P}from"./data-kLAnM7lt.js";function k({initialLoadState:e="loading",size:a="m"}){const[n,t]=F.useState(e),o=F.useCallback(async()=>{t("loading"),await new Promise(u=>{window.setTimeout(u,1200)}),t("ready")},[]);return n!=="ready"?d.jsx(R,{size:a,loadState:n,onRetry:o}):d.jsx(R,{size:a,data:{title:"Отгружено заказов",unit:"шт.",targetPerPeriod:80,currentPeriodId:"2026-03",periods:[{id:"2026-01",label:"Янв",actual:73},{id:"2026-02",label:"Фев",actual:89},{id:"2026-03",label:"Мар",actual:86}]}})}try{k.displayName="LoadStatesExample",k.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"PeriodPlanCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Se=`import {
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
`,{useArgs:be}=__STORYBOOK_MODULE_PREVIEW_API__,ye={title:"Графики/PeriodPlanCard",component:R,tags:["!autodocs"]},j="Продажи корпоративным клиентам по долгосрочным договорам";function V({scenario:e="sales",size:a="m",title:n,selection:t,onSelectionChange:o,accent:u,valueDigits:p,appearance:g,tooltip:m,showAction:s=!0,showRangeSelect:S=!0}){const i=P[e],[c,h]=F.useState(t),b=t??c,L=o??h,y=i.find(({value:r})=>r===(b==null?void 0:b.rangeValue))??i[0],l=n?{...y.data,title:n}:y.data,x=l.periods.find(({id:r})=>r===(b==null?void 0:b.periodId))??l.periods.find(({id:r})=>r===l.currentPeriodId),T=(x==null?void 0:x.id)??l.currentPeriodId;return d.jsx(R,{data:l,better:"up",periodLabel:y.label,size:a,accent:u,valueDigits:p,appearance:g,tooltip:m,selectedPeriodId:T,onSelectedPeriodChange:r=>L({rangeValue:y.value,periodId:r}),headerSelect:S?{label:e==="sales"?"Год продаж":"Неделя обращений",value:y.value,options:i.map(({label:r,value:_})=>({label:r,value:_})),onChange:r=>L({rangeValue:r})}:void 0,action:s?{label:`Действие шаблона «${l.title}»`,onClick:le}:void 0})}function ee({children:e}){return d.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"start"},children:e})}async function ae(e,a){const n=await f(e).findAllByRole("article",{name:a});await C(n).toHaveLength(E.length),await de(async()=>{const t=n.map(o=>{var h;const u=o.querySelector(".recharts-surface"),p=o.querySelectorAll(".recharts-bar-rectangle path"),g=f(o).getByRole("button",{name:/Действие шаблона/}),m=o.getBoundingClientRect(),s=g.getBoundingClientRect(),S=f(o).getByRole("heading",{level:4}).getBoundingClientRect(),i=f(o).getByRole("combobox").getBoundingClientRect(),c=(h=o.querySelector("header"))==null?void 0:h.getBoundingClientRect();return{plot:((u==null?void 0:u.getBoundingClientRect().height)??0)>64,bars:p.length>1,action:s.bottom<=m.bottom&&s.right<=m.right,header:c!=null&&Math.abs(i.top-c.top)<2&&Math.abs(i.right-c.right)<2&&S.right<=i.left}});await C(t).toEqual(n.map(()=>({plot:!0,bars:!0,action:!0,header:!0})))})}function w(e){return`period-${e}`}const I=[...P.sales,...P.support],ne=Object.fromEntries(I.map(({value:e,data:a})=>[w(e),a.currentPeriodId])),Pe=Object.fromEntries(I.map(({value:e,data:a})=>[w(e),{name:"Выбранный период",if:{arg:"rangeValue",eq:e},options:a.periods.map(({id:n})=>n),control:{type:"select",labels:Object.fromEntries(a.periods.map(({id:n,fullLabel:t,label:o})=>[n,t??o]))}}])),$={rangeValue:P.sales[0].value,size:"m",...ne,showAction:!0,showRangeSelect:!0,showDataTooltip:!0,tooltipShowDelay:300,tooltipAnimated:!0,...ce};function te(e){return P.support.some(({value:a})=>a===e)?"support":"sales"}function oe({labels:e}){return{labels:e}}function re({showDataTooltip:e,tooltipShowDelay:a,tooltipAnimated:n}){return e?{showDelay:a,animated:n}:!1}function O(e,{sizes:a=[e.size],title:n,name:t="PeriodPlanExample",includePreamble:o=!0}={}){const{rangeValue:u,accent:p,valueDigits:g,showAction:m,showRangeSelect:s}=e,S=te(u),i=P[S],c=i.find(({value:v})=>v===u)??i[0],h=s?i:[c],b=e[w(c.value)]??c.data.currentPeriodId,L=S==="sales"?"Год продаж":"Неделя обращений",y=h.map(v=>n?{...v,data:{...v.data,title:n}}:v),l=a.length>1,x=`data={data}
      better="up"
      periodLabel={range.label}${p?`
      accent=${JSON.stringify(p)}`:""}${g===void 0?"":`
      valueDigits={${g}}`}
      appearance={${JSON.stringify(oe(e))}}
      tooltip={${JSON.stringify(re(e))}}
      selectedPeriodId={selectedPeriodId}
      onSelectedPeriodChange={(periodId) => setSelection({ rangeValue: range.value, periodId })}${s?`
      headerSelect={{
        label: ${JSON.stringify(L)},
        value: range.value,
        options: ranges.map(({ label, value }) => ({ label, value })),
        onChange: (rangeValue) => setSelection({ rangeValue }),
      }}`:""}${m?`
      action={{
        label: 'Действие шаблона «' + data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`:""}`,T=`import { PeriodPlanCard, type PeriodPlanData${l?", type PeriodPlanCardSize":""} } from '@daisforge/ui';
import { useState } from 'react';

`,r=JSON.stringify(y,null,2).replace(/\n/g,`
  `),_=l?`function ${t}Card({ size }: { size: PeriodPlanCardSize })`:`export function ${t}()`,ue=l?`

export function ${t}() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {(${JSON.stringify(a)} as const).map((size) => (
        <${t}Card key={size} size={size} />
      ))}
    </div>
  );
}`:"";return`${o?T:""}${_} {
  const ranges: { value: string; label: string; data: PeriodPlanData }[] = ${r};
  const [selection, setSelection] = useState<{ rangeValue: string; periodId?: string }>({
    rangeValue: ${JSON.stringify(c.value)},
    periodId: ${JSON.stringify(b)},
  });
  const range = ranges.find(({ value }) => value === selection.rangeValue) ?? ranges[0]!;
  const { data } = range;
  const selectedPeriodId = selection.periodId ?? data.currentPeriodId;

  return (
    <PeriodPlanCard
      size=${l?"{size}":JSON.stringify(a[0])}
      ${x}
    />
  );
}${ue}`}const z={name:"Песочница",parameters:{docs:{description:{story:"Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован."},source:{type:"dynamic",transform:(e,a)=>O(a.args)}}},args:$,argTypes:{data:{table:{disable:!0}},size:{name:"Размер",options:E,control:"inline-radio"},headerSelect:{table:{disable:!0}},periodLabel:{table:{disable:!0}},action:{table:{disable:!0}},appearance:{table:{disable:!0}},tooltip:{table:{disable:!0}},selectedPeriodId:{table:{disable:!0}},onSelectedPeriodChange:{table:{disable:!0}},rangeValue:{name:"Набор данных",options:I.map(({value:e})=>e),control:{type:"select",labels:Object.fromEntries(I.map(({value:e,label:a,data:n})=>[e,`${n.title} · ${a}`]))}},...Pe,showAction:{name:"Кнопка действия",control:"boolean"},showRangeSelect:{name:"Переключатель диапазона",control:"boolean"},accent:ie,valueDigits:se,labels:{name:"Значения над столбцами",control:"boolean"},showDataTooltip:{name:"Подсказки над столбцами",control:"boolean"},tooltipShowDelay:{name:"Задержка подсказки, мс",if:{arg:"showDataTooltip"},control:{type:"number",min:0,step:50}},tooltipAnimated:{name:"Плавное появление подсказки",if:{arg:"showDataTooltip"},control:"boolean"}},render:function(){const[a,n]=be(),{rangeValue:t,accent:o,valueDigits:u,size:p,showAction:g,showRangeSelect:m}=a;return d.jsx(V,{size:p,scenario:te(t),selection:{rangeValue:t,periodId:a[w(t)]},onSelectionChange:({rangeValue:s,periodId:S})=>n({rangeValue:s,[w(s)]:S??ne[w(s)]}),accent:o,valueDigits:u,appearance:oe(a),tooltip:re(a),showAction:g,showRangeSelect:m})},play:async({args:e,canvasElement:a})=>{const n=f(a);await C(await n.findByRole("button",{name:/^Ноябрь 2026/,pressed:!0})).toHaveAccessibleName(/84/),await C(n.queryByRole("tree")).not.toBeInTheDocument(),e.showAction&&await C(n.getByRole("button",{name:/Действие шаблона/})).toBeVisible()}},D={name:"Размеры",...Z({code:O($,{sizes:E})}),render:()=>d.jsx(ee,{children:E.map(e=>d.jsx(V,{size:e},e))}),play:({canvasElement:e})=>ae(e,"Продажи")},A={name:"Варианты",...Z({code:[O($,{sizes:E,title:j,name:"LongTitleExample"}),O({...$,size:"s",rangeValue:P.support[0].value},{name:"SupportExample",includePreamble:!1})].join(`

`)}),render:()=>d.jsxs(ee,{children:[E.map(e=>d.jsx(V,{size:e,title:j},e)),d.jsx(V,{scenario:"support",size:"s"})]}),play:async({canvasElement:e})=>{await ae(e,j),await C(f(e).getByRole("article",{name:"Обработано обращений"})).toBeVisible()}},B={name:"Загрузка и ошибка",...me(Se),render:()=>d.jsx(pe,{example:k,controls:[ge(["m","s","l"])]})};var N,q,J;z.parameters={...z.parameters,docs:{...(N=z.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
      options: periodPlanCardSizes,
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
}`,...(J=(q=z.parameters)==null?void 0:q.docs)==null?void 0:J.source}}};var M,H,W;D.parameters={...D.parameters,docs:{...(M=D.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: exampleSource(defaultArgs, {
      sizes: periodPlanCardSizes
    })
  }),
  render: () => <SizeExamples>
      {periodPlanCardSizes.map(size => <PeriodPlanExample key={size} size={size} />)}
    </SizeExamples>,
  play: ({
    canvasElement
  }) => checkSizeLayouts(canvasElement, 'Продажи')
}`,...(W=(H=D.parameters)==null?void 0:H.docs)==null?void 0:W.source}}};var G,K,U;A.parameters={...A.parameters,docs:{...(G=A.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: [exampleSource(defaultArgs, {
      sizes: periodPlanCardSizes,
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
      {periodPlanCardSizes.map(size => <PeriodPlanExample key={size} size={size} title={longTitle} />)}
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
}`,...(U=(K=A.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,Q,X;B.parameters={...B.parameters,docs:{...(Y=B.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's', 'l'])]} />
}`,...(X=(Q=B.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};const he=["Playground","Sizes","Variants","LoadStates"],De=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:B,Playground:z,Sizes:D,Variants:A,__namedExportsOrder:he,default:ye},Symbol.toStringTag,{value:"Module"}));export{De as P,z as a};
