import{r as a,j as e}from"./react-DYHuXpTF.js";import p from"./DocStoryTemplate-qFnfY3jJ.js";import{s as u}from"./storySourceDoc-DI6d-aYW.js";import{B as c}from"./Box-D9KGzXhL.js";import{c as l}from"./Table-Cxu64Gtd.js";import{ao as d}from"./@salutejs/plasma-icons-B7SY6gSV.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CaCP_DZ2.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-CLO3DtMU.js";import"./@tanstack/react-virtual-Bu8qv1jj.js";import"./WithTooltip-KJL26V4Q-B7x59LQ7.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-Dz4tsNGN.js";import"./Switch-8bn2lTpR.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./@salutejs/sdds-finai-D91-XRRK.js";import"./Collapse-R58Ye1LI.js";import"./utils-Dr-pGeBJ.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./react-data-grid-BaSEVdBA.js";import"./TableTabs-MmUISIAm.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-TeknidX1.js";import"./sharedUiSearch-BB1gwca5.js";import"./TextField-DyjrvdAo.js";import"./sharedUtilsInputs-CyKJ_Y13.js";import"./Typography-M4g0lzxv.js";import"./ListOfFilters-DO4Zda-u.js";import"./FiltersActions-CH5xgZ26.js";import"./IconButton-Bx8g2X0k.js";import"./Tooltip-CWoNjp8E.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-D0TKLIXu.js";import"./NumberFormat-BDb3lzt4.js";import"./EmptyState-BPBzePtZ.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-DXXWqR5Y.js";import"./Autocomplete-DNOxIYba.js";const so={title:"Локальные компоненты/Table/No Rows Fallback/Custom",tags:["!autodocs"],parameters:{docs:{page:p}}},f=`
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
`,y=e.jsx(c,{$css:{gridColumn:"1/-1",display:"flex",justifyContent:"center",alignItems:"center"},children:"Нет данных"}),o={...u({preCode:f,previewSource:"shown"}),name:'Кастомизация контента "Нет данных"',args:{noRowsFallback:{custom:y},columnConfig:[{key:"id",name:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:["id",e.jsx(d,{size:"xs",color:"inherit"})]})},{key:"task",name:"Title"},{key:"priority",name:"Priority"},{key:"issueType",name:"Issue Type"},{key:"complete",name:"% Complete"}]},render:({columnConfig:i,noRowsFallback:s})=>{const[m]=a.useState([]);return e.jsx(l,{tableConfig:{noRowsFallback:s,containerStyle:{height:500}},columnConfig:i,rows:m})}};var t,r,n;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Кастомизация контента "Нет данных"',
  args: {
    noRowsFallback: {
      custom: CustomFallback
    },
    columnConfig: [{
      key: 'id',
      name: <div style={{
        display: 'flex',
        justifyContent: 'space-between'
      }}>
            id
            <IconSber size="xs" color="inherit" />
          </div>
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }]
  },
  render: ({
    columnConfig,
    noRowsFallback
  }) => {
    const [rows] = useState<Row[]>([]);
    return <Table tableConfig={{
      noRowsFallback,
      containerStyle: {
        height: 500
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...(n=(r=o.parameters)==null?void 0:r.docs)==null?void 0:n.source}}};const mo=["NoRowsCustomFallback"];export{o as NoRowsCustomFallback,mo as __namedExportsOrder,so as default};
