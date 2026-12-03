import{r as F,b as l}from"./react-UEdzNlUe.js";import{b as le,c as de,a as ce,s as pe}from"./showTemplateAction-Blx6AnqX.js";import{s as q}from"./storySourceDoc-DI6d-aYW.js";import{w as x,e as w,a as me}from"./index-Dgmteq0e.js";import{P as V,p as E,i as ge}from"./PeriodPlanCard-BP_8Ahyr.js";import{L as be,p as Pe}from"./LoadStatePreviews-BfS5cMeD.js";import{r as f}from"./data-BSK7nbLP.js";import"./Switch-iwJiQNeE.js";import"./Table-BkT17Q2N.js";function G({initialLoadState:e="loading",size:a="m"}){const[n,t]=F.useState(e),o=F.useCallback(async()=>{t("loading"),await new Promise(u=>{window.setTimeout(u,1200)}),t("ready")},[]);return n!=="ready"?l.jsxDEV(V,{size:a,loadState:n,onRetry:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx",lineNumber:29,columnNumber:12},this):l.jsxDEV(V,{size:a,data:{title:"Отгружено заказов",unit:"шт.",targetPerPeriod:80,currentPeriodId:"2026-03",periods:[{id:"2026-01",label:"Янв",actual:73},{id:"2026-02",label:"Фев",actual:89},{id:"2026-03",label:"Мар",actual:86}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx",lineNumber:33,columnNumber:5},this)}try{G.displayName="LoadStatesExample",G.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"PeriodPlanCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const ye=`import {
  type ChartCardLoadState,
  PeriodPlanCard,
  type PeriodPlanCardProps,
} from '@daisforge/ui';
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
`,{useArgs:Se}=__STORYBOOK_MODULE_PREVIEW_API__,fe={title:"Графики/Аналитические шаблоны/Факт и план/Факт по периодам и общий план (PeriodPlanCard)",component:V,tags:["!autodocs"]},j="Продажи корпоративным клиентам по долгосрочным договорам";function k({scenario:e="sales",size:a="m",title:n,selection:t,onSelectionChange:o,cardRadius:u,accent:P,cardGlow:g,valueDigits:p,appearance:m,tooltip:y,showAction:s=!0,showRangeSelect:d=!0}){const c=f[e],[h,O]=F.useState(t),b=t??h,N=o??O,S=c.find(({value:r})=>r===(b==null?void 0:b.rangeValue))??c[0],i=n?{...S.data,title:n}:S.data,D=i.periods.find(({id:r})=>r===(b==null?void 0:b.periodId))??i.periods.find(({id:r})=>r===i.currentPeriodId),T=(D==null?void 0:D.id)??i.currentPeriodId;return l.jsxDEV(V,{data:i,periodLabel:S.label,size:a,cardRadius:u,accent:P,cardGlow:g,valueDigits:p,appearance:m,tooltip:y,selectedPeriodId:T,onSelectedPeriodChange:r=>N({rangeValue:S.value,periodId:r}),headerSelect:d?{label:e==="sales"?"Год продаж":"Неделя обращений",value:S.value,options:c.map(({label:r,value:_})=>({label:r,value:_})),onChange:r=>N({rangeValue:r})}:void 0,action:s?{label:`Действие шаблона «${i.title}»`,onClick:pe}:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:90,columnNumber:5},this)}function ne({children:e}){return l.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"start"},children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:128,columnNumber:5},this)}async function te(e,a){const n=await x(e).findAllByRole("article",{name:a});await w(n).toHaveLength(E.length),await me(async()=>{const t=n.map(o=>{var c;const u=o.querySelector(".recharts-surface"),P=o.querySelectorAll(".recharts-bar-rectangle path"),g=x(o).getByRole("button",{name:/Действие шаблона/}),p=o.getBoundingClientRect(),m=g.getBoundingClientRect(),y=x(o).getByRole("heading",{level:4}).getBoundingClientRect(),s=x(o).getByRole("combobox").getBoundingClientRect(),d=(c=o.querySelector("header"))==null?void 0:c.getBoundingClientRect();return{plot:((u==null?void 0:u.getBoundingClientRect().height)??0)>64,bars:P.length>1,action:m.bottom<=p.bottom&&m.right<=p.right,header:d!=null&&Math.abs(s.top-d.top)<2&&Math.abs(s.right-d.right)<2&&y.right<=s.left}});await w(t).toEqual(n.map(()=>({plot:!0,bars:!0,action:!0,header:!0})))})}function C(e){return`period-${e}`}const L=[...f.sales,...f.support],oe=Object.fromEntries(L.map(({value:e,data:a})=>[C(e),a.currentPeriodId])),he=Object.fromEntries(L.map(({value:e,data:a})=>[C(e),{name:"Выбранный период",if:{arg:"rangeValue",eq:e},options:a.periods.map(({id:n})=>n),control:{type:"select",labels:Object.fromEntries(a.periods.map(({id:n,fullLabel:t,label:o})=>[n,t??o]))}}])),$={rangeValue:f.sales[0].value,size:"m",...oe,cardRadius:20,cardGlow:.35,showAction:!0,showRangeSelect:!0,showDataTooltip:!0,tooltipShowDelay:300,tooltipAnimated:!0,...ge};function re(e){return f.support.some(({value:a})=>a===e)?"support":"sales"}function ue({bandFill:e,radius:a,muted:n,labels:t}){return{bandFill:e,radius:a,muted:n,labels:t}}function se({showDataTooltip:e,tooltipShowDelay:a,tooltipAnimated:n}){return e?{showDelay:a,animated:n}:!1}function I(e,{sizes:a=[e.size],title:n,name:t="PeriodPlanExample",includePreamble:o=!0}={}){const{rangeValue:u,cardRadius:P,accent:g,cardGlow:p,valueDigits:m,showAction:y,showRangeSelect:s}=e,d=re(u),c=f[d],h=c.find(({value:v})=>v===u)??c[0],O=s?c:[h],b=e[C(h.value)]??h.data.currentPeriodId,N=d==="sales"?"Год продаж":"Неделя обращений",S=O.map(v=>n?{...v,data:{...v.data,title:n}}:v),i=a.length>1,D=`data={data}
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
        label: ${JSON.stringify(N)},
        value: range.value,
        options: ranges.map(({ label, value }) => ({ label, value })),
        onChange: (rangeValue) => setSelection({ rangeValue }),
      }}`:""}${y?`
      action={{
        label: 'Действие шаблона «' + data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`:""}`,T=`import { PeriodPlanCard, type PeriodPlanData${i?", type PeriodPlanSize":""} } from '@daisforge/ui';
import { useState } from 'react';

`,r=JSON.stringify(S,null,2).replace(/\n/g,`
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
}${ie}`}const A={name:"Песочница",parameters:{docs:{description:{story:"Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован."},source:{type:"dynamic",transform:(e,a)=>I(a.args)}}},args:$,argTypes:{data:{table:{disable:!0}},size:{name:"Размер",options:E,control:"inline-radio"},headerSelect:{table:{disable:!0}},periodLabel:{table:{disable:!0}},action:{table:{disable:!0}},appearance:{table:{disable:!0}},tooltip:{table:{disable:!0}},selectedPeriodId:{table:{disable:!0}},onSelectedPeriodChange:{table:{disable:!0}},rangeValue:{name:"Набор данных",options:L.map(({value:e})=>e),control:{type:"select",labels:Object.fromEntries(L.map(({value:e,label:a,data:n})=>[e,`${n.title} · ${a}`]))}},...he,showAction:{name:"Кнопка действия",control:"boolean"},showRangeSelect:{name:"Переключатель диапазона",control:"boolean"},cardRadius:{name:"Скругление карточки, px",control:{type:"range",min:8,max:28,step:1}},accent:ce,cardGlow:de,valueDigits:le,bandFill:{name:"Ширина столбцов, %",control:{type:"range",min:30,max:90,step:2}},radius:{name:"Скругление столбцов, px",control:{type:"range",min:0,max:12,step:4}},muted:{name:"Непрозрачность остальных столбцов",control:{type:"range",min:.1,max:.6,step:.02}},labels:{name:"Значения над столбцами",control:"boolean"},showDataTooltip:{name:"Подсказки над столбцами",control:"boolean"},tooltipShowDelay:{name:"Задержка подсказки, мс",if:{arg:"showDataTooltip"},control:{type:"number",min:0,step:50}},tooltipAnimated:{name:"Плавное появление подсказки",if:{arg:"showDataTooltip"},control:"boolean"}},render:function(){const[a,n]=Se(),{rangeValue:t,cardRadius:o,accent:u,cardGlow:P,valueDigits:g,size:p,showAction:m,showRangeSelect:y}=a;return l.jsxDEV(k,{size:p,scenario:re(t),selection:{rangeValue:t,periodId:a[C(t)]},onSelectionChange:({rangeValue:s,periodId:d})=>n({rangeValue:s,[C(s)]:d??oe[C(s)]}),cardRadius:o,accent:u,cardGlow:P,valueDigits:g,appearance:ue(a),tooltip:se(a),showAction:m,showRangeSelect:y},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:462,columnNumber:7},this)},play:async({args:e,canvasElement:a})=>{const n=x(a);await w(await n.findByRole("button",{name:/^Ноябрь 2026/,pressed:!0})).toHaveAccessibleName(/84/),await w(n.queryByRole("tree")).not.toBeInTheDocument(),e.showAction&&await w(n.getByRole("button",{name:/Действие шаблона/})).toBeVisible()}},z={name:"Размеры",...q({code:I($,{sizes:E})}),render:()=>l.jsxDEV(ne,{children:E.map(e=>l.jsxDEV(k,{size:e},e,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:509,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:507,columnNumber:5},void 0),play:({canvasElement:e})=>te(e,"Продажи")},B={name:"Варианты",...q({code:[I($,{sizes:E,title:j,name:"LongTitleExample"}),I({...$,size:"s",rangeValue:f.support[0].value},{name:"SupportExample",includePreamble:!1})].join(`

`)}),render:()=>l.jsxDEV(ne,{children:[E.map(e=>l.jsxDEV(k,{size:e,title:j},e,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:541,columnNumber:9},void 0)),l.jsxDEV(k,{scenario:"support",size:"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:543,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:539,columnNumber:5},void 0),play:async({canvasElement:e})=>{await te(e,j),await w(x(e).getByRole("article",{name:"Обработано обращений"})).toBeVisible()}},R={name:"Загрузка и ошибка",...q({code:ye,type:"code"}),render:()=>l.jsxDEV(be,{example:G,controls:[Pe(["m","s","l"])]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:560,columnNumber:5},void 0)};var J,M,H;A.parameters={...A.parameters,docs:{...(J=A.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...(H=(M=A.parameters)==null?void 0:M.docs)==null?void 0:H.source}}};var W,K,U;z.parameters={...z.parameters,docs:{...(W=z.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(U=(K=z.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,Q,X;B.parameters={...B.parameters,docs:{...(Y=B.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(X=(Q=B.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ae;R.parameters={...R.parameters,docs:{...(Z=R.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...storySourceDoc({
    code: loadStatesCode,
    type: 'code'
  }),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's', 'l'])]} />
}`,...(ae=(ee=R.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};const xe=["Playground","Sizes","Variants","LoadStates"],Ne=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:R,Playground:A,Sizes:z,Variants:B,__namedExportsOrder:xe,default:fe},Symbol.toStringTag,{value:"Module"}));export{Ne as P,A as a};
