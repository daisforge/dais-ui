import{j as e}from"./react-DYHuXpTF.js";import{c as s}from"./tableData-DKA5H0bF.js";import a from"./DocStoryTemplate-BNCm8F5x.js";import{s as p}from"./storySourceDoc-tVKyHcEN.js";import{B as l}from"./Box-Dyn8hCEr.js";import{c}from"./Table-CpirsN3N.js";import{v as C,t as d,s as x,X as g}from"./@salutejs/sdds-finai-oCujFLl2.js";import"./_commonjsHelpers-BosuxZz1.js";import"./vendor-CmnhtPHc.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CT-rZfBU.js";import"./styled-components-C4DFK53o.js";import"./@tanstack/react-virtual-CC0PM0aV.js";import"./WithTooltip-KJL26V4Q-D7BaHUXL.js";import"./preload-helper-DeA7wft2.js";import"./index-Cu4lwwaE.js";import"./index-BxzKS4Qb.js";import"./Switch-mHi81FwB.js";import"./@sddsjs/sdds_finai-Bv0LRYjs.js";import"./Collapse-B79YvYBo.js";import"./utils-BFCYhYJk.js";import"./constants-YnncqoDz.js";import"./sharedUtilsDebug-BX_KjCjW.js";import"./@salutejs/plasma-icons-0JLgJUlc.js";import"./react-data-grid-D9Z46EKS.js";import"./TableTabs-D-CZaX8q.js";import"./TableCanvasSharedConstants-CqGDn8zL.js";import"./TableStateColors-CGhRd5g5.js";import"./sharedUiAnimatedCounter-DDAsBwr6.js";import"./sharedUiSearch-4TMg_d_P.js";import"./TextField-DG3Bi3fi.js";import"./sharedUtilsInputs-CMViPoWl.js";import"./Typography-2UMzyIZ1.js";import"./ListOfFilters-BYRFbhG4.js";import"./FiltersActions-DSs5iRKR.js";import"./IconButton-C-dCHwAV.js";import"./Tooltip-DoEwdTl1.js";import"./lodash.isequal-mFNAsUE8.js";import"./Combobox-Drf8RoZP.js";import"./NumberFormat-Cyx7lcoC.js";import"./EmptyState-CgV4fkmf.js";import"./unidentified@3x-iHLYaSSf.js";import"./MassActions-CUrwfNnS.js";import"./Autocomplete-BfGQgu2E.js";const pe={title:"Локальные компоненты/Table/Custom render/HeaderCell",tags:["!autodocs"],parameters:{docs:{page:a}}},f=`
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
`,y=s(0,20),o=({children:n})=>e.jsx(l,{$css:{display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"},children:n}),t={...p({preCode:f,previewSource:"shown"}),name:"Кастомизация рендера заголовка колонки",args:{rows:y,columnConfig:[{key:"id",name:e.jsx(o,{children:e.jsx(C,{text:"ID",type:"submit",size:"xs"})})},{key:"task",width:200,name:e.jsx(o,{children:e.jsx(d,{view:"accent",size:"xxs",onClick:()=>alert("Клик по кнопке кастомной ячейки в заголовке колонки"),children:"Кнопка Title"})})},{key:"priority",name:e.jsx(o,{children:e.jsx(x,{text:"Бейдж Priority",view:"negative"})})},{key:"issueType",name:e.jsx(o,{children:e.jsx(g,{checked:!0})})},{key:"complete",name:"% Complete"}]},argTypes:{},render:({rows:n,columnConfig:m})=>e.jsx(c,{tableConfig:{containerStyle:{height:700}},columnConfig:m,rows:n})};var r,u,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(u=t.parameters)==null?void 0:u.docs)==null?void 0:i.source}}};const le=["CustomRenderHeaderCell"];export{t as CustomRenderHeaderCell,le as __namedExportsOrder,pe as default};
