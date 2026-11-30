import{r,j as a}from"./react-DYHuXpTF.js";import{c as s}from"./tableData-DKA5H0bF.js";import u from"./DocStoryTemplate-DXKmSnyp.js";import{s as l}from"./storySourceDoc-tVKyHcEN.js";import{c}from"./Table-Bji50jvE.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-4go4qBMz.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-DDsYmQNq.js";import"./@tanstack/react-virtual-BBX7Noea.js";import"./WithTooltip-KJL26V4Q-vPnt8NfR.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-CAE-Y7vG.js";import"./Switch-hRlJSIlU.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/sdds-finai-BDHW7jKK.js";import"./Box-2OtfpzOT.js";import"./Collapse-Dp2jB47b.js";import"./utils--GLkKNy1.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-b52Pe0wg.js";import"./react-data-grid-CPV7JIIy.js";import"./TableTabs-D7Lt_ioG.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-B7OJpWsQ.js";import"./sharedUiSearch-CHL4tOz8.js";import"./TextField-D9YxeKcC.js";import"./sharedUtilsInputs-DZ_pcBAl.js";import"./Typography-DMPfHXR3.js";import"./ListOfFilters-BdX3fmig.js";import"./FiltersActions-D5JIN9Hx.js";import"./IconButton-CYlzMX_6.js";import"./Tooltip-BZWj_Flz.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-BosASsMn.js";import"./NumberFormat-to2tNWFO.js";import"./EmptyState-7eDD4kb4.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-CIF7cZJt.js";import"./Autocomplete-3Za4O_gU.js";const mo={title:"Локальные компоненты/Table/Custom render/Summary",tags:["!autodocs"],parameters:{docs:{page:u}}},y=`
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
