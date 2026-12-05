import{r as t,j as w}from"./react-DYHuXpTF.js";import{c as R}from"./tableData-DKA5H0bF.js";import S from"./DocStoryTemplate-qFnfY3jJ.js";import{s as C}from"./storySourceDoc-DI6d-aYW.js";import{c as b}from"./Table-Cxu64Gtd.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CaCP_DZ2.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-CLO3DtMU.js";import"./@tanstack/react-virtual-Bu8qv1jj.js";import"./WithTooltip-KJL26V4Q-B7x59LQ7.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-Dz4tsNGN.js";import"./Switch-8bn2lTpR.js";import"./@sddsjs/sdds_finai-CaCVKY6f.js";import"./@salutejs/sdds-finai-D91-XRRK.js";import"./Box-D9KGzXhL.js";import"./Collapse-R58Ye1LI.js";import"./utils-Dr-pGeBJ.js";import"./constants-l3qHCBZY.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-B7SY6gSV.js";import"./react-data-grid-BaSEVdBA.js";import"./TableTabs-MmUISIAm.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-TeknidX1.js";import"./sharedUiSearch-BB1gwca5.js";import"./TextField-DyjrvdAo.js";import"./sharedUtilsInputs-CyKJ_Y13.js";import"./Typography-M4g0lzxv.js";import"./ListOfFilters-DO4Zda-u.js";import"./FiltersActions-CH5xgZ26.js";import"./IconButton-Bx8g2X0k.js";import"./Tooltip-CWoNjp8E.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-D0TKLIXu.js";import"./NumberFormat-BDb3lzt4.js";import"./EmptyState-BPBzePtZ.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-DXXWqR5Y.js";import"./Autocomplete-DNOxIYba.js";const pe={title:'Локальные компоненты/Table/SelectingRow/Общий Checkbox "Выбрано"',tags:["!autodocs"],parameters:{docs:{page:S}}},h=`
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
`,u={...C({preCode:h,previewSource:"shown"}),name:'Общий Checkbox "Выбрано"',render:()=>{const[m]=t.useState(R),c=t.useMemo(()=>[{key:"id",name:"ID",resizable:!0,subRow:{keyOfColumnInSubRow:"id",isColumnWithArrow:!0}},{key:"issueType",name:"issue",subRow:{keyOfColumnInSubRow:"issueType"}},{key:"developer",name:"Developer"}],[]),n=t.useState(()=>new Set),[g,l]=n,a=e=>e.id!==2,d=e=>e.id===1;return w.jsx(b,{tableConfig:{containerStyle:{height:"700px"},subRows:{getSubRows:e=>e==null?void 0:e.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0,selecting:{state:n,rowKeyGetter:e=>e.id+e.issueType,showDefault:!0,selectingRules:{levels:[1,2]},rowShowCheckbox:a,rowCheckboxDisabled:d,summaryChecked:{checked:({rows:e,selectedRowsIds:o})=>o.size===e.length,indeterminate:({rows:e,selectedRowsIds:o,checkedAll:p})=>e.length>0&&o.size>0&&!p,onChange:({selectedRowsIds:e})=>{l(e)},getCountOfChecked:({selectedRowsIds:e})=>e.size}}},columnConfig:c,rows:m})}};var r,s,i;u.parameters={...u.parameters,docs:{...(r=u.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(s=u.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};const we=["SelectingRowSummary"];export{u as SelectingRowSummary,we as __namedExportsOrder,pe as default};
