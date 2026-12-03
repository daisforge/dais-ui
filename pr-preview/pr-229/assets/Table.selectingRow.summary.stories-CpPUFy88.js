import{r as t,b as w}from"./react-UEdzNlUe.js";import{c as b}from"./tableData-DKA5H0bF.js";import R from"./DocStoryTemplate-CHkIfagq.js";import{s as S}from"./storySourceDoc-DI6d-aYW.js";import{c as C}from"./Table-DiVEr_jA.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-BV0gV1VS.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-CxzYahXk.js";import"./@tanstack/react-virtual-C8mYwpch.js";import"./WithTooltip-KJL26V4Q-CtG95DRM.js";import"./preload-helper-yjSLl_kn.js";import"./index-Cu4lwwaE.js";import"./index-Ccmmi3QR.js";import"./Switch-CKCyKHv7.js";import"./@sddsjs/sdds_finai-CVC5YMFI.js";import"./@salutejs/sdds-finai-HKFhQZBE.js";import"./Box-qMnpo-Hq.js";import"./Collapse-BQ1kt7lh.js";import"./utils-C-wN6TVc.js";import"./constants-BFl4eytV.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-B7bnhNbY.js";import"./react-data-grid-CUA79IjB.js";import"./TableTabs-7BMUe9Fk.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-CpClIXnJ.js";import"./sharedUiSearch-CBovGMzm.js";import"./TextField-ngbX09yx.js";import"./sharedUtilsInputs-D4LEQp7I.js";import"./Typography-DqkXzZ7t.js";import"./ListOfFilters-DxtT51nG.js";import"./FiltersActions-BGq4RE9P.js";import"./IconButton-CXf7Z-e-.js";import"./Tooltip-DZIO2DB0.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-CLkrCvFV.js";import"./NumberFormat-DbwfmE4-.js";import"./EmptyState-CL4hmnrr.js";import"./unidentified@3x-CnFfUH1M.js";import"./MassActions-zmi5gckm.js";import"./Autocomplete-DdxJ7QTs.js";const pe={title:'Локальные компоненты/Table/SelectingRow/Общий Checkbox "Выбрано"',tags:["!autodocs"],parameters:{docs:{page:R}}},g=`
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
`,u={...S({preCode:g,previewSource:"shown"}),name:'Общий Checkbox "Выбрано"',render:()=>{const[m]=t.useState(b),c=t.useMemo(()=>[{key:"id",name:"ID",resizable:!0,subRow:{keyOfColumnInSubRow:"id",isColumnWithArrow:!0}},{key:"issueType",name:"issue",subRow:{keyOfColumnInSubRow:"issueType"}},{key:"developer",name:"Developer"}],[]),n=t.useState(()=>new Set),[h,l]=n,a=e=>e.id!==2,d=e=>e.id===1;return w.jsxDEV(C,{tableConfig:{containerStyle:{height:"700px"},subRows:{getSubRows:e=>e==null?void 0:e.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0,selecting:{state:n,rowKeyGetter:e=>e.id+e.issueType,showDefault:!0,selectingRules:{levels:[1,2]},rowShowCheckbox:a,rowCheckboxDisabled:d,summaryChecked:{checked:({rows:e,selectedRowsIds:o})=>o.size===e.length,indeterminate:({rows:e,selectedRowsIds:o,checkedAll:p})=>e.length>0&&o.size>0&&!p,onChange:({selectedRowsIds:e})=>{l(e)},getCountOfChecked:({selectedRowsIds:e})=>e.size}}},columnConfig:c,rows:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/Table/Table.selecting/Table.selectingRow.summary.stories.tsx",lineNumber:83,columnNumber:7},void 0)}};var s,r,i;u.parameters={...u.parameters,docs:{...(s=u.parameters)==null?void 0:s.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Общий Checkbox "Выбрано"',
  render: () => {
    const [rows] = useState(createRows);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      resizable: true,
      subRow: {
        keyOfColumnInSubRow: 'id',
        isColumnWithArrow: true
      }
    }, {
      key: 'issueType',
      name: 'issue',
      subRow: {
        keyOfColumnInSubRow: 'issueType'
      }
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const [_, setSelectedRows] = selectingRowStateAndSetter;
    const rowShowCheckbox = (r: Row) => r.id !== 2;
    const rowCheckboxDisabled = (r: Row) => r.id === 1;
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      resizableColumn: true,
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id + r.issueType,
        showDefault: true,
        selectingRules: {
          levels: [1, 2]
        },
        rowShowCheckbox,
        rowCheckboxDisabled,
        summaryChecked: {
          checked: ({
            rows,
            selectedRowsIds
          }) =>
          // Любая логика для включения Checkbox
          // ...
          selectedRowsIds.size === rows.length,
          indeterminate: ({
            rows,
            selectedRowsIds,
            checkedAll
          }) => {
            // Любая логика для отображения indeterminate у Checkbox
            // ...
            const isIndet = rows.length > 0 && selectedRowsIds.size > 0 && !checkedAll;
            return isIndet;
          },
          onChange: ({
            selectedRowsIds
          }) => {
            // Любая логика для обработки события изменения состояния выбора строки
            // ...
            setSelectedRows(selectedRowsIds);
          },
          getCountOfChecked: ({
            selectedRowsIds
          }) =>
          // Любая логика для отображения количества выбранных строк
          // ...
          selectedRowsIds.size
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...(i=(r=u.parameters)==null?void 0:r.docs)==null?void 0:i.source}}};const we=["SelectingRowSummary"];export{u as SelectingRowSummary,we as __namedExportsOrder,pe as default};
