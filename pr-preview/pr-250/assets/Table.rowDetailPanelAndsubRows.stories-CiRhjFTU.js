import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,s as a}from"./tableData-DMob1pHF.js";import{vr as o,yr as s}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{n as c,t as l}from"./Table-DPuALmqS.js";import{n as u,t as d}from"./storySourceDoc-CZAtbknf.js";import{h as f}from"./StoriesUtils-ChMPtFfC.js";import{n as p,t as m}from"./DocStoryTemplate-BtMPQhPX.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{i(),p(),d(),s(),c(),h=t(n(),1),g=r(),_={title:`Локальные компоненты/Table/RowDetailPanel/WithSubRows`,tags:[`!autodocs`],parameters:{docs:{page:m}},component:f},v=`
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
`,y={...u({preCode:v,previewSource:`shown`}),name:`RowDetailAndSubRows`,render:()=>{let[e]=(0,h.useState)(()=>a()),t=(0,h.useMemo)(()=>[{key:`block`,name:`Блок / Трайб / Продукт`,subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}}},resizable:!0},{key:`blockActivity`,name:`Активность блока`,title:`123`,subRow:{isColumnWithArrow:!0}},{key:``,minWidth:170,name:`Локация трайба`,subRow:{renderSubRowCell:(e,t)=>t===1?(0,g.jsx)(o,{view:`accent`,size:`m`,children:e.row?.tribeZone}):null}},{key:`q1`,name:`Q1`,subRow:{keyOfColumnInSubRow:`q1`}},{key:`q2`,name:`Q2`,subRow:{keyOfColumnInSubRow:`q1`}},{key:`q3`,name:`Q3`,subRow:{keyOfColumnInSubRow:`q1`}},{key:`q4`,name:`Q4`,subRow:{keyOfColumnInSubRow:`q1`}}],[]);return(0,g.jsx)(l,{tableConfig:{containerStyle:{height:`700px`},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},rowDetailPanel:{rowKeyGetter:e=>e.id,isRowWithDetail:e=>e.id===2||e.id===`2tribe`||e.id===`2product`||e.id===3,renderRowDetail:({row:e})=>(0,g.jsxs)(`div`,{children:[`rowDetail `,e.id]}),expandButtonColumnKey:`blockActivity`,detailHeight:500},resizableColumn:!0},columnConfig:t,rows:e})}},b=[`RowDetailAndSubRows`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'RowDetailAndSubRows',
  render: () => {
    const [rows] = useState(() => createRowsTree());
    const columns = useMemo<readonly ColumnConfig<TreeRow>[]>(() => [{
      key: 'block',
      name: 'Блок / Трайб / Продукт',
      subRow: {
        keyOfColumnInSubRow: lvl => {
          switch (lvl) {
            case 0:
              return 'block';
            case 1:
              return 'tribe';
            case 2:
              return 'product';
            default:
              return 'block';
          }
        }
      },
      resizable: true
    }, {
      key: 'blockActivity',
      name: 'Активность блока',
      title: '123',
      subRow: {
        isColumnWithArrow: true
      }
    }, {
      key: '',
      minWidth: 170,
      name: 'Локация трайба',
      subRow: {
        renderSubRowCell: (props, lvl) => {
          if (lvl === 1) {
            return <Badge view="accent" size="m">
                    {props.row?.tribeZone}
                  </Badge>;
          }
          return null;
        }
      }
    }, {
      key: 'q1',
      name: 'Q1',
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }, {
      key: 'q2',
      name: 'Q2',
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }, {
      key: 'q3',
      name: 'Q3',
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }, {
      key: 'q4',
      name: 'Q4',
      subRow: {
        keyOfColumnInSubRow: 'q1'
      }
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      subRows: {
        getSubRows: row => row?.subRows,
        rowKeyGetter: row => row.id
      },
      rowDetailPanel: {
        rowKeyGetter: r => r.id,
        isRowWithDetail: r => r.id === 2 || r.id === '2tribe' || r.id === '2product' || r.id === 3,
        renderRowDetail: ({
          row
        }) => <div>rowDetail {row.id}</div>,
        expandButtonColumnKey: 'blockActivity',
        detailHeight: 500
      },
      resizableColumn: true
    }} columnConfig={columns} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as RowDetailAndSubRows,b as __namedExportsOrder,_ as default};