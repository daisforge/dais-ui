import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-C_rsZpha.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-BG-NISq3.js";var p=n({ColumnResizing:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{a(),d(),u(),s(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/Table/ColumnResizing`,tags:[`!autodocs`],parameters:{docs:{page:f}}},_=`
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
`,v={...l({preCode:_,previewSource:`shown`}),name:`Изменение ширины колонки`,render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useState)([]),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`,resizable:!0,minWidth:200,width:300,maxWidth:500,sortingType:`stringSort`},{key:`task`,name:`Title`,resizable:!0,minWidth:200,sortingType:`stringSort`},{key:`issueType`,name:`Issue Type`,sortingType:`stringSort`,resizable:!0},{key:`priority`,name:`Priority`,sortingType:`stringSort`,resizable:!1}],[]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:`700px`},columnsControl:{enable:!0,pinnedDefault:[`task`]},resizableColumn:!0,sorting:{state:t}},columnConfig:n,rows:e})}},y=[`ColumnResizing`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Изменение ширины колонки',
  render: () => {
    const [rows] = useState(createRows);
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      resizable: true,
      minWidth: 200,
      width: 300,
      maxWidth: 500,
      sortingType: 'stringSort'
    }, {
      key: 'task',
      name: 'Title',
      resizable: true,
      minWidth: 200,
      sortingType: 'stringSort'
    }, {
      key: 'issueType',
      name: 'Issue Type',
      sortingType: 'stringSort',
      resizable: true
    }, {
      key: 'priority',
      name: 'Priority',
      sortingType: 'stringSort',
      resizable: false
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      columnsControl: {
        enable: true,
        pinnedDefault: ['task']
      },
      resizableColumn: true,
      sorting: {
        state: sortingStateAndSetter
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};