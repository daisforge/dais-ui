import{r,b as a}from"./react-UEdzNlUe.js";import{c as p}from"./tableData-DKA5H0bF.js";import u from"./DocStoryTemplate-8rkNpI2H.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{c}from"./Table-jQ9G6fra.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CMrD1JJm.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-IKYyaUSI.js";import"./@tanstack/react-virtual-CdmqN7rh.js";import"./WithTooltip-KJL26V4Q-xlBoumld.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Dcib-yB6.js";import"./Switch-iwJiQNeE.js";import"./@sddsjs/sdds_finai-CTcnfA4b.js";import"./@salutejs/sdds-finai-0eFQVzMO.js";import"./Box-idiOoiL8.js";import"./Collapse-D0NwYeYB.js";import"./utils-DxN9DEGO.js";import"./constants-C6GWE--G.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-C-jbBKBg.js";import"./react-data-grid-D3jGEyrb.js";import"./TableTabs-C1QqfUOQ.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BstssPjv.js";import"./sharedUiSearch-DhbQDmtk.js";import"./TextField-CodTyO9K.js";import"./sharedUtilsInputs-DBN_S3BM.js";import"./Typography-BHn2ALG4.js";import"./ListOfFilters-Dd72nYMP.js";import"./FiltersActions-Aqdk8XYb.js";import"./IconButton-BaaDZr_L.js";import"./Tooltip-DkvF8DAe.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-BGl3OmvJ.js";import"./NumberFormat-w-YDYcKt.js";import"./EmptyState-DybkjK23.js";import"./unidentified@3x-CnFfUH1M.js";import"./MassActions-BuDoonXU.js";import"./Autocomplete-C-qSBr-y.js";const me={title:"Локальные компоненты/Table/Custom render/Summary",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
