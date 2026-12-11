import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-qnp9Oml6.js";import{n as l,t as u}from"./Select-CFbSGqQW.js";import{n as d,t as f}from"./storySourceDoc-CZAtbknf.js";import{n as p,t as m}from"./DocStoryTemplate-BtMPQhPX.js";var h=n({HighlightActiveTypeTable:()=>w,__namedExportsOrder:()=>T,default:()=>S}),g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{a(),p(),f(),l(),s(),g=t(r(),1),_=i(),{expect:v,userEvent:y,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,S={title:`Локальные компоненты/Table/HighlightActiveType`,tags:[`!autodocs`],parameters:{docs:{page:m}}},C=`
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
`,w={play:async({canvasElement:e})=>{let t=x(e),n=await t.findByRole(`gridcell`,{name:/^2$/},{timeout:1e4});await y.click(n),await b(()=>v(t.getByRole(`gridcell`,{selected:!0})).toHaveTextContent(/^2$/),{timeout:1e4})},...d({preCode:C,previewSource:`hidden`}),render:()=>{let[e]=(0,g.useState)(o),[t,n]=(0,g.useState)(`row`),r=(0,g.useMemo)(()=>[{key:`id`,name:(0,_.jsx)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:`id`})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,_.jsxs)(_.Fragment,{children:[`Выбрать тип выделения`,(0,_.jsx)(u,{value:t,onChange:e=>n(e),items:[`row`,`cell`,`disabled`].map(e=>({label:e,value:e}))}),(0,_.jsx)(`br`,{}),(0,_.jsx)(c,{tableConfig:{containerStyle:{height:700},highlightActiveType:t},columnConfig:r,rows:e})]})}},T=[`HighlightActiveTypeTable`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const cell = await canvas.findByRole('gridcell', {
      name: /^2$/
    }, {
      timeout: 10000
    });
    await userEvent.click(cell);
    await waitFor(() => expect(canvas.getByRole('gridcell', {
      selected: true
    })).toHaveTextContent(/^2$/), {
      timeout: 10000
    });
  },
  ...storySourceDoc({
    preCode,
    previewSource: 'hidden'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [highlightActiveType, setHighlightActiveType] = useState<HighlightActiveType>('row');
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: <div style={{
        display: 'flex',
        justifyContent: 'space-between'
      }}>
              id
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
    return <>
        Выбрать тип выделения
        <Select value={highlightActiveType} onChange={v => setHighlightActiveType(v as HighlightActiveType)} items={['row', 'cell', 'disabled'].map(i => ({
        label: i,
        value: i
      }))} />
        <br />
        <Table tableConfig={{
        containerStyle: {
          height: 700
        },
        highlightActiveType
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,h as t};