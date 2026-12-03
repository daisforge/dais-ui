import{r as j,b as l}from"./react-UEdzNlUe.js";import{c as ie,a as le,s as de}from"./showTemplateAction-DQDwb7IG.js";import{s as G}from"./storySourceDoc-DI6d-aYW.js";import{w as h,e as x,a as ce}from"./index-Dgmteq0e.js";import{P as N,p as E,i as pe}from"./PeriodPlanCard-BCVBrCGe.js";import{L as me,p as ge}from"./LoadStatePreviews-BfS5cMeD.js";import{r as f}from"./data-BSK7nbLP.js";import"./Switch-iwJiQNeE.js";import"./Table-CiLFTgpN.js";function F({initialLoadState:e="loading",size:a="m"}){const[n,t]=j.useState(e),o=j.useCallback(async()=>{t("loading"),await new Promise(u=>{window.setTimeout(u,1200)}),t("ready")},[]);return n!=="ready"?l.jsxDEV(N,{size:a,loadState:n,onRetry:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx",lineNumber:29,columnNumber:12},this):l.jsxDEV(N,{size:a,data:{title:"Отгружено заказов",unit:"шт.",targetPerPeriod:80,currentPeriodId:"2026-03",periods:[{id:"2026-01",label:"Янв",actual:73},{id:"2026-02",label:"Фев",actual:89},{id:"2026-03",label:"Мар",actual:86}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx",lineNumber:33,columnNumber:5},this)}try{F.displayName="LoadStatesExample",F.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"PeriodPlanCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const be=`import {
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
`,{useArgs:Pe}=__STORYBOOK_MODULE_PREVIEW_API__,ye={title:"Графики/Аналитические шаблоны/Факт и план/Факт по периодам и общий план (PeriodPlanCard)",component:N,tags:["!autodocs"]},_="Продажи корпоративным клиентам по долгосрочным договорам";function k({scenario:e="sales",size:a="m",title:n,selection:t,onSelectionChange:o,cardRadius:u,accent:y,cardGlow:g,appearance:p,tooltip:b,showAction:d=!0,showRangeSelect:c=!0}){const s=f[e],[m,$]=j.useState(t),P=t??m,R=o??$,S=s.find(({value:r})=>r===(P==null?void 0:P.rangeValue))??s[0],i=n?{...S.data,title:n}:S.data,C=i.periods.find(({id:r})=>r===(P==null?void 0:P.periodId))??i.periods.find(({id:r})=>r===i.currentPeriodId),O=(C==null?void 0:C.id)??i.currentPeriodId;return l.jsxDEV(N,{data:i,periodLabel:S.label,size:a,cardRadius:u,accent:y,cardGlow:g,appearance:p,tooltip:b,selectedPeriodId:O,onSelectedPeriodChange:r=>R({rangeValue:S.value,periodId:r}),headerSelect:c?{label:e==="sales"?"Год продаж":"Неделя обращений",value:S.value,options:s.map(({label:r,value:T})=>({label:r,value:T})),onChange:r=>R({rangeValue:r})}:void 0,action:d?{label:`Действие шаблона «${i.title}»`,onClick:de}:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:83,columnNumber:5},this)}function ae({children:e}){return l.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"start"},children:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:120,columnNumber:5},this)}async function ne(e,a){const n=await h(e).findAllByRole("article",{name:a});await x(n).toHaveLength(E.length),await ce(async()=>{const t=n.map(o=>{var m;const u=o.querySelector(".recharts-surface"),y=o.querySelectorAll(".recharts-bar-rectangle path"),g=h(o).getByRole("button",{name:/Действие шаблона/}),p=o.getBoundingClientRect(),b=g.getBoundingClientRect(),d=h(o).getByRole("heading",{level:4}).getBoundingClientRect(),c=h(o).getByRole("combobox").getBoundingClientRect(),s=(m=o.querySelector("header"))==null?void 0:m.getBoundingClientRect();return{plot:((u==null?void 0:u.getBoundingClientRect().height)??0)>64,bars:y.length>1,action:b.bottom<=p.bottom&&b.right<=p.right,header:s!=null&&Math.abs(c.top-s.top)<2&&Math.abs(c.right-s.right)<2&&d.right<=c.left}});await x(t).toEqual(n.map(()=>({plot:!0,bars:!0,action:!0,header:!0})))})}function w(e){return`period-${e}`}const V=[...f.sales,...f.support],te=Object.fromEntries(V.map(({value:e,data:a})=>[w(e),a.currentPeriodId])),Se=Object.fromEntries(V.map(({value:e,data:a})=>[w(e),{name:"Выбранный период",if:{arg:"rangeValue",eq:e},options:a.periods.map(({id:n})=>n),control:{type:"select",labels:Object.fromEntries(a.periods.map(({id:n,fullLabel:t,label:o})=>[n,t??o]))}}])),L={rangeValue:f.sales[0].value,size:"m",...te,cardRadius:20,cardGlow:.35,showAction:!0,showRangeSelect:!0,showDataTooltip:!0,tooltipShowDelay:300,tooltipAnimated:!0,...pe};function oe(e){return f.support.some(({value:a})=>a===e)?"support":"sales"}function re({bandFill:e,radius:a,muted:n,labels:t}){return{bandFill:e,radius:a,muted:n,labels:t}}function ue({showDataTooltip:e,tooltipShowDelay:a,tooltipAnimated:n}){return e?{showDelay:a,animated:n}:!1}function I(e,{sizes:a=[e.size],title:n,name:t="PeriodPlanExample",includePreamble:o=!0}={}){const{rangeValue:u,cardRadius:y,accent:g,cardGlow:p,showAction:b,showRangeSelect:d}=e,c=oe(u),s=f[c],m=s.find(({value:D})=>D===u)??s[0],$=d?s:[m],P=e[w(m.value)]??m.data.currentPeriodId,R=c==="sales"?"Год продаж":"Неделя обращений",S=$.map(D=>n?{...D,data:{...D.data,title:n}}:D),i=a.length>1,C=`data={data}
      periodLabel={range.label}
      cardRadius={${y}}${g?`
      accent=${JSON.stringify(g)}`:""}${p===void 0?"":`
      cardGlow={${p}}`}
      appearance={${JSON.stringify(re(e))}}
      tooltip={${JSON.stringify(ue(e))}}
      selectedPeriodId={selectedPeriodId}
      onSelectedPeriodChange={(periodId) => setSelection({ rangeValue: range.value, periodId })}${d?`
      headerSelect={{
        label: ${JSON.stringify(R)},
        value: range.value,
        options: ranges.map(({ label, value }) => ({ label, value })),
        onChange: (rangeValue) => setSelection({ rangeValue }),
      }}`:""}${b?`
      action={{
        label: 'Действие шаблона «' + data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`:""}`,O=`import { PeriodPlanCard, type PeriodPlanData${i?", type PeriodPlanSize":""} } from '@daisforge/ui';
import { useState } from 'react';

`,r=JSON.stringify(S,null,2).replace(/\n/g,`
  `),T=i?`function ${t}Card({ size }: { size: PeriodPlanSize })`:`export function ${t}()`,se=i?`

export function ${t}() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {(${JSON.stringify(a)} as const).map((size) => (
        <${t}Card key={size} size={size} />
      ))}
    </div>
  );
}`:"";return`${o?O:""}${T} {
  const ranges: { value: string; label: string; data: PeriodPlanData }[] = ${r};
  const [selection, setSelection] = useState<{ rangeValue: string; periodId?: string }>({
    rangeValue: ${JSON.stringify(m.value)},
    periodId: ${JSON.stringify(P)},
  });
  const range = ranges.find(({ value }) => value === selection.rangeValue) ?? ranges[0]!;
  const { data } = range;
  const selectedPeriodId = selection.periodId ?? data.currentPeriodId;

  return (
    <PeriodPlanCard
      size=${i?"{size}":JSON.stringify(a[0])}
      ${C}
    />
  );
}${se}`}const v={name:"Песочница",parameters:{docs:{description:{story:"Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован."},source:{type:"dynamic",transform:(e,a)=>I(a.args)}}},args:L,argTypes:{data:{table:{disable:!0}},size:{name:"Размер",options:E,control:"inline-radio"},headerSelect:{table:{disable:!0}},periodLabel:{table:{disable:!0}},action:{table:{disable:!0}},appearance:{table:{disable:!0}},tooltip:{table:{disable:!0}},selectedPeriodId:{table:{disable:!0}},onSelectedPeriodChange:{table:{disable:!0}},rangeValue:{name:"Набор данных",options:V.map(({value:e})=>e),control:{type:"select",labels:Object.fromEntries(V.map(({value:e,label:a,data:n})=>[e,`${n.title} · ${a}`]))}},...Se,showAction:{name:"Кнопка действия",control:"boolean"},showRangeSelect:{name:"Переключатель диапазона",control:"boolean"},cardRadius:{name:"Скругление карточки, px",control:{type:"range",min:8,max:28,step:1}},accent:le,cardGlow:ie,bandFill:{name:"Ширина столбцов, %",control:{type:"range",min:30,max:90,step:2}},radius:{name:"Скругление столбцов, px",control:{type:"range",min:0,max:12,step:4}},muted:{name:"Непрозрачность остальных столбцов",control:{type:"range",min:.1,max:.6,step:.02}},labels:{name:"Значения над столбцами",control:"boolean"},showDataTooltip:{name:"Подсказки над столбцами",control:"boolean"},tooltipShowDelay:{name:"Задержка подсказки, мс",if:{arg:"showDataTooltip"},control:{type:"number",min:0,step:50}},tooltipAnimated:{name:"Плавное появление подсказки",if:{arg:"showDataTooltip"},control:"boolean"}},render:function(){const[a,n]=Pe(),{rangeValue:t,cardRadius:o,accent:u,cardGlow:y,size:g,showAction:p,showRangeSelect:b}=a;return l.jsxDEV(k,{size:g,scenario:oe(t),selection:{rangeValue:t,periodId:a[w(t)]},onSelectionChange:({rangeValue:d,periodId:c})=>n({rangeValue:d,[w(d)]:c??te[w(d)]}),cardRadius:o,accent:u,cardGlow:y,appearance:re(a),tooltip:ue(a),showAction:p,showRangeSelect:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:446,columnNumber:7},this)},play:async({args:e,canvasElement:a})=>{const n=h(a);await x(await n.findByRole("button",{name:/^Ноябрь 2026/,pressed:!0})).toHaveAccessibleName(/84/),await x(n.queryByRole("tree")).not.toBeInTheDocument(),e.showAction&&await x(n.getByRole("button",{name:/Действие шаблона/})).toBeVisible()}},A={name:"Размеры",...G({code:I(L,{sizes:E})}),render:()=>l.jsxDEV(ae,{children:E.map(e=>l.jsxDEV(k,{size:e},e,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:492,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:490,columnNumber:5},void 0),play:({canvasElement:e})=>ne(e,"Продажи")},z={name:"Варианты",...G({code:[I(L,{sizes:E,title:_,name:"LongTitleExample"}),I({...L,size:"s",rangeValue:f.support[0].value},{name:"SupportExample",includePreamble:!1})].join(`

`)}),render:()=>l.jsxDEV(ae,{children:[E.map(e=>l.jsxDEV(k,{size:e,title:_},e,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:524,columnNumber:9},void 0)),l.jsxDEV(k,{scenario:"support",size:"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:526,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:522,columnNumber:5},void 0),play:async({canvasElement:e})=>{await ne(e,_),await x(h(e).getByRole("article",{name:"Обработано обращений"})).toBeVisible()}},B={name:"Загрузка и ошибка",...G({code:be,type:"code"}),render:()=>l.jsxDEV(me,{example:F,controls:[ge(["m","s","l"])]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/PeriodPlanCard.stories.tsx",lineNumber:543,columnNumber:5},void 0)};var q,J,M;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
    })} cardRadius={cardRadius} accent={accent} cardGlow={cardGlow} appearance={getAppearance(args)} tooltip={getTooltip(args)} showAction={showAction} showRangeSelect={showRangeSelect} />;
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
}`,...(M=(J=v.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var H,W,K;A.parameters={...A.parameters,docs:{...(H=A.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(K=(W=A.parameters)==null?void 0:W.docs)==null?void 0:K.source}}};var U,Y,Q;z.parameters={...z.parameters,docs:{...(U=z.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
}`,...(Q=(Y=z.parameters)==null?void 0:Y.docs)==null?void 0:Q.source}}};var X,Z,ee;B.parameters={...B.parameters,docs:{...(X=B.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...storySourceDoc({
    code: loadStatesCode,
    type: 'code'
  }),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's', 'l'])]} />
}`,...(ee=(Z=B.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};const fe=["Playground","Sizes","Variants","LoadStates"],Be=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:B,Playground:v,Sizes:A,Variants:z,__namedExportsOrder:fe,default:ye},Symbol.toStringTag,{value:"Module"}));export{Be as P,v as a};
