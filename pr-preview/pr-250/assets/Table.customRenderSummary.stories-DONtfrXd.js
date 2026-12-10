import{r,b as a}from"./react-UEdzNlUe.js";import{c as p}from"./tableData-DKA5H0bF.js";import u from"./DocStoryTemplate-DMsTgj4h.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{c}from"./Table-CorEwcYu.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CZrWEE8O.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./WithTooltip-KJL26V4Q-C1aG6Cgw.js";import"./preload-helper-BYa1eQWS.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./Switch-DwdlSVZv.js";import"./@sddsjs/sdds_finai-CepF4cr1.js";import"./@salutejs/sdds-finai-Dacuv2JO.js";import"./Box-BoXglW4y.js";import"./Collapse-Dd0a6Jh1.js";import"./utils-BBCx11cn.js";import"./constants-HIhwMQet.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-6IHu7Q6a.js";import"./react-data-grid-06a3LO_T.js";import"./TableTabs-pDxmwEBZ.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BV6ufHO1.js";import"./sharedUiSearch-D_2mH4m0.js";import"./TextField-CWkckAX7.js";import"./sharedUtilsInputs-DeVwaUPF.js";import"./Typography-BFipS9Ky.js";import"./ListOfFilters-Dv8jKQLx.js";import"./FiltersActions-Cnk7yJ2J.js";import"./IconButton-BnTeo4fv.js";import"./Tooltip-BwYdRQ7n.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-gd-YJ9ET.js";import"./NumberFormat-ckeplbdI.js";import"./EmptyState-g1YLZQHn.js";import"./unidentified@3x-B0PJlmJi.js";import"./MassActions-ClRdYdHA.js";import"./Autocomplete-Bt2SZVQA.js";const me={title:"Локальные компоненты/Table/Custom render/Summary",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
