import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-BqkGbGCJ.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-BtMPQhPX.js";var p=n({InfinityScroll:()=>y,__namedExportsOrder:()=>b,default:()=>_});function m(e){let{indexForStart:t=0,countOfNewRows:n=200,timeout:r=1e3}=e??{};return new Promise(e=>{let i=o(t,n);setTimeout(()=>e(i),r)})}var h,g,_,v,y,b;function x(){return(x=e((()=>{a(),d(),u(),s(),h=t(r(),1),g=i(),_={title:`Локальные компоненты/Table/InfinityScroll`,tags:[`!autodocs`],parameters:{docs:{page:f},screenshot:{skip:!0,skipReason:`Пробел покрытия: для асинхронной пагинации пока нет ожидания завершения и проверок в play`}}},v=`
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
`,y={...l({preCode:v,previewSource:`shown`}),render:()=>{let e=(0,h.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]),[t,n]=(0,h.useState)(()=>o(0,50)),[r,i]=(0,h.useState)(!1),a=(0,h.useCallback)(async e=>{if(r)return;i(!0);let t=await m({indexForStart:e.length,countOfNewRows:50,timeout:2e3});n(e=>[...e,...t]),i(!1)},[r]);return(0,g.jsx)(c,{tableConfig:{containerStyle:{height:700},infinityScroll:{scrollThreshold:50,onTrigger:a,isLoading:r,hasMore:t.length<6e3}},columnConfig:e,rows:t})}},b=[`InfinityScroll`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const columns: readonly ColumnConfig<Row>[] = useMemo(() => [{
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
    }], []);
    const [rows, setRows] = useState(() => createRows(0, 50));
    const [isLoading, setIsLoading] = useState(false);
    const onTrigger = useCallback(async (rows: Row[]) => {
      if (isLoading) {
        return;
      }
      setIsLoading(true);
      const newData = await loadMoreRows<Row>({
        indexForStart: rows.length,
        countOfNewRows: 50,
        timeout: 2000
      });
      setRows(prev => [...prev, ...newData]);
      setIsLoading(false);
    }, [isLoading]);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      infinityScroll: {
        scrollThreshold: 50,
        onTrigger,
        isLoading,
        hasMore: rows.length < 6000
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,p as t};