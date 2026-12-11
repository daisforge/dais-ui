import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./Table-6WOG8OwS.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-Bj1_QENN.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{i(),u(),l(),o(),f=t(n(),1),p=r(),m={title:`Локальные компоненты/Table/Filtering/Manual`,tags:[`!autodocs`],parameters:{docs:{page:d}}},h=`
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
`,g={...c({preCode:h,previewSource:`shown`}),render:()=>{let e=(0,f.useMemo)(()=>[{key:`task`,name:`Title`,filtering:{component:`input`,filter:`includes`,valueInRow:e=>e.task,keyInFilterState:`task`}},{key:`priority`,name:`Priority`,filtering:{component:`select`,selectOptions:{type:`constant`,options:[{value:`All`,text:`All`},{value:`High`,text:`High`},{value:`Critical`,text:`Critical`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]},keyInFilterState:`priority`,valueInRow:e=>e.priority,filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`All`||t===e}}},{key:`issueType`,name:`Issue Type`,filtering:{component:`select`,selectOptions:{type:`stateInHeaderContext`,optionsKeyInHeaderContext:`issueTypeOptions`},keyInFilterState:`issueType`,valueInRow:e=>e.issueType,filter:{typeOfValue:`multiple`,filteringType:(e,t)=>!e.length||e.some(e=>e===t)}}},{key:`complete`,name:`% Complete`,filtering:{component:`input`,keyInFilterState:`complete`,valueInRow:e=>e.complete,filter:(e,t)=>(+t||0)>=(+e||0)}}],[]),t=(0,f.useMemo)(()=>a(),[]),[n,r]=(0,f.useState)(t),i=(0,f.useState)({task:``,priority:`All`,issueType:[],complete:``}),[o]=i;(0,f.useEffect)(()=>{let e=Object.entries(o).filter(e=>Array.isArray(e[1])?!!e[1].length:!!e[1]),n=t.filter(t=>e.every(e=>{let n=t[e[0]];return Array.isArray(e[1])?e[1].includes(n):e[1]===n.toString()||e[1]===`All`}));r(n)},[o]);let c=(0,f.useMemo)(()=>({issueTypeOptions:[{text:`Bug`,value:`Bug`},{text:`Improvement`,value:`Improvement`},{text:`Epic`,value:`Epic`},{text:`Story`,value:`Story`}]}),[]);return(0,p.jsx)(s,{tableConfig:{filtering:{state:i,filtersInfo:{task:{label:`task`,clearedValue:``},priority:{label:`Some Label`,clearedValue:`All`},issueType:{label:`issueType`,clearedValue:[]},complete:{label:`complete`,clearedValue:``}},manualFiltering:!0}},columnConfig:e,rows:n,headerContextValue:c})}},_=[`ManualFiltering`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'task',
      name: 'Title',
      filtering: {
        component: 'input',
        filter: 'includes',
        valueInRow: r => r.task,
        keyInFilterState: 'task'
      }
    }, {
      key: 'priority',
      name: 'Priority',
      filtering: {
        component: 'select',
        selectOptions: {
          type: 'constant',
          options: [{
            value: 'All',
            text: 'All'
          }, {
            value: 'High',
            text: 'High'
          }, {
            value: 'Critical',
            text: 'Critical'
          }, {
            value: 'Medium',
            text: 'Medium'
          }, {
            value: 'Low',
            text: 'Low'
          }]
        },
        keyInFilterState: 'priority',
        valueInRow: r => r.priority,
        filter: {
          typeOfValue: 'single',
          filteringType: (fv, rv) => fv !== 'All' ? rv === fv : true
        }
      }
    }, {
      key: 'issueType',
      name: 'Issue Type',
      filtering: {
        component: 'select',
        selectOptions: {
          type: 'stateInHeaderContext',
          optionsKeyInHeaderContext: 'issueTypeOptions'
        },
        keyInFilterState: 'issueType',
        valueInRow: r => r.issueType,
        filter: {
          typeOfValue: 'multiple',
          filteringType: (fv, rv) => !fv.length || fv.some(fvCurr => fvCurr === rv)
        }
      }
    }, {
      key: 'complete',
      name: '% Complete',
      filtering: {
        component: 'input',
        keyInFilterState: 'complete',
        valueInRow: r => r.complete,
        filter: (fv, rv) => (+rv || 0) >= (+fv || 0)
      }
    }], []);
    const rows = useMemo(() => createRows(), []);
    const [filteredRows, setFilteredRows] = useState(rows);
    const filteringStateAndSetter = useState<{
      task: string;
      priority: string;
      issueType: string[];
      complete: string;
    }>({
      task: '',
      priority: 'All',
      issueType: [],
      complete: ''
    });
    const [state] = filteringStateAndSetter;
    useEffect(() => {
      const enabledFilters = Object.entries(state).filter(el => Array.isArray(el[1]) ? !!el[1].length : !!el[1]);
      const filterRows = rows.filter(row => enabledFilters.every(enabledFilter => {
        const colValue = row[enabledFilter[0] as keyof typeof row] as string;
        return Array.isArray(enabledFilter[1]) ? enabledFilter[1].includes(colValue) : enabledFilter[1] === colValue.toString() || enabledFilter[1] === 'All';
      }));
      setFilteredRows(filterRows);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state]);
    const headerContextValue = useMemo(() => ({
      issueTypeOptions: [{
        text: 'Bug',
        value: 'Bug'
      }, {
        text: 'Improvement',
        value: 'Improvement'
      }, {
        text: 'Epic',
        value: 'Epic'
      }, {
        text: 'Story',
        value: 'Story'
      }]
    }), []);
    return <Table tableConfig={{
      filtering: {
        state: filteringStateAndSetter,
        filtersInfo: {
          task: {
            label: 'task',
            clearedValue: ''
          },
          priority: {
            label: 'Some Label',
            clearedValue: 'All'
          },
          issueType: {
            label: 'issueType',
            clearedValue: []
          },
          complete: {
            label: 'complete',
            clearedValue: ''
          }
        },
        manualFiltering: true
      }
    }} columnConfig={columnConfig} rows={filteredRows} headerContextValue={headerContextValue} />;
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ManualFiltering,_ as __namedExportsOrder,m as default};