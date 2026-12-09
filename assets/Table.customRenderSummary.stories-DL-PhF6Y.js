import{r,j as a}from"./react-DYHuXpTF.js";import{c as s}from"./tableData-DKA5H0bF.js";import u from"./DocStoryTemplate-DIXML4e2.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{c}from"./Table-D-ipEM_2.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-8m66ESat.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-ESRxc3qb.js";import"./@tanstack/react-virtual-BrWaSKwy.js";import"./WithTooltip-KJL26V4Q-5n83aOke.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-fVGtGkAl.js";import"./Switch-Vf6-N8_3.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./@salutejs/sdds-finai-Iq9PsQYe.js";import"./Box-D2NSsQXb.js";import"./Collapse-DVcrTKxr.js";import"./utils-0axC0rt4.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-C_P_v-eY.js";import"./react-data-grid-Db536Gg0.js";import"./TableTabs-CvH8MCMo.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BEz0RQLo.js";import"./sharedUiSearch-T0D86mN2.js";import"./TextField-DAx0iU0m.js";import"./sharedUtilsInputs-Tg1OkF1t.js";import"./Typography-BfoY_wo1.js";import"./ListOfFilters-prXg8IwH.js";import"./FiltersActions-tNALF6wF.js";import"./IconButton-BBNVmZHQ.js";import"./Tooltip-CHIL6Nnx.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-Bb9jX-4D.js";import"./NumberFormat-Bwswyvdt.js";import"./EmptyState-BD1n-h3L.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-u4Rygzrt.js";import"./Autocomplete-D1DDsIr0.js";const mo={title:"Локальные компоненты/Table/Custom render/Summary",tags:["!autodocs"],parameters:{docs:{page:u}}},y=`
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
`,o={...l({preCode:y,previewSource:"shown"}),render:()=>{const[n]=r.useState(s),p=r.useMemo(()=>[{key:"id",name:"ID"},{key:"task",name:"Title"},{key:"priority",name:"Priority"},{key:"issueType",name:"Issue Type"},{key:"complete",name:"% Complete"},{key:"total",name:"Сумма title и priority",renderCell:({row:e})=>`${e.task} ${e.priority}`}],[]);return a.jsx(c,{tableConfig:{enableVirtualization:!1},columnConfig:p,rows:n})}};var t,i,m;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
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
    }, {
      key: 'total',
      name: 'Сумма title и priority',
      renderCell: ({
        row
      }) => \`\${row.task} \${row.priority}\`
    }], []);
    return <Table tableConfig={{
      enableVirtualization: false
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...(m=(i=o.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};const no=["Summary"];export{o as Summary,no as __namedExportsOrder,mo as default};
