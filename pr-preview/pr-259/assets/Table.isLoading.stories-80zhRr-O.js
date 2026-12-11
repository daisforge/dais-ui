import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-Di6AiXE4.js";import{n as l,t as u}from"./Switch-c8CQJm9J.js";import{n as d,t as f}from"./storySourceDoc-CZAtbknf.js";import{n as p,t as m}from"./DocStoryTemplate-BSEAzqSf.js";var h=n({IsLoading:()=>b,__namedExportsOrder:()=>x,default:()=>v}),g,_,v,y,b,x;function S(){return(S=e((()=>{a(),p(),f(),l(),s(),g=t(r(),1),_=i(),v={title:`Локальные компоненты/Table/IsLoading`,tags:[`!autodocs`],parameters:{docs:{page:m},screenshot:{skip:!0,skipReason:`Пробел покрытия: пока нет фиксированного состояния загрузчика и проверок в play`}}},y=`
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
`,b={...d({preCode:y,previewSource:`shown`}),name:`IsLoading`,render:()=>{let[e]=(0,g.useState)(o),[t,n]=(0,g.useState)(!1),r=(0,g.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(u,{style:{width:`fit-content`},label:t?`Скрыть overlay`:`Показать overlay`,checked:t,onChange:()=>n(e=>!e)}),(0,_.jsx)(c,{tableConfig:{containerStyle:{height:500},isLoading:{boolean:!0,skeletonRowsCount:5},loadingOverlay:{active:t,showSubtitleDelay:3e3,subtitle:`Данные обрабатываются, обычно это занимает не более 10 секунд`}},columnConfig:r,rows:e})]})}},x=[`IsLoading`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'IsLoading',
  render: () => {
    const [rows] = useState(createRows);
    const [isVisibleLoadingOverlay, setIsVisibleLoadingOverlay] = useState(false);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }], []);
    return <>
        <Switch style={{
        width: 'fit-content'
      }} label={isVisibleLoadingOverlay ? 'Скрыть overlay' : 'Показать overlay'} checked={isVisibleLoadingOverlay} onChange={() => setIsVisibleLoadingOverlay(prev => !prev)} />
        <Table tableConfig={{
        containerStyle: {
          height: 500
        },
        isLoading: {
          boolean: true,
          skeletonRowsCount: 5
        },
        loadingOverlay: {
          active: isVisibleLoadingOverlay,
          showSubtitleDelay: 3000,
          subtitle: 'Данные обрабатываются, обычно это занимает не более 10 секунд'
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,h as t};