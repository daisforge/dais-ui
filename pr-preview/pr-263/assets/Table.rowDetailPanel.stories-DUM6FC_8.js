import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{_r as s,gr as c}from"./@salutejs/sdds-finai-B7HUWEJx.js";import{$p as l,ay as u,jC as d}from"./@salutejs/plasma-icons-Bnbd8o0T.js";import{n as f}from"./icons-DGus9mls.js";import{S as p,it as m,n as h,nt as g,t as _,x as v}from"./Table-S2lioxtn.js";import{i as y,r as b}from"./TextField-CGB1v0cv.js";import{n as x,t as S}from"./storySourceDoc-CZAtbknf.js";import{h as C}from"./StoriesUtils-ChMPtFfC.js";import{n as w,t as T}from"./DocStoryTemplate-BI8KhQtl.js";var E=n({RowDetailPanel:()=>M,__namedExportsOrder:()=>N,default:()=>A}),D,O,k,A,j,M,N;function P(){return(P=e((()=>{a(),w(),S(),s(),h(),g(),v(),y(),f(),D=t(r(),1),O=i(),k={closed:(0,O.jsx)(u,{color:`inherit`}),opened:(0,O.jsx)(d,{color:`inherit`}),iconButtonProps:{view:`success`}},A={title:`Локальные компоненты/Table/RowDetailPanel/Simple`,tags:[`!autodocs`],parameters:{docs:{page:T}},component:C},j=`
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
`,M={...x({preCode:j,previewSource:`shown`}),name:`Row detail panel`,render:()=>{let[e,t]=(0,D.useState)(o),n=(0,D.useMemo)(()=>[{key:`id`,name:(0,O.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[`id`,(0,O.jsx)(l,{size:`xs`,color:`inherit`})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,O.jsx)(_,{tableConfig:{containerStyle:{height:700},editing:{onRowsChange:t,rowKeyGetter:e=>e.id},rowDetailPanel:{rowKeyGetter:e=>e.id,isRowWithDetail:e=>e.id===2||e.id===3,renderRowDetail:({row:e,onRowChange:t,tabIndex:n,rowIdx:r})=>{let i=m(),[a,o]=(0,D.useState)(e.complete);return(0,O.jsxs)(`div`,{children:[`complete `,a,(0,O.jsx)(`br`,{}),(0,O.jsx)(b,{tabIndex:n,type:`number`,value:a,onChange:e=>o(+e.target.value),onKeyDown:p}),(0,O.jsx)(`br`,{}),(0,O.jsx)(c,{onClick:()=>{t({...e,complete:a}),i&&i.current?.selectCell({idx:4,rowIdx:r-1})},children:`применить изменения`})]})},expandButtonColumnKey:`issueType`,detailHeight:300,icons:k},enableVirtualization:!1},columnConfig:n,rows:e})}},N=[`RowDetailPanel`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Row detail panel',
  render: () => {
    const [rows, setRows] = useState(createRows);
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
      },
      editing: {
        onRowsChange: setRows,
        rowKeyGetter: r => r.id
      },
      rowDetailPanel: {
        rowKeyGetter: r => r.id,
        isRowWithDetail: r => r.id === 2 || r.id === 3,
        renderRowDetail: ({
          row,
          onRowChange,
          tabIndex,
          rowIdx
        }) => {
          const tableRef = useRefTableContext();
          const [value, setValue] = useState(row.complete);
          const applyChanging = () => {
            onRowChange({
              ...row,
              complete: value
            });
            if (tableRef) {
              tableRef.current?.selectCell({
                idx: 4,
                rowIdx: rowIdx - 1
              });
            }
          };
          return <div>
                  complete {value}
                  <br />
                  <TextField tabIndex={tabIndex} type="number" value={value} onChange={e => setValue(+e.target.value)} onKeyDown={inputStopPropagation} />
                  <br />
                  <Button onClick={applyChanging}>применить изменения</Button>
                </div>;
        },
        expandButtonColumnKey: 'issueType',
        detailHeight: 300,
        icons: ICONS_PROP
      },
      enableVirtualization: false
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...M.parameters?.docs?.source}}}})))()}export{P as n,E as t};