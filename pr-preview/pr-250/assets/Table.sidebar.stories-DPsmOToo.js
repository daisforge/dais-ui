import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{_r as a,gr as o,kn as s,mn as c}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{$P as l,A4 as u,Dq as d,O3 as f}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as p}from"./icons-Bnjzb0X9.js";import{n as m,t as h}from"./TextField-B2Bv2UBW.js";import{n as g,t as _}from"./getFuncAsString-Rye0TSNA.js";import{n as v,t as y}from"./storySourceDoc-CZAtbknf.js";import{i as b,r as x}from"./TableCanvas-CQKOKopK.js";function S(){let e=[`Critical`,`High`,`Medium`,`Low`];return{rows:Array.from({length:12},(t,n)=>({id:n+1,task:`Task ${n+1}`,priority:e[n%e.length]??`Low`})),columnConfig:[{key:`id`,name:`ID`,width:100},{key:`task`,name:`Title`,width:300},{key:`priority`,name:`Priority`,width:180}]}}function C(){let[{rows:e,columnConfig:t}]=(0,k.useState)(S),[n,r]=(0,k.useState)(()=>new Set),[i,a]=(0,k.useState)({});return(0,A.jsx)(x,{tableConfig:{containerStyle:{height:480},rightSidebarConfig:{customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,A.jsx)(u,{size:`s`}),content:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{children:[`Всего строк: `,e.length]}),(0,A.jsxs)(`p`,{children:[`Выбрано строк: `,n.size]})]}),title:`Информация`,showInSidebar:!0}]},selecting:{state:[n,r],rowKeyGetter:e=>e.id.toString()},filtering:{state:[i,a]}},columnConfig:t,rows:e})}function w(){let[{rows:e,columnConfig:t}]=(0,k.useState)(S);return(0,A.jsx)(x,{tableConfig:{containerStyle:{height:480},rightSidebarConfig:{defaultOpen:!0,defaultActiveTabId:`customInfo`,customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,A.jsx)(u,{size:`s`}),content:(0,A.jsxs)(`p`,{children:[`Всего строк: `,e.length]}),title:`Информация`,showInSidebar:!0}]}},columnConfig:t,rows:e})}function T(){let[{rows:e,columnConfig:t}]=(0,k.useState)(S),[n,r]=(0,k.useState)(!1),[i,a]=(0,k.useState)(null),s=e=>{a(e),r(!0)};return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`div`,{style:{display:`flex`,gap:8,marginBottom:12},children:[(0,A.jsx)(o,{onClick:()=>s(`customInfo`),children:`Инфо`}),(0,A.jsx)(o,{onClick:()=>s(`customSettings`),children:`Настройки`}),(0,A.jsx)(o,{onClick:()=>r(!1),children:`Закрыть`})]}),(0,A.jsx)(x,{tableConfig:{containerStyle:{height:480},rightSidebarConfig:{openState:[n,r],activeTabState:[i,a],customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,A.jsx)(u,{size:`s`}),content:(0,A.jsx)(`p`,{children:`Вкладка «Информация».`}),title:`Информация`,showInSidebar:!0},{id:`customSettings`,label:`Настройки`,icon:(0,A.jsx)(f,{size:`s`}),content:(0,A.jsx)(`p`,{children:`Вкладка «Настройки».`}),title:`Настройки`,showInSidebar:!0}]}},columnConfig:t,rows:e})]})}function E(){let[{rows:e,columnConfig:t}]=(0,k.useState)(S),[n,r]=(0,k.useState)(null);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{style:{marginBottom:12},children:[`Активная вкладка: `,(0,A.jsx)(`b`,{children:n??`нет (сайдбар закрыт)`})]}),(0,A.jsx)(x,{tableConfig:{containerStyle:{height:480},rightSidebarConfig:{onActiveTabChange:(e,t)=>r(t?.title??e),customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,A.jsx)(u,{size:`s`}),content:(0,A.jsx)(`p`,{children:`Вкладка «Информация».`}),title:`Информация`,showInSidebar:!0},{id:`customSettings`,label:`Настройки`,icon:(0,A.jsx)(f,{size:`s`}),content:(0,A.jsx)(`p`,{children:`Вкладка «Настройки».`}),title:`Настройки`,showInSidebar:!0}]}},columnConfig:t,rows:e})]})}function D(){let[e,t]=(0,k.useState)(300),[n,r]=(0,k.useState)(!0),[i,a]=(0,k.useState)(``),s=e=>{e===`reports`&&t(300),e===`books`&&t(`35%`)},u=[{id:1,report:`Финансовый отчёт`},{id:2,report:`Итоги квартала`}];return(0,A.jsxs)(`div`,{style:{padding:16},children:[(0,A.jsxs)(`div`,{style:{display:`flex`,gap:8,marginBottom:12},children:[(0,A.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>t(360),children:`360px`}),(0,A.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>t(`25%`),children:`25%`}),(0,A.jsx)(o,{size:`xs`,view:`secondary`,onClick:()=>r(e=>!e),children:`Переключить панель`})]}),(0,A.jsx)(x,{rows:u,columnConfig:[{key:`id`,name:`ID`,width:100},{key:`report`,name:`Отчёт`,width:360}],tableConfig:{containerStyle:{height:480},leftSidebarConfig:{width:e,openState:[n,r],defaultActiveTabId:`reports`,onActiveTabChange:s,customTabs:[{id:`reports`,label:`Отчёты`,icon:(0,A.jsx)(l,{size:`s`}),content:(0,A.jsxs)(`div`,{style:{padding:16},children:[(0,A.jsx)(h,{size:`xs`,"aria-label":`Поиск отчёта`,placeholder:`Поиск отчёта`,value:i,onChange:e=>a(e.target.value),onClear:()=>a(``)}),u.filter(e=>e.report.toLowerCase().includes(i.toLowerCase())).map(e=>(0,A.jsx)(c,{style:{marginTop:16},children:e.report},e.id))]})},{id:`books`,label:`Книги`,icon:(0,A.jsx)(d,{size:`s`}),content:(0,A.jsxs)(`div`,{style:{padding:16},children:[(0,A.jsx)(c,{children:`Книги отчётов`}),(0,A.jsx)(o,{size:`xs`,view:`secondary`,style:{marginTop:16},children:`Отчётность 2026`})]})}]}}})]})}function O(){let[e,t]=(0,k.useState)(400);return(0,A.jsx)(`div`,{style:{padding:16},children:(0,A.jsx)(x,{rows:[{id:1,report:`Финансовый отчёт`},{id:2,report:`Итоги квартала`}],columnConfig:[{key:`id`,name:`ID`,width:100},{key:`report`,name:`Отчёт`,width:360}],tableConfig:{containerStyle:{height:480},rightSidebarConfig:{width:e,defaultOpen:!0,defaultActiveTabId:`reports`,onActiveTabChange:e=>{e===`reports`&&t(400),e===`books`&&t(`35%`)},defaultTabs:[{id:`tableSettings`,showInSidebar:!1},{id:`columns`,showInSidebar:!1},{id:`filtering`,showInSidebar:!1}],customTabs:[{id:`reports`,label:`Отчёты`,icon:(0,A.jsx)(l,{size:`s`}),content:(0,A.jsxs)(`div`,{style:{padding:16},children:[(0,A.jsx)(c,{children:`Сведения об отчёте`}),(0,A.jsx)(c,{style:{marginTop:16},children:`Данные по подразделениям за 2026 год.`})]})},{id:`books`,label:`Книги`,icon:(0,A.jsx)(d,{size:`s`}),content:(0,A.jsxs)(`div`,{style:{padding:16},children:[(0,A.jsx)(c,{children:`Книги отчётов`}),(0,A.jsx)(o,{size:`xs`,view:`secondary`,style:{marginTop:16},children:`Отчётность 2026`})]})}]}}})})}var k,A;function j(){return(j=e((()=>{a(),b(),m(),s(),p(),k=t(r(),1),A=i()})))()}var M=n({ActiveTabCallback:()=>U,ControlledActiveTab:()=>H,DefaultOpen:()=>V,LeftSidebar:()=>W,RightSidebar:()=>G,WithCustomTab:()=>B,__namedExportsOrder:()=>K,default:()=>N}),N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{g(),y(),b(),j(),N={title:`Локальные компоненты/TableCanvas/Sidebar`,component:x,tags:[`!autodocs`]},P=`
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { IconInfo } from '@daisforge/ui/icons';
import React, { useState } from 'react';

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`createSidebarData`)}

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`WithCustomTabExample`)}
`,F=`
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { IconInfo } from '@daisforge/ui/icons';
import React, { useState } from 'react';

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`createSidebarData`)}

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`DefaultOpenExample`)}
`,I=`
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { Button } from '@daisforge/ui';
import { IconInfo, IconSettings } from '@daisforge/ui/icons';
import React, { useState } from 'react';

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`createSidebarData`)}

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`ControlledActiveTabExample`)}
`,L=`
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { IconInfo, IconSettings } from '@daisforge/ui/icons';
import React, { useState } from 'react';

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`createSidebarData`)}

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`ActiveTabCallbackExample`)}
`,R=`
import { TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { Button, TextFieldSearch, BodyS } from '@daisforge/ui';
import { IconBookOpenOutline, IconDocumentOutline } from '@daisforge/ui/icons';
import React, { useState } from 'react';

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`LeftSidebarExample`)}
`,z=`
import { TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { Button, BodyS } from '@daisforge/ui';
import { IconBookOpenOutline, IconDocumentOutline } from '@daisforge/ui/icons';
import React, { useState } from 'react';

${_(`packages/storybook/src/stories/TableCanvas/TableCanvas.Sidebar/Table.sidebar.examples.tsx`,`RightSidebarExample`)}
`,B={name:`С кастомной вкладкой`,...v({code:P,previewSource:`shown`,type:`code`}),render:C},V={name:`Открыт по умолчанию на кастомной вкладке`,...v({code:F,previewSource:`shown`,type:`code`}),render:w},H={name:`Внешнее управление активной вкладкой`,...v({code:I,previewSource:`shown`,type:`code`}),render:T},U={name:`Колбэк активной вкладки`,...v({code:L,previewSource:`shown`,type:`code`}),render:E},W={name:`Левая панель: ширина по активной вкладке`,...v({code:R,previewSource:`shown`,type:`code`}),render:D},G={name:`Правая панель: контент и ширина по активной вкладке`,...v({code:z,previewSource:`shown`,type:`code`}),render:O},K=[`WithCustomTab`,`DefaultOpen`,`ControlledActiveTab`,`ActiveTabCallback`,`LeftSidebar`,`RightSidebar`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'С кастомной вкладкой',
  ...storySourceDoc({
    code: withCustomTabCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: WithCustomTabExample
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Открыт по умолчанию на кастомной вкладке',
  ...storySourceDoc({
    code: defaultOpenCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: DefaultOpenExample
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Внешнее управление активной вкладкой',
  ...storySourceDoc({
    code: controlledActiveTabCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: ControlledActiveTabExample
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Колбэк активной вкладки',
  ...storySourceDoc({
    code: activeTabCallbackCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: ActiveTabCallbackExample
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Левая панель: ширина по активной вкладке',
  ...storySourceDoc({
    code: leftSidebarCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: LeftSidebarExample
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Правая панель: контент и ширина по активной вкладке',
  ...storySourceDoc({
    code: rightSidebarCode,
    previewSource: 'shown',
    type: 'code'
  }),
  render: RightSidebarExample
}`,...G.parameters?.docs?.source}}}})))()}export{q as n,M as t};