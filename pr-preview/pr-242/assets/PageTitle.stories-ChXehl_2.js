import{b as e}from"./react-UEdzNlUe.js";import{s as c}from"./storySourceDoc-DI6d-aYW.js";import{c as j,u as K,D as V,K as W,d as G}from"./usefulKnowledgeStory-B5Ngc-hQ.js";import{w as R,e as b}from"./index-Dgmteq0e.js";import{P as s,p as I}from"./PageTitle-C-xTlhI4.js";import{F as d,t,s as _}from"./@salutejs/sdds-finai-DcpuUoX7.js";const O={title:"Композиции/PageTitle",tags:["!autodocs"],component:s},g=`
import { PageTitle } from '@daisforge/ui';
import { Badge, Button, Flow, IconButton } from '@daisforge/ui';
import { IconPlus } from '@daisforge/ui/icons';
import type { PageTitleSlotSizesProps } from '@daisforge/ui';

`,i={name:"PageTitle",...c({previewSource:"shown",preCode:g}),render:({rightSlot:u})=>e.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",rightSlot:u??(({buttonSize:o})=>e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(t,{size:o,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:66,columnNumber:13},void 0),e.jsxDEV(t,{size:o,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:69,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:65,columnNumber:11},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:50,columnNumber:5},void 0)},U=`import { Button, Flow, PageTitle, useBreakpoint } from '@daisforge/ui';
import styled from 'styled-components';

const KnowledgeButtonWrapper = styled.div({
  display: 'flex',
  marginRight: 8,
  '&:empty': { display: 'none' },
});

export function Example() {
  const { down } = useBreakpoint();
  const compact = down('l');
  const compactSize = down('m') ? 'xxs' : 'xs';
  const size = compact ? compactSize : 's';

  return (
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
          <KnowledgeButtonWrapper>
            <PageTitle.UsefulKnowledgeButton contentId="my-tasks-list" size={size} compact={compact} />
          </KnowledgeButtonWrapper>
          <Button size={size} view="secondary">Действие 1</Button>
          <Button size={size} view="accent">Действие 2</Button>
        </Flow>
      )}
    />
  );
}`,n={name:"PageTitle с кнопкой «Полезно знать»",decorators:[function(o,{args:m}){const{compact:p,size:w}=K();return e.jsxDEV(V,{children:e.jsxDEV(o,{args:{...m,rightSlot:e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(W,{children:e.jsxDEV(s.UsefulKnowledgeButton,{contentId:G,size:w,compact:p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:134,columnNumber:21},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:133,columnNumber:19},this),e.jsxDEV(t,{size:w,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:140,columnNumber:19},this),e.jsxDEV(t,{size:w,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:143,columnNumber:19},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:132,columnNumber:17},this)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:128,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:127,columnNumber:9},this)}],...c({code:U,previewSource:"shown"}),render:i.render,play:async({canvasElement:u})=>{await j({canvasElement:u},"Действие 1");const o=R(u),m=o.getByRole("button",{name:"Полезно знать"}),p=o.getByRole("button",{name:"Действие 1"});await b(m.closest(`.${I.rightBlock}`)).toContainElement(p),await b(m).toHaveStyle({marginRight:"0px"})}},r={name:"PageTitle с кастомным слотом",...c({previewSource:"shown",preCode:g}),render:()=>e.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок",subtitle:"Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком",titleSlot:e.jsxDEV(_,{size:"m",view:"default",text:"Черновик"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:184,columnNumber:18},void 0),rightSlot:({buttonSize:u})=>e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Отмена"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:187,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Сохранить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:190,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:186,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:176,columnNumber:5},void 0)},a={name:"PageTitle без breadcrumbs",...c({previewSource:"shown",preCode:g}),render:()=>e.jsxDEV(s,{title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",rightSlot:({buttonSize:u})=>e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:211,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:214,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:210,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:206,columnNumber:5},void 0)},l={name:"PageTitle с длинным заголовком",...c({previewSource:"shown",preCode:g}),render:()=>e.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},title:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",subtitle:"Описание страницы или подзаголовок",titleTypographyProps:{tooltipText:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",lines:1,bold:!0},rightSlot:({buttonSize:u})=>e.jsxDEV(d,{mainAxisGap:8,children:[e.jsxDEV(t,{size:u,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:248,columnNumber:11},void 0),e.jsxDEV(t,{size:u,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:251,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:247,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:230,columnNumber:5},void 0)};var h,B,E,f,k;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(E=(B=i.parameters)==null?void 0:B.docs)==null?void 0:E.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...(k=(f=i.parameters)==null?void 0:f.docs)==null?void 0:k.description}}};var T,P,D;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
                  <KnowledgeButtonWrapper>
                    <PageTitle.UsefulKnowledgeButton contentId={demoKnowledgeContentId} size={size} compact={compact} />
                  </KnowledgeButtonWrapper>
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
    await expect(knowledge).toHaveStyle({
      marginRight: '0px'
    });
  }
}`,...(D=(P=n.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};var x,y,v;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(v=(y=r.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var N,S,z;a.parameters={...a.parameters,docs:{...(N=a.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(z=(S=a.parameters)==null?void 0:S.docs)==null?void 0:z.source}}};var C,F,A;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(A=(F=l.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};const L=["Default","WithUsefulKnowledge","WithTitleSlot","WithoutBreadcrumbs","LongTitle"],X=Object.freeze(Object.defineProperty({__proto__:null,Default:i,LongTitle:l,WithTitleSlot:r,WithUsefulKnowledge:n,WithoutBreadcrumbs:a,__namedExportsOrder:L,default:O},Symbol.toStringTag,{value:"Module"}));export{X as P};
