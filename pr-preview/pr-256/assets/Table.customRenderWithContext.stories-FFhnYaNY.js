import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{Gn as o,Kn as s,_r as c,gr as l,kn as u,mn as d}from"./@salutejs/sdds-finai-j9UBFxEv.js";import{n as f,t as p}from"./Box-4JdcTeIw.js";import{n as m,nt as h,ot as g,rt as _,t as v}from"./Table-Bl45Js8Q.js";import{n as y,t as b}from"./storySourceDoc-CZAtbknf.js";import{n as x,t as S}from"./DocStoryTemplate-ZHki9reT.js";var C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{i(),x(),b(),f(),c(),s(),m(),h(),u(),C=t(n(),1),w=r(),T={title:`Локальные компоненты/Table/Custom render/Cell Context`,tags:[`!autodocs`],parameters:{docs:{page:S}}},E=`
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
`,D=a(0,20),O=({children:e})=>(0,w.jsx)(p,{$css:{display:`flex`,justifyContent:`center`,alignItems:`center`,width:`100%`,height:`100%`},children:e}),k=()=>{let{rowSize:e,setRowSize:t}=_(),n={big:`small`,small:`medium`,medium:`big`};return(0,w.jsx)(p,{$css:{display:`flex`,justifyContent:`center`,alignItems:`center`,width:`100%`,height:`100%`},children:(0,w.jsxs)(l,{view:`accent`,size:`xxs`,onClick:()=>t(n[e]),children:[`Изменить размер строк на `,n[e]]})})},A=({tabIndex:e})=>{let{checkbox:t}=g(),[n,r]=t;return(0,w.jsx)(o,{tabIndex:e,checked:n,label:`${n?`Выключить`:`Включить`} чекбокс`,onChange:e=>r(e.target.checked)})},j=()=>{let{rowSize:e}=_();return(0,w.jsx)(O,{children:(0,w.jsxs)(d,{bold:!0,children:[`Размер строки `,e]})})},M={...y({preCode:E,previewSource:`shown`}),name:`Работа с контекстом в кастомных ячейках`,args:{rows:D,columnConfig:[{key:`id`,name:(0,w.jsx)(k,{}),renderCell:({tabIndex:e})=>(0,w.jsx)(A,{tabIndex:e})},{key:`task`,width:200,name:`Title`,renderCell:()=>(0,w.jsx)(j,{})},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`}]},argTypes:{},render:({rows:e,columnConfig:t})=>{let[n,r]=(0,C.useState)(!1),i=(0,C.useMemo)(()=>({checkbox:[n,r]}),[n,r]);return(0,w.jsx)(v,{tableConfig:{containerStyle:{height:700}},columnConfig:t,rows:e,rowContextValue:i})}},N=[`CellContext`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Работа с контекстом в кастомных ячейках',
  args: {
    rows,
    columnConfig: [{
      key: 'id',
      name: <HeaderComponent />,
      renderCell: ({
        tabIndex
      }) => <CheckboxCell tabIndex={tabIndex} />
    }, {
      key: 'task',
      width: 200,
      name: 'Title',
      renderCell: () => <TextCell />
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }]
  },
  argTypes: {},
  render: ({
    rows,
    columnConfig
  }) => {
    const [checked, setChecked] = useState(false);
    const rowContextValue = useMemo<ICheckboxCtx>(() => ({
      checkbox: [checked, setChecked]
    }), [checked, setChecked]);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      }
    }} columnConfig={columnConfig} rows={rows} rowContextValue={rowContextValue} />;
  }
}`,...M.parameters?.docs?.source}}}})))()}P();export{M as CellContext,N as __namedExportsOrder,T as default};