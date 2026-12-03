import{r as t,j as n}from"./react-DYHuXpTF.js";import{b as p}from"./tableData-DKA5H0bF.js";import c from"./DocStoryTemplate-BNCm8F5x.js";import{s as w}from"./storySourceDoc-tVKyHcEN.js";import{a as b}from"./StoriesUtils-B6bCuApl.js";import{c as d}from"./Table-CpirsN3N.js";import{s as R}from"./@salutejs/sdds-finai-oCujFLl2.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CmnhtPHc.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-C4DFK53o.js";import"./@tanstack/react-virtual-CC0PM0aV.js";import"./WithTooltip-KJL26V4Q-D7BaHUXL.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-BxzKS4Qb.js";import"./Switch-mHi81FwB.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./Box-Dyn8hCEr.js";import"./Collapse-B79YvYBo.js";import"./utils-BFCYhYJk.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-0JLgJUlc.js";import"./react-data-grid-D9Z46EKS.js";import"./TableTabs-D-CZaX8q.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-DDAsBwr6.js";import"./sharedUiSearch-4TMg_d_P.js";import"./TextField-DG3Bi3fi.js";import"./sharedUtilsInputs-CMViPoWl.js";import"./Typography-2UMzyIZ1.js";import"./ListOfFilters-BYRFbhG4.js";import"./FiltersActions-DSs5iRKR.js";import"./IconButton-C-dCHwAV.js";import"./Tooltip-DoEwdTl1.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-Drf8RoZP.js";import"./NumberFormat-Cyx7lcoC.js";import"./EmptyState-CgV4fkmf.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-CUrwfNnS.js";import"./Autocomplete-BfGQgu2E.js";const le={title:"Локальные компоненты/Table/RowDetailPanel/WithSubRows",tags:["!autodocs"],parameters:{docs:{page:c}},component:b},y=`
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
`,o={...w({preCode:y,previewSource:"shown"}),name:"RowDetailAndSubRows",render:()=>{const[s]=t.useState(()=>p()),a=t.useMemo(()=>[{key:"block",name:"Блок / Трайб / Продукт",subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return"block";case 1:return"tribe";case 2:return"product";default:return"block"}}},resizable:!0},{key:"blockActivity",name:"Активность блока",title:"123",subRow:{isColumnWithArrow:!0}},{key:"",minWidth:170,name:"Локация трайба",subRow:{renderSubRowCell:(e,l)=>{var r;return l===1?n.jsx(R,{view:"accent",size:"m",children:(r=e.row)==null?void 0:r.tribeZone}):null}}},{key:"q1",name:"Q1",subRow:{keyOfColumnInSubRow:"q1"}},{key:"q2",name:"Q2",subRow:{keyOfColumnInSubRow:"q1"}},{key:"q3",name:"Q3",subRow:{keyOfColumnInSubRow:"q1"}},{key:"q4",name:"Q4",subRow:{keyOfColumnInSubRow:"q1"}}],[]);return n.jsx(d,{tableConfig:{containerStyle:{height:"700px"},subRows:{getSubRows:e=>e==null?void 0:e.subRows,rowKeyGetter:e=>e.id},rowDetailPanel:{rowKeyGetter:e=>e.id,isRowWithDetail:e=>e.id===2||e.id==="2tribe"||e.id==="2product"||e.id===3,renderRowDetail:({row:e})=>n.jsxs("div",{children:["rowDetail ",e.id]}),expandButtonColumnKey:"blockActivity",detailHeight:500},resizableColumn:!0},columnConfig:a,rows:s})}};var u,i,m;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(m=(i=o.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};const pe=["RowDetailAndSubRows"];export{o as RowDetailAndSubRows,pe as __namedExportsOrder,le as default};
