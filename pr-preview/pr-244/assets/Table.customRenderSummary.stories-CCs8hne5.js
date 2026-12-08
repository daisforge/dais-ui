import{r,b as a}from"./react-UEdzNlUe.js";import{c as p}from"./tableData-DKA5H0bF.js";import u from"./DocStoryTemplate-l6GQPxN6.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{c}from"./Table-DOfN_TUo.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CZrWEE8O.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./WithTooltip-KJL26V4Q-CEwxIQ2c.js";import"./preload-helper-B-g-VIbD.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./Switch-BMSQZRl_.js";import"./@sddsjs/sdds_finai-n2SDaNy4.js";import"./@salutejs/sdds-finai-_scqjQWU.js";import"./Box-BoXglW4y.js";import"./Collapse-DECikMhb.js";import"./utils-DQMZXMwj.js";import"./constants-NblCJRVg.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-BcalPu-S.js";import"./react-data-grid-06a3LO_T.js";import"./TableTabs-DIw3V-TP.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-CdDoEawO.js";import"./sharedUiSearch-DD4ICund.js";import"./TextField-Bj0rewwz.js";import"./sharedUtilsInputs-BG2iztVh.js";import"./Typography-CxpDUTEJ.js";import"./ListOfFilters-CZsQ7c0k.js";import"./FiltersActions-C3cDM2BK.js";import"./IconButton-BHmoODxS.js";import"./Tooltip-mhuVty2j.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-YtPlGxAL.js";import"./NumberFormat-CypgXKWD.js";import"./EmptyState-BjorKLd4.js";import"./unidentified@3x-IpFoOFfQ.js";import"./MassActions-B36BG7EN.js";import"./Autocomplete-DMYoDP_Z.js";const me={title:"Локальные компоненты/Table/Custom render/Summary",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
