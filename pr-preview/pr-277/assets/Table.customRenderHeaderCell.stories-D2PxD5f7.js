import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{f as r,o as i}from"./tableData-DMob1pHF.js";import{Ji as a,Ki as o,Ma as s,Na as c,Yi as l,da as u,qi as d,ua as f}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{n as p,t as m}from"./Box-CCbzQfiA.js";import{n as h,t as g}from"./Table-ZmrDu9Q6.js";import{n as _,t as v}from"./storySourceDoc-CZAtbknf.js";import{n as y,t as b}from"./DocStoryTemplate-PVNXzlvq.js";var x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),y(),v(),c(),p(),u(),l(),d(),h(),t(),x=n(),S={title:`Локальные компоненты/Table/Custom render/HeaderCell`,tags:[`!autodocs`],parameters:{docs:{page:b}}},C=`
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
`,w=i(0,20),T=({children:e})=>(0,x.jsx)(m,{$css:{display:`flex`,justifyContent:`center`,alignItems:`center`,width:`100%`,height:`100%`},children:e}),E={..._({preCode:C,previewSource:`shown`}),name:`Кастомизация рендера заголовка колонки`,args:{rows:w,columnConfig:[{key:`id`,name:(0,x.jsx)(T,{children:(0,x.jsx)(o,{text:`ID`,type:`submit`,size:`xs`})})},{key:`task`,width:200,name:(0,x.jsx)(T,{children:(0,x.jsx)(f,{view:`accent`,size:`xxs`,onClick:()=>alert(`Клик по кнопке кастомной ячейки в заголовке колонки`),children:`Кнопка Title`})})},{key:`priority`,name:(0,x.jsx)(T,{children:(0,x.jsx)(s,{text:`Бейдж Priority`,view:`negative`})})},{key:`issueType`,name:(0,x.jsx)(T,{children:(0,x.jsx)(a,{checked:!0})})},{key:`complete`,name:`% Complete`}]},argTypes:{},render:({rows:e,columnConfig:t})=>(0,x.jsx)(g,{tableConfig:{containerStyle:{height:700}},columnConfig:t,rows:e})},D=[`CustomRenderHeaderCell`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Кастомизация рендера заголовка колонки',
  args: {
    rows,
    columnConfig: [{
      key: 'id',
      name: <CellContainer>
            <Chip text="ID" type="submit" size="xs" />
          </CellContainer>
    }, {
      key: 'task',
      width: 200,
      name: <CellContainer>
            <Button view="accent" size="xxs" onClick={() =>
        // Для примера
        // eslint-disable-next-line no-alert
        alert(\`Клик по кнопке кастомной ячейки в заголовке колонки\`)}>
              Кнопка Title
            </Button>
          </CellContainer>
    }, {
      key: 'priority',
      name: <CellContainer>
            <Badge text="Бейдж Priority" view="negative" />
          </CellContainer>
    }, {
      key: 'issueType',
      name: <CellContainer>
            <Checkbox checked />
          </CellContainer>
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
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as CustomRenderHeaderCell,D as __namedExportsOrder,S as default};