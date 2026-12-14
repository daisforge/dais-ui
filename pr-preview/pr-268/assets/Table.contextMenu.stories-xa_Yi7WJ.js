import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Mc as a,Nc as o}from"./vendor-C3AKnrk9.js";import{f as s,o as c}from"./tableData-DMob1pHF.js";import{Ut as l,Vt as u}from"./@salutejs/sdds-finai-DLjyO-Pz.js";import{n as d,t as f}from"./Table-DeN0WcBA.js";import{n as p,t as m}from"./EmptyState-DmwzTfBH.js";import{n as h,t as g}from"./getFuncAsString-Rye0TSNA.js";import{n as _,t as v}from"./storySourceDoc-CZAtbknf.js";import{n as y,t as b}from"./DocStoryTemplate-D8Q4I5Nu.js";var x=n({ContextOnCellAndOnHeaderMenuStory:()=>j,ContextOnCellMenuAsyncErrorStory:()=>I,ContextOnCellMenuAsyncSuccessStory:()=>F,ContextOnCellMenuDropDownStory:()=>k,ContextOnCellMenuStory:()=>A,ContextOnHeaderMenuDropDownStory:()=>D,ContextOnHeaderMenuStory:()=>O,__namedExportsOrder:()=>L,default:()=>T});function S({shouldFail:e}){let[t]=(0,C.useState)(c),[n,r]=(0,C.useState)({status:`idle`,items:[],key:null,row:null}),i=(0,C.useRef)(0),a=(0,C.useRef)(0),o=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`developer`,name:`Developer`}],[]),s=(0,C.useCallback)((t,n)=>{r({status:`loading`,items:[],key:n,row:t});let o=e&&i.current===0;i.current+=1,a.current+=1;let s=a.current;new Promise((e,n)=>{setTimeout(()=>{o?n(Error(`network`)):e([{value:`copy`,label:`Копировать «${t.task}»`},{value:`edit`,label:`Редактировать`},{value:`delete`,label:`Удалить`}])},1200)}).then(e=>{s===a.current&&r(t=>({...t,status:`success`,items:e}))},()=>{s===a.current&&r(e=>({...e,status:`error`,items:[]}))})},[e]);return(0,w.jsx)(f,{tableConfig:{onCellContextMenuDropDown:{type:`dropdown`,listWidth:`240px`,onOpen:({row:e,column:t})=>s(e,`${e.id}:${t.key}`),getDropDownItems:({row:e,column:t})=>n.key===`${e.id}:${t.key}`?n.status===`loading`?M:n.items:[],renderItem:n.status===`loading`?N:void 0,beforeList:n.status===`error`&&n.row?(0,w.jsx)(`div`,{style:{width:240,padding:8},children:(0,w.jsx)(m,{size:`s`,variant:`no-content`,title:`Не удалось загрузить`,subtitle:`Проверьте соединение и повторите`,buttons:[{type:`button`,props:{text:`Обновить`,view:`secondary`,onClick:()=>n.row&&n.key&&s(n.row,n.key)}}]})}):void 0,onItemSelect:(e,t)=>{String(e.value).startsWith(`__skeleton`)||(t.selectCell(),alert(`Выбрано: ${e.label}`))}}},columnConfig:o,rows:t})}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{s(),y(),h(),v(),p(),l(),o(),d(),C=t(r(),1),w=i(),T={title:`Локальные компоненты/Table/ContextMenu`,tags:[`!autodocs`],parameters:{docs:{page:b}}},E=`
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
`,D={..._({preCode:E,previewSource:`shown`}),name:`Контекстное меню DropDown (шапка таблицы)`,render:()=>{let[e]=(0,C.useState)(c),t=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,w.jsx)(f,{tableConfig:{onHeaderContextMenuDropDown:{type:`dropdown`,getDropDownItems:({columnLabel:e})=>[{value:`lvl1 ${e}`,label:`${e} lvl1`,items:[{value:`lvl1_inside ${e}`,label:`${e} lvl1 inside`}]},{value:`lvl2 ${e}`,label:`${e} lvl2`}],onItemSelect:(e,t,n)=>{console.group(`onItemSelect for onCellContextMenuDropDown`),console.debug(e,`item`),console.debug(t,`context`),console.debug(n,`event`),console.groupEnd()}}},columnConfig:t,rows:e})}},O={..._({preCode:E,previewSource:`shown`}),name:`Контекстное меню, функция обработчик (шапка таблицы)`,render:()=>{let[e]=(0,C.useState)(c),t=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,w.jsx)(f,{tableConfig:{onHeaderContextMenu:(e,t,n)=>console.debug(e,t,n)},columnConfig:t,rows:e})}},k={..._({preCode:E,previewSource:`shown`}),name:`Контекстное меню DropDown (cell таблицы)`,render:()=>{let[e]=(0,C.useState)(c),t=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,w.jsx)(f,{tableConfig:{onCellContextMenuDropDown:{type:`dropdown`,getDropDownItems:({column:e,row:t})=>(console.debug(e,t,`getDropDownItems for onCellContextMenuDropDown`),[{value:`lvl1 ${e.name}`,label:`${e.name} lvl1`,items:[{value:`lvl1_inside ${e.name}`,label:`${e.name} lvl1 inside`}]},{value:`lvl2 ${e.name}`,label:`${e.name} lvl2`}]),onItemSelect:(e,t,n)=>{console.group(`onItemSelect for onCellContextMenuDropDown`),console.debug(e,`item`),console.debug(t,`context`,t.row),console.debug(n,`event`),console.groupEnd(),t.selectCell()}}},columnConfig:t,rows:e})}},A={..._({preCode:E,previewSource:`shown`}),name:`Контекстное меню, функция обработчик (cell таблицы)`,render:()=>{let[e]=(0,C.useState)(c),t=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,w.jsx)(f,{tableConfig:{onCellContextMenu:(e,t)=>{console.debug(e,t,`onCellContextMenu`)}},columnConfig:t,rows:e})}},j={..._({preCode:E,previewSource:`shown`}),name:`Контекстное меню, all features (cell / header таблицы)`,render:()=>{let[e]=(0,C.useState)(c),t=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,w.jsx)(f,{tableConfig:{onCellContextMenu:(e,t)=>{console.debug(e,t,`onCellContextMenu`)},onCellContextMenuDropDown:{type:`dropdown`,getDropDownItems:({column:e,row:t})=>(console.debug(e,t,`getDropDownItems for onCellContextMenuDropDown`),[{value:`lvl1 ${e.name}`,label:`${e.name} lvl1`,items:[{value:`lvl1_inside ${e.name}`,label:`${e.name} lvl1 inside`}]},{value:`lvl2 ${e.name}`,label:`${e.name} lvl2`}]),onItemSelect:(e,t,n)=>{console.group(`onItemSelect for onCellContextMenuDropDown`),console.debug(e,`item`),console.debug(t,`context`),console.debug(n,`event`),console.groupEnd()}},onHeaderContextMenu:(e,t)=>console.debug(e,t),onHeaderContextMenuDropDown:{type:`dropdown`,getDropDownItems:({columnLabel:e})=>[{value:`lvl1 ${e}`,label:`${e} lvl1`,items:[{value:`lvl1_inside ${e}`,label:`${e} lvl1 inside`}]},{value:`lvl2 ${e}`,label:`${e} lvl2`}],onItemSelect:(e,t,n)=>{console.group(`onItemSelect for onCellContextMenuDropDown`),console.debug(e,`item`),console.debug(t,`context`),console.debug(n,`event`),console.groupEnd()}}},columnConfig:t,rows:e})}},M=[0,1,2,3].map(e=>({value:`__skeleton_${e}`,label:``})),N=()=>(0,w.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,padding:`6px 12px`},children:[(0,w.jsx)(a,{width:16,height:16,roundness:4}),(0,w.jsx)(`div`,{style:{width:150},children:(0,w.jsx)(u,{size:`bodyS`})})]}),P=`
import { createRows, type Row } from './data/tableData';
import { ColumnConfig, Table } from '@daisforge/ui';
import React, { useMemo, useState } from 'react';

${g(`packages/storybook/src/stories/Table/Table.contextMenu/Table.contextMenu.stories.tsx`,`AsyncCellDropdownExample`)}`,F={name:`Async-подгрузка пунктов (успех)`,..._({previewSource:`hidden`,code:P}),render:()=>(0,w.jsx)(S,{shouldFail:!1})},I={name:`Async-подгрузка пунктов (ошибка + ретрай)`,..._({previewSource:`hidden`,code:P}),render:()=>(0,w.jsx)(S,{shouldFail:!0})},L=[`ContextOnHeaderMenuDropDownStory`,`ContextOnHeaderMenuStory`,`ContextOnCellMenuDropDownStory`,`ContextOnCellMenuStory`,`ContextOnCellAndOnHeaderMenuStory`,`ContextOnCellMenuAsyncSuccessStory`,`ContextOnCellMenuAsyncErrorStory`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Контекстное меню DropDown (шапка таблицы)',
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
      onHeaderContextMenuDropDown: {
        type: 'dropdown',
        getDropDownItems: ({
          columnLabel
        }) => [{
          value: \`lvl1 \${columnLabel}\`,
          label: \`\${columnLabel} lvl1\`,
          items: [{
            value: \`lvl1_inside \${columnLabel}\`,
            label: \`\${columnLabel} lvl1 inside\`
          }]
        }, {
          value: \`lvl2 \${columnLabel}\`,
          label: \`\${columnLabel} lvl2\`
        }],
        onItemSelect: (item, context, event) => {
          console.group('onItemSelect for onCellContextMenuDropDown');
          console.debug(item, 'item');
          console.debug(context, 'context');
          console.debug(event, 'event');
          console.groupEnd();
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Контекстное меню, функция обработчик (шапка таблицы)',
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
      onHeaderContextMenu: (e, columnLabel, closestTarget) => console.debug(e, columnLabel, closestTarget)
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Контекстное меню DropDown (cell таблицы)',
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
      onCellContextMenuDropDown: {
        type: 'dropdown',
        getDropDownItems: ({
          column,
          row
        }) => {
          console.debug(column, row, 'getDropDownItems for onCellContextMenuDropDown');
          return [{
            value: \`lvl1 \${column.name}\`,
            label: \`\${column.name} lvl1\`,
            items: [{
              value: \`lvl1_inside \${column.name}\`,
              label: \`\${column.name} lvl1 inside\`
            }]
          }, {
            value: \`lvl2 \${column.name}\`,
            label: \`\${column.name} lvl2\`
          }];
        },
        onItemSelect: (item, context, event) => {
          console.group('onItemSelect for onCellContextMenuDropDown');
          console.debug(item, 'item');
          console.debug(context, 'context', context.row);
          console.debug(event, 'event');
          console.groupEnd();
          context.selectCell();
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Контекстное меню, функция обработчик (cell таблицы)',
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
      onCellContextMenu: (args, event) => {
        console.debug(args, event, 'onCellContextMenu');
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Контекстное меню, all features (cell / header таблицы)',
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
      onCellContextMenu: (args, event) => {
        console.debug(args, event, 'onCellContextMenu');
      },
      onCellContextMenuDropDown: {
        type: 'dropdown',
        getDropDownItems: ({
          column,
          row
        }) => {
          console.debug(column, row, 'getDropDownItems for onCellContextMenuDropDown');
          return [{
            value: \`lvl1 \${column.name}\`,
            label: \`\${column.name} lvl1\`,
            items: [{
              value: \`lvl1_inside \${column.name}\`,
              label: \`\${column.name} lvl1 inside\`
            }]
          }, {
            value: \`lvl2 \${column.name}\`,
            label: \`\${column.name} lvl2\`
          }];
        },
        onItemSelect: (item, context, event) => {
          console.group('onItemSelect for onCellContextMenuDropDown');
          console.debug(item, 'item');
          console.debug(context, 'context');
          console.debug(event, 'event');
          console.groupEnd();
        }
      },
      onHeaderContextMenu: (e, closestTarget) => console.debug(e, closestTarget),
      onHeaderContextMenuDropDown: {
        type: 'dropdown',
        getDropDownItems: ({
          columnLabel
        }) => [{
          value: \`lvl1 \${columnLabel}\`,
          label: \`\${columnLabel} lvl1\`,
          items: [{
            value: \`lvl1_inside \${columnLabel}\`,
            label: \`\${columnLabel} lvl1 inside\`
          }]
        }, {
          value: \`lvl2 \${columnLabel}\`,
          label: \`\${columnLabel} lvl2\`
        }],
        onItemSelect: (item, context, event) => {
          console.group('onItemSelect for onCellContextMenuDropDown');
          console.debug(item, 'item');
          console.debug(context, 'context');
          console.debug(event, 'event');
          console.groupEnd();
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...j.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Async-подгрузка пунктов (успех)',
  ...storySourceDoc({
    previewSource: 'hidden',
    code
  }),
  render: () => <AsyncCellDropdownExample shouldFail={false} />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Async-подгрузка пунктов (ошибка + ретрай)',
  ...storySourceDoc({
    previewSource: 'hidden',
    code
  }),
  render: () => <AsyncCellDropdownExample shouldFail />
}`,...I.parameters?.docs?.source}}}})))()}export{R as n,x as t};