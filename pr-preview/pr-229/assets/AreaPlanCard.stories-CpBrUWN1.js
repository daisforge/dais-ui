import{r as b,b as s}from"./react-UEdzNlUe.js";import{b as aa,c as ea,a as na,s as ta}from"./showTemplateAction-Bw-1ynU7.js";import{s as G}from"./storySourceDoc-DI6d-aYW.js";import{w as ra,e as v}from"./index-Dgmteq0e.js";import{A as g}from"./AreaPlanCard-BD5yQqwk.js";import{L as oa,p as sa,l as ia}from"./loadStatesSourceDoc-D6DMM-YF.js";import{a as A,b as la,c}from"./data-DwvHBSkY.js";const k={title:"Выпуск продукции",year:2026,unit:"тыс. шт.",currentMonth:3,annualPlan:360,periods:[{month:1,actual:31,plan:30},{month:2,actual:28,plan:30},{month:3,actual:36,plan:32}]},E={gap:{variant:"gap",data:k},pace:{variant:"pace",data:k}};function h({initialLoadState:a="loading",size:e="m",variant:n="gap"}){const[r,t]=b.useState(a),i=b.useCallback(async()=>{t("loading"),await new Promise(o=>{window.setTimeout(o,1200)}),t("ready")},[]);if(r!=="ready"){const o={size:e,loadState:r,onRetry:i};return n==="unknown"?s.jsxDEV(g,{...o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx",lineNumber:54,columnNumber:7},this):s.jsxDEV(g,{...E[n],...o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx",lineNumber:56,columnNumber:7},this)}return s.jsxDEV(g,{...E[n==="unknown"?"gap":n],size:e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/examples/LoadStates.tsx",lineNumber:61,columnNumber:5},this)}try{h.displayName="LoadStatesExample",h.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"AreaPlanCardProps"}},variant:{defaultValue:{value:"gap"},description:"",name:"variant",required:!1,type:{name:"any"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const ca=`import {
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
`,da={title:"Графики/Аналитические шаблоны/Факт и план/Области (AreaPlanCard)",component:g,tags:["!autodocs"]},I=["s","m","l"],pa=["pace","gap"],L=Array.from({length:12},(a,e)=>e+1),ma=new Intl.DateTimeFormat("ru",{month:"long"}),S={scenario:"ok",variant:"pace",size:"m",currentMonth:"dataset",cardRadius:20,curve:"smooth",stroke:2,fill:.5,cardGlow:.35,wholeDeviation:!0,motion:!0,showAction:!0,showPeriodSelect:!0};function w({scenario:a,variant:e,size:n,accent:r,currentMonth:t,cardRadius:i,curve:o,stroke:F,fill:W,cardGlow:J,valueDigits:K,better:Q,wholeDeviation:U,motion:X}){const y=c[a],Z=y[e],f=t==="dataset"?Z.currentMonth:t,P={size:n,accent:r,cardRadius:i,cardGlow:J,valueDigits:K,better:Q??(a==="budget"?"down":void 0),appearance:{curve:o,stroke:F,fill:W},motion:X};return e==="pace"?{...P,variant:e,data:{...y.pace,currentMonth:f},wholeDeviation:U}:{...P,variant:e,data:{...y.gap,currentMonth:f}}}function l(a,e,n="dataset"){const r=la[e],t={title:a.data.title,...n==="dataset"?{}:{currentMonth:n}};return[a,a.variant==="pace"?{...a,data:{...r.pace,...t}}:{...a,data:{...r.gap,...t}}]}function x({periods:a,showAction:e=!0,showPeriodSelect:n=!0}){const[r,t]=b.useState(String(a[0].data.year)),i=n&&a.find(({data:o})=>String(o.year)===r)||a[0];return s.jsxDEV(g,{...i,periodLabel:String(i.data.year),headerSelect:n?{label:"Год отчёта",value:String(i.data.year),options:a.map(({data:o})=>({value:String(o.year),label:String(o.year)})),onChange:t}:void 0,action:e?{label:`Действие шаблона «${i.data.title}»`,onClick:ta}:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/AreaPlanCard.stories.tsx",lineNumber:154,columnNumber:5},this)}function C(a,{showAction:e=!0,showPeriodSelect:n=!0}={}){const r=a.map(t=>n?t:[t[0]]);return`import { AreaPlanCard, type AreaPlanCardProps } from '@daisforge/ui';${n?`
import { useState } from 'react';`:""}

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
      }}`:""}${e?`
      action={{
        label: 'Действие шаблона «' + props.data.title + '»',
        onClick: () => window.alert('Нажата стрелка шаблона'),
      }}`:""}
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
}`}const Y={display:"flex",flexWrap:"wrap",gap:16,alignItems:"start"},N=I.map(a=>l(w({...S,size:a}),S.scenario)),D=[l({variant:"pace",size:"s",data:{...c.lag.pace,title:"Эффект от автоматизации корпоративных процессов к годовому плану"},wholeDeviation:!0},"lag"),l({variant:"gap",size:"m",data:c.support.gap},"support"),l({variant:"pace",size:"m",data:{...c.support.pace,periods:c.support.pace.periods.map(a=>a.month===9?{...a,actual:null}:a)}},"support")],d={name:"Песочница",args:S,argTypes:{variant:{name:"Вид сравнения",options:pa,control:{type:"inline-radio",labels:{pace:"Темп",gap:"По месяцам"}}},scenario:{name:"Данные",options:A.map(([a])=>a),control:{type:"select",labels:Object.fromEntries(A)}},size:{name:"Размер",options:I,control:"inline-radio"},currentMonth:{name:"Текущий месяц",options:["dataset",...L],control:{type:"select",labels:{...Object.fromEntries(L.map(a=>[a,ma.format(new Date(2026,a-1,1))])),dataset:"Из набора данных"}}},cardRadius:{name:"Скругление карточки, px",control:{type:"range",min:8,max:28,step:1}},accent:na,curve:{name:"Форма линии",options:["smooth","straight"],control:{type:"inline-radio",labels:{smooth:"Плавная",straight:"Прямая"}}},stroke:{name:"Толщина линии, px",control:{type:"range",min:1,max:5,step:1}},fill:{name:"Непрозрачность области",control:{type:"range",min:0,max:1,step:.05}},cardGlow:ea,valueDigits:aa,better:{name:"Благоприятное направление",options:["up","down"],control:{type:"inline-radio",labels:{up:"Выше плана",down:"Ниже плана"}},description:"В примере расходов по умолчанию благоприятен результат ниже лимита."},motion:{name:"Анимация",control:"boolean"},wholeDeviation:{name:"Округлять отклонение до целого",description:"Имеет приоритет над точностью значения отклонения.",if:{arg:"variant",eq:"pace"},control:"boolean"},showAction:{name:"Кнопка действия",control:"boolean"},showPeriodSelect:{name:"Выбор года в шапке",control:"boolean"}},parameters:{controls:{exclude:["data","action","appearance","headerSelect","periodLabel"]},docs:{description:{story:"Сравните темп и помесячный разрыв на финансовых данных и обращениях поддержки."},source:{type:"dynamic",transform:(a,e)=>C([l(w(e.args),e.args.scenario,e.args.currentMonth)],e.args)}}},render:a=>s.jsxDEV(x,{periods:l(w(a),a.scenario,a.currentMonth),showAction:a.showAction,showPeriodSelect:a.showPeriodSelect},`${a.scenario}-${a.currentMonth}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/AreaPlanCard.stories.tsx",lineNumber:395,columnNumber:5},void 0),play:async({args:a,canvasElement:e})=>{const n=ra(e);await v(n.getByRole("slider",{name:"Месяц графика"})).toHaveAttribute("aria-valuetext","Ноябрь"),a.showPeriodSelect&&await v(n.getByRole("combobox",{name:"Год отчёта"})).toBeVisible(),a.showAction&&await v(n.getByRole("button",{name:/Действие шаблона/})).toBeVisible()}},p={name:"Размеры",...G({code:C(N)}),render:()=>s.jsxDEV("div",{style:Y,children:N.map(a=>s.jsxDEV(x,{periods:a},a[0].size,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/AreaPlanCard.stories.tsx",lineNumber:430,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/AreaPlanCard.stories.tsx",lineNumber:428,columnNumber:5},void 0)},m={name:"Варианты",...G({code:C(D)}),render:()=>s.jsxDEV("div",{style:Y,children:D.map(a=>s.jsxDEV(x,{periods:a},a[0].data.title,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/AreaPlanCard.stories.tsx",lineNumber:442,columnNumber:9},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/AreaPlanCard.stories.tsx",lineNumber:440,columnNumber:5},void 0)},u={name:"Загрузка и ошибка",...ia(ca),render:()=>s.jsxDEV(oa,{example:h,controls:[sa(["m","s","l"]),{label:"Вариант",options:[{label:"Факт и план по месяцам",props:{variant:"gap"}},{label:"Темп годового плана",props:{variant:"pace"}},{label:"Вариант станет известен после загрузки",props:{variant:"unknown"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/AreaPlanCard/AreaPlanCard.stories.tsx",lineNumber:452,columnNumber:5},void 0),play:async({canvasElement:a})=>{}};var z,V,R;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
      options: sizes,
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
    curve: {
      name: 'Форма линии',
      options: ['smooth', 'straight'],
      control: {
        type: 'inline-radio',
        labels: {
          smooth: 'Плавная',
          straight: 'Прямая'
        }
      }
    },
    stroke: {
      name: 'Толщина линии, px',
      control: {
        type: 'range',
        min: 1,
        max: 5,
        step: 1
      }
    },
    fill: {
      name: 'Непрозрачность области',
      control: {
        type: 'range',
        min: 0,
        max: 1,
        step: 0.05
      }
    },
    cardGlow: chartCardGlowControl,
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
    motion: {
      name: 'Анимация',
      control: 'boolean'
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
      exclude: ['data', 'action', 'appearance', 'headerSelect', 'periodLabel']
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
    await expect(canvas.getByRole('slider', {
      name: 'Месяц графика'
    })).toHaveAttribute('aria-valuetext', 'Ноябрь');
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
}`,...(R=(V=d.parameters)==null?void 0:V.docs)==null?void 0:R.source}}};var B,_,j;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: exampleSource(sizeCards)
  }),
  render: () => <div style={galleryStyle}>
      {sizeCards.map(periods => <AreaExample key={periods[0].size} periods={periods} />)}
    </div>
}`,...(j=(_=p.parameters)==null?void 0:_.docs)==null?void 0:j.source}}};var O,T,M;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: exampleSource(variantCards)
  }),
  render: () => <div style={galleryStyle}>
      {variantCards.map(periods => <AreaExample key={periods[0].data.title} periods={periods} />)}
    </div>
}`,...(M=(T=m.parameters)==null?void 0:T.docs)==null?void 0:M.source}}};var $,H,q;u.parameters={...u.parameters,docs:{...($=u.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(q=(H=u.parameters)==null?void 0:H.docs)==null?void 0:q.source}}};const ua=["Playground","Sizes","Variants","LoadStates"],xa=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:u,Playground:d,Sizes:p,Variants:m,__namedExportsOrder:ua,default:da},Symbol.toStringTag,{value:"Module"}));export{xa as A,d as P};
