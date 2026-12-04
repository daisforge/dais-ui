import{r as m,b as e}from"./react-UEdzNlUe.js";import u from"./DocStoryTemplate-B0TvE2dp.js";import{s as l}from"./storySourceDoc-tVKyHcEN.js";import{B as c}from"./Box-yKO-emEq.js";import{c as p}from"./Table-Cx-O158h.js";import{ao as b}from"./@salutejs/plasma-icons-C4dUV3zq.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-DBQTdBSO.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-heZVaJrT.js";import"./@tanstack/react-virtual-zy3BDrqT.js";import"./WithTooltip-KJL26V4Q-C5sYzWIX.js";import"./preload-helper-DUkwVDNV.js";import"./index-Cu4lwwaE.js";import"./index-gkeHlKcH.js";import"./Switch-D05dDasp.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/sdds-finai-CvOd907Z.js";import"./Collapse-CXfEP7uf.js";import"./utils-DROjJ96j.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./react-data-grid-G16pGRxz.js";import"./TableTabs-BFL40Xc2.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-CcE3pqQe.js";import"./sharedUiSearch-B8hxaRjB.js";import"./TextField-Dq7uws1U.js";import"./sharedUtilsInputs-C-Mp3kEX.js";import"./Typography-BScVyu-B.js";import"./ListOfFilters-C4trK0_8.js";import"./FiltersActions-B8Uej3DF.js";import"./IconButton-CUFdsbxj.js";import"./Tooltip-B26MoNoU.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-CY_ZzUDz.js";import"./NumberFormat-DB7kpHfF.js";import"./EmptyState-5EwzyKoS.js";import"./unidentified@3x-M304chOH.js";import"./MassActions-D1NuDpO4.js";import"./Autocomplete-Dma9Jef1.js";const io={title:"Локальные компоненты/Table/No Rows Fallback/Custom",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
