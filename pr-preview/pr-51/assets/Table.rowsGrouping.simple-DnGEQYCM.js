import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,m as o,v as s}from"./blocks-BjrNWTpJ.js";import{Tn as c,wn as l}from"./vendor-WiLXCmgM.js";import{n as u,t as d}from"./Table-DmJDtkfk.js";import{n as f,t as p}from"./storySourceDoc-CZAtbknf.js";import{n as m,t as h}from"./dataRowGrouping-C9AJYkwU.js";var g=n({SimpleTable:()=>x,__namedExportsOrder:()=>S,default:()=>y}),_,v,y,b,x,S;function C(){return(C=e((()=>{p(),s(),u(),_=t(r(),1),m(),O(),v=i(),y={title:`Локальные компоненты/Table/RowsGrouping/API и пример простой реализации`,tags:[`!autodocs`],parameters:{docs:{page:()=>(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(E,{}),(0,v.jsx)(o,{})]})}}},b=`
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
`,x={...f({preCode:b,previewSource:`shown`}),name:`Группировка строк - Группировка данных - Агрегация данных`,render:()=>{let[e]=(0,_.useState)(h),[t,n]=(0,_.useState)([]),r=(0,_.useMemo)(()=>[{key:`athlete`,name:`Athlete`,rowsGrouping:{columnGroupLabel:`Athlete`}},{key:`sport`,name:`Sport`,rowsGrouping:{columnGroupLabel:`Sport`}},{key:`country`,name:`Country`,rowsGrouping:{columnGroupLabel:`Country`}},{key:`year`,name:`Year`,rowsGrouping:{columnGroupLabel:`Year`}},{key:`gold`,name:`Gold`,rowsGrouping:{groupByColumn:!1,columnGroupLabel:`Gold`,renderGroupCell({childRows:e}){return e.reduce((e,{gold:t})=>e+t,0)}}}],[]);return(0,v.jsx)(d,{tableConfig:{containerStyle:{height:700},columnsControl:{enable:!0},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[t,n],groupButton:{defaultCustomItems:[{value:`gold`,label:`Gold as custom option`}]},groupedColumnProps:{maxWidth:500,width:350,minWidth:250,renderCell:e=>e.parentGroupKey===`Russian Federation`?`Russia last lvl`:e.parentGroupKey,rowsGrouping:{renderGroupCell(e){return e.groupKey===`Russian Federation`?`Russia`:e.groupKey}}}}},columnConfig:r,rows:e})}},S=[`SimpleTable`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Группировка строк - Группировка данных - Агрегация данных',
  render: () => {
    const [rows] = useState(createRowsForGrouping);
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const columnConfig = useMemo<readonly ColumnConfig<RowForGrouping>[]>(() => [{
      key: 'athlete',
      name: 'Athlete',
      rowsGrouping: {
        columnGroupLabel: 'Athlete'
      }
    }, {
      key: 'sport',
      name: 'Sport',
      rowsGrouping: {
        columnGroupLabel: 'Sport'
      }
    }, {
      key: 'country',
      name: 'Country',
      rowsGrouping: {
        columnGroupLabel: 'Country'
      }
    }, {
      key: 'year',
      name: 'Year',
      rowsGrouping: {
        columnGroupLabel: 'Year'
      }
    }, {
      key: 'gold',
      name: 'Gold',
      rowsGrouping: {
        groupByColumn: false,
        columnGroupLabel: 'Gold',
        renderGroupCell({
          childRows
        }) {
          return childRows.reduce((prev, {
            gold
          }) => prev + gold, 0);
        }
      }
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      columnsControl: {
        enable: true
      },
      rowsGrouping: {
        rowKeyGetter: r => r.id,
        groupByState: [groupByArr, setGroupByArr],
        groupButton: {
          defaultCustomItems: [{
            value: 'gold',
            label: 'Gold as custom option'
          }]
        },
        groupedColumnProps: {
          maxWidth: 500,
          width: 350,
          minWidth: 250,
          renderCell: props => {
            if (props.parentGroupKey === 'Russian Federation') {
              return 'Russia last lvl';
            }
            return props.parentGroupKey;
          },
          rowsGrouping: {
            renderGroupCell(props) {
              if (props.groupKey === 'Russian Federation') {
                return 'Russia';
              }
              return props.groupKey;
            }
          }
        }
        // groupRowReplaceTo(groupRow) {
        //   if (
        //     groupRow.groupKey === 'Russian Federation' &&
        //     groupRow.childRows[0]
        //   ) {
        //     return groupRow.childRows[0];
        //   }
        //   return groupRow;
        // },
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...x.parameters?.docs?.source}}}})))()}var w=n({default:()=>E});function T(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...c(),...e.components};return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(a,{of:g,name:`tableRowsGrouping`,tags:[`hideInSidebar`]}),`
`,(0,D.jsx)(t.h1,{id:`группировка-данных-строк`,children:`Группировка данных-строк`}),`
`,(0,D.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsx)(t.li,{children:`Группировка строк по выбранным колонкам`}),`
`,(0,D.jsx)(t.li,{children:`Кастомизация grouped column и group button`}),`
`,(0,D.jsx)(t.li,{children:`Поддержка агрегированных значений в групповых строках`}),`
`]}),`
`,(0,D.jsxs)(t.p,{children:[`Для активации фичи необходимо настроить `,(0,D.jsx)(t.code,{children:`tableConfig?.rowsGrouping`}),` и `,(0,D.jsx)(t.code,{children:`columnConfig?.rowsGrouping`}),` у нужных колонок.`]}),`
`,(0,D.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,D.jsxs)(t.ul,{children:[`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.code,{children:`tableConfig.rowsGrouping`}),` хранит активные группировки, `,(0,D.jsx)(t.code,{children:`rowKeyGetter`}),` и настройки grouped column.`]}),`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.code,{children:`columnConfig.rowsGrouping`}),` включает колонку в список доступных группировок и позволяет переопределить рендер групповой строки.`]}),`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.code,{children:`groupButton`}),` настраивает элементы выпадающего списка и подсчёт активных группировок.`]}),`
`,(0,D.jsxs)(t.li,{children:[(0,D.jsx)(t.code,{children:`groupRowReplaceTo`}),` позволяет заменить данные сгруппированной строки в редких кастомных сценариях.`]}),`
`]}),`
`,(0,D.jsxs)(t.p,{children:[`Описание типов - в разделе `,(0,D.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-rowsgrouping-api--docs`,children:`API`}),`.`]}),`
`,(0,D.jsx)(o,{})]})}function E(e={}){let{wrapper:t}={...c(),...e.components};return t?(0,D.jsx)(t,{...e,children:(0,D.jsx)(T,{...e})}):T(e)}var D;function O(){return(O=e((()=>{D=i(),l(),s(),C()})))()}export{C as i,O as n,g as r,w as t};