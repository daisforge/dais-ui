import{b as a,r as p}from"./react-UEdzNlUe.js";import{a as d,e as c}from"./index-Dgmteq0e.js";import{T as b,C as t}from"./TableCanvas-DZ_8EGe6.js";import{a as g}from"./visual-helpers-CpY530oS.js";import"./_commonjsHelpers-BosuxZz1.js";import"./index-BFB8ouFt.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./utils-eNsaqktA.js";import"./styled-components-DEOLQzLG.js";import"./react-is-CJ4CjPIR.js";import"./vendor-BjJ6Dniq.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./@tanstack/react-virtual-CarK5-pf.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/sdds-finai-CQjaGWRq.js";import"./@salutejs/plasma-icons-BFr-ZBnx.js";import"./sharedUtilsCopy-CGH-mx0N.js";import"./Switch-CHClRxL_.js";import"./Box-CnSr-EOZ.js";import"./Collapse-DKd7tDyY.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./TableGlide-DEnPeYFq.js";import"./@daisforge/glide-data-grid-CkYw-_yh.js";import"./preload-helper-Dk-h54hj.js";import"./canvas-hypertxt-DsokSIOX.js";import"./sharedUtilsSearch-blgVacgU.js";import"./TableTabs-BiPdEhaC.js";import"./sharedUiSearch-CdGN-FOl.js";import"./TextField-Boo56cjl.js";import"./sharedUtilsInputs-CceARFUr.js";import"./Typography-DxQ5GlE8.js";import"./ListOfFilters-CU8CKic_.js";import"./FiltersActions-D5tkW-l5.js";import"./IconButton-D1-_nxLb.js";import"./Tooltip-MpHvU8S_.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-ujoFeuYk.js";import"./NumberFormat-BTFFKXIi.js";import"./EmptyState-CgdwKXUh.js";import"./unidentified@3x-Dbmvvk1Y.js";import"./ErrorPage-jJQv9-Xd.js";import"./Autocomplete-jL25lDXn.js";const ce={title:"Локальные компоненты/TableCanvas/RowHeight/Визуальные тесты",tags:["!autodocs"]},o=p.createRef(),h="[Риск-решения ГРС] Контроль кредитного риска по глобальным рынкам",f=[{id:1,note:`Комментарий
`,team:"Коротко"},{id:2,note:"",team:h},{id:3,note:"",team:"Коротко"}],C=1,v=1,w=2,T=[{key:"note",name:"Примечание",width:160,renderCell:({row:r,theme:e})=>a.jsxDEV(t.Container,{alignItems:"center",padding:{left:8,right:8},children:a.jsxDEV(t.Text,{font:`500 15px ${e.fontFamily}`,wordWrap:!0,children:r.note},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowHeight/TableCanvas.rowHeight.visual.stories.tsx",lineNumber:57,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowHeight/TableCanvas.rowHeight.visual.stories.tsx",lineNumber:54,columnNumber:7},void 0)},{key:"team",name:"Команда",width:220,renderCell:({row:r,theme:e})=>a.jsxDEV(t.Container,{alignItems:"center",padding:{left:8,right:8},children:a.jsxDEV(t.Text,{font:`500 15px ${e.fontFamily}`,wordWrap:!0,children:r.team},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowHeight/TableCanvas.rowHeight.visual.stories.tsx",lineNumber:69,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowHeight/TableCanvas.rowHeight.visual.stories.tsx",lineNumber:68,columnNumber:7},void 0)}],n=r=>{var e,u;return((u=(e=o.current)==null?void 0:e.getBounds(C,r))==null?void 0:u.height)??0},i={name:"Перенос текста после пустого абзаца",render:()=>a.jsxDEV("div",{style:{padding:8},children:a.jsxDEV(b,{refTable:o,tableConfig:{containerStyle:{height:260,width:420},rowHeight:"auto"},columnConfig:T,rows:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowHeight/TableCanvas.rowHeight.visual.stories.tsx",lineNumber:84,columnNumber:7},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/TableCanvas/TableCanvas.RowHeight/TableCanvas.rowHeight.visual.stories.tsx",lineNumber:83,columnNumber:5},void 0),play:async()=>{await g(o),await d(()=>{c(n(v)).toBeGreaterThan(n(w))},{timeout:5e3})}};var s,m,l;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Перенос текста после пустого абзаца',
  render: () => <div style={{
    padding: 8
  }}>
      <TableCanvas refTable={tableRef} tableConfig={{
      containerStyle: {
        height: 260,
        width: 420
      },
      rowHeight: 'auto'
    }} columnConfig={COLUMNS} rows={ROWS} />
    </div>,
  play: async () => {
    await gridReady(tableRef);

    // Строка с длинным текстом выше контрольной, только если текст перенесён
    await waitFor(() => {
      expect(rowHeightOf(LONG_ROW)).toBeGreaterThan(rowHeightOf(CONTROL_ROW));
    }, {
      timeout: 5000
    });
  }
}`,...(l=(m=i.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};const be=["WordWrapAfterEmptyParagraph"];export{i as WordWrapAfterEmptyParagraph,be as __namedExportsOrder,ce as default};
