import{r as F,b as l}from"./react-UEdzNlUe.js";import{b as le,c as de,a as ce,s as pe}from"./showTemplateAction-msSe35X6.js";import{s as ae}from"./storySourceDoc-DI6d-aYW.js";import{w as C,e as x,a as me}from"./index-Dgmteq0e.js";import{P as N,p as E,i as ge}from"./PeriodPlanCard-C3bi2u9-.js";import{L as be,p as Pe,l as Se}from"./loadStatesSourceDoc-DYxqwbr-.js";import{r as f}from"./data-BSK7nbLP.js";function G({initialLoadState:e="loading",size:a="m"}){const[n,t]=F.useState(e),o=F.useCallback(async()=>{t("loading"),await new Promise(u=>{window.setTimeout(u,1200)}),t("ready")},[]);return n!=="ready"?l.jsxDEV(N,{size:a,loadState:n,onRetry:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx",lineNumber:29,columnNumber:12},this):l.jsxDEV(N,{size:a,data:{title:"Отгружено заказов",unit:"шт.",targetPerPeriod:80,currentPeriodId:"2026-03",periods:[{id:"2026-01",label:"Янв",actual:73},{id:"2026-02",label:"Фев",actual:89},{id:"2026-03",label:"Мар",actual:86}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx",lineNumber:33,columnNumber:5},this)}try{G.displayName="LoadStatesExample",G.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"PeriodPlanCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const ye=`import {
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
`,{useArgs:fe}=__STORYBOOK_MODULE_PREVIEW_API__,he={title:"Графики/Аналитические шаблоны/Факт и план/Факт по периодам и общий план (PeriodPlanCard)",component:N,tags:["!autodocs"]},j="Продажи корпоративным клиентам по долгосрочным договорам";function V({scenario:e="sales",size:a="m",title:n,selection:t,onSelectionChange:o,cardRadius:u,accent:P,cardGlow:g,valueDigits:p,appearance:m,tooltip:S,showAction:s=!0,showRangeSelect:d=!0}){const c=f[e],[h,O]=F.useState(t),b=t??h,k=o??O,y=c.find(({value:r})=>r===(b==null?void 0:b.rangeValue))??c[0],i=n?{...y.data,title:n}:y.data,D=i.periods.find(({id:r})=>r===(b==null?void 0:b.periodId))??i.periods.find(({id:r})=>r===i.currentPeriodId),T=(D==null?void 0:D.id)??i.currentPeriodId;return l.jsxDEV(N,{data:i,periodLabel:y.label,size:a,cardRadius:u,accent:P,cardGlow:g,valueDigits:p,appearance:m,tooltip:S,selectedPeriodId:T,onSelectedPeriodChange:r=>k({rangeValue:y.value,periodId:r}),headerSelect:d?{label:e==="sales"?"Год продаж":"Неделя обращений",value:y.value,options:c.map(({label:r,value:_})=>({label:r,value:_})),onChange:r=>k({rangeValue:r})}:void 0,action:s?{label:`Действие шаблона «${i.title}»`,onClick:pe}:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:91,columnNumber:5},this)}function ne({children:e}){return l.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"start"},children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:129,columnNumber:5},this)}async function te(e,a){const n=await C(e).findAllByRole("article",{name:a});await x(n).toHaveLength(E.length),await me(async()=>{const t=n.map(o=>{var c;const u=o.querySelector(".recharts-surface"),P=o.querySelectorAll(".recharts-bar-rectangle path"),g=C(o).getByRole("button",{name:/Действие шаблона/}),p=o.getBoundingClientRect(),m=g.getBoundingClientRect(),S=C(o).getByRole("heading",{level:4}).getBoundingClientRect(),s=C(o).getByRole("combobox").getBoundingClientRect(),d=(c=o.querySelector("header"))==null?void 0:c.getBoundingClientRect();return{plot:((u==null?void 0:u.getBoundingClientRect().height)??0)>64,bars:P.length>1,action:m.bottom<=p.bottom&&m.right<=p.right,header:d!=null&&Math.abs(s.top-d.top)<2&&Math.abs(s.right-d.right)<2&&S.right<=s.left}});await x(t).toEqual(n.map(()=>({plot:!0,bars:!0,action:!0,header:!0})))})}function w(e){return`period-${e}`}const L=[...f.sales,...f.support],oe=Object.fromEntries(L.map(({value:e,data:a})=>[w(e),a.currentPeriodId])),Ce=Object.fromEntries(L.map(({value:e,data:a})=>[w(e),{name:"Выбранный период",if:{arg:"rangeValue",eq:e},options:a.periods.map(({id:n})=>n),control:{type:"select",labels:Object.fromEntries(a.periods.map(({id:n,fullLabel:t,label:o})=>[n,t??o]))}}])),$={rangeValue:f.sales[0].value,size:"m",...oe,cardRadius:20,cardGlow:.35,showAction:!0,showRangeSelect:!0,showDataTooltip:!0,tooltipShowDelay:300,tooltipAnimated:!0,...ge};function re(e){return f.support.some(({value:a})=>a===e)?"support":"sales"}function ue({bandFill:e,radius:a,muted:n,labels:t}){return{bandFill:e,radius:a,muted:n,labels:t}}function se({showDataTooltip:e,tooltipShowDelay:a,tooltipAnimated:n}){return e?{showDelay:a,animated:n}:!1}function I(e,{sizes:a=[e.size],title:n,name:t="PeriodPlanExample",includePreamble:o=!0}={}){const{rangeValue:u,cardRadius:P,accent:g,cardGlow:p,valueDigits:m,showAction:S,showRangeSelect:s}=e,d=re(u),c=f[d],h=c.find(({value:v})=>v===u)??c[0],O=s?c:[h],b=e[w(h.value)]??h.data.currentPeriodId,k=d==="sales"?"Год продаж":"Неделя обращений",y=O.map(v=>n?{...v,data:{...v.data,title:n}}:v),i=a.length>1,D=`data={data}
      periodLabel={range.label}
      cardRadius={${P}}${g?`
      accent=${JSON.stringify(g)}`:""}${p===void 0?"":`
      cardGlow={${p}}`}${m===void 0?"":`
      valueDigits={${m}}`}
      appearance={${JSON.stringify(ue(e))}}
      tooltip={${JSON.stringify(se(e))}}
      selectedPeriodId={selectedPeriodId}
      onSelectedPeriodChange={(periodId) => setSelection({ rangeValue: range.value, periodId })}${s?`
      headerSelect={{
        label: ${JSON.stringify(k)},
        value: range.value,
        options: ranges.map(({ label, value }) => ({ label, value })),
        onChange: (rangeValue) => setSelection({ rangeValue }),
      }}`:""}${S?`
      action={{
        label: 'Действие шаблона «' + data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`:""}`,T=`import { PeriodPlanCard, type PeriodPlanData${i?", type PeriodPlanSize":""} } from '@daisforge/ui';
import { useState } from 'react';

`,r=JSON.stringify(y,null,2).replace(/\n/g,`
  `),_=i?`function ${t}Card({ size }: { size: PeriodPlanSize })`:`export function ${t}()`,ie=i?`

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
    rangeValue: ${JSON.stringify(h.value)},
    periodId: ${JSON.stringify(b)},
  });
  const range = ranges.find(({ value }) => value === selection.rangeValue) ?? ranges[0]!;
  const { data } = range;
  const selectedPeriodId = selection.periodId ?? data.currentPeriodId;

  return (
    <PeriodPlanCard
      size=${i?"{size}":JSON.stringify(a[0])}
      ${D}
    />
  );
}${ie}`}const A={name:"Песочница",parameters:{docs:{description:{story:"Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован."},source:{type:"dynamic",transform:(e,a)=>I(a.args)}}},args:$,argTypes:{data:{table:{disable:!0}},size:{name:"Размер",options:E,control:"inline-radio"},headerSelect:{table:{disable:!0}},periodLabel:{table:{disable:!0}},action:{table:{disable:!0}},appearance:{table:{disable:!0}},tooltip:{table:{disable:!0}},selectedPeriodId:{table:{disable:!0}},onSelectedPeriodChange:{table:{disable:!0}},rangeValue:{name:"Набор данных",options:L.map(({value:e})=>e),control:{type:"select",labels:Object.fromEntries(L.map(({value:e,label:a,data:n})=>[e,`${n.title} · ${a}`]))}},...Ce,showAction:{name:"Кнопка действия",control:"boolean"},showRangeSelect:{name:"Переключатель диапазона",control:"boolean"},cardRadius:{name:"Скругление карточки, px",control:{type:"range",min:8,max:28,step:1}},accent:ce,cardGlow:de,valueDigits:le,bandFill:{name:"Ширина столбцов, %",control:{type:"range",min:30,max:90,step:2}},radius:{name:"Скругление столбцов, px",control:{type:"range",min:0,max:12,step:4}},muted:{name:"Непрозрачность остальных столбцов",control:{type:"range",min:.1,max:.6,step:.02}},labels:{name:"Значения над столбцами",control:"boolean"},showDataTooltip:{name:"Подсказки над столбцами",control:"boolean"},tooltipShowDelay:{name:"Задержка подсказки, мс",if:{arg:"showDataTooltip"},control:{type:"number",min:0,step:50}},tooltipAnimated:{name:"Плавное появление подсказки",if:{arg:"showDataTooltip"},control:"boolean"}},render:function(){const[a,n]=fe(),{rangeValue:t,cardRadius:o,accent:u,cardGlow:P,valueDigits:g,size:p,showAction:m,showRangeSelect:S}=a;return l.jsxDEV(V,{size:p,scenario:re(t),selection:{rangeValue:t,periodId:a[w(t)]},onSelectionChange:({rangeValue:s,periodId:d})=>n({rangeValue:s,[w(s)]:d??oe[w(s)]}),cardRadius:o,accent:u,cardGlow:P,valueDigits:g,appearance:ue(a),tooltip:se(a),showAction:m,showRangeSelect:S},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:463,columnNumber:7},this)},play:async({args:e,canvasElement:a})=>{const n=C(a);await x(await n.findByRole("button",{name:/^Ноябрь 2026/,pressed:!0})).toHaveAccessibleName(/84/),await x(n.queryByRole("tree")).not.toBeInTheDocument(),e.showAction&&await x(n.getByRole("button",{name:/Действие шаблона/})).toBeVisible()}},z={name:"Размеры",...ae({code:I($,{sizes:E})}),render:()=>l.jsxDEV(ne,{children:E.map(e=>l.jsxDEV(V,{size:e},e,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:510,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:508,columnNumber:5},void 0),play:({canvasElement:e})=>te(e,"Продажи")},B={name:"Варианты",...ae({code:[I($,{sizes:E,title:j,name:"LongTitleExample"}),I({...$,size:"s",rangeValue:f.support[0].value},{name:"SupportExample",includePreamble:!1})].join(`

`)}),render:()=>l.jsxDEV(ne,{children:[E.map(e=>l.jsxDEV(V,{size:e,title:j},e,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:542,columnNumber:9},void 0)),l.jsxDEV(V,{scenario:"support",size:"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:544,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:540,columnNumber:5},void 0),play:async({canvasElement:e})=>{await te(e,j),await x(C(e).getByRole("article",{name:"Обработано обращений"})).toBeVisible()}},R={name:"Загрузка и ошибка",...Se(ye),render:()=>l.jsxDEV(be,{example:G,controls:[Pe(["m","s","l"])]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:561,columnNumber:5},void 0)};var q,J,M;A.parameters={...A.parameters,docs:{...(q=A.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
    cardRadius: {
      name: 'Скругление карточки, px',
      control: {
        type: 'range',
        min: 8,
        max: 28,
        step: 1
      }
    },
    accent: chartCardAccentControl,
    cardGlow: chartCardGlowControl,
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
    radius: {
      name: 'Скругление столбцов, px',
      control: {
        type: 'range',
        min: 0,
        max: 12,
        step: 4
      }
    },
    muted: {
      name: 'Непрозрачность остальных столбцов',
      control: {
        type: 'range',
        min: 0.1,
        max: 0.6,
        step: 0.02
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
      cardRadius,
      accent,
      cardGlow,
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
    })} cardRadius={cardRadius} accent={accent} cardGlow={cardGlow} valueDigits={valueDigits} appearance={getAppearance(args)} tooltip={getTooltip(args)} showAction={showAction} showRangeSelect={showRangeSelect} />;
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
}`,...(M=(J=A.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var H,W,K;z.parameters={...z.parameters,docs:{...(H=z.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(K=(W=z.parameters)==null?void 0:W.docs)==null?void 0:K.source}}};var U,Y,Q;B.parameters={...B.parameters,docs:{...(U=B.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
}`,...(Q=(Y=B.parameters)==null?void 0:Y.docs)==null?void 0:Q.source}}};var X,Z,ee;R.parameters={...R.parameters,docs:{...(X=R.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's', 'l'])]} />
}`,...(ee=(Z=R.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};const xe=["Playground","Sizes","Variants","LoadStates"],Re=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:R,Playground:A,Sizes:z,Variants:B,__namedExportsOrder:xe,default:he},Symbol.toStringTag,{value:"Module"}));export{Re as P,A as a};
