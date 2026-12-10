import{b as u,r as l}from"./react-UEdzNlUe.js";import{g as q}from"./getFuncAsString-Dt58955V.js";import{s as K}from"./storySourceDoc-DI6d-aYW.js";import{D as yu,c as Ku,u as $u,K as Xu,d as Uu}from"./usefulKnowledgeStory-B5Ngc-hQ.js";import{w as Nu,a as _,u as A,e as uu}from"./index-Dgmteq0e.js";import{S as B}from"./Combobox-DkdxG5KE.js";import{u as Iu}from"./ListOfFilters-DCr88FjH.js";import{T as qu}from"./TextField-DMZSD2Aa.js";import{b as n,u as Qu}from"./FiltersActions-DfQd-N3G.js";import{d as Gu}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as Ju}from"./styled-components-BPgNlLKU.js";import{u as Yu}from"./utils-B9ySzT77.js";import{a2 as Ou,t as L,l as H,I as Zu,e as u4}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{dx as Su,dw as e4}from"./vendor-CZrWEE8O.js";import{d as s4}from"./@salutejs/plasma-icons-CnF5H68z.js";const t4={title:"Композиции/FiltersActions",component:n,parameters:{docs:{toc:!0}},tags:["!autodocs"]},Vu=(s,o)=>({...s,...o}),Pu={searchedV:"",switcher:!1,blocks:[],tribes:[],allocation:"",brics:[]},i4={searchedV:"Поиск",blocks:"Блок",tribes:"Трайб",allocation:"Аллокация",switcher:"Switcher filter",brics:"Брикс"},D=(s,o=10)=>l.useMemo(()=>Array(o).fill(0).map((r,i)=>({label:`${i4[s]} ${i+1}`,value:i.toString()})),[s,o]),b={width:"168px",style:{flexShrink:0}},y={width:"auto",style:{minWidth:"168px",maxWidth:"700px",flex:1}},o4=Ju.div({backgroundColor:"pink",borderRadius:Gu,minHeight:400,padding:16,marginTop:16});function n4(){const[s,o]=l.useState([]),[r,i]=l.useState([]),[c,d]=l.useState(!1),p=l.useRef(null),F=[{label:"Блок 1",value:"1"},{label:"Блок 2",value:"2"},{label:"Блок 3",value:"3"}],E=[{label:"Трайб 1",value:"1"},{label:"Трайб 2",value:"2"},{label:"Трайб 3",value:"3"}],w=s.length>0||r.length>0;return u.jsxDEV(n,{mainBlock:u.jsxDEV(n.FiltersButtonWithPopover,{popoverProps:{ref:p},state:[c,d],title:"Фильтры",subtitle:"Кастомный таргет через renderTarget",redSquare:w,renderTarget:({onClick:C,isOpen:h,isRedDotVisible:k,RedDot:g})=>u.jsxDEV(Zu,{onClick:C,size:"s",view:h?"accent":"secondary",style:{position:"relative"},children:[u.jsxDEV(s4,{size:"s"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:175,columnNumber:15},this),u.jsxDEV(g,{visible:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:176,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:169,columnNumber:13},this),content:u.jsxDEV(u.Fragment,{children:[u.jsxDEV("div",{style:{width:"100%"},children:[u.jsxDEV(H,{style:{marginBottom:"8px"},children:"Блок"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:182,columnNumber:17},this),u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(B,{size:"s",multiple:!0,isTargetAmount:!0,placeholder:"Блок",value:s,onChange:o,items:F,listMaxHeight:"350px",portal:p,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:184,columnNumber:19},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:183,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:181,columnNumber:15},this),u.jsxDEV("div",{style:{width:"100%"},children:[u.jsxDEV(H,{style:{marginBottom:"8px"},children:"Трайб"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:199,columnNumber:17},this),u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(B,{size:"s",multiple:!0,isTargetAmount:!0,placeholder:"Трайб",value:r,onChange:i,items:E,listMaxHeight:"350px",portal:p,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:201,columnNumber:19},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:200,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:198,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:180,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:162,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:160,columnNumber:5},this)}function Tu(){var c;const s=e4(),o=s==null?void 0:s.selectedSegmentItems[0],r=[{id:"item_0",bg:"pink",content:"Контент сегмента 1"},{id:"item_1",bg:"brown",content:"Контент сегмента 2"},{id:"item_2",bg:"darkgrey",content:"Контент сегмента 3"}],i=r.find(d=>d.id===o)||r[0];return u.jsxDEV(o4,{style:{backgroundColor:i?i.bg:"white"},children:[u.jsxDEV(u4,{children:["Segment ",(c=i==null?void 0:i.id)==null?void 0:c.split("_")[1]," "]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:240,columnNumber:7},this),u.jsxDEV("p",{children:i==null?void 0:i.content},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:241,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:235,columnNumber:5},this)}const N={name:"FiltersActions с адаптивностью",...K({previewSource:"shown",preCode:`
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

    ${q("packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx","SegmentContentWrapper")}


        `}),render:({activeButtonsBlock:s},{parameters:o})=>{const r=o.showAdaptiveDemoExtras!==!1,[i,c]=l.useReducer(Vu,Pu),[d,p]=l.useState({containerWidth:0,mainBlockWidth:0,buttonsBlockWidth:0,availableMainBlockWidth:0}),F=l.useState(!1),[E,w]=l.useState(""),C=Yu(E,300),h=l.useRef(null),k=D("blocks",10),g=D("tribes",10),T=D("allocation",10),x=D("brics",10),$=l.useCallback(e=>{p(e)},[p]),{filterList:t,filterListOpened:m,clearAll:v}=Iu({filters:i,options:{blocks:k,tribes:g,allocation:T,brics:x},updateFilters:(e,a)=>c({[e]:a}),filtersInfo:{searchedV:{label:"Поиск",clearedValue:""},switcher:{label:"Чекбокс",clearedValue:!1},blocks:{label:"Блок",clearedValue:[]},tribes:{label:"Трайб",clearedValue:[]},allocation:{label:"Аллокация",clearedValue:""},brics:{label:"Брикс",clearedValue:[]}},order:["switcher"]}),Ru=l.useMemo(()=>[{id:"segments",element:u.jsxDEV(Ou,{hasBackground:!0,size:"xs",style:{marginRight:"8px"},children:Array(3).fill(0).map((e,a)=>u.jsxDEV(n.SegmentItem,{value:`item_${a}`,label:`Сегмент${a+1}`},`item:${a}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:418,columnNumber:19},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:410,columnNumber:13},void 0)},{id:"search",element:u.jsxDEV(qu,{value:i.searchedV,onChange:e=>c({searchedV:e.target.value}),autoComplete:"off",style:{marginRight:"8px"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:432,columnNumber:13},void 0)},{id:"switcher",element:u.jsxDEV(n.SwitcherFilter,{checked:i.switcher,label:"Активные",onChange:e=>c({switcher:e.target.checked})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:445,columnNumber:13},void 0),metadata:{labelForSearchingInPopover:"switcher"}},{id:"blocks",element:u.jsxDEV(n.TooltipList,{groupLabel:"Блок",fullWidth:!0,items:i.blocks.map(e=>{const a=k.find(f=>f.value===e);return a==null?void 0:a.label}).filter(e=>!!e),trigger:i.blocks.length>0?"hover":"none",mouseEnterDelay:750,frame:h,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(B,{placeholder:"Placeholder",isTargetAmount:!0,size:"s",multiple:!0,value:i.blocks,onChange:e=>c({blocks:e}),items:k,listMaxHeight:"350px",portal:h,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:481,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:476,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:461,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Blocks",labelForSearchingInPopover:"blocks"}},{id:"tribes",element:u.jsxDEV(n.TooltipList,{groupLabel:"Трайб",fullWidth:!0,items:i.tribes.map(e=>{const a=g.find(f=>f.value===e);return a==null?void 0:a.label}).filter(e=>!!e),trigger:i.tribes.length>0?"hover":"none",mouseEnterDelay:750,frame:h,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(B,{placeholder:"Placeholder",isTargetAmount:!0,size:"s",multiple:!0,value:i.tribes,onChange:e=>c({tribes:e}),items:g,listMaxHeight:"350px",portal:h,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:529,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:524,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:508,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Tribes",labelForSearchingInPopover:"tribes"}},{id:"allocation",element:u.jsxDEV(B,{placeholder:"Placeholder",size:"s",value:i.allocation,onChange:e=>c({allocation:e}),items:T,listMaxHeight:"350px",portal:h,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:556,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Allocation",labelForSearchingInPopover:"allocation"}},{id:"brics",element:u.jsxDEV(n.TooltipList,{groupLabel:"Брикс",fullWidth:!0,items:i.brics.map(e=>{const a=x.find(f=>f.value===e);return a==null?void 0:a.label}).filter(e=>!!e),trigger:i.brics.length>0?"hover":"none",mouseEnterDelay:750,frame:h,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(B,{placeholder:"Placeholder",isTargetAmount:!0,size:"s",multiple:!0,value:i.brics,onChange:e=>c({brics:e}),items:x,listMaxHeight:"350px",portal:h,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:598,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:593,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:579,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Brics",labelForSearchingInPopover:"brics"}},{id:"resetButton",element:u.jsxDEV(n.ResetAllFiltersButton,{isVisible:t.length>0,onClick:v,disabled:t.length===0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:625,columnNumber:13},void 0)}],[i.searchedV,i.switcher,i.blocks,i.tribes,i.allocation,i.brics,x,k,g,T,t.length,v]),Mu=l.useMemo(()=>({1754:{visible:["segments","search","switcher","blocks","tribes","allocation","resetButton"],inOverlay:["brics"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1578:{visible:["segments","search","switcher","blocks","tribes","resetButton"],inOverlay:["brics","allocation"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1486:{visible:["segments","search","switcher","blocks","resetButton"],inOverlay:["tribes","allocation","brics"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1260:{visible:["segments","search","switcher","resetButton"],inOverlay:["blocks","tribes","allocation","brics"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},1068:{visible:["segments","search","resetButton"],inOverlay:["switcher","blocks","tribes","allocation","brics"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!1}},960:{visible:["segments","search"],inOverlay:["switcher","blocks","allocation","tribes","brics"],hidden:["resetButton"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!0,resetInPopoverFooter:!0}},0:{visible:["segments","search"],inOverlay:["switcher","blocks","tribes","allocation","brics"],hidden:["resetButton"],modifications:{segments:{width:"auto"},search:y,blocks:b,tribes:b,allocation:b},customActions:{secondaryButtonVisible:!1,resetInPopoverFooter:!0}}}),[]),{visibleItems:X,overlayItems:I,modifications:ju,customActions:Q,hiddenItems:Lu,getItemStyle:Wu,hasActiveFilters:_u}=Qu({items:Ru,width:d.availableMainBlockWidth,breakpoints:Mu}),U=_u(I,i),O=Q.secondaryButtonVisible??!0,R=Q.resetInPopoverFooter??!1,W=R?Lu.find(e=>e.id==="resetButton"):X.find(e=>e.id==="resetButton"),zu=X.filter(e=>e.id!=="resetButton"),G=l.useMemo(()=>{if(!C.trim())return I;const e=C.toLowerCase();return I.filter(a=>{var f,Y,Z;return(Z=(Y=(f=a==null?void 0:a.metadata)==null?void 0:f.labelForSearchingInPopover)==null?void 0:Y.toLowerCase())==null?void 0:Z.includes(e)})},[I,C]),J=l.useMemo(()=>{const e=[{value:"action1",label:"Действие 1"},{value:"action2",label:"Действие 2"}];return r&&!O&&e.push({value:"secondary",label:"Согласовать (второстепенное)"}),e},[O,r]),Hu=l.useCallback(()=>u.jsxDEV(u.Fragment,{children:[u.jsxDEV(n.DotsIconButton,{dropdownProps:{items:J},iconOrientation:"vertical"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:861,columnNumber:11},void 0),r&&O&&u.jsxDEV(L,{size:"s",view:"secondary",children:"Согласовать"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:870,columnNumber:13},void 0),u.jsxDEV(L,{size:"s",view:"accent",children:"Создать"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:876,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:859,columnNumber:9},void 0),[O,r,J]);return u.jsxDEV(Su,{defaultSelected:["item_0"],children:[r&&u.jsxDEV("div",{style:{marginBottom:16,padding:12,backgroundColor:"#f0f0f0",borderRadius:8,fontFamily:"monospace",fontSize:"12px",minHeight:"146px"},children:[u.jsxDEV("div",{children:u.jsxDEV("strong",{children:"📐 Размеры:"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:899,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:898,columnNumber:13},void 0),u.jsxDEV("div",{children:["Available width: ",Math.round(d.availableMainBlockWidth),"px"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:901,columnNumber:13},void 0),u.jsxDEV("div",{style:{marginTop:8},children:[u.jsxDEV("strong",{children:"✅ Видимые:"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:906,columnNumber:15},void 0)," ",X.map(e=>e.id).join(", ")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:905,columnNumber:13},void 0),I.length>0&&u.jsxDEV("div",{style:{color:"orange"},children:[u.jsxDEV("strong",{children:"📤 В popover:"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:911,columnNumber:17},void 0)," ",I.map(e=>e.id).join(", "),U&&" 🔴"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:910,columnNumber:15},void 0),u.jsxDEV("div",{style:{marginTop:8},children:[u.jsxDEV("div",{style:{color:O?"green":"red"},children:['🔘 Второстепенная кнопка "Согласовать" в правой части:'," ",O?"Видна":"В dropdown"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:917,columnNumber:15},void 0),u.jsxDEV("div",{style:{color:R?"orange":"green"},children:["🔄 Reset кнопка:"," ",R?"В footer popover":"В mainBlock"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:921,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:916,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:887,columnNumber:11},void 0),u.jsxDEV(n,{containerProps:{$css:{maxWidth:"calc(100vw - 32px)"}},onResize:$,mainBlock:u.jsxDEV(u.Fragment,{children:[zu.map(e=>{const a=ju[e.id],f=Wu(a,d.availableMainBlockWidth);return u.jsxDEV("div",{style:{...f},children:e.element},e.id,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:943,columnNumber:19},void 0)}),u.jsxDEV(n.FiltersButtonWithPopover,{popoverProps:{ref:h},state:F,title:"Ещё фильтры",subtitle:"Какой-то сабтайтл, если нужен.",redSquare:U,searchable:!0,searchValue:E,onSearchChange:w,content:u.jsxDEV(u.Fragment,{children:G.map(e=>{var a,f;return u.jsxDEV("div",{style:{width:"100%"},children:[((a=e==null?void 0:e.metadata)==null?void 0:a.labelInPopoverFilter)&&u.jsxDEV(H,{style:{marginBottom:"8px"},children:(f=e==null?void 0:e.metadata)==null?void 0:f.labelInPopoverFilter},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:967,columnNumber:27},void 0),e.element]},e.id,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:965,columnNumber:23},void 0)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:963,columnNumber:19},void 0),emptySearchContent:G.length===0&&E?u.jsxDEV("div",{children:"По запросу ничего не найдено"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:978,columnNumber:21},void 0):null,footer:R&&W&&U?u.jsxDEV("div",{style:{display:"flex",width:"100%",justifyContent:"end"},children:W.element},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:985,columnNumber:21},void 0):void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:950,columnNumber:15},void 0),W&&!R&&u.jsxDEV("div",{children:W.element},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:999,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:933,columnNumber:13},void 0),listOfFilters:u.jsxDEV(n.ListOfFilters,{clearAll:v,opened:m,items:t,showResetAllFiltersButton:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1004,columnNumber:13},void 0),activeButtonsBlock:u.jsxDEV(u.Fragment,{children:[s,Hu()]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1012,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:929,columnNumber:9},void 0),u.jsxDEV(Tu,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1018,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:885,columnNumber:7},void 0)}},S={name:"FiltersActions без адаптивности",...K({previewSource:"shown",preCode:`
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

    ${q("packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx","SegmentContentWrapper")}
        `}),render:()=>{const[s,o]=l.useReducer(Vu,Pu),[r,i]=l.useState(!1),c=l.useRef(null),d=D("blocks",10),p=D("tribes",10),F=D("allocation",10),E=D("brics",10),{filterList:w,filterListOpened:C,clearAll:h}=Iu({filters:s,options:{blocks:d,tribes:p,allocation:F,brics:E},updateFilters:(t,m)=>o({[t]:m}),filtersInfo:{searchedV:{label:"Поиск",clearedValue:""},switcher:{label:"Чекбокс",clearedValue:!1},blocks:{label:"Блок",clearedValue:[]},tribes:{label:"Трайб",clearedValue:[]},allocation:{label:"Аллокация",clearedValue:""},brics:{label:"Брикс",clearedValue:[]}},order:["switcher"]}),k=l.useMemo(()=>[{id:"segments",element:u.jsxDEV(Ou,{hasBackground:!0,size:"xs",style:{marginRight:"8px"},children:Array(3).fill(0).map((t,m)=>u.jsxDEV(n.SegmentItem,{value:`item_${m}`,label:`Сегмент ${m+1}`},`item:${m}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1164,columnNumber:19},void 0))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1156,columnNumber:13},void 0)},{id:"search",element:u.jsxDEV(n.TextFieldSearch,{value:s.searchedV,onChange:t=>o({searchedV:t.target.value}),autoComplete:"off",placeholder:"Поиск",style:{marginRight:"8px"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1178,columnNumber:13},void 0)},{id:"switcher",element:u.jsxDEV(n.SwitcherFilter,{checked:s.switcher,label:"Активные",onChange:t=>o({switcher:t.target.checked})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1192,columnNumber:13},void 0)},{id:"allocation",element:u.jsxDEV(B,{size:"s",placeholder:"Allocation",value:s.allocation,onChange:t=>o({allocation:t}),items:F,listMaxHeight:"350px",portal:c,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1204,columnNumber:13},void 0)}],[s.searchedV,s.switcher,s.allocation,F]),g=l.useMemo(()=>[{id:"blocks",element:u.jsxDEV(n.TooltipList,{groupLabel:"Блок",fullWidth:!0,items:s.blocks.map(t=>{const m=d.find(v=>v.value===t);return m==null?void 0:m.label}).filter(t=>!!t),trigger:s.blocks.length>0?"hover":"none",mouseEnterDelay:750,frame:c,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(B,{isTargetAmount:!0,size:"s",multiple:!0,value:s.blocks,onChange:t=>o({blocks:t}),items:d,listMaxHeight:"350px",portal:c,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1253,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1248,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1232,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Blocks"}},{id:"tribes",element:u.jsxDEV(n.TooltipList,{groupLabel:"Трайб",fullWidth:!0,items:s.tribes.map(t=>{const m=p.find(v=>v.value===t);return m==null?void 0:m.label}).filter(t=>!!t),trigger:s.tribes.length>0?"hover":"none",mouseEnterDelay:750,frame:c,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(B,{isTargetAmount:!0,size:"s",multiple:!0,value:s.tribes,onChange:t=>o({tribes:t}),items:p,listMaxHeight:"350px",portal:c,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1297,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1292,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1276,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Tribes"}},{id:"brics",element:u.jsxDEV(n.TooltipList,{groupLabel:"Брикс",fullWidth:!0,items:s.brics.map(t=>{const m=E.find(v=>v.value===t);return m==null?void 0:m.label}).filter(t=>!!t),trigger:s.brics.length>0?"hover":"none",mouseEnterDelay:750,frame:c,children:u.jsxDEV("div",{style:{width:"100%"},children:u.jsxDEV(B,{isTargetAmount:!0,size:"s",multiple:!0,value:s.brics,onChange:t=>o({brics:t}),items:E,listMaxHeight:"350px",portal:c,zIndex:"9001"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1339,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1334,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1320,columnNumber:13},void 0),metadata:{labelInPopoverFilter:"Brics"}}],[s.blocks,s.tribes,s.brics,E,d,p]),T=g.some(t=>t.id==="blocks"?s.blocks.length>0:t.id==="tribes"?s.tribes.length>0:t.id==="brics"?s.brics.length>0:!1),x=l.useMemo(()=>[{value:"action1",label:"Действие 1"},{value:"action2",label:"Действие 2"}],[]),$=l.useCallback(()=>u.jsxDEV(u.Fragment,{children:[u.jsxDEV(n.DotsIconButton,{dropdownProps:{items:x},iconOrientation:"vertical"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1389,columnNumber:11},void 0),u.jsxDEV(L,{size:"s",view:"secondary",children:"Согласовать"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1397,columnNumber:11},void 0),u.jsxDEV(L,{size:"s",view:"accent",children:"Создать"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1402,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1387,columnNumber:9},void 0),[x]);return u.jsxDEV(Su,{defaultSelected:["item_0"],children:[u.jsxDEV(n,{mainBlock:u.jsxDEV(u.Fragment,{children:[k.map(t=>u.jsxDEV("div",{children:t.element},t.id,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1417,columnNumber:17},void 0)),u.jsxDEV(n.FilterPopover,{popoverProps:{ref:c},state:[r,i],title:"Дополнительные фильтры",subtitle:"Фильтры с множественным выбором",redSquare:T,content:u.jsxDEV(u.Fragment,{children:g.map(t=>{var m;return u.jsxDEV("div",{style:{width:"100%",marginBottom:"16px"},children:[u.jsxDEV(H,{style:{marginBottom:"8px"},children:(m=t==null?void 0:t.metadata)==null?void 0:m.labelInPopoverFilter},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1437,columnNumber:25},void 0),t.element]},t.id,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1433,columnNumber:23},void 0)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1431,columnNumber:19},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1421,columnNumber:15},void 0),u.jsxDEV(n.ResetAllFiltersButton,{isVisible:w.length>0,onClick:h,disabled:w.length===0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1448,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1414,columnNumber:13},void 0),listOfFilters:u.jsxDEV(n.ListOfFilters,{clearAll:h,opened:C,items:w,showResetAllFiltersButton:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1456,columnNumber:13},void 0),activeButtonsBlock:$()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1412,columnNumber:9},void 0),u.jsxDEV(Tu,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1465,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1411,columnNumber:7},void 0)}},r4=`import { Button, FiltersActions } from '@daisforge/ui';
import type { DropdownItemOption, FiltersActionsProps } from '@daisforge/ui';
import styled from 'styled-components';

const KnowledgeButtonWrapper = styled.div({
  display: 'flex',
  marginRight: 8,
  '&:empty': { display: 'none' },
});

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
          <KnowledgeButtonWrapper>
            <FiltersActions.UsefulKnowledgeButton contentId="my-tasks-list" compact={compact} />
          </KnowledgeButtonWrapper>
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
}`,eu=K({code:r4,previewSource:"shown"},"all"),M={name:"FiltersActions с кнопкой «Полезно знать»",decorators:[(s,{args:o})=>{const{compact:r}=$u();return u.jsxDEV(yu,{children:u.jsxDEV(s,{args:{...o,activeButtonsBlock:u.jsxDEV(Xu,{children:u.jsxDEV(n.UsefulKnowledgeButton,{contentId:Uu,compact:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1530,columnNumber:19},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1529,columnNumber:17},void 0)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1525,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1524,columnNumber:9},void 0)}],render:N.render,parameters:{..."parameters"in eu?eu.parameters:{},showAdaptiveDemoExtras:!1},play:({canvasElement:s})=>Ku({canvasElement:s},"Создать")},j={name:"FiltersActions без доступного контента",render:function(){const[o,r]=l.useState();return u.jsxDEV(yu,{children:[u.jsxDEV(n,{mainBlock:u.jsxDEV("span",{children:"Панель фильтров"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1558,columnNumber:22},this),activeButtonsBlock:u.jsxDEV(n.UsefulKnowledgeButton,{contentId:"unavailable-content"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1560,columnNumber:13},this),onResize:i=>r(i.buttonsBlockWidth)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1557,columnNumber:9},this),u.jsxDEV("output",{"aria-label":"Ширина блока действий",children:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1566,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1556,columnNumber:7},this)},play:async({canvasElement:s})=>{const o=Nu(s);await _(()=>uu(o.getByLabelText("Ширина блока действий")).toHaveTextContent(/^0$/u)),await uu(o.queryByRole("button",{name:"Полезно знать"})).not.toBeInTheDocument()}},V={name:"FiltersActions с кастомным таргетом Popover",...K({previewSource:"shown",preCode:`
    import {
      FiltersActions,
      IconButton,
      IconSettingsFilter,
      Combobox,
      BodyS,
    } from '@daisforge/ui';
    import React, { useRef, useState } from 'react';

    ${q("packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx","CustomTargetFiltersExample")}
        `}),render:()=>u.jsxDEV(n4,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1609,columnNumber:17},void 0)},l4="500px !important",z=["Активный фильтр номер один","Активный фильтр номер два","Активный фильтр номер три","Активный фильтр номер четыре","Активный фильтр номер пять","Активный фильтр номер шесть"];function a4(){const[s,o]=l.useState(()=>z.map(()=>!1)),r=l.useCallback(d=>{o(p=>p.map((F,E)=>E===d?!F:F))},[]),i=l.useCallback(()=>{o(z.map(()=>!1))},[]),c=l.useMemo(()=>z.reduce((d,p,F)=>(s[F]&&d.push({id:F,label:p,onClick:()=>r(F)}),d),[]),[s,r]);return{activeFilters:s,toggleFilter:r,clearAll:i,items:c}}function c4(){const{activeFilters:s,toggleFilter:o,clearAll:r,items:i}=a4();return u.jsxDEV("div",{style:{padding:16},children:u.jsxDEV(n,{containerProps:{$css:{width:l4}},mainBlock:u.jsxDEV(u.Fragment,{children:z.map((c,d)=>u.jsxDEV(L,{size:"xs",view:"secondary",type:"button","data-testid":`arrows-test-toggle-filter-${d}`,onClick:()=>o(d),children:[s[d]?"✓":"-",s[d]??1]},c,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1673,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1671,columnNumber:11},this),listOfFilters:u.jsxDEV(n.ListOfFilters,{clearAll:r,opened:i.length>0,items:i,showResetAllFiltersButton:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1688,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1668,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1667,columnNumber:5},this)}const P={name:"Список применённых фильтров: стрелки-скролл появляются сами при переполнении",parameters:{screenshot:{skip:!0,skipReason:"Автопрокрутка меняется во времени; итоговое состояние проверяется в play"}},render:()=>u.jsxDEV(c4,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx",lineNumber:1721,columnNumber:17},void 0),play:async({canvasElement:s})=>{const o=Nu(s),r=()=>o.queryByLabelText("Следующий таб");await _(()=>{if(r())throw new Error("Стрелка «Следующий таб» не должна быть видна без активных фильтров")}),await A.click(o.getByTestId("arrows-test-toggle-filter-0")),await A.click(o.getByTestId("arrows-test-toggle-filter-1")),await A.click(o.getByTestId("arrows-test-toggle-filter-2")),await A.click(o.getByTestId("arrows-test-toggle-filter-3")),await A.click(o.getByTestId("arrows-test-toggle-filter-4")),await A.click(o.getByTestId("arrows-test-toggle-filter-5")),await _(()=>{if(!r())throw new Error("Стрелка «Следующий таб» не появилась сама после переполнения списка чипов активных фильтров")},{timeout:3e3}),await A.click(o.getByTestId("arrows-test-toggle-filter-2")),await A.click(o.getByTestId("arrows-test-toggle-filter-3")),await A.click(o.getByTestId("arrows-test-toggle-filter-4")),await A.click(o.getByTestId("arrows-test-toggle-filter-5")),await _(()=>{if(r())throw new Error("Стрелка «Следующий таб» осталась видна, хотя переполнения списка чипов больше нет")},{timeout:3e3})}};var su,tu,iu,ou,nu;N.parameters={...N.parameters,docs:{...(su=N.parameters)==null?void 0:su.docs,source:{originalSource:`{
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
    activeButtonsBlock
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
              {resetButtonItem && !resetInPopoverFooter && <div>{resetButtonItem.element}</div>}
            </>} listOfFilters={<FiltersActions.ListOfFilters clearAll={clearAll} opened={filterListOpened} items={filterList} showResetAllFiltersButton={false} />} activeButtonsBlock={<>
              {activeButtonsBlock}
              {renderActiveButtonsBlock()}
            </>} />
        <SegmentContentWrapper />
      </SegmentProvider>;
  }
}`,...(iu=(tu=N.parameters)==null?void 0:tu.docs)==null?void 0:iu.source},description:{story:"Пример истории с адаптивным поведением на основе ширины mainBlock\n#####ℹ️ Для просмотра примера нажми `Show code`.",...(nu=(ou=N.parameters)==null?void 0:ou.docs)==null?void 0:nu.description}}};var ru,lu,au,cu,du;S.parameters={...S.parameters,docs:{...(ru=S.parameters)==null?void 0:ru.docs,source:{originalSource:`{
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
}`,...(au=(lu=S.parameters)==null?void 0:lu.docs)==null?void 0:au.source},description:{story:"Пример использования FiltersActions без адаптивности с частичными фильтрами в Popover.\nОсновные фильтры видны статически, а последние 3 чекбокса (blocks, tribes, brics) скрыты в Popover кнопке.\n#####ℹ️ Для просмотра примера нажми `Show code`.",...(du=(cu=S.parameters)==null?void 0:cu.docs)==null?void 0:du.description}}};var mu,bu,pu;M.parameters={...M.parameters,docs:{...(mu=M.parameters)==null?void 0:mu.docs,source:{originalSource:`{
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
        activeButtonsBlock: <KnowledgeButtonWrapper>
                  <FiltersActions.UsefulKnowledgeButton contentId={demoKnowledgeContentId} compact={compact} />
                </KnowledgeButtonWrapper>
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
}`,...(pu=(bu=M.parameters)==null?void 0:bu.docs)==null?void 0:pu.source}}};var Fu,hu,fu;j.parameters={...j.parameters,docs:{...(Fu=j.parameters)==null?void 0:Fu.docs,source:{originalSource:`{
  name: 'FiltersActions без доступного контента',
  render: function WithUnavailableKnowledge() {
    const [buttonsBlockWidth, setButtonsBlockWidth] = useState<number>();
    return <DemoKnowledgeProvider>
        <FiltersActions mainBlock={<span>Панель фильтров</span>} activeButtonsBlock={<FiltersActions.UsefulKnowledgeButton contentId="unavailable-content" />} onResize={dimensions => setButtonsBlockWidth(dimensions.buttonsBlockWidth)} />
        <output aria-label="Ширина блока действий">{buttonsBlockWidth}</output>
      </DemoKnowledgeProvider>;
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
}`,...(fu=(hu=j.parameters)==null?void 0:hu.docs)==null?void 0:fu.source}}};var Eu,Au,Bu,gu,vu;V.parameters={...V.parameters,docs:{...(Eu=V.parameters)==null?void 0:Eu.docs,source:{originalSource:`{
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
}`,...(Bu=(Au=V.parameters)==null?void 0:Au.docs)==null?void 0:Bu.source},description:{story:"Пример замены кнопки-таргета Popover собственным элементом через `renderTarget`.\nВместо дефолтной кнопки «Ещё фильтры» рендерится своя IconButton, при этом\nоткрытие Popover и красная точка-индикатор продолжают работать.\n#####ℹ️ Для просмотра примера нажми `Show code`.",...(vu=(gu=V.parameters)==null?void 0:gu.docs)==null?void 0:vu.description}}};var ku,Du,wu,Cu,xu;P.parameters={...P.parameters,docs:{...(ku=P.parameters)==null?void 0:ku.docs,source:{originalSource:`{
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
}`,...(wu=(Du=P.parameters)==null?void 0:Du.docs)==null?void 0:wu.source},description:{story:`Регрессионный DOM-тест (без скриншотов): стрелки-скролл в блоке применённых
фильтров должны появляться сами - без ручного скролла пользователем мышью/
трекпадом - как только чипы перестают помещаться по ширине, и пропадать
обратно, когда чипов снова становится мало.

Компонент маунтится без активных фильтров в контейнере фиксированной ширины
(500px - для предсказуемого переполнения). Затем через play включается
несколько фильтров: чипы переполняют список -> должна появиться стрелка
«Следующий таб». После часть фильтров выключается обратно: переполнение
исчезает -> стрелка должна пропасть - тоже сама, без скролла.`,...(xu=(Cu=P.parameters)==null?void 0:Cu.docs)==null?void 0:xu.description}}};const d4=["FilterActionsStory","SimpleFiltersActionsStory","WithUsefulKnowledge","WithUnavailableKnowledge","CustomTargetFiltersActionsStory","ScrollArrowsAppearWithoutManualScrollStory"],x4=Object.freeze(Object.defineProperty({__proto__:null,CustomTargetFiltersActionsStory:V,FilterActionsStory:N,ScrollArrowsAppearWithoutManualScrollStory:P,SimpleFiltersActionsStory:S,WithUnavailableKnowledge:j,WithUsefulKnowledge:M,__namedExportsOrder:d4,default:t4},Symbol.toStringTag,{value:"Module"}));export{x4 as F};
