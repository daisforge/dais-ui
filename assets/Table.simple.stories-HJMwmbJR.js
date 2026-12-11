import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{$p as s}from"./@salutejs/plasma-icons-CJWi_6Z_.js";import{n as c}from"./icons-CbHCuGm3.js";import{n as l,t as u}from"./Table-B6l1iajH.js";import{i as d,r as f}from"./TextField-Rrw5lipI.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";import{n as h,t as g}from"./DocStoryTemplate-BYFmIfMj.js";var _=n({MillionCells:()=>w,SimpleTable:()=>C,__namedExportsOrder:()=>T,default:()=>x});function v(e){return`${e.column.key}×${e.row}`}var y,b,x,S,C,w,T;function E(){return(E=e((()=>{a(),h(),m(),l(),d(),c(),y=t(r(),1),b=i(),x={title:`Локальные компоненты/Table/SimpleTable`,tags:[`!autodocs`],parameters:{docs:{page:g}}},S=`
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
`,C={...p({preCode:S,previewSource:`shown`}),name:`Simple Table`,render:()=>{let[e]=(0,y.useState)(o),t=(0,y.useMemo)(()=>[{key:`id`,name:(0,b.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[`id`,(0,b.jsx)(s,{size:`xs`,color:`inherit`})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,b.jsx)(u,{tableConfig:{containerStyle:{height:700}},columnConfig:t,rows:e})}},w={...p({preCode:S,previewSource:`shown`}),name:`MillionCells`,render:()=>{let[e,t]=(0,y.useState)(5e6),[n,r]=(0,y.useState)(30),i=(0,y.useMemo)(()=>Array.from({length:e},(e,t)=>t),[e]),a=(0,y.useMemo)(()=>{let e=[];for(let t=0;t<n;t+=1){let n=String(t);e.push({key:n,name:n,width:150,resizable:!0,renderCell:v})}return e},[n]);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[`columnsCount`,(0,b.jsx)(f,{value:n,min:1,width:300,type:`number`,onChange:e=>r(+e.target.value)}),`rowsCount`,(0,b.jsx)(f,{value:e,min:1,width:300,type:`number`,onChange:e=>t(+e.target.value)})]}),(0,b.jsx)(u,{tableConfig:{containerStyle:{height:`80dvh`},fullScreenEnabled:!0},columnConfig:a,rows:i})]})}},T=[`SimpleTable`,`MillionCells`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Simple Table',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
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
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'MillionCells',
  render: () => {
    const [rowsCount, setRowsCount] = useState(5000000);
    const [columnsCount, setColumnsCount] = useState(30);
    const rows: any[] = useMemo(() => Array.from({
      length: rowsCount
    }, (_, i) => i), [rowsCount]);
    const columns = useMemo(() => {
      const columns: ColumnConfig<any>[] = [];
      for (let i = 0; i < columnsCount; i += 1) {
        const key = String(i);
        columns.push({
          key,
          name: key,
          width: 150,
          resizable: true,
          renderCell: renderCoordinates
        });
      }
      return columns;
    }, [columnsCount]);
    return <>
        <div style={{
        display: 'flex',
        gap: 8
      }}>
          columnsCount
          <TextField value={columnsCount} min={1} width={300} type="number" onChange={e => setColumnsCount(+e.target.value)} />
          rowsCount
          <TextField value={rowsCount} min={1} width={300} type="number" onChange={e => setRowsCount(+e.target.value)} />
        </div>

        <Table tableConfig={{
        containerStyle: {
          height: '80dvh'
        },
        fullScreenEnabled: true
      }} columnConfig={columns} rows={rows} />
      </>;
  }
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,_ as t};