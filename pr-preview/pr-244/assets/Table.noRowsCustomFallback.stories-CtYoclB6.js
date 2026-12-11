import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{$p as i}from"./@salutejs/plasma-icons-BMyQK8AE.js";import{n as a}from"./icons-kGvE2K6A.js";import{n as o,t as s}from"./Box-D8FgFlAa.js";import{n as c,t as l}from"./Table-CwWE8yG8.js";import{n as u,t as d}from"./storySourceDoc-CZAtbknf.js";import{n as f,t as p}from"./DocStoryTemplate-jq7UUnuZ.js";var m,h,g,_,v,y,b;function x(){return(x=e((()=>{f(),d(),o(),c(),a(),m=t(n(),1),h=r(),g={title:`Локальные компоненты/Table/No Rows Fallback/Custom`,tags:[`!autodocs`],parameters:{docs:{page:p}}},_=`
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
`,v=(0,h.jsx)(s,{$css:{gridColumn:`1/-1`,display:`flex`,justifyContent:`center`,alignItems:`center`},children:`Нет данных`}),y={...u({preCode:_,previewSource:`shown`}),name:`Кастомизация контента "Нет данных"`,args:{noRowsFallback:{custom:v},columnConfig:[{key:`id`,name:(0,h.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[`id`,(0,h.jsx)(i,{size:`xs`,color:`inherit`})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}]},render:({columnConfig:e,noRowsFallback:t})=>{let[n]=(0,m.useState)([]);return(0,h.jsx)(l,{tableConfig:{noRowsFallback:t,containerStyle:{height:500}},columnConfig:e,rows:n})}},b=[`NoRowsCustomFallback`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as NoRowsCustomFallback,b as __namedExportsOrder,g as default};