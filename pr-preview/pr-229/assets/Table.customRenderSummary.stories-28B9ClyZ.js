import{r,b as a}from"./react-UEdzNlUe.js";import{c as p}from"./tableData-DKA5H0bF.js";import u from"./DocStoryTemplate-CHkIfagq.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{c}from"./Table-CA63rvW8.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-BV0gV1VS.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./WithTooltip-KJL26V4Q-CtG95DRM.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./Switch-CqruTBlg.js";import"./@sddsjs/sdds_finai-Cbyj5MhD.js";import"./@salutejs/sdds-finai-BGp5xmb7.js";import"./Box-qMnpo-Hq.js";import"./Collapse-miM0WIV1.js";import"./utils-tG4u-YB2.js";import"./constants-D5C7AFMA.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./react-data-grid-CUA79IjB.js";import"./TableTabs-CwBcg4k4.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BsQBRUOo.js";import"./sharedUiSearch-DblzLaeo.js";import"./TextField-vuCPZKhl.js";import"./sharedUtilsInputs-mT87lSVZ.js";import"./Typography-Biv3DHAl.js";import"./ListOfFilters-D2vxmdVo.js";import"./FiltersActions-CXJ72FDI.js";import"./IconButton-hEqNu5Gm.js";import"./Tooltip-S2KU8U9B.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-h7dOP-8j.js";import"./NumberFormat-IVFdKVzS.js";import"./EmptyState-C_jfg3t8.js";import"./unidentified@3x-CnFfUH1M.js";import"./MassActions-CtrcUsRC.js";import"./Autocomplete-Dz3zUJll.js";const me={title:"Локальные компоненты/Table/Custom render/Summary",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
`,e={...l({preCode:d,previewSource:"shown"}),render:()=>{const[n]=r.useState(p),s=r.useMemo(()=>[{key:"id",name:"ID"},{key:"task",name:"Title"},{key:"priority",name:"Priority"},{key:"issueType",name:"Issue Type"},{key:"complete",name:"% Complete"},{key:"total",name:"Сумма title и priority",renderCell:({row:o})=>`${o.task} ${o.priority}`}],[]);return a.jsxDEV(c,{tableConfig:{enableVirtualization:!1},columnConfig:s,rows:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/Table/Table.customRender/Table.customRenderSummary.stories.tsx",lineNumber:80,columnNumber:7},void 0)}};var t,i,m;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};const ne=["Summary"];export{e as Summary,ne as __namedExportsOrder,me as default};
