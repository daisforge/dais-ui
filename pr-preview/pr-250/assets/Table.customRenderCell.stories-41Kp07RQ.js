import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{Un as o,Wn as s,_r as c,gr as l,vr as u,yr as d}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{n as f,t as p}from"./Box-Cd7YUy3q.js";import{n as m,t as h}from"./Table-DVN7C4Nb.js";import{n as g,t as _}from"./storySourceDoc-CZAtbknf.js";import{n as v,t as y}from"./DocStoryTemplate-BtMPQhPX.js";var b=t({CustomRenderCell:()=>E,__namedExportsOrder:()=>D,default:()=>S}),x,S,C,w,T,E,D;function O(){return(O=e((()=>{i(),v(),_(),d(),f(),c(),s(),m(),n(),x=r(),S={title:`Локальные компоненты/Table/Custom render/Cell`,tags:[`!autodocs`],parameters:{docs:{page:y}}},C=`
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
`,w=a(0,20),T=({children:e})=>(0,x.jsx)(p,{$css:{display:`flex`,justifyContent:`center`,alignItems:`center`,width:`100%`,height:`100%`},children:e}),E={...g({preCode:C,previewSource:`shown`}),name:`Кастомизация рендера ячейки`,args:{rows:w,columnConfig:[{key:`id`,name:`ID`,renderCell:({tabIndex:e})=>(0,x.jsx)(T,{children:(0,x.jsx)(o,{text:`Это чип`,type:`submit`,tabIndex:e})})},{key:`task`,name:`Title`,width:200,renderCell:({row:e,rowIdx:t,tabIndex:n})=>(0,x.jsx)(T,{children:(0,x.jsx)(l,{view:`positive`,tabIndex:n,onClick:()=>alert(`Строка ${t+1}. Клик по кнопке кастомной ячейки`),children:e?.task})})},{key:`priority`,name:`Priority`,renderCell:({row:e,tabIndex:t})=>(0,x.jsx)(T,{children:(0,x.jsx)(u,{text:e.priority,view:{High:`accent`,Medium:`warning`,Low:`dark`,Critical:`negative`}[e.priority]||`default`,tabIndex:t})})},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}]},argTypes:{},render:({rows:e,columnConfig:t})=>(0,x.jsx)(h,{tableConfig:{containerStyle:{height:700}},columnConfig:t,rows:e})},D=[`CustomRenderCell`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Кастомизация рендера ячейки',
  args: {
    rows,
    columnConfig: [{
      key: 'id',
      name: 'ID',
      renderCell: ({
        tabIndex
      }) => <CellContainer>
            <Chip text="Это чип" type="submit" tabIndex={tabIndex} />
          </CellContainer>
    }, {
      key: 'task',
      name: 'Title',
      width: 200,
      renderCell: ({
        row,
        rowIdx,
        tabIndex
      }) => <CellContainer>
            <Button view="positive" tabIndex={tabIndex} onClick={() =>
        // Для примера
        // eslint-disable-next-line no-alert
        alert(\`Строка \${rowIdx + 1}. Клик по кнопке кастомной ячейки\`)}>
              {row?.task}
            </Button>
          </CellContainer>
    }, {
      key: 'priority',
      name: 'Priority',
      renderCell: ({
        row,
        tabIndex
      }) => {
        const viewMap: Record<Row['priority'], ComponentProps<typeof Badge>['view']> = {
          High: 'accent',
          Medium: 'warning',
          Low: 'dark',
          Critical: 'negative'
        };
        return <CellContainer>
              <Badge text={row.priority} view={viewMap[row.priority] || 'default'} tabIndex={tabIndex} />
            </CellContainer>;
      }
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }]
  },
  argTypes: {},
  render: ({
    rows,
    columnConfig
  }) => <Table tableConfig={{
    containerStyle: {
      height: 700
    }
  }} columnConfig={columnConfig} rows={rows} />
}`,...E.parameters?.docs?.source}}}})))()}export{O as n,b as t};