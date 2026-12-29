import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{il as a,nl as o,rl as s}from"./vendor-CJXblRFU.js";import{a as c,o as l}from"./styled-components-CHFNeyjs.js";import{E as u,T as d}from"./@sddsjs/sdds_finai-fVx-tUR3.js";import{Aa as f,Br as p,Jr as m,Vr as h,Wn as ee,ka as g,ni as _,qn as v,ui as y}from"./@salutejs/sdds-finai-BhIVMxNy.js";import{jd as b}from"./@salutejs/plasma-icons-D5bIiLQN.js";import{n as x}from"./icons-B_5oC_6i.js";import"./border-C4YDvKZV.js";import{W as te,p as ne}from"./utils-eCsO0qH0.js";import{n as re,t as S}from"./Combobox-CnP3V-wY.js";import{n as ie,t as ae}from"./TextField-RzliDQU_.js";import{d as C,i as oe,r as w,u as se}from"./ListOfFilters-u0GENym0.js";import{i as T,n as ce,r as E,t as le}from"./FiltersActions-BIPiEiam.js";import{n as ue,t as D}from"./getFuncAsString-VkqYB8R3.js";import{n as O,t as k}from"./storySourceDoc-CZAtbknf.js";import{a as A,i as de,n as fe,r as pe,t as me}from"./usefulKnowledgeStory-B-T64ysT.js";function he(){let e=a()?.selectedSegmentItems[0],t=[{id:`item_0`,bg:`pink`,content:`Контент сегмента 1`},{id:`item_1`,bg:`brown`,content:`Контент сегмента 2`},{id:`item_2`,bg:`darkgrey`,content:`Контент сегмента 3`}],n=t.find(t=>t.id===e)||t[0];return(0,j.jsxs)(L,{style:{backgroundColor:n?n.bg:`white`},children:[(0,j.jsxs)(_,{children:[`Segment `,n?.id?.split(`_`)[1],` `]}),(0,j.jsx)(`p`,{children:n?.content})]})}var ge,j,M,N,_e,P,F,I,L;function R(){return(R=e((()=>{s(),y(),u(),ge=t(r(),1),c(),j=i(),M=(e,t)=>({...e,...t}),N={searchedV:``,switcher:!0,blocks:[`0`,`1`],tribes:[],allocation:`0`,brics:[]},_e={searchedV:`Поиск`,blocks:`Блок`,tribes:`Трайб`,allocation:`Аллокация`,switcher:`Switcher filter`,brics:`Брикс`},P=(e,t=10)=>(0,ge.useMemo)(()=>Array(t).fill(0).map((t,n)=>({label:`${_e[e]} ${n+1}`,value:n.toString()})),[e,t]),F={width:`168px`,style:{flexShrink:0}},I={width:`auto`,style:{minWidth:`168px`,maxWidth:`700px`,flex:1}},L=l.div({backgroundColor:`pink`,borderRadius:d.borderRadiusS,minHeight:400,padding:16,marginTop:16})})))()}var ve;function ye(){return(ye=e((()=>{ve=`import { useSegment } from '@ui-kit/components/Segment';
import { H3 } from '@ui-kit/components/Typography';
import { borderRadiusS } from '@ui-kit/tokens';
import React, { useMemo } from 'react';
import styled from 'styled-components';

export type Filters = {
  searchedV: string;
  switcher: boolean;
  blocks: string[];
  tribes: string[];
  allocation: string;
  brics: string[];
};

export const filtersReducer = (
  state: Filters,
  newState: Partial<Filters>,
): Filters => ({
  ...state,
  ...newState,
});

export const DEFAULT_FILTERS: Filters = {
  searchedV: '',
  switcher: true,
  blocks: ['0', '1'],
  tribes: [],
  allocation: '0',
  brics: [],
};

const LABELS: { [key in keyof Filters]: string } = {
  searchedV: 'Поиск',
  blocks: 'Блок',
  tribes: 'Трайб',
  allocation: 'Аллокация',
  switcher: 'Switcher filter',
  brics: 'Брикс',
};

export const useFetch = (
  key: 'blocks' | 'tribes' | 'allocation' | 'brics',
  num = 10,
) =>
  useMemo(
    () =>
      Array(num)
        .fill(0)
        .map((_, i) => ({
          label: \`\${LABELS[key]} \${i + 1}\`,
          value: i.toString(),
        })),
    [key, num],
  );

export const COMBOBOX_MODIFICATION = {
  width: '168px',
  style: {
    flexShrink: 0, // Чтобы блок combobox не сжимался
  },
};

export const SEARCH_MODIFICATION = {
  width: 'auto',
  style: {
    minWidth: '168px',
    maxWidth: '700px',
    flex: 1,
  },
};

const SegmentContentStyled = styled.div({
  backgroundColor: 'pink',
  borderRadius: borderRadiusS,
  minHeight: 400,
  padding: 16,
  marginTop: 16,
});

export function SegmentContentWrapper() {
  const segment = useSegment();
  const activeTabId = segment?.selectedSegmentItems[0];
  const tabs = [
    { id: 'item_0', bg: 'pink', content: 'Контент сегмента 1' },
    { id: 'item_1', bg: 'brown', content: 'Контент сегмента 2' },
    { id: 'item_2', bg: 'darkgrey', content: 'Контент сегмента 3' },
  ];

  const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0];

  return (
    <SegmentContentStyled
      style={{
        backgroundColor: activeTab ? activeTab.bg : 'white',
      }}
    >
      <H3>Segment {activeTab?.id?.split('_')[1]} </H3>
      <p>{activeTab?.content}</p>
    </SegmentContentStyled>
  );
}
`})))()}function be(e){let t=`import { useCallback, useReducer, useRef, useState } from 'react';
import {
  BodyS, Button, Combobox, FiltersActions, SegmentGroup, SegmentProvider, useFiltersList,
} from '@daisforge/ui';
${e.replace(/from '@ui-kit\/[^']+'/g,`from '@daisforge/ui'`)}
`;return{adaptivePreCode:`import {
  type AdaptiveFiltersBreakpointConfig, type FilterItem, type FiltersActionsProps,
  type FiltersActionsResizeDimensions, TextFieldSearch, useAdaptiveFilters, useDebouncedValue,
} from '@daisforge/ui';
${t}`,panelPreCode:t}}var xe=n({CustomTargetFiltersActionsStory:()=>Z,FilterActionsStory:()=>K,ScrollArrowsAppearWithoutManualScrollStory:()=>$,SimpleFiltersActionsStory:()=>q,WithUnavailableKnowledge:()=>X,WithUsefulKnowledge:()=>Y,__namedExportsOrder:()=>Me,default:()=>Te});function Se(){let[e,t]=(0,z.useState)([]),[n,r]=(0,z.useState)([]),[i,a]=(0,z.useState)(!1),o=(0,z.useRef)(null),s=[{label:`Блок 1`,value:`1`},{label:`Блок 2`,value:`2`},{label:`Блок 3`,value:`3`}],c=[{label:`Трайб 1`,value:`1`},{label:`Трайб 2`,value:`2`},{label:`Трайб 3`,value:`3`}],l=e.length>0||n.length>0;return(0,B.jsx)(E,{mainBlock:(0,B.jsx)(E.FiltersButtonWithPopover,{popoverProps:{ref:o},state:[i,a],title:`Фильтры`,subtitle:`Кастомный таргет через renderTarget`,redSquare:l,renderTarget:({onClick:e,isOpen:t,isRedDotVisible:n,RedDot:r})=>(0,B.jsxs)(p,{onClick:e,size:`s`,view:t?`accent`:`secondary`,style:{position:`relative`},children:[(0,B.jsx)(b,{size:`s`}),(0,B.jsx)(r,{visible:n})]}),content:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`div`,{style:{width:`100%`},children:[(0,B.jsx)(m,{style:{marginBottom:`8px`},children:`Блок`}),(0,B.jsx)(`div`,{style:{width:`100%`},children:(0,B.jsx)(S,{size:`s`,multiple:!0,isTargetAmount:!0,placeholder:`Блок`,value:e,onChange:t,items:s,listMaxHeight:`350px`,portal:o,zIndex:`9001`})})]}),(0,B.jsxs)(`div`,{style:{width:`100%`},children:[(0,B.jsx)(m,{style:{marginBottom:`8px`},children:`Трайб`}),(0,B.jsx)(`div`,{style:{width:`100%`},children:(0,B.jsx)(S,{size:`s`,multiple:!0,isTargetAmount:!0,placeholder:`Трайб`,value:n,onChange:r,items:c,listMaxHeight:`350px`,portal:o,zIndex:`9001`})})]})]})})})}function Ce(){let[e,t]=(0,z.useState)(()=>Q.map(()=>!1)),n=(0,z.useCallback)(e=>{t(t=>t.map((t,n)=>n===e?!t:t))},[]);return{activeFilters:e,toggleFilter:n,clearAll:(0,z.useCallback)(()=>{t(Q.map(()=>!1))},[]),items:(0,z.useMemo)(()=>Q.reduce((t,r,i)=>{if(e[i]){let e=()=>n(i);t.push({id:i,label:r,onClick:e,chip:{onClear:e}})}return t},[]),[e,n])}}function we(){let{activeFilters:e,toggleFilter:t,clearAll:n,items:r}=Ce();return(0,B.jsx)(`div`,{style:{padding:16},children:(0,B.jsx)(E,{containerProps:{$css:{width:je}},mainBlock:(0,B.jsx)(B.Fragment,{children:Q.map((n,r)=>(0,B.jsxs)(g,{size:`xs`,view:`secondary`,type:`button`,"data-testid":`arrows-test-toggle-filter-${r}`,onClick:()=>t(r),children:[e[r]?`✓`:`-`,e[r]??1]},n))}),listOfFilters:(0,B.jsx)(E.ListOfFilters,{clearAll:n,opened:r.length>0,items:r})})})}var z,B,V,H,U,W,Te,Ee,De,G,Oe,K,ke,q,J,Y,Ae,X,Z,je,Q,$,Me;function Ne(){return(Ne=e((()=>{ue(),k(),de(),f(),re(),h(),se(),w(),v(),s(),ie(),y(),x(),T(),le(),ne(),z=t(r(),1),R(),ye(),B=i(),{expect:V,userEvent:H,waitFor:U,within:W}=__STORYBOOK_MODULE_TEST__,Te={title:`Layout Organisms/FiltersActions`,component:E,parameters:{docs:{toc:!0}},tags:[`!autodocs`]},{adaptivePreCode:Ee,panelPreCode:De}=be(ve),G=`<SegmentGroup hasBackground size="xs" selectionMode="single">
              <FiltersActions.SegmentItem value="all" label="Все" view="secondary" />
              <FiltersActions.SegmentItem value="mine" label="Мои" view="secondary" />
              <FiltersActions.SegmentItem value="archive" label="Архив" view="secondary" />
            </SegmentGroup>`,Oe=`import { useState } from 'react';
import { FiltersActions, SegmentGroup, SegmentProvider, useAdaptiveFilters } from '@daisforge/ui';

export function AdaptiveFilters() {
  const [section, setSection] = useState('all');
  const [active, setActive] = useState(false);
  const [width, setWidth] = useState(0);
  const { visibleItems, overlayItems } = useAdaptiveFilters({
    width,
    items: [{
      id: 'active',
      element: (
        <FiltersActions.SwitcherFilter
          label="Активные"
          checked={active}
          onChange={(event) => setActive(event.target.checked)}
        />
      ),
    }],
    breakpoints: {
      520: { visible: ['active'] },
      0: { visible: [], inOverlay: ['active'] },
    },
  });

  return (
    <SegmentProvider selected={[section]} onChangeSelected={setSection} singleSelectedRequired>
      <FiltersActions
        onResize={({ availableMainBlockWidth }) => setWidth(availableMainBlockWidth)}
        mainBlock={
          <>
            ${G}
            {visibleItems.map(({ id, element }) => <div key={id}>{element}</div>)}
            {overlayItems.length > 0 && (
              <FiltersActions.FiltersButtonWithPopover
                title="Дополнительные фильтры"
                redSquare={active}
                content={overlayItems.map(({ id, element }) => <div key={id}>{element}</div>)}
              />
            )}
          </>
        }
      />
    </SegmentProvider>
  );
}`,K={name:`FiltersActions с адаптивностью`,parameters:{docs:{description:{story:`Измените ширину панели. Фильтры, которым не хватает места, перейдут в «Ещё фильтры».`},source:O({type:`code`,preCode:Ee,mcpCode:Oe},`lastLevel`)}},render:({activeButtonsBlock:e},t)=>{let n=t?.parameters?.showAdaptiveDemoExtras!==!1,[r,i]=(0,z.useReducer)(M,N),[a,s]=(0,z.useState)({containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0}),c=(0,z.useState)(!1),[l,u]=(0,z.useState)(``),d=te(l,300),f=(0,z.useRef)(null),p=P(`blocks`,10),h=P(`tribes`,10),_=P(`allocation`,10),v=P(`brics`,10),y=(0,z.useCallback)(e=>{s(e)},[s]),{filterList:b,filterListOpened:x,clearAll:ne}=oe({filters:r,options:{blocks:p,tribes:h,allocation:_,brics:v},updateFilters:(e,t)=>i({[e]:t}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},switcher:{label:`Чекбокс`,clearedValue:!1},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},brics:{label:`Брикс`,clearedValue:[]}},order:[`switcher`]}),re=(0,z.useMemo)(()=>[{id:`segments`,element:(0,B.jsx)(ee,{hasBackground:!0,size:`xs`,style:{marginRight:`8px`},children:[,,,].fill(0).map((e,t)=>(0,B.jsx)(E.SegmentItem,{view:`secondary`,value:`item_${t}`,label:`Сегмент${t+1}`},`item:${t}`))})},{id:`search`,element:(0,B.jsx)(ae,{value:r.searchedV,onChange:e=>i({searchedV:e.target.value}),autoComplete:`off`,style:{marginRight:`8px`}})},{id:`switcher`,element:(0,B.jsx)(E.SwitcherFilter,{checked:r.switcher,label:`Активные`,onChange:e=>i({switcher:e.target.checked})}),metadata:{labelForSearchingInPopover:`switcher`}},{id:`blocks`,element:(0,B.jsx)(E.TooltipList,{groupLabel:`Блок`,fullWidth:!0,items:r.blocks.map(e=>p.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:r.blocks.length>0?`hover`:`none`,mouseEnterDelay:750,frame:f,children:(0,B.jsx)(`div`,{style:{width:`100%`},children:(0,B.jsx)(S,{placeholder:`Placeholder`,isTargetAmount:!0,size:`s`,multiple:!0,value:r.blocks,onChange:e=>i({blocks:e}),items:p,listMaxHeight:`350px`,portal:f,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Blocks`,labelForSearchingInPopover:`blocks`}},{id:`tribes`,element:(0,B.jsx)(E.TooltipList,{groupLabel:`Трайб`,fullWidth:!0,items:r.tribes.map(e=>h.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:r.tribes.length>0?`hover`:`none`,mouseEnterDelay:750,frame:f,children:(0,B.jsx)(`div`,{style:{width:`100%`},children:(0,B.jsx)(S,{placeholder:`Placeholder`,isTargetAmount:!0,size:`s`,multiple:!0,value:r.tribes,onChange:e=>i({tribes:e}),items:h,listMaxHeight:`350px`,portal:f,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Tribes`,labelForSearchingInPopover:`tribes`}},{id:`allocation`,element:(0,B.jsx)(S,{placeholder:`Placeholder`,size:`s`,value:r.allocation,onChange:e=>i({allocation:e}),items:_,listMaxHeight:`350px`,portal:f,zIndex:`9001`}),metadata:{labelInPopoverFilter:`Allocation`,labelForSearchingInPopover:`allocation`}},{id:`brics`,element:(0,B.jsx)(E.TooltipList,{groupLabel:`Брикс`,fullWidth:!0,items:r.brics.map(e=>v.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:r.brics.length>0?`hover`:`none`,mouseEnterDelay:750,frame:f,children:(0,B.jsx)(`div`,{style:{width:`100%`},children:(0,B.jsx)(S,{placeholder:`Placeholder`,isTargetAmount:!0,size:`s`,multiple:!0,value:r.brics,onChange:e=>i({brics:e}),items:v,listMaxHeight:`350px`,portal:f,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Brics`,labelForSearchingInPopover:`brics`}}],[r.searchedV,r.switcher,r.blocks,r.tribes,r.allocation,r.brics,v,p,h,_]),ie=(0,z.useMemo)(()=>({1754:{visible:[`segments`,`search`,`switcher`,`blocks`,`tribes`,`allocation`],inOverlay:[`brics`],modifications:{segments:{width:`auto`},search:I,blocks:F,tribes:F,allocation:F},customActions:{secondaryButtonVisible:!0}},1578:{visible:[`segments`,`search`,`switcher`,`blocks`,`tribes`],inOverlay:[`brics`,`allocation`],modifications:{segments:{width:`auto`},search:I,blocks:F,tribes:F,allocation:F},customActions:{secondaryButtonVisible:!0}},1486:{visible:[`segments`,`search`,`switcher`,`blocks`],inOverlay:[`tribes`,`allocation`,`brics`],modifications:{segments:{width:`auto`},search:I,blocks:F,tribes:F,allocation:F},customActions:{secondaryButtonVisible:!0}},1260:{visible:[`segments`,`search`,`switcher`],inOverlay:[`blocks`,`tribes`,`allocation`,`brics`],modifications:{segments:{width:`auto`},search:I,blocks:F,tribes:F,allocation:F},customActions:{secondaryButtonVisible:!0}},1068:{visible:[`segments`,`search`],inOverlay:[`switcher`,`blocks`,`tribes`,`allocation`,`brics`],modifications:{segments:{width:`auto`},search:I,blocks:F,tribes:F,allocation:F},customActions:{secondaryButtonVisible:!0}},960:{visible:[`segments`,`search`],inOverlay:[`switcher`,`blocks`,`allocation`,`tribes`,`brics`],modifications:{segments:{width:`auto`},search:I,blocks:F,tribes:F,allocation:F},customActions:{secondaryButtonVisible:!0}},0:{visible:[`segments`,`search`],inOverlay:[`switcher`,`blocks`,`tribes`,`allocation`,`brics`],modifications:{segments:{width:`auto`},search:I,blocks:F,tribes:F,allocation:F},customActions:{secondaryButtonVisible:!1}}}),[]),{visibleItems:C,overlayItems:w,modifications:se,customActions:T,getItemStyle:le,hasActiveFilters:ue}=ce({items:re,width:a.availableMainBlockWidth,breakpoints:ie}),D=ue(w,r),O=T.secondaryButtonVisible??!0,k=(0,z.useMemo)(()=>{if(!d.trim())return w;let e=d.toLowerCase();return w.filter(t=>t?.metadata?.labelForSearchingInPopover?.toLowerCase()?.includes(e))},[w,d]),A=(0,z.useMemo)(()=>{let e=[{value:`action1`,label:`Действие 1`},{value:`action2`,label:`Действие 2`}];return n&&!O&&e.push({value:`secondary`,label:`Согласовать (второстепенное)`}),e},[O,n]),de=(0,z.useCallback)(()=>(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(E.DotsIconButton,{dropdownProps:{items:A},iconOrientation:`vertical`}),n&&O&&(0,B.jsx)(g,{size:`s`,view:`secondary`,children:`Согласовать`}),(0,B.jsx)(g,{size:`s`,view:`accent`,children:`Создать`})]}),[O,n,A]);return(0,B.jsxs)(o,{defaultSelected:[`item_0`],children:[n&&(0,B.jsxs)(`div`,{style:{marginBottom:16,padding:12,backgroundColor:`#f0f0f0`,borderRadius:8,fontFamily:`monospace`,fontSize:`12px`,minHeight:`146px`},children:[(0,B.jsx)(`div`,{children:(0,B.jsx)(`strong`,{children:`📐 Размеры:`})}),(0,B.jsxs)(`div`,{children:[`Available width: `,Math.round(a.availableMainBlockWidth),`px`]}),(0,B.jsxs)(`div`,{style:{marginTop:8},children:[(0,B.jsx)(`strong`,{children:`✅ Видимые:`}),` `,C.map(e=>e.id).join(`, `)]}),w.length>0&&(0,B.jsxs)(`div`,{style:{color:`orange`},children:[(0,B.jsx)(`strong`,{children:`📤 В popover:`}),` `,w.map(e=>e.id).join(`, `),D&&` 🔴`]}),(0,B.jsx)(`div`,{style:{marginTop:8},children:(0,B.jsxs)(`div`,{style:{color:O?`green`:`red`},children:[`🔘 Второстепенная кнопка "Согласовать" в правой части:`,` `,O?`Видна`:`В dropdown`]})})]}),(0,B.jsx)(E,{containerProps:{$css:{maxWidth:`calc(100vw - 32px)`}},onResize:y,mainBlock:(0,B.jsxs)(B.Fragment,{children:[C.map(e=>{let t=se[e.id],n=le(t,a.availableMainBlockWidth);return(0,B.jsx)(`div`,{style:{...n},children:e.element},e.id)}),(0,B.jsx)(E.FiltersButtonWithPopover,{popoverProps:{ref:f},state:c,title:`Ещё фильтры`,subtitle:`Какой-то сабтайтл, если нужен.`,redSquare:D,searchable:!0,searchValue:l,onSearchChange:u,content:(0,B.jsx)(B.Fragment,{children:k.map(e=>(0,B.jsxs)(`div`,{style:{width:`100%`},children:[e?.metadata?.labelInPopoverFilter&&(0,B.jsx)(m,{style:{marginBottom:`8px`},children:e?.metadata?.labelInPopoverFilter}),e.element]},e.id))}),emptySearchContent:k.length===0&&l?(0,B.jsx)(`div`,{children:`По запросу ничего не найдено`}):null})]}),listOfFilters:(0,B.jsx)(E.ListOfFilters,{chipPresentation:`compact`,clearAll:ne,opened:x,items:b}),activeButtonsBlock:(0,B.jsxs)(B.Fragment,{children:[e,de()]})}),(0,B.jsx)(he,{})]})}},ke=`import { useState } from 'react';
import { FiltersActions, SegmentGroup, SegmentProvider, useFiltersList } from '@daisforge/ui';

export function SimpleFilters() {
  const [section, setSection] = useState('all');
  const [query, setQuery] = useState('');
  const { filterList, filterListOpened, clearAll } = useFiltersList({
    filters: { query },
    filtersInfo: { query: { label: 'Поиск', clearedValue: '' } },
    options: { query: [] },
    chipOptions: { query: { editor: false } },
    updateFilters: (_, value) => setQuery(String(value)),
  });

  return (
    <SegmentProvider selected={[section]} onChangeSelected={setSection} singleSelectedRequired>
      <FiltersActions
        mainBlock={
          <>
            ${G}
            <FiltersActions.TextFieldSearch
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </>
        }
        listOfFilters={
          <FiltersActions.ListOfFilters
            chipPresentation="compact"
            items={filterList}
            opened={filterListOpened}
            clearAll={clearAll}
          />
        }
      />
    </SegmentProvider>
  );
}`,q={name:`FiltersActions без адаптивности`,parameters:{docs:{description:{story:`Основные фильтры всегда видны, а три фильтра с множественным выбором открываются в Popover. Переключите режим чипов, чтобы сравнить compact и legacy.`},source:O({type:`code`,preCode:De,mcpCode:ke},`lastLevel`)}},render:()=>{let[e,t]=(0,z.useReducer)(M,N),[n,r]=(0,z.useState)(`compact`),[i,a]=(0,z.useState)(!1),s=(0,z.useRef)(null),c=P(`blocks`,10),l=P(`tribes`,10),u=P(`allocation`,10),d=P(`brics`,10),{filterList:f,filterListOpened:p,clearAll:h}=oe({filters:e,options:{blocks:c,tribes:l,allocation:u,brics:d},updateFilters:(e,n)=>t({[e]:n}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},switcher:{label:`Чекбокс`,clearedValue:!1},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},brics:{label:`Брикс`,clearedValue:[]}},order:[`switcher`]}),_=(0,z.useMemo)(()=>[{id:`segments`,element:(0,B.jsx)(ee,{hasBackground:!0,size:`xs`,style:{marginRight:`8px`},children:[,,,].fill(0).map((e,t)=>(0,B.jsx)(E.SegmentItem,{view:`secondary`,value:`item_${t}`,label:`Сегмент ${t+1}`},`item:${t}`))})},{id:`search`,element:(0,B.jsx)(E.TextFieldSearch,{value:e.searchedV,onChange:e=>t({searchedV:e.target.value}),autoComplete:`off`,placeholder:`Поиск`,style:{marginRight:`8px`}})},{id:`switcher`,element:(0,B.jsx)(E.SwitcherFilter,{checked:e.switcher,label:`Активные`,onChange:e=>t({switcher:e.target.checked})})},{id:`allocation`,element:(0,B.jsx)(S,{size:`s`,placeholder:`Allocation`,value:e.allocation,onChange:e=>t({allocation:e}),items:u,listMaxHeight:`350px`,portal:s,zIndex:`9001`})}],[e.searchedV,e.switcher,e.allocation,u]),v=(0,z.useMemo)(()=>[{id:`blocks`,element:(0,B.jsx)(E.TooltipList,{groupLabel:`Блок`,fullWidth:!0,items:e.blocks.map(e=>c.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.blocks.length>0?`hover`:`none`,mouseEnterDelay:750,frame:s,children:(0,B.jsx)(`div`,{style:{width:`100%`},children:(0,B.jsx)(S,{isTargetAmount:!0,size:`s`,multiple:!0,value:e.blocks,onChange:e=>t({blocks:e}),items:c,listMaxHeight:`350px`,portal:s,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Blocks`}},{id:`tribes`,element:(0,B.jsx)(E.TooltipList,{groupLabel:`Трайб`,fullWidth:!0,items:e.tribes.map(e=>l.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.tribes.length>0?`hover`:`none`,mouseEnterDelay:750,frame:s,children:(0,B.jsx)(`div`,{style:{width:`100%`},children:(0,B.jsx)(S,{isTargetAmount:!0,size:`s`,multiple:!0,value:e.tribes,onChange:e=>t({tribes:e}),items:l,listMaxHeight:`350px`,portal:s,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Tribes`}},{id:`brics`,element:(0,B.jsx)(E.TooltipList,{groupLabel:`Брикс`,fullWidth:!0,items:e.brics.map(e=>d.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.brics.length>0?`hover`:`none`,mouseEnterDelay:750,frame:s,children:(0,B.jsx)(`div`,{style:{width:`100%`},children:(0,B.jsx)(S,{isTargetAmount:!0,size:`s`,multiple:!0,value:e.brics,onChange:e=>t({brics:e}),items:d,listMaxHeight:`350px`,portal:s,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Brics`}}],[e.blocks,e.tribes,e.brics,d,c,l]),y=v.some(t=>t.id===`blocks`?e.blocks.length>0:t.id===`tribes`?e.tribes.length>0:t.id===`brics`&&e.brics.length>0),b=(0,z.useMemo)(()=>[{value:`action1`,label:`Действие 1`},{value:`action2`,label:`Действие 2`}],[]),x=(0,z.useCallback)(()=>(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(E.DotsIconButton,{dropdownProps:{items:b},iconOrientation:`vertical`}),(0,B.jsx)(g,{size:`s`,view:`secondary`,children:`Согласовать`}),(0,B.jsx)(g,{size:`s`,view:`accent`,children:`Создать`})]}),[b]);return(0,B.jsxs)(o,{defaultSelected:[`item_0`],children:[(0,B.jsxs)(`div`,{role:`group`,"aria-label":`Режим чипов`,style:{display:`flex`,alignItems:`center`,gap:8,marginBottom:12},children:[(0,B.jsx)(m,{children:`Режим чипов`}),[`legacy`,`compact`].map(e=>(0,B.jsx)(g,{size:`xs`,view:n===e?`accent`:`secondary`,"aria-pressed":n===e,onClick:()=>r(e),text:e},e))]}),(0,B.jsx)(E,{mainBlock:(0,B.jsxs)(B.Fragment,{children:[_.map(e=>(0,B.jsx)(`div`,{children:e.element},e.id)),(0,B.jsx)(E.FilterPopover,{popoverProps:{ref:s},state:[i,a],title:`Дополнительные фильтры`,subtitle:`Фильтры с множественным выбором`,redSquare:y,content:(0,B.jsx)(B.Fragment,{children:v.map(e=>(0,B.jsxs)(`div`,{style:{width:`100%`,marginBottom:`16px`},children:[(0,B.jsx)(m,{style:{marginBottom:`8px`},children:e?.metadata?.labelInPopoverFilter}),e.element]},e.id))})})]}),listOfFilters:(0,B.jsx)(E.ListOfFilters,{chipPresentation:n,clearAll:h,opened:p,items:f}),activeButtonsBlock:x()}),(0,B.jsx)(he,{})]})}},J=O({code:`import { Button, FiltersActions } from '@daisforge/ui';
import type { DropdownItemOption, FiltersActionsProps } from '@daisforge/ui';

// Подключите EventBusProvider в корне приложения. Кнопка появится, когда
// сервис вернёт exists: true для указанного contentId.
export function Example({
  compact,
  dropdownItems,
  ...filtersActionsProps
}: FiltersActionsProps & {
  compact?: boolean;
  dropdownItems: DropdownItemOption[];
}) {
  return (
    <FiltersActions
      {...filtersActionsProps}
      activeButtonsBlock={
        <>
          <FiltersActions.UsefulKnowledgeButton
            contentId="my-tasks-list"
            compact={compact}
            marginRight={8}
          />
          <FiltersActions.DotsIconButton
            dropdownProps={{ items: dropdownItems }}
            iconOrientation="vertical"
          />
          <Button size="s" view="accent">
            Создать
          </Button>
        </>
      }
    />
  );
}`,previewSource:`shown`},`all`),Y={name:`FiltersActions с кнопкой «Полезно знать»`,decorators:[(e,{args:t})=>{let{compact:n}=A();return(0,B.jsx)(me,{children:(0,B.jsx)(e,{args:{...t,activeButtonsBlock:(0,B.jsx)(E.UsefulKnowledgeButton,{contentId:pe,compact:n,marginRight:8})}})})}],render:K.render,parameters:{...`parameters`in J?J.parameters:{},showAdaptiveDemoExtras:!1},play:({canvasElement:e})=>fe({canvasElement:e},`Создать`)},Ae=`import { useState } from 'react';
import { FiltersActions } from '@daisforge/ui';

// Если EventBusProvider не подключён или сервис вернул exists: false,
// кнопка скрыта и блок действий не занимает места.
`,X={name:`FiltersActions без доступного контента`,...O({type:`code`,preCode:Ae}),decorators:[e=>(0,B.jsx)(me,{children:(0,B.jsx)(e,{})})],render:function(){let[e,t]=(0,z.useState)();return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(E,{mainBlock:(0,B.jsx)(`span`,{children:`Панель фильтров`}),activeButtonsBlock:(0,B.jsx)(E.UsefulKnowledgeButton,{contentId:`unavailable-content`,compact:!0,marginRight:8}),onResize:e=>t(e.buttonsBlockWidth)}),(0,B.jsx)(`output`,{"aria-label":`Ширина блока действий`,children:e})]})},play:async({canvasElement:e})=>{let t=W(e);await U(()=>V(t.getByLabelText(`Ширина блока действий`)).toHaveTextContent(/^0$/u)),await V(t.queryByRole(`button`,{name:`Полезно знать`})).not.toBeInTheDocument()}},Z={name:`FiltersActions с кастомным таргетом Popover`,...O({previewSource:`shown`,preCode:`
    import {
      FiltersActions,
      IconButton,
      Combobox,
      BodyS,
    } from '@daisforge/ui';
    import { IconSettingsFilter } from '@daisforge/ui/icons';
    import React, { useRef, useState } from 'react';

    ${D(`packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx`,`CustomTargetFiltersExample`)}
        `}),render:()=>(0,B.jsx)(Se,{})},je=`600px !important`,Q=[`Активный фильтр номер один`,`Активный фильтр номер два`,`Активный фильтр номер три`,`Активный фильтр номер четыре`,`Активный фильтр номер пять`,`Активный фильтр номер шесть`],$={name:`Список применённых фильтров: стрелки-скролл появляются сами при переполнении`,parameters:{screenshot:{skip:!0,skipReason:`Автопрокрутка меняется во времени; итоговое состояние проверяется в play`}},render:()=>(0,B.jsx)(we,{}),play:async({canvasElement:e})=>{let t=W(e),n=()=>t.queryByLabelText(`Следующий таб`);await U(()=>{if(n())throw Error(`Стрелка «Следующий таб» не должна быть видна без активных фильтров`)}),await H.click(t.getByTestId(`arrows-test-toggle-filter-0`)),await H.click(t.getByTestId(`arrows-test-toggle-filter-1`)),await H.click(t.getByTestId(`arrows-test-toggle-filter-2`)),await H.click(t.getByTestId(`arrows-test-toggle-filter-3`)),await H.click(t.getByTestId(`arrows-test-toggle-filter-4`)),await H.click(t.getByTestId(`arrows-test-toggle-filter-5`)),await U(()=>{if(!n())throw Error(`Стрелка «Следующий таб» не появилась сама после переполнения списка чипов активных фильтров`)},{timeout:3e3});let r=t.getByRole(`button`,{name:`Сбросить фильтр «Активный фильтр номер шесть»`}),i=r.closest(`.${C.chip}`),a=r.closest(`.tabs-clip-scroll`);if(!i||!a)throw Error(`Не найдена прокручиваемая область компактных чипов`);let o=()=>a.scrollLeft+a.clientWidth>=a.scrollWidth-1;for(let e=0;e<Q.length;e+=1){let e=n();if(!e||o())break;let t=a.scrollLeft;await H.click(e),await U(()=>V(a.scrollLeft).toBeGreaterThan(t))}await U(()=>{V(n()).not.toBeInTheDocument();let e=a.getBoundingClientRect(),t=i.getBoundingClientRect();V(t.left).toBeGreaterThanOrEqual(e.left-1),V(t.right).toBeLessThanOrEqual(e.right+1)});let s=a.scrollLeft;await H.click(t.getByRole(`button`,{name:`Предыдущий таб`})),await U(()=>V(a.scrollLeft).toBeLessThan(s)),await H.click(t.getByTestId(`arrows-test-toggle-filter-2`)),await H.click(t.getByTestId(`arrows-test-toggle-filter-3`)),await H.click(t.getByTestId(`arrows-test-toggle-filter-4`)),await H.click(t.getByTestId(`arrows-test-toggle-filter-5`)),await U(()=>{if(n())throw Error(`Стрелка «Следующий таб» осталась видна, хотя переполнения списка чипов больше нет`)},{timeout:3e3})}},Me=[`FilterActionsStory`,`SimpleFiltersActionsStory`,`WithUsefulKnowledge`,`WithUnavailableKnowledge`,`CustomTargetFiltersActionsStory`,`ScrollArrowsAppearWithoutManualScrollStory`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'FiltersActions с адаптивностью',
  parameters: {
    docs: {
      description: {
        story: 'Измените ширину панели. Фильтры, которым не хватает места, перейдут в «Ещё фильтры».'
      },
      source: storySourceDoc({
        type: 'code',
        preCode: adaptivePreCode,
        mcpCode: adaptiveFiltersCode
      }, 'lastLevel')
    }
  },
  render: ({
    activeButtonsBlock
  }: FiltersActionsProps, context?: {
    parameters: Record<string, unknown>;
  }) => {
    const showDemoExtras = context?.parameters?.showAdaptiveDemoExtras !== false;
    const [filters, updateFilters] = useReducer(filtersReducer, DEFAULT_FILTERS);
    const [dimensions, setDimensions] = useState<FiltersActionsResizeDimensions>({
      containerWidth: 0,
      mainBlockWidth: 0,
      buttonsBlockWidth: 0,
      availableMainBlockWidth: 0
    });
    const stateAndSetterPopoverFilterOpened = useState(false);
    const [searchQueryInPopover, setSearchQueryInPopover] = useState('');
    const debouncedSearchQueryInPopover = useDebouncedValue(searchQueryInPopover, 300);

    /**
     * Реф контейнера поповера с фильтрами. Нужен для того, чтобы тултип и выпадающие списки
     * Combobox, которые будут отображаться в popover могли получить контейнер, где им отрисовываться
     */
    const popoverRef = useRef<HTMLDivElement>(null);

    // Опции для combobox'ов
    const blocksOptions = useFetch('blocks', 10);
    const tribesOptions = useFetch('tribes', 10);
    const allocationOptions = useFetch('allocation', 10);
    const bricsOptions = useFetch('brics', 10);

    // Обработчик Resize блока фильтров
    const handleResize = useCallback((newDimensions: FiltersActionsResizeDimensions) => {
      setDimensions(newDimensions);
    }, [setDimensions]);

    // Работа с фильтрами
    const {
      filterList,
      filterListOpened,
      clearAll
    } = useFiltersList({
      filters,
      options: {
        blocks: blocksOptions,
        tribes: tribesOptions,
        allocation: allocationOptions,
        brics: bricsOptions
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
        switcher: {
          label: 'Чекбокс',
          clearedValue: false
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
        brics: {
          label: 'Брикс',
          clearedValue: []
        }
      },
      order: ['switcher'] // Первым отображаются switch кнопки
    });

    // Массив элементов левой части
    const allLeftItems: FilterItem[] = useMemo(() => [
    // 1. Сегменты
    {
      id: 'segments',
      element: <SegmentGroup hasBackground size="xs" style={{
        marginRight: '8px'
      }}>
              {Array(3).fill(0).map((_, i) => <FiltersActions.SegmentItem view="secondary" key={\`item:\${i}\`} value={\`item_\${i}\`} label={\`Сегмент\${i + 1}\`} />)}
            </SegmentGroup>
    },
    // 2. Поиск
    {
      id: 'search',
      element: <TextFieldSearch value={filters.searchedV} onChange={e => updateFilters({
        searchedV: e.target.value
      })} autoComplete="off" style={{
        marginRight: '8px'
      }} />
    },
    // 3. Чекбокс/Switcher
    {
      id: 'switcher',
      element: <FiltersActions.SwitcherFilter checked={filters.switcher} label="Активные" onChange={e => updateFilters({
        switcher: e.target.checked
      })} />,
      metadata: {
        // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
        labelForSearchingInPopover: 'switcher'
      }
    },
    // 4. Combobox 1 (множественный выбор)
    {
      id: 'blocks',
      element: <FiltersActions.TooltipList groupLabel="Блок" fullWidth items={filters.blocks.map(item => {
        const option = blocksOptions.find(opt => opt.value === item);
        return option?.label;
      }).filter((label): label is string => Boolean(label))} trigger={filters.blocks.length > 0 ? 'hover' : 'none'} mouseEnterDelay={750} frame={popoverRef} // Важно
      >
              <div style={{
          width: '100%'
        }}>
                <Combobox placeholder="Placeholder" isTargetAmount size="s" multiple value={filters.blocks} onChange={v => updateFilters({
            blocks: v
          })} items={blocksOptions} listMaxHeight="350px" portal={popoverRef} // Важно
          zIndex="9001" // Важно
          />
              </div>
            </FiltersActions.TooltipList>,
      metadata: {
        // Можно использовать для заголовков фильтров в Popover
        labelInPopoverFilter: 'Blocks',
        // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
        labelForSearchingInPopover: 'blocks'
      }
    },
    // 5. Combobox 2 (множественный выбор)
    {
      id: 'tribes',
      element: <FiltersActions.TooltipList groupLabel="Трайб" fullWidth items={filters.tribes.map(item => {
        const option = tribesOptions.find(opt => opt.value === item);
        return option?.label;
      }).filter((label): label is string => Boolean(label))} trigger={filters.tribes.length > 0 ? 'hover' : 'none'} mouseEnterDelay={750} frame={popoverRef} // Важно
      >
              {/* Важно делать обертку для регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div style={{
          width: '100%'
        }}>
                <Combobox placeholder="Placeholder" isTargetAmount size="s" multiple value={filters.tribes} onChange={v => updateFilters({
            tribes: v
          })} items={tribesOptions} listMaxHeight="350px" portal={popoverRef} // Важно
          zIndex="9001" // Важно
          />
              </div>
            </FiltersActions.TooltipList>,
      // Можно использовать для заголовков фильтров в Popover
      metadata: {
        labelInPopoverFilter: 'Tribes',
        // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
        labelForSearchingInPopover: 'tribes'
      }
    },
    // 6. Combobox 3 (одиночный выбор)
    {
      id: 'allocation',
      element: <Combobox placeholder="Placeholder" size="s" value={filters.allocation} onChange={v => updateFilters({
        allocation: v
      })} items={allocationOptions} listMaxHeight="350px" portal={popoverRef} zIndex="9001" />,
      // Можно использовать для заголовков фильтров в Popover
      metadata: {
        labelInPopoverFilter: 'Allocation',
        // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
        labelForSearchingInPopover: 'allocation'
      }
    },
    // 5. Combobox 4 (множественный выбор)
    {
      id: 'brics',
      element: <FiltersActions.TooltipList groupLabel="Брикс" fullWidth items={filters.brics.map(item => {
        const option = bricsOptions.find(opt => opt.value === item);
        return option?.label;
      }).filter((label): label is string => Boolean(label))} trigger={filters.brics.length > 0 ? 'hover' : 'none'} mouseEnterDelay={750} frame={popoverRef} // Важно
      >
              {/* Важно делать обертку дл регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div style={{
          width: '100%'
        }}>
                <Combobox placeholder="Placeholder" isTargetAmount size="s" multiple value={filters.brics} onChange={v => updateFilters({
            brics: v
          })} items={bricsOptions} listMaxHeight="350px" portal={popoverRef} // Важно
          zIndex="9001" // Важно
          />
              </div>
            </FiltersActions.TooltipList>,
      // Можно использовать для заголовков фильтров в Popover
      metadata: {
        labelInPopoverFilter: 'Brics',
        // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
        labelForSearchingInPopover: 'brics'
      }
    }], [filters.searchedV, filters.switcher, filters.blocks, filters.tribes, filters.allocation, filters.brics, bricsOptions, blocksOptions, tribesOptions, allocationOptions]);

    // Конфигурация брейкпоинтов для адаптивности
    const breakpointsConfig: Record<number, AdaptiveFiltersBreakpointConfig> = useMemo(() => ({
      // >= 1754px: Все элементы видны
      1754: {
        visible: ['segments', 'search', 'switcher', 'blocks', 'tribes', 'allocation'],
        inOverlay: ['brics'],
        modifications: {
          segments: {
            width: 'auto'
          },
          search: SEARCH_MODIFICATION,
          blocks: COMBOBOX_MODIFICATION,
          tribes: COMBOBOX_MODIFICATION,
          allocation: COMBOBOX_MODIFICATION
        },
        customActions: {
          secondaryButtonVisible: true
        }
      },
      // >= 1578px: allocation в popup
      1578: {
        visible: ['segments', 'search', 'switcher', 'blocks', 'tribes'],
        inOverlay: ['brics', 'allocation'],
        modifications: {
          segments: {
            width: 'auto'
          },
          search: SEARCH_MODIFICATION,
          blocks: COMBOBOX_MODIFICATION,
          tribes: COMBOBOX_MODIFICATION,
          allocation: COMBOBOX_MODIFICATION
        },
        customActions: {
          secondaryButtonVisible: true
        }
      },
      // >= 1486px: tribes в popup
      1486: {
        visible: ['segments', 'search', 'switcher', 'blocks'],
        inOverlay: ['tribes', 'allocation', 'brics'],
        modifications: {
          segments: {
            width: 'auto'
          },
          search: SEARCH_MODIFICATION,
          blocks: COMBOBOX_MODIFICATION,
          tribes: COMBOBOX_MODIFICATION,
          allocation: COMBOBOX_MODIFICATION
        },
        customActions: {
          secondaryButtonVisible: true
        }
      },
      // >= 1260px: blocks в popup
      1260: {
        visible: ['segments', 'search', 'switcher'],
        inOverlay: ['blocks', 'tribes', 'allocation', 'brics'],
        // ← blocks в popup
        modifications: {
          segments: {
            width: 'auto'
          },
          search: SEARCH_MODIFICATION,
          blocks: COMBOBOX_MODIFICATION,
          tribes: COMBOBOX_MODIFICATION,
          allocation: COMBOBOX_MODIFICATION
        },
        customActions: {
          secondaryButtonVisible: true
        }
      },
      // >= 1068px: switcher в popup
      1068: {
        visible: ['segments', 'search'],
        inOverlay: ['switcher', 'blocks', 'tribes', 'allocation', 'brics'],
        // ← switcher в popup
        modifications: {
          segments: {
            width: 'auto'
          },
          search: SEARCH_MODIFICATION,
          blocks: COMBOBOX_MODIFICATION,
          tribes: COMBOBOX_MODIFICATION,
          allocation: COMBOBOX_MODIFICATION
        },
        customActions: {
          secondaryButtonVisible: true
        }
      },
      // >= 960px: поиск и сегменты остаются в основной панели
      960: {
        visible: ['segments', 'search'],
        inOverlay: ['switcher', 'blocks', 'allocation', 'tribes', 'brics'],
        modifications: {
          segments: {
            width: 'auto'
          },
          search: SEARCH_MODIFICATION,
          blocks: COMBOBOX_MODIFICATION,
          tribes: COMBOBOX_MODIFICATION,
          allocation: COMBOBOX_MODIFICATION
        },
        customActions: {
          secondaryButtonVisible: true
        }
      },
      // < 960px: второстепенная кнопка переносится в dropdown
      0: {
        visible: ['segments', 'search'],
        inOverlay: ['switcher', 'blocks', 'tribes', 'allocation', 'brics'],
        modifications: {
          segments: {
            width: 'auto'
          },
          search: SEARCH_MODIFICATION,
          blocks: COMBOBOX_MODIFICATION,
          tribes: COMBOBOX_MODIFICATION,
          allocation: COMBOBOX_MODIFICATION
        },
        customActions: {
          secondaryButtonVisible: false
        }
      }
    }), []);

    // Адаптивность
    const {
      visibleItems,
      overlayItems,
      modifications,
      customActions,
      getItemStyle,
      hasActiveFilters
    } = useAdaptiveFilters({
      items: allLeftItems,
      width: dimensions.availableMainBlockWidth,
      breakpoints: breakpointsConfig
    });

    // Проверяем активные фильтры в popup
    const hasActiveFilterInPopover = hasActiveFilters(overlayItems, filters);

    // Определяем видимость второстепенной кнопки
    const secondaryButtonVisible = customActions.secondaryButtonVisible ?? true;
    // Фильтрация элементов по поиску в Popover
    const filteredOverlayItems = useMemo(() => {
      if (!debouncedSearchQueryInPopover.trim()) return overlayItems;
      const query = debouncedSearchQueryInPopover.toLowerCase();
      return overlayItems.filter(item => item?.metadata?.labelForSearchingInPopover?.toLowerCase()?.includes(query));
    }, [overlayItems, debouncedSearchQueryInPopover]);

    // Элементы для dropdown (блок справа)
    const dropdownItems = useMemo(() => {
      const items = [{
        value: 'action1',
        label: 'Действие 1'
      }, {
        value: 'action2',
        label: 'Действие 2'
      }];

      // Если второстепенная кнопка скрыта - добавляем в dropdown
      if (showDemoExtras && !secondaryButtonVisible) {
        items.push({
          value: 'secondary',
          label: 'Согласовать (второстепенное)'
        });
      }
      return items;
    }, [secondaryButtonVisible, showDemoExtras]);
    const renderActiveButtonsBlock = useCallback(() => <>
          {/* Кнопка с троеточием */}
          <FiltersActions.DotsIconButton dropdownProps={{
        items: dropdownItems
      }} iconOrientation="vertical" />

          {/* Второстепенная кнопка (скрывается при < 600px) */}
          {showDemoExtras && secondaryButtonVisible && <Button size="s" view="secondary">
              Согласовать
            </Button>}

          {/* Целевая кнопка - всегда видна */}
          <Button size="s" view="accent">
            Создать
          </Button>
        </>, [secondaryButtonVisible, showDemoExtras, dropdownItems]);
    return <SegmentProvider defaultSelected={['item_0']}>
        {showDemoExtras && <div style={{
        marginBottom: 16,
        padding: 12,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        fontFamily: 'monospace',
        fontSize: '12px',
        minHeight: '146px'
      }}>
            <div>
              <strong>📐 Размеры:</strong>
            </div>
            <div>
              Available width: {Math.round(dimensions.availableMainBlockWidth)}
              px
            </div>
            <div style={{
          marginTop: 8
        }}>
              <strong>✅ Видимые:</strong>{' '}
              {visibleItems.map(i => i.id).join(', ')}
            </div>
            {overlayItems.length > 0 && <div style={{
          color: 'orange'
        }}>
                <strong>📤 В popover:</strong>{' '}
                {overlayItems.map(i => i.id).join(', ')}
                {hasActiveFilterInPopover && ' 🔴'}
              </div>}
            <div style={{
          marginTop: 8
        }}>
              <div style={{
            color: secondaryButtonVisible ? 'green' : 'red'
          }}>
                🔘 Второстепенная кнопка "Согласовать" в правой части:{' '}
                {secondaryButtonVisible ? 'Видна' : 'В dropdown'}
              </div>
            </div>
          </div>}

        <FiltersActions containerProps={{
        $css: {
          maxWidth: 'calc(100vw - 32px)'
        }
      }} onResize={handleResize} mainBlock={<>
              {visibleItems.map(item => {
          const itemMods = modifications[item.id];
          const style = getItemStyle(itemMods, dimensions.availableMainBlockWidth);
          return <div key={item.id} style={{
            ...style
          }}>
                    {item.element}
                  </div>;
        })}

              {/* Popover с фильтрами - кнопка фильтров встроена внутрь */}
              <FiltersActions.FiltersButtonWithPopover popoverProps={{
          // Передаем ref, чтобы Tooltip и Combobox, которые будут в Popover, передать frame и portal
          ref: popoverRef
        }} state={stateAndSetterPopoverFilterOpened} title="Ещё фильтры" subtitle="Какой-то сабтайтл, если нужен." redSquare={hasActiveFilterInPopover} searchable searchValue={searchQueryInPopover} onSearchChange={setSearchQueryInPopover} content={<>
                    {filteredOverlayItems.map(item => <div key={item.id} style={{
            width: '100%'
          }}>
                        {item?.metadata?.labelInPopoverFilter && <BodyS style={{
              marginBottom: '8px'
            }}>
                            {item?.metadata?.labelInPopoverFilter}
                          </BodyS>}
                        {item.element}
                      </div>)}
                  </>} emptySearchContent={filteredOverlayItems.length === 0 && searchQueryInPopover ? <div>По запросу ничего не найдено</div> : null} />
            </>} listOfFilters={<FiltersActions.ListOfFilters chipPresentation="compact" clearAll={clearAll} opened={filterListOpened} items={filterList} />} activeButtonsBlock={<>
              {activeButtonsBlock}
              {renderActiveButtonsBlock()}
            </>} />
        <SegmentContentWrapper />
      </SegmentProvider>;
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'FiltersActions без адаптивности',
  parameters: {
    docs: {
      description: {
        story: 'Основные фильтры всегда видны, а три фильтра с множественным выбором открываются в Popover. Переключите режим чипов, чтобы сравнить compact и legacy.'
      },
      source: storySourceDoc({
        type: 'code',
        preCode: panelPreCode,
        mcpCode: simpleFiltersCode
      }, 'lastLevel')
    }
  },
  render: () => {
    const [filters, updateFilters] = useReducer(filtersReducer, DEFAULT_FILTERS);
    const [chipPresentation, setChipPresentation] = useState<'legacy' | 'compact'>('compact');
    const [popupFilterOpened, setPopupFilterOpened] = useState(false);

    /**
     * Реф контейнера Popover с фильтрами. Нужен для того, чтобы тултип и выпадающие списки
     * Combobox, которые будут отображаться в popover могли получить контейнер, где им отрисовываться
     */
    const popoverRef = useRef<HTMLDivElement>(null);

    // Опции для combobox'ов
    const blocksOptions = useFetch('blocks', 10);
    const tribesOptions = useFetch('tribes', 10);
    const allocationOptions = useFetch('allocation', 10);
    const bricsOptions = useFetch('brics', 10);

    // Работа с фильтрами
    const {
      filterList,
      filterListOpened,
      clearAll
    } = useFiltersList({
      filters,
      options: {
        blocks: blocksOptions,
        tribes: tribesOptions,
        allocation: allocationOptions,
        brics: bricsOptions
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
        switcher: {
          label: 'Чекбокс',
          clearedValue: false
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
        brics: {
          label: 'Брикс',
          clearedValue: []
        }
      },
      order: ['switcher'] // Первым отображаются switch кнопки
    });

    // Элементы, которые будут видны статически
    const visibleItems = useMemo(() => [
    // 1. Сегменты
    {
      id: 'segments',
      element: <SegmentGroup hasBackground size="xs" style={{
        marginRight: '8px'
      }}>
              {Array(3).fill(0).map((_, i) => <FiltersActions.SegmentItem view="secondary" key={\`item:\${i}\`} value={\`item_\${i}\`} label={\`Сегмент \${i + 1}\`} />)}
            </SegmentGroup>
    },
    // 2. Поиск
    {
      id: 'search',
      element: <FiltersActions.TextFieldSearch value={filters.searchedV} onChange={e => updateFilters({
        searchedV: e.target.value
      })} autoComplete="off" placeholder="Поиск" style={{
        marginRight: '8px'
      }} />
    },
    // 3. Чекбокс/Switcher
    {
      id: 'switcher',
      element: <FiltersActions.SwitcherFilter checked={filters.switcher} label="Активные" onChange={e => updateFilters({
        switcher: e.target.checked
      })} />
    },
    // 4. Combobox 3 (одиночный выбор)
    {
      id: 'allocation',
      element: <Combobox size="s" placeholder="Allocation" value={filters.allocation} onChange={v => updateFilters({
        allocation: v
      })} items={allocationOptions} listMaxHeight="350px" portal={popoverRef} zIndex="9001" />
    }], [filters.searchedV, filters.switcher, filters.allocation, allocationOptions]);

    // Элементы, которые будут в Popover (последние 3 чекбокса)
    const popoverItems = useMemo(() => [
    // 1. Combobox 1 (множественный выбор) - blocks
    {
      id: 'blocks',
      element: <FiltersActions.TooltipList groupLabel="Блок" fullWidth items={filters.blocks.map(item => {
        const option = blocksOptions.find(opt => opt.value === item);
        return option?.label;
      }).filter((label): label is string => Boolean(label))} trigger={filters.blocks.length > 0 ? 'hover' : 'none'} mouseEnterDelay={750} frame={popoverRef} // Важно
      >
              {/* Важно делать обертку дл регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div style={{
          width: '100%'
        }}>
                <Combobox isTargetAmount size="s" multiple value={filters.blocks} onChange={v => updateFilters({
            blocks: v
          })} items={blocksOptions} listMaxHeight="350px" portal={popoverRef} // Важно
          zIndex="9001" // Важно
          />
              </div>
            </FiltersActions.TooltipList>,
      metadata: {
        labelInPopoverFilter: 'Blocks'
      }
    },
    // 2. Combobox 2 (множественный выбор) - tribes
    {
      id: 'tribes',
      element: <FiltersActions.TooltipList groupLabel="Трайб" fullWidth items={filters.tribes.map(item => {
        const option = tribesOptions.find(opt => opt.value === item);
        return option?.label;
      }).filter((label): label is string => Boolean(label))} trigger={filters.tribes.length > 0 ? 'hover' : 'none'} mouseEnterDelay={750} frame={popoverRef} // Важно
      >
              {/* Важно делать обертку дл регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div style={{
          width: '100%'
        }}>
                <Combobox isTargetAmount size="s" multiple value={filters.tribes} onChange={v => updateFilters({
            tribes: v
          })} items={tribesOptions} listMaxHeight="350px" portal={popoverRef} // Важно
          zIndex="9001" // Важно
          />
              </div>
            </FiltersActions.TooltipList>,
      metadata: {
        labelInPopoverFilter: 'Tribes'
      }
    },
    // 3. Combobox 4 (множественный выбор) - brics
    {
      id: 'brics',
      element: <FiltersActions.TooltipList groupLabel="Брикс" fullWidth items={filters.brics.map(item => {
        const option = bricsOptions.find(opt => opt.value === item);
        return option?.label;
      }).filter((label): label is string => Boolean(label))} trigger={filters.brics.length > 0 ? 'hover' : 'none'} mouseEnterDelay={750} frame={popoverRef} // Важно
      >
              {/* Важно делать обертку дл регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div style={{
          width: '100%'
        }}>
                <Combobox isTargetAmount size="s" multiple value={filters.brics} onChange={v => updateFilters({
            brics: v
          })} items={bricsOptions} listMaxHeight="350px" portal={popoverRef} // Важно
          zIndex="9001" // Важно
          />
              </div>
            </FiltersActions.TooltipList>,
      metadata: {
        labelInPopoverFilter: 'Brics'
      }
    }], [filters.blocks, filters.tribes, filters.brics, bricsOptions, blocksOptions, tribesOptions]);

    // Проверяем активные фильтры в popover
    const hasActiveFilterInPopover = popoverItems.some(item => {
      if (item.id === 'blocks') return filters.blocks.length > 0;
      if (item.id === 'tribes') return filters.tribes.length > 0;
      if (item.id === 'brics') return filters.brics.length > 0;
      return false;
    });

    // Элементы для dropdown (блок справа)
    const dropdownItems = useMemo(() => [{
      value: 'action1',
      label: 'Действие 1'
    }, {
      value: 'action2',
      label: 'Действие 2'
    }], []);
    const renderActiveButtonsBlock = useCallback(() => <>
          {/* Кнопка с троеточием */}
          <FiltersActions.DotsIconButton dropdownProps={{
        items: dropdownItems
      }} iconOrientation="vertical" />

          {/* Второстепенная кнопка */}
          <Button size="s" view="secondary">
            Согласовать
          </Button>

          {/* Целевая кнопка */}
          <Button size="s" view="accent">
            Создать
          </Button>
        </>, [dropdownItems]);
    return <SegmentProvider defaultSelected={['item_0']}>
        <div role="group" aria-label="Режим чипов" style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12
      }}>
          <BodyS>Режим чипов</BodyS>
          {(['legacy', 'compact'] as const).map(mode => <Button key={mode} size="xs" view={chipPresentation === mode ? 'accent' : 'secondary'} aria-pressed={chipPresentation === mode} onClick={() => setChipPresentation(mode)} text={mode} />)}
        </div>
        <FiltersActions mainBlock={<>
              {/* Видимые элементы */}
              {visibleItems.map(item => <div key={item.id}>{item.element}</div>)}

              {/* Popover с фильтрами */}
              <FiltersActions.FilterPopover popoverProps={{
          // Передаем ref, чтобы Tooltip и Combobox, которые будут в Popover, передать frame и portal
          ref: popoverRef
        }} state={[popupFilterOpened, setPopupFilterOpened]} title="Дополнительные фильтры" subtitle="Фильтры с множественным выбором" redSquare={hasActiveFilterInPopover} content={<>
                    {popoverItems.map(item => <div key={item.id} style={{
            width: '100%',
            marginBottom: '16px'
          }}>
                        <BodyS style={{
              marginBottom: '8px'
            }}>
                          {item?.metadata?.labelInPopoverFilter}
                        </BodyS>
                        {item.element}
                      </div>)}
                  </>} />
            </>} listOfFilters={<FiltersActions.ListOfFilters chipPresentation={chipPresentation} clearAll={clearAll} opened={filterListOpened} items={filterList} />} activeButtonsBlock={renderActiveButtonsBlock()} />
        <SegmentContentWrapper />
      </SegmentProvider>;
  }
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'FiltersActions с кнопкой «Полезно знать»',
  decorators: [(Story, {
    args
  }) => {
    const {
      compact
    } = useKnowledgeStoryLayout();
    return <DemoKnowledgeProvider>
          <Story args={{
        ...args,
        activeButtonsBlock: <FiltersActions.UsefulKnowledgeButton contentId={demoKnowledgeContentId} compact={compact} marginRight={8} />
      }} />
        </DemoKnowledgeProvider>;
  }],
  render: FilterActionsStory.render,
  parameters: {
    ...('parameters' in knowledgeSource ? knowledgeSource.parameters : {}),
    showAdaptiveDemoExtras: false
  },
  play: ({
    canvasElement
  }) => checkKnowledgeActionOrder({
    canvasElement
  }, 'Создать')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'FiltersActions без доступного контента',
  ...storySourceDoc({
    type: 'code',
    preCode: unavailableKnowledgePreCode
  }),
  decorators: [Story => <DemoKnowledgeProvider>
        <Story />
      </DemoKnowledgeProvider>],
  render: function UnavailableKnowledgeExample() {
    const [buttonsBlockWidth, setButtonsBlockWidth] = useState<number>();
    return <>
        <FiltersActions mainBlock={<span>Панель фильтров</span>} activeButtonsBlock={<FiltersActions.UsefulKnowledgeButton contentId="unavailable-content" compact marginRight={8} />} onResize={dimensions => setButtonsBlockWidth(dimensions.buttonsBlockWidth)} />
        <output aria-label="Ширина блока действий">{buttonsBlockWidth}</output>
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByLabelText('Ширина блока действий')).toHaveTextContent(/^0$/u));
    await expect(canvas.queryByRole('button', {
      name: 'Полезно знать'
    })).not.toBeInTheDocument();
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'FiltersActions с кастомным таргетом Popover',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
    import {
      FiltersActions,
      IconButton,
      Combobox,
      BodyS,
    } from '@daisforge/ui';
    import { IconSettingsFilter } from '@daisforge/ui/icons';
    import React, { useRef, useState } from 'react';

    \${getFuncAsString('packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx', 'CustomTargetFiltersExample')}
        \`
  }),
  render: () => <CustomTargetFiltersExample />
}`,...Z.parameters?.docs?.source},description:{story:"Пример замены кнопки-таргета Popover собственным элементом через `renderTarget`.\nВместо дефолтной кнопки «Ещё фильтры» рендерится своя IconButton, при этом\nоткрытие Popover и красная точка-индикатор продолжают работать.\n#####ℹ️ Для просмотра примера нажми `Show code`.",...Z.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Список применённых фильтров: стрелки-скролл появляются сами при переполнении',
  parameters: {
    screenshot: {
      skip: true,
      skipReason: 'Автопрокрутка меняется во времени; итоговое состояние проверяется в play'
    }
  },
  render: () => <ScrollArrowsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const getNextArrow = () => canvas.queryByLabelText('Следующий таб');

    // 1. Без активных фильтров стрелок нет
    await waitFor(() => {
      if (getNextArrow()) {
        throw new Error('Стрелка «Следующий таб» не должна быть видна без активных фильтров');
      }
    });

    // 2. Активируем несколько фильтров - список чипов переполняется.
    // Стрелка должна появиться САМА, без имитации скролла пользователем
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-0'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-1'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-2'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-3'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-4'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-5'));
    await waitFor(() => {
      if (!getNextArrow()) {
        throw new Error('Стрелка «Следующий таб» не появилась сама после переполнения списка чипов активных фильтров');
      }
    }, {
      timeout: 3000
    });
    const lastChipClear = canvas.getByRole('button', {
      name: 'Сбросить фильтр «Активный фильтр номер шесть»'
    });
    const lastChip = lastChipClear.closest(\`.\${listOfFiltersClassNames.chip}\`);
    const viewport = lastChipClear.closest<HTMLElement>('.tabs-clip-scroll');
    if (!lastChip || !viewport) {
      throw new Error('Не найдена прокручиваемая область компактных чипов');
    }

    // Дойдём до последнего чипа штатными стрелками.
    // Стрелка исчезает с задержкой после прокрутки до конца. Клик по ней в этот
    // момент не двигает ряд, а её исчезновение расширяет область и уменьшает scrollLeft.
    const atEnd = () => viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 1;
    for (let index = 0; index < ARROWS_TEST_FILTER_LABELS.length; index += 1) {
      const arrow = getNextArrow();
      if (!arrow || atEnd()) break;
      const left = viewport.scrollLeft;
      await userEvent.click(arrow);
      await waitFor(() => expect(viewport.scrollLeft).toBeGreaterThan(left));
    }
    await waitFor(() => {
      expect(getNextArrow()).not.toBeInTheDocument();
      const bounds = viewport.getBoundingClientRect();
      const chipBounds = lastChip.getBoundingClientRect();
      expect(chipBounds.left).toBeGreaterThanOrEqual(bounds.left - 1);
      expect(chipBounds.right).toBeLessThanOrEqual(bounds.right + 1);
    });
    const end = viewport.scrollLeft;
    await userEvent.click(canvas.getByRole('button', {
      name: 'Предыдущий таб'
    }));
    await waitFor(() => expect(viewport.scrollLeft).toBeLessThan(end));

    // 3. Выключаем часть фильтров обратно - чипов снова мало, переполнения нет.
    // Стрелка должна пропасть САМА, без имитации скролла
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-2'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-3'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-4'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-5'));
    await waitFor(() => {
      if (getNextArrow()) {
        throw new Error('Стрелка «Следующий таб» осталась видна, хотя переполнения списка чипов больше нет');
      }
    }, {
      timeout: 3000
    });
  }
}`,...$.parameters?.docs?.source},description:{story:`Регрессионный DOM-тест (без скриншотов): стрелки-скролл в блоке применённых
фильтров должны появляться сами - без ручного скролла пользователем мышью/
трекпадом - как только чипы перестают помещаться по ширине, и пропадать
обратно, когда чипов снова становится мало.

Компонент маунтится без активных фильтров в контейнере фиксированной ширины
(600px - для предсказуемого переполнения). Затем через play включается
несколько фильтров: чипы переполняют список -> должна появиться стрелка
«Следующий таб». После часть фильтров выключается обратно: переполнение
исчезает -> стрелка должна пропасть - тоже сама, без скролла.`,...$.parameters?.docs?.description}}}})))()}export{Ne as n,xe as t};