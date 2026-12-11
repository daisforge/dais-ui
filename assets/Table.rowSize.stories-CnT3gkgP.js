import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-B6l1iajH.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-BYFmIfMj.js";var p=n({RowSize:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=e((()=>{a(),d(),u(),s(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/Table/RowSize`,tags:[`!autodocs`],parameters:{docs:{page:f}}},_=`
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
`,v={name:`Высота строк`,...l({preCode:_,previewSource:`shown`}),render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,h.jsx)(c,{tableConfig:{containerStyle:{height:`700px`},rowSize:{showInControl:!0,default:`small`,available:[`small`,`medium`,`big`],onRowSizeChange:e=>{console.debug(`rowSize changed:`,e)}}},columnConfig:t,rows:e})}},y=[`RowSize`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Высота строк',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columns = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      rowSize: {
        showInControl: true,
        default: 'small',
        available: ['small', 'medium', 'big'],
        onRowSizeChange: size => {
          // eslint-disable-next-line no-console
          console.debug('rowSize changed:', size);
        }
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};