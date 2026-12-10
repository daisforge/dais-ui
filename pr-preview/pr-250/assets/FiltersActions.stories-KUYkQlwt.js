import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{$o as a,Qo as o,es as s}from"./vendor-ByV3uNCx.js";import{a as c,o as l}from"./styled-components-BwcBhU0M.js";import{E as u,T as d}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{Lt as f,Pt as p,Sn as m,_r as h,dn as g,gr as _,kn as v,mn as y,un as b}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{dd as x}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as S}from"./icons-Bnjzb0X9.js";import"./border-C4YDvKZV.js";import{U as ee,f as C}from"./utils-4Fh_aieR.js";import{n as w,t as T}from"./Combobox-CIFz4R5J.js";import{n as E,t as te}from"./TextField-B2Bv2UBW.js";import{i as ne,r as D}from"./ListOfFilters-DFr-8x4Y.js";import{i as re,n as ie,r as O,t as ae}from"./FiltersActions-CYg2tjKT.js";import{n as k,t as A}from"./getFuncAsString-Rye0TSNA.js";import{n as j,t as M}from"./storySourceDoc-CZAtbknf.js";var N=n({CustomTargetFiltersActionsStory:()=>Z,FilterActionsStory:()=>Y,ScrollArrowsAppearWithoutManualScrollStory:()=>$,SimpleFiltersActionsStory:()=>X,__namedExportsOrder:()=>le,default:()=>H});function P(){let[e,t]=(0,L.useState)([]),[n,r]=(0,L.useState)([]),[i,a]=(0,L.useState)(!1),o=(0,L.useRef)(null),s=[{label:`Блок 1`,value:`1`},{label:`Блок 2`,value:`2`},{label:`Блок 3`,value:`3`}],c=[{label:`Трайб 1`,value:`1`},{label:`Трайб 2`,value:`2`},{label:`Трайб 3`,value:`3`}],l=e.length>0||n.length>0;return(0,R.jsx)(O,{mainBlock:(0,R.jsx)(O.FiltersButtonWithPopover,{popoverProps:{ref:o},state:[i,a],title:`Фильтры`,subtitle:`Кастомный таргет через renderTarget`,redSquare:l,renderTarget:({onClick:e,isOpen:t,isRedDotVisible:n,RedDot:r})=>(0,R.jsxs)(b,{onClick:e,size:`s`,view:t?`accent`:`secondary`,style:{position:`relative`},children:[(0,R.jsx)(x,{size:`s`}),(0,R.jsx)(r,{visible:n})]}),content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`div`,{style:{width:`100%`},children:[(0,R.jsx)(y,{style:{marginBottom:`8px`},children:`Блок`}),(0,R.jsx)(`div`,{style:{width:`100%`},children:(0,R.jsx)(T,{size:`s`,multiple:!0,isTargetAmount:!0,placeholder:`Блок`,value:e,onChange:t,items:s,listMaxHeight:`350px`,portal:o,zIndex:`9001`})})]}),(0,R.jsxs)(`div`,{style:{width:`100%`},children:[(0,R.jsx)(y,{style:{marginBottom:`8px`},children:`Трайб`}),(0,R.jsx)(`div`,{style:{width:`100%`},children:(0,R.jsx)(T,{size:`s`,multiple:!0,isTargetAmount:!0,placeholder:`Трайб`,value:n,onChange:r,items:c,listMaxHeight:`350px`,portal:o,zIndex:`9001`})})]})]})})})}function oe(){let e=s()?.selectedSegmentItems[0],t=[{id:`item_0`,bg:`pink`,content:`Контент сегмента 1`},{id:`item_1`,bg:`brown`,content:`Контент сегмента 2`},{id:`item_2`,bg:`darkgrey`,content:`Контент сегмента 3`}],n=t.find(t=>t.id===e)||t[0];return(0,R.jsxs)(se,{style:{backgroundColor:n?n.bg:`white`},children:[(0,R.jsxs)(m,{children:[`Segment `,n?.id?.split(`_`)[1],` `]}),(0,R.jsx)(`p`,{children:n?.content})]})}function F(){let[e,t]=(0,L.useState)(()=>Q.map(()=>!1)),n=(0,L.useCallback)(e=>{t(t=>t.map((t,n)=>n===e?!t:t))},[]);return{activeFilters:e,toggleFilter:n,clearAll:(0,L.useCallback)(()=>{t(Q.map(()=>!1))},[]),items:(0,L.useMemo)(()=>Q.reduce((t,r,i)=>(e[i]&&t.push({id:i,label:r,onClick:()=>n(i)}),t),[]),[e,n])}}function I(){let{activeFilters:e,toggleFilter:t,clearAll:n,items:r}=F();return(0,R.jsx)(`div`,{style:{padding:16},children:(0,R.jsx)(O,{containerProps:{$css:{width:ce}},mainBlock:(0,R.jsx)(R.Fragment,{children:Q.map((n,r)=>(0,R.jsxs)(_,{size:`xs`,view:`secondary`,type:`button`,"data-testid":`arrows-test-toggle-filter-${r}`,onClick:()=>t(r),children:[e[r]?`✓`:`-`,e[r]??1]},n))}),listOfFilters:(0,R.jsx)(O.ListOfFilters,{clearAll:n,opened:r.length>0,items:r,showResetAllFiltersButton:!1})})})}var L,R,z,B,V,H,U,W,G,K,q,J,se,Y,X,Z,ce,Q,$,le;function ue(){return(ue=e((()=>{k(),M(),h(),w(),g(),D(),f(),a(),E(),v(),S(),re(),ae(),u(),C(),L=t(r(),1),c(),R=i(),{userEvent:z,waitFor:B,within:V}=__STORYBOOK_MODULE_TEST__,H={title:`Композиции/FiltersActions`,component:O,parameters:{docs:{toc:!0}},tags:[`!autodocs`]},U=(e,t)=>({...e,...t}),W={searchedV:``,switcher:!0,blocks:[`0`,`1`],tribes:[],allocation:`0`,brics:[]},G={searchedV:`Поиск`,blocks:`Блок`,tribes:`Трайб`,allocation:`Аллокация`,switcher:`Switcher filter`,brics:`Брикс`},K=(e,t=10)=>(0,L.useMemo)(()=>Array(t).fill(0).map((t,n)=>({label:`${G[e]} ${n+1}`,value:n.toString()})),[e,t]),q={width:`168px`,style:{flexShrink:0}},J={width:`auto`,style:{minWidth:`168px`,maxWidth:`700px`,flex:1}},se=l.div({backgroundColor:`pink`,borderRadius:d.borderRadiusS,minHeight:400,padding:16,marginTop:16}),Y={name:`FiltersActions с адаптивностью`,...j({previewSource:`shown`,preCode:`
    import {
      IconChevronLeft,
      IconChevronRight,
      Avatar,
      SplitView,
      backgroundPrimary,
      Badge,
      Button,
      ColumnConfig,
      Flow,
      H2,
      IconButton,
      s,
      Table,
      Widget,
      useDebouncedValue
    } from '@daisforge/ui';
    import React, { useMemo, useState } from 'react';

    type Filters = {
      searchedV: string;
      switcher: boolean;
      blocks: string[];
      tribes: string[];
      allocation: string;
      brics: string[];
    };

    const filtersReducer = (
      state: Filters,
      newState: Partial<Filters>
    ): Filters => ({
      ...state,
      ...newState,
    });

    const DEFAULT_FILTERS: Filters = {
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


    const COMBOBOX_MODIFICATION = {
      width: '168px',
      style: {
        flexShrink: 0, // Чтобы блок combobox не сжимался
      },
    };

    const SEARCH_MODIFICATION = {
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

    ${A(`packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx`,`SegmentContentWrapper`)}


        `}),render:()=>{let[e,t]=(0,L.useReducer)(U,W),[n,r]=(0,L.useState)({containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0}),i=(0,L.useState)(!1),[a,s]=(0,L.useState)(``),c=ee(a,300),l=(0,L.useRef)(null),u=K(`blocks`,10),d=K(`tribes`,10),f=K(`allocation`,10),m=K(`brics`,10),h=(0,L.useCallback)(e=>{r(e)},[r]),{filterList:g,filterListOpened:v,clearAll:b}=ne({filters:e,options:{blocks:u,tribes:d,allocation:f,brics:m},updateFilters:(e,n)=>t({[e]:n}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},switcher:{label:`Чекбокс`,clearedValue:!1},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},brics:{label:`Брикс`,clearedValue:[]}},order:[`switcher`]}),x=(0,L.useMemo)(()=>[{id:`segments`,element:(0,R.jsx)(p,{hasBackground:!0,size:`xs`,style:{marginRight:`8px`},children:[,,,].fill(0).map((e,t)=>(0,R.jsx)(O.SegmentItem,{value:`item_${t}`,label:`Сегмент${t+1}`},`item:${t}`))})},{id:`search`,element:(0,R.jsx)(te,{value:e.searchedV,onChange:e=>t({searchedV:e.target.value}),autoComplete:`off`,style:{marginRight:`8px`}})},{id:`switcher`,element:(0,R.jsx)(O.SwitcherFilter,{checked:e.switcher,label:`Активные`,onChange:e=>t({switcher:e.target.checked})}),metadata:{labelForSearchingInPopover:`switcher`}},{id:`blocks`,element:(0,R.jsx)(O.TooltipList,{groupLabel:`Блок`,fullWidth:!0,items:e.blocks.map(e=>u.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.blocks.length>0?`hover`:`none`,mouseEnterDelay:750,frame:l,children:(0,R.jsx)(`div`,{style:{width:`100%`},children:(0,R.jsx)(T,{placeholder:`Placeholder`,isTargetAmount:!0,size:`s`,multiple:!0,value:e.blocks,onChange:e=>t({blocks:e}),items:u,listMaxHeight:`350px`,portal:l,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Blocks`,labelForSearchingInPopover:`blocks`}},{id:`tribes`,element:(0,R.jsx)(O.TooltipList,{groupLabel:`Трайб`,fullWidth:!0,items:e.tribes.map(e=>d.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.tribes.length>0?`hover`:`none`,mouseEnterDelay:750,frame:l,children:(0,R.jsx)(`div`,{style:{width:`100%`},children:(0,R.jsx)(T,{placeholder:`Placeholder`,isTargetAmount:!0,size:`s`,multiple:!0,value:e.tribes,onChange:e=>t({tribes:e}),items:d,listMaxHeight:`350px`,portal:l,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Tribes`,labelForSearchingInPopover:`tribes`}},{id:`allocation`,element:(0,R.jsx)(T,{placeholder:`Placeholder`,size:`s`,value:e.allocation,onChange:e=>t({allocation:e}),items:f,listMaxHeight:`350px`,portal:l,zIndex:`9001`}),metadata:{labelInPopoverFilter:`Allocation`,labelForSearchingInPopover:`allocation`}},{id:`brics`,element:(0,R.jsx)(O.TooltipList,{groupLabel:`Брикс`,fullWidth:!0,items:e.brics.map(e=>m.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.brics.length>0?`hover`:`none`,mouseEnterDelay:750,frame:l,children:(0,R.jsx)(`div`,{style:{width:`100%`},children:(0,R.jsx)(T,{placeholder:`Placeholder`,isTargetAmount:!0,size:`s`,multiple:!0,value:e.brics,onChange:e=>t({brics:e}),items:m,listMaxHeight:`350px`,portal:l,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Brics`,labelForSearchingInPopover:`brics`}},{id:`resetButton`,element:(0,R.jsx)(O.ResetAllFiltersButton,{isVisible:g.length>0,onClick:b,disabled:g.length===0})}],[e.searchedV,e.switcher,e.blocks,e.tribes,e.allocation,e.brics,m,u,d,f,g.length,b]),S=(0,L.useMemo)(()=>({1754:{visible:[`segments`,`search`,`switcher`,`blocks`,`tribes`,`allocation`,`resetButton`],inOverlay:[`brics`],modifications:{segments:{width:`auto`},search:J,blocks:q,tribes:q,allocation:q},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1578:{visible:[`segments`,`search`,`switcher`,`blocks`,`tribes`,`resetButton`],inOverlay:[`brics`,`allocation`],modifications:{segments:{width:`auto`},search:J,blocks:q,tribes:q,allocation:q},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1486:{visible:[`segments`,`search`,`switcher`,`blocks`,`resetButton`],inOverlay:[`tribes`,`allocation`,`brics`],modifications:{segments:{width:`auto`},search:J,blocks:q,tribes:q,allocation:q},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1260:{visible:[`segments`,`search`,`switcher`,`resetButton`],inOverlay:[`blocks`,`tribes`,`allocation`,`brics`],modifications:{segments:{width:`auto`},search:J,blocks:q,tribes:q,allocation:q},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1068:{visible:[`segments`,`search`,`resetButton`],inOverlay:[`switcher`,`blocks`,`tribes`,`allocation`,`brics`],modifications:{segments:{width:`auto`},search:J,blocks:q,tribes:q,allocation:q},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},960:{visible:[`segments`,`search`],inOverlay:[`switcher`,`blocks`,`allocation`,`tribes`,`brics`],hidden:[`resetButton`],modifications:{segments:{width:`auto`},search:J,blocks:q,tribes:q,allocation:q},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!0}},0:{visible:[`segments`,`search`],inOverlay:[`switcher`,`blocks`,`tribes`,`allocation`,`brics`],hidden:[`resetButton`],modifications:{segments:{width:`auto`},search:J,blocks:q,tribes:q,allocation:q},customActions:{secondaryButtonVisible:!1,resetInPopoverFooter:!0}}}),[]),{visibleItems:C,overlayItems:w,modifications:E,customActions:D,hiddenItems:re,getItemStyle:ae,hasActiveFilters:k}=ie({items:x,width:n.availableMainBlockWidth,breakpoints:S}),A=k(w,e),j=D.secondaryButtonVisible??!0,M=D.resetInPopoverFooter??!1,N=M?re.find(e=>e.id===`resetButton`):C.find(e=>e.id===`resetButton`),P=C.filter(e=>e.id!==`resetButton`),F=(0,L.useMemo)(()=>{if(!c.trim())return w;let e=c.toLowerCase();return w.filter(t=>t?.metadata?.labelForSearchingInPopover?.toLowerCase()?.includes(e))},[w,c]),I=(0,L.useMemo)(()=>{let e=[{value:`action1`,label:`Действие 1`},{value:`action2`,label:`Действие 2`}];return j||e.push({value:`secondary`,label:`Согласовать (второстепенное)`}),e},[j]),z=(0,L.useCallback)(()=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(O.DotsIconButton,{dropdownProps:{items:I},iconOrientation:`vertical`}),j&&(0,R.jsx)(_,{size:`s`,view:`secondary`,children:`Согласовать`}),(0,R.jsx)(_,{size:`s`,view:`accent`,children:`Создать`})]}),[j,I]);return(0,R.jsxs)(o,{defaultSelected:[`item_0`],children:[(0,R.jsxs)(`div`,{style:{marginBottom:16,padding:12,backgroundColor:`#f0f0f0`,borderRadius:8,fontFamily:`monospace`,fontSize:`12px`,minHeight:`146px`},children:[(0,R.jsx)(`div`,{children:(0,R.jsx)(`strong`,{children:`📐 Размеры:`})}),(0,R.jsxs)(`div`,{children:[`Available width: `,Math.round(n.availableMainBlockWidth),`px`]}),(0,R.jsxs)(`div`,{style:{marginTop:8},children:[(0,R.jsx)(`strong`,{children:`✅ Видимые:`}),` `,C.map(e=>e.id).join(`, `)]}),w.length>0&&(0,R.jsxs)(`div`,{style:{color:`orange`},children:[(0,R.jsx)(`strong`,{children:`📤 В popover:`}),` `,w.map(e=>e.id).join(`, `),A&&` 🔴`]}),(0,R.jsxs)(`div`,{style:{marginTop:8},children:[(0,R.jsxs)(`div`,{style:{color:j?`green`:`red`},children:[`🔘 Второстепенная кнопка "Согласовать" в правой части:`,` `,j?`Видна`:`В dropdown`]}),(0,R.jsxs)(`div`,{style:{color:M?`orange`:`green`},children:[`🔄 Reset кнопка:`,` `,M?`В footer popover`:`В mainBlock`]})]})]}),(0,R.jsx)(O,{containerProps:{$css:{maxWidth:`calc(100vw - 32px)`}},onResize:h,mainBlock:(0,R.jsxs)(R.Fragment,{children:[P.map(e=>{let t=E[e.id],r=ae(t,n.availableMainBlockWidth);return(0,R.jsx)(`div`,{style:{...r},children:e.element},e.id)}),(0,R.jsx)(O.FiltersButtonWithPopover,{popoverProps:{ref:l},state:i,title:`Ещё фильтры`,subtitle:`Какой-то сабтайтл, если нужен.`,redSquare:A,searchable:!0,searchValue:a,onSearchChange:s,content:(0,R.jsx)(R.Fragment,{children:F.map(e=>(0,R.jsxs)(`div`,{style:{width:`100%`},children:[e?.metadata?.labelInPopoverFilter&&(0,R.jsx)(y,{style:{marginBottom:`8px`},children:e?.metadata?.labelInPopoverFilter}),e.element]},e.id))}),emptySearchContent:F.length===0&&a?(0,R.jsx)(`div`,{children:`По запросу ничего не найдено`}):null,footer:M&&N&&A?(0,R.jsx)(`div`,{style:{display:`flex`,width:`100%`,justifyContent:`end`},children:N.element}):void 0}),N&&!M&&(0,R.jsx)(`div`,{children:N.element})]}),listOfFilters:(0,R.jsx)(O.ListOfFilters,{clearAll:b,opened:v,items:g,showResetAllFiltersButton:!1}),activeButtonsBlock:z()}),(0,R.jsx)(oe,{})]})}},X={name:`FiltersActions без адаптивности`,...j({previewSource:`shown`,preCode:`
    import { createRows, type Row } from './tableData';
    import {
      IconChevronLeft,
      IconChevronRight,
      Avatar,
      SplitView,
      backgroundPrimary,
      Badge,
      BodyS,
      Button,
      ColumnConfig,
      Flow,
      H2,
      IconButton,
      s,
      Table,
      Widget,
    } from '@daisforge/ui';
    import React, { useCallback, useMemo, useReducer, useRef, useState } from 'react';

    type Filters = {
      searchedV: string;
      switcher: boolean;
      blocks: string[];
      tribes: string[];
      allocation: string;
      brics: string[];
    };

    const filtersReducer = (
      state: Filters,
      newState: Partial<Filters>
    ): Filters => ({
      ...state,
      ...newState,
    });

    const DEFAULT_FILTERS: Filters = {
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

    const useFetch = (
      key: 'blocks' | 'tribes' | 'allocation' | 'brics',
      num = 10
    ) =>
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

    ${A(`packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx`,`SegmentContentWrapper`)}
        `}),render:()=>{let[e,t]=(0,L.useReducer)(U,W),[n,r]=(0,L.useState)(`compact`),[i,a]=(0,L.useState)(!1),s=(0,L.useRef)(null),c=K(`blocks`,10),l=K(`tribes`,10),u=K(`allocation`,10),d=K(`brics`,10),{filterList:f,filterListOpened:m,clearAll:h}=ne({filters:e,options:{blocks:c,tribes:l,allocation:u,brics:d},updateFilters:(e,n)=>t({[e]:n}),filtersInfo:{searchedV:{label:`Поиск`,clearedValue:``},switcher:{label:`Чекбокс`,clearedValue:!1},blocks:{label:`Блок`,clearedValue:[]},tribes:{label:`Трайб`,clearedValue:[]},allocation:{label:`Аллокация`,clearedValue:``},brics:{label:`Брикс`,clearedValue:[]}},order:[`switcher`]}),g=(0,L.useMemo)(()=>[{id:`segments`,element:(0,R.jsx)(p,{hasBackground:!0,size:`xs`,style:{marginRight:`8px`},children:[,,,].fill(0).map((e,t)=>(0,R.jsx)(O.SegmentItem,{value:`item_${t}`,label:`Сегмент ${t+1}`},`item:${t}`))})},{id:`search`,element:(0,R.jsx)(O.TextFieldSearch,{value:e.searchedV,onChange:e=>t({searchedV:e.target.value}),autoComplete:`off`,placeholder:`Поиск`,style:{marginRight:`8px`}})},{id:`switcher`,element:(0,R.jsx)(O.SwitcherFilter,{checked:e.switcher,label:`Активные`,onChange:e=>t({switcher:e.target.checked})})},{id:`allocation`,element:(0,R.jsx)(T,{size:`s`,placeholder:`Allocation`,value:e.allocation,onChange:e=>t({allocation:e}),items:u,listMaxHeight:`350px`,portal:s,zIndex:`9001`})}],[e.searchedV,e.switcher,e.allocation,u]),v=(0,L.useMemo)(()=>[{id:`blocks`,element:(0,R.jsx)(O.TooltipList,{groupLabel:`Блок`,fullWidth:!0,items:e.blocks.map(e=>c.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.blocks.length>0?`hover`:`none`,mouseEnterDelay:750,frame:s,children:(0,R.jsx)(`div`,{style:{width:`100%`},children:(0,R.jsx)(T,{isTargetAmount:!0,size:`s`,multiple:!0,value:e.blocks,onChange:e=>t({blocks:e}),items:c,listMaxHeight:`350px`,portal:s,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Blocks`}},{id:`tribes`,element:(0,R.jsx)(O.TooltipList,{groupLabel:`Трайб`,fullWidth:!0,items:e.tribes.map(e=>l.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.tribes.length>0?`hover`:`none`,mouseEnterDelay:750,frame:s,children:(0,R.jsx)(`div`,{style:{width:`100%`},children:(0,R.jsx)(T,{isTargetAmount:!0,size:`s`,multiple:!0,value:e.tribes,onChange:e=>t({tribes:e}),items:l,listMaxHeight:`350px`,portal:s,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Tribes`}},{id:`brics`,element:(0,R.jsx)(O.TooltipList,{groupLabel:`Брикс`,fullWidth:!0,items:e.brics.map(e=>d.find(t=>t.value===e)?.label).filter(e=>!!e),trigger:e.brics.length>0?`hover`:`none`,mouseEnterDelay:750,frame:s,children:(0,R.jsx)(`div`,{style:{width:`100%`},children:(0,R.jsx)(T,{isTargetAmount:!0,size:`s`,multiple:!0,value:e.brics,onChange:e=>t({brics:e}),items:d,listMaxHeight:`350px`,portal:s,zIndex:`9001`})})}),metadata:{labelInPopoverFilter:`Brics`}}],[e.blocks,e.tribes,e.brics,d,c,l]),b=v.some(t=>t.id===`blocks`?e.blocks.length>0:t.id===`tribes`?e.tribes.length>0:t.id===`brics`&&e.brics.length>0),x=(0,L.useMemo)(()=>[{value:`action1`,label:`Действие 1`},{value:`action2`,label:`Действие 2`}],[]),S=(0,L.useCallback)(()=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(O.DotsIconButton,{dropdownProps:{items:x},iconOrientation:`vertical`}),(0,R.jsx)(_,{size:`s`,view:`secondary`,children:`Согласовать`}),(0,R.jsx)(_,{size:`s`,view:`accent`,children:`Создать`})]}),[x]);return(0,R.jsxs)(o,{defaultSelected:[`item_0`],children:[(0,R.jsxs)(`div`,{role:`group`,"aria-label":`Режим чипов`,style:{display:`flex`,alignItems:`center`,gap:8,marginBottom:12},children:[(0,R.jsx)(y,{children:`Режим чипов`}),[`legacy`,`compact`].map(e=>(0,R.jsx)(_,{size:`xs`,view:n===e?`accent`:`secondary`,"aria-pressed":n===e,onClick:()=>r(e),text:e},e))]}),(0,R.jsx)(O,{mainBlock:(0,R.jsxs)(R.Fragment,{children:[g.map(e=>(0,R.jsx)(`div`,{children:e.element},e.id)),(0,R.jsx)(O.FilterPopover,{popoverProps:{ref:s},state:[i,a],title:`Дополнительные фильтры`,subtitle:`Фильтры с множественным выбором`,redSquare:b,content:(0,R.jsx)(R.Fragment,{children:v.map(e=>(0,R.jsxs)(`div`,{style:{width:`100%`,marginBottom:`16px`},children:[(0,R.jsx)(y,{style:{marginBottom:`8px`},children:e?.metadata?.labelInPopoverFilter}),e.element]},e.id))})}),(0,R.jsx)(O.ResetAllFiltersButton,{isVisible:f.length>0,onClick:h,disabled:f.length===0})]}),listOfFilters:(0,R.jsx)(O.ListOfFilters,{chipPresentation:n,clearAll:h,opened:m,items:f,showResetAllFiltersButton:!1}),activeButtonsBlock:S()}),(0,R.jsx)(oe,{})]})}},Z={name:`FiltersActions с кастомным таргетом Popover`,...j({previewSource:`shown`,preCode:`
    import {
      FiltersActions,
      IconButton,
      IconSettingsFilter,
      Combobox,
      BodyS,
    } from '@daisforge/ui';
    import React, { useRef, useState } from 'react';

    ${A(`packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx`,`CustomTargetFiltersExample`)}
        `}),render:()=>(0,R.jsx)(P,{})},ce=`500px !important`,Q=[`Активный фильтр номер один`,`Активный фильтр номер два`,`Активный фильтр номер три`,`Активный фильтр номер четыре`,`Активный фильтр номер пять`,`Активный фильтр номер шесть`],$={name:`Список применённых фильтров: стрелки-скролл появляются сами при переполнении`,parameters:{screenshot:{skip:!0,skipReason:`Автопрокрутка меняется во времени; итоговое состояние проверяется в play`}},render:()=>(0,R.jsx)(I,{}),play:async({canvasElement:e})=>{let t=V(e),n=()=>t.queryByLabelText(`Следующий таб`);await B(()=>{if(n())throw Error(`Стрелка «Следующий таб» не должна быть видна без активных фильтров`)}),await z.click(t.getByTestId(`arrows-test-toggle-filter-0`)),await z.click(t.getByTestId(`arrows-test-toggle-filter-1`)),await z.click(t.getByTestId(`arrows-test-toggle-filter-2`)),await z.click(t.getByTestId(`arrows-test-toggle-filter-3`)),await z.click(t.getByTestId(`arrows-test-toggle-filter-4`)),await z.click(t.getByTestId(`arrows-test-toggle-filter-5`)),await B(()=>{if(!n())throw Error(`Стрелка «Следующий таб» не появилась сама после переполнения списка чипов активных фильтров`)},{timeout:3e3}),await z.click(t.getByTestId(`arrows-test-toggle-filter-2`)),await z.click(t.getByTestId(`arrows-test-toggle-filter-3`)),await z.click(t.getByTestId(`arrows-test-toggle-filter-4`)),await z.click(t.getByTestId(`arrows-test-toggle-filter-5`)),await B(()=>{if(n())throw Error(`Стрелка «Следующий таб» осталась видна, хотя переполнения списка чипов больше нет`)},{timeout:3e3})}},le=[`FilterActionsStory`,`SimpleFiltersActionsStory`,`CustomTargetFiltersActionsStory`,`ScrollArrowsAppearWithoutManualScrollStory`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'FiltersActions с адаптивностью',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
    import {
      IconChevronLeft,
      IconChevronRight,
      Avatar,
      SplitView,
      backgroundPrimary,
      Badge,
      Button,
      ColumnConfig,
      Flow,
      H2,
      IconButton,
      s,
      Table,
      Widget,
      useDebouncedValue
    } from '@daisforge/ui';
    import React, { useMemo, useState } from 'react';

    type Filters = {
      searchedV: string;
      switcher: boolean;
      blocks: string[];
      tribes: string[];
      allocation: string;
      brics: string[];
    };

    const filtersReducer = (
      state: Filters,
      newState: Partial<Filters>
    ): Filters => ({
      ...state,
      ...newState,
    });

    const DEFAULT_FILTERS: Filters = {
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


    const COMBOBOX_MODIFICATION = {
      width: '168px',
      style: {
        flexShrink: 0, // Чтобы блок combobox не сжимался
      },
    };

    const SEARCH_MODIFICATION = {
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

    \${getFuncAsString('packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx', 'SegmentContentWrapper')}


        \`
  }),
  render: () => {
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
              {Array(3).fill(0).map((_, i) => <FiltersActions.SegmentItem key={\`item:\${i}\`} value={\`item_\${i}\`} label={\`Сегмент\${i + 1}\`} />)}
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
    },
    // 7. Кнопка "Сбросить все"
    {
      id: 'resetButton',
      element: <FiltersActions.ResetAllFiltersButton isVisible={filterList.length > 0} onClick={clearAll} disabled={filterList.length === 0} />
    }], [filters.searchedV, filters.switcher, filters.blocks, filters.tribes, filters.allocation, filters.brics, bricsOptions, blocksOptions, tribesOptions, allocationOptions, filterList.length, clearAll]);

    // Конфигурация брейкпоинтов для адаптивности
    const breakpointsConfig: Record<number, AdaptiveFiltersBreakpointConfig> = useMemo(() => ({
      // >= 1754px: Все элементы видны
      1754: {
        visible: ['segments', 'search', 'switcher', 'blocks', 'tribes', 'allocation', 'resetButton'],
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
          secondaryButtonVisible: true,
          resetInPopoverFooter: false
        }
      },
      // >= 1578px: allocation в popup
      1578: {
        visible: ['segments', 'search', 'switcher', 'blocks', 'tribes', 'resetButton'],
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
          secondaryButtonVisible: true,
          resetInPopoverFooter: false
        }
      },
      // >= 1486px: tribes в popup
      1486: {
        visible: ['segments', 'search', 'switcher', 'blocks', 'resetButton'],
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
          secondaryButtonVisible: true,
          resetInPopoverFooter: false
        }
      },
      // >= 1260px: blocks в popup
      1260: {
        visible: ['segments', 'search', 'switcher', 'resetButton'],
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
          secondaryButtonVisible: true,
          resetInPopoverFooter: false
        }
      },
      // >= 1068px: switcher в popup
      1068: {
        visible: ['segments', 'search', 'resetButton'],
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
          secondaryButtonVisible: true,
          resetInPopoverFooter: false
        }
      },
      // >= 960px: ResetButton в footer popover
      960: {
        visible: ['segments', 'search'],
        inOverlay: ['switcher', 'blocks', 'allocation', 'tribes', 'brics'],
        hidden: ['resetButton'],
        // ← Технически скрыт из main, будет в footer popover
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
          secondaryButtonVisible: true,
          resetInPopoverFooter: true // ← ResetButton в footer popover
        }
      },
      // >= 960px: Вторая secondary кнопка cкрывается в dropdown
      0: {
        visible: ['segments', 'search'],
        inOverlay: ['switcher', 'blocks', 'tribes', 'allocation', 'brics'],
        hidden: ['resetButton'],
        // ← Технически скрыт из main, будет в footer popover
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
          secondaryButtonVisible: false,
          resetInPopoverFooter: true // ← ResetButton в footer popover
        }
      }
    }), []);

    // Адаптивность
    const {
      visibleItems,
      overlayItems,
      modifications,
      customActions,
      hiddenItems,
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
    const resetInPopoverFooter = customActions.resetInPopoverFooter ?? false;
    const resetButtonItem = resetInPopoverFooter ? hiddenItems.find(item => item.id === 'resetButton') : visibleItems.find(item => item.id === 'resetButton');
    const visibleItemsWithoutResetFilterButton = visibleItems.filter(item => item.id !== 'resetButton');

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
      if (!secondaryButtonVisible) {
        items.push({
          value: 'secondary',
          label: 'Согласовать (второстепенное)'
        });
      }
      return items;
    }, [secondaryButtonVisible]);
    const renderActiveButtonsBlock = useCallback(() => <>
          {/* Кнопка с троеточием */}
          <FiltersActions.DotsIconButton dropdownProps={{
        items: dropdownItems
      }} iconOrientation="vertical" />

          {/* Второстепенная кнопка (скрывается при < 600px) */}
          {secondaryButtonVisible && <Button size="s" view="secondary">
              Согласовать
            </Button>}

          {/* Целевая кнопка - всегда видна */}
          <Button size="s" view="accent">
            Создать
          </Button>
        </>, [secondaryButtonVisible, dropdownItems]);
    return <SegmentProvider defaultSelected={['item_0']}>
        {/* Индикатор состояния */}
        <div style={{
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
            Available width: {Math.round(dimensions.availableMainBlockWidth)}px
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
            <div style={{
            color: resetInPopoverFooter ? 'orange' : 'green'
          }}>
              🔄 Reset кнопка:{' '}
              {resetInPopoverFooter ? 'В footer popover' : 'В mainBlock'}
            </div>
          </div>
        </div>

        <FiltersActions containerProps={{
        $css: {
          maxWidth: 'calc(100vw - 32px)'
        }
      }} onResize={handleResize} mainBlock={<>
              {/* Видимые элементы с модификациями (без кнопки сбросить фильтры, она правее кнопки фильтров) */}
              {visibleItemsWithoutResetFilterButton.map(item => {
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
                  </>} emptySearchContent={filteredOverlayItems.length === 0 && searchQueryInPopover ? <div>По запросу ничего не найдено</div> : null} footer={resetInPopoverFooter && resetButtonItem && hasActiveFilterInPopover ? <div style={{
          display: 'flex',
          width: '100%',
          justifyContent: 'end'
        }}>
                      {resetButtonItem.element}
                    </div> : undefined} />
              {/* Кнопка "Сбросить фильтры" за кнопкой фильтров */}
              {resetButtonItem && !resetInPopoverFooter && <div>{resetButtonItem.element}</div>}
            </>} listOfFilters={<FiltersActions.ListOfFilters clearAll={clearAll} opened={filterListOpened} items={filterList} showResetAllFiltersButton={false} />} activeButtonsBlock={renderActiveButtonsBlock()} />
        <SegmentContentWrapper />
      </SegmentProvider>;
  }
}`,...Y.parameters?.docs?.source},description:{story:"Пример истории с адаптивным поведением на основе ширины mainBlock\n#####ℹ️ Для просмотра примера нажми `Show code`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'FiltersActions без адаптивности',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
    import { createRows, type Row } from './tableData';
    import {
      IconChevronLeft,
      IconChevronRight,
      Avatar,
      SplitView,
      backgroundPrimary,
      Badge,
      BodyS,
      Button,
      ColumnConfig,
      Flow,
      H2,
      IconButton,
      s,
      Table,
      Widget,
    } from '@daisforge/ui';
    import React, { useCallback, useMemo, useReducer, useRef, useState } from 'react';

    type Filters = {
      searchedV: string;
      switcher: boolean;
      blocks: string[];
      tribes: string[];
      allocation: string;
      brics: string[];
    };

    const filtersReducer = (
      state: Filters,
      newState: Partial<Filters>
    ): Filters => ({
      ...state,
      ...newState,
    });

    const DEFAULT_FILTERS: Filters = {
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

    const useFetch = (
      key: 'blocks' | 'tribes' | 'allocation' | 'brics',
      num = 10
    ) =>
      useMemo(
        () =>
          Array(num)
            .fill(0)
            .map((_, i) => ({
              label: \\\`\\\${LABELS[key]} \\\${i + 1}\\\`,
              value: i.toString(),
            })),
        [key, num]
      );

    \${getFuncAsString('packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx', 'SegmentContentWrapper')}
        \`
  }),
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
              {Array(3).fill(0).map((_, i) => <FiltersActions.SegmentItem key={\`item:\${i}\`} value={\`item_\${i}\`} label={\`Сегмент \${i + 1}\`} />)}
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

              {/* Кнопка сбросить все */}
              <FiltersActions.ResetAllFiltersButton isVisible={filterList.length > 0} onClick={clearAll} disabled={filterList.length === 0} />
            </>} listOfFilters={<FiltersActions.ListOfFilters chipPresentation={chipPresentation} clearAll={clearAll} opened={filterListOpened} items={filterList} showResetAllFiltersButton={false} />} activeButtonsBlock={renderActiveButtonsBlock()} />
        <SegmentContentWrapper />
      </SegmentProvider>;
  }
}`,...X.parameters?.docs?.source},description:{story:`Пример использования FiltersActions без адаптивности с частичными фильтрами в Popover.
Основные фильтры видны статически, а последние 3 чекбокса (blocks, tribes, brics) скрыты в Popover кнопке.
#####ℹ️ Для просмотра примера нажми \`Show code\`.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'FiltersActions с кастомным таргетом Popover',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
    import {
      FiltersActions,
      IconButton,
      IconSettingsFilter,
      Combobox,
      BodyS,
    } from '@daisforge/ui';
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
(500px - для предсказуемого переполнения). Затем через play включается
несколько фильтров: чипы переполняют список -> должна появиться стрелка
«Следующий таб». После часть фильтров выключается обратно: переполнение
исчезает -> стрелка должна пропасть - тоже сама, без скролла.`,...$.parameters?.docs?.description}}}})))()}export{ue as n,N as t};