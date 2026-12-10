import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-CKLGds2-.js";import{C as o,w as ee}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{ir as te,rr as ne}from"./@salutejs/sdds-finai-PdMQDohg.js";import"./color-C4YDvKZV.js";import{i as re,r as s}from"./Typography-7tXoEddh.js";import{n as c,t as ie}from"./storySourceDoc-CZAtbknf.js";import{i as ae,n as l,r as oe,t as u}from"./PageAlert-BFXT2q-A.js";import{i as se,n as d,r as ce,t as f}from"./new-year-1920-DEFN6vm9.js";import{n as le,t as p}from"./PageLayout-slOdFRLS.js";function m({image:e}){return(0,h.jsx)(x,{view:`custom`,title:`Команда FinAI поздравляет вас с Новым годом!`,image:e,onClose:()=>{}})}var h,g,_,v,y,b,x;function S(){return(S=e((()=>{l(),ae(),ce(),f(),i(),h=r(),g=`${d} 2x`,_=`${se} 2x`,v=[{media:`(min-width: 1281px)`,srcSet:g},{srcSet:_}],y=[{media:`(min-width: 1920px)`,srcSet:g},{srcSet:_}],b=[{media:`(min-width: 1600px)`,srcSet:g},{srcSet:_}],x=a(u)`
  /* Цвет неба иллюстрации: заливка продолжает её края. */
  background-color: #d2edff;

  /* Картинка в своём размере в сетке PageLayout (до 1920px), края
     растворяются в заливке и не ложатся под крестик. */
  .${oe.image} img {
    max-width: 1920px;
    margin-inline: auto;
    object-fit: none;
    mask-image: linear-gradient(
      to right,
      transparent 3.5rem,
      #000 8rem,
      #000 calc(100% - 8rem),
      transparent calc(100% - 3.5rem)
    );
  }
`})))()}var C;function w(){return(w=e((()=>{C=`import {
  PageAlert,
  pageAlertClassNames,
  type PageAlertImageSource,
} from '@ui-kit/components/PageAlert';
import image1280 from '@ui-kit/images/page-alert/new-year-1280.webp';
import image1920 from '@ui-kit/images/page-alert/new-year-1920.webp';
import styled from 'styled-components';

// Картинки экспортированы в ×2: дескриптор 2x задаёт CSS-размер вдвое меньше.
const art1920 = \`\${image1920} 2x\`;
const art1280 = \`\${image1280} 2x\`;

/** Вариант 1: с 1281px — картинка 1920, на узких экранах её края обрезаются. */
export const largerArt: PageAlertImageSource[] = [
  { media: '(min-width: 1281px)', srcSet: art1920 },
  { srcSet: art1280 },
];

/** Вариант 2: картинка 1920 — только с 1920px, ниже — 1280 и заливка по бокам. */
export const smallerArt: PageAlertImageSource[] = [
  { media: '(min-width: 1920px)', srcSet: art1920 },
  { srcSet: art1280 },
];

/** Вариант 3: переключение посередине, на 1600px. Так работает view="newYear". */
export const nearestArt: PageAlertImageSource[] = [
  { media: '(min-width: 1600px)', srcSet: art1920 },
  { srcSet: art1280 },
];

const Banner = styled(PageAlert)\`
  /* Цвет неба иллюстрации: заливка продолжает её края. */
  background-color: #d2edff;

  /* Картинка в своём размере в сетке PageLayout (до 1920px), края
     растворяются в заливке и не ложатся под крестик. */
  .\${pageAlertClassNames.image} img {
    max-width: 1920px;
    margin-inline: auto;
    object-fit: none;
    mask-image: linear-gradient(
      to right,
      transparent 3.5rem,
      #000 8rem,
      #000 calc(100% - 8rem),
      transparent calc(100% - 3.5rem)
    );
  }
\`;

export function NewYearBanner({ image }: { image: PageAlertImageSource[] }) {
  return (
    <Banner
      view="custom"
      title="Команда FinAI поздравляет вас с Новым годом!"
      image={image}
      onClose={() => {}}
    />
  );
}
`})))()}function T({alert:e}){return(0,E.jsxs)(D,{children:[(0,E.jsx)(p,{paddingTop:0,paddingBottom:0,minHeight:`auto`,children:(0,E.jsxs)(O,{children:[(0,E.jsx)(k,{$width:`7.5rem`}),(0,E.jsxs)(A,{children:[(0,E.jsx)(k,{$width:`2rem`}),(0,E.jsx)(k,{$width:`6rem`}),(0,E.jsx)(k,{$width:`6rem`})]}),(0,E.jsxs)(A,{children:[(0,E.jsx)(k,{$width:`2rem`}),(0,E.jsx)(k,{$width:`2rem`}),(0,E.jsx)(k,{$width:`2rem`})]})]})}),e,(0,E.jsx)(p,{paddingTop:16,minHeight:`auto`,children:(0,E.jsxs)(j,{children:[(0,E.jsx)(`div`,{}),(0,E.jsx)(`div`,{}),(0,E.jsx)(`div`,{})]})})]})}var E,D,O,k,A,j;function M(){return(M=e((()=>{le(),ee(),i(),E=r(),D=a.div`
  min-height: 20rem;
  background: ${o.backgroundPrimary};
`,O=a.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 3.5rem;
`,k=a.div`
  width: ${({$width:e})=>e};
  height: 2rem;
  border-radius: 0.75rem;
  background: ${o.surfaceSolidCard};
`,A=a.div`
  display: flex;
  gap: 0.5rem;
`,j=a.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;

  & > div {
    height: 10rem;
    border-radius: 1rem;
    background: ${o.surfaceSolidCard};
  }
`})))()}function ue({id:e,width:t}){let n=(0,N.useRef)(null),[r,i]=(0,N.useState)(1);return(0,N.useEffect)(()=>{let e=n.current;if(!e)return;let r=new ResizeObserver(([e])=>{e&&i(Math.min(1,e.contentRect.width/t))});return r.observe(e),()=>r.disconnect()},[t]),(0,P.jsx)(`div`,{ref:n,style:{height:I*r,overflow:`hidden`},children:(0,P.jsx)(`iframe`,{title:e,src:`iframe.html?viewMode=story&id=${encodeURIComponent(F+e)}`,width:t,height:I,loading:`lazy`,style:{border:0,transform:`scale(${r})`,transformOrigin:`0 0`}})})}function de({widths:e}){return(0,P.jsx)(`div`,{style:{display:`grid`,gap:40,padding:24},children:e.map(e=>(0,P.jsxs)(`section`,{style:{display:`grid`,gap:16},children:[(0,P.jsxs)(s,{variant:`H4`,bold:!0,children:[`Экран `,e,` px`]}),L.map(({id:t,title:n})=>(0,P.jsxs)(`div`,{style:{display:`grid`,gap:4},children:[(0,P.jsx)(s,{variant:`BodyS`,children:n}),(0,P.jsx)(ue,{id:t,width:e})]},t))]},e))})}var N,P,F,I,L;function R(){return(R=e((()=>{re(),N=n(),P=r(),F=`локальные-компоненты-pagealert--`,I=112,L=[{id:`variant-larger`,title:`Вариант 1. Картинка на размер больше`},{id:`variant-smaller`,title:`Вариант 2. Картинка на размер меньше`},{id:`variant-nearest`,title:`Вариант 3. Ближайшая (сейчас в newYear)`}]})))()}var fe=t({Default:()=>U,NewYear:()=>K,VariantLarger:()=>J,VariantNearest:()=>X,VariantSmaller:()=>Y,VariantsComparison:()=>Z,Views:()=>W,__namedExportsOrder:()=>Q,default:()=>V}),z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ie(),te(),l(),f(),S(),w(),M(),R(),z=r(),{fn:B}=__STORYBOOK_MODULE_TEST__,V={title:`Локальные компоненты/PageAlert`,tags:[`!autodocs`],component:u},H=`
import { PageAlert } from '@daisforge/ui';

`,U={name:`PageAlert`,...c({previewSource:`shown`,preCode:H}),argTypes:{view:{control:`select`,options:[`info`,`positive`,`negative`,`warning`,`custom`,`newYear`]},title:{control:`text`},description:{control:`text`},hasClose:{name:`hasClose`,description:"Показать кнопку закрытия — в коде передайте `onClose`",control:`boolean`},image:{description:'Фон для `view="custom"`',options:[`none`,`newYear`],mapping:{none:void 0,newYear:d},control:{type:`select`,labels:{none:`Нет`,newYear:`Новый год`}}},onClose:{control:!1}},args:{view:`info`,title:`Alert Title`,description:`Alert Description`,hasClose:!0,image:`none`,onClose:B()},render:({hasClose:e,onClose:t,...n})=>(0,z.jsx)(u,{...n,onClose:e?t:void 0})},W={name:`Все view`,...c({previewSource:`shown`,preCode:H,type:`code`}),render:()=>(0,z.jsxs)(ne,{orientation:`vertical`,mainAxisGap:16,children:[(0,z.jsx)(u,{view:`info`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,z.jsx)(u,{view:`positive`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,z.jsx)(u,{view:`negative`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,z.jsx)(u,{view:`warning`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}}),(0,z.jsx)(u,{view:`newYear`,title:`Alert Title`,description:`Alert Description`,onClose:()=>{}})]})},G={layout:`fullscreen`},K={name:`NewYear на странице`,parameters:{...G,docs:{source:c({preCode:H,type:`code`},`lastLevel`),canvas:{sourceState:`shown`},description:{story:'Готовый новогодний баннер: `view="newYear"`. Иллюстрация в сетке PageLayout, дальше — заливка. Сейчас работает как вариант 3.'}}},render:()=>(0,z.jsx)(T,{alert:(0,z.jsx)(u,{view:`newYear`,title:`Команда FinAI поздравляет вас с Новым годом!`,onClose:()=>{}})})},q={docs:{source:c({type:`code`,code:C.replace(/'@ui-kit\/components\/PageAlert'/,`'@daisforge/ui'`)},`lastLevel`),canvas:{sourceState:`shown`}}},J={name:`Вариант 1. Картинка на размер больше, края обрезаны`,parameters:{...G,docs:{...q.docs,description:{story:`До 1280px — картинка 1280, с 1281px — картинка 1920. Внутри диапазона края обрезаются маской: на 1281px — до 320px с каждой стороны.`}}},render:()=>(0,z.jsx)(T,{alert:(0,z.jsx)(m,{image:v})})},Y={name:`Вариант 2. Картинка на размер меньше, по бокам заливка`,parameters:{...G,docs:{...q.docs,description:{story:`До 1919px — картинка 1280 целиком, с 1920px — картинка 1920. Ничего не обрезается (кроме экранов уже 1280px), но по бокам до 320px заливки.`}}},render:()=>(0,z.jsx)(T,{alert:(0,z.jsx)(m,{image:y})})},X={name:`Вариант 3. Ближайшая картинка, переключение на 1600px`,parameters:{...G,docs:{...q.docs,description:{story:'До 1599px — картинка 1280 с заливкой по бокам, с 1600px — картинка 1920 с обрезкой краёв. Потери — не больше 160px с каждой стороны. Так сейчас работает `view="newYear"`.'}}},render:()=>(0,z.jsx)(T,{alert:(0,z.jsx)(m,{image:b})})},Z={name:`Сравнение вариантов на 1300, 1600 и 1900 px`,parameters:{...G,screenshot:{skip:!0,skipReason:`Сравнение собрано из iframe других stories: их PNG уже снимаются отдельно`},docs:{description:{story:`Каждый вариант открыт в iframe фиксированной ширины, поэтому разницу видно на любом мониторе. Кадр уменьшается под ширину страницы.`}}},render:()=>(0,z.jsx)(de,{widths:[1300,1600,1900]})},Q=[`Default`,`Views`,`NewYear`,`VariantLarger`,`VariantSmaller`,`VariantNearest`,`VariantsComparison`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'PageAlert',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  argTypes: {
    view: {
      control: 'select',
      options: ['info', 'positive', 'negative', 'warning', 'custom', 'newYear']
    },
    title: {
      control: 'text'
    },
    description: {
      control: 'text'
    },
    hasClose: {
      name: 'hasClose',
      description: 'Показать кнопку закрытия — в коде передайте \`onClose\`',
      control: 'boolean'
    },
    image: {
      description: 'Фон для \`view="custom"\`',
      options: ['none', 'newYear'],
      mapping: {
        none: undefined,
        newYear: newYearImage1920
      },
      control: {
        type: 'select',
        labels: {
          none: 'Нет',
          newYear: 'Новый год'
        }
      }
    },
    onClose: {
      control: false
    }
  },
  args: {
    view: 'info',
    title: 'Alert Title',
    description: 'Alert Description',
    hasClose: true,
    image: 'none',
    onClose: fn()
  },
  render: ({
    hasClose,
    onClose,
    ...args
  }: PageAlertStoryArgs) => <PageAlert {...args} onClose={hasClose ? onClose : undefined} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Все view',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode,
    type: 'code'
  }),
  render: () => <Flow orientation="vertical" mainAxisGap={16}>
      <PageAlert view="info" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="positive" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="negative" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="warning" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="newYear" title="Alert Title" description="Alert Description" onClose={() => {}} />
    </Flow>
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'NewYear на странице',
  parameters: {
    ...fullscreen,
    docs: {
      source: storySourceDoc({
        preCode,
        type: 'code'
      }, 'lastLevel'),
      canvas: {
        sourceState: 'shown'
      },
      description: {
        story: 'Готовый новогодний баннер: \`view="newYear"\`. Иллюстрация в сетке PageLayout, дальше — заливка. Сейчас работает как вариант 3.'
      }
    }
  },
  render: () => <PageFrame alert={<PageAlert view="newYear" title="Команда FinAI поздравляет вас с Новым годом!" onClose={() => {}} />} />
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Вариант 1. Картинка на размер больше, края обрезаны',
  parameters: {
    ...fullscreen,
    docs: {
      ...variantSource.docs,
      description: {
        story: 'До 1280px — картинка 1280, с 1281px — картинка 1920. Внутри диапазона края обрезаются маской: на 1281px — до 320px с каждой стороны.'
      }
    }
  },
  render: () => <PageFrame alert={<NewYearBanner image={largerArt} />} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Вариант 2. Картинка на размер меньше, по бокам заливка',
  parameters: {
    ...fullscreen,
    docs: {
      ...variantSource.docs,
      description: {
        story: 'До 1919px — картинка 1280 целиком, с 1920px — картинка 1920. Ничего не обрезается (кроме экранов уже 1280px), но по бокам до 320px заливки.'
      }
    }
  },
  render: () => <PageFrame alert={<NewYearBanner image={smallerArt} />} />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Вариант 3. Ближайшая картинка, переключение на 1600px',
  parameters: {
    ...fullscreen,
    docs: {
      ...variantSource.docs,
      description: {
        story: 'До 1599px — картинка 1280 с заливкой по бокам, с 1600px — картинка 1920 с обрезкой краёв. Потери — не больше 160px с каждой стороны. Так сейчас работает \`view="newYear"\`.'
      }
    }
  },
  render: () => <PageFrame alert={<NewYearBanner image={nearestArt} />} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Сравнение вариантов на 1300, 1600 и 1900 px',
  parameters: {
    ...fullscreen,
    screenshot: {
      skip: true,
      skipReason: 'Сравнение собрано из iframe других stories: их PNG уже снимаются отдельно'
    },
    docs: {
      description: {
        story: 'Каждый вариант открыт в iframe фиксированной ширины, поэтому разницу видно на любом мониторе. Кадр уменьшается под ширину страницы.'
      }
    }
  },
  render: () => <Comparison widths={[1300, 1600, 1900]} />
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,fe as t};