import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,l as o,o as s}from"./tableData-DMob1pHF.js";import{n as c,t as l}from"./Table-D0ew2j3q.js";import{n as u,t as d}from"./storySourceDoc-CZAtbknf.js";import{n as f,t as p}from"./DocStoryTemplate-Dj8NMSo9.js";var m=n({SimpleTable:()=>y,__namedExportsOrder:()=>b,default:()=>_}),h,g,_,v,y,b;function x(){return(x=e((()=>{a(),f(),d(),c(),h=t(r(),1),g=i(),_={title:`Локальные компоненты/Table/ColumnsGrouping`,tags:[`!autodocs`],parameters:{docs:{page:p}},args:{headerTreeLvl:Object.keys(o)[0]},argTypes:{headerTreeLvl:{description:`Уровни вложенности шапки таблицы`,control:{type:`radio`},options:Object.keys(o)}}},v=`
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
`,y={...u({preCode:v,previewSource:`shown`}),args:{headerTreeLvl:`lvl3`},name:`Columns grouping`,render:({headerTreeLvl:e})=>{let[t]=(0,h.useState)(s),n=(0,h.useMemo)(()=>[...o[e]??[]],[e]);return(0,g.jsx)(l,{tableConfig:{containerStyle:{height:700},columnsControl:{enable:!0},resizableColumn:!0},columnConfig:n,rows:t},e)}},b=[`SimpleTable`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  args: {
    headerTreeLvl: 'lvl3'
  },
  name: 'Columns grouping',
  render: ({
    headerTreeLvl
  }) => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnOrColumnGroupConfig<Row>[]>(() => [...(dataObj[headerTreeLvl] ?? [])], [headerTreeLvl]);
    return <Table key={headerTreeLvl} tableConfig={{
      containerStyle: {
        height: 700
      },
      columnsControl: {
        enable: true
      },
      resizableColumn: true
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,m as t};