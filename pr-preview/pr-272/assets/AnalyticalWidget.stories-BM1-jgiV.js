import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{el as a,tl as o}from"./vendor-CMEBp4W4.js";import{a as s,o as c}from"./styled-components-CTV80WJk.js";import{Aa as l,Kn as u,Ut as d,Vt as f,Wn as p,aa as m,ia as h,ka as g,qn as _}from"./@salutejs/sdds-finai-DwTdXJ_r.js";import{n as v,t as y}from"./Collapse-BGhD_Paj.js";import{i as b,r as x}from"./ListOfFilters-Caob9TUx.js";import{n as S,t as C}from"./Select-wFDzZceL.js";import{n as w,t as T}from"./getFuncAsString-VkqYB8R3.js";import{n as E,t as D}from"./storySourceDoc-CZAtbknf.js";import{i as ee,n as te,r as ne,t as O}from"./AnalyticalWidget-DQn5z1si.js";import{a as k,c as A,i as j,l as M,n as N,o as P,s as F,t as I}from"./utils-DD5EO3WI.js";var L=n({AnalyticalWidgetCustomTopSlot:()=>X,AnalyticalWidgetHeaderSkeleton:()=>Z,AnalyticalWidgetL:()=>G,AnalyticalWidgetM:()=>q,AnalyticalWidgetS:()=>Y,__namedExportsOrder:()=>Q,default:()=>B}),R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{w(),D(),te(),ee(),l(),v(),m(),x(),_(),o(),S(),d(),R=t(r(),1),s(),F(),z=i(),B={title:`Layout Organisms/AnalyticalWidget`,tags:[`!autodocs`],parameters:{docs:{}},excludeStories:[`CANVAS`],component:O},V=`
import {
  Box,
  Combobox,
  Flow,
  SegmentGroup,
  SegmentProvider,
  TooltipList,
  useFiltersList,
  SegmentItem,
  AnalyticalWidget,
  textInfo
} from '@daisforge/ui';
import { IconDone } from '@daisforge/ui/icons';
import type { ItemOrGroup } from '@daisforge/ui';

import React, { useMemo, useReducer, useState } from 'react';

type Filters = {
  searchedV: string;
  blocks: string[];
  tribes: string[];
  allocation: string;
  year: number | null;
  filterButton: string;
  dotsButton: string;
};

const DEFAULT_FILTERS: Filters = {
  searchedV: '',
  blocks: [],
  tribes: [],
  allocation: '',
  year: null,
  filterButton: '',
  dotsButton: '',
};

const LABELS: { [key in keyof Filters]: string } = {
  searchedV: 'Поиск',
  blocks: 'Блок',
  tribes: 'Трайб',
  allocation: 'Аллокация',
  year: 'Год',
  filterButton: 'Фильтры',
  dotsButton: 'Меню',
};

const useFetch = (key: 'blocks' | 'tribes' | 'allocation', num = 10) =>
  useMemo(
    () =>
      Array(num)
        .fill(0)
        .map((_, i) => ({
          label: \`\${LABELS[key]} \${i + 1}\`,
          value: i.toString(),
        })),
    [key, num]
  );

  ${T(`packages/storybook/src/stories/AnalyticalWidget/lib/utils.tsx`,`hasActiveFilterForButton`)}

  ${T(`packages/storybook/src/stories/AnalyticalWidget/lib/utils.tsx`,`generateButtonItems`)}

  const GridContainerL = styled.div\`
    display: grid;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    grid-auto-rows: minmax(0, 512px);
    grid-auto-flow: dense;
    width: 100%;
    max-width: 1556px;
    margin: 0 auto;
    padding: 20px;
    background-color: grey;

\`;

`,H=`
import {
  Box,
  Combobox,
  Flow,
  SegmentGroup,
  SegmentProvider,
  TooltipList,
  useFiltersList,
  SegmentItem,
  AnalyticalWidget,
  textInfo
} from '@daisforge/ui';
import { IconDone } from '@daisforge/ui/icons';
import type { ItemOrGroup } from '@daisforge/ui';

import React, { useMemo, useReducer, useState } from 'react';

type Filters = {
  searchedV: string;
  blocks: string[];
  tribes: string[];
  allocation: string;
  year: number | null;
  filterButton: string;
  dotsButton: string;
};

const DEFAULT_FILTERS: Filters = {
  searchedV: '',
  blocks: [],
  tribes: [],
  allocation: '',
  year: null,
  filterButton: '',
  dotsButton: '',
};

const LABELS: { [key in keyof Filters]: string } = {
  searchedV: 'Поиск',
  blocks: 'Блок',
  tribes: 'Трайб',
  allocation: 'Аллокация',
  year: 'Год',
  filterButton: 'Фильтры',
  dotsButton: 'Меню',
};

const useFetch = (key: 'blocks' | 'tribes' | 'allocation', num = 10) =>
  useMemo(
    () =>
      Array(num)
        .fill(0)
        .map((_, i) => ({
          label: \`\${LABELS[key]} \${i + 1}\`,
          value: i.toString(),
        })),
    [key, num]
  );

  ${T(`packages/storybook/src/stories/AnalyticalWidget/lib/utils.tsx`,`hasActiveFilterForButton`)}

  ${T(`packages/storybook/src/stories/AnalyticalWidget/lib/utils.tsx`,`generateButtonItems`)}

  const GridContainerL = styled.div\`
    display: grid;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    grid-auto-rows: minmax(0, 248px);
    grid-auto-flow: dense;
    width: 100%;
    max-width: 1556px;
    margin: 0 auto;
    padding: 20px;
    background-color: grey;

\`;

`,U=`
import {
  Box,
  Combobox,
  Flow,
  SegmentGroup,
  SegmentProvider,
  TooltipList,
  useFiltersList,
  SegmentItem,
  AnalyticalWidget,
  textInfo
} from '@daisforge/ui';
import { IconDone } from '@daisforge/ui/icons';
import type { ItemOrGroup } from '@daisforge/ui';

import React, { useMemo, useReducer, useState } from 'react';

type Filters = {
  searchedV: string;
  blocks: string[];
  tribes: string[];
  allocation: string;
  year: number | null;
  filterButton: string;
  dotsButton: string;
};

const DEFAULT_FILTERS: Filters = {
  searchedV: '',
  blocks: [],
  tribes: [],
  allocation: '',
  year: null,
  filterButton: '',
  dotsButton: '',
};

const LABELS: { [key in keyof Filters]: string } = {
  searchedV: 'Поиск',
  blocks: 'Блок',
  tribes: 'Трайб',
  allocation: 'Аллокация',
  year: 'Год',
  filterButton: 'Фильтры',
  dotsButton: 'Меню',
};

const useFetch = (key: 'blocks' | 'tribes' | 'allocation', num = 10) =>
  useMemo(
    () =>
      Array(num)
        .fill(0)
        .map((_, i) => ({
          label: \`\${LABELS[key]} \${i + 1}\`,
          value: i.toString(),
        })),
    [key, num]
  );

  ${T(`packages/storybook/src/stories/AnalyticalWidget/lib/utils.tsx`,`hasActiveFilterForButton`)}

  ${T(`packages/storybook/src/stories/AnalyticalWidget/lib/utils.tsx`,`generateButtonItems`)}

  const GridContainerL = styled.div\`
    display: grid;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    grid-auto-rows: minmax(0, 248px);
    grid-auto-flow: dense;
    width: 100%;
    max-width: 1556px;
    margin: 0 auto;
    padding: 20px;
    background-color: grey;

\`;

`,W=c.div`
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  grid-auto-rows: minmax(0, 512px);
  grid-auto-flow: dense;
  width: 100%;
  max-width: 1556px;
  margin: 0 auto;
  padding: 20px;
  background-color: grey;

  @media (min-width: 1440px) and (max-width: 1919px) {
    grid-auto-rows: minmax(0, 512px);
  }

  @media (min-width: 1920px) {
    grid-auto-rows: minmax(0, 512px);
  }

  @media (max-width: 1200px) {
    grid-auto-rows: minmax(0, 512px);
  }
`,G={...E({preCode:V}),render:()=>{let[e,t]=(0,R.useReducer)(k,I),n=M(`blocks`,10),r=M(`tribes`,15),i=M(`allocation`,10),o=[,,,].fill(0),{filterList:s,filterListOpened:c}=b({filters:e,options:{blocks:n,tribes:r,allocation:i,filterButton:j,dotsButton:N},updateFilters:(e,n)=>t({[e]:n}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),l=s.map(e=>`groupLabel`in e?e.items.map(e=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick}).flat();return(0,z.jsx)(W,{children:(0,z.jsx)(a,{defaultSelected:[`item_0`],children:(0,z.jsxs)(`div`,{style:{position:`relative`,width:`min-content`},children:[(0,z.jsx)(O,{size:`l`,headerSlot:(0,z.jsx)(O.Header,{title:`Analytic widget L`,badge:`TA`,subtitle:`Monthly report`,rightSlot:(0,z.jsx)(h,{alignment:`center`,mainAxisGap:`8px`,style:{flexWrap:`nowrap`},children:(0,z.jsx)(p,{hasBackground:!0,size:`xs`,children:o.map((e,t)=>(0,z.jsx)(u,{value:`item_${t}`,label:`Label${t+1}`,size:`xs`,view:`primary`},`item:${t}`))})}),infoTooltipText:`Info`,href:`/`}),topSlot:(0,z.jsx)(h,{orientation:`vertical`,mainAxisGap:8,children:(0,z.jsx)(O.Chips,{opened:c,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:l})}),contentSlot:(0,z.jsx)(`div`,{style:{minHeight:`fit-content`},children:A()}),classes:{topSlot:`myCustomClassForTopSlot`,middleSlot:`myCustomClassForMiddleSlot`,contentSlot:`myCustomClassForContentSlot`,root:`myCustomClassForRoot`}}),(0,z.jsx)(O.DotsIconButton,{absolute:!0,dropdownProps:{items:P(`dotsButton`,N,s),onItemSelect(n){t({dotsButton:e.dotsButton===n.value?.toString()?``:n.value?.toString()??``})}}})]})})})}},K=c.div`
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  grid-auto-rows: minmax(0, 248px);
  grid-auto-flow: dense;
  width: 100%;
  max-width: 1556px;
  margin: 0 auto;
  padding: 20px;
  background-color: grey;

  @media (min-width: 1440px) and (max-width: 1919px) {
    grid-auto-rows: minmax(0, 248px);
  }

  @media (min-width: 1920px) {
    grid-auto-rows: minmax(0, 248px);
  }

  @media (max-width: 1200px) {
    grid-auto-rows: minmax(0, 248px);
  }
`,q={...E({preCode:H}),render:()=>{let[e,t]=(0,R.useReducer)(k,I),n=M(`blocks`,10),r=M(`tribes`,15),i=M(`allocation`,10),o=[,,,].fill(0),{filterList:s,filterListOpened:c}=b({filters:e,options:{blocks:n,tribes:r,allocation:i,filterButton:j,dotsButton:N},updateFilters:(e,n)=>t({[e]:n}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),l=s.map((e,t)=>`groupLabel`in e?e.items.map((e,n)=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key${t}-${n}-${e.label}`})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick,key:`chip-key-${t}-${e.label}`}).flat();return(0,z.jsx)(K,{children:(0,z.jsx)(a,{defaultSelected:[`item_0`],children:(0,z.jsxs)(`div`,{style:{position:`relative`,width:`min-content`},children:[(0,z.jsx)(O,{size:`m`,headerSlot:(0,z.jsx)(O.Header,{title:`Analytic widget M`,badge:`TA`,subtitle:`Monthly report`,rightSlot:(0,z.jsx)(h,{alignment:`center`,mainAxisGap:`8px`,style:{flexWrap:`nowrap`},children:(0,z.jsx)(p,{hasBackground:!0,size:`xs`,children:o.map((e,t)=>(0,z.jsx)(u,{value:`item_${t}`,label:`Label${t+1}`,size:`xs`,view:`primary`},`item:${t}`))})}),infoTooltipText:`Info`,href:`/`}),topSlot:(0,z.jsx)(h,{orientation:`vertical`,mainAxisGap:8,children:(0,z.jsx)(O.Chips,{opened:c,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:l})}),contentSlot:(0,z.jsx)(`div`,{style:{minHeight:`fit-content`},children:A()}),classes:{topSlot:`myCustomClassForTopSlot`,middleSlot:`myCustomClassForMiddleSlot`,contentSlot:`myCustomClassForContentSlot`,root:`myCustomClassForRoot`}}),(0,z.jsx)(O.DotsIconButton,{absolute:!0,dropdownProps:{items:P(`dotsButton`,N,s),onItemSelect(n){t({dotsButton:e.dotsButton===n.value?.toString()?``:n.value?.toString()??``})}}})]})})})}},J=c.div`
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  grid-auto-rows: minmax(0, 248px);
  grid-auto-flow: dense;
  width: 100%;
  max-width: 1556px;
  margin: 0 auto;
  padding: 20px;
  background-color: grey;

  @media (min-width: 1440px) and (max-width: 1919px) {
    grid-auto-rows: minmax(0, 248px);
  }

  @media (min-width: 1920px) {
    grid-auto-rows: minmax(0, 248px);
  }

  @media (max-width: 1200px) {
    grid-auto-rows: minmax(0, 248px);
  }
`,Y={...E({preCode:U}),render:()=>{let[e,t]=(0,R.useReducer)(k,I),n=M(`blocks`,10),r=M(`tribes`,15),i=M(`allocation`,10),{filterList:o,filterListOpened:s}=b({filters:e,options:{blocks:n,tribes:r,allocation:i,filterButton:j,dotsButton:N},updateFilters:(e,n)=>t({[e]:n}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),c=o.map(e=>`groupLabel`in e?e.items.map(e=>({text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick})):{text:String(e.label),view:`default`,hasClear:!1,onClick:e.onClick}).flat();return(0,z.jsx)(J,{children:(0,z.jsx)(a,{defaultSelected:[`item_0`],children:(0,z.jsxs)(`div`,{style:{position:`relative`,width:`min-content`},children:[(0,z.jsx)(O,{size:`s`,headerSlot:(0,z.jsx)(O.Header,{title:`Заголовок`,badge:`TA`,subtitle:`Подзаголовок здесь`,infoTooltipText:`Info`,href:`/`}),topSlot:(0,z.jsx)(h,{orientation:`vertical`,mainAxisGap:8,children:(0,z.jsx)(O.Chips,{opened:s,isWrapped:!0,gap:`wide`,isCommonChipStyles:!1,chips:c})}),contentSlot:(0,z.jsx)(`div`,{style:{minHeight:`fit-content`},children:A()}),classes:{topSlot:`myCustomClassForTopSlot`,middleSlot:`myCustomClassForMiddleSlot`,contentSlot:`myCustomClassForContentSlot`,root:`myCustomClassForRoot`}}),(0,z.jsx)(O.DotsIconButton,{absolute:!0,dropdownProps:{items:P(`dotsButton`,N,o),onItemSelect(n){t({dotsButton:e.dotsButton===n.value?.toString()?``:n.value?.toString()??``})}}})]})})})}},X={name:`Custom topSlot + rightSlot`,render:()=>{let[e,t]=(0,R.useReducer)(k,I),n=M(`blocks`,10),r=M(`tribes`,15),i=M(`allocation`,10),[a,o]=(0,R.useState)(`month`),{filterList:s}=b({filters:e,options:{blocks:n,tribes:r,allocation:i,filterButton:j,dotsButton:N},updateFilters:(e,n)=>t({[e]:n}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},year:{label:`Год`,clearedValue:null},filterButton:{label:`Фильтр`,clearedValue:``},dotsButton:{label:`Меню`,clearedValue:``}}}),c=s.flatMap(e=>`groupLabel`in e?e.items.map(e=>({label:String(e.label),onClick:e.onClick})):[{label:String(e.label),onClick:e.onClick}]),l=c.length>0,u=(0,R.useRef)(c);l&&(u.current=c);let d=l?c:u.current;return(0,z.jsx)(`div`,{style:{padding:20,background:`grey`},children:(0,z.jsxs)(`div`,{style:{position:`relative`,width:600,height:512},children:[(0,z.jsx)(O,{size:`l`,headerSlot:(0,z.jsx)(O.Header,{title:`Custom topSlot`,badge:`TA`,subtitle:`Свои чипы + Select в rightSlot`,infoTooltipText:`Info`,rightSlot:(0,z.jsx)(C,{size:`xs`,value:a,onChange:e=>o(e),items:[{label:`Месяц`,value:`month`},{label:`Квартал`,value:`quarter`},{label:`Год`,value:`year`}]})}),topSlot:(0,z.jsx)(`div`,{className:ne.selfSpacedTopSlot,children:(0,z.jsx)(y,{isOpen:l,unMountOnClose:!0,children:(0,z.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:4,paddingTop:8},children:d.map((e,t)=>(0,z.jsx)(`button`,{type:`button`,onClick:e.onClick,style:{padding:`2px 8px`,borderRadius:12,background:`rgba(0, 0, 0, 0.06)`,border:`none`,fontSize:12,lineHeight:`16px`,whiteSpace:`nowrap`,cursor:`pointer`},children:e.label},`${e.label}-${t}`))})})}),contentSlot:(0,z.jsx)(`div`,{style:{minHeight:`fit-content`},children:A()})}),(0,z.jsx)(O.DotsIconButton,{absolute:!0,dropdownProps:{items:P(`dotsButton`,N,s),onItemSelect(n){t({dotsButton:e.dotsButton===n.value?.toString()?``:n.value?.toString()??``})}}})]})})}},Z={name:`Header: skeleton title/subtitle`,render:()=>{let[e,t]=(0,R.useState)(!0);return(0,z.jsxs)(`div`,{style:{padding:20,background:`grey`},children:[(0,z.jsx)(`div`,{style:{marginBottom:12},children:(0,z.jsx)(g,{size:`s`,onClick:()=>t(e=>!e),children:e?`Загрузить данные`:`Показать скелетон`})}),(0,z.jsx)(`div`,{style:{position:`relative`,width:600,height:512},children:(0,z.jsx)(O,{size:`l`,headerSlot:(0,z.jsx)(O.Header,{title:e?(0,z.jsx)(f,{size:`bodyM`,style:{width:180}}):`Аналитический виджет`,badge:e?void 0:`TA`,subtitle:e?(0,z.jsx)(f,{size:`bodyXS`,style:{width:120}}):`Данные за месяц`,infoTooltipText:`Info`}),contentSlot:(0,z.jsx)(`div`,{style:{minHeight:`fit-content`},children:A()})})})]})}},Q=[`AnalyticalWidgetL`,`AnalyticalWidgetM`,`AnalyticalWidgetS`,`AnalyticalWidgetCustomTopSlot`,`AnalyticalWidgetHeaderSkeleton`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: preCodeL
  }),
  render: () => {
    const [filters, updateFilters] = useReducer(filtersReducer, DEFAULT_FILTERS);
    const filtersBlocksOption = useFetch('blocks', 10);
    const filtersTribesOption = useFetch('tribes', 15);
    const filtersAllocationOption = useFetch('allocation', 10);
    const someItems = Array(3).fill(0);
    const {
      filterList,
      filterListOpened
    } = useFiltersList({
      filters,
      options: {
        blocks: filtersBlocksOption,
        tribes: filtersTribesOption,
        allocation: filtersAllocationOption,
        filterButton: filterButtonOptions,
        dotsButton: dotsButtonOptions
      } as Record<keyof Filters, {
        label: string;
        value: string;
      }[]>,
      updateFilters: (key, newV) => updateFilters({
        [key]: newV
      }),
      filtersInfo: {
        searchedV: {
          label: 'Поиск',
          clearedValue: ''
        },
        blocks: {
          label: 'Блок',
          clearedValue: []
        },
        tribes: {
          label: 'Трайб',
          clearedValue: []
        },
        allocation: {
          label: 'Аллокация',
          clearedValue: ''
        },
        year: {
          label: 'Год',
          clearedValue: null
        },
        filterButton: {
          label: 'Фильтр',
          clearedValue: ''
        },
        dotsButton: {
          label: 'Меню',
          clearedValue: ''
        }
      }
    });
    const chipsList = filterList.map(item => {
      if ('groupLabel' in item) {
        return item.items.map(innerItem => ({
          text: String(innerItem.label),
          view: 'default' as const,
          hasClear: false as const,
          onClick: innerItem.onClick
        }));
      }
      return {
        text: String(item.label),
        view: 'default' as const,
        hasClear: false as const,
        onClick: item.onClick
      };
    }).flat();
    return <GridContainerL>
        <SegmentProvider defaultSelected={['item_0']}>
          <div style={{
          position: 'relative',
          width: 'min-content'
        }}>
            <AnalyticalWidget size="l" headerSlot={<AnalyticalWidget.Header title="Analytic widget L" badge="TA" subtitle="Monthly report" rightSlot={<Flow alignment="center" mainAxisGap="8px" style={{
            flexWrap: 'nowrap'
          }}>
                      <SegmentGroup hasBackground size="xs">
                        {someItems.map((_, i) => <SegmentItem
              // eslint-disable-next-line @eslint-react/no-array-index-key
              key={\`item:\${i}\`} value={\`item_\${i}\`} label={\`Label\${i + 1}\`} size="xs" view="primary" />)}
                      </SegmentGroup>
                    </Flow>} infoTooltipText="Info" href="/" />} topSlot={<Flow orientation="vertical" mainAxisGap={8}>
                  <AnalyticalWidget.Chips opened={filterListOpened} isWrapped gap="wide" isCommonChipStyles={false} chips={chipsList} />
                </Flow>} contentSlot={<div style={{
            minHeight: 'fit-content'
          }}>
                  {longText()}
                </div>} classes={{
            topSlot: 'myCustomClassForTopSlot',
            middleSlot: 'myCustomClassForMiddleSlot',
            contentSlot: 'myCustomClassForContentSlot',
            root: 'myCustomClassForRoot'
          }} />
            <AnalyticalWidget.DotsIconButton absolute dropdownProps={{
            items: generateButtonItems('dotsButton', dotsButtonOptions, filterList),
            onItemSelect(item) {
              updateFilters({
                dotsButton: filters.dotsButton === item.value?.toString() ? '' : item.value?.toString() ?? ''
              });
            }
          }} />
          </div>
        </SegmentProvider>
      </GridContainerL>;
  }
}`,...G.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...G.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: preCodeM
  }),
  render: () => {
    const [filters, updateFilters] = useReducer(filtersReducer, DEFAULT_FILTERS);
    const filtersBlocksOption = useFetch('blocks', 10);
    const filtersTribesOption = useFetch('tribes', 15);
    const filtersAllocationOption = useFetch('allocation', 10);
    const someItems = Array(3).fill(0);
    const {
      filterList,
      filterListOpened
    } = useFiltersList({
      filters,
      options: {
        blocks: filtersBlocksOption,
        tribes: filtersTribesOption,
        allocation: filtersAllocationOption,
        filterButton: filterButtonOptions,
        dotsButton: dotsButtonOptions
      } as Record<keyof Filters, {
        label: string;
        value: string;
      }[]>,
      updateFilters: (key, newV) => updateFilters({
        [key]: newV
      }),
      filtersInfo: {
        searchedV: {
          label: 'Поиск',
          clearedValue: ''
        },
        blocks: {
          label: 'Блок',
          clearedValue: []
        },
        tribes: {
          label: 'Трайб',
          clearedValue: []
        },
        allocation: {
          label: 'Аллокация',
          clearedValue: ''
        },
        year: {
          label: 'Год',
          clearedValue: null
        },
        filterButton: {
          label: 'Фильтр',
          clearedValue: ''
        },
        dotsButton: {
          label: 'Меню',
          clearedValue: ''
        }
      }
    });
    const chipsList = filterList.map((item, index) => {
      if ('groupLabel' in item) {
        return item.items.map((innerItem, innerIdex) => ({
          text: String(innerItem.label),
          view: 'default' as const,
          hasClear: false as const,
          onClick: innerItem.onClick,
          key: \`chip-key\${index}-\${innerIdex}-\${innerItem.label}\`
        }));
      }
      return {
        text: String(item.label),
        view: 'default' as const,
        hasClear: false as const,
        onClick: item.onClick,
        key: \`chip-key-\${index}-\${item.label}\`
      };
    }).flat();
    return <GridContainerM>
        <SegmentProvider defaultSelected={['item_0']}>
          <div style={{
          position: 'relative',
          width: 'min-content'
        }}>
            <AnalyticalWidget size="m" headerSlot={<AnalyticalWidget.Header title="Analytic widget M" badge="TA" subtitle="Monthly report" rightSlot={<Flow alignment="center" mainAxisGap="8px" style={{
            flexWrap: 'nowrap'
          }}>
                      <SegmentGroup hasBackground size="xs">
                        {someItems.map((_, i) => <SegmentItem
              // eslint-disable-next-line @eslint-react/no-array-index-key
              key={\`item:\${i}\`} value={\`item_\${i}\`} label={\`Label\${i + 1}\`} size="xs" view="primary" />)}
                      </SegmentGroup>
                    </Flow>} infoTooltipText="Info" href="/" />} topSlot={<Flow orientation="vertical" mainAxisGap={8}>
                  <AnalyticalWidget.Chips opened={filterListOpened} isWrapped gap="wide" isCommonChipStyles={false} chips={chipsList} />
                </Flow>} contentSlot={<div style={{
            minHeight: 'fit-content'
          }}>
                  {longText()}
                </div>} classes={{
            topSlot: 'myCustomClassForTopSlot',
            middleSlot: 'myCustomClassForMiddleSlot',
            contentSlot: 'myCustomClassForContentSlot',
            root: 'myCustomClassForRoot'
          }} />
            <AnalyticalWidget.DotsIconButton absolute dropdownProps={{
            items: generateButtonItems('dotsButton', dotsButtonOptions, filterList),
            onItemSelect(item) {
              updateFilters({
                dotsButton: filters.dotsButton === item.value?.toString() ? '' : item.value?.toString() ?? ''
              });
            }
          }} />
          </div>
        </SegmentProvider>
      </GridContainerM>;
  }
}`,...q.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...q.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: preCodeS
  }),
  render: () => {
    const [filters, updateFilters] = useReducer(filtersReducer, DEFAULT_FILTERS);
    const filtersBlocksOption = useFetch('blocks', 10);
    const filtersTribesOption = useFetch('tribes', 15);
    const filtersAllocationOption = useFetch('allocation', 10);
    const {
      filterList,
      filterListOpened
    } = useFiltersList({
      filters,
      options: {
        blocks: filtersBlocksOption,
        tribes: filtersTribesOption,
        allocation: filtersAllocationOption,
        filterButton: filterButtonOptions,
        dotsButton: dotsButtonOptions
      } as Record<keyof Filters, {
        label: string;
        value: string;
      }[]>,
      updateFilters: (key, newV) => updateFilters({
        [key]: newV
      }),
      filtersInfo: {
        searchedV: {
          label: 'Поиск',
          clearedValue: ''
        },
        blocks: {
          label: 'Блок',
          clearedValue: []
        },
        tribes: {
          label: 'Трайб',
          clearedValue: []
        },
        allocation: {
          label: 'Аллокация',
          clearedValue: ''
        },
        year: {
          label: 'Год',
          clearedValue: null
        },
        filterButton: {
          label: 'Фильтр',
          clearedValue: ''
        },
        dotsButton: {
          label: 'Меню',
          clearedValue: ''
        }
      }
    });
    const chipsList = filterList.map(item => {
      if ('groupLabel' in item) {
        return item.items.map(innerItem => ({
          text: String(innerItem.label),
          view: 'default' as const,
          hasClear: false as const,
          onClick: innerItem.onClick
        }));
      }
      return {
        text: String(item.label),
        view: 'default' as const,
        hasClear: false as const,
        onClick: item.onClick
      };
    }).flat();
    return <GridContainerS>
        <SegmentProvider defaultSelected={['item_0']}>
          <div style={{
          position: 'relative',
          width: 'min-content'
        }}>
            <AnalyticalWidget size="s" headerSlot={<AnalyticalWidget.Header title="Заголовок" badge="TA" subtitle="Подзаголовок здесь" infoTooltipText="Info" href="/" />} topSlot={<Flow orientation="vertical" mainAxisGap={8}>
                  <AnalyticalWidget.Chips opened={filterListOpened} isWrapped gap="wide" isCommonChipStyles={false} chips={chipsList} />
                </Flow>} contentSlot={<div style={{
            minHeight: 'fit-content'
          }}>
                  {longText()}
                </div>} classes={{
            topSlot: 'myCustomClassForTopSlot',
            middleSlot: 'myCustomClassForMiddleSlot',
            contentSlot: 'myCustomClassForContentSlot',
            root: 'myCustomClassForRoot'
          }} />
            <AnalyticalWidget.DotsIconButton absolute dropdownProps={{
            items: generateButtonItems('dotsButton', dotsButtonOptions, filterList),
            onItemSelect(item) {
              updateFilters({
                dotsButton: filters.dotsButton === item.value?.toString() ? '' : item.value?.toString() ?? ''
              });
            }
          }} />
          </div>
        </SegmentProvider>
      </GridContainerS>;
  }
}`,...Y.parameters?.docs?.source},description:{story:"ℹ️ Для просмотра примера нажми `Show code`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Custom topSlot + rightSlot',
  render: () => {
    const [filters, updateFilters] = useReducer(filtersReducer, DEFAULT_FILTERS);
    const filtersBlocksOption = useFetch('blocks', 10);
    const filtersTribesOption = useFetch('tribes', 15);
    const filtersAllocationOption = useFetch('allocation', 10);
    const [period, setPeriod] = useState('month');
    const {
      filterList
    } = useFiltersList({
      filters,
      options: {
        blocks: filtersBlocksOption,
        tribes: filtersTribesOption,
        allocation: filtersAllocationOption,
        filterButton: filterButtonOptions,
        dotsButton: dotsButtonOptions
      } as Record<keyof Filters, {
        label: string;
        value: string;
      }[]>,
      updateFilters: (key, newV) => updateFilters({
        [key]: newV
      }),
      filtersInfo: {
        searchedV: {
          label: 'Поиск',
          clearedValue: ''
        },
        blocks: {
          label: 'Блок',
          clearedValue: []
        },
        tribes: {
          label: 'Трайб',
          clearedValue: []
        },
        allocation: {
          label: 'Аллокация',
          clearedValue: ''
        },
        year: {
          label: 'Год',
          clearedValue: null
        },
        filterButton: {
          label: 'Фильтр',
          clearedValue: ''
        },
        dotsButton: {
          label: 'Меню',
          clearedValue: ''
        }
      }
    });
    const customChips = filterList.flatMap(item => 'groupLabel' in item ? item.items.map(inner => ({
      label: String(inner.label),
      onClick: inner.onClick
    })) : [{
      label: String(item.label),
      onClick: item.onClick
    }]);
    const hasChips = customChips.length > 0;
    const lastRef = useRef(customChips);
    if (hasChips) {
      lastRef.current = customChips;
    }
    const renderedChips = hasChips ? customChips : lastRef.current;
    return <div style={{
      padding: 20,
      background: 'grey'
    }}>
        <div style={{
        position: 'relative',
        width: 600,
        height: 512
      }}>
          <AnalyticalWidget size="l" headerSlot={<AnalyticalWidget.Header title="Custom topSlot" badge="TA" subtitle="Свои чипы + Select в rightSlot" infoTooltipText="Info" rightSlot={<Select size="xs" value={period} onChange={v => setPeriod(v as string)} items={[{
          label: 'Месяц',
          value: 'month'
        }, {
          label: 'Квартал',
          value: 'quarter'
        }, {
          label: 'Год',
          value: 'year'
        }]} />} />} topSlot={<div className={analyticalWidgetClassNames.selfSpacedTopSlot}>
                <Collapse isOpen={hasChips} unMountOnClose>
                  <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 4,
              paddingTop: 8
            }}>
                    {renderedChips.map((chip, index) => <button type="button"
              // eslint-disable-next-line @eslint-react/no-array-index-key
              key={\`\${chip.label}-\${index}\`} onClick={chip.onClick} style={{
                padding: '2px 8px',
                borderRadius: 12,
                background: 'rgba(0, 0, 0, 0.06)',
                border: 'none',
                fontSize: 12,
                lineHeight: '16px',
                whiteSpace: 'nowrap',
                cursor: 'pointer'
              }}>
                        {chip.label}
                      </button>)}
                  </div>
                </Collapse>
              </div>} contentSlot={<div style={{
          minHeight: 'fit-content'
        }}>{longText()}</div>} />
          <AnalyticalWidget.DotsIconButton absolute dropdownProps={{
          items: generateButtonItems('dotsButton', dotsButtonOptions, filterList),
          onItemSelect(item) {
            updateFilters({
              dotsButton: filters.dotsButton === item.value?.toString() ? '' : item.value?.toString() ?? ''
            });
          }
        }} />
        </div>
      </div>;
  }
}`,...X.parameters?.docs?.source},description:{story:`Custom topSlot (свои чипы потребителя) + rightSlot.
Слева блок title/тег/ⓘ/subtitle с margin-right:16, справа генерик-rightSlot
(здесь Select), кнопка-троеточие — абсолютом от потребителя.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Header: skeleton title/subtitle',
  render: () => {
    const [loading, setLoading] = useState(true);
    return <div style={{
      padding: 20,
      background: 'grey'
    }}>
        <div style={{
        marginBottom: 12
      }}>
          <Button size="s" onClick={() => setLoading(v => !v)}>
            {loading ? 'Загрузить данные' : 'Показать скелетон'}
          </Button>
        </div>
        <div style={{
        position: 'relative',
        width: 600,
        height: 512
      }}>
          <AnalyticalWidget size="l" headerSlot={<AnalyticalWidget.Header title={loading ? <LineSkeleton size="bodyM" style={{
          width: 180
        }} /> : 'Аналитический виджет'} badge={loading ? undefined : 'TA'} subtitle={loading ? <LineSkeleton size="bodyXS" style={{
          width: 120
        }} /> : 'Данные за месяц'} infoTooltipText="Info" />} contentSlot={<div style={{
          minHeight: 'fit-content'
        }}>{longText()}</div>} />
        </div>
      </div>;
  }
}`,...Z.parameters?.docs?.source},description:{story:`Скелетон title/subtitle: данные шапки приходят с бэкенда, на время загрузки
в title/subtitle прокидывается ReactNode (Skeleton) — рендерится как есть,
без типографики и тултипа. Кнопка «Загрузить» имитирует ответ бэка.`,...Z.parameters?.docs?.description}}}})))()}export{$ as n,L as t};