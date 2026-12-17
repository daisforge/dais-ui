import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Mc as a,Nc as o}from"./vendor-DZLvcSuk.js";import{f as s,o as c}from"./tableData-DMob1pHF.js";import{Ut as l,Vt as u}from"./@salutejs/sdds-finai-CG5qVxYs.js";import{n as d,t as f}from"./EmptyState-CKvfW0WS.js";import{n as p,t as m}from"./getFuncAsString-Rye0TSNA.js";import{n as h,t as g}from"./storySourceDoc-CZAtbknf.js";import{i as _,r as v}from"./TableCanvas-BHJ_sWdz.js";var y=n({ContextMenuCustomDropdownPropsStory:()=>z,ContextOnCellAndOnHeaderMenuStory:()=>B,ContextOnCellMenuAsyncErrorStory:()=>G,ContextOnCellMenuAsyncSuccessStory:()=>W,ContextOnCellMenuDropdownStory:()=>I,ContextOnCellMenuStory:()=>L,ContextOnHeaderMenuDropdownStory:()=>P,ContextOnHeaderMenuStory:()=>F,__namedExportsOrder:()=>K,default:()=>k});function b(){let[e]=(0,D.useState)(c),t=(0,D.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,O.jsx)(v,{tableConfig:{onHeaderContextMenuDropdown:{type:`dropdown`,getDropdownItems:({column:e})=>[{value:`lvl1 ${e.name}`,label:`${e.name} lvl1`,items:[{value:`lvl1_inside ${e.key}`,label:`${e.key} lvl1 inside`}]},{value:`lvl2 ${e.key}`,label:`${e.key} lvl2`}],onItemSelect:(e,t,n)=>{console.group(`onItemSelect for onHeaderContextMenuDropdown`),console.debug(e,`item`),console.debug(t,`context`),console.debug(n,`event`),console.groupEnd()}},onHeaderContextMenu:(e,t,n)=>{console.debug(`Логика внешнего onHeaderContextMenu`,e,t,n)}},columnConfig:t,rows:e})}function x(){let[e]=(0,D.useState)(c),t=(0,D.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,O.jsx)(v,{tableConfig:{onHeaderContextMenu:(e,t,n)=>console.debug(e,t,n)},columnConfig:t,rows:e})}function S(){let[e]=(0,D.useState)(c),t=(0,D.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,O.jsx)(v,{tableConfig:{onCellContextMenuDropdown:{type:`dropdown`,getDropdownItems:({column:e,row:t})=>(console.debug(e,t,`getDropdownItems for onCellContextMenuDropdown`),[{value:`lvl1 ${e.name}`,label:`${e.name} lvl1`,items:[{value:`lvl1_inside ${e.name}`,label:`${e.name} lvl1 inside`}]},{value:`lvl2 ${e.name}`,label:`${e.name} lvl2`}]),onItemSelect:(e,t,n)=>{console.group(`onItemSelect for onCellContextMenuDropdown`),console.debug(e,`item`),console.debug(t,`context`,t),console.debug(n,`event`),console.groupEnd(),alert(`Selected ${e.label} for row ${t.row.id}`)}}},columnConfig:t,rows:e})}function C(){let[e]=(0,D.useState)(c),t=(0,D.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,O.jsx)(v,{tableConfig:{onCellContextMenu:(e,t,n)=>{console.debug(e,t,n,`onCellContextMenu`)}},columnConfig:t,rows:e})}function w(){let[e]=(0,D.useState)(c),t=(0,D.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,O.jsx)(v,{tableConfig:{onCellContextMenu:(e,t,n)=>{console.debug(e,t,n,`onCellContextMenu`)},onCellContextMenuDropdown:{type:`dropdown`,getDropdownItems:({column:e})=>[{value:`lvl1 ${e.name}`,label:`${e.name} lvl1`,items:[{value:`lvl1_inside ${e.name}`,label:`${e.name} lvl1 inside`}]},{value:`lvl2 ${e.name}`,label:`${e.name} lvl2`}],onItemSelect:(e,t,n)=>{console.group(`onItemSelect for onCellContextMenuDropdown`),console.debug(e,`item`),console.debug(t,`context`),console.debug(n,`event`),console.groupEnd()}},onHeaderContextMenu:(e,t,n)=>console.debug(e,t,n),onHeaderContextMenuDropdown:{type:`dropdown`,getDropdownItems:({column:e})=>[{value:`lvl1 ${e.name}`,label:`${e.name} lvl1`,items:[{value:`lvl1_inside ${e.name}`,label:`${e.name} lvl1 inside`}]},{value:`lvl2 ${e.name}`,label:`${e.name} lvl2`}],onItemSelect:(e,t,n)=>{console.group(`onItemSelect for onHeaderContextMenuDropdown`),console.debug(e,`item`),console.debug(t,`context`),console.debug(n,`event`),console.groupEnd()}}},columnConfig:t,rows:e})}function T({listWidth:e,tallRow:t,offsetFromCursor:n}){let[r]=(0,D.useState)(c),i=(0,D.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,O.jsx)(v,{tableConfig:{rowHeight:t?480:void 0,onCellContextMenuDropdown:{type:`dropdown`,size:`s`,listWidth:e,offset:n?[0,0]:void 0,closeOnSelect:!0,getDropdownItems:({column:e,row:t})=>[{value:`clone`,label:`Клонировать "${t.task}"`},{value:`edit`,label:`Редактировать`},{value:`nested`,label:`Вложенные действия`,items:[{value:`nested_1`,label:`Действие 1`},{value:`nested_2`,label:`Действие 2`}]},{value:`delete`,label:`Удалить`}],onItemSelect:(e,t,n)=>{console.group(`onItemSelect (custom props)`),console.debug(`item:`,e),console.debug(`row:`,t.row),console.groupEnd()}}},columnConfig:i,rows:r})}function E({shouldFail:e}){let[t]=(0,D.useState)(c),[n,r]=(0,D.useState)({status:`idle`,items:[],key:null,row:null}),i=(0,D.useRef)(0),a=(0,D.useRef)(0),o=(0,D.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`developer`,name:`Developer`}],[]),s=(0,D.useCallback)((t,n)=>{r({status:`loading`,items:[],key:n,row:t});let o=e&&i.current===0;i.current+=1,a.current+=1;let s=a.current;new Promise((e,n)=>{setTimeout(()=>{o?n(Error(`network`)):e([{value:`copy`,label:`Копировать «${t.task}»`},{value:`edit`,label:`Редактировать`},{value:`delete`,label:`Удалить`}])},1200)}).then(e=>{s===a.current&&r(t=>({...t,status:`success`,items:e}))},()=>{s===a.current&&r(e=>({...e,status:`error`,items:[]}))})},[e]);return(0,O.jsx)(v,{tableConfig:{onCellContextMenuDropdown:{type:`dropdown`,listWidth:`240px`,onOpen:({row:e,column:t})=>s(e,`${e.id}:${t.name}`),getDropdownItems:({row:e,column:t})=>n.key===`${e.id}:${t.name}`?n.status===`loading`?V:n.items:[],renderItem:n.status===`loading`?H:void 0,beforeList:n.status===`error`&&n.row?(0,O.jsx)(`div`,{style:{width:240,padding:8},children:(0,O.jsx)(f,{size:`s`,variant:`no-content`,title:`Не удалось загрузить`,subtitle:`Проверьте соединение и повторите`,buttons:[{type:`button`,props:{text:`Обновить`,view:`secondary`,onClick:()=>n.row&&n.key&&s(n.row,n.key)}}]})}):void 0,onItemSelect:e=>{String(e.value).startsWith(`__skeleton`)||alert(`Выбрано: ${e.label}`)}}},columnConfig:o,rows:t})}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{s(),p(),g(),d(),l(),o(),_(),D=t(r(),1),O=i(),k={title:`Локальные компоненты/TableCanvas/ContextMenu`,component:v,parameters:{docs:{}},tags:[`!autodocs`]},A=`
import { createRows, type Row } from './data/tableData';
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.ContextMenu/TableCanvasContextMenu.stories.tsx`,`ExampleHeaderDropdown`)}
`,j=`
import { createRows, type Row } from './data/tableData';
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.ContextMenu/TableCanvasContextMenu.stories.tsx`,`ExampleHeaderHandler`)}
`,M=`
import { createRows, type Row } from './data/tableData';
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.ContextMenu/TableCanvasContextMenu.stories.tsx`,`ExampleCellDropdown`)}
`,N=`
import { createRows, type Row } from './data/tableData';
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.ContextMenu/TableCanvasContextMenu.stories.tsx`,`ExampleCellHandler`)}
`,P={name:`Контекстное меню Dropdown (шапка таблицы)`,...h({previewSource:`shown`,code:A}),render:b},F={name:`Контекстное меню, функция обработчик (шапка таблицы)`,...h({previewSource:`shown`,code:j}),render:x},I={name:`Контекстное меню Dropdown (cell таблицы)`,...h({previewSource:`shown`,code:M}),render:S},L={name:`Контекстное меню, функция обработчик (cell таблицы)`,...h({previewSource:`shown`,code:N}),render:C},R=`
import { createRows, type Row } from './data/tableData';
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.ContextMenu/TableCanvasContextMenu.stories.tsx`,`ExampleCustomDropdownProps`)}
`,z={args:{listWidth:580,tallRow:!1,offsetFromCursor:!1},argTypes:{listWidth:{name:`Ширина меню ПКМ, px`,control:`number`},tallRow:{name:`Высота строки 480 px`,control:`boolean`},offsetFromCursor:{name:`Явный offset [0, 0]`,control:`boolean`}},name:`Кастомные свойства Dropdown (size, listWidth, closeOnSelect)`,...h({previewSource:`shown`,code:R}),render:T},B={name:`Контекстное меню (все возможности)`,render:w},V=[0,1,2,3].map(e=>({value:`__skeleton_${e}`,label:``})),H=()=>(0,O.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,padding:`6px 12px`},children:[(0,O.jsx)(a,{width:16,height:16,roundness:4}),(0,O.jsx)(`div`,{style:{width:150},children:(0,O.jsx)(u,{size:`bodyS`})})]}),U=`
import { createRows, type Row } from './data/tableData';
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${m(`packages/storybook/src/stories/TableCanvas/TableCanvas.ContextMenu/TableCanvasContextMenu.stories.tsx`,`AsyncCellDropdownExample`)}`,W={name:`Async-подгрузка пунктов (успех)`,...h({previewSource:`hidden`,code:U}),render:()=>(0,O.jsx)(E,{shouldFail:!1})},G={name:`Async-подгрузка пунктов (ошибка + ретрай)`,...h({previewSource:`hidden`,code:U}),render:()=>(0,O.jsx)(E,{shouldFail:!0})},K=[`ContextOnHeaderMenuDropdownStory`,`ContextOnHeaderMenuStory`,`ContextOnCellMenuDropdownStory`,`ContextOnCellMenuStory`,`ContextMenuCustomDropdownPropsStory`,`ContextOnCellAndOnHeaderMenuStory`,`ContextOnCellMenuAsyncSuccessStory`,`ContextOnCellMenuAsyncErrorStory`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Контекстное меню Dropdown (шапка таблицы)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: headerDropdownPreCode
  }),
  render: ExampleHeaderDropdown
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Контекстное меню, функция обработчик (шапка таблицы)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: headerHandlerPreCode
  }),
  render: ExampleHeaderHandler
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Контекстное меню Dropdown (cell таблицы)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: cellDropdownPreCode
  }),
  render: ExampleCellDropdown
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Контекстное меню, функция обработчик (cell таблицы)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: cellHandlerPreCode
  }),
  render: ExampleCellHandler
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    listWidth: 580,
    tallRow: false,
    offsetFromCursor: false
  },
  argTypes: {
    listWidth: {
      name: 'Ширина меню ПКМ, px',
      control: 'number'
    },
    tallRow: {
      name: 'Высота строки 480 px',
      control: 'boolean'
    },
    offsetFromCursor: {
      name: 'Явный offset [0, 0]',
      control: 'boolean'
    }
  },
  name: 'Кастомные свойства Dropdown (size, listWidth, closeOnSelect)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: customDropdownPreCode
  }),
  render: ExampleCustomDropdownProps
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Контекстное меню (все возможности)',
  render: ExampleAllFeatures
}`,...B.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Async-подгрузка пунктов (успех)',
  ...storySourceDoc({
    previewSource: 'hidden',
    code
  }),
  render: () => <AsyncCellDropdownExample shouldFail={false} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Async-подгрузка пунктов (ошибка + ретрай)',
  ...storySourceDoc({
    previewSource: 'hidden',
    code
  }),
  render: () => <AsyncCellDropdownExample shouldFail />
}`,...G.parameters?.docs?.source}}}})))()}export{q as n,y as t};