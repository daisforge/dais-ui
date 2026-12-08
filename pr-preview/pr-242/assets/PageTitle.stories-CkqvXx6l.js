import{b as e}from"./react-UEdzNlUe.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{d as K,c as W,D as I}from"./usefulKnowledgeStory-BXo0Cz8j.js";import{w as G,e as _}from"./index-Dgmteq0e.js";import{P as c,p as O}from"./PageTitle-oEdo_fl7.js";import{F as p,t,s as R}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{j as L}from"./utils-B7bmSnyV.js";const U={title:"Композиции/PageTitle",tags:["!autodocs"],component:c},w=`
import { PageTitle } from '@daisforge/ui';
import { Badge, Button, Flow, IconButton } from '@daisforge/ui';
import { IconPlus } from '@daisforge/ui/icons';
import type { PageTitleSlotSizesProps } from '@daisforge/ui';

`,o={name:"PageTitle",...l({previewSource:"shown",preCode:w}),render:({usefulKnowledge:u})=>e.jsxDEV(c,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",usefulKnowledge:u,rightSlot:e.jsxDEV(p,{mainAxisGap:8,children:[e.jsxDEV(t,{size:(u==null?void 0:u.size)??"s",view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:64,columnNumber:11},void 0),e.jsxDEV(t,{size:(u==null?void 0:u.size)??"s",view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:67,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:63,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:49,columnNumber:5},void 0)},$=`import { Button, EventBusProvider, Flow, PageTitle, useBreakpoint } from '@daisforge/ui';
import type { EventBus } from '@daisforge/ui';

export function Example({ busInstance }: { busInstance: EventBus }) {
  const { down } = useBreakpoint();
  const compact = down('l');
  const compactSize = down('m') ? 'xxs' : 'xs';
  const size = compact ? compactSize : 's';

  return (
    <EventBusProvider busInstance={busInstance}>
      <PageTitle
        breadcrumbs={{
          items: [
            { title: 'Главная', href: '#' },
            { title: 'Раздел', href: '#' },
            { title: 'Страница' },
          ],
        }}
        showBackButton
        onBackClick={() => alert('onBackClick')}
        title="Заголовок страницы"
        subtitle="Описание страницы или подзаголовок"
        usefulKnowledge={{ contentId: 'demo-app-page', size, compact }}
        rightSlot={(
          <Flow mainAxisGap={8}>
            <Button size={size} view="secondary">Действие 1</Button>
            <Button size={size} view="accent">Действие 2</Button>
          </Flow>
        )}
      />
    </EventBusProvider>
  );
}`,n={name:"PageTitle с кнопкой «Полезно знать»",args:{usefulKnowledge:{contentId:K}},decorators:[function(d,{args:m}){const{down:g}=L(),{usefulKnowledge:i}=m,B=g("l"),j=g("m")?"xxs":"xs",V=(i==null?void 0:i.size)??(B?j:"s");return e.jsxDEV(I,{children:e.jsxDEV(d,{args:{...m,usefulKnowledge:i&&{...i,size:V,compact:i.compact??B}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:124,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:123,columnNumber:9},this)}],...l({code:$,previewSource:"shown"}),render:o.render,play:async({canvasElement:u})=>{await W({canvasElement:u},"Действие 1");const d=G(u),m=d.getByRole("button",{name:"Полезно знать"}),g=d.getByRole("button",{name:"Действие 1"});await _(m.closest(`.${O.rightBlock}`)).toContainElement(g)}},s={name:"PageTitle с кастомным слотом",...l({previewSource:"shown",preCode:w}),render:()=>e.jsxDEV(c,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок",subtitle:"Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком",titleSlot:e.jsxDEV(R,{size:"m",view:"default",text:"Черновик"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:167,columnNumber:18},void 0),rightSlot:({buttonSize:u})=>e.jsxDEV(p,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Отмена"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:170,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Сохранить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:173,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:169,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:159,columnNumber:5},void 0)},r={name:"PageTitle без breadcrumbs",...l({previewSource:"shown",preCode:w}),render:()=>e.jsxDEV(c,{title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",rightSlot:({buttonSize:u})=>e.jsxDEV(p,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:194,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:197,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:193,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:189,columnNumber:5},void 0)},a={name:"PageTitle с длинным заголовком",...l({previewSource:"shown",preCode:w}),render:()=>e.jsxDEV(c,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},title:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",subtitle:"Описание страницы или подзаголовок",titleTypographyProps:{tooltipText:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",lines:1,bold:!0},rightSlot:({buttonSize:u})=>e.jsxDEV(p,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:231,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:234,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:230,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:213,columnNumber:5},void 0)};var E,b,f,h,k;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'PageTitle',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: ({
    usefulKnowledge
  }) => <PageTitle breadcrumbs={{
    items: [{
      title: 'Главная',
      href: '#'
    }, {
      title: 'Раздел',
      href: '#'
    }, {
      title: 'Страница'
    }]
  }} showBackButton onBackClick={() => alert('onBackClick')} title="Заголовок страницы" subtitle="Описание страницы или подзаголовок" usefulKnowledge={usefulKnowledge} rightSlot={<Flow mainAxisGap={8}>
          <Button size={usefulKnowledge?.size ?? 's'} view="secondary">
            Действие 1
          </Button>
          <Button size={usefulKnowledge?.size ?? 's'} view="accent">
            Действие 2
          </Button>
        </Flow>} />
}`,...(f=(b=o.parameters)==null?void 0:b.docs)==null?void 0:f.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...(k=(h=o.parameters)==null?void 0:h.docs)==null?void 0:k.description}}};var T,P,D;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'PageTitle с кнопкой «Полезно знать»',
  args: {
    usefulKnowledge: {
      contentId: demoKnowledgeContentId
    }
  },
  decorators: [function WithAdaptiveKnowledge(Story, {
    args
  }) {
    const {
      down
    } = useBreakpoint();
    const {
      usefulKnowledge
    } = args;
    const isNarrow = down('l');
    const compactSize = down('m') ? 'xxs' : 'xs';
    const size = usefulKnowledge?.size ?? (isNarrow ? compactSize : 's');
    return <DemoKnowledgeProvider>
          <Story args={{
        ...args,
        usefulKnowledge: usefulKnowledge && {
          ...usefulKnowledge,
          size,
          compact: usefulKnowledge.compact ?? isNarrow
        }
      }} />
        </DemoKnowledgeProvider>;
  }],
  ...storySourceDoc({
    code: usefulKnowledgeCode,
    previewSource: 'shown'
  }),
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    await checkKnowledgeActionOrder({
      canvasElement
    }, 'Действие 1');
    const canvas = within(canvasElement);
    const knowledge = canvas.getByRole('button', {
      name: 'Полезно знать'
    });
    const action = canvas.getByRole('button', {
      name: 'Действие 1'
    });
    await expect(knowledge.closest(\`.\${pageTitleClassNames.rightBlock}\`)).toContainElement(action);
  }
}`,...(D=(P=n.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};var v,x,N;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'PageTitle с кастомным слотом',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: () => <PageTitle breadcrumbs={{
    items: [{
      title: 'Главная',
      href: '#'
    }, {
      title: 'Раздел'
    }]
  }} showBackButton onBackClick={() => alert('onBackClick')} title="Заголовок" subtitle="Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком" titleSlot={<Badge size="m" view="default" text="Черновик" />} rightSlot={({
    buttonSize
  }: PageTitleSlotSizesProps) => <Flow mainAxisGap={8}>
          <Button size={buttonSize} view="secondary">
            Отмена
          </Button>
          <Button size={buttonSize} view="accent">
            Сохранить
          </Button>
        </Flow>} />
}`,...(N=(x=s.parameters)==null?void 0:x.docs)==null?void 0:N.source}}};var y,S,z;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'PageTitle без breadcrumbs',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: () => <PageTitle title="Заголовок страницы" subtitle="Описание страницы или подзаголовок" rightSlot={({
    buttonSize
  }: PageTitleSlotSizesProps) => <Flow mainAxisGap={8}>
          <Button size={buttonSize} view="secondary">
            Действие 1
          </Button>
          <Button size={buttonSize} view="accent">
            Действие 2
          </Button>
        </Flow>} />
}`,...(z=(S=r.parameters)==null?void 0:S.docs)==null?void 0:z.source}}};var C,F,A;a.parameters={...a.parameters,docs:{...(C=a.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'PageTitle с длинным заголовком',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: () => <PageTitle breadcrumbs={{
    items: [{
      title: 'Главная',
      href: '#'
    }, {
      title: 'Раздел',
      href: '#'
    }, {
      title: 'Страница'
    }]
  }} title="Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip" subtitle="Описание страницы или подзаголовок" titleTypographyProps={{
    tooltipText: 'Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip',
    lines: 1,
    bold: true
  }} rightSlot={({
    buttonSize
  }: PageTitleSlotSizesProps) => <Flow mainAxisGap={8}>
          <Button size={buttonSize} view="secondary">
            Действие 1
          </Button>
          <Button size={buttonSize} view="accent">
            Действие 2
          </Button>
        </Flow>} />
}`,...(A=(F=a.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};const M=["Default","WithUsefulKnowledge","WithTitleSlot","WithoutBreadcrumbs","LongTitle"],uu=Object.freeze(Object.defineProperty({__proto__:null,Default:o,LongTitle:a,WithTitleSlot:s,WithUsefulKnowledge:n,WithoutBreadcrumbs:r,__namedExportsOrder:M,default:U},Symbol.toStringTag,{value:"Module"}));export{uu as P};
