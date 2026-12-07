import{r as S,j as s}from"./react-DYHuXpTF.js";import{s as T}from"./storySourceDoc-DI6d-aYW.js";import"./index-BmaccWcy.js";import{D as r}from"./DonutCard-tB2NSiGI.js";import{L as B,p as H,l as V}from"./loadStatesSourceDoc-C4ZU0Agf.js";import{s as M}from"./showTemplateAction-CsdmAz_s.js";import{a as q,e as N,u as I,c as d}from"./compositionData-C3amJPhH.js";import{C as _}from"./CompositionShowcase-CFY9dP1x.js";import{c as K,a as k}from"./compositionSource-DDG87Ucz.js";function y({initialLoadState:e="loading",size:a="m",layout:t="list"}){const[n,o]=S.useState(e),u=S.useCallback(async()=>{o("loading"),await new Promise(m=>{window.setTimeout(m,1200)}),o("ready")},[]);return n!=="ready"?s.jsx(r,{size:a,layout:t,loadState:n,onRetry:u}):s.jsx(r,{size:a,layout:t,data:{title:"Заявки по каналам",unit:"шт.",items:[{id:"web",name:"Сайт",value:64},{id:"phone",name:"Телефон",value:27},{id:"office",name:"Офис",value:19}]}})}try{y.displayName="LoadStatesExample",y.__docgenInfo={description:"",displayName:"LoadStatesExample",props:{layout:{defaultValue:{value:"list"},description:"",name:"layout",required:!1,type:{name:"DonutCardProps"}},size:{defaultValue:{value:"m"},description:"",name:"size",required:!1,type:{name:"DonutCardProps"}},initialLoadState:{defaultValue:{value:"loading"},description:"",name:"initialLoadState",required:!1,type:{name:"ChartCardLoadState"}}}}}catch{}const Y=`import {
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
`;function j({scenario:e="expenses",periodSelect:a=!0,size:t,layout:n,shareDigits:o,valueDigits:u,maxParts:m,accent:A}){return{scenario:e,periodSelect:a,props:{size:t,layout:n,shareDigits:o,valueDigits:u,maxParts:m,accent:A}}}function F(e){const{scenario:a,periodSelect:t,props:n}=j(e),o=I(d[a],t);return s.jsx(r,{...n,...o,action:{label:"Подробнее",onClick:M}})}const O=[{label:"S — 250 × 250 px",versions:d.expenses,props:{size:"s"}},{label:"M — 510 × 250 px",versions:d.expenses,props:{size:"m"}}],R=[{label:"Список категорий в S",versions:d.expenses,props:{size:"s",layout:"list",maxParts:4}},{label:"Список категорий со значениями в M",versions:d.support,props:{size:"m",layout:"list",shareDigits:1}},{label:"Пустой набор данных",versions:[{id:"2027",label:"2027",data:{title:"Расходы",unit:"млн ₽",items:[]}}],props:{size:"s"}}],G={title:"Графики/DonutCard",component:r,tags:["!autodocs"],parameters:{controls:{disable:!0}}},x={...q,layout:{name:"Раскладка",control:{type:"inline-radio",labels:{caps:"Проценты у дуг",list:"Список категорий"}},options:["caps","list"],description:"Проценты у дуг или список категорий."}},i={name:"Песочница",args:{data:N,scenario:"expenses",periodSelect:!0,size:"s",layout:"caps",shareDigits:0,maxParts:5},argTypes:x,parameters:{controls:{disable:!1,include:Object.values(x).map(({name:e})=>e)},docs:{source:{type:"dynamic",transform:(e,{args:a})=>{const{scenario:t,periodSelect:n,props:o}=j(a);return K("DonutCard",t,n,o)}}}},render:F},J=k("DonutCard",O),l={name:"Размеры",...T({code:J}),render:()=>s.jsx(_,{card:r,examples:O})},Q=k("DonutCard",R),c={name:"Варианты",...T({code:Q}),render:()=>s.jsx(_,{card:r,examples:R})},p={name:"Загрузка и ошибка",...V(Y),render:()=>s.jsx(B,{example:y,controls:[H(["m","s"]),{label:"Раскладка",options:[{label:"Список категорий",props:{layout:"list"}},{label:"Проценты у дуг",props:{layout:"caps"}}]}]}),play:async({canvasElement:e})=>{}};var v,C,g;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(g=(C=i.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};var w,f,b;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    code: sizesCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={sizes} />
}`,...(b=(f=l.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var D,z,L;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Варианты',
  ...storySourceDoc({
    code: variantsCode
  }),
  render: () => <CompositionShowcase card={DonutCard} examples={variants} />
}`,...(L=(z=c.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};var P,E,h;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(h=(E=p.parameters)==null?void 0:E.docs)==null?void 0:h.source}}};const U=["Playground","Sizes","Variants","LoadStates"],se=Object.freeze(Object.defineProperty({__proto__:null,LoadStates:p,Playground:i,Sizes:l,Variants:c,__namedExportsOrder:U,default:G},Symbol.toStringTag,{value:"Module"}));export{se as D,i as P};
