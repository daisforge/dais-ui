import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{N as i,n as a,t as o}from"./Table-Bl45Js8Q.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./DocStoryTemplate-ZHki9reT.js";import{n as d,t as f}from"./dataRowGrouping-C9AJYkwU.js";var p,m,h,g,_,v;function y(){return(y=e((()=>{l(),c(),a(),p=t(n(),1),d(),m=r(),h={title:`Локальные компоненты/Table/RowsGrouping/Комбинация фичи группировка строк и других фичей`,tags:[`!autodocs`],parameters:{docs:{page:u}}},g=`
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
`,_={...s({preCode:g,previewSource:`shown`}),name:`Комбинация фичи группировка строк и других фичей`,render:()=>{let[e]=(0,p.useState)(f),[t,n]=(0,p.useState)([]),r=(0,p.useMemo)(()=>[{key:`athlete`,name:`Athlete`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Athlete`},filtering:{component:`input`,filter:`includes`,valueInRow:e=>e.athlete,keyInFilterState:`athlete`}},{key:`sport`,name:`Sport`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Sport`},filtering:{component:`input`,filter:`includes`,valueInRow:e=>e.sport,keyInFilterState:`sport`}},{key:`country`,name:`Country`,sortingType:`stringSort`,rowsGrouping:{columnGroupLabel:`Country`},filtering:{component:`input`,filter:`startWith`,valueInRow:e=>e.country,keyInFilterState:`country`}},{key:`year`,name:`Year`,sortingType:`numberSort`,rowsGrouping:{columnGroupLabel:`Year`},filtering:{component:`input`,filter:`startWith`,valueInRow:e=>e.year,keyInFilterState:`year`}},{key:`gold`,name:`Gold`,sortingType:`numberSort`,rowsGrouping:{columnGroupLabel:`Gold`,renderGroupCell({childRows:e}){return e.reduce((e,{gold:t})=>e+t,0)}}}],[]),a=(0,p.useState)([]),s=(0,p.useState)({athlete:``,sport:``,gold:``,country:``,year:``}),c=(0,p.useState)(()=>new Set),l=e=>e.id===1,u=(0,p.useCallback)(({row:e})=>i(e)?{items:[{value:`kek2`,label:`grouped kek`}]}:{items:[{value:`kek`,label:`kek label`}]},[]);return(0,m.jsx)(o,{tableConfig:{rowInstruments:{getRowDropdownConfig:u,defaultOpened:!0},columnsControl:{enable:!0},containerStyle:{height:700},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[t,n],groupedColumnProps:{name:(0,m.jsx)(m.Fragment,{children:`моя группировка`}),resizable:!0}},resizableColumn:!0,sorting:{state:a},filtering:{state:s,clearedValue:{athlete:``,sport:``,gold:``,country:``,year:``}},selecting:{state:c,rowKeyGetter:e=>e.id,showDefault:!0,rowCheckboxDisabled:l}},columnConfig:r,rows:e})}},v=[`MultipleFeaturesTable`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Комбинация фичи группировка строк и других фичей',
  render: () => {
    const [rows] = useState(createRowsForGrouping);
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const columnConfig = useMemo<readonly ColumnConfig<RowForGrouping>[]>(() => [{
      key: 'athlete',
      name: 'Athlete',
      sortingType: 'stringSort',
      rowsGrouping: {
        columnGroupLabel: 'Athlete'
      },
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => r.athlete,
        keyInFilterState: 'athlete'
      }
    }, {
      key: 'sport',
      name: 'Sport',
      sortingType: 'stringSort',
      rowsGrouping: {
        columnGroupLabel: 'Sport'
      },
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => r.sport,
        keyInFilterState: 'sport'
      }
    }, {
      key: 'country',
      name: 'Country',
      sortingType: 'stringSort',
      rowsGrouping: {
        columnGroupLabel: 'Country'
      },
      filtering: {
        component: 'input',
        filter: 'startWith',
        valueInRow: r => r.country,
        keyInFilterState: 'country'
      }
    }, {
      key: 'year',
      name: 'Year',
      sortingType: 'numberSort',
      rowsGrouping: {
        columnGroupLabel: 'Year'
      },
      filtering: {
        component: 'input',
        filter: 'startWith',
        valueInRow: r => r.year,
        keyInFilterState: 'year'
      }
    }, {
      key: 'gold',
      name: 'Gold',
      sortingType: 'numberSort',
      rowsGrouping: {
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
    const sortingStateAndSetter = useState<readonly SortColumn[]>([]);
    const filteringStateAndSetter = useState({
      athlete: '',
      sport: '',
      gold: '',
      country: '',
      year: ''
    });
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const rowCheckboxDisabled = (r: RowForGrouping) => r.id === 1;
    const getRowDropdownConfig = useCallback<RowInstrumentsType<RowForGrouping>>(({
      row
    }) => {
      if (isGroupRow(row)) {
        return {
          items: [{
            value: 'kek2',
            label: 'grouped kek'
          }]
        };
      }
      return {
        items: [{
          value: 'kek',
          label: 'kek label'
        }]
      };
    }, []);
    return <Table tableConfig={{
      rowInstruments: {
        getRowDropdownConfig,
        defaultOpened: true
      },
      columnsControl: {
        enable: true
      },
      containerStyle: {
        height: 700
      },
      rowsGrouping: {
        rowKeyGetter: r => r.id,
        groupByState: [groupByArr, setGroupByArr],
        groupedColumnProps: {
          name: <>моя группировка</>,
          resizable: true
        }
      },
      resizableColumn: true,
      sorting: {
        state: sortingStateAndSetter
      },
      filtering: {
        state: filteringStateAndSetter,
        clearedValue: {
          athlete: '',
          sport: '',
          gold: '',
          country: '',
          year: ''
        }
      },
      selecting: {
        state: selectingRowStateAndSetter,
        rowKeyGetter: r => r.id,
        showDefault: true,
        rowCheckboxDisabled
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as MultipleFeaturesTable,v as __namedExportsOrder,h as default};