import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{$p as a}from"./@salutejs/plasma-icons-BrQbcQGo.js";import{n as o}from"./icons-CAAdzuyP.js";import{n as s,t as c}from"./Table-BS3NWVWk.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-DtBX4fe7.js";var p=n({NoRowsFallback:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{d(),u(),s(),o(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/Table/No Rows Fallback/Simple`,tags:[`!autodocs`],parameters:{docs:{page:f}}},_=`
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
`,v={...l({preCode:_,previewSource:`shown`}),name:`Нет данных`,args:{noRowsFallback:!0,columnConfig:[{key:`id`,name:(0,h.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[`id`,(0,h.jsx)(a,{size:`xs`,color:`inherit`})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}]},argTypes:{noRowsFallback:{control:`boolean`}},render:({noRowsFallback:e,columnConfig:t})=>{let[n]=(0,m.useState)([]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:700},noRowsFallback:e},columnConfig:t,rows:n})}},y=[`NoRowsFallback`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Нет данных',
  args: {
    noRowsFallback: true,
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
  argTypes: {
    noRowsFallback: {
      control: 'boolean'
    }
  },
  render: ({
    noRowsFallback,
    columnConfig
  }) => {
    const [rows] = useState<Row[]>([]);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      noRowsFallback
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};