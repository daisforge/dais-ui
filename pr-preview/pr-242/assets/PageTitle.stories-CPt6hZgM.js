import{b as e}from"./react-UEdzNlUe.js";import{s as c}from"./storySourceDoc-DI6d-aYW.js";import{c as A,u as j,D as V,d as K}from"./usefulKnowledgeStory-Iqm2K8eF.js";import{w as W,e as G}from"./index-Dgmteq0e.js";import{P as s,p as I}from"./PageTitle-BcINQAzq.js";import{F as d,t,s as R}from"./@salutejs/sdds-finai-DcpuUoX7.js";const _={title:"Композиции/PageTitle",tags:["!autodocs"],component:s},m=`
import { PageTitle } from '@daisforge/ui';
import { Badge, Button, Flow, IconButton } from '@daisforge/ui';
import { IconPlus } from '@daisforge/ui/icons';
import type { PageTitleSlotSizesProps } from '@daisforge/ui';

`,o={name:"PageTitle",...c({previewSource:"shown",preCode:m}),render:({rightSlot:u})=>e.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",rightSlot:u??(({buttonSize:i})=>e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(t,{size:i,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:65,columnNumber:13},void 0),e.jsxDEV(t,{size:i,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:68,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:64,columnNumber:11},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:49,columnNumber:5},void 0)},O=`import { Button, EventBusProvider, Flow, PageTitle, useBreakpoint } from '@daisforge/ui';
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
        rightSlot={(
          <Flow mainAxisGap={8}>
            <PageTitle.UsefulKnowledgeButton contentId="my-tasks-list" size={size} compact={compact} style={{ marginRight: 8 }} />
            <Button size={size} view="secondary">Действие 1</Button>
            <Button size={size} view="accent">Действие 2</Button>
          </Flow>
        )}
      />
    </EventBusProvider>
  );
}`,n={name:"PageTitle с кнопкой «Полезно знать»",decorators:[function(i,{args:g}){const{compact:p,size:b}=j();return e.jsxDEV(V,{children:e.jsxDEV(i,{args:{...g,rightSlot:e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(s.UsefulKnowledgeButton,{contentId:K,size:b,compact:p,style:{marginRight:8}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:126,columnNumber:19},this),e.jsxDEV(t,{size:b,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:132,columnNumber:19},this),e.jsxDEV(t,{size:b,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:135,columnNumber:19},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:125,columnNumber:17},this)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:121,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:120,columnNumber:9},this)}],...c({code:O,previewSource:"shown"}),render:o.render,play:async({canvasElement:u})=>{await A({canvasElement:u},"Действие 1");const i=W(u),g=i.getByRole("button",{name:"Полезно знать"}),p=i.getByRole("button",{name:"Действие 1"});await G(g.closest(`.${I.rightBlock}`)).toContainElement(p)}},r={name:"PageTitle с кастомным слотом",...c({previewSource:"shown",preCode:m}),render:()=>e.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок",subtitle:"Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком",titleSlot:e.jsxDEV(R,{size:"m",view:"default",text:"Черновик"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:175,columnNumber:18},void 0),rightSlot:({buttonSize:u})=>e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Отмена"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:178,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Сохранить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:181,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:177,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:167,columnNumber:5},void 0)},a={name:"PageTitle без breadcrumbs",...c({previewSource:"shown",preCode:m}),render:()=>e.jsxDEV(s,{title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",rightSlot:({buttonSize:u})=>e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:202,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:205,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:201,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:197,columnNumber:5},void 0)},l={name:"PageTitle с длинным заголовком",...c({previewSource:"shown",preCode:m}),render:()=>e.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},title:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",subtitle:"Описание страницы или подзаголовок",titleTypographyProps:{tooltipText:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",lines:1,bold:!0},rightSlot:({buttonSize:u})=>e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:239,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:242,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:238,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:221,columnNumber:5},void 0)};var w,B,E,h,f;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'PageTitle',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: ({
    rightSlot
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
  }} showBackButton onBackClick={() => alert('onBackClick')} title="Заголовок страницы" subtitle="Описание страницы или подзаголовок" rightSlot={rightSlot ?? (({
    buttonSize
  }: PageTitleSlotSizesProps) => <Flow mainAxisGap={8}>
            <Button size={buttonSize} view="secondary">
              Действие 1
            </Button>
            <Button size={buttonSize} view="accent">
              Действие 2
            </Button>
          </Flow>)} />
}`,...(E=(B=o.parameters)==null?void 0:B.docs)==null?void 0:E.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...(f=(h=o.parameters)==null?void 0:h.docs)==null?void 0:f.description}}};var k,T,P;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'PageTitle с кнопкой «Полезно знать»',
  decorators: [function WithAdaptiveKnowledge(Story, {
    args
  }) {
    const {
      compact,
      size
    } = useKnowledgeStoryLayout();
    return <DemoKnowledgeProvider>
          <Story args={{
        ...args,
        rightSlot: <Flow mainAxisGap={8}>
                  <PageTitle.UsefulKnowledgeButton contentId={demoKnowledgeContentId} size={size} compact={compact} style={{
            marginRight: 8
          }} />
                  <Button size={size} view="secondary">
                    Действие 1
                  </Button>
                  <Button size={size} view="accent">
                    Действие 2
                  </Button>
                </Flow>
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
}`,...(P=(T=n.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var D,v,y;r.parameters={...r.parameters,docs:{...(D=r.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(y=(v=r.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var x,N,S;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(S=(N=a.parameters)==null?void 0:N.docs)==null?void 0:S.source}}};var z,C,F;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(F=(C=l.parameters)==null?void 0:C.docs)==null?void 0:F.source}}};const U=["Default","WithUsefulKnowledge","WithTitleSlot","WithoutBreadcrumbs","LongTitle"],Q=Object.freeze(Object.defineProperty({__proto__:null,Default:o,LongTitle:l,WithTitleSlot:r,WithUsefulKnowledge:n,WithoutBreadcrumbs:a,__namedExportsOrder:U,default:_},Symbol.toStringTag,{value:"Module"}));export{Q as P};
