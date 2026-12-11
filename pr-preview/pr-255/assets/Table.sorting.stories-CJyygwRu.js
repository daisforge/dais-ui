import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-B7PvJ-rX.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-BG-NISq3.js";var p=n({Sorting:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{a(),d(),u(),s(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/Table/Sorting/Simple`,parameters:{docs:{page:f}},tags:[`!autodocs`]},_=`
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
`,v={...l({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`,sortingType:`numberSort`},{key:`task`,name:`Title`,sortingType:`stringSort`},{key:`priority`,name:`Priority`,sortingType:(e,t)=>{let n={Critical:2,High:3,Medium:4,Low:5};return(n[e.priority]??0)-(n[t.priority]??0)}},{key:`issueType`,name:`Issue Type`,sortingType:`stringSort`},{key:`complete`,name:`% Complete`,sortingType:`numberSort`}],[]),n=(0,m.useState)([]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:`700px`},sorting:{state:n}},columnConfig:t,rows:e})}},y=[`Sorting`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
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
      // custom sorting
      sortingType: (a: Row, b: Row) => {
        const values = {
          Critical: 2,
          High: 3,
          Medium: 4,
          Low: 5
        };
        const aValue = values[a.priority as keyof typeof values] ?? 0;
        const bValue = values[b.priority as keyof typeof values] ?? 0;
        return aValue - bValue;
      }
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
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      sorting: {
        state: sortingStateAndSetter
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};