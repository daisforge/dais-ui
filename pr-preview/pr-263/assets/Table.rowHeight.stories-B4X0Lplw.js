import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Box-BCocN59X.js";import{Z as l,n as u,q as d,t as f}from"./Table-CKoO5E-L.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";import{n as h}from"./StoriesUtils-CSEzmz4n.js";import{n as g,t as _}from"./DocStoryTemplate-LbJAxdSf.js";var v=n({RowHeight:()=>C,__namedExportsOrder:()=>w,default:()=>x}),y,b,x,S,C,w;function T(){return(T=e((()=>{a(),g(),m(),s(),l(),u(),y=t(r(),1),b=i(),x={title:`Локальные компоненты/Table/RowHeight`,tags:[`!autodocs`],parameters:{docs:{page:_}},component:h},S=`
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
`,C={...p({preCode:S,previewSource:`shown`}),name:`Row height`,render:()=>{let[e]=(0,y.useState)(o),t=(0,y.useMemo)(()=>[{key:`id`,name:`id`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`loremIpsum`,name:`Длинный текст`,width:500,renderCell:({row:e})=>(0,b.jsx)(c,{as:`span`,$css:{textWrap:`wrap`},children:e.loremIpsum})},{key:`complete`,name:`% Complete`}],[]),n=(0,y.useCallback)((e,t)=>{let n=e.loremIpsum.length,r=Math.ceil(n/41),i=Number(d[t.rowSizeName].cell[`padding-block`].slice(0,-2)),a=20*r+i*2;return a>t.rowSizeValue?a:t.rowSizeValue},[]);return(0,b.jsx)(f,{tableConfig:{containerStyle:{height:700},rowHeight:n},columnConfig:t,rows:e})}},w=[`RowHeight`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Row height',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'id'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'loremIpsum',
      name: 'Длинный текст',
      width: 500,
      renderCell: ({
        row
      }) => <Box as="span" $css={{
        textWrap: 'wrap'
      }}>
              {row.loremIpsum}
            </Box>
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    const rowHeight: RowHeightFunc<Row> = useCallback((r, currenRowSize) => {
      const symbolWidth = 11.5;
      const paddingInline = 16;
      const widthOfLoremCol = 500 - paddingInline * 2;
      const symbolsInOneLine = Math.round(widthOfLoremCol / symbolWidth);
      const heightOfLineInitial = 22; // в css
      const heightOfLine = heightOfLineInitial - 2; // скорректированный

      const allSymbols = r.loremIpsum.length;
      const countOfLine = Math.ceil(allSymbols / symbolsInOneLine);
      const paddingBlock = Number(SIZES[currenRowSize.rowSizeName].cell['padding-block'].slice(0, -2));
      const neededHeight = heightOfLine * countOfLine + paddingBlock * 2;
      return neededHeight > currenRowSize.rowSizeValue ? neededHeight : currenRowSize.rowSizeValue;
    }, []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      rowHeight
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,v as t};