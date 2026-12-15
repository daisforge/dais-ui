import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./storySourceDoc-CZAtbknf.js";import{i as o,n as s,o as c,s as l,t as u}from"./showTemplateAction-CU99oQyr.js";import{a as d,i as f,n as p,r as m,t as h}from"./loadStatesSourceDoc-CYJWsHW_.js";import{a as g,i as _,n as v,r as y,t as b}from"./PeriodPlanCard-DnXyQmeq.js";import{n as x,t as S}from"./data-B0HfmpDX.js";function C({initialLoadState:e=`loading`,size:t=`m`}){let[n,r]=(0,w.useState)(e),i=(0,w.useCallback)(async()=>{r(`loading`),await new Promise(e=>{window.setTimeout(e,1200)}),r(`ready`)},[]);return n===`ready`?(0,T.jsx)(b,{size:t,data:{title:`Отгружено заказов`,unit:`шт.`,targetPerPeriod:80,currentPeriodId:`2026-03`,periods:[{id:`2026-01`,label:`Янв`,actual:73},{id:`2026-02`,label:`Фев`,actual:89},{id:`2026-03`,label:`Мар`,actual:86}]}}):(0,T.jsx)(b,{size:t,loadState:n,onRetry:i})}var w,T;function E(){return(E=e((()=>{v(),w=n(),T=r();try{C.displayName=`LoadStatesExample`,C.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/types.ts`,name:`PeriodPlanCardProps`}],description:`Компоновка карточки.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/types.ts`,name:`PeriodPlanCardProps`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | "l" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var D;function O(){return(O=e((()=>{D=`import {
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
`;try{LoadStatesExample.displayName=`LoadStatesExample`,LoadStatesExample.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/types.ts`,name:`PeriodPlanCardProps`}],description:`Компоновка карточки.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/types.ts`,name:`PeriodPlanCardProps`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | "l" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/PeriodPlanCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var ee=t({LoadStates:()=>$,Playground:()=>X,Sizes:()=>Z,Variants:()=>Q,__namedExportsOrder:()=>ne,default:()=>W});function k({scenario:e=`sales`,size:t=`m`,title:n,selection:r,onSelectionChange:i,accent:a,valueDigits:o,appearance:c,tooltip:l,showAction:u=!0,showRangeSelect:d=!0}){let f=x[e],[p,m]=(0,L.useState)(r),h=r??p,g=i??m,_=f.find(({value:e})=>e===h?.rangeValue)??f[0],v=n?{..._.data,title:n}:_.data,y=(v.periods.find(({id:e})=>e===h?.periodId)??v.periods.find(({id:e})=>e===v.currentPeriodId))?.id??v.currentPeriodId;return(0,R.jsx)(b,{data:v,better:`up`,periodLabel:_.label,size:t,accent:a,valueDigits:o,appearance:c,tooltip:l,selectedPeriodId:y,onSelectedPeriodChange:e=>g({rangeValue:_.value,periodId:e}),headerSelect:d?{label:e===`sales`?`Год продаж`:`Неделя обращений`,value:_.value,options:f.map(({label:e,value:t})=>({label:e,value:t})),onChange:e=>g({rangeValue:e})}:void 0,action:u?{label:`Действие шаблона «${v.title}»`,onClick:s}:void 0})}function A({children:e}){return(0,R.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16,alignItems:`start`},children:e})}async function j(e,t){let n=await U(e).findAllByRole(`article`,{name:t});await B(n).toHaveLength(g.length),await H(async()=>{let e=n.map(e=>{let t=e.querySelector(`.recharts-surface`),n=e.querySelectorAll(`.recharts-bar-rectangle path`),r=U(e).getByRole(`button`,{name:/Действие шаблона/}),i=e.getBoundingClientRect(),a=r.getBoundingClientRect(),o=U(e).getByRole(`heading`,{level:4}).getBoundingClientRect(),s=U(e).getByRole(`combobox`).getBoundingClientRect(),c=e.querySelector(`header`)?.getBoundingClientRect();return{plot:(t?.getBoundingClientRect().height??0)>64,bars:n.length>1,action:a.bottom<=i.bottom&&a.right<=i.right,header:c!=null&&Math.abs(s.top-c.top)<2&&Math.abs(s.right-c.right)<2&&o.right<=s.left}});await B(e).toEqual(n.map(()=>({plot:!0,bars:!0,action:!0,header:!0})))})}async function te(e,t){let n=(await U(e).findAllByRole(`article`,{name:t}))[g.indexOf(`s`)];if(await B(n).toBeDefined(),!n)return;let r=U(n),i=()=>({chart:n.querySelector(`.recharts-surface`)?.getBoundingClientRect().height,value:r.getByText(/^млн/).getBoundingClientRect().top}),a=i();V.click(r.getByRole(`button`,{name:/^Октябрь 2026/}));let o=await r.findByRole(`button`,{name:/к.текущему/});await B(i()).toEqual(a),V.click(o),await B(await r.findByRole(`button`,{name:/^Ноябрь 2026/,pressed:!0})).toBeVisible()}function M(e){return`period-${e}`}function N(e){return x.support.some(({value:t})=>t===e)?`support`:`sales`}function P({labels:e}){return{labels:e}}function F({showDataTooltip:e,tooltipShowDelay:t,tooltipAnimated:n}){return e?{showDelay:t,animated:n}:!1}function I(e,{sizes:t=[e.size],title:n,name:r=`PeriodPlanExample`,includePreamble:i=!0}={}){let{rangeValue:a,accent:o,valueDigits:s,showAction:c,showRangeSelect:l}=e,u=N(a),d=x[u],f=d.find(({value:e})=>e===a)??d[0],p=l?d:[f],m=e[M(f.value)]??f.data.currentPeriodId,h=u===`sales`?`Год продаж`:`Неделя обращений`,g=p.map(e=>n?{...e,data:{...e.data,title:n}}:e),_=t.length>1,v=`data={data}
      better="up"
      periodLabel={range.label}${o?`
      accent=${JSON.stringify(o)}`:``}${s===void 0?``:`
      valueDigits={${s}}`}
      appearance={${JSON.stringify(P(e))}}
      tooltip={${JSON.stringify(F(e))}}
      selectedPeriodId={selectedPeriodId}
      onSelectedPeriodChange={(periodId) => setSelection({ rangeValue: range.value, periodId })}${l?`
      headerSelect={{
        label: ${JSON.stringify(h)},
        value: range.value,
        options: ranges.map(({ label, value }) => ({ label, value })),
        onChange: (rangeValue) => setSelection({ rangeValue }),
      }}`:``}${c?`
      action={{
        label: 'Действие шаблона «' + data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`:``}`,y=`import { PeriodPlanCard, type PeriodPlanData${_?`, type PeriodPlanCardSize`:``} } from '@daisforge/ui';
import { useState } from 'react';

`,b=JSON.stringify(g,null,2).replace(/\n/g,`
  `),S=_?`function ${r}Card({ size }: { size: PeriodPlanCardSize })`:`export function ${r}()`,C=_?`

export function ${r}() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {(${JSON.stringify(t)} as const).map((size) => (
        <${r}Card key={size} size={size} />
      ))}
    </div>
  );
}`:``;return`${i?y:``}${S} {
  const ranges: { value: string; label: string; data: PeriodPlanData }[] = ${b};
  const [selection, setSelection] = useState<{ rangeValue: string; periodId?: string }>({
    rangeValue: ${JSON.stringify(f.value)},
    periodId: ${JSON.stringify(m)},
  });
  const range = ranges.find(({ value }) => value === selection.rangeValue) ?? ranges[0]!;
  const { data } = range;
  const selectedPeriodId = selection.periodId ?? data.currentPeriodId;

  return (
    <PeriodPlanCard
      size=${_?`{size}`:JSON.stringify(t[0])}
      ${v}
    />
  );
}${C}`}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ne;function re(){return(re=e((()=>{l(),a(),y(),v(),L=n(),f(),h(),u(),S(),E(),O(),R=r(),{useArgs:z}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:B,fireEvent:V,waitFor:H,within:U}=__STORYBOOK_MODULE_TEST__,W={title:`Графики/PeriodPlanCard`,component:b,tags:[`!autodocs`]},G=`Продажи корпоративным клиентам по долгосрочным договорам`,K=[...x.sales,...x.support],q=Object.fromEntries(K.map(({value:e,data:t})=>[M(e),t.currentPeriodId])),J=Object.fromEntries(K.map(({value:e,data:t})=>[M(e),{name:`Выбранный период`,if:{arg:`rangeValue`,eq:e},options:t.periods.map(({id:e})=>e),control:{type:`select`,labels:Object.fromEntries(t.periods.map(({id:e,fullLabel:t,label:n})=>[e,t??n]))}}])),Y={rangeValue:x.sales[0].value,size:`m`,...q,showAction:!0,showRangeSelect:!0,showDataTooltip:!0,tooltipShowDelay:300,tooltipAnimated:!0,..._},X={name:`Песочница`,parameters:{docs:{description:{story:`Выберите данные, диапазон и период. Выбор на графике и в Controls синхронизирован.`},source:{type:`dynamic`,transform:(e,t)=>I(t.args)}}},args:Y,argTypes:{data:{table:{disable:!0}},size:{name:`Размер`,options:g,control:`inline-radio`},headerSelect:{table:{disable:!0}},periodLabel:{table:{disable:!0}},action:{table:{disable:!0}},appearance:{table:{disable:!0}},tooltip:{table:{disable:!0}},selectedPeriodId:{table:{disable:!0}},onSelectedPeriodChange:{table:{disable:!0}},rangeValue:{name:`Набор данных`,options:K.map(({value:e})=>e),control:{type:`select`,labels:Object.fromEntries(K.map(({value:e,label:t,data:n})=>[e,`${n.title} · ${t}`]))}},...J,showAction:{name:`Кнопка действия`,control:`boolean`},showRangeSelect:{name:`Переключатель диапазона`,control:`boolean`},accent:o,valueDigits:c,labels:{name:`Значения над столбцами`,control:`boolean`},showDataTooltip:{name:`Подсказки над столбцами`,control:`boolean`},tooltipShowDelay:{name:`Задержка подсказки, мс`,if:{arg:`showDataTooltip`},control:{type:`number`,min:0,step:50}},tooltipAnimated:{name:`Плавное появление подсказки`,if:{arg:`showDataTooltip`},control:`boolean`}},render:function(){let[e,t]=z(),{rangeValue:n,accent:r,valueDigits:i,size:a,showAction:o,showRangeSelect:s}=e;return(0,R.jsx)(k,{size:a,scenario:N(n),selection:{rangeValue:n,periodId:e[M(n)]},onSelectionChange:({rangeValue:e,periodId:n})=>t({rangeValue:e,[M(e)]:n??q[M(e)]}),accent:r,valueDigits:i,appearance:P(e),tooltip:F(e),showAction:o,showRangeSelect:s})},play:async({args:e,canvasElement:t})=>{let n=U(t);await B(await n.findByRole(`button`,{name:/^Ноябрь 2026/,pressed:!0})).toHaveAccessibleName(/84/),await B(n.queryByRole(`tree`)).not.toBeInTheDocument(),e.showAction&&await B(n.getByRole(`button`,{name:/Действие шаблона/})).toBeVisible()}},Z={name:`Размеры`,...i({code:I(Y,{sizes:g})}),render:()=>(0,R.jsx)(A,{children:g.map(e=>(0,R.jsx)(k,{size:e},e))}),play:async({canvasElement:e})=>{await j(e,`Продажи`),await te(e,`Продажи`)}},Q={name:`Варианты`,...i({code:[I(Y,{sizes:g,title:G,name:`LongTitleExample`}),I({...Y,size:`s`,rangeValue:x.support[0].value},{name:`SupportExample`,includePreamble:!1})].join(`

`)}),render:()=>(0,R.jsxs)(A,{children:[g.map(e=>(0,R.jsx)(k,{size:e,title:G},e)),(0,R.jsx)(k,{scenario:`support`,size:`s`})]}),play:async({canvasElement:e})=>{await j(e,G),await B(U(e).getByRole(`article`,{name:`Обработано обращений`})).toBeVisible()}},$={name:`Загрузка и ошибка`,...p(D),render:()=>(0,R.jsx)(m,{example:C,controls:[d([`m`,`s`,`l`])]})},ne=[`Playground`,`Sizes`,`Variants`,`LoadStates`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: exampleSource(defaultArgs, {
      sizes: periodPlanCardSizes
    })
  }),
  render: () => <SizeExamples>
      {periodPlanCardSizes.map(size => <PeriodPlanExample key={size} size={size} />)}
    </SizeExamples>,
  play: async ({
    canvasElement
  }) => {
    await checkSizeLayouts(canvasElement, 'Продажи');
    await checkCompactSummary(canvasElement, 'Продажи');
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's', 'l'])]} />
}`,...$.parameters?.docs?.source}}}})))()}export{X as n,re as r,ee as t};