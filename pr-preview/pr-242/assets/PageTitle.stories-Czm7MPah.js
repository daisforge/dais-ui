import{b as u}from"./react-UEdzNlUe.js";import{s as c}from"./storySourceDoc-DI6d-aYW.js";import{c as A,u as j,D as V,d as K}from"./usefulKnowledgeStory-Iqm2K8eF.js";import{w as W,e as G}from"./index-Dgmteq0e.js";import{P as s,p as R}from"./PageTitle-D-YGd1oK.js";import{F as d,t,s as I}from"./@salutejs/sdds-finai-DcpuUoX7.js";const _={title:"Композиции/PageTitle",tags:["!autodocs"],component:s},m=`
import { PageTitle } from '@daisforge/ui';
import { Badge, Button, Flow, IconButton } from '@daisforge/ui';
import { IconPlus } from '@daisforge/ui/icons';
import type { PageTitleSlotSizesProps } from '@daisforge/ui';

`,o={name:"PageTitle",...c({previewSource:"shown",preCode:m}),render:({rightSlot:e})=>u.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",rightSlot:e??(({buttonSize:i})=>u.jsxDEV(d,{mainAxisGap:8,children:[u.jsxDEV(t,{size:i,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:65,columnNumber:13},void 0),u.jsxDEV(t,{size:i,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:68,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:64,columnNumber:11},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:49,columnNumber:5},void 0)},O=`import { Button, Flow, PageTitle, useBreakpoint } from '@daisforge/ui';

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
          <PageTitle.UsefulKnowledgeButton contentId="my-tasks-list" size={size} compact={compact} style={{ marginRight: 8 }} />
          <Button size={size} view="secondary">Действие 1</Button>
          <Button size={size} view="accent">Действие 2</Button>
        </Flow>
      )}
    />
  );
}`,n={name:"PageTitle с кнопкой «Полезно знать»",decorators:[function(i,{args:g}){const{compact:p,size:w}=j();return u.jsxDEV(V,{children:u.jsxDEV(i,{args:{...g,rightSlot:u.jsxDEV(d,{mainAxisGap:8,children:[u.jsxDEV(s.UsefulKnowledgeButton,{contentId:K,size:w,compact:p,style:{marginRight:8}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:123,columnNumber:19},this),u.jsxDEV(t,{size:w,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:129,columnNumber:19},this),u.jsxDEV(t,{size:w,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:132,columnNumber:19},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:122,columnNumber:17},this)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:118,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:117,columnNumber:9},this)}],...c({code:O,previewSource:"shown"}),render:o.render,play:async({canvasElement:e})=>{await A({canvasElement:e},"Действие 1");const i=W(e),g=i.getByRole("button",{name:"Полезно знать"}),p=i.getByRole("button",{name:"Действие 1"});await G(g.closest(`.${R.rightBlock}`)).toContainElement(p)}},r={name:"PageTitle с кастомным слотом",...c({previewSource:"shown",preCode:m}),render:()=>u.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел"}]},showBackButton:!0,onBackClick:()=>alert("onBackClick"),title:"Заголовок",subtitle:"Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком",titleSlot:u.jsxDEV(I,{size:"m",view:"default",text:"Черновик"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:172,columnNumber:18},void 0),rightSlot:({buttonSize:e})=>u.jsxDEV(d,{mainAxisGap:8,children:[u.jsxDEV(t,{size:e,view:"secondary",children:"Отмена"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:175,columnNumber:11},void 0),u.jsxDEV(t,{size:e,view:"accent",children:"Сохранить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:178,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:174,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:164,columnNumber:5},void 0)},a={name:"PageTitle без breadcrumbs",...c({previewSource:"shown",preCode:m}),render:()=>u.jsxDEV(s,{title:"Заголовок страницы",subtitle:"Описание страницы или подзаголовок",rightSlot:({buttonSize:e})=>u.jsxDEV(d,{mainAxisGap:8,children:[u.jsxDEV(t,{size:e,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:199,columnNumber:11},void 0),u.jsxDEV(t,{size:e,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:202,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:198,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:194,columnNumber:5},void 0)},l={name:"PageTitle с длинным заголовком",...c({previewSource:"shown",preCode:m}),render:()=>u.jsxDEV(s,{breadcrumbs:{items:[{title:"Главная",href:"#"},{title:"Раздел",href:"#"},{title:"Страница"}]},title:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",subtitle:"Описание страницы или подзаголовок",titleTypographyProps:{tooltipText:"Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip",lines:1,bold:!0},rightSlot:({buttonSize:e})=>u.jsxDEV(d,{mainAxisGap:8,children:[u.jsxDEV(t,{size:e,view:"secondary",children:"Действие 1"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:236,columnNumber:11},void 0),u.jsxDEV(t,{size:e,view:"accent",children:"Действие 2"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:239,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:235,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageTitle/PageTitle.stories.tsx",lineNumber:218,columnNumber:5},void 0)};var b,h,B,E,f;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(B=(h=o.parameters)==null?void 0:h.docs)==null?void 0:B.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...(f=(E=o.parameters)==null?void 0:E.docs)==null?void 0:f.description}}};var k,T,P;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(P=(T=n.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var D,x,y;r.parameters={...r.parameters,docs:{...(D=r.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(y=(x=r.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var N,v,S;a.parameters={...a.parameters,docs:{...(N=a.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(S=(v=a.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var z,C,F;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
