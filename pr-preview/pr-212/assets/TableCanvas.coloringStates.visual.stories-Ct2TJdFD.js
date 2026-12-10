import{r as W,b as _}from"./react-UEdzNlUe.js";import{c as rr}from"./tableData-DKA5H0bF.js";import{T as ar}from"./TableCanvas-Dbkgibos.js";import{c as s,s as u,h as i,d as O,g as ur,a as tr,m as nr}from"./visual-helpers-CpY530oS.js";import"./_commonjsHelpers-BosuxZz1.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./utils-jLvLYJxn.js";import"./styled-components-BPgNlLKU.js";import"./react-is-CJ4CjPIR.js";import"./vendor-CZrWEE8O.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-DcpuUoX7.js";import"./@salutejs/plasma-icons-gMxe_GlC.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-l7JCb81r.js";import"./Box-BoXglW4y.js";import"./Collapse-CsyVJFAD.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-zqE9ZzKI.js";import"./TableGlide-D4R54lPl.js";import"./@daisforge/glide-data-grid-CWVh1jmw.js";import"./preload-helper-BYI3iWQw.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-B92M5gM2.js";import"./sharedUiSearch-BydN4M2E.js";import"./TextField-DZGS8q1w.js";import"./sharedUtilsInputs-CGjdpUFP.js";import"./Typography-CdVJdXF-.js";import"./ListOfFilters-DVdCTCGe.js";import"./FiltersActions-BBdHymaF.js";import"./IconButton-kSjI-UYL.js";import"./Tooltip-DXBr5zpC.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-Sg8s2khj.js";import"./NumberFormat-CDdGwuTg.js";import"./EmptyState-YKO46sB0.js";import"./unidentified@3x-C184aAcK.js";import"./ErrorPage-DWWlNnAE.js";import"./Autocomplete-BrQY1lER.js";import"./index-Dgmteq0e.js";import"./index-BFB8ouFt.js";const aa={title:"Локальные компоненты/TableCanvas/ColoringStates/Визуальные тесты",tags:["!autodocs"]},L=W.createRef(),d={headerH:33,rowH:32,numW:32,colW:120,extraServiceCols:2,extraServiceW:32},N=rr().slice(0,6),sr=[{type:"bottom",values:[{columnId:"id",value:"Итого"},{columnId:"task",value:`строк: ${N.length}`},{columnId:"complete",value:"263"}]}],p=({row:a,column:e})=>{var r;return((r=a.values.find(f=>f.columnId===e.key))==null?void 0:r.value)??""},or={Critical:"bgCellNegative",High:"bgCellWarning",Medium:"bgCellInfo",Low:"bgCellPositive"},cr=(a,e)=>{const r=or[a];return r?{bgCell:e[r]}:void 0},ir=[{key:"id",name:"ID",width:d.colW,renderSummaryCell:p},{key:"task",name:"Task (edit)",width:d.colW,renderSummaryCell:p,editingCell:{component:"inputString",editable:!0,error:{value:a=>Number(a.id)%7===0}}},{key:"priority",name:"Priority",width:d.colW,renderSummaryCell:p,themeOverride:({row:a,theme:e})=>cr(a.priority,e)},{key:"issueType",name:"Type",width:d.colW,renderSummaryCell:p},{key:"complete",name:"% (edit)",width:d.colW,renderSummaryCell:p,editingCell:{component:"inputNumber",editable:!0}}],t=(a={})=>()=>{const e=new Set(a.preCheckedRows??[]),r=W.useState(()=>new Set(N.filter((c,er)=>e.has(er)).map(c=>c.id))),[f,Ze]=W.useState(()=>[...N]);return _.jsxDEV("div",{style:{padding:8},children:_.jsxDEV(ar,{refTable:L,tableConfig:{containerStyle:{height:"352px",width:"720px"},rowSize:{default:"medium",showInControl:!1},rowMarkers:{startIndex:1},summaryRows:{showDefault:!0,showInControl:!1},cellsSelection:{mode:"range-cell"},highlightActiveType:a.highlightActiveType??"row",selecting:{state:r,rowKeyGetter:c=>c.id},editing:{onRowsChange:c=>Ze([...c]),rowKeyGetter:c=>c.id,defaultEnabled:!0}},columnConfig:ir,bottomSummaryRows:sr,rows:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.ColoringStates/TableCanvas.coloringStates.visual.stories.tsx",lineNumber:158,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.ColoringStates/TableCanvas.coloringStates.visual.stories.tsx",lineNumber:157,columnNumber:7},void 0)},l={parameters:{screenshot:{keepState:!0}}},o=a=>({parameters:{forcedTheme:a}}),n=async({canvasElement:a})=>{const e=await ur(a);return await tr(L),{el:e,p:nr(e,L,d)}},m={name:"Покой — все типы ячеек",render:t()},w={name:"Hover строки (включён по умолчанию)",...l,render:t(),play:async a=>{const{el:e,p:r}=await n(a);i(e,r.cell(3,2)),await u()}},g={name:"Отмеченные чекбоксом строки — покой",render:t({preCheckedRows:[1,3]})},h={name:"Отмеченная строка под курсором",...l,render:t({preCheckedRows:[1,3]}),play:async a=>{const{el:e,p:r}=await n(a);i(e,r.cell(3,1)),await u()}},y={name:"Выбранная строка — покой (без курсора)",render:t(),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(3,2)),await u()}},k={name:"Выбранная строка под курсором (hover2 у цветных)",...l,render:t(),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(3,2)),await u(),i(e,r.cell(0,2)),await u()}},C={name:"Выбранная строка с нажатым чекбоксом",render:t({preCheckedRows:[2]}),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(3,2)),await u()}},v={name:"Выбранная строка с чекбоксом под курсором (hover2)",...l,render:t({preCheckedRows:[2]}),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(3,2)),await u(),i(e,r.cell(0,2)),await u()}},A={name:"Пересечение выбранной строки с диапазоном = выделение",render:t(),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(1,2)),await u(),O(e,r.cell(3,1),r.cell(3,3)),await u()}},E={name:"Выделенная шапка под курсором (ступень глубже)",...l,render:t({highlightActiveType:"disabled"}),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.columnHeader(2)),await u(),i(e,r.columnHeader(2)),await u()}},R={name:"Hover внутри выделенной строки (по нумерации)",...l,render:t({highlightActiveType:"disabled"}),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.numbering(2)),await u(),i(e,r.cell(2,2)),await u()}},D={name:"Рамка ошибки поверх выделения",render:t({highlightActiveType:"disabled"}),play:async a=>{const{el:e,p:r}=await n(a);O(e,r.cell(0,0),r.cell(2,1)),await u()}},S={name:"Dark — покой",...o("FinAI:dark"),render:t()},x={name:"Dark — отмеченная строка под курсором",parameters:{...l.parameters,...o("FinAI:dark").parameters},render:t({preCheckedRows:[1,3]}),play:async a=>{const{el:e,p:r}=await n(a);i(e,r.cell(3,1)),await u()}},F={name:"Dark — выбранная строка под курсором (hover2)",parameters:{...l.parameters,...o("FinAI:dark").parameters},render:t(),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(3,2)),await u(),i(e,r.cell(0,2)),await u()}},H={name:"Dark — пересечение выбранной строки с диапазоном",...o("FinAI:dark"),render:t(),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(1,2)),await u(),O(e,r.cell(3,1),r.cell(3,3)),await u()}},B={name:"Beta light — покой",...o("FinAI Beta:light"),render:t()},b={name:"Beta dark — покой",...o("FinAI Beta:dark"),render:t()},I={name:"Beta dark — выбранная строка",...o("FinAI Beta:dark"),render:t(),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(3,2)),await u()}},T={name:"HC light — покой",...o("FinAI HC:light"),render:t()},P={name:"HC light — выбранная строка",...o("FinAI HC:light"),render:t(),play:async a=>{const{el:e,p:r}=await n(a);s(e,r.cell(3,2)),await u()}},G={name:"HC dark — покой",...o("FinAI HC:dark"),render:t()};var M,Y,j;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Покой — все типы ячеек',
  render: renderGrid()
}`,...(j=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:j.source}}};var K,U,V;w.parameters={...w.parameters,docs:{...(K=w.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Hover строки (включён по умолчанию)',
  ...keepState,
  render: renderGrid(),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    hover(el, p.cell(3, 2));
    await settle();
  }
}`,...(V=(U=w.parameters)==null?void 0:U.docs)==null?void 0:V.source}}};var z,$,q;g.parameters={...g.parameters,docs:{...(z=g.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Отмеченные чекбоксом строки — покой',
  render: renderGrid({
    preCheckedRows: [1, 3]
  })
}`,...(q=($=g.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var J,Q,X;h.parameters={...h.parameters,docs:{...(J=h.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Отмеченная строка под курсором',
  ...keepState,
  render: renderGrid({
    preCheckedRows: [1, 3]
  }),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    hover(el, p.cell(3, 1));
    await settle();
  }
}`,...(X=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,re;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Выбранная строка — покой (без курсора)',
  render: renderGrid(),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(3, 2));
    await settle();
  }
}`,...(re=(ee=y.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ae,ue,te;k.parameters={...k.parameters,docs:{...(ae=k.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Выбранная строка под курсором (hover2 у цветных)',
  ...keepState,
  render: renderGrid(),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(3, 2));
    await settle();
    hover(el, p.cell(0, 2));
    await settle();
  }
}`,...(te=(ue=k.parameters)==null?void 0:ue.docs)==null?void 0:te.source}}};var ne,se,oe;C.parameters={...C.parameters,docs:{...(ne=C.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'Выбранная строка с нажатым чекбоксом',
  render: renderGrid({
    preCheckedRows: [2]
  }),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(3, 2));
    await settle();
  }
}`,...(oe=(se=C.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ce,ie,le;v.parameters={...v.parameters,docs:{...(ce=v.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'Выбранная строка с чекбоксом под курсором (hover2)',
  ...keepState,
  render: renderGrid({
    preCheckedRows: [2]
  }),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(3, 2));
    await settle();
    hover(el, p.cell(0, 2));
    await settle();
  }
}`,...(le=(ie=v.parameters)==null?void 0:ie.docs)==null?void 0:le.source}}};var de,pe,me;A.parameters={...A.parameters,docs:{...(de=A.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: 'Пересечение выбранной строки с диапазоном = выделение',
  render: renderGrid(),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(1, 2));
    await settle();
    drag(el, p.cell(3, 1), p.cell(3, 3));
    await settle();
  }
}`,...(me=(pe=A.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var we,ge,he;E.parameters={...E.parameters,docs:{...(we=E.parameters)==null?void 0:we.docs,source:{originalSource:`{
  name: 'Выделенная шапка под курсором (ступень глубже)',
  ...keepState,
  render: renderGrid({
    highlightActiveType: 'disabled'
  }),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.columnHeader(2));
    await settle();
    hover(el, p.columnHeader(2));
    await settle();
  }
}`,...(he=(ge=E.parameters)==null?void 0:ge.docs)==null?void 0:he.source}}};var ye,ke,Ce;R.parameters={...R.parameters,docs:{...(ye=R.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  name: 'Hover внутри выделенной строки (по нумерации)',
  ...keepState,
  render: renderGrid({
    highlightActiveType: 'disabled'
  }),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.numbering(2));
    await settle();
    hover(el, p.cell(2, 2));
    await settle();
  }
}`,...(Ce=(ke=R.parameters)==null?void 0:ke.docs)==null?void 0:Ce.source}}};var ve,Ae,Ee;D.parameters={...D.parameters,docs:{...(ve=D.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  name: 'Рамка ошибки поверх выделения',
  render: renderGrid({
    highlightActiveType: 'disabled'
  }),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    drag(el, p.cell(0, 0), p.cell(2, 1));
    await settle();
  }
}`,...(Ee=(Ae=D.parameters)==null?void 0:Ae.docs)==null?void 0:Ee.source}}};var Re,De,Se;S.parameters={...S.parameters,docs:{...(Re=S.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  name: 'Dark — покой',
  ...inTheme('FinAI:dark'),
  render: renderGrid()
}`,...(Se=(De=S.parameters)==null?void 0:De.docs)==null?void 0:Se.source}}};var xe,Fe,He;x.parameters={...x.parameters,docs:{...(xe=x.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  name: 'Dark — отмеченная строка под курсором',
  parameters: {
    ...keepState.parameters,
    ...inTheme('FinAI:dark').parameters
  },
  render: renderGrid({
    preCheckedRows: [1, 3]
  }),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    hover(el, p.cell(3, 1));
    await settle();
  }
}`,...(He=(Fe=x.parameters)==null?void 0:Fe.docs)==null?void 0:He.source}}};var Be,be,Ie;F.parameters={...F.parameters,docs:{...(Be=F.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'Dark — выбранная строка под курсором (hover2)',
  parameters: {
    ...keepState.parameters,
    ...inTheme('FinAI:dark').parameters
  },
  render: renderGrid(),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(3, 2));
    await settle();
    hover(el, p.cell(0, 2));
    await settle();
  }
}`,...(Ie=(be=F.parameters)==null?void 0:be.docs)==null?void 0:Ie.source}}};var Te,Pe,Ge;H.parameters={...H.parameters,docs:{...(Te=H.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  name: 'Dark — пересечение выбранной строки с диапазоном',
  ...inTheme('FinAI:dark'),
  render: renderGrid(),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(1, 2));
    await settle();
    drag(el, p.cell(3, 1), p.cell(3, 3));
    await settle();
  }
}`,...(Ge=(Pe=H.parameters)==null?void 0:Pe.docs)==null?void 0:Ge.source}}};var fe,We,Le;B.parameters={...B.parameters,docs:{...(fe=B.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  name: 'Beta light — покой',
  ...inTheme('FinAI Beta:light'),
  render: renderGrid()
}`,...(Le=(We=B.parameters)==null?void 0:We.docs)==null?void 0:Le.source}}};var Ne,Oe,_e;b.parameters={...b.parameters,docs:{...(Ne=b.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  name: 'Beta dark — покой',
  ...inTheme('FinAI Beta:dark'),
  render: renderGrid()
}`,...(_e=(Oe=b.parameters)==null?void 0:Oe.docs)==null?void 0:_e.source}}};var Me,Ye,je;I.parameters={...I.parameters,docs:{...(Me=I.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  name: 'Beta dark — выбранная строка',
  ...inTheme('FinAI Beta:dark'),
  render: renderGrid(),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(3, 2));
    await settle();
  }
}`,...(je=(Ye=I.parameters)==null?void 0:Ye.docs)==null?void 0:je.source}}};var Ke,Ue,Ve;T.parameters={...T.parameters,docs:{...(Ke=T.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  name: 'HC light — покой',
  ...inTheme('FinAI HC:light'),
  render: renderGrid()
}`,...(Ve=(Ue=T.parameters)==null?void 0:Ue.docs)==null?void 0:Ve.source}}};var ze,$e,qe;P.parameters={...P.parameters,docs:{...(ze=P.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  name: 'HC light — выбранная строка',
  ...inTheme('FinAI HC:light'),
  render: renderGrid(),
  play: async (ctx: PlayCtx) => {
    const {
      el,
      p
    } = await gridPoints(ctx);
    click(el, p.cell(3, 2));
    await settle();
  }
}`,...(qe=($e=P.parameters)==null?void 0:$e.docs)==null?void 0:qe.source}}};var Je,Qe,Xe;G.parameters={...G.parameters,docs:{...(Je=G.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  name: 'HC dark — покой',
  ...inTheme('FinAI HC:dark'),
  render: renderGrid()
}`,...(Xe=(Qe=G.parameters)==null?void 0:Qe.docs)==null?void 0:Xe.source}}};const ua=["Rest","HoverRow","CheckedRows","CheckedRowHover","ActiveRow","ActiveRowHover","ActiveRowChecked","ActiveRowCheckedHover","ActiveRowRangeIntersect","HeaderSelectedHover","RowSelectionHoverInside","ErrorRingOverSelection","RestDark","CheckedRowHoverDark","ActiveRowHoverDark","ActiveRowRangeIntersectDark","RestBetaLight","RestBetaDark","ActiveRowBetaDark","RestHcLight","ActiveRowHcLight","RestHcDark"];export{y as ActiveRow,I as ActiveRowBetaDark,C as ActiveRowChecked,v as ActiveRowCheckedHover,P as ActiveRowHcLight,k as ActiveRowHover,F as ActiveRowHoverDark,A as ActiveRowRangeIntersect,H as ActiveRowRangeIntersectDark,h as CheckedRowHover,x as CheckedRowHoverDark,g as CheckedRows,D as ErrorRingOverSelection,E as HeaderSelectedHover,w as HoverRow,m as Rest,b as RestBetaDark,B as RestBetaLight,S as RestDark,G as RestHcDark,T as RestHcLight,R as RowSelectionHoverInside,ua as __namedExportsOrder,aa as default};
