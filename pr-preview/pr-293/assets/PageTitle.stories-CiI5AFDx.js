import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{Aa as r,Na as i,Pa as a,aa as o,ia as s,ka as c}from"./@salutejs/sdds-finai-RDvlyREW.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{a as d,i as f,n as p,r as m,t as h}from"./usefulKnowledgeStory-BQdeX-sg.js";import{i as g,n as _,r as v,t as y}from"./PageTitle-DFi7tzFg.js";var b=t({Default:()=>E,LongTitle:()=>j,WithTitleSlot:()=>k,WithUsefulKnowledge:()=>O,WithoutBreadcrumbs:()=>A,__namedExportsOrder:()=>M,default:()=>w}),x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{u(),f(),a(),r(),o(),_(),v(),x=n(),{expect:S,within:C}=__STORYBOOK_MODULE_TEST__,w={title:`Layout Organisms/PageTitle`,tags:[`!autodocs`],component:y},T=`
import { PageTitle } from '@daisforge/ui';
import { Badge, Button, Flow, IconButton } from '@daisforge/ui';
import { IconPlus } from '@daisforge/ui/icons';
import type { PageTitleSlotSizesProps } from '@daisforge/ui';

`,E={name:`PageTitle`,...l({previewSource:`shown`,preCode:T}),render:({rightSlot:e})=>(0,x.jsx)(y,{breadcrumbs:{items:[{title:`Главная`,href:`#`},{title:`Раздел`,href:`#`},{title:`Страница`}]},showBackButton:!0,onBackClick:()=>alert(`onBackClick`),title:`Заголовок страницы`,subtitle:`Описание страницы или подзаголовок`,rightSlot:e??(({buttonSize:e})=>(0,x.jsxs)(s,{mainAxisGap:8,children:[(0,x.jsx)(c,{size:e,view:`secondary`,children:`Действие 1`}),(0,x.jsx)(c,{size:e,view:`accent`,children:`Действие 2`})]}))})},D=`import { Button, Flow, PageTitle, useBreakpoint } from '@daisforge/ui';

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
          <PageTitle.UsefulKnowledgeButton
            contentId="my-tasks-list"
            size={size}
            compact={compact}
            marginRight={8}
          />
          <Button size={size} view="secondary">Действие 1</Button>
          <Button size={size} view="accent">Действие 2</Button>
        </Flow>
      )}
    />
  );
}`,O={name:`PageTitle с кнопкой «Полезно знать»`,decorators:[function(e,{args:t}){let{compact:n,size:r}=d();return(0,x.jsx)(h,{children:(0,x.jsx)(e,{args:{...t,rightSlot:(0,x.jsxs)(s,{mainAxisGap:8,children:[(0,x.jsx)(y.UsefulKnowledgeButton,{contentId:m,size:r,compact:n,marginRight:8}),(0,x.jsx)(c,{size:r,view:`secondary`,children:`Действие 1`}),(0,x.jsx)(c,{size:r,view:`accent`,children:`Действие 2`})]})}})})}],...l({code:D,previewSource:`shown`}),render:E.render,play:async({canvasElement:e})=>{await p({canvasElement:e},`Действие 1`);let t=C(e),n=t.getByRole(`button`,{name:`Полезно знать`}),r=t.getByRole(`button`,{name:`Действие 1`});await S(n.closest(`.${g.rightBlock}`)).toContainElement(r),await S(r.getBoundingClientRect().left-n.getBoundingClientRect().right).toBeCloseTo(16)}},k={name:`PageTitle с кастомным слотом`,...l({previewSource:`shown`,preCode:T}),render:()=>(0,x.jsx)(y,{breadcrumbs:{items:[{title:`Главная`,href:`#`},{title:`Раздел`}]},showBackButton:!0,onBackClick:()=>alert(`onBackClick`),title:`Заголовок`,subtitle:`Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком`,titleSlot:(0,x.jsx)(i,{size:`m`,view:`default`,text:`Черновик`}),rightSlot:({buttonSize:e})=>(0,x.jsxs)(s,{mainAxisGap:8,children:[(0,x.jsx)(c,{size:e,view:`secondary`,children:`Отмена`}),(0,x.jsx)(c,{size:e,view:`accent`,children:`Сохранить`})]})})},A={name:`PageTitle без breadcrumbs`,...l({previewSource:`shown`,preCode:T}),render:()=>(0,x.jsx)(y,{title:`Заголовок страницы`,subtitle:`Описание страницы или подзаголовок`,rightSlot:({buttonSize:e})=>(0,x.jsxs)(s,{mainAxisGap:8,children:[(0,x.jsx)(c,{size:e,view:`secondary`,children:`Действие 1`}),(0,x.jsx)(c,{size:e,view:`accent`,children:`Действие 2`})]})})},j={name:`PageTitle с длинным заголовком`,...l({previewSource:`shown`,preCode:T}),render:()=>(0,x.jsx)(y,{breadcrumbs:{items:[{title:`Главная`,href:`#`},{title:`Раздел`,href:`#`},{title:`Страница`}]},title:`Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip`,subtitle:`Описание страницы или подзаголовок`,titleTypographyProps:{tooltipText:`Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip`,lines:1,bold:!0},rightSlot:({buttonSize:e})=>(0,x.jsxs)(s,{mainAxisGap:8,children:[(0,x.jsx)(c,{size:e,view:`secondary`,children:`Действие 1`}),(0,x.jsx)(c,{size:e,view:`accent`,children:`Действие 2`})]})})},M=[`Default`,`WithUsefulKnowledge`,`WithTitleSlot`,`WithoutBreadcrumbs`,`LongTitle`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...E.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
                  <PageTitle.UsefulKnowledgeButton contentId={demoKnowledgeContentId} size={size} compact={compact} marginRight={8} />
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
    await expect(action.getBoundingClientRect().left - knowledge.getBoundingClientRect().right).toBeCloseTo(16);
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}}})))()}export{N as n,b as t};