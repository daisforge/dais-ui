import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{_r as r,gr as i,ir as a,rr as o,vr as s,yr as c}from"./@salutejs/sdds-finai-Y0g6_xpF.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./PageTitle-DPCI662w.js";var p=t({Default:()=>_,LongTitle:()=>b,WithTitleSlot:()=>v,WithoutBreadcrumbs:()=>y,__namedExportsOrder:()=>x,default:()=>h}),m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{u(),c(),r(),a(),d(),m=n(),h={title:`Композиции/PageTitle`,tags:[`!autodocs`],component:f},g=`
import { PageTitle } from '@daisforge/ui';
import { Badge, Button, Flow, IconButton } from '@daisforge/ui';
import { IconPlus } from '@daisforge/ui/icons';
import type { PageTitleSlotSizesProps } from '@daisforge/ui';

`,_={name:`PageTitle`,...l({previewSource:`shown`,preCode:g}),render:()=>(0,m.jsx)(f,{breadcrumbs:{items:[{title:`Главная`,href:`#`},{title:`Раздел`,href:`#`},{title:`Страница`}]},showBackButton:!0,onBackClick:()=>alert(`onBackClick`),title:`Заголовок страницы`,subtitle:`Описание страницы или подзаголовок`,rightSlot:({buttonSize:e})=>(0,m.jsxs)(o,{mainAxisGap:8,children:[(0,m.jsx)(i,{size:e,view:`secondary`,children:`Действие 1`}),(0,m.jsx)(i,{size:e,view:`accent`,children:`Действие 2`})]})})},v={name:`PageTitle с кастомным слотом`,...l({previewSource:`shown`,preCode:g}),render:()=>(0,m.jsx)(f,{breadcrumbs:{items:[{title:`Главная`,href:`#`},{title:`Раздел`}]},showBackButton:!0,onBackClick:()=>alert(`onBackClick`),title:`Заголовок`,subtitle:`Длинное описание страницы, шире заголовка: слот стоит сразу за заголовком`,titleSlot:(0,m.jsx)(s,{size:`m`,view:`default`,text:`Черновик`}),rightSlot:({buttonSize:e})=>(0,m.jsxs)(o,{mainAxisGap:8,children:[(0,m.jsx)(i,{size:e,view:`secondary`,children:`Отмена`}),(0,m.jsx)(i,{size:e,view:`accent`,children:`Сохранить`})]})})},y={name:`PageTitle без breadcrumbs`,...l({previewSource:`shown`,preCode:g}),render:()=>(0,m.jsx)(f,{title:`Заголовок страницы`,subtitle:`Описание страницы или подзаголовок`,rightSlot:({buttonSize:e})=>(0,m.jsxs)(o,{mainAxisGap:8,children:[(0,m.jsx)(i,{size:e,view:`secondary`,children:`Действие 1`}),(0,m.jsx)(i,{size:e,view:`accent`,children:`Действие 2`})]})})},b={name:`PageTitle с длинным заголовком`,...l({previewSource:`shown`,preCode:g}),render:()=>(0,m.jsx)(f,{breadcrumbs:{items:[{title:`Главная`,href:`#`},{title:`Раздел`,href:`#`},{title:`Страница`}]},title:`Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip`,subtitle:`Описание страницы или подзаголовок`,titleTypographyProps:{tooltipText:`Очень длинный заголовок страницы, который может не поместиться в одну строку и будет обрезан с помощью TypographyWithAutoTooltip`,lines:1,bold:!0},rightSlot:({buttonSize:e})=>(0,m.jsxs)(o,{mainAxisGap:8,children:[(0,m.jsx)(i,{size:e,view:`secondary`,children:`Действие 1`}),(0,m.jsx)(i,{size:e,view:`accent`,children:`Действие 2`})]})})},x=[`Default`,`WithTitleSlot`,`WithoutBreadcrumbs`,`LongTitle`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'PageTitle',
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
  }} showBackButton onBackClick={() => alert('onBackClick')} title="Заголовок страницы" subtitle="Описание страницы или подзаголовок" rightSlot={({
    buttonSize
  }: PageTitleSlotSizesProps) => <Flow mainAxisGap={8}>
          <Button size={buttonSize} view="secondary">
            Действие 1
          </Button>
          <Button size={buttonSize} view="accent">
            Действие 2
          </Button>
        </Flow>} />
}`,..._.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,p as t};