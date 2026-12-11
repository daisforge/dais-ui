import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Table-D0ew2j3q.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-Dj8NMSo9.js";var p=n({AutocompleteHistory:()=>x,ControlSearching:()=>v,ManualSearching:()=>b,UncontrolledSearching:()=>y,__namedExportsOrder:()=>S,default:()=>g}),m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{a(),d(),u(),s(),m=t(r(),1),h=i(),g={title:`Локальные компоненты/Table/Searching`,tags:[`!autodocs`],parameters:{docs:{page:f}}},_=`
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
`,v={...l({preCode:_,previewSource:`shown`}),name:`Контролируемый поиск`,render:()=>{let[e]=(0,m.useState)(o),[t,n]=(0,m.useState)(`Bug`),r=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,h.jsx)(c,{tableConfig:{searching:{enabled:!0,defaultSearchQuery:`Epic`,showSearchBlock:!0,onChange:e=>console.debug(`onChange searching`,e),onDebouncedChange:e=>console.debug(`onDebouncedChange searching`,e),searchQueryState:[t,n],debounceDelay:350,placeholder:`Введите сумму`,searchClasses:`someClassForSearch`}},columnConfig:r,rows:e})}},y={...l({preCode:_,previewSource:`shown`}),name:`Неконтролируемый поиск`,render:()=>{let[e]=(0,m.useState)(o),t=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,h.jsx)(c,{tableConfig:{searching:{enabled:!0,defaultSearchQuery:`Epic`,showSearchBlock:!0,onChange:e=>console.debug(`onChange searching`,e),onDebouncedChange:e=>console.debug(`onDebouncedChange searching`,e),debounceDelay:550}},columnConfig:t,rows:e})}},b={...l({preCode:_,previewSource:`shown`}),name:`Manual поиск`,render:()=>{let[e,t]=(0,m.useState)(o),n=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,h.jsx)(c,{tableConfig:{searching:{enabled:!0,manualSearching:!0,defaultSearchQuery:``,showSearchBlock:!0,onChange:e=>console.debug(`onChange searching`,e),onDebouncedChange:e=>{console.debug(`onDebouncedChange searching`,e),t(o(0,10))},debounceDelay:550},containerStyle:{height:700}},columnConfig:n,rows:e})}},x={...l({preCode:_,previewSource:`shown`}),name:`Autocomplete (история поиска)`,render:()=>{let[e]=(0,m.useState)(o),[t,n]=(0,m.useState)([`Epi`,`Bug`,`Improvement`,`19.628582577979465asdf97.58738810084174`,`Critical`,`High`,`Story`,`Task`]),r=(0,m.useRef)(``),i=(0,m.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]),a=(0,m.useCallback)(e=>{e.trim()&&e!==r.current&&(r.current=e,n(t=>[e,...t.filter(t=>t!==e)].slice(0,10)))},[]),s=(0,m.useMemo)(()=>t.map(e=>({label:e})),[t]);return(0,h.jsx)(c,{tableConfig:{searching:{enabled:!0,showSearchBlock:!0,onDebouncedChange:e=>{console.debug(`search:`,e),a(e)},debounceDelay:300,placeholder:`Поиск`,autocomplete:{suggestions:s,threshold:0,listMaxHeight:`200px`,onSuggestionSelect:e=>{console.debug(`selected:`,e.label)}}}},columnConfig:i,rows:e})}},S=[`ControlSearching`,`UncontrolledSearching`,`ManualSearching`,`AutocompleteHistory`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Контролируемый поиск',
  render: () => {
    const [rows] = useState(createRows);
    const [query, setQuery] = useState('Bug');
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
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
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Table tableConfig={{
      searching: {
        enabled: true,
        defaultSearchQuery: 'Epic',
        showSearchBlock: true,
        onChange: value => console.debug('onChange searching', value),
        onDebouncedChange: value => console.debug('onDebouncedChange searching', value),
        searchQueryState: [query, setQuery],
        debounceDelay: 350,
        placeholder: 'Введите сумму',
        searchClasses: 'someClassForSearch'
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Неконтролируемый поиск',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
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
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Table tableConfig={{
      searching: {
        enabled: true,
        defaultSearchQuery: 'Epic',
        showSearchBlock: true,
        onChange: value => console.debug('onChange searching', value),
        onDebouncedChange: value => console.debug('onDebouncedChange searching', value),
        debounceDelay: 550
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Manual поиск',
  render: () => {
    const [rows, setRows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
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
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Table tableConfig={{
      searching: {
        enabled: true,
        manualSearching: true,
        defaultSearchQuery: '',
        showSearchBlock: true,
        onChange: value => console.debug('onChange searching', value),
        onDebouncedChange: value => {
          console.debug('onDebouncedChange searching', value);
          // fetchData from server => then setRows for example
          setRows(createRows(0, 10));
        },
        debounceDelay: 550
      },
      containerStyle: {
        height: 700
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Autocomplete (история поиска)',
  render: () => {
    const [rows] = useState(createRows);
    const [searchHistory, setSearchHistory] = useState<string[]>(['Epi', 'Bug', 'Improvement', '19.628582577979465asdf97.58738810084174', 'Critical', 'High', 'Story', 'Task']);
    const lastSubmittedRef = useRef('');
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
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
      key: 'developer',
      name: 'Developer'
    }], []);
    const addToHistory = useCallback((value: string) => {
      if (!value.trim() || value === lastSubmittedRef.current) return;
      lastSubmittedRef.current = value;
      setSearchHistory(prev => {
        const filtered = prev.filter(item => item !== value);
        return [value, ...filtered].slice(0, 10);
      });
    }, []);
    const suggestions = useMemo(() => searchHistory.map(label => ({
      label
    })), [searchHistory]);
    return <Table tableConfig={{
      searching: {
        enabled: true,
        showSearchBlock: true,
        onDebouncedChange: value => {
          console.debug('search:', value);
          addToHistory(value);
        },
        debounceDelay: 300,
        placeholder: 'Поиск',
        autocomplete: {
          suggestions,
          threshold: 0,
          listMaxHeight: '200px',
          onSuggestionSelect: suggestion => {
            console.debug('selected:', suggestion.label);
          }
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as n,p as t};