import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./Table-D0ew2j3q.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-Dj8NMSo9.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{i(),u(),l(),o(),f=t(n(),1),p=r(),m={title:`Локальные компоненты/Table/Custom render/Summary`,tags:[`!autodocs`],parameters:{docs:{page:d}}},h=`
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
`,g={...c({preCode:h,previewSource:`shown`}),render:()=>{let[e]=(0,f.useState)(a),t=(0,f.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`},{key:`total`,name:`Сумма title и priority`,renderCell:({row:e})=>`${e.task} ${e.priority}`}],[]);return(0,p.jsx)(s,{tableConfig:{enableVirtualization:!1},columnConfig:t,rows:e})}},_=[`Summary`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
      key: 'complete',
      name: '% Complete'
    }, {
      key: 'total',
      name: 'Сумма title и priority',
      renderCell: ({
        row
      }) => \`\${row.task} \${row.priority}\`
    }], []);
    return <Table tableConfig={{
      enableVirtualization: false
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Summary,_ as __namedExportsOrder,m as default};