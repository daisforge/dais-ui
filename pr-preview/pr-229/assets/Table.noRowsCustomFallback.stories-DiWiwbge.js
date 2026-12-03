import{r as m,b as e}from"./react-UEdzNlUe.js";import u from"./DocStoryTemplate-8rkNpI2H.js";import{s as l}from"./storySourceDoc-DI6d-aYW.js";import{B as c}from"./Box-idiOoiL8.js";import{c as p}from"./Table-jQ9G6fra.js";import{ao as b}from"./@salutejs/plasma-icons-C-jbBKBg.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CMrD1JJm.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-IKYyaUSI.js";import"./@tanstack/react-virtual-CdmqN7rh.js";import"./WithTooltip-KJL26V4Q-xlBoumld.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Dcib-yB6.js";import"./Switch-iwJiQNeE.js";import"./@sddsjs/sdds_finai-CTcnfA4b.js";import"./@salutejs/sdds-finai-0eFQVzMO.js";import"./Collapse-D0NwYeYB.js";import"./utils-DxN9DEGO.js";import"./constants-C6GWE--G.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./react-data-grid-D3jGEyrb.js";import"./TableTabs-C1QqfUOQ.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-BstssPjv.js";import"./sharedUiSearch-DhbQDmtk.js";import"./TextField-CodTyO9K.js";import"./sharedUtilsInputs-DBN_S3BM.js";import"./Typography-BHn2ALG4.js";import"./ListOfFilters-Dd72nYMP.js";import"./FiltersActions-Aqdk8XYb.js";import"./IconButton-BaaDZr_L.js";import"./Tooltip-DkvF8DAe.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-BGl3OmvJ.js";import"./NumberFormat-w-YDYcKt.js";import"./EmptyState-DybkjK23.js";import"./unidentified@3x-CnFfUH1M.js";import"./MassActions-BuDoonXU.js";import"./Autocomplete-C-qSBr-y.js";const io={title:"Локальные компоненты/Table/No Rows Fallback/Custom",tags:["!autodocs"],parameters:{docs:{page:u}}},d=`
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
