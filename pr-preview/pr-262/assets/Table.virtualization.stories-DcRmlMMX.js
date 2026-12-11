import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-6WOG8OwS.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-Bj1_QENN.js";var p=n({Virtualization:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{a(),d(),u(),s(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/Table/Virtualization`,tags:[`!autodocs`],parameters:{docs:{page:f}}},_=`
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
`,v={...l({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,h.jsx)(c,{tableConfig:{enableVirtualization:!1},columnConfig:t,rows:e})}},y=[`Virtualization`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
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
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Table tableConfig={{
      enableVirtualization: false
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};