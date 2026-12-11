import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./Table-6zaAZzBa.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-BtMPQhPX.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{i(),u(),l(),o(),f=t(n(),1),p=r(),m={title:`Локальные компоненты/Table/Sorting/Manual`,tags:[`!autodocs`],parameters:{docs:{page:d}}},h=`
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
`,g={...c({preCode:h,previewSource:`shown`}),render:()=>{let e=(0,f.useMemo)(()=>a(),[]),[t,n]=(0,f.useState)(e),r=(0,f.useMemo)(()=>[{key:`id`,name:`ID`,sortingType:`numberSort`},{key:`task`,name:`Title`,sortingType:`stringSort`},{key:`priority`,name:`Priority`,sortingType:`stringSort`},{key:`issueType`,name:`Issue Type`,sortingType:`stringSort`},{key:`complete`,name:`% Complete`,sortingType:`numberSort`}],[]),i=(0,f.useState)([]),[o]=i;return(0,f.useEffect)(()=>{let t=o[0];if(!t){n(e);return}let r=[...e].sort((e,n)=>{let r=e[t.columnKey],i=n[t.columnKey];return typeof r==`number`&&typeof i==`number`?t.direction===`ASC`?r-i:i-r:typeof r==`string`&&typeof i==`string`&&r[0]&&i[0]?t.direction===`ASC`?r.localeCompare(i):i.localeCompare(r):0});n(r)},[o]),(0,p.jsx)(s,{tableConfig:{containerStyle:{height:`700px`},sorting:{state:i,manualSorting:!0}},columnConfig:r,rows:t})}},_=[`ManualSorting`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const rows = useMemo(() => createRows(), []);
    const [sortedRows, setSortedRows] = useState(rows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      sortingType: 'numberSort'
    }, {
      key: 'task',
      name: 'Title',
      sortingType: 'stringSort'
    }, {
      key: 'priority',
      name: 'Priority',
      sortingType: 'stringSort'
    }, {
      key: 'issueType',
      name: 'Issue Type',
      sortingType: 'stringSort'
    }, {
      key: 'complete',
      name: '% Complete',
      sortingType: 'numberSort'
    }], []);
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const [state] = sortingStateAndSetter;
    useEffect(() => {
      const sortColState = state[0];
      if (!sortColState) {
        setSortedRows(rows);
        return;
      }
      const sortRows = [...rows].sort((a, b) => {
        const aValue = a[sortColState.columnKey as keyof Row];
        const bValue = b[sortColState.columnKey as keyof Row];
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortColState.direction === 'ASC' ? aValue - bValue : bValue - aValue;
        }
        if (typeof aValue === 'string' && typeof bValue === 'string' && aValue[0] && bValue[0]) {
          return sortColState.direction === 'ASC' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
        }
        return 0;
      });
      setSortedRows(sortRows);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state]);
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      sorting: {
        state: sortingStateAndSetter,
        manualSorting: true
      }
    }} columnConfig={columnConfig} rows={sortedRows} />;
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ManualSorting,_ as __namedExportsOrder,m as default};