import{b as u}from"./react-UEdzNlUe.js";import{s as a}from"./storySourceDoc-DI6d-aYW.js";import{d as z,c as K,D as j}from"./usefulKnowledgeStory-BXo0Cz8j.js";import{w as V,e as W}from"./index-Dgmteq0e.js";import{P as l}from"./PageTitle-DhAr8cEf.js";import{F as m,t,s as I}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{j as G}from"./utils-B7bmSnyV.js";const _={title:"Композиции/PageTitle",tags:["!autodocs"],component:l},g=`
import { PageTitle } from '@daisforge/ui';
import { Badge, Button, Flow, IconButton } from '@daisforge/ui';
import { IconPlus } from '@daisforge/ui/icons';
import type { PageTitleSlotSizesProps } from '@daisforge/ui';

`,o={name:"PageTitle",...a({previewSource:"shown",preCode:g}),render:({usefulKnowledge:e})=>u.jsxDEV(l,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",usefulKnowledge:e,rightSlot:u.jsxDEV(m,{mainAxisGap:8,children:[u.jsxDEV(t,{size:"s",view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:64,columnNumber:11},void 0),u.jsxDEV(t,{size:"s",view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:67,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:63,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:49,columnNumber:5},void 0)},O=`import { Button, EventBusProvider, Flow, PageTitle } from '@daisforge/ui';
import type { EventBus } from '@daisforge/ui';

export function Example({ busInstance, compact }: { busInstance: EventBus; compact?: boolean }) {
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
        usefulKnowledge={{ contentId: 'demo-app-page', compact }}
        rightSlot={(
          <Flow mainAxisGap={8}>
            <Button size="s" view="secondary">Действие 1</Button>
            <Button size="s" view="accent">Действие 2</Button>
          </Flow>
        )}
      />
    </EventBusProvider>
  );
}`,n={name:"PageTitle с кнопкой «Полезно знать»",args:{usefulKnowledge:{contentId:z}},decorators:[function(c,{args:d}){const{down:p}=G(),{usefulKnowledge:w}=d;return u.jsxDEV(j,{children:u.jsxDEV(c,{args:{...d,usefulKnowledge:w&&{...w,compact:w.compact??p("l")}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:116,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:115,columnNumber:9},this)}],...a({code:O,previewSource:"shown"}),render:o.render,play:async({canvasElement:e})=>{await K({canvasElement:e},"Действие 1");const c=V(e),d=c.getByRole("button",{name:"Полезно знать"}),p=c.getByRole("button",{name:"Действие 1"});await W(d.parentElement).toContainElement(p)}},i={name:"PageTitle с кастомным слотом",...a({previewSource:"shown",preCode:g}),render:()=>u.jsxDEV(l,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок",subtitle:"Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком",titleSlot:u.jsxDEV(I,{size:"m",view:"default",text:"Черновик"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:156,columnNumber:18},void 0),rightSlot:({buttonSize:e})=>u.jsxDEV(m,{mainAxisGap:8,children:[u.jsxDEV(t,{size:e,view:"secondary",children:"Отмена"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:159,columnNumber:11},void 0),u.jsxDEV(t,{size:e,view:"accent",children:"Сохранить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:162,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:158,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:148,columnNumber:5},void 0)},s={name:"PageTitle без breadcrumbs",...a({previewSource:"shown",preCode:g}),render:()=>u.jsxDEV(l,{title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",rightSlot:({buttonSize:e})=>u.jsxDEV(m,{mainAxisGap:8,children:[u.jsxDEV(t,{size:e,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:183,columnNumber:11},void 0),u.jsxDEV(t,{size:e,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:186,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:182,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:178,columnNumber:5},void 0)},r={name:"PageTitle с длинным заголовком",...a({previewSource:"shown",preCode:g}),render:()=>u.jsxDEV(l,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},title:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",subtitle:"Описание страницы или подзаголовок",titleTypographyProps:{tooltipText:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",lines:1,bold:!0},rightSlot:({buttonSize:e})=>u.jsxDEV(m,{mainAxisGap:8,children:[u.jsxDEV(t,{size:e,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:220,columnNumber:11},void 0),u.jsxDEV(t,{size:e,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:223,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:219,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:202,columnNumber:5},void 0)};var E,f,b,B,h;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
          <Button size="s" view="secondary">
            Действие 1
          </Button>
          <Button size="s" view="accent">
            Действие 2
          </Button>
        </Flow>} />
}`,...(b=(f=o.parameters)==null?void 0:f.docs)==null?void 0:b.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...(h=(B=o.parameters)==null?void 0:B.docs)==null?void 0:h.description}}};var k,T,P;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
    return <DemoKnowledgeProvider>
          <Story args={{
        ...args,
        usefulKnowledge: usefulKnowledge && {
          ...usefulKnowledge,
          compact: usefulKnowledge.compact ?? down('l')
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
    await expect(knowledge.parentElement).toContainElement(action);
  }
}`,...(P=(T=n.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var D,v,x;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(x=(v=i.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var y,N,S;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(S=(N=s.parameters)==null?void 0:N.docs)==null?void 0:S.source}}};var C,F,A;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(A=(F=r.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};const R=["Default","WithUsefulKnowledge","WithTitleSlot","WithoutBreadcrumbs","LongTitle"],X=Object.freeze(Object.defineProperty({__proto__:null,Default:o,LongTitle:r,WithTitleSlot:i,WithUsefulKnowledge:n,WithoutBreadcrumbs:s,__namedExportsOrder:R,default:_},Symbol.toStringTag,{value:"Module"}));export{X as P};
