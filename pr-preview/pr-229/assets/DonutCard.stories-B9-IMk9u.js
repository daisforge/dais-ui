import{r as S,b as s}from"./react-UEdzNlUe.js";import{s as P}from"./storySourceDoc-DI6d-aYW.js";import"./index-Dgmteq0e.js";import{D as r}from"./DonutCard-DYKrM1hX.js";import{L as V,p as A,l as B}from"./loadStatesSourceDoc-CyzXNiWM.js";import{s as H}from"./showTemplateAction-B8OYOps7.js";import{a as M,e as q,u as I,c as u}from"./compositionData-JImkjIvX.js";import{C as N}from"./CompositionShowcase-BF7_D64Z.js";import{c as K,a as T}from"./compositionSource-DZFVQfiZ.js";function y({initialLoadState:e="loading",size:a="m",layout:o="list"}){const[t,n]=S.useState(e),p=S.useCallback(async()=>{n("loading"),await new Promise(m=>{window.setTimeout(m,1200)}),n("ready")},[]);return t!=="ready"?s.jsxDEV(r,{size:a,layout:o,loadState:t,onRetry:p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/examples/LoadStates.tsx",lineNumber:31,columnNumber:7},this):s.jsxDEV(r,{size:a,layout:o,data:{title:"Заявки по каналам",unit:"шт.",items:[{id:"web",name:"Сайт",value:64},{id:"phone",name:"Телефон",value:27},{id:"office",name:"Офис",value:19}]}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/examples/LoadStates.tsx",lineNumber:41,columnNumber:5},this)}try{y.displayName="LoadStatesExample",y.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"DonutCardProps"}},layout:{defaultValue:{value:"list"},description:"",name:"layout",required:!1,type:{name:"DonutCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Y=`import {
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
`;function _({scenario:e="expenses",periodSelect:a=!0,size:o,layout:t,shareDigits:n,valueDigits:p,maxParts:m,accent:j}){return{scenario:e,periodSelect:a,props:{size:o,layout:t,shareDigits:n,valueDigits:p,maxParts:m,accent:j}}}function F(e){const{scenario:a,periodSelect:o,props:t}=_(e),n=I(u[a],o);return s.jsxDEV(r,{...t,...n,action:{label:"Подробнее",onClick:H}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:73,columnNumber:5},this)}const O=[{label:"S — 250 × 250 px",versions:u.expenses,props:{size:"s"}},{label:"M — 510 × 250 px",versions:u.expenses,props:{size:"m"}}],R=[{label:"Список категорий в S",versions:u.expenses,props:{size:"s",layout:"list",maxParts:4}},{label:"Список категорий со значениями в M",versions:u.support,props:{size:"m",layout:"list",shareDigits:1}},{label:"Пустой набор данных",versions:[{id:"2027",label:"2027",data:{title:"Расходы",unit:"млн ₽",items:[]}}],props:{size:"s"}}],G={title:"Графики/Аналитические шаблоны/Состав целого/Кольцо (DonutCard)",component:r,tags:["!autodocs"],parameters:{controls:{disable:!0}}},x={...M,layout:{name:"Раскладка",control:{type:"inline-radio",labels:{caps:"Проценты у дуг",list:"Список категорий"}},options:["caps","list"],description:"Проценты у дуг или список категорий."}},i={name:"Песочница",args:{data:q,scenario:"expenses",periodSelect:!0,size:"s",layout:"caps",shareDigits:0,maxParts:5},argTypes:x,parameters:{controls:{disable:!1,include:Object.values(x).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,{args:a})=>{const{scenario:o,periodSelect:t,props:n}=_(a);return K("DonutCard",o,t,n)}}}},render:F},J=T("DonutCard",O),l={name:"Размеры",...P({code:J}),render:()=>s.jsxDEV(N,{card:r,examples:O},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:186,columnNumber:17},void 0)},Q=T("DonutCard",R),c={name:"Варианты",...P({code:Q}),render:()=>s.jsxDEV(N,{card:r,examples:R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:194,columnNumber:17},void 0)},d={name:"Загрузка и ошибка",...B(Y),render:()=>s.jsxDEV(V,{example:y,controls:[A(["m","s"]),{label:"Раскладка",options:[{label:"Список категорий",props:{layout:"list"}},{label:"Проценты у дуг",props:{layout:"caps"}}]}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DonutCard/DonutCard.stories.tsx",lineNumber:201,columnNumber:5},void 0),play:async({canvasElement:e})=>{}};var v,C,g;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(g=(C=i.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};var b,f,D;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: sizesCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={sizes} />
}`,...(D=(f=l.parameters)==null?void 0:f.docs)==null?void 0:D.source}}};var w,k,E;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: variantsCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={variants} />
}`,...(E=(k=c.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};var h,L,z;d.parameters={...d.parameters,docs:{...(h=d.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(z=(L=d.parameters)==null?void 0:L.docs)==null?void 0:z.source}}};const U=["Playground","Sizes","Variants","LoadStates"],se=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:d,Playground:i,Sizes:l,Variants:c,__namedExportsOrder:U,default:G},Symbol.toStringTag,{value:"Module"}));export{se as D,i as P};
