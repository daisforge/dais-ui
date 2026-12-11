import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./getFuncAsString-Rye0TSNA.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{i as d,n as f,r as p,t as m}from"./TableCanvas-DYPjrJJx.js";var h=n({ButtonWithTooltipStory:()=>F,ColumnTooltipMultilineStory:()=>P,ColumnTooltipObjectStory:()=>N,ColumnTooltipStringStory:()=>M,DefaultTooltipStory:()=>j,GlobalTooltipWidthStory:()=>I,__namedExportsOrder:()=>L,default:()=>w});function g(){let[e]=(0,S.useState)(o),t=(0,S.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`complete`,name:`% Complete`}],[]);return(0,C.jsx)(p,{tableConfig:{columnsControl:{enable:!0,reorderingHeader:!0}},columnConfig:t,rows:e})}function _(){let[e]=(0,S.useState)(o),t=(0,S.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`,headerCellTooltip:`Колонка: Title`,cellTooltip:({row:e,column:t})=>`Ячейка: ${t.name} — ${e.id}`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`,headerCellTooltip:`Колонка: Developer`,cellTooltip:({row:e})=>e.developer?`Разработчик: ${e.developer}`:null},{key:`complete`,name:`% Complete`}],[]);return(0,C.jsx)(p,{tableConfig:{columnsControl:{enable:!0,reorderingHeader:!0},tooltip:{enabled:!0}},columnConfig:t,rows:e})}function v(){let[e]=(0,S.useState)(o),t=(0,S.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`complete`,name:`% Complete`,cellTooltip:({row:e})=>{let t=e.complete??0,n=typeof t==`number`&&t>=80;return{text:n?`${t}% — почти готово!`:`Прогресс: ${t}%`,placement:n?`top`:`bottom`,minWidth:15}}}],[]);return(0,C.jsx)(p,{tableConfig:{columnsControl:{enable:!0,reorderingHeader:!0},tooltip:{enabled:!0}},columnConfig:t,rows:e})}function y(){let[e]=(0,S.useState)(o),t=(0,S.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`,cellTooltip:({row:e,column:t})=>({text:`Колонка: ${t.name}\nЗадача: ${e.task}\nID: ${e.id}`,preserveLineBreaks:!0})},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`complete`,name:`% Complete`}],[]);return(0,C.jsx)(p,{tableConfig:{columnsControl:{enable:!0,reorderingHeader:!0},tooltip:{enabled:!0}},columnConfig:t,rows:e})}function b(){let[e]=(0,S.useState)(o),t=(0,S.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`action`,name:`Действие`,renderCell:()=>(0,C.jsx)(m.Container,{direction:`row`,gap:8,children:(0,C.jsx)(m.Button,{portalHoverEnabled:!0,tooltip:`Нажмите для перехода в карточку`,variant:`secondary`,onClick:()=>{},children:`Подробнее`})})}],[]);return(0,C.jsx)(p,{columnConfig:t,rows:e})}function x(){let[e]=(0,S.useState)(o),t=`Очень длинный текст подсказки, который заведомо шире тултипа и переносится по словам, чтобы была видна ограниченная ширина`,n=(0,S.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title (ширина из tableConfig)`,width:160,renderCell:({row:e})=>(0,C.jsx)(m.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,C.jsx)(m.Text,{overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:!0,style:{flexGrow:1},children:`${e.task}: ${t}`})})},{key:`developer`,name:`Developer (свой maxWidth)`,width:160,renderCell:({row:e})=>(0,C.jsx)(m.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,C.jsx)(m.Text,{overflow:`hidden`,textOverflow:`ellipsis`,autoTooltip:{maxWidth:360},style:{flexGrow:1},children:`${e.developer}: ${t}`})})}],[]);return(0,C.jsx)(p,{tableConfig:{tooltip:{maxWidth:200}},columnConfig:n,rows:e})}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{a(),s(),u(),f(),d(),S=t(r(),1),C=i(),w={title:`Локальные компоненты/TableCanvas/Tooltip`,component:p,parameters:{docs:{}},tags:[`!autodocs`]},T=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import { ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${c(`packages/storybook/src/stories/TableCanvas/TableCanvas.Tooltip/TableCanvasTooltip.stories.tsx`,`ExampleDefaultTooltip`)}
`,E=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import { ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${c(`packages/storybook/src/stories/TableCanvas/TableCanvas.Tooltip/TableCanvasTooltip.stories.tsx`,`ExampleColumnTooltipString`)}
`,D=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import { ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${c(`packages/storybook/src/stories/TableCanvas/TableCanvas.Tooltip/TableCanvasTooltip.stories.tsx`,`ExampleColumnTooltipObject`)}
`,O=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import { ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${c(`packages/storybook/src/stories/TableCanvas/TableCanvas.Tooltip/TableCanvasTooltip.stories.tsx`,`ExampleColumnTooltipMultiline`)}
`,k=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import { Canvas, ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${c(`packages/storybook/src/stories/TableCanvas/TableCanvas.Tooltip/TableCanvasTooltip.stories.tsx`,`ExampleButtonWithTooltip`)}
`,A=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';

${c(`packages/storybook/src/stories/TableCanvas/TableCanvas.Tooltip/TableCanvasTooltip.stories.tsx`,`ExampleGlobalTooltipWidth`)}
`,j={name:`Встроенный тултип (drag-иконка в шапке)`,...l({previewSource:`shown`,code:T}),render:g},M={name:`cellTooltip: строка`,...l({previewSource:`shown`,code:E}),render:_},N={name:`cellTooltip: объект`,...l({previewSource:`shown`,code:D}),render:v},P={name:`cellTooltip: preserveLineBreaks`,...l({previewSource:`shown`,code:O}),render:y},F={name:`Canvas.Button: tooltip`,...l({previewSource:`shown`,code:k}),render:b},I={name:`Ширина тултипа: глобальная и своя`,...l({previewSource:`shown`,code:A}),render:x},L=[`DefaultTooltipStory`,`ColumnTooltipStringStory`,`ColumnTooltipObjectStory`,`ColumnTooltipMultilineStory`,`ButtonWithTooltipStory`,`GlobalTooltipWidthStory`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Встроенный тултип (drag-иконка в шапке)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: defaultTooltipPreCode
  }),
  render: ExampleDefaultTooltip
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'cellTooltip: строка',
  ...storySourceDoc({
    previewSource: 'shown',
    code: columnStringPreCode
  }),
  render: ExampleColumnTooltipString
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'cellTooltip: объект',
  ...storySourceDoc({
    previewSource: 'shown',
    code: columnObjectPreCode
  }),
  render: ExampleColumnTooltipObject
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'cellTooltip: preserveLineBreaks',
  ...storySourceDoc({
    previewSource: 'shown',
    code: columnMultilinePreCode
  }),
  render: ExampleColumnTooltipMultiline
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Canvas.Button: tooltip',
  ...storySourceDoc({
    previewSource: 'shown',
    code: buttonTooltipPreCode
  }),
  render: ExampleButtonWithTooltip
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Ширина тултипа: глобальная и своя',
  ...storySourceDoc({
    previewSource: 'shown',
    code: globalWidthPreCode
  }),
  render: ExampleGlobalTooltipWidth
}`,...I.parameters?.docs?.source}}}})))()}export{R as n,h as t};