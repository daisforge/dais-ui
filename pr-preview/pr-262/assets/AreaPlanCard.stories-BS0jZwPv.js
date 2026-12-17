import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./storySourceDoc-CZAtbknf.js";import{i as o,n as s,o as c,s as l,t as u}from"./showTemplateAction-DHzp_p7u.js";import{i as d,n as f,r as p,t as m}from"./AreaPlanCard-JM8dOH-F.js";import{a as h,i as g,n as _,r as ee,t as te}from"./loadStatesSourceDoc-BVtr5lz6.js";import{i as v,n as y,r as b,t as x}from"./data-DtfdTbZl.js";function S({initialLoadState:e=`loading`,size:t=`m`,variant:n=`gap`}){let[r,i]=(0,C.useState)(e),a=(0,C.useCallback)(async()=>{i(`loading`),await new Promise(e=>{window.setTimeout(e,1200)}),i(`ready`)},[]);if(r!==`ready`){let e={size:t,loadState:r,onRetry:a};return n===`unknown`?(0,w.jsx)(p,{...e}):(0,w.jsx)(p,{...E[n],...e})}return(0,w.jsx)(p,{...E[n===`unknown`?`gap`:n],size:t})}var C,w,T,E;function D(){return(D=e((()=>{d(),C=n(),w=r(),T={title:`Выпуск продукции`,year:2026,unit:`тыс. шт.`,currentMonth:3,annualPlan:360,periods:[{month:1,actual:31,plan:30},{month:2,actual:28,plan:30},{month:3,actual:36,plan:32}]},E={gap:{variant:`gap`,data:T},pace:{variant:`pace`,data:T}};try{S.displayName=`LoadStatesExample`,S.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`packages/storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/types.ts`,name:`AreaPlanCardOptions`}],description:`Компоновка карточки.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/types.ts`,name:`AreaPlanCardOptions`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | "l" | undefined`}},variant:{defaultValue:{value:`gap`},declarations:[{fileName:`storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"gap" | "unknown" | "pace" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var O;function k(){return(k=e((()=>{O=`import {
  AreaPlanCard,
  type AreaPlanCardProps,
} from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<AreaPlanCardProps, 'size'> & {
  variant: AreaPlanCardProps['variant'] | 'unknown';
};

const data = {
  title: 'Выпуск продукции',
  year: 2026,
  unit: 'тыс. шт.',
  currentMonth: 3,
  annualPlan: 360,
  periods: [
    { month: 1, actual: 31, plan: 30 },
    { month: 2, actual: 28, plan: 30 },
    { month: 3, actual: 36, plan: 32 },
  ],
};
const examples = {
  gap: { variant: 'gap', data },
  pace: { variant: 'pace', data },
} satisfies Record<
  AreaPlanCardProps['variant'],
  Omit<AreaPlanCardProps, 'size'>
>;

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 'm',
  variant = 'gap',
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
      <AreaPlanCard {...pending} />
    ) : (
      <AreaPlanCard {...examples[variant]} {...pending} />
    );
  }

  return (
    <AreaPlanCard
      {...examples[variant === 'unknown' ? 'gap' : variant]}
      size={size}
    />
  );
}
`;try{LoadStatesExample.displayName=`LoadStatesExample`,LoadStatesExample.__docgenInfo={description:``,displayName:`LoadStatesExample`,filePath:`packages/storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx`,methods:[],props:{size:{defaultValue:{value:`m`},declarations:[{fileName:`packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/types.ts`,name:`AreaPlanCardOptions`}],description:`Компоновка карточки.`,name:`size`,parent:{fileName:`packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/types.ts`,name:`AreaPlanCardOptions`},required:!1,tags:{default:`'s'`},type:{name:`"s" | "m" | "l" | undefined`}},variant:{defaultValue:{value:`gap`},declarations:[{fileName:`storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"gap" | "unknown" | "pace" | undefined`}},initialLoadState:{defaultValue:{value:`loading`},declarations:[{fileName:`storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx`,name:`TypeLiteral`}],description:``,name:`initialLoadState`,required:!1,tags:{},type:{name:`ChartCardLoadState | undefined`}}},tags:{}}}catch{}})))()}var A=t({LoadStates:()=>Z,Playground:()=>J,Sizes:()=>Y,Variants:()=>X,__namedExportsOrder:()=>Q,default:()=>B});function j({scenario:e,variant:t,size:n,accent:r,currentMonth:i,valueDigits:a,better:o,wholeDeviation:s}){let c=x[e],l=c[t],u=i===`dataset`?l.currentMonth:i,d={size:n,accent:r,valueDigits:a,better:o??(e===`budget`?`down`:void 0)};return t===`pace`?{...d,variant:t,data:{...c.pace,currentMonth:u},wholeDeviation:s}:{...d,variant:t,data:{...c.gap,currentMonth:u}}}function M(e,t,n=`dataset`){let r=y[t],i={title:e.data.title,...n===`dataset`?{}:{currentMonth:n}};return[e,e.variant===`pace`?{...e,data:{...r.pace,...i}}:{...e,data:{...r.gap,...i}}]}function N({periods:e,showAction:t=!0,showPeriodSelect:n=!0}){let[r,i]=(0,F.useState)(String(e[0].data.year)),a=n&&e.find(({data:e})=>String(e.year)===r)||e[0];return(0,I.jsx)(p,{...a,periodLabel:String(a.data.year),headerSelect:n?{label:`Год отчёта`,value:String(a.data.year),options:e.map(({data:e})=>({value:String(e.year),label:String(e.year)})),onChange:i}:void 0,action:t?{label:`Действие шаблона «${a.data.title}»`,onClick:s}:void 0})}function P(e,{showAction:t=!0,showPeriodSelect:n=!0}={}){let r=e.map(e=>n?e:[e[0]]);return`import { AreaPlanCard, type AreaPlanCardProps } from '@daisforge/ui';${n?`
import { useState } from 'react';`:``}

const cards: [AreaPlanCardProps, ...AreaPlanCardProps[]][] = ${JSON.stringify(r,null,2)};

function AreaExample({ periods }: { periods: typeof cards[number] }) {${n?`
  const [year, setYear] = useState(String(periods[0].data.year));
  const props = periods.find(({ data }) => String(data.year) === year) ?? periods[0];`:`
  const [props] = periods;`}
  return (
    <AreaPlanCard
      {...props}
      periodLabel={String(props.data.year)}${n?`
      headerSelect={{
        label: 'Год отчёта',
        value: String(props.data.year),
        options: periods.map(({ data }) => ({
          value: String(data.year),
          label: String(data.year),
        })),
        onChange: setYear,
      }}`:``}${t?`
      action={{
        label: 'Действие шаблона «' + props.data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`:``}
    />
  );
}

export function AreaPlanExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'start' }}>
      {cards.map((periods) => (
        <AreaExample key={periods[0].variant + '-' + periods[0].size + '-' + periods[0].data.title} periods={periods} />
      ))}
    </div>
  );
}`}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{l(),a(),d(),f(),F=n(),g(),te(),u(),v(),D(),k(),I=r(),{expect:L,userEvent:R,within:z}=__STORYBOOK_MODULE_TEST__,B={title:`Графики/AreaPlanCard`,component:p,tags:[`!autodocs`]},V=[`pace`,`gap`],H=Array.from({length:12},(e,t)=>t+1),U=new Intl.DateTimeFormat(`ru`,{month:`long`}),W={scenario:`ok`,variant:`pace`,size:`m`,currentMonth:`dataset`,wholeDeviation:!0,showAction:!0,showPeriodSelect:!0},G={display:`flex`,flexWrap:`wrap`,gap:16,alignItems:`start`},K=m.map(e=>M(j({...W,size:e}),W.scenario)),q=[M({variant:`pace`,size:`s`,data:{...x.lag.pace,title:`Эффект от автоматизации корпоративных процессов к годовому плану`},wholeDeviation:!0},`lag`),M({variant:`gap`,size:`m`,data:x.support.gap},`support`),M({variant:`pace`,size:`m`,data:{...x.support.pace,periods:x.support.pace.periods.map(e=>e.month===9?{...e,actual:null}:e)}},`support`)],J={name:`Песочница`,args:W,argTypes:{variant:{name:`Вид сравнения`,options:V,control:{type:`inline-radio`,labels:{pace:`Темп`,gap:`По месяцам`}}},scenario:{name:`Данные`,options:b.map(([e])=>e),control:{type:`select`,labels:Object.fromEntries(b)}},size:{name:`Размер`,options:m,control:`inline-radio`},currentMonth:{name:`Текущий месяц`,options:[`dataset`,...H],control:{type:`select`,labels:{...Object.fromEntries(H.map(e=>[e,U.format(new Date(2026,e-1,1))])),dataset:`Из набора данных`}}},accent:o,valueDigits:c,better:{name:`Благоприятное направление`,options:[`up`,`down`],control:{type:`inline-radio`,labels:{up:`Выше плана`,down:`Ниже плана`}},description:`В примере расходов по умолчанию благоприятен результат ниже лимита.`},wholeDeviation:{name:`Округлять отклонение до целого`,description:`Имеет приоритет над точностью значения отклонения.`,if:{arg:`variant`,eq:`pace`},control:`boolean`},showAction:{name:`Кнопка действия`,control:`boolean`},showPeriodSelect:{name:`Выбор года в шапке`,control:`boolean`}},parameters:{controls:{exclude:[`data`,`action`,`headerSelect`,`periodLabel`]},docs:{description:{story:`Сравните темп и помесячный разрыв на финансовых данных и обращениях поддержки.`},source:{type:`dynamic`,transform:(e,t)=>P([M(j(t.args),t.args.scenario,t.args.currentMonth)],t.args)}}},render:e=>(0,I.jsx)(N,{periods:M(j(e),e.scenario,e.currentMonth),showAction:e.showAction,showPeriodSelect:e.showPeriodSelect},`${e.scenario}-${e.currentMonth}`),play:async({args:e,canvasElement:t})=>{let n=z(t),r=n.getByRole(`slider`,{name:`Месяц графика`});await L(r.getAttribute(`aria-valuetext`)).toMatch(/^Ноябрь, \+10\sмлн\s₽, выше планового темпа, накоплено 652 из\s700$/u),e.showPeriodSelect&&await L(n.getByRole(`combobox`,{name:`Год отчёта`})).toBeVisible(),e.showAction&&await L(n.getByRole(`button`,{name:/Действие шаблона/})).toBeVisible()}},Y={name:`Размеры`,parameters:{docs:{source:i({code:P(K)},`lastLevel`)},screenshot:{reducedMotion:!0}},render:()=>(0,I.jsx)(`div`,{style:G,children:K.map(e=>(0,I.jsx)(N,{periods:e},e[0].size))})},X={name:`Варианты`,parameters:{docs:{source:i({code:P(q)},`lastLevel`)},screenshot:{reducedMotion:!0}},render:()=>(0,I.jsx)(`div`,{style:G,children:q.map(e=>(0,I.jsx)(N,{periods:e},e[0].data.title))})},Z={name:`Загрузка и ошибка`,..._(O),render:()=>(0,I.jsx)(ee,{example:S,controls:[h([`m`,`s`,`l`]),{label:`Вариант`,options:[{label:`Факт и план по месяцам`,props:{variant:`gap`}},{label:`Темп годового плана`,props:{variant:`pace`}},{label:`Вариант станет известен после загрузки`,props:{variant:`unknown`}}]}]}),play:async({canvasElement:e})=>{}},Q=[`Playground`,`Sizes`,`Variants`,`LoadStates`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Песочница',
  args: defaultArgs,
  argTypes: {
    variant: {
      name: 'Вид сравнения',
      options: variants,
      control: {
        type: 'inline-radio',
        labels: {
          pace: 'Темп',
          gap: 'По месяцам'
        }
      }
    },
    scenario: {
      name: 'Данные',
      options: areaScenarios.map(([id]) => id),
      control: {
        type: 'select',
        labels: Object.fromEntries(areaScenarios)
      }
    },
    size: {
      name: 'Размер',
      options: areaPlanCardSizes,
      control: 'inline-radio'
    },
    currentMonth: {
      name: 'Текущий месяц',
      options: ['dataset', ...months],
      control: {
        type: 'select',
        labels: {
          ...Object.fromEntries(months.map(month => [month, monthFormat.format(new Date(2026, month - 1, 1))])),
          dataset: 'Из набора данных'
        }
      }
    },
    accent: chartCardAccentControl,
    valueDigits: chartCardValueDigitsControl,
    better: {
      name: 'Благоприятное направление',
      options: ['up', 'down'],
      control: {
        type: 'inline-radio',
        labels: {
          up: 'Выше плана',
          down: 'Ниже плана'
        }
      },
      description: 'В примере расходов по умолчанию благоприятен результат ниже лимита.'
    },
    wholeDeviation: {
      name: 'Округлять отклонение до целого',
      description: 'Имеет приоритет над точностью значения отклонения.',
      if: {
        arg: 'variant',
        eq: 'pace'
      },
      control: 'boolean'
    },
    showAction: {
      name: 'Кнопка действия',
      control: 'boolean'
    },
    showPeriodSelect: {
      name: 'Выбор года в шапке',
      control: 'boolean'
    }
  },
  parameters: {
    controls: {
      exclude: ['data', 'action', 'headerSelect', 'periodLabel']
    },
    docs: {
      description: {
        story: 'Сравните темп и помесячный разрыв на финансовых данных и обращениях поддержки.'
      },
      source: {
        type: 'dynamic',
        transform: (_source: string, context: {
          args: PlaygroundArgs;
        }) => exampleSource([getCardPeriods(getCardProps(context.args), context.args.scenario, context.args.currentMonth)], context.args)
      }
    }
  },
  render: args => <AreaExample key={\`\${args.scenario}-\${args.currentMonth}\`} periods={getCardPeriods(getCardProps(args), args.scenario, args.currentMonth)} showAction={args.showAction} showPeriodSelect={args.showPeriodSelect} />,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const month = canvas.getByRole('slider', {
      name: 'Месяц графика'
    });
    await expect(month.getAttribute('aria-valuetext')).toMatch(/^Ноябрь, \\+10\\sмлн\\s₽, выше планового темпа, накоплено 652 из\\s700$/u);
    if (args.showPeriodSelect) {
      await expect(canvas.getByRole('combobox', {
        name: 'Год отчёта'
      })).toBeVisible();
    }
    if (args.showAction) {
      await expect(canvas.getByRole('button', {
        name: /Действие шаблона/
      })).toBeVisible();
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  parameters: {
    docs: {
      source: storySourceDoc({
        code: exampleSource(sizeCards)
      }, 'lastLevel')
    },
    // Галерея одновременно анимирует несколько графиков Recharts: программный
    // рендерер стенда отрисовывает кадры JS-анимации секундами, и захват
    // расходует на ожидание большую часть бюджета.
    screenshot: {
      reducedMotion: true
    }
  },
  render: () => <div style={galleryStyle}>
      {sizeCards.map(periods => <AreaExample key={periods[0].size} periods={periods} />)}
    </div>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Варианты',
  parameters: {
    docs: {
      source: storySourceDoc({
        code: exampleSource(variantCards)
      }, 'lastLevel')
    },
    // Галерея одновременно анимирует несколько графиков Recharts: программный
    // рендерер стенда отрисовывает кадры JS-анимации секундами, и захват
    // расходует на ожидание большую часть бюджета.
    screenshot: {
      reducedMotion: true
    }
  },
  render: () => <div style={galleryStyle}>
      {variantCards.map(periods => <AreaExample key={periods[0].data.title} periods={periods} />)}
    </div>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's', 'l']), {
    label: 'Вариант',
    options: [{
      label: 'Факт и план по месяцам',
      props: {
        variant: 'gap'
      }
    }, {
      label: 'Темп годового плана',
      props: {
        variant: 'pace'
      }
    }, {
      label: 'Вариант станет известен после загрузки',
      props: {
        variant: 'unknown'
      }
    }]
  }]} />,
  play: async ({
    canvasElement
  }) => {
    if (process.env.STORYBOOK_SCREENSHOT_TEST !== '1') return;
    const canvas = within(canvasElement);
    const options = within(canvasElement.ownerDocument.body);
    const variant = canvas.getByRole('combobox', {
      name: 'Вариант'
    });
    const show = (name: string) => userEvent.click(canvas.getByRole('button', {
      name
    }));
    await userEvent.click(variant);
    await userEvent.click(options.getByRole('treeitem', {
      name: 'Темп годового плана'
    }));
    await expect(variant).toHaveTextContent('Темп годового плана');
    await show('Показать данные');
    await expect(canvas.getByText('накоплено 95 из 360')).toBeVisible();
    await show('Показать ошибку');
    await expect(canvas.getByRole('alert')).toBeVisible();
    await expect(variant).toHaveTextContent('Темп годового плана');
    await userEvent.click(variant);
    await userEvent.click(options.getByRole('treeitem', {
      name: 'Факт и план по месяцам'
    }));
    await show('Показать загрузку');
    await expect(canvas.getByRole('status')).toHaveTextContent('Загрузка данных');
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{J as n,$ as r,A as t};