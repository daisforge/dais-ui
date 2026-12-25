import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{el as i,ha as ee,ma as te,tl as ne}from"./vendor-BNYgE0kf.js";import{C as a,b as re,w as ie,y as o}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as s,Br as c,H as ae,Ii as l,Jr as u,Kn as oe,Li as se,Na as d,Pa as ce,V as le,Vr as f,Wn as ue,di as de,fi as fe,ka as p,qn as pe,ui as me}from"./@salutejs/sdds-finai-gUnlRW3X.js";import{Vd as m,_P as h,hA as g,rk as he,xy as _}from"./@salutejs/plasma-icons-BFWXr-gD.js";import{n as v}from"./icons-CjvhK2Uf.js";import{c as ge,f as y,m as b}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as _e,t as x}from"./Box-D8OwFTJE.js";import{n as ve,t as S}from"./Widget-B0s9m4gn.js";import{n as C,t as ye}from"./storySourceDoc-CZAtbknf.js";import{a as be,i as xe,r as Se,t as w}from"./usefulKnowledgeStory-DZ_hC91L.js";import{i as T,n as E,r as D,t as O}from"./BlockTitle-DZG98gVl.js";import{n as k,t as A}from"./LeftPanel-COkiRua9.js";var j,M,N;function P(){return(P=e((()=>{s(),fe(),f(),k(),ae(),ee(),pe(),ne(),ve(),v(),j=n(),M=r(),N=()=>{let e=[{label:`label`,value:`label1`},{label:`label`,value:`label2`}],t=[{label:`Основной план`,value:`label1`},{label:`План блока`,value:`label2`},{label:`Персональный план`,value:`label3`},{label:`Журнал публикаций`,value:`label4`}],[n,r]=(0,j.useState)(!1);return(0,M.jsx)(A,{maxWidth:360,onToggleCollapse:e=>{r(e)},collapseState:[n,r],expandedContent:(0,M.jsxs)(S,{$css:{overflow:`hidden`},children:[(0,M.jsx)(S.Header,{title:`Title`,$css:{overflow:`hidden`,padding:0},bottomBlock:(0,M.jsx)(i,{defaultSelected:[`item_0`],children:(0,M.jsx)(ue,{hasBackground:!0,size:`xs`,stretch:!0,children:e.map((e,t)=>(0,M.jsx)(oe,{view:`secondary`,value:`item_${t}`,label:`Label ${t+1}`,size:`s`},`item:${t}`))})})}),(0,M.jsx)(S.Content,{children:(0,M.jsx)(le,{children:t.map(e=>(0,M.jsx)(te,{style:{cursor:`pointer`},children:e.label},e.value))})}),(0,M.jsx)(S.Footer,{children:(0,M.jsx)(p,{view:`secondary`,stretching:`filled`,children:`Какая-то кнопка`})})]}),collapsedContent:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(m,{})}),(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(g,{})}),(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(g,{})}),(0,M.jsx)(de,{items:t,children:(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(he,{})})})]}),collapsedFooterContent:(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(g,{})})})}})))()}function F(){return(F=e((()=>{P()})))()}var Ce=t({BlockTitleExample:()=>W,BlockTitleSlots:()=>H,BlockTitleWithBackButton:()=>K,BlockTitleWithBackButtonAndIcon:()=>q,BlockTitleWithBadge:()=>G,BlockTitleWithTooltipProps:()=>Y,WithUsefulKnowledge:()=>Z,__namedExportsOrder:()=>Q,default:()=>z}),I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ye(),xe(),ce(),E(),T(),_e(),s(),se(),f(),me(),ge(),v(),ie(),re(),F(),I=r(),{expect:L,within:R}=__STORYBOOK_MODULE_TEST__,z={title:`Layout Organisms/BlockTitle`,tags:[`!autodocs`],parameters:{docs:{toc:!0},layout:`fullscreen`},component:O},B=({buttonSize:e,actionIconSize:t})=>(0,I.jsxs)(`div`,{style:{display:`flex`,gap:b.x4},children:[(0,I.jsx)(c,{size:e,view:`secondary`,children:(0,I.jsx)(h,{size:t,color:`inherit`})}),(0,I.jsx)(p,{size:e,view:`secondary`,children:`Label`}),(0,I.jsx)(p,{size:e,view:`accent`,children:`Label`})]}),V=`
    import { useState } from 'react';
    import {
        Box,
        Button,
        IconButton,
        BlockTitle,
        type BlockTitleSlotSizesProps
    } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`,H={name:`BlockTitle Slots`,...C({preCode:V}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:b.x8,boxShadow:o.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:b.x8},children:(0,I.jsx)(O,{title:`Title`,description:`description`,titleSize:`H5`,titleLeftSlot:({titleIconSize:e})=>(0,I.jsx)(_,{size:e}),titleRightSlot:({titleIconSize:e})=>(0,I.jsx)(_,{size:e}),topSlot:(0,I.jsx)(x,{style:{padding:b.x8,borderRadius:y.s,border:`1px solid ${a.surfaceInfo}`,color:a.surfaceInfo,backgroundColor:a.surfaceAccentMinor},children:(0,I.jsx)(u,{children:`BlockTitle topSlot`})}),rightSlot:(0,I.jsx)(x,{style:{padding:b.x8,borderRadius:y.s,border:`1px solid ${a.surfaceInfo}`,color:a.surfaceInfo,backgroundColor:a.surfaceAccentMinor,width:`200px`},children:(0,I.jsx)(u,{children:`BlockTitle rightSlot`})})})})]})},U=`
    import { useState } from 'react';
    import {
        Box,
        Button,
        IconButton,
        BlockTitle,
        type BlockTitleSlotSizesProps
    } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`,W={name:`BlockTitle Example`,...C({preCode:U}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:b.x8,boxShadow:o.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:b.x8},children:(0,I.jsx)(O,{title:`Страница`,titleSize:`H4`,topSlot:({titleBadgeSize:e})=>(0,I.jsxs)(`div`,{style:{display:`flex`,gap:b.x2},children:[(0,I.jsx)(d,{size:e,view:`light`,text:`Обновил: 12345678`}),(0,I.jsx)(d,{size:e,view:`light`,text:`Дата изменения: 03.06.2025, 09:00`}),(0,I.jsx)(l,{size:`xs`,view:`accent`,text:`Описание`})]}),rightSlot:B})})]})},G={name:`BlockTitle с Badge`,...C({preCode:U}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:b.x8,boxShadow:o.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:b.x8},children:(0,I.jsx)(O,{title:`Title`,description:`Description`,titleRightSlot:({titleBadgeSize:e})=>(0,I.jsx)(d,{size:e,view:`default`,text:`Label`,style:{marginLeft:`12px`}}),rightSlot:B})})]})},K={name:`BlockTitle с кнопкой назад`,...C({preCode:U}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:b.x8,boxShadow:o.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:b.x8},children:(0,I.jsx)(O,{title:`Title`,titleSize:`H3`,description:`Description`,onBackButtonClick:()=>alert(`onBackClick`),titleRightSlot:({titleBadgeSize:e})=>(0,I.jsx)(d,{size:e,view:`default`,text:`Label`,style:{marginLeft:`12px`}}),rightSlot:B})})]})},q={name:`BlockTitle с кнопкой назад и иконкой`,...C({preCode:U}),render:()=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:b.x8,boxShadow:o.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:b.x8},children:(0,I.jsx)(O,{title:`Title`,description:`Description`,onBackButtonClick:()=>alert(`onBackClick`),titleRightSlot:({titleIconSize:e})=>(0,I.jsx)(_,{size:e}),rightSlot:B})})]})},J=`Отчёт по операционной эффективности подразделений за третий квартал 2025 года с разбивкой по регионам и продуктам`,Y={name:`BlockTitle с настройкой тултипа заголовка`,...C({preCode:U}),render:({rightSlot:e=B})=>(0,I.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:a.lightBackgroundPrimary},children:[(0,I.jsx)(N,{}),(0,I.jsx)(`div`,{style:{flex:1,padding:b.x8,boxShadow:o.shadowDownSoftS,backgroundColor:a.surfaceSolidCard,borderRadius:b.x8},children:(0,I.jsx)(O,{title:J,description:`Наведите на заголовок — тултип ограничен по ширине и раскрывается вниз`,titleTooltipProps:{maxWidth:`300px`,placement:`bottom-start`},rightSlot:e})})]})},X=`import { BlockTitle, Button, IconButton, useBreakpoint } from '@daisforge/ui';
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
}`,Z={name:`BlockTitle с кнопкой «Полезно знать»`,decorators:[(e,{args:t})=>{let{compact:n,size:r}=be();return(0,I.jsx)(w,{children:(0,I.jsx)(e,{args:{...t,rightSlot:(0,I.jsxs)(`div`,{style:{display:`flex`,gap:b.x4},children:[(0,I.jsx)(O.UsefulKnowledgeButton,{contentId:Se,size:r,compact:n,marginRight:8}),(0,I.jsx)(c,{size:r,view:`secondary`,children:(0,I.jsx)(h,{size:n?`xs`:`s`,color:`inherit`})}),(0,I.jsx)(p,{size:r,view:`secondary`,"aria-label":`Первое действие`,children:`Label`}),(0,I.jsx)(p,{size:r,view:`accent`,children:`Label`})]})}})})}],...C({code:X,previewSource:`shown`}),render:Y.render,play:async({canvasElement:e})=>{let t=R(e),n=await t.findByRole(`button`,{name:`Полезно знать`}),r=t.getByRole(`button`,{name:`Первое действие`}),i=n.closest(`.${D.rightBlock}`);await L(i).toContainElement(r),await L(n.compareDocumentPosition(r)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)}},Q=[`BlockTitleSlots`,`BlockTitleExample`,`BlockTitleWithBadge`,`BlockTitleWithBackButton`,`BlockTitleWithBackButtonAndIcon`,`BlockTitleWithTooltipProps`,`WithUsefulKnowledge`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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