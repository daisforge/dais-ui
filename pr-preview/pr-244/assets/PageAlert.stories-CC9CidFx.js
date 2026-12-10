import{b as e}from"./react-UEdzNlUe.js";import{s as p}from"./storySourceDoc-DI6d-aYW.js";import{b as M}from"./index-Dgmteq0e.js";import{c as J,P as r}from"./PageAlert-Ctfuw8td.js";import{n as H,i as K}from"./new-year-1920-B5w1doJ0.js";import{q as n}from"./styled-components-BPgNlLKU.js";import{P as k}from"./PageLayout-2K8bolcO.js";import{db as Q,G as O}from"./@sddsjs/sdds_finai-n2SDaNy4.js";import{F as U}from"./@salutejs/sdds-finai-_scqjQWU.js";const x=`${H} 2x`,N=`${K} 2x`,A=[{media:"(min-width: 1281px)",srcSet:x},{srcSet:N}],w=[{media:"(min-width: 1920px)",srcSet:x},{srcSet:N}],f=[{media:"(min-width: 1600px)",srcSet:x},{srcSet:N}],W=n(r)`
  /* Цвет неба иллюстрации: заливка продолжает её края. */
  background-color: #d2edff;

  /* Картинка в своём размере в сетке PageLayout (до 1920px), края
     растворяются в заливке и не ложатся под крестик. */
  .${J.image} img {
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
`;function d({image:u}){return e.jsxDEV(W,{view:"custom",title:"Команда FinAI поздравляет вас с Новым годом!",image:u,onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/NewYearVariants.tsx",lineNumber:54,columnNumber:5},this)}try{d.displayName="NewYearBanner",d.__docgenInfo={description:"",displayName:"NewYearBanner",props:{image:{defaultValue:null,description:"",name:"image",required:!0,type:{name:"PageAlertImageSource[]"}}}}}catch{}try{A.displayName="largerArt",A.__docgenInfo={description:"Вариант 1: с 1281px — картинка 1920, на узких экранах её края обрезаются.",displayName:"largerArt",props:{}}}catch{}try{w.displayName="smallerArt",w.__docgenInfo={description:"Вариант 2: картинка 1920 — только с 1920px, ниже — 1280 и заливка по бокам.",displayName:"smallerArt",props:{}}}catch{}try{f.displayName="nearestArt",f.__docgenInfo={description:'Вариант 3: переключение посередине, на 1600px. Так работает view="newYear".',displayName:"nearestArt",props:{}}}catch{}const X=`import {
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
`,Z=n.div`
  min-height: 20rem;
  background: ${Q};
`,ee=n.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 3.5rem;
`,a=n.div`
  width: ${({$width:u})=>u};
  height: 2rem;
  border-radius: 0.75rem;
  background: ${O};
`,P=n.div`
  display: flex;
  gap: 0.5rem;
`,ue=n.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;

  & > div {
    height: 10rem;
    border-radius: 1rem;
    background: ${O};
  }
`;function s({alert:u}){return e.jsxDEV(Z,{children:[e.jsxDEV(k,{paddingTop:0,paddingBottom:0,minHeight:"auto",children:e.jsxDEV(ee,{children:[e.jsxDEV(a,{$width:"7.5rem"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:50,columnNumber:11},this),e.jsxDEV(P,{children:[e.jsxDEV(a,{$width:"2rem"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:52,columnNumber:13},this),e.jsxDEV(a,{$width:"6rem"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:53,columnNumber:13},this),e.jsxDEV(a,{$width:"6rem"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:54,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:51,columnNumber:11},this),e.jsxDEV(P,{children:[e.jsxDEV(a,{$width:"2rem"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:57,columnNumber:13},this),e.jsxDEV(a,{$width:"2rem"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:58,columnNumber:13},this),e.jsxDEV(a,{$width:"2rem"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:59,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:56,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:49,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:48,columnNumber:7},this),u,e.jsxDEV(k,{paddingTop:16,minHeight:"auto",children:e.jsxDEV(ue,{children:[e.jsxDEV("div",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:66,columnNumber:11},this),e.jsxDEV("div",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:67,columnNumber:11},this),e.jsxDEV("div",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:68,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:65,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:64,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageFrame.tsx",lineNumber:47,columnNumber:5},this)}try{s.displayName="PageFrame",s.__docgenInfo={description:"",displayName:"PageFrame",props:{alert:{defaultValue:null,description:"",name:"alert",required:!0,type:{name:"ReactNode"}}}}}catch{}const re={title:"Локальные компоненты/PageAlert",tags:["!autodocs"],component:r},b=`
import { PageAlert } from '@daisforge/ui';

`,o={name:"PageAlert",...p({previewSource:"shown",preCode:b}),argTypes:{view:{control:"select",options:["info","positive","negative","warning","custom","newYear"]},title:{control:"text"},description:{control:"text"},hasClose:{name:"hasClose",description:"Показать кнопку закрытия — в коде передайте `onClose`",control:"boolean"},image:{description:'Фон для `view="custom"`',options:["none","newYear"],mapping:{none:void 0,newYear:H},control:{type:"select",labels:{none:"Нет",newYear:"Новый год"}}},onClose:{control:!1}},args:{view:"info",title:"Alert Title",description:"Alert Description",hasClose:!0,image:"none",onClose:M()},render:({hasClose:u,onClose:R,...z})=>e.jsxDEV(r,{...z,onClose:u?R:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:71,columnNumber:5},void 0)},i={name:"Все view",...p({previewSource:"shown",preCode:b,type:"code"}),render:()=>e.jsxDEV(U,{orientation:"vertical",mainAxisGap:16,children:[e.jsxDEV(r,{view:"info",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:80,columnNumber:7},void 0),e.jsxDEV(r,{view:"positive",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:86,columnNumber:7},void 0),e.jsxDEV(r,{view:"negative",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:92,columnNumber:7},void 0),e.jsxDEV(r,{view:"warning",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:98,columnNumber:7},void 0),e.jsxDEV(r,{view:"newYear",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:104,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:79,columnNumber:5},void 0)},g={layout:"fullscreen"},t={name:"NewYear на странице",parameters:{...g,docs:{source:p({preCode:b,type:"code"},"lastLevel"),canvas:{sourceState:"shown"},description:{story:'Готовый новогодний баннер: `view="newYear"`. Иллюстрация в сетке PageLayout, дальше — заливка. Сейчас работает как вариант 3.'}}},render:()=>e.jsxDEV(s,{alert:e.jsxDEV(r,{view:"newYear",title:"Команда FinAI поздравляет вас с Новым годом!",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:132,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:130,columnNumber:5},void 0)},h={docs:{source:p({type:"code",code:X.replace(/'@ui-kit\/components\/PageAlert'/,"'@daisforge/ui'")},"lastLevel"),canvas:{sourceState:"shown"}}},l={name:"Вариант 1. Картинка на размер больше, края обрезаны",parameters:{...g,docs:{...h.docs,description:{story:"До 1280px — картинка 1280, с 1281px — картинка 1920. Внутри диапазона края обрезаются маской: на 1281px — до 320px с каждой стороны."}}},render:()=>e.jsxDEV(s,{alert:e.jsxDEV(d,{image:A},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:170,columnNumber:35},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:170,columnNumber:17},void 0)},m={name:"Вариант 2. Картинка на размер меньше, по бокам заливка",parameters:{...g,docs:{...h.docs,description:{story:"До 1919px — картинка 1280 целиком, с 1920px — картинка 1920. Ничего не обрезается (кроме экранов уже 1280px), но по бокам до 320px заливки."}}},render:()=>e.jsxDEV(s,{alert:e.jsxDEV(d,{image:w},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:185,columnNumber:35},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:185,columnNumber:17},void 0)},c={name:"Вариант 3. Ближайшая картинка, переключение на 1600px",parameters:{...g,docs:{...h.docs,description:{story:'До 1599px — картинка 1280 с заливкой по бокам, с 1600px — картинка 1920 с обрезкой краёв. Потери — не больше 160px с каждой стороны. Так сейчас работает `view="newYear"`.'}}},render:()=>e.jsxDEV(s,{alert:e.jsxDEV(d,{image:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:200,columnNumber:35},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:200,columnNumber:17},void 0)};var D,v,E;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(E=(v=o.parameters)==null?void 0:v.docs)==null?void 0:E.source}}};var y,C,F;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(F=(C=i.parameters)==null?void 0:C.docs)==null?void 0:F.source}}};var S,_,V;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(V=(_=t.parameters)==null?void 0:_.docs)==null?void 0:V.source}}};var j,B,Y;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(Y=(B=l.parameters)==null?void 0:B.docs)==null?void 0:Y.source}}};var I,T,$;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...($=(T=m.parameters)==null?void 0:T.docs)==null?void 0:$.source}}};var L,q,G;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(G=(q=c.parameters)==null?void 0:q.docs)==null?void 0:G.source}}};const ae=["Default","Views","NewYear","VariantLarger","VariantSmaller","VariantNearest"],pe=Object.freeze(Object.defineProperty({__proto__:null,Default:o,NewYear:t,VariantLarger:l,VariantNearest:c,VariantSmaller:m,Views:i,__namedExportsOrder:ae,default:re},Symbol.toStringTag,{value:"Module"}));export{pe as P};
