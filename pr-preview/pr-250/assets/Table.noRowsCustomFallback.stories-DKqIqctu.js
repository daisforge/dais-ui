import{r as m,b as e}from"./react-UEdzNlUe.js";import u from"./DocStoryTemplate-DMsTgj4h.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{B as c}from"./Box-BoXglW4y.js";import{c as p}from"./Table-2hmF66Gc.js";import{ao as b}from"./@salutejs/plasma-icons-6IHu7Q6a.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CZrWEE8O.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./WithTooltip-KJL26V4Q-C1aG6Cgw.js";import"./preload-helper-BYa1eQWS.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./Switch-DwdlSVZv.js";import"./@sddsjs/sdds_finai-CepF4cr1.js";import"./@salutejs/sdds-finai-Dacuv2JO.js";import"./Collapse-Dd0a6Jh1.js";import"./utils-BBCx11cn.js";import"./constants-HIhwMQet.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./react-data-grid-06a3LO_T.js";import"./TableTabs-pDxmwEBZ.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BV6ufHO1.js";import"./sharedUiSearch-D_2mH4m0.js";import"./TextField-CWkckAX7.js";import"./sharedUtilsInputs-DeVwaUPF.js";import"./Typography-BFipS9Ky.js";import"./ListOfFilters-CPiqg1Zk.js";import"./FiltersActions-BHlq2uSE.js";import"./IconButton-BnTeo4fv.js";import"./Tooltip-BwYdRQ7n.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-gd-YJ9ET.js";import"./NumberFormat-ckeplbdI.js";import"./EmptyState-DZwx3CQP.js";import"./unidentified@3x-B0PJlmJi.js";import"./MassActions-ClRdYdHA.js";import"./Autocomplete-Bt2SZVQA.js";const io={title:"Локальные компоненты/Table/No Rows Fallback/Custom",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
`,k=e.jsxDEV(c,{$css:{gridColumn:"1/-1",display:"flex",justifyContent:"center",alignItems:"center"},children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/Table/Table.noRowsFallback/Table.noRowsCustomFallback.stories.tsx",lineNumber:43,columnNumber:3},void 0),o={...l({preCode:d,previewSource:"shown"}),name:'Кастомизация контента "Нет данных"',args:{noRowsFallback:{custom:k},columnConfig:[{key:"id",name:e.jsxDEV("div",{style:{display:"flex",justifyContent:"space-between"},children:["id",e.jsxDEV(b,{size:"xs",color:"inherit"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/Table/Table.noRowsFallback/Table.noRowsCustomFallback.stories.tsx",lineNumber:80,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/Table/Table.noRowsFallback/Table.noRowsCustomFallback.stories.tsx",lineNumber:73,columnNumber:11},void 0)},{key:"task",name:"Title"},{key:"priority",name:"Priority"},{key:"issueType",name:"Issue Type"},{key:"complete",name:"% Complete"}]},render:({columnConfig:s,noRowsFallback:i})=>{const[a]=m.useState([]);return e.jsxDEV(p,{tableConfig:{noRowsFallback:i,containerStyle:{height:500}},columnConfig:s,rows:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/Table/Table.noRowsFallback/Table.noRowsCustomFallback.stories.tsx",lineNumber:106,columnNumber:7},void 0)}};var r,t,n;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(t=o.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};const ao=["NoRowsCustomFallback"];export{o as NoRowsCustomFallback,ao as __namedExportsOrder,io as default};
