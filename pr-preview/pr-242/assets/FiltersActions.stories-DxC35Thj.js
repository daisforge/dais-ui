import{b as u,r}from"./react-UEdzNlUe.js";import{g as Q}from"./getFuncAsString-Dt58955V.js";import{s as W}from"./storySourceDoc-DI6d-aYW.js";import{d as Ru,c as Mu,D as ju}from"./usefulKnowledgeStory-BXo0Cz8j.js";import{w as Lu,a as X,u as A}from"./index-Dgmteq0e.js";import{S as g}from"./Combobox-DkdxG5KE.js";import{u as vu}from"./ListOfFilters-CBbxElsa.js";import{T as _u}from"./TextField-DMZSD2Aa.js";import{b as a,u as zu}from"./FiltersActions-CcLCWKIt.js";import{d as Wu}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as Hu}from"./styled-components-BPgNlLKU.js";import{u as $u,j as Ku}from"./utils-B7bmSnyV.js";import{a2 as ku,t as L,l as z,I as Xu,e as Qu}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{dx as Du,dw as qu}from"./vendor-CZrWEE8O.js";import{d as Uu}from"./@salutejs/plasma-icons-CnF5H68z.js";const Gu={title:"Композиции/FiltersActions",component:a,parameters:{docs:{toc:!0}},tags:["!autodocs"]},Cu=(s,o)=>({...s,...o}),wu={searchedV:"",switcher:!1,blocks:[],tribes:[],allocation:"",brics:[]},Ju={searchedV:"Поиск",blocks:"Блок",tribes:"Трайб",allocation:"Аллокация",switcher:"Switcher filter",brics:"Брикс"},D=(s,o=10)=>r.useMemo(()=>Array(o).fill(0).map((n,t)=>({label:`${Ju[s]} ${t+1}`,value:t.toString()})),[s,o]),b={width:"168px",style:{flexShrink:0}},y={width:"auto",style:{minWidth:"168px",maxWidth:"700px",flex:1}},Yu=Hu.div({backgroundColor:"pink",borderRadius:Wu,minHeight:400,padding:16,marginTop:16});function Zu(){const[s,o]=r.useState([]),[n,t]=r.useState([]),[c,d]=r.useState(!1),p=r.useRef(null),F=[{label:"Блок 1",value:"1"},{label:"Блок 2",value:"2"},{label:"Блок 3",value:"3"}],E=[{label:"Трайб 1",value:"1"},{label:"Трайб 2",value:"2"},{label:"Трайб 3",value:"3"}],C=s.length>0||n.length>0;return u.jsxDEV(a,{mainBlock:u.jsxDEV(a.FiltersButtonWithPopover,{popoverProps:{ref:p},state:[c,d],title:"Фильтры",subtitle:"Кастомный таргет через renderTarget",redSquare:C,renderTarget:({onClick:w,isOpen:h,isRedDotVisible:k,RedDot:B})=>u.jsxDEV(Xu,{onClick:w,size:"s",view:h?"accent":"secondary",style:{position:"relative"},children:[u.jsxDEV(Uu,{size:"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:173,columnNumber:15},this),u.jsxDEV(B,{visible:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:174,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:167,columnNumber:13},this),content:u.jsxDEV(u.Fragment,{children:[u.jsxDEV("div",{style:{width:"100%"},children:[u.jsxDEV(z,{style:{marginBottom:"8px"},children:"Блок"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:180,columnNumber:17},this),u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(g,{size:"s",multiple:!0,isTargetAmount:!0,placeholder:"Блок",value:s,onChange:o,items:F,listMaxHeight:"350px",portal:p,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:182,columnNumber:19},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:181,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:179,columnNumber:15},this),u.jsxDEV("div",{style:{width:"100%"},children:[u.jsxDEV(z,{style:{marginBottom:"8px"},children:"Трайб"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:197,columnNumber:17},this),u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(g,{size:"s",multiple:!0,isTargetAmount:!0,placeholder:"Трайб",value:n,onChange:t,items:E,listMaxHeight:"350px",portal:p,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:199,columnNumber:19},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:198,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:196,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:178,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:160,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:158,columnNumber:5},this)}function xu(){var c;const s=qu(),o=s==null?void 0:s.selectedSegmentItems[0],n=[{id:"item_0",bg:"pink",content:"Контент сегмента 1"},{id:"item_1",bg:"brown",content:"Контент сегмента 2"},{id:"item_2",bg:"darkgrey",content:"Контент сегмента 3"}],t=n.find(d=>d.id===o)||n[0];return u.jsxDEV(Yu,{style:{backgroundColor:t?t.bg:"white"},children:[u.jsxDEV(Qu,{children:["Segment ",(c=t==null?void 0:t.id)==null?void 0:c.split("_")[1]," "]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:238,columnNumber:7},this),u.jsxDEV("p",{children:t==null?void 0:t.content},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:239,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:233,columnNumber:5},this)}const N={name:"FiltersActions с адаптивностью",...W({previewSource:"shown",preCode:`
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
      switcher: false,
      blocks: [],
      tribes: [],
      allocation: '',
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

    ${Q("packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx","SegmentContentWrapper")}


        `}),render:({usefulKnowledge:s},{parameters:o})=>{const n=o.showAdaptiveDemoExtras!==!1,[t,c]=r.useReducer(Cu,wu),[d,p]=r.useState({containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0}),F=r.useState(!1),[E,C]=r.useState(""),w=$u(E,300),h=r.useRef(null),k=D("blocks",10),B=D("tribes",10),T=D("allocation",10),x=D("brics",10),H=r.useCallback(e=>{p(e)},[p]),{filterList:i,filterListOpened:m,clearAll:v}=vu({filters:t,options:{blocks:k,tribes:B,allocation:T,brics:x},updateFilters:(e,l)=>c({[e]:l}),filtersInfo:{searchedV:{label:"Поиск",clearedValue:""},switcher:{label:"Чекбокс",clearedValue:!1},blocks:{label:"Блок",clearedValue:[]},tribes:{label:"Трайб",clearedValue:[]},allocation:{label:"Аллокация",clearedValue:""},brics:{label:"Брикс",clearedValue:[]}},order:["switcher"]}),yu=r.useMemo(()=>[{id:"segments",element:u.jsxDEV(ku,{hasBackground:!0,size:"xs",style:{marginRight:"8px"},children:Array(3).fill(0).map((e,l)=>u.jsxDEV(a.SegmentItem,{value:`item_${l}`,label:`Сегмент${l+1}`},`item:${l}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:416,columnNumber:19},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:408,columnNumber:13},void 0)},{id:"search",element:u.jsxDEV(_u,{value:t.searchedV,onChange:e=>c({searchedV:e.target.value}),autoComplete:"off",style:{marginRight:"8px"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:430,columnNumber:13},void 0)},{id:"switcher",element:u.jsxDEV(a.SwitcherFilter,{checked:t.switcher,label:"Активные",onChange:e=>c({switcher:e.target.checked})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:443,columnNumber:13},void 0),metadata:{labelForSearchingInPopover:"switcher"}},{id:"blocks",element:u.jsxDEV(a.TooltipList,{groupLabel:"Блок",fullWidth:!0,items:t.blocks.map(e=>{const l=k.find(f=>f.value===e);return l==null?void 0:l.label}).filter(e=>!!e),trigger:t.blocks.length>0?"hover":"none",mouseEnterDelay:750,frame:h,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(g,{placeholder:"Placeholder",isTargetAmount:!0,size:"s",multiple:!0,value:t.blocks,onChange:e=>c({blocks:e}),items:k,listMaxHeight:"350px",portal:h,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:479,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:474,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:459,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Blocks",labelForSearchingInPopover:"blocks"}},{id:"tribes",element:u.jsxDEV(a.TooltipList,{groupLabel:"Трайб",fullWidth:!0,items:t.tribes.map(e=>{const l=B.find(f=>f.value===e);return l==null?void 0:l.label}).filter(e=>!!e),trigger:t.tribes.length>0?"hover":"none",mouseEnterDelay:750,frame:h,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(g,{placeholder:"Placeholder",isTargetAmount:!0,size:"s",multiple:!0,value:t.tribes,onChange:e=>c({tribes:e}),items:B,listMaxHeight:"350px",portal:h,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:527,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:522,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:506,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Tribes",labelForSearchingInPopover:"tribes"}},{id:"allocation",element:u.jsxDEV(g,{placeholder:"Placeholder",size:"s",value:t.allocation,onChange:e=>c({allocation:e}),items:T,listMaxHeight:"350px",portal:h,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:554,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Allocation",labelForSearchingInPopover:"allocation"}},{id:"brics",element:u.jsxDEV(a.TooltipList,{groupLabel:"Брикс",fullWidth:!0,items:t.brics.map(e=>{const l=x.find(f=>f.value===e);return l==null?void 0:l.label}).filter(e=>!!e),trigger:t.brics.length>0?"hover":"none",mouseEnterDelay:750,frame:h,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(g,{placeholder:"Placeholder",isTargetAmount:!0,size:"s",multiple:!0,value:t.brics,onChange:e=>c({brics:e}),items:x,listMaxHeight:"350px",portal:h,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:596,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:591,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:577,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Brics",labelForSearchingInPopover:"brics"}},{id:"resetButton",element:u.jsxDEV(a.ResetAllFiltersButton,{isVisible:i.length>0,onClick:v,disabled:i.length===0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:623,columnNumber:13},void 0)}],[t.searchedV,t.switcher,t.blocks,t.tribes,t.allocation,t.brics,x,k,B,T,i.length,v]),Nu=r.useMemo(()=>({1754:{visible:["segments","search","switcher","blocks","tribes","allocation","resetButton"],inOverlay:["brics"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1578:{visible:["segments","search","switcher","blocks","tribes","resetButton"],inOverlay:["brics","allocation"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1486:{visible:["segments","search","switcher","blocks","resetButton"],inOverlay:["tribes","allocation","brics"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1260:{visible:["segments","search","switcher","resetButton"],inOverlay:["blocks","tribes","allocation","brics"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1068:{visible:["segments","search","resetButton"],inOverlay:["switcher","blocks","tribes","allocation","brics"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},960:{visible:["segments","search"],inOverlay:["switcher","blocks","allocation","tribes","brics"],hidden:["resetButton"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!0}},0:{visible:["segments","search"],inOverlay:["switcher","blocks","tribes","allocation","brics"],hidden:["resetButton"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!1,resetInPopoverFooter:!0}}}),[]),{visibleItems:$,overlayItems:I,modifications:Iu,customActions:q,hiddenItems:Ou,getItemStyle:Su,hasActiveFilters:Vu}=zu({items:yu,width:d.availableMainBlockWidth,breakpoints:Nu}),K=Vu(I,t),O=q.secondaryButtonVisible??!0,R=q.resetInPopoverFooter??!1,M=R?Ou.find(e=>e.id==="resetButton"):$.find(e=>e.id==="resetButton"),Pu=$.filter(e=>e.id!=="resetButton"),U=r.useMemo(()=>{if(!w.trim())return I;const e=w.toLowerCase();return I.filter(l=>{var f,J,Y;return(Y=(J=(f=l==null?void 0:l.metadata)==null?void 0:f.labelForSearchingInPopover)==null?void 0:J.toLowerCase())==null?void 0:Y.includes(e)})},[I,w]),G=r.useMemo(()=>{const e=[{value:"action1",label:"Действие 1"},{value:"action2",label:"Действие 2"}];return n&&!O&&e.push({value:"secondary",label:"Согласовать (второстепенное)"}),e},[O,n]),Tu=r.useCallback(()=>u.jsxDEV(u.Fragment,{children:[u.jsxDEV(a.DotsIconButton,{dropdownProps:{items:G},iconOrientation:"vertical"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:859,columnNumber:11},void 0),n&&O&&u.jsxDEV(L,{size:"s",view:"secondary",children:"Согласовать"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:868,columnNumber:13},void 0),u.jsxDEV(L,{size:"s",view:"accent",children:"Создать"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:874,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:857,columnNumber:9},void 0),[O,n,G]);return u.jsxDEV(Du,{defaultSelected:["item_0"],children:[n&&u.jsxDEV("div",{style:{marginBottom:16,padding:12,backgroundColor:"#f0f0f0",borderRadius:8,fontFamily:"monospace",fontSize:"12px",minHeight:"146px"},children:[u.jsxDEV("div",{children:u.jsxDEV("strong",{children:"📐 Размеры:"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:897,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:896,columnNumber:13},void 0),u.jsxDEV("div",{children:["Available width: ",Math.round(d.availableMainBlockWidth),"px"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:899,columnNumber:13},void 0),u.jsxDEV("div",{style:{marginTop:8},children:[u.jsxDEV("strong",{children:"✅ Видимые:"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:904,columnNumber:15},void 0)," ",$.map(e=>e.id).join(", ")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:903,columnNumber:13},void 0),I.length>0&&u.jsxDEV("div",{style:{color:"orange"},children:[u.jsxDEV("strong",{children:"📤 В popover:"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:909,columnNumber:17},void 0)," ",I.map(e=>e.id).join(", "),K&&" 🔴"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:908,columnNumber:15},void 0),u.jsxDEV("div",{style:{marginTop:8},children:[u.jsxDEV("div",{style:{color:O?"green":"red"},children:['🔘 Второстепенная кнопка "Согласовать" в правой части:'," ",O?"Видна":"В dropdown"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:915,columnNumber:15},void 0),u.jsxDEV("div",{style:{color:R?"orange":"green"},children:["🔄 Reset кнопка:"," ",R?"В footer popover":"В mainBlock"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:919,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:914,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:885,columnNumber:11},void 0),u.jsxDEV(a,{containerProps:{$css:{maxWidth:"calc(100vw - 32px)"}},onResize:H,mainBlock:u.jsxDEV(u.Fragment,{children:[Pu.map(e=>{const l=Iu[e.id],f=Su(l,d.availableMainBlockWidth);return u.jsxDEV("div",{style:{...f},children:e.element},e.id,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:941,columnNumber:19},void 0)}),u.jsxDEV(a.FiltersButtonWithPopover,{popoverProps:{ref:h},state:F,title:"Ещё фильтры",subtitle:"Какой-то сабтайтл, если нужен.",redSquare:K,searchable:!0,searchValue:E,onSearchChange:C,content:u.jsxDEV(u.Fragment,{children:U.map(e=>{var l,f;return u.jsxDEV("div",{style:{width:"100%"},children:[((l=e==null?void 0:e.metadata)==null?void 0:l.labelInPopoverFilter)&&u.jsxDEV(z,{style:{marginBottom:"8px"},children:(f=e==null?void 0:e.metadata)==null?void 0:f.labelInPopoverFilter},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:965,columnNumber:27},void 0),e.element]},e.id,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:963,columnNumber:23},void 0)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:961,columnNumber:19},void 0),emptySearchContent:U.length===0&&E?u.jsxDEV("div",{children:"По запросу ничего не найдено"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:976,columnNumber:21},void 0):null,footer:R&&M&&K?u.jsxDEV("div",{style:{display:"flex",width:"100%",justifyContent:"end"},children:M.element},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:983,columnNumber:21},void 0):void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:948,columnNumber:15},void 0),M&&!R&&(n?u.jsxDEV("div",{children:M.element},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:999,columnNumber:19},void 0):i.length>0&&M.element)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:931,columnNumber:13},void 0),listOfFilters:u.jsxDEV(a.ListOfFilters,{clearAll:v,opened:m,items:i,showResetAllFiltersButton:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1006,columnNumber:13},void 0),activeButtonsBlock:Tu(),usefulKnowledge:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:927,columnNumber:9},void 0),u.jsxDEV(xu,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1016,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:883,columnNumber:7},void 0)}},S={name:"FiltersActions без адаптивности",...W({previewSource:"shown",preCode:`
    import { createRows, type Row } from './tableData';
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
      switcher: false,
      blocks: [],
      tribes: [],
      allocation: '',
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

    ${Q("packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx","SegmentContentWrapper")}
        `}),render:()=>{const[s,o]=r.useReducer(Cu,wu),[n,t]=r.useState(!1),c=r.useRef(null),d=D("blocks",10),p=D("tribes",10),F=D("allocation",10),E=D("brics",10),{filterList:C,filterListOpened:w,clearAll:h}=vu({filters:s,options:{blocks:d,tribes:p,allocation:F,brics:E},updateFilters:(i,m)=>o({[i]:m}),filtersInfo:{searchedV:{label:"Поиск",clearedValue:""},switcher:{label:"Чекбокс",clearedValue:!1},blocks:{label:"Блок",clearedValue:[]},tribes:{label:"Трайб",clearedValue:[]},allocation:{label:"Аллокация",clearedValue:""},brics:{label:"Брикс",clearedValue:[]}},order:["switcher"]}),k=r.useMemo(()=>[{id:"segments",element:u.jsxDEV(ku,{hasBackground:!0,size:"xs",style:{marginRight:"8px"},children:Array(3).fill(0).map((i,m)=>u.jsxDEV(a.SegmentItem,{value:`item_${m}`,label:`Сегмент ${m+1}`},`item:${m}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1162,columnNumber:19},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1154,columnNumber:13},void 0)},{id:"search",element:u.jsxDEV(a.TextFieldSearch,{value:s.searchedV,onChange:i=>o({searchedV:i.target.value}),autoComplete:"off",placeholder:"Поиск",style:{marginRight:"8px"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1176,columnNumber:13},void 0)},{id:"switcher",element:u.jsxDEV(a.SwitcherFilter,{checked:s.switcher,label:"Активные",onChange:i=>o({switcher:i.target.checked})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1190,columnNumber:13},void 0)},{id:"allocation",element:u.jsxDEV(g,{size:"s",placeholder:"Allocation",value:s.allocation,onChange:i=>o({allocation:i}),items:F,listMaxHeight:"350px",portal:c,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1202,columnNumber:13},void 0)}],[s.searchedV,s.switcher,s.allocation,F]),B=r.useMemo(()=>[{id:"blocks",element:u.jsxDEV(a.TooltipList,{groupLabel:"Блок",fullWidth:!0,items:s.blocks.map(i=>{const m=d.find(v=>v.value===i);return m==null?void 0:m.label}).filter(i=>!!i),trigger:s.blocks.length>0?"hover":"none",mouseEnterDelay:750,frame:c,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(g,{isTargetAmount:!0,size:"s",multiple:!0,value:s.blocks,onChange:i=>o({blocks:i}),items:d,listMaxHeight:"350px",portal:c,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1251,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1246,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1230,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Blocks"}},{id:"tribes",element:u.jsxDEV(a.TooltipList,{groupLabel:"Трайб",fullWidth:!0,items:s.tribes.map(i=>{const m=p.find(v=>v.value===i);return m==null?void 0:m.label}).filter(i=>!!i),trigger:s.tribes.length>0?"hover":"none",mouseEnterDelay:750,frame:c,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(g,{isTargetAmount:!0,size:"s",multiple:!0,value:s.tribes,onChange:i=>o({tribes:i}),items:p,listMaxHeight:"350px",portal:c,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1295,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1290,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1274,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Tribes"}},{id:"brics",element:u.jsxDEV(a.TooltipList,{groupLabel:"Брикс",fullWidth:!0,items:s.brics.map(i=>{const m=E.find(v=>v.value===i);return m==null?void 0:m.label}).filter(i=>!!i),trigger:s.brics.length>0?"hover":"none",mouseEnterDelay:750,frame:c,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(g,{isTargetAmount:!0,size:"s",multiple:!0,value:s.brics,onChange:i=>o({brics:i}),items:E,listMaxHeight:"350px",portal:c,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1337,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1332,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1318,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Brics"}}],[s.blocks,s.tribes,s.brics,E,d,p]),T=B.some(i=>i.id==="blocks"?s.blocks.length>0:i.id==="tribes"?s.tribes.length>0:i.id==="brics"?s.brics.length>0:!1),x=r.useMemo(()=>[{value:"action1",label:"Действие 1"},{value:"action2",label:"Действие 2"}],[]),H=r.useCallback(()=>u.jsxDEV(u.Fragment,{children:[u.jsxDEV(a.DotsIconButton,{dropdownProps:{items:x},iconOrientation:"vertical"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1387,columnNumber:11},void 0),u.jsxDEV(L,{size:"s",view:"secondary",children:"Согласовать"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1395,columnNumber:11},void 0),u.jsxDEV(L,{size:"s",view:"accent",children:"Создать"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1400,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1385,columnNumber:9},void 0),[x]);return u.jsxDEV(Du,{defaultSelected:["item_0"],children:[u.jsxDEV(a,{mainBlock:u.jsxDEV(u.Fragment,{children:[k.map(i=>u.jsxDEV("div",{children:i.element},i.id,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1415,columnNumber:17},void 0)),u.jsxDEV(a.FilterPopover,{popoverProps:{ref:c},state:[n,t],title:"Дополнительные фильтры",subtitle:"Фильтры с множественным выбором",redSquare:T,content:u.jsxDEV(u.Fragment,{children:B.map(i=>{var m;return u.jsxDEV("div",{style:{width:"100%",marginBottom:"16px"},children:[u.jsxDEV(z,{style:{marginBottom:"8px"},children:(m=i==null?void 0:i.metadata)==null?void 0:m.labelInPopoverFilter},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1435,columnNumber:25},void 0),i.element]},i.id,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1431,columnNumber:23},void 0)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1429,columnNumber:19},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1419,columnNumber:15},void 0),u.jsxDEV(a.ResetAllFiltersButton,{isVisible:C.length>0,onClick:h,disabled:C.length===0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1446,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1412,columnNumber:13},void 0),listOfFilters:u.jsxDEV(a.ListOfFilters,{clearAll:h,opened:w,items:C,showResetAllFiltersButton:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1454,columnNumber:13},void 0),activeButtonsBlock:H()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1410,columnNumber:9},void 0),u.jsxDEV(xu,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1463,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1409,columnNumber:7},void 0)}},u4=`import { EventBusProvider, FiltersActions } from '@daisforge/ui';
import type { EventBus, FiltersActionsProps } from '@daisforge/ui';

export function Example({
  busInstance,
  compact,
  ...filtersActionsProps
}: FiltersActionsProps & { busInstance: EventBus; compact?: boolean }) {
  return (
    <EventBusProvider busInstance={busInstance}>
      <FiltersActions
        {...filtersActionsProps}
        usefulKnowledge={{ contentId: 'demo-app-page', compact }}
      />
    </EventBusProvider>
  );
}`,j={name:"FiltersActions с кнопкой «Полезно знать»",args:{usefulKnowledge:{contentId:Ru}},decorators:[(s,{args:o})=>{const{down:n}=Ku(),{usefulKnowledge:t}=o;return u.jsxDEV(ju,{children:u.jsxDEV(s,{args:{...o,usefulKnowledge:t&&{...t,compact:t.compact??n("l")}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1497,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1496,columnNumber:9},void 0)}],render:N.render,...(()=>{const s=W({code:u4,previewSource:"shown"});return{parameters:{..."parameters"in s?s.parameters:void 0,showAdaptiveDemoExtras:!1}}})(),play:({canvasElement:s})=>Mu({canvasElement:s},"Создать")},V={name:"FiltersActions с кастомным таргетом Popover",...W({previewSource:"shown",preCode:`
    import {
      FiltersActions,
      IconButton,
      IconSettingsFilter,
      Combobox,
      BodyS,
    } from '@daisforge/ui';
    import React, { useRef, useState } from 'react';

    ${Q("packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx","CustomTargetFiltersExample")}
        `}),render:()=>u.jsxDEV(Zu,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1553,columnNumber:17},void 0)},e4="500px !important",_=["Активный фильтр номер один","Активный фильтр номер два","Активный фильтр номер три","Активный фильтр номер четыре","Активный фильтр номер пять","Активный фильтр номер шесть"];function s4(){const[s,o]=r.useState(()=>_.map(()=>!1)),n=r.useCallback(d=>{o(p=>p.map((F,E)=>E===d?!F:F))},[]),t=r.useCallback(()=>{o(_.map(()=>!1))},[]),c=r.useMemo(()=>_.reduce((d,p,F)=>(s[F]&&d.push({id:F,label:p,onClick:()=>n(F)}),d),[]),[s,n]);return{activeFilters:s,toggleFilter:n,clearAll:t,items:c}}function t4(){const{activeFilters:s,toggleFilter:o,clearAll:n,items:t}=s4();return u.jsxDEV("div",{style:{padding:16},children:u.jsxDEV(a,{containerProps:{$css:{width:e4}},mainBlock:u.jsxDEV(u.Fragment,{children:_.map((c,d)=>u.jsxDEV(L,{size:"xs",view:"secondary",type:"button","data-testid":`arrows-test-toggle-filter-${d}`,onClick:()=>o(d),children:[s[d]?"✓":"-",s[d]??1]},c,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1617,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1615,columnNumber:11},this),listOfFilters:u.jsxDEV(a.ListOfFilters,{clearAll:n,opened:t.length>0,items:t,showResetAllFiltersButton:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1632,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1612,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1611,columnNumber:5},this)}const P={name:"Список применённых фильтров: стрелки-скролл появляются сами при переполнении",parameters:{screenshot:{skip:!0,skipReason:"Автопрокрутка меняется во времени; итоговое состояние проверяется в play"}},render:()=>u.jsxDEV(t4,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1665,columnNumber:17},void 0),play:async({canvasElement:s})=>{const o=Lu(s),n=()=>o.queryByLabelText("Следующий таб");await X(()=>{if(n())throw new Error("Стрелка «Следующий таб» не должна быть видна без активных фильтров")}),await A.click(o.getByTestId("arrows-test-toggle-filter-0")),await A.click(o.getByTestId("arrows-test-toggle-filter-1")),await A.click(o.getByTestId("arrows-test-toggle-filter-2")),await A.click(o.getByTestId("arrows-test-toggle-filter-3")),await A.click(o.getByTestId("arrows-test-toggle-filter-4")),await A.click(o.getByTestId("arrows-test-toggle-filter-5")),await X(()=>{if(!n())throw new Error("Стрелка «Следующий таб» не появилась сама после переполнения списка чипов активных фильтров")},{timeout:3e3}),await A.click(o.getByTestId("arrows-test-toggle-filter-2")),await A.click(o.getByTestId("arrows-test-toggle-filter-3")),await A.click(o.getByTestId("arrows-test-toggle-filter-4")),await A.click(o.getByTestId("arrows-test-toggle-filter-5")),await X(()=>{if(n())throw new Error("Стрелка «Следующий таб» осталась видна, хотя переполнения списка чипов больше нет")},{timeout:3e3})}};var Z,uu,eu,su,tu;N.parameters={...N.parameters,docs:{...(Z=N.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
      switcher: false,
      blocks: [],
      tribes: [],
      allocation: '',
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
  render: ({
    usefulKnowledge
  }, {
    parameters
  }) => {
    const showDemoExtras = parameters.showAdaptiveDemoExtras !== false;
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
              <div style={{
            color: resetInPopoverFooter ? 'orange' : 'green'
          }}>
                🔄 Reset кнопка:{' '}
                {resetInPopoverFooter ? 'В footer popover' : 'В mainBlock'}
              </div>
            </div>
          </div>}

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
              {resetButtonItem && !resetInPopoverFooter && (showDemoExtras ? <div>{resetButtonItem.element}</div> : filterList.length > 0 && resetButtonItem.element)}
            </>} listOfFilters={<FiltersActions.ListOfFilters clearAll={clearAll} opened={filterListOpened} items={filterList} showResetAllFiltersButton={false} />} activeButtonsBlock={renderActiveButtonsBlock()} usefulKnowledge={usefulKnowledge} />
        <SegmentContentWrapper />
      </SegmentProvider>;
  }
}`,...(eu=(uu=N.parameters)==null?void 0:uu.docs)==null?void 0:eu.source},description:{story:"Пример истории с адаптивным поведением на основе ширины mainBlock\n#####ℹ️ Для просмотра примера нажми `Show code`.",...(tu=(su=N.parameters)==null?void 0:su.docs)==null?void 0:tu.description}}};var iu,ou,nu,ru,lu;S.parameters={...S.parameters,docs:{...(iu=S.parameters)==null?void 0:iu.docs,source:{originalSource:`{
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
      Button,
      ColumnConfig,
      Flow,
      H2,
      IconButton,
      s,
      Table,
      Widget,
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
      switcher: false,
      blocks: [],
      tribes: [],
      allocation: '',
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
            </>} listOfFilters={<FiltersActions.ListOfFilters clearAll={clearAll} opened={filterListOpened} items={filterList} showResetAllFiltersButton={false} />} activeButtonsBlock={renderActiveButtonsBlock()} />
        <SegmentContentWrapper />
      </SegmentProvider>;
  }
}`,...(nu=(ou=S.parameters)==null?void 0:ou.docs)==null?void 0:nu.source},description:{story:"Пример использования FiltersActions без адаптивности с частичными фильтрами в Popover.\nОсновные фильтры видны статически, а последние 3 чекбокса (blocks, tribes, brics) скрыты в Popover кнопке.\n#####ℹ️ Для просмотра примера нажми `Show code`.",...(lu=(ru=S.parameters)==null?void 0:ru.docs)==null?void 0:lu.description}}};var au,cu,du;j.parameters={...j.parameters,docs:{...(au=j.parameters)==null?void 0:au.docs,source:{originalSource:`{
  name: 'FiltersActions с кнопкой «Полезно знать»',
  args: {
    usefulKnowledge: {
      contentId: demoKnowledgeContentId
    }
  },
  decorators: [(Story, {
    args
  }) => {
    const {
      down
    } = useBreakpoint();
    const {
      usefulKnowledge
    } = args;
    return <DemoKnowledgeProvider>
          <Story args={{
        ...args,
        usefulKnowledge: usefulKnowledge && {
          ...usefulKnowledge,
          compact: usefulKnowledge.compact ?? down('l')
        }
      }} />
        </DemoKnowledgeProvider>;
  }],
  render: FilterActionsStory.render,
  ...(() => {
    const source = storySourceDoc({
      code: usefulKnowledgeCode,
      previewSource: 'shown'
    });
    return {
      parameters: {
        ...('parameters' in source ? source.parameters : undefined),
        showAdaptiveDemoExtras: false
      }
    };
  })(),
  play: ({
    canvasElement
  }) => checkKnowledgeActionOrder({
    canvasElement
  }, 'Создать')
}`,...(du=(cu=j.parameters)==null?void 0:cu.docs)==null?void 0:du.source}}};var mu,bu,pu,Fu,hu;V.parameters={...V.parameters,docs:{...(mu=V.parameters)==null?void 0:mu.docs,source:{originalSource:`{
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
}`,...(pu=(bu=V.parameters)==null?void 0:bu.docs)==null?void 0:pu.source},description:{story:"Пример замены кнопки-таргета Popover собственным элементом через `renderTarget`.\nВместо дефолтной кнопки «Ещё фильтры» рендерится своя IconButton, при этом\nоткрытие Popover и красная точка-индикатор продолжают работать.\n#####ℹ️ Для просмотра примера нажми `Show code`.",...(hu=(Fu=V.parameters)==null?void 0:Fu.docs)==null?void 0:hu.description}}};var fu,Eu,Au,gu,Bu;P.parameters={...P.parameters,docs:{...(fu=P.parameters)==null?void 0:fu.docs,source:{originalSource:`{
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
}`,...(Au=(Eu=P.parameters)==null?void 0:Eu.docs)==null?void 0:Au.source},description:{story:`Регрессионный DOM-тест (без скриншотов): стрелки-скролл в блоке применённых
фильтров должны появляться сами - без ручного скролла пользователем мышью/
трекпадом - как только чипы перестают помещаться по ширине, и пропадать
обратно, когда чипов снова становится мало.

Компонент маунтится без активных фильтров в контейнере фиксированной ширины
(500px - для предсказуемого переполнения). Затем через play включается
несколько фильтров: чипы переполняют список -> должна появиться стрелка
«Следующий таб». После часть фильтров выключается обратно: переполнение
исчезает -> стрелка должна пропасть - тоже сама, без скролла.`,...(Bu=(gu=P.parameters)==null?void 0:gu.docs)==null?void 0:Bu.description}}};const i4=["FilterActionsStory","SimpleFiltersActionsStory","WithUsefulKnowledge","CustomTargetFiltersActionsStory","ScrollArrowsAppearWithoutManualScrollStory"],g4=Object.freeze(Object.defineProperty({__proto__:null,CustomTargetFiltersActionsStory:V,FilterActionsStory:N,ScrollArrowsAppearWithoutManualScrollStory:P,SimpleFiltersActionsStory:S,WithUsefulKnowledge:j,__namedExportsOrder:i4,default:Gu},Symbol.toStringTag,{value:"Module"}));export{g4 as F};
