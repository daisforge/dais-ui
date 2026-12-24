import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{_a as i,ga as ee,nl as te,rl as ne}from"./vendor-BrRotSVu.js";import{C as a,b as o,w as s,y as c}from"./@sddsjs/sdds_finai-fVx-tUR3.js";import{Aa as l,Br as u,H as d,Ii as f,Jr as p,Kn as re,Li as ie,Na as m,Pa as ae,V as oe,Vr as h,Wn as se,di as ce,fi as le,ka as g,qn as ue,ui as de}from"./@salutejs/sdds-finai-BsdYmiZS.js";import{Fb as _,Vj as v,kA as fe,qF as y,tp as pe}from"./@salutejs/plasma-icons-QXXZqtNP.js";import{n as b}from"./icons-D54c2MmD.js";import{c as me,f as x,m as S}from"./constants-BusYoNOt.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as he,t as C}from"./Box-Ck5qkhcr.js";import{n as w,t as ge}from"./storySourceDoc-CZAtbknf.js";import{a as _e,i as ve,r as ye,t as be}from"./usefulKnowledgeStory-HKDKTUZa.js";import{i as xe,n as Se,r as T,t as E}from"./BlockTitle-DR3brjj9.js";import{n as D,t as O}from"./LeftPanel-TUb5gHdZ.js";import{n as k,t as A}from"./Widget-C8qOpPm_.js";var j,M,N;function P(){return(P=e((()=>{l(),le(),h(),D(),d(),i(),ue(),ne(),k(),b(),j=n(),M=r(),N=()=>{let e=[{label:`label`,value:`label1`},{label:`label`,value:`label2`}],t=[{label:`Основной план`,value:`label1`},{label:`План блока`,value:`label2`},{label:`Персональный план`,value:`label3`},{label:`Журнал публикаций`,value:`label4`}],[n,r]=(0,j.useState)(!1);return(0,M.jsx)(O,{maxWidth:360,onToggleCollapse:e=>{r(e)},collapseState:[n,r],expandedContent:(0,M.jsxs)(A,{$css:{overflow:`hidden`},children:[(0,M.jsx)(A.Header,{title:`Title`,$css:{overflow:`hidden`,padding:0},bottomBlock:(0,M.jsx)(te,{defaultSelected:[`item_0`],children:(0,M.jsx)(se,{hasBackground:!0,size:`xs`,stretch:!0,children:e.map((e,t)=>(0,M.jsx)(re,{view:`secondary`,value:`item_${t}`,label:`Label ${t+1}`,size:`s`},`item:${t}`))})})}),(0,M.jsx)(A.Content,{children:(0,M.jsx)(oe,{children:t.map(e=>(0,M.jsx)(ee,{style:{cursor:`pointer`},children:e.label},e.value))})}),(0,M.jsx)(A.Footer,{children:(0,M.jsx)(g,{view:`secondary`,stretching:`filled`,children:`Какая-то кнопка`})})]}),collapsedContent:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(u,{size:`s`,view:`secondary`,children:(0,M.jsx)(pe,{})}),(0,M.jsx)(u,{size:`s`,view:`secondary`,children:(0,M.jsx)(v,{})}),(0,M.jsx)(u,{size:`s`,view:`secondary`,children:(0,M.jsx)(v,{})}),(0,M.jsx)(ce,{items:t,children:(0,M.jsx)(u,{size:`s`,view:`secondary`,children:(0,M.jsx)(fe,{})})})]}),collapsedFooterContent:(0,M.jsx)(u,{size:`s`,view:`secondary`,children:(0,M.jsx)(v,{})})})}})))()}function F(){return(F=e((()=>{P()})))()}var Ce=t({BlockTitleExample:()=>W,BlockTitleSlots:()=>H,BlockTitleWithBackButton:()=>K,BlockTitleWithBackButtonAndIcon:()=>q,BlockTitleWithBadge:()=>G,BlockTitleWithTooltipProps:()=>Y,WithUsefulKnowledge:()=>Z,__namedExportsOrder:()=>Q,default:()=>z}),I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ge(),ve(),ae(),Se(),xe(),he(),l(),ie(),h(),de(),me(),b(),s(),o(),F(),I=r(),{expect:L,within:R}=__STORYBOOK_MODULE_TEST__,z={title:`Layout Organisms/BlockTitle`,tags:[`!autodocs`],parameters:{docs:{toc:!0},layout:`fullscreen`},component:E},B=({buttonSize:e,actionIconSize:t})=>(0,I.jsxs)(`div`,{style:{display:`flex`,gap:S.x4},children:[(0,I.jsx)(u,{size:e,view:`secondary`,children:(0,I.jsx)(y,{size:t,color:`inherit`})}),(0,I.jsx)(g,{size:e,view:`secondary`,children:`Label`}),(0,I.jsx)(g,{size:e,view:`accent`,children:`Label`})]}),V=`
    import { useState } from 'react';
    import {
        Box,
        Button,
        IconButton,
        BlockTitle,
        type BlockTitleSlotSizesProps
    } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`,H={name:`BlockTitle Slots`,...w({preCode:V}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:c.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:S.x8},children:(0,I.jsx)(E,{title:`Title`,description:`description`,titleSize:`H5`,titleLeftSlot:({titleIconSize:e})=>(0,I.jsx)(_,{size:e}),titleRightSlot:({titleIconSize:e})=>(0,I.jsx)(_,{size:e}),topSlot:(0,I.jsx)(C,{style:{padding:S.x8,borderRadius:x.s,border:`1px solid ${a.surfaceInfo}`,color:a.surfaceInfo,backgroundColor:a.surfaceAccentMinor},children:(0,I.jsx)(p,{children:`BlockTitle topSlot`})}),rightSlot:(0,I.jsx)(C,{style:{padding:S.x8,borderRadius:x.s,border:`1px solid ${a.surfaceInfo}`,color:a.surfaceInfo,backgroundColor:a.surfaceAccentMinor,width:`200px`},children:(0,I.jsx)(p,{children:`BlockTitle rightSlot`})})})})]})},U=`
    import { useState } from 'react';
    import {
        Box,
        Button,
        IconButton,
        BlockTitle,
        type BlockTitleSlotSizesProps
    } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`,W={name:`BlockTitle Example`,...w({preCode:U}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:c.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:S.x8},children:(0,I.jsx)(E,{title:`Страница`,titleSize:`H4`,topSlot:({titleBadgeSize:e})=>(0,I.jsxs)(`div`,{style:{display:`flex`,gap:S.x2},children:[(0,I.jsx)(m,{size:e,view:`light`,text:`Обновил: 12345678`}),(0,I.jsx)(m,{size:e,view:`light`,text:`Дата изменения: 03.06.2025, 09:00`}),(0,I.jsx)(f,{size:`xs`,view:`accent`,text:`Описание`})]}),rightSlot:B})})]})},G={name:`BlockTitle с Badge`,...w({preCode:U}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:c.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:S.x8},children:(0,I.jsx)(E,{title:`Title`,description:`Description`,titleRightSlot:({titleBadgeSize:e})=>(0,I.jsx)(m,{size:e,view:`default`,text:`Label`,style:{marginLeft:`12px`}}),rightSlot:B})})]})},K={name:`BlockTitle с кнопкой назад`,...w({preCode:U}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:c.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:S.x8},children:(0,I.jsx)(E,{title:`Title`,titleSize:`H3`,description:`Description`,onBackButtonClick:()=>alert(`onBackClick`),titleRightSlot:({titleBadgeSize:e})=>(0,I.jsx)(m,{size:e,view:`default`,text:`Label`,style:{marginLeft:`12px`}}),rightSlot:B})})]})},q={name:`BlockTitle с кнопкой назад и иконкой`,...w({preCode:U}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:c.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:S.x8},children:(0,I.jsx)(E,{title:`Title`,description:`Description`,onBackButtonClick:()=>alert(`onBackClick`),titleRightSlot:({titleIconSize:e})=>(0,I.jsx)(_,{size:e}),rightSlot:B})})]})},J=`Отчёт по операционной эффективности подразделений за третий квартал 2025 года с разбивкой по регионам и продуктам`,Y={name:`BlockTitle с настройкой тултипа заголовка`,...w({preCode:U}),render:({rightSlot:e=B})=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:c.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:S.x8},children:(0,I.jsx)(E,{title:J,description:`Наведите на заголовок — тултип ограничен по ширине и раскрывается вниз`,titleTooltipProps:{maxWidth:`300px`,placement:`bottom-start`},rightSlot:e})})]})},X=`import { BlockTitle, Button, IconButton, useBreakpoint } from '@daisforge/ui';
import { s } from '@daisforge/ui/constants';
import { IconDotsVerticalCenteredOutline } from '@daisforge/ui/icons';

export function Example() {
  const { down } = useBreakpoint();
  const compact = down('l');
  const compactSize = down('m') ? 'xxs' : 'xs';
  const size = compact ? compactSize : 's';

  return (
    <BlockTitle
      title="Отчёт по операционной эффективности подразделений за третий квартал 2025 года с разбивкой по регионам и продуктам"
      description="Наведите на заголовок — тултип ограничен по ширине и раскрывается вниз"
      titleTooltipProps={{ maxWidth: '300px', placement: 'bottom-start' }}
      rightSlot={(
        <div style={{ display: 'flex', gap: s.x4 }}>
          <BlockTitle.UsefulKnowledgeButton
            contentId="my-tasks-list"
            size={size}
            compact={compact}
            marginRight={8}
          />
          <IconButton size={size} view="secondary">
            <IconDotsVerticalCenteredOutline size={compact ? 'xs' : 's'} color="inherit" />
          </IconButton>
          <Button size={size} view="secondary">Label</Button>
          <Button size={size} view="accent">Label</Button>
        </div>
      )}
    />
  );
}`,Z={name:`BlockTitle с кнопкой «Полезно знать»`,decorators:[(e,{args:t})=>{let{compact:n,size:r}=_e();return(0,I.jsx)(be,{children:(0,I.jsx)(e,{args:{...t,rightSlot:(0,I.jsxs)(`div`,{style:{display:`flex`,gap:S.x4},children:[(0,I.jsx)(E.UsefulKnowledgeButton,{contentId:ye,size:r,compact:n,marginRight:8}),(0,I.jsx)(u,{size:r,view:`secondary`,children:(0,I.jsx)(y,{size:n?`xs`:`s`,color:`inherit`})}),(0,I.jsx)(g,{size:r,view:`secondary`,"aria-label":`Первое действие`,children:`Label`}),(0,I.jsx)(g,{size:r,view:`accent`,children:`Label`})]})}})})}],...w({code:X,previewSource:`shown`}),render:Y.render,play:async({canvasElement:e})=>{let t=R(e),n=await t.findByRole(`button`,{name:`Полезно знать`}),r=t.getByRole(`button`,{name:`Первое действие`}),i=n.closest(`.${T.rightBlock}`);await L(i).toContainElement(r),await L(n.compareDocumentPosition(r)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)}},Q=[`BlockTitleSlots`,`BlockTitleExample`,`BlockTitleWithBadge`,`BlockTitleWithBackButton`,`BlockTitleWithBackButtonAndIcon`,`BlockTitleWithTooltipProps`,`WithUsefulKnowledge`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'BlockTitle Slots',
  ...storySourceDoc({
    preCode: preCodeSlots
  }),
  render: () => <div style={{
    height: '100vh',
    padding: '20px',
    display: 'flex',
    backgroundColor: lightBackgroundPrimary
  }}>
      {/* Компонент левой панели */}
      <LeftPanelBlock />
      <div style={{
      flex: 1,
      padding: s.x8,
      boxShadow: shadowDownSoftS,
      backgroundColor: surfaceSolidCard,
      borderRadius: s.x8
    }}>
        <BlockTitle title="Title" description="description" titleSize="H5"
      /* Правая и левая иконки */ titleLeftSlot={({
        titleIconSize
      }: BlockTitleSlotSizesProps) => <IconPlasma size={titleIconSize} />} titleRightSlot={({
        titleIconSize
      }: BlockTitleSlotSizesProps) => <IconPlasma size={titleIconSize} />}
      /* Кастомный блок сверху */ topSlot={<Box style={{
        padding: s.x8,
        borderRadius: br.s,
        border: \`1px solid \${surfaceInfo}\`,
        color: surfaceInfo,
        backgroundColor: surfaceAccentMinor
      }}>
              <BodyS>BlockTitle topSlot</BodyS>
            </Box>}
      /* Правая часть */ rightSlot={<Box style={{
        padding: s.x8,
        borderRadius: br.s,
        border: \`1px solid \${surfaceInfo}\`,
        color: surfaceInfo,
        backgroundColor: surfaceAccentMinor,
        width: '200px'
      }}>
              <BodyS>BlockTitle rightSlot</BodyS>
            </Box>} />
      </div>
    </div>
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'BlockTitle Example',
  ...storySourceDoc({
    preCode: preCodeExample
  }),
  render: () => <div style={{
    height: '100vh',
    padding: '20px',
    display: 'flex',
    backgroundColor: lightBackgroundPrimary
  }}>
      {/* Компонент левой панели */}
      <LeftPanelBlock />
      <div style={{
      flex: 1,
      padding: s.x8,
      boxShadow: shadowDownSoftS,
      backgroundColor: surfaceSolidCard,
      borderRadius: s.x8
    }}>
        <BlockTitle title="Страница" titleSize="H4"
      /* Кастомный блок сверху */ topSlot={({
        titleBadgeSize
      }: BlockTitleSlotSizesProps) => <div style={{
        display: 'flex',
        gap: s.x2
      }}>
              <Badge size={titleBadgeSize} view="light" text="Обновил: 12345678" />
              <Badge size={titleBadgeSize} view="light" text="Дата изменения: 03.06.2025, 09:00" />
              <Chip size="xs" view="accent" text="Описание" />
            </div>}
      /* Правая часть */ rightSlot={renderRightActionsSlot} />
      </div>
    </div>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'BlockTitle с Badge',
  ...storySourceDoc({
    preCode: preCodeExample
  }),
  render: () => <div style={{
    height: '100vh',
    padding: '20px',
    display: 'flex',
    backgroundColor: lightBackgroundPrimary
  }}>
      <LeftPanelBlock />
      <div style={{
      flex: 1,
      padding: s.x8,
      boxShadow: shadowDownSoftS,
      backgroundColor: surfaceSolidCard,
      borderRadius: s.x8
    }}>
        <BlockTitle title="Title" description="Description" titleRightSlot={({
        titleBadgeSize
      }: BlockTitleSlotSizesProps) => <Badge size={titleBadgeSize} view="default" text="Label" style={{
        marginLeft: '12px'
      }} />} rightSlot={renderRightActionsSlot} />
      </div>
    </div>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'BlockTitle с кнопкой назад',
  ...storySourceDoc({
    preCode: preCodeExample
  }),
  render: () => <div style={{
    height: '100vh',
    padding: '20px',
    display: 'flex',
    backgroundColor: lightBackgroundPrimary
  }}>
      <LeftPanelBlock />
      <div style={{
      flex: 1,
      padding: s.x8,
      boxShadow: shadowDownSoftS,
      backgroundColor: surfaceSolidCard,
      borderRadius: s.x8
    }}>
        <BlockTitle title="Title" titleSize="H3" description="Description"
      // eslint-disable-next-line no-alert
      onBackButtonClick={() => alert('onBackClick')} titleRightSlot={({
        titleBadgeSize
      }: BlockTitleSlotSizesProps) => <Badge size={titleBadgeSize} view="default" text="Label" style={{
        marginLeft: '12px'
      }} />} rightSlot={renderRightActionsSlot} />
      </div>
    </div>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'BlockTitle с кнопкой назад и иконкой',
  ...storySourceDoc({
    preCode: preCodeExample
  }),
  render: () => <div style={{
    height: '100vh',
    padding: '20px',
    display: 'flex',
    backgroundColor: lightBackgroundPrimary
  }}>
      <LeftPanelBlock />
      <div style={{
      flex: 1,
      padding: s.x8,
      boxShadow: shadowDownSoftS,
      backgroundColor: surfaceSolidCard,
      borderRadius: s.x8
    }}>
        <BlockTitle title="Title" description="Description"
      // eslint-disable-next-line no-alert
      onBackButtonClick={() => alert('onBackClick')} titleRightSlot={({
        titleIconSize
      }: BlockTitleSlotSizesProps) => <IconPlasma size={titleIconSize} />} rightSlot={renderRightActionsSlot} />
      </div>
    </div>
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'BlockTitle с настройкой тултипа заголовка',
  ...storySourceDoc({
    preCode: preCodeExample
  }),
  render: ({
    rightSlot = renderRightActionsSlot
  }) => <div style={{
    height: '100vh',
    padding: '20px',
    display: 'flex',
    backgroundColor: lightBackgroundPrimary
  }}>
      <LeftPanelBlock />
      <div style={{
      flex: 1,
      padding: s.x8,
      boxShadow: shadowDownSoftS,
      backgroundColor: surfaceSolidCard,
      borderRadius: s.x8
    }}>
        <BlockTitle title={longTitle} description="Наведите на заголовок — тултип ограничен по ширине и раскрывается вниз"
      /* Ограничиваем ширину тултипа и задаём его позицию */ titleTooltipProps={{
        maxWidth: '300px',
        placement: 'bottom-start'
      }} rightSlot={rightSlot} />
      </div>
    </div>
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'BlockTitle с кнопкой «Полезно знать»',
  decorators: [(Story, {
    args
  }) => {
    const {
      compact,
      size
    } = useKnowledgeStoryLayout();
    return <DemoKnowledgeProvider>
          <Story args={{
        ...args,
        rightSlot: <div style={{
          display: 'flex',
          gap: s.x4
        }}>
                  <BlockTitle.UsefulKnowledgeButton contentId={demoKnowledgeContentId} size={size} compact={compact} marginRight={8} />
                  <IconButton size={size} view="secondary">
                    <IconDotsVerticalCenteredOutline size={compact ? 'xs' : 's'} color="inherit" />
                  </IconButton>
                  <Button size={size} view="secondary" aria-label="Первое действие">
                    Label
                  </Button>
                  <Button size={size} view="accent">
                    Label
                  </Button>
                </div>
      }} />
        </DemoKnowledgeProvider>;
  }],
  ...storySourceDoc({
    code: usefulKnowledgeCode,
    previewSource: 'shown'
  }),
  render: BlockTitleWithTooltipProps.render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const knowledge = await canvas.findByRole('button', {
      name: 'Полезно знать'
    });
    const firstAction = canvas.getByRole('button', {
      name: 'Первое действие'
    });
    const rightBlock = knowledge.closest(\`.\${blockTitleClassNames.rightBlock}\`);
    await expect(rightBlock).toContainElement(firstAction);
    await expect(knowledge.compareDocumentPosition(firstAction)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,Ce as t};