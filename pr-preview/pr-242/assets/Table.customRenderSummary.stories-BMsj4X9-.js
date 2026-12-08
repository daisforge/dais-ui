import{r,b as a}from"./react-UEdzNlUe.js";import{c as p}from"./tableData-DKA5H0bF.js";import u from"./DocStoryTemplate-CzjjSaGI.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{c}from"./Table-BkqQjfCg.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CZrWEE8O.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./WithTooltip-KJL26V4Q-ykIPC0m4.js";import"./preload-helper-CJcH1IIV.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./Switch-C5OlrZtA.js";import"./@sddsjs/sdds_finai-CAt7x2Yy.js";import"./@salutejs/sdds-finai-TQ1noU9v.js";import"./Box-BoXglW4y.js";import"./Collapse-BO4fsaIr.js";import"./utils-CGy2SqDy.js";import"./constants-B_vwEq3S.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-CnF5H68z.js";import"./react-data-grid-06a3LO_T.js";import"./TableTabs-Dv--7KLp.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-YdgfI1Oi.js";import"./sharedUiSearch-D-NC1UyJ.js";import"./TextField-D7If8C2i.js";import"./sharedUtilsInputs-CHBBoKDm.js";import"./Typography-DknQ4Vqe.js";import"./ListOfFilters-DFW2cxPb.js";import"./FiltersActions-BcKprIVn.js";import"./IconButton-D1ilzaaU.js";import"./Tooltip-CsnoqR-B.js";import"./UsefulKnowledgeButton-CNBYiXpP.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-t3RHfroy.js";import"./NumberFormat-DGc5IF5l.js";import"./EmptyState-nsucfBS6.js";import"./unidentified@3x-DQtXNFoa.js";import"./MassActions-C_jgEvDM.js";import"./Autocomplete-BbeyjUHs.js";const ne={title:"Локальные компоненты/Table/Custom render/Summary",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};const se=["Summary"];export{e as Summary,se as __namedExportsOrder,ne as default};
