import{r as m,b as e}from"./react-UEdzNlUe.js";import u from"./DocStoryTemplate-oOfNTcc-.js";import{s as l}from"./storySourceDoc-tVKyHcEN.js";import{B as c}from"./Box-DwdMmXL-.js";import{c as p}from"./Table-DvQ7D22g.js";import{ao as b}from"./@salutejs/plasma-icons-B5kqXqzp.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-yeW7oXin.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-D4vVH3N7.js";import"./@tanstack/react-virtual-k7j9O0lm.js";import"./WithTooltip-KJL26V4Q-O1KeBh24.js";import"./preload-helper-Dpr2iTW6.js";import"./index-Cu4lwwaE.js";import"./index-6DL4hqtk.js";import"./Switch-C1LgXlZE.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./@salutejs/sdds-finai-BpKUYiZ5.js";import"./Collapse-Dew92NnE.js";import"./utils-IliT7xpE.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./react-data-grid-CXwckb3k.js";import"./TableTabs-DduIN3f5.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-CsbWgu9F.js";import"./sharedUiSearch-BtFcnfDb.js";import"./TextField-P2kCEUKP.js";import"./sharedUtilsInputs-CydHBkvU.js";import"./Typography-BQMsSivk.js";import"./ListOfFilters-WPSG5Oj4.js";import"./FiltersActions-DgmQRahB.js";import"./IconButton-BkJehpqG.js";import"./Tooltip-BZDIZOUw.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-CHEyDsfJ.js";import"./NumberFormat-DddrGtwZ.js";import"./EmptyState-DzxbtFt9.js";import"./unidentified@3x-6lV_sJIh.js";import"./MassActions-BjgPjL2O.js";import"./Autocomplete-CJ11mGx-.js";const io={title:"Локальные компоненты/Table/No Rows Fallback/Custom",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
