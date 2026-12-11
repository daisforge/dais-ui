import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./Table-DVN7C4Nb.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-BtMPQhPX.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{i(),u(),l(),o(),f=t(n(),1),p=r(),m={title:`Локальные компоненты/Table/SelectingRow/Многоуровневая таблица`,tags:[`!autodocs`],parameters:{docs:{page:d}}},h=`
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
`,g={...c({preCode:h,previewSource:`shown`}),name:`Многоуровневая таблица`,render:()=>{let[e]=(0,f.useState)(a),t=(0,f.useMemo)(()=>[{key:`id`,name:`ID`,subRow:{keyOfColumnInSubRow:`id`,isColumnWithArrow:!0},resizable:!0},{key:`issueType`,name:`issue`,subRow:{keyOfColumnInSubRow:`issueType`}},{key:`developer`,name:`Developer`}],[]),n=(0,f.useState)(()=>new Set);return(0,p.jsx)(s,{tableConfig:{containerStyle:{height:`700px`},resizableColumn:!0,subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},selecting:{state:n,rowKeyGetter:e=>e.id+e.issueType,showDefault:!0,selectingRules:{levels:[1,2]},rowCheckboxDisabled:e=>e.id===`10001`,rowShowCheckbox:e=>e.id!==2}},columnConfig:t,rows:e})}},_=[`SelectingRow`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Многоуровневая таблица',
  render: () => {
    const [rows] = useState(createRows);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      subRow: {
        keyOfColumnInSubRow: 'id',
        isColumnWithArrow: true
      },
      resizable: true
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
    const rowShowCheckbox = (r: Row) => r.id !== 2;
    const rowCheckboxDisabled = (r: Row) => r.id === '10001';
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      resizableColumn: true,
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id + r.issueType,
        showDefault: true,
        selectingRules: {
          levels: [1, 2]
        },
        rowCheckboxDisabled,
        rowShowCheckbox
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as SelectingRow,_ as __namedExportsOrder,m as default};