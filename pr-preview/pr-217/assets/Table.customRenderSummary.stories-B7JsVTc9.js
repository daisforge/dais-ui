import{r,b as a}from"./react-UEdzNlUe.js";import{c as p}from"./tableData-DKA5H0bF.js";import u from"./DocStoryTemplate-CF_In3C7.js";import{s as l}from"./storySourceDoc-tVKyHcEN.js";import{c}from"./Table-TMSKrYqs.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-yeW7oXin.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-D4vVH3N7.js";import"./@tanstack/react-virtual-k7j9O0lm.js";import"./WithTooltip-KJL26V4Q-aC6UzphQ.js";import"./preload-helper-DUkwVDNV.js";import"./index-Cu4lwwaE.js";import"./index-6DL4hqtk.js";import"./Switch-C1LgXlZE.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/sdds-finai-BpKUYiZ5.js";import"./Box-DwdMmXL-.js";import"./Collapse-Dew92NnE.js";import"./utils-IliT7xpE.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-B5kqXqzp.js";import"./react-data-grid-CXwckb3k.js";import"./TableTabs-DduIN3f5.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-CsbWgu9F.js";import"./sharedUiSearch-BtFcnfDb.js";import"./TextField-P2kCEUKP.js";import"./sharedUtilsInputs-CydHBkvU.js";import"./Typography-DeIIu-rk.js";import"./ListOfFilters-BEXlhz3F.js";import"./FiltersActions-DZgSq8_U.js";import"./IconButton-BkJehpqG.js";import"./Tooltip-BZDIZOUw.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-CHEyDsfJ.js";import"./NumberFormat-DddrGtwZ.js";import"./EmptyState-BG58p-4e.js";import"./unidentified@3x-M304chOH.js";import"./MassActions-JnpL8jM_.js";import"./Autocomplete-CJ11mGx-.js";const me={title:"Локальные компоненты/Table/Custom render/Summary",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
