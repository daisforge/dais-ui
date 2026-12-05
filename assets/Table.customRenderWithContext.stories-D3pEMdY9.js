import{r as m,j as o}from"./react-DYHuXpTF.js";import{c as C}from"./tableData-DKA5H0bF.js";import d from"./DocStoryTemplate-qFnfY3jJ.js";import{s as x}from"./storySourceDoc-DI6d-aYW.js";import{B as l}from"./Box-D9KGzXhL.js";import{c as h,u as f,e as p}from"./Table-Cxu64Gtd.js";import{Y as g,t as k,l as w}from"./@salutejs/sdds-finai-D91-XRRK.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CaCP_DZ2.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-CLO3DtMU.js";import"./@tanstack/react-virtual-Bu8qv1jj.js";import"./WithTooltip-KJL26V4Q-B7x59LQ7.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-Dz4tsNGN.js";import"./Switch-8bn2lTpR.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./Collapse-R58Ye1LI.js";import"./utils-Dr-pGeBJ.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-B7SY6gSV.js";import"./react-data-grid-BaSEVdBA.js";import"./TableTabs-MmUISIAm.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-TeknidX1.js";import"./sharedUiSearch-BB1gwca5.js";import"./TextField-DyjrvdAo.js";import"./sharedUtilsInputs-CyKJ_Y13.js";import"./Typography-M4g0lzxv.js";import"./ListOfFilters-DO4Zda-u.js";import"./FiltersActions-CH5xgZ26.js";import"./IconButton-Bx8g2X0k.js";import"./Tooltip-CWoNjp8E.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-D0TKLIXu.js";import"./NumberFormat-BDb3lzt4.js";import"./EmptyState-BPBzePtZ.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-DXXWqR5Y.js";import"./Autocomplete-DNOxIYba.js";const ge={title:"Локальные компоненты/Table/Custom render/Cell Context",tags:["!autodocs"],parameters:{docs:{page:d}}},y=`
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  ColumnConfig,
  ColumnOrColumnGroupConfig,
  RenderCellProps,
  RowHeightFunc,
  SIZES,
  Select,
  Switch,
  Table,
  TextField,
} from '@daisforge/ui';
import { IconAddOutline, IconBoxOutline, IconSber } from '@daisforge/ui/icons';
`,b=C(0,20),S=({children:e})=>o.jsx(l,{$css:{display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"},children:e}),T=()=>{const{rowSize:e,setRowSize:r}=p(),t={big:"small",small:"medium",medium:"big"};return o.jsx(l,{$css:{display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"},children:o.jsxs(k,{view:"accent",size:"xxs",onClick:()=>r(t[e]),children:["Изменить размер строк на ",t[e]]})})},j=({tabIndex:e})=>{const{checkbox:r}=f(),[t,n]=r;return o.jsx(g,{tabIndex:e,checked:t,label:`${t?"Выключить":"Включить"} чекбокс`,onChange:i=>n(i.target.checked)})},I=()=>{const{rowSize:e}=p();return o.jsx(S,{children:o.jsxs(w,{bold:!0,children:["Размер строки ",e]})})},s={...x({preCode:y,previewSource:"shown"}),name:"Работа с контекстом в кастомных ячейках",args:{rows:b,columnConfig:[{key:"id",name:o.jsx(T,{}),renderCell:({tabIndex:e})=>o.jsx(j,{tabIndex:e})},{key:"task",width:200,name:"Title",renderCell:()=>o.jsx(I,{})},{key:"priority",name:"Priority"},{key:"issueType",name:"Issue Type"}]},argTypes:{},render:({rows:e,columnConfig:r})=>{const[t,n]=m.useState(!1),i=m.useMemo(()=>({checkbox:[t,n]}),[t,n]);return o.jsx(h,{tableConfig:{containerStyle:{height:700}},columnConfig:r,rows:e,rowContextValue:i})}};var c,u,a;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Работа с контекстом в кастомных ячейках',
  args: {
    rows,
    columnConfig: [{
      key: 'id',
      name: <HeaderComponent />,
      renderCell: ({
        tabIndex
      }) => <CheckboxCell tabIndex={tabIndex} />
    }, {
      key: 'task',
      width: 200,
      name: 'Title',
      renderCell: () => <TextCell />
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }]
  },
  argTypes: {},
  render: ({
    rows,
    columnConfig
  }) => {
    const [checked, setChecked] = useState(false);
    const rowContextValue = useMemo<ICheckboxCtx>(() => ({
      checkbox: [checked, setChecked]
    }), [checked, setChecked]);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      }
    }} columnConfig={columnConfig} rows={rows} rowContextValue={rowContextValue} />;
  }
}`,...(a=(u=s.parameters)==null?void 0:u.docs)==null?void 0:a.source}}};const ke=["CellContext"];export{s as CellContext,ke as __namedExportsOrder,ge as default};
