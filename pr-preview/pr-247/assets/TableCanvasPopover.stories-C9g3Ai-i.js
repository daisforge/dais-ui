import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{_r as a,gr as o}from"./@salutejs/sdds-finai-OgonjryJ.js";import{pO as s}from"./@salutejs/plasma-icons-BIC8r9jc.js";import{n as c}from"./icons-Dtx8oAa2.js";import{n as l,t as u}from"./getFuncAsString-Rye0TSNA.js";import{n as d,t as f}from"./storySourceDoc-CZAtbknf.js";import{i as p,n as m,r as h,t as g}from"./TableCanvas-BBt6Y1aC.js";var _=n({CallbacksStory:()=>F,ClickAndHoverFullScreenStory:()=>N,ClickAndHoverStory:()=>M,GlobalDefaultsStory:()=>P,NodePopoverStory:()=>j,__namedExportsOrder:()=>I,default:()=>T});function v(){let e=[`Low`,`Medium`,`High`,`Critical`],t=[`Bug`,`Story`,`Epic`,`Improvement`];return Array.from({length:50},(n,r)=>({id:r+1,task:`Task ${r+1}`,priority:e[r%e.length]??``,issueType:t[r*3%t.length]??``,developer:`Разработчик ${r%7+1}`,complete:r*17%101}))}function y(){let[e]=(0,C.useState)(v),t=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`developer`,name:`Developer`},{key:`action`,name:`Действие`,width:160,renderCell:({row:e,theme:t})=>(0,w.jsx)(g.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,w.jsx)(g.Button,{view:`secondary`,popover:{renderContent:({close:t})=>(0,w.jsxs)(`div`,{style:{width:240},children:[(0,w.jsxs)(`div`,{style:{marginBottom:12},children:[`Задача «`,e.task,`», приоритет `,e.priority,`.`]}),(0,w.jsx)(o,{size:`s`,view:`secondary`,text:`Закрыть`,onClick:t})]})},children:`Подробнее`})})}],[]);return(0,w.jsx)(h,{tableConfig:{fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`}},columnConfig:t,rows:e})}function b(){let[e]=(0,C.useState)(v),t=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`,width:200,renderCell:({row:e,theme:t})=>(0,w.jsxs)(g.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},gap:8,children:[(0,w.jsx)(g.Text,{children:e.task}),(0,w.jsx)(g.Icon,{icon:(0,w.jsx)(s,{}),size:16,popover:{content:(0,w.jsxs)(`div`,{style:{width:200},children:[`Задача: `,e.task]})}})]})},{key:`priority`,name:`Priority`,width:200,renderCell:({row:e,theme:t})=>(0,w.jsxs)(g.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},gap:8,children:[(0,w.jsx)(g.Text,{children:e.priority}),(0,w.jsx)(g.Icon,{icon:(0,w.jsx)(s,{}),size:16,popover:{placement:`bottom`,content:(0,w.jsxs)(`div`,{style:{width:160},children:[`Приоритет: `,e.priority]})}})]})},{key:`developer`,name:`Developer`}],[]);return(0,w.jsx)(h,{tableConfig:{fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`},popover:{placement:`right`,hasTail:!0,offset:8}},columnConfig:t,rows:e})}function x(){let[e]=(0,C.useState)(v),[t,n]=(0,C.useState)([]),r=(0,C.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`action`,name:`Действие`,width:160,renderCell:({row:e,theme:t})=>(0,w.jsx)(g.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,w.jsx)(g.IconButton,{icon:(0,w.jsx)(s,{}),popover:{hasTail:!0,placement:`left`,closeOnScroll:!1,onOpen:()=>n(t=>[...t,`открыт: ${e.id}`]),onClose:()=>n(t=>[...t,`закрыт: ${e.id}`]),content:(0,w.jsxs)(`div`,{style:{width:180},children:[`Строка `,e.id]})}})})}],[]);return(0,w.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,w.jsx)(h,{tableConfig:{fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`}},columnConfig:r,rows:e}),(0,w.jsxs)(`div`,{children:[`Журнал: `,t.slice(-5).join(`, `)||`пусто`]})]})}function S({fullScreen:e=!1}){let[t]=(0,C.useState)(v),[n,r]=(0,C.useState)(``),i=(0,C.useMemo)(()=>[{key:`id`,name:`ID`,width:60},{key:`task`,name:`Title`,width:160},{key:`priority`,name:`Priority (наведение на иконку)`,width:220,renderCell:({row:e,theme:t})=>(0,w.jsxs)(g.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},gap:8,children:[(0,w.jsx)(g.Text,{children:e.priority}),(0,w.jsx)(g.Icon,{icon:(0,w.jsx)(s,{}),size:16,popover:{trigger:`hover`,placement:`top`,hasTail:!0,renderContent:({close:t})=>(0,w.jsxs)(`div`,{style:{width:220},children:[(0,w.jsxs)(`div`,{style:{marginBottom:12},children:[`Приоритет задачи `,e.id,`: `,e.priority,`.`]}),(0,w.jsx)(o,{size:`s`,view:`secondary`,text:`Повысить`,onClick:()=>{r(`повысить приоритет: ${e.id}`),t()}})]})}})]})},{key:`action`,name:`Действие (клик по кнопке)`,width:200,renderCell:({row:e,theme:t})=>(0,w.jsx)(g.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,w.jsx)(g.Button,{view:`secondary`,popover:{renderContent:({close:t})=>(0,w.jsxs)(`div`,{style:{width:240},children:[(0,w.jsxs)(`div`,{style:{marginBottom:12},children:[`Задача «`,e.task,`», приоритет `,e.priority,`.`]}),(0,w.jsx)(o,{size:`s`,view:`secondary`,text:`Закрыть`,onClick:t})]})},children:`Подробнее`})})},{key:`developer`,name:`Developer`}],[]);return(0,w.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,w.jsx)(h,{tableConfig:{rowSize:{showInControl:!0,default:`big`},fullScreenEnabled:!e||{defaultOpened:!0}},columnConfig:i,rows:t}),(0,w.jsxs)(`div`,{children:[`Последнее действие: `,n||`нет`]})]})}var C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{l(),f(),a(),m(),p(),c(),C=t(r(),1),w=i(),T={title:`Локальные компоненты/TableCanvas/Popover`,component:h,parameters:{docs:{}},tags:[`!autodocs`]},E=`
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.Popover/TableCanvasPopover.stories.tsx`,`createRows`)}

type Row = ReturnType<typeof createRows>[number];
`,D=`
import { Button } from '@daisforge/ui/components/Button';
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';
${E}
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.Popover/TableCanvasPopover.stories.tsx`,`ExampleNodePopover`)}
`,O=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconInfoCircleOutline } from '@daisforge/ui/icons';
import React, { useMemo, useState } from 'react';
${E}
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.Popover/TableCanvasPopover.stories.tsx`,`ExampleGlobalDefaults`)}
`,k=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconInfoCircleOutline } from '@daisforge/ui/icons';
import React, { useMemo, useState } from 'react';
${E}
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.Popover/TableCanvasPopover.stories.tsx`,`ExamplePopoverWithCallbacks`)}
`,A=`
import { Button } from '@daisforge/ui/components/Button';
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconInfoCircleOutline } from '@daisforge/ui/icons';
import React, { useMemo, useState } from 'react';
${E}
${u(`packages/storybook/src/stories/TableCanvas/TableCanvas.Popover/TableCanvasPopover.stories.tsx`,`ExampleClickAndHoverPopover`)}
`,j={name:`popover на Canvas-элементе`,...d({previewSource:`shown`,code:D}),render:y},M={name:`Клик и наведение (trigger)`,...d({previewSource:`shown`,code:A}),render:()=>(0,w.jsx)(S,{})},N={name:`Клик и наведение: полноэкранный режим`,tags:[`!autodocs`],parameters:{docs:{disable:!0},screenshot:{skip:!0,skipReason:`Тот же пример, что «Клик и наведение», отдельный эталон не нужен`}},render:()=>(0,w.jsx)(S,{fullScreen:!0})},P={name:`Дефолты в tableConfig.popover`,...d({previewSource:`shown`,code:O}),render:b},F={name:`onOpen, onClose и closeOnScroll`,...d({previewSource:`shown`,code:k}),render:x},I=[`NodePopoverStory`,`ClickAndHoverStory`,`ClickAndHoverFullScreenStory`,`GlobalDefaultsStory`,`CallbacksStory`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'popover на Canvas-элементе',
  ...storySourceDoc({
    previewSource: 'shown',
    code: nodePopoverPreCode
  }),
  render: ExampleNodePopover
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Клик и наведение (trigger)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: clickAndHoverPreCode
  }),
  render: () => <ExampleClickAndHoverPopover />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Клик и наведение: полноэкранный режим',
  tags: ['!autodocs'],
  parameters: {
    docs: {
      disable: true
    },
    screenshot: {
      skip: true,
      skipReason: 'Тот же пример, что «Клик и наведение», отдельный эталон не нужен'
    }
  },
  render: () => <ExampleClickAndHoverPopover fullScreen />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Дефолты в tableConfig.popover',
  ...storySourceDoc({
    previewSource: 'shown',
    code: globalDefaultsPreCode
  }),
  render: ExampleGlobalDefaults
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'onOpen, onClose и closeOnScroll',
  ...storySourceDoc({
    previewSource: 'shown',
    code: callbacksPreCode
  }),
  render: ExamplePopoverWithCallbacks
}`,...F.parameters?.docs?.source}}}})))()}export{L as n,_ as t};