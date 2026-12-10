import{r as h,b as s}from"./react-UEdzNlUe.js";import{s as D}from"./storySourceDoc-DI6d-aYW.js";import{w as E,e as u,u as S}from"./index-Dgmteq0e.js";import{D as r}from"./DonutCard-B95R3p4f.js";import{L as K,p as Y,l as G}from"./loadStatesSourceDoc-fl3Hu5WG.js";import{s as Q}from"./showTemplateAction-CsdmAz_s.js";import{a as U,e as X,u as Z,c as x}from"./compositionData-DpC8-7e0.js";import{C as W}from"./CompositionShowcase-DnA8zvhx.js";import{c as ee,a as $}from"./compositionSource-DYC84zEs.js";function C({initialLoadState:e="loading",size:a="m",layout:o="list"}){const[n,t]=h.useState(e),i=h.useCallback(async()=>{t("loading"),await new Promise(l=>{window.setTimeout(l,1200)}),t("ready")},[]);return n!=="ready"?s.jsxDEV(r,{size:a,layout:o,loadState:n,onRetry:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/examples/LoadStates.tsx",lineNumber:31,columnNumber:7},this):s.jsxDEV(r,{size:a,layout:o,data:{title:"Заявки по каналам",unit:"шт.",items:[{id:"web",name:"Сайт",value:64},{id:"phone",name:"Телефон",value:27},{id:"office",name:"Офис",value:19}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/examples/LoadStates.tsx",lineNumber:41,columnNumber:5},this)}try{C.displayName="LoadStatesExample",C.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"DonutCardProps"}},layout:{defaultValue:{value:"list"},description:"",name:"layout",required:!1,type:{name:"DonutCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const te=`import {
  DonutCard,
  type DonutCardProps,
} from '@ui-kit/components/Charts/ChartCards/DonutCard';
import type { ChartCardLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import { useCallback, useState } from 'react';

export type LoadStatesExampleOptions = Pick<DonutCardProps, 'size' | 'layout'>;

export function LoadStatesExample({
  initialLoadState = 'loading',
  size = 'm',
  layout = 'list',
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
    return (
      <DonutCard
        size={size}
        layout={layout}
        loadState={loadState}
        onRetry={retry}
      />
    );
  }

  return (
    <DonutCard
      size={size}
      layout={layout}
      data={{
        title: 'Заявки по каналам',
        unit: 'шт.',
        items: [
          { id: 'web', name: 'Сайт', value: 64 },
          { id: 'phone', name: 'Телефон', value: 27 },
          { id: 'office', name: 'Офис', value: 19 },
        ],
      }}
    />
  );
}
`;function q({scenario:e="expenses",periodSelect:a=!0,size:o,layout:n,shareDigits:t,valueDigits:i,maxParts:l,accent:f}){return{scenario:e,periodSelect:a,props:{size:o,layout:n,shareDigits:t,valueDigits:i,maxParts:l,accent:f}}}function ae(e){const{scenario:a,periodSelect:o,props:n}=q(e),t=Z(x[a],o);return s.jsxDEV(r,{...n,...t,action:{label:"Подробнее",onClick:Q}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:73,columnNumber:5},this)}const F=[{label:"S — 250 × 250 px",versions:x.expenses,props:{size:"s"}},{label:"M — 510 × 250 px",versions:x.expenses,props:{size:"m"}}],I=[{label:"Список категорий в S",versions:x.expenses,props:{size:"s",layout:"list",maxParts:4}},{label:"Список категорий со значениями в M",versions:x.support,props:{size:"m",layout:"list",shareDigits:1}},{label:"Пустой набор данных",versions:[{id:"2027",label:"2027",data:{title:"Расходы",unit:"млн ₽",items:[]}}],props:{size:"s"}}],ne={title:"Графики/DonutCard",component:r,tags:["!autodocs"],parameters:{controls:{disable:!0}}},k={...U,layout:{name:"Раскладка",control:{type:"inline-radio",labels:{caps:"Проценты у дуг",list:"Список категорий"}},options:["caps","list"],description:"Проценты у дуг или список категорий."}},p={name:"Песочница",args:{data:X,scenario:"expenses",periodSelect:!0,size:"s",layout:"caps",shareDigits:0,maxParts:5},argTypes:k,parameters:{controls:{disable:!1,include:Object.values(k).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,{args:a})=>{const{scenario:o,periodSelect:n,props:t}=q(a);return ee("DonutCard",o,n,t)}}}},render:ae},oe=$("DonutCard",F),m={name:"Размеры",...D({code:oe}),render:()=>s.jsxDEV(W,{card:r,examples:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:186,columnNumber:17},void 0)},se=$("DonutCard",I),y={name:"Варианты",...D({code:se}),render:()=>s.jsxDEV(W,{card:r,examples:I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:194,columnNumber:17},void 0)},c={title:"Расходы на содержание инфраструктуры и обслуживание информационных систем во всех регионах присутствия",shortTitle:"Расходы на инфраструктуру и обслуживание информационных систем во всех регионах",period:"За ноябрь",items:[{id:"infra",name:"Инфраструктура",value:72},{id:"it",name:"Обслуживание",value:28}]},w={text:"Текущие расходы по данным финансового отчёта",mouseEnterDelay:100},g={name:"Длинные заголовки",...D({code:`import { DonutCard } from '@daisforge/ui';

const data = ${JSON.stringify(c,null,2)};

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <DonutCard data={data} />
      <DonutCard
        data={data}
        titleLines={3}
        titleTooltipProps={${JSON.stringify(w)}}
      />
    </div>
  );
}`}),render:()=>s.jsxDEV("div",{style:{display:"flex",flexWrap:"wrap",gap:24},children:[s.jsxDEV(r,{data:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:236,columnNumber:7},void 0),s.jsxDEV(r,{data:c,titleLines:3,titleTooltipProps:w},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:237,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:235,columnNumber:5},void 0),play:async({canvasElement:e})=>{const{ownerDocument:a}=e;await a.fonts.ready;const o=E(e),n=E(a.body),t=()=>{const[d,b]=o.getAllByRole("heading",{name:c.shortTitle,level:3});if(!d||!b)throw new Error("В примере должны быть оба заголовка");return[d,b]},[i,l]=t(),f=d=>Math.round(d.clientHeight/parseFloat(getComputedStyle(d).lineHeight));await u(f(i)).toBe(2),await u(f(l)).toBe(3),await u(i).not.toHaveAttribute("title"),await S.hover(i),await u(await n.findByText(c.title)).toBeVisible(),await S.unhover(t()[0]),await S.hover(l),await u(await n.findByText(w.text)).toBeVisible(),await S.unhover(t()[1])}},v={name:"Загрузка и ошибка",...G(te),render:()=>s.jsxDEV(K,{example:C,controls:[Y(["m","s"]),{label:"Раскладка",options:[{label:"Список категорий",props:{layout:"list"}},{label:"Проценты у дуг",props:{layout:"caps"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:283,columnNumber:5},void 0),play:async({canvasElement:e})=>{}};var L,T,N;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Песочница',
  args: {
    data: expenses,
    scenario: 'expenses',
    periodSelect: true,
    size: 's',
    layout: 'caps',
    shareDigits: 0,
    maxParts: 5
  },
  argTypes: playgroundArgTypes,
  parameters: {
    controls: {
      disable: false,
      include: Object.values(playgroundArgTypes).map(({
        name
      }) => name)
    },
    docs: {
      source: {
        type: 'dynamic',
        transform: (_source: string, {
          args
        }: StoryContext<StoryArgs>) => {
          const {
            scenario,
            periodSelect,
            props
          } = getPlaygroundProps(args);
          return compositionPlaygroundSource('DonutCard', scenario, periodSelect, props);
        }
      }
    }
  },
  render: DonutPlayground
}`,...(N=(T=p.parameters)==null?void 0:T.docs)==null?void 0:N.source}}};var P,H,z;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: sizesCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={sizes} />
}`,...(z=(H=m.parameters)==null?void 0:H.docs)==null?void 0:z.source}}};var B,V,_;y.parameters={...y.parameters,docs:{...(B=y.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: variantsCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={variants} />
}`,...(_=(V=y.parameters)==null?void 0:V.docs)==null?void 0:_.source}}};var O,j,R;g.parameters={...g.parameters,docs:{...(O=g.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Длинные заголовки',
  ...storySourceDoc({
    code: \`import { DonutCard } from '@daisforge/ui';

const data = \${JSON.stringify(titleData, null, 2)};

export function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <DonutCard data={data} />
      <DonutCard
        data={data}
        titleLines={3}
        titleTooltipProps={\${JSON.stringify(titleTooltipProps)}}
      />
    </div>
  );
}\`
  }),
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 24
  }}>
      <DonutCard data={titleData} />
      <DonutCard data={titleData} titleLines={3} titleTooltipProps={titleTooltipProps} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const {
      ownerDocument
    } = canvasElement;
    await ownerDocument.fonts.ready;
    const canvas = within(canvasElement);
    const page = within(ownerDocument.body);
    const getHeadings = (): [HTMLElement, HTMLElement] => {
      const [first, second] = canvas.getAllByRole('heading', {
        name: titleData.shortTitle,
        level: 3
      });
      if (!first || !second) {
        throw new Error('В примере должны быть оба заголовка');
      }
      return [first, second];
    };
    const [defaultHeading, customHeading] = getHeadings();
    const getLineCount = (heading: HTMLElement) => Math.round(heading.clientHeight / parseFloat(getComputedStyle(heading).lineHeight));
    await expect(getLineCount(defaultHeading)).toBe(2);
    await expect(getLineCount(customHeading)).toBe(3);
    await expect(defaultHeading).not.toHaveAttribute('title');
    await userEvent.hover(defaultHeading);
    await expect(await page.findByText(titleData.title)).toBeVisible();
    await userEvent.unhover(getHeadings()[0]);
    await userEvent.hover(customHeading);
    await expect(await page.findByText(titleTooltipProps.text)).toBeVisible();
    await userEvent.unhover(getHeadings()[1]);
  }
}`,...(R=(j=g.parameters)==null?void 0:j.docs)==null?void 0:R.source}}};var A,M,J;v.parameters={...v.parameters,docs:{...(A=v.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Загрузка и ошибка',
  ...loadStatesSourceDoc(loadStatesCode),
  render: () => <LoadStatePreviews<LoadStatesExampleOptions> example={LoadStatesExample} controls={[previewSizes(['m', 's']), {
    label: 'Раскладка',
    options: [{
      label: 'Список категорий',
      props: {
        layout: 'list'
      }
    }, {
      label: 'Проценты у дуг',
      props: {
        layout: 'caps'
      }
    }]
  }]} />,
  play: async ({
    canvasElement
  }) => {
    if (process.env.STORYBOOK_SCREENSHOT_TEST !== '1') return;
    const canvas = within(canvasElement);
    const options = within(canvasElement.ownerDocument.body);
    const size = canvas.getByRole('combobox', {
      name: 'Размер карточки'
    });
    const layout = canvas.getByRole('combobox', {
      name: 'Раскладка'
    });
    size.focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await expect(size).toHaveTextContent('S');
    await expect(canvas.getByRole('article')).toHaveStyle({
      width: '250px'
    });
    await userEvent.click(layout);
    await userEvent.click(options.getByRole('treeitem', {
      name: 'Проценты у дуг'
    }));
    await expect(layout).toHaveTextContent('Проценты у дуг');
    await expect(size).toHaveTextContent('S');
    await expect(canvas.getByRole('status')).toHaveTextContent('Загрузка данных');
    await userEvent.click(layout);
    await userEvent.click(options.getByRole('treeitem', {
      name: 'Список категорий'
    }));
    await userEvent.click(size);
    await userEvent.click(options.getByRole('treeitem', {
      name: 'M'
    }));
  }
}`,...(J=(M=v.parameters)==null?void 0:M.docs)==null?void 0:J.source}}};const re=["Playground","Sizes","Variants","Titles","LoadStates"],ve=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:v,Playground:p,Sizes:m,Titles:g,Variants:y,__namedExportsOrder:re,default:ne},Symbol.toStringTag,{value:"Module"}));export{ve as D,p as P};
