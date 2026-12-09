import{b as e}from"./react-UEdzNlUe.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{b as C}from"./index-Dgmteq0e.js";import{P as o}from"./PageAlert-DSp6qg1g.js";import{q as b}from"./styled-components-BPgNlLKU.js";import{i as y}from"./utils-B7fKbgdG.js";import{F as N}from"./@salutejs/sdds-finai-_scqjQWU.js";const k="/dais-ui/pr-preview/pr-244/assets/new-year-1920-43ARnc4K.webp",P="/dais-ui/pr-preview/pr-244/assets/new-year-1280-D4vVcjp8.webp",D="/dais-ui/pr-preview/pr-244/assets/new-year-2560-D66fRD56.webp",h={xxl:D,xl:k},E=b(o)`
  /* Заливка слоя фона: продолжает небо арта на экранах шире картинки. */
  .new-year-background {
    background-color: #d2ecff;
  }
`,S=b.img`
  display: block;
  width: 100%;
  height: 100%;
  /* Картинка в своём размере по центру: уже арта — обрезаются края, шире —
     по бокам видна заливка. Арт не растягивается и не мылится. */
  object-fit: none;
  /* Под кнопкой закрытия края арта растворяются в заливке: внутри диапазона
     брейкпоинта обрезанная гирлянда иначе ложится под крестик. */
  mask-image: linear-gradient(to left, transparent 4.5rem, #000 9rem);
`;function Y(){const{breakpoint:r}=y(),i=r==="xxl"||r==="xl"?h[r]:P;return e.jsxDEV(S,{src:i,srcSet:`${i} 2x`,alt:""},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/NewYearAlert.tsx",lineNumber:39,columnNumber:10},this)}function a({onClose:r}){return e.jsxDEV(E,{view:"custom",title:"Команда FinAI поздравляет вас с Новым годом!",image:e.jsxDEV(Y,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/NewYearAlert.tsx",lineNumber:47,columnNumber:14},this),imageClassName:"new-year-background",onClose:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/NewYearAlert.tsx",lineNumber:44,columnNumber:5},this)}try{a.displayName="NewYearAlert",a.__docgenInfo={description:"",displayName:"NewYearAlert",props:{onClose:{defaultValue:null,description:"",name:"onClose",required:!0,type:{name:"() => void"}}}}}catch{}const j=`import { PageAlert } from '@ui-kit/components/PageAlert';
import { useBreakpoint } from '@ui-kit/utils';
import styled from 'styled-components';

import image1280 from './images/new-year-1280.webp';
import image1920 from './images/new-year-1920.webp';
import image2560 from './images/new-year-2560.webp';

/** Арт по брейкпоинтам: xxl (от 1921px) — 2560, xl (1281–1920) — 1920, ниже — 1280. */
const images = { xxl: image2560, xl: image1920 } as const;

const Banner = styled(PageAlert)\`
  /* Заливка слоя фона: продолжает небо арта на экранах шире картинки. */
  .new-year-background {
    background-color: #d2ecff;
  }
\`;

const Artwork = styled.img\`
  display: block;
  width: 100%;
  height: 100%;
  /* Картинка в своём размере по центру: уже арта — обрезаются края, шире —
     по бокам видна заливка. Арт не растягивается и не мылится. */
  object-fit: none;
  /* Под кнопкой закрытия края арта растворяются в заливке: внутри диапазона
     брейкпоинта обрезанная гирлянда иначе ложится под крестик. */
  mask-image: linear-gradient(to left, transparent 4.5rem, #000 9rem);
\`;

function NewYearArtwork() {
  const { breakpoint } = useBreakpoint();
  const src =
    breakpoint === 'xxl' || breakpoint === 'xl'
      ? images[breakpoint]
      : image1280;

  // Файлы ×2: дескриптор 2x задаёт CSS-размер вдвое меньше пиксельного.
  return <Artwork src={src} srcSet={\`\${src} 2x\`} alt="" />;
}

export function NewYearAlert({ onClose }: { onClose: () => void }) {
  return (
    <Banner
      view="custom"
      title="Команда FinAI поздравляет вас с Новым годом!"
      image={<NewYearArtwork />}
      imageClassName="new-year-background"
      onClose={onClose}
    />
  );
}
`,V={title:"Локальные компоненты/PageAlert",tags:["!autodocs"],component:o},v=`
import { PageAlert } from '@daisforge/ui';

`,n={name:"PageAlert",...l({previewSource:"shown",preCode:v}),argTypes:{view:{control:"select",options:["info","positive","negative","warning","custom"]},title:{control:"text"},description:{control:"text"},hasClose:{name:"hasClose",description:"Показать кнопку закрытия — в коде передайте `onClose`",control:"boolean"},image:{description:'Фон для `view="custom"`',options:["none","newYear"],mapping:{none:void 0,newYear:k},control:{type:"select",labels:{none:"Нет",newYear:"Новый год"}}},onClose:{control:!1}},args:{view:"info",title:"Alert Title",description:"Alert Description",hasClose:!0,image:"none",onClose:C()},render:({hasClose:r,onClose:i,...x})=>e.jsxDEV(o,{...x,onClose:r?i:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:65,columnNumber:5},void 0)},t={name:"Все view",...l({previewSource:"shown",preCode:v,type:"code"}),render:()=>e.jsxDEV(N,{orientation:"vertical",mainAxisGap:16,children:[e.jsxDEV(o,{view:"info",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:74,columnNumber:7},void 0),e.jsxDEV(o,{view:"positive",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:80,columnNumber:7},void 0),e.jsxDEV(o,{view:"negative",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:86,columnNumber:7},void 0),e.jsxDEV(o,{view:"warning",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:92,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:73,columnNumber:5},void 0)},s={name:"Custom с фоновым изображением",parameters:{layout:"fullscreen",docs:{source:l({type:"code",code:j.replace("@ui-kit/components/PageAlert","@daisforge/ui").replace("@ui-kit/utils","@daisforge/ui/utils")},"lastLevel"),canvas:{sourceState:"shown"}}},render:()=>e.jsxDEV(a,{onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:119,columnNumber:17},void 0)};var u,c,m;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'PageAlert',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  argTypes: {
    view: {
      control: 'select',
      options: ['info', 'positive', 'negative', 'warning', 'custom']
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
}`,...(m=(c=n.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var p,d,g;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
    </Flow>
}`,...(g=(d=t.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var w,f,A;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Custom с фоновым изображением',
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: storySourceDoc({
        type: 'code',
        code: newYearCode.replace('@ui-kit/components/PageAlert', '@daisforge/ui').replace('@ui-kit/utils', '@daisforge/ui/utils')
      }, 'lastLevel'),
      canvas: {
        sourceState: 'shown'
      }
    }
  },
  render: () => <NewYearAlert onClose={() => {}} />
}`,...(A=(f=s.parameters)==null?void 0:f.docs)==null?void 0:A.source}}};const _=["Default","Views","Custom"],G=Object.freeze(Object.defineProperty({__proto__:null,Custom:s,Default:n,Views:t,__namedExportsOrder:_,default:V},Symbol.toStringTag,{value:"Module"}));export{G as P};
