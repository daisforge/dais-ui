import{r as a,j as e}from"./react-DYHuXpTF.js";import p from"./DocStoryTemplate-DIXML4e2.js";import{s as u}from"./storySourceDoc-DI6d-aYW.js";import{B as c}from"./Box-D2NSsQXb.js";import{c as l}from"./Table-Bv-8DUpf.js";import{ao as d}from"./@salutejs/plasma-icons-C_P_v-eY.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-8m66ESat.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-ESRxc3qb.js";import"./@tanstack/react-virtual-BrWaSKwy.js";import"./WithTooltip-KJL26V4Q-5n83aOke.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-fVGtGkAl.js";import"./Switch-Vf6-N8_3.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./@salutejs/sdds-finai-Iq9PsQYe.js";import"./Collapse-DVcrTKxr.js";import"./utils-0axC0rt4.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./react-data-grid-Db536Gg0.js";import"./TableTabs-CvH8MCMo.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BEz0RQLo.js";import"./sharedUiSearch-T0D86mN2.js";import"./TextField-DAx0iU0m.js";import"./sharedUtilsInputs-Tg1OkF1t.js";import"./Typography-DvckFX_L.js";import"./ListOfFilters-prXg8IwH.js";import"./FiltersActions-tNALF6wF.js";import"./IconButton-BBNVmZHQ.js";import"./Tooltip-CHIL6Nnx.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-Bb9jX-4D.js";import"./NumberFormat-Bwswyvdt.js";import"./EmptyState-BD1n-h3L.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-DplhV2xQ.js";import"./Autocomplete-D1DDsIr0.js";const so={title:"Локальные компоненты/Table/No Rows Fallback/Custom",tags:["!autodocs"],parameters:{docs:{page:p}}},f=`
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
