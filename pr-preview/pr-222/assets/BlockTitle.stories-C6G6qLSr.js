import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{$o as i,Qo as a,_r as ee,gr as o}from"./vendor-DmuD6Mrv.js";import{E as s,T as c,_ as l,v as u}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{An as te,C as ne,It as re,Lt as ie,Pt as ae,Un as oe,Wn as se,_r as d,dn as f,gr as p,jn as m,kn as h,mn as g,un as _,vr as v,w as ce,yr as le}from"./@salutejs/sdds-finai-BlpWBlIe.js";import{Vd as ue,_P as de,hA as y,rk as fe,xy as b}from"./@salutejs/plasma-icons-D6nxApOR.js";import{n as x}from"./icons-gKnaiuke.js";import{f as S,o as C,u as w}from"./constants-D3NXEKFV.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{n as pe,t as T}from"./Box-I9W48jZ0.js";import{n as E,t as D}from"./storySourceDoc-CZAtbknf.js";import{n as O,t as k}from"./BlockTitle-BNkOXpxv.js";import{n as A,t as j}from"./LeftPanel-2I2vzu8I.js";import{n as M,t as N}from"./Widget-qw-G8-QX.js";var P,F,I;function L(){return(L=e((()=>{d(),m(),f(),A(),ce(),ee(),ie(),i(),M(),x(),P=n(),F=r(),I=()=>{let e=[{label:`label`,value:`label1`},{label:`label`,value:`label2`}],t=[{label:`Основной план`,value:`label1`},{label:`План блока`,value:`label2`},{label:`Персональный план`,value:`label3`},{label:`Журнал публикаций`,value:`label4`}],[n,r]=(0,P.useState)(!1);return(0,F.jsx)(j,{maxWidth:360,onToggleCollapse:e=>{r(e)},collapseState:[n,r],expandedContent:(0,F.jsxs)(N,{$css:{overflow:`hidden`},children:[(0,F.jsx)(N.Header,{title:`Title`,$css:{overflow:`hidden`,padding:0},bottomBlock:(0,F.jsx)(F.Fragment,{children:(0,F.jsx)(a,{defaultSelected:[`item_0`],children:(0,F.jsx)(ae,{hasBackground:!0,size:`xs`,stretch:!0,children:e.map((e,t)=>(0,F.jsx)(re,{view:`secondary`,value:`item_${t}`,label:`Label ${t+1}`,size:`s`},`item:${t}`))})})})}),(0,F.jsx)(N.Content,{children:(0,F.jsx)(ne,{children:t.map(e=>(0,F.jsx)(o,{style:{cursor:`pointer`},children:e.label},e.value))})}),(0,F.jsx)(N.Footer,{children:(0,F.jsx)(p,{view:`secondary`,stretching:`filled`,children:`Какая-то кнопка`})})]}),collapsedContent:(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(_,{size:`s`,view:`secondary`,children:(0,F.jsx)(ue,{})}),(0,F.jsx)(_,{size:`s`,view:`secondary`,children:(0,F.jsx)(y,{})}),(0,F.jsx)(_,{size:`s`,view:`secondary`,children:(0,F.jsx)(y,{})}),(0,F.jsx)(te,{items:t,children:(0,F.jsx)(_,{size:`s`,view:`secondary`,children:(0,F.jsx)(fe,{})})})]}),collapsedFooterContent:(0,F.jsx)(_,{size:`s`,view:`secondary`,children:(0,F.jsx)(y,{})})})}})))()}function R(){return(R=e((()=>{L()})))()}var z=t({BlockTitleExample:()=>K,BlockTitleSlots:()=>W,BlockTitleWithBackButton:()=>J,BlockTitleWithBackButtonAndIcon:()=>Y,BlockTitleWithBadge:()=>q,BlockTitleWithTooltipProps:()=>Z,__namedExportsOrder:()=>Q,default:()=>V}),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{D(),le(),O(),pe(),d(),se(),f(),h(),C(),x(),s(),u(),R(),B=r(),V={title:`Композиции/BlockTitle`,tags:[`!autodocs`],parameters:{docs:{toc:!0},layout:`fullscreen`},component:k},H=({buttonSize:e,actionIconSize:t})=>(0,B.jsxs)(`div`,{style:{display:`flex`,gap:S.x4},children:[(0,B.jsx)(_,{size:e,view:`secondary`,children:(0,B.jsx)(de,{size:t,color:`inherit`})}),(0,B.jsx)(p,{size:e,view:`secondary`,children:`Label`}),(0,B.jsx)(p,{size:e,view:`accent`,children:`Label`})]}),U=`
    import { useState } from 'react';
    import {
        Box,
        Button,
        IconButton,
        BlockTitle,
        type BlockTitleSlotSizesProps
    } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`,W={name:`BlockTitle Slots`,...E({preCode:U}),render:()=>(0,B.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:c.lightBackgroundPrimary},children:[(0,B.jsx)(I,{}),(0,B.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:l.shadowDownSoftS,backgroundColor:c.surfaceSolidCard,borderRadius:S.x8},children:(0,B.jsx)(k,{title:`Title`,description:`description`,titleSize:`H5`,titleLeftSlot:({titleIconSize:e})=>(0,B.jsx)(b,{size:e}),titleRightSlot:({titleIconSize:e})=>(0,B.jsx)(b,{size:e}),topSlot:(0,B.jsx)(T,{style:{padding:S.x8,borderRadius:w.s,border:`1px solid ${c.surfaceInfo}`,color:c.surfaceInfo,backgroundColor:c.surfaceAccentMinor},children:(0,B.jsx)(g,{children:`BlockTitle topSlot`})}),rightSlot:(0,B.jsx)(T,{style:{padding:S.x8,borderRadius:w.s,border:`1px solid ${c.surfaceInfo}`,color:c.surfaceInfo,backgroundColor:c.surfaceAccentMinor,width:`200px`},children:(0,B.jsx)(g,{children:`BlockTitle rightSlot`})})})})]})},G=`
    import { useState } from 'react';
    import {
        Box,
        Button,
        IconButton,
        BlockTitle,
        type BlockTitleSlotSizesProps
    } from '@daisforge/ui';
     import { br, s } from '@daisforge/ui/constants';
`,K={name:`BlockTitle Example`,...E({preCode:G}),render:()=>(0,B.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:c.lightBackgroundPrimary},children:[(0,B.jsx)(I,{}),(0,B.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:l.shadowDownSoftS,backgroundColor:c.surfaceSolidCard,borderRadius:S.x8},children:(0,B.jsx)(k,{title:`Страница`,titleSize:`H4`,topSlot:({titleBadgeSize:e})=>(0,B.jsxs)(`div`,{style:{display:`flex`,gap:S.x2},children:[(0,B.jsx)(v,{size:e,view:`light`,text:`Обновил: 12345678`}),(0,B.jsx)(v,{size:e,view:`light`,text:`Дата изменения: 03.06.2025, 09:00`}),(0,B.jsx)(oe,{size:`xs`,view:`accent`,text:`Описание`})]}),rightSlot:H})})]})},q={name:`BlockTitle с Badge`,...E({preCode:G}),render:()=>(0,B.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:c.lightBackgroundPrimary},children:[(0,B.jsx)(I,{}),(0,B.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:l.shadowDownSoftS,backgroundColor:c.surfaceSolidCard,borderRadius:S.x8},children:(0,B.jsx)(k,{title:`Title`,description:`Description`,titleRightSlot:({titleBadgeSize:e})=>(0,B.jsx)(v,{size:e,view:`default`,text:`Label`,style:{marginLeft:`12px`}}),rightSlot:H})})]})},J={name:`BlockTitle с кнопкой назад`,...E({preCode:G}),render:()=>(0,B.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:c.lightBackgroundPrimary},children:[(0,B.jsx)(I,{}),(0,B.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:l.shadowDownSoftS,backgroundColor:c.surfaceSolidCard,borderRadius:S.x8},children:(0,B.jsx)(k,{title:`Title`,titleSize:`H3`,description:`Description`,onBackButtonClick:()=>alert(`onBackClick`),titleRightSlot:({titleBadgeSize:e})=>(0,B.jsx)(v,{size:e,view:`default`,text:`Label`,style:{marginLeft:`12px`}}),rightSlot:H})})]})},Y={name:`BlockTitle с кнопкой назад и иконкой`,...E({preCode:G}),render:()=>(0,B.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:c.lightBackgroundPrimary},children:[(0,B.jsx)(I,{}),(0,B.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:l.shadowDownSoftS,backgroundColor:c.surfaceSolidCard,borderRadius:S.x8},children:(0,B.jsx)(k,{title:`Title`,description:`Description`,onBackButtonClick:()=>alert(`onBackClick`),titleRightSlot:({titleIconSize:e})=>(0,B.jsx)(b,{size:e}),rightSlot:H})})]})},X=`Отчёт по операционной эффективности подразделений за третий квартал 2025 года с разбивкой по регионам и продуктам`,Z={name:`BlockTitle с настройкой тултипа заголовка`,...E({preCode:G}),render:()=>(0,B.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:c.lightBackgroundPrimary},children:[(0,B.jsx)(I,{}),(0,B.jsx)(`div`,{style:{flex:1,padding:S.x8,boxShadow:l.shadowDownSoftS,backgroundColor:c.surfaceSolidCard,borderRadius:S.x8},children:(0,B.jsx)(k,{title:X,description:`Наведите на заголовок — тултип ограничен по ширине и раскрывается вниз`,titleTooltipProps:{maxWidth:`300px`,placement:`bottom-start`},rightSlot:H})})]})},Q=[`BlockTitleSlots`,`BlockTitleExample`,`BlockTitleWithBadge`,`BlockTitleWithBackButton`,`BlockTitleWithBackButtonAndIcon`,`BlockTitleWithTooltipProps`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'BlockTitle с настройкой тултипа заголовка',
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
        <BlockTitle title={longTitle} description="Наведите на заголовок — тултип ограничен по ширине и раскрывается вниз"
      /* Ограничиваем ширину тултипа и задаём его позицию */ titleTooltipProps={{
        maxWidth: '300px',
        placement: 'bottom-start'
      }} rightSlot={renderRightActionsSlot} />
      </div>
    </div>
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,z as t};