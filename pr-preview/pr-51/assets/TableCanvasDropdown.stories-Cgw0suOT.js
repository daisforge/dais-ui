import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Mc as a,Nc as o}from"./vendor-39NN3GaU.js";import{Aa as s,Ut as c,Vt as l,ka as u}from"./@salutejs/sdds-finai-DxdsaSKe.js";import{_P as d,sd as f}from"./@salutejs/plasma-icons-DFu8mWAQ.js";import{n as p}from"./icons-DxcZcopg.js";import{n as m,t as h}from"./getFuncAsString-Rye0TSNA.js";import{n as g,t as _}from"./storySourceDoc-CZAtbknf.js";import{i as v,n as y,r as b,t as x}from"./TableCanvas-Pahe1lfy.js";var S=n({AllVariantsStory:()=>K,AsyncErrorStory:()=>W,AsyncSuccessStory:()=>U,ClickAndHoverStory:()=>H,GlobalDefaultsStory:()=>G,NodeDropdownStory:()=>V,__namedExportsOrder:()=>q,default:()=>M});function C(){let e=[`Low`,`Medium`,`High`,`Critical`],t=[`Новая`,`В работе`,`Готово`];return Array.from({length:50},(n,r)=>({id:r+1,task:`Task ${r+1}`,priority:e[r%e.length]??``,status:t[r%t.length]??``,developer:`Разработчик ${r%7+1}`}))}function w(){let[e]=(0,A.useState)(C),[t,n]=(0,A.useState)(``),r=(0,A.useMemo)(()=>[{key:`id`,name:`ID`,width:60},{key:`task`,name:`Title`},{key:`status`,name:`Status`},{key:`developer`,name:`Developer`},{key:`action`,name:`Действие`,width:80,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,justifyContent:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.IconButton,{icon:(0,j.jsx)(d,{}),dropdown:{items:[{value:`open`,label:`Открыть`},{value:`copy`,label:`Копировать ссылку`},{value:`assign`,label:`Назначить`,dividerAfter:!0},{value:`delete`,label:`Удалить`}],onItemSelect:t=>n(`${t.label}: ${e.task}`)}})})}],[]);return(0,j.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,j.jsx)(b,{tableConfig:{fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`}},columnConfig:r,rows:e}),(0,j.jsxs)(`div`,{children:[`Последнее действие: `,t||`нет`]})]})}function T(){let[e]=(0,A.useState)(C),[t,n]=(0,A.useState)(``),r=(0,A.useMemo)(()=>[{key:`id`,name:`ID`,width:60},{key:`task`,name:`Title`,width:160},{key:`priority`,name:`Priority (наведение на кнопку)`,width:240,renderCell:({row:e,theme:t})=>(0,j.jsxs)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},gap:8,children:[(0,j.jsx)(x.Text,{children:e.priority}),(0,j.jsx)(x.Button,{view:`secondary`,dropdown:{trigger:`hover`,items:[`Low`,`Medium`,`High`,`Critical`].map(t=>({value:t,label:t,disabled:t===e.priority})),onItemSelect:t=>n(`приоритет ${t.label}: ${e.task}`)},children:`Изменить`})]})},{key:`action`,name:`Действие (клик по кнопке)`,width:200,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.Button,{view:`secondary`,dropdown:{items:[{value:`open`,label:`Открыть`},{value:`copy`,label:`Копировать ссылку`},{value:`delete`,label:`Удалить`}],onItemSelect:t=>n(`${t.label}: ${e.task}`)},children:`Действия`})})},{key:`developer`,name:`Developer`}],[]);return(0,j.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,j.jsx)(b,{tableConfig:{fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`}},columnConfig:r,rows:e}),(0,j.jsxs)(`div`,{children:[`Последнее действие: `,t||`нет`]})]})}function E(){return(0,j.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,padding:`6px 12px`},children:[(0,j.jsx)(a,{width:16,height:16,roundness:4}),(0,j.jsx)(`div`,{style:{width:150},children:(0,j.jsx)(l,{size:`bodyS`})})]})}function D({shouldFail:e}){let[t]=(0,A.useState)(C),[n,r]=(0,A.useState)(``),i=(0,A.useRef)(0),a=(0,A.useCallback)(t=>new Promise((n,r)=>{let a=e&&i.current===0;i.current+=1,setTimeout(()=>{a?r(Error(`Сервер недоступен`)):n([{value:`open`,label:`Открыть ${t.task}`},{value:`assign`,label:`Назначить на ${t.developer}`},{value:`delete`,label:`Удалить`}])},1200)}),[e]),o=(0,A.useMemo)(()=>[{key:`id`,name:`ID`,width:60},{key:`task`,name:`Title`},{key:`developer`,name:`Developer`},{key:`action`,name:`Действие`,width:80,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,justifyContent:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.IconButton,{icon:(0,j.jsx)(d,{}),dropdown:{getItems:()=>a(e),loadingItems:N,renderItem:e=>String(e.value).startsWith(`__skeleton`)?(0,j.jsx)(E,{}):e.label,renderError:({error:e,retry:t})=>(0,j.jsxs)(`div`,{style:{padding:12,width:220},children:[(0,j.jsx)(`div`,{style:{marginBottom:8},children:e.message}),(0,j.jsx)(u,{size:`s`,view:`secondary`,text:`Повторить`,onClick:t})]}),onItemSelect:e=>r(e.label)}})})}],[a]);return(0,j.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,j.jsx)(b,{tableConfig:{fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`}},columnConfig:o,rows:t}),(0,j.jsxs)(`div`,{children:[`Последнее действие: `,n||`нет`]})]})}function O(){let[e]=(0,A.useState)(C),t=(0,A.useMemo)(()=>[{key:`id`,name:`ID`,width:60},{key:`task`,name:`Title`,width:220,renderCell:({row:e,theme:t})=>(0,j.jsxs)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},gap:8,children:[(0,j.jsx)(x.Text,{children:e.task}),(0,j.jsx)(x.Icon,{icon:(0,j.jsx)(f,{}),size:16,dropdown:{items:[{value:`rename`,label:`Переименовать`},{value:`archive`,label:`В архив`}]}})]})},{key:`status`,name:`Status`,width:200,renderCell:({row:e,theme:t})=>(0,j.jsxs)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},gap:8,children:[(0,j.jsx)(x.Text,{children:e.status}),(0,j.jsx)(x.Icon,{icon:(0,j.jsx)(f,{}),size:16,dropdown:{placement:`bottom-start`,items:[{value:`new`,label:`Новая`},{value:`progress`,label:`В работе`},{value:`done`,label:`Готово`}]}})]})},{key:`developer`,name:`Developer`}],[]);return(0,j.jsx)(b,{tableConfig:{fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`},dropdown:{placement:`right-start`,listWidth:200,variant:`tight`,closeOnSelect:!1}},columnConfig:t,rows:e})}function k({listWidth:e,longLabel:t}){let[n]=(0,A.useState)(C),[r,i]=(0,A.useState)([]),a=(0,A.useRef)({}),o=(0,A.useRef)(0),s=(0,A.useCallback)(e=>{o.current+=1;let t=o.current;i(n=>[...n.slice(-9),{id:t,text:e}])},[]),c=(0,A.useCallback)((e,t)=>({onOpen:()=>s(`${e} #${t.id}: открыт`),onClose:()=>s(`${e} #${t.id}: закрыт`),onItemSelect:n=>s(`${e} #${t.id}: выбран «${n.label}»`)}),[s]),l=(0,A.useMemo)(()=>[{key:`id`,name:`ID`,width:56},{key:`task`,name:`Title`,width:110},{key:`click`,name:`Клик`,width:130,renderCell:({row:e,theme:n})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},children:(0,j.jsx)(x.Button,{view:`secondary`,dropdown:{items:t?[...P,{value:`history`,label:`Посмотреть подробную историю изменений и комментарии всех участников согласования заявки`}]:P,...c(`Клик`,e)},children:`Действия`})})},{key:`nested`,name:`Вложенные`,width:100,renderCell:({row:t,theme:n})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,justifyContent:`center`,padding:{left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},children:(0,j.jsx)(x.IconButton,{icon:(0,j.jsx)(d,{}),dropdown:{items:F,listWidth:e,...c(`Вложенные`,t)}})})},{key:`hover`,name:`Наведение`,width:130,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.Button,{view:`secondary`,dropdown:{trigger:`hover`,items:P,...c(`Наведение`,e)},children:`Наведи`})})},{key:`hoverIcon`,name:`Наведение (иконка)`,width:150,renderCell:({row:e,theme:t})=>(0,j.jsxs)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},gap:8,children:[(0,j.jsx)(x.Text,{children:e.priority}),(0,j.jsx)(x.Icon,{icon:(0,j.jsx)(f,{}),size:16,dropdown:{trigger:`hover`,placement:`right-start`,variant:`tight`,items:[`Low`,`Medium`,`High`,`Critical`].map(t=>({value:t,label:t,disabled:t===e.priority})),...c(`Иконка`,e)}})]})},{key:`async`,name:`Async`,width:90,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,justifyContent:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.IconButton,{icon:(0,j.jsx)(d,{}),dropdown:{getItems:()=>new Promise(t=>{setTimeout(()=>t([{value:`open`,label:`Открыть ${e.task}`},{value:`assign`,label:`Назначить ${e.developer}`}]),1e3)}),...c(`Async`,e)}})})},{key:`asyncError`,name:`Async: ошибка`,width:120,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,justifyContent:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.IconButton,{icon:(0,j.jsx)(d,{}),dropdown:{getItems:()=>new Promise((t,n)=>{let r=a.current[e.id]??0;a.current[e.id]=r+1,setTimeout(()=>{r===0?n(Error(`Сервер недоступен`)):t(P)},800)}),renderError:({error:e,retry:t})=>(0,j.jsxs)(`div`,{style:{padding:12,width:220},children:[(0,j.jsx)(`div`,{style:{marginBottom:8},children:e.message}),(0,j.jsx)(u,{size:`s`,view:`secondary`,text:`Повторить`,onClick:t})]}),...c(`Async-ошибка`,e)}})})},{key:`keepOpen`,name:`closeOnSelect: false`,width:170,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.Button,{view:`secondary`,dropdown:{items:P,closeOnSelect:!1,...c(`Без закрытия`,e)},children:`Несколько`})})},{key:`noOutside`,name:`Без клика мимо и Esc`,width:180,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.Button,{view:`secondary`,dropdown:{items:P,closeOnOutsideClick:!1,closeOnEsc:!1,placement:`top`,...c(`Только toggle`,e)},children:`Только toggle`})})},{key:`popover`,name:`Поповер рядом`,width:140,renderCell:({row:e,theme:t})=>(0,j.jsx)(x.Container,{direction:`row`,alignItems:`center`,padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},children:(0,j.jsx)(x.Button,{view:`secondary`,popover:{content:(0,j.jsxs)(`div`,{style:{width:180},children:[`Поповер строки `,e.id]}),onOpen:()=>s(`Поповер #${e.id}: открыт`),onClose:()=>s(`Поповер #${e.id}: закрыт`)},children:`Поповер`})})},{key:`developer`,name:`Developer`,width:140}],[c,e,t,s]);return(0,j.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,j.jsx)(b,{tableConfig:{containerStyle:{height:420},fullScreenEnabled:!0,rowSize:{showInControl:!0,default:`big`}},columnConfig:l,rows:n}),(0,j.jsxs)(`div`,{style:{fontFamily:`monospace`,fontSize:12},children:[(0,j.jsx)(`div`,{children:`Журнал (последние 10):`}),r.length===0?(0,j.jsx)(`div`,{children:`пусто`}):r.map(e=>(0,j.jsx)(`div`,{children:e.text},e.id))]})]})}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{m(),_(),s(),c(),o(),y(),v(),p(),A=t(r(),1),j=i(),M={title:`Локальные компоненты/TableCanvas/Dropdown`,component:b,parameters:{docs:{}},tags:[`!autodocs`]},N=[0,1,2].map(e=>({value:`__skeleton_${e}`,label:``,disabled:!0})),P=[{value:`open`,label:`Открыть`},{value:`copy`,label:`Копировать ссылку`},{value:`delete`,label:`Удалить`}],F=[{value:`open`,label:`Открыть`},{value:`move`,label:`Переместить в...`,items:[{value:`backlog`,label:`Бэклог`},{value:`sprint`,label:`Спринт`},{value:`archive`,label:`Архив`}]},{value:`assign`,label:`Назначить`,dividerAfter:!0},{value:`delete`,label:`Удалить`,disabled:!0}],I=`
${h(`packages/storybook/src/stories/TableCanvas/TableCanvas.Dropdown/TableCanvasDropdown.stories.tsx`,`createRows`)}

type Row = ReturnType<typeof createRows>[number];
`,L=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconDotsVerticalCenteredOutline } from '@daisforge/ui/icons';
import React, { useMemo, useState } from 'react';
${I}
${h(`packages/storybook/src/stories/TableCanvas/TableCanvas.Dropdown/TableCanvasDropdown.stories.tsx`,`ExampleNodeDropdown`)}
`,R=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useState } from 'react';
${I}
${h(`packages/storybook/src/stories/TableCanvas/TableCanvas.Dropdown/TableCanvasDropdown.stories.tsx`,`ExampleClickAndHoverDropdown`)}
`,z=`
import { Button } from '@daisforge/ui/components/Button';
import { LineSkeleton, RectSkeleton } from '@daisforge/ui/components/Skeleton';
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconDotsVerticalCenteredOutline } from '@daisforge/ui/icons';
import React, { useCallback, useMemo, useRef, useState } from 'react';
${I}
const SKELETON_ITEMS = [0, 1, 2].map((i) => ({
  value: \`__skeleton_\${i}\`,
  label: '',
  disabled: true,
}));

${h(`packages/storybook/src/stories/TableCanvas/TableCanvas.Dropdown/TableCanvasDropdown.stories.tsx`,`SkeletonRow`)}

${h(`packages/storybook/src/stories/TableCanvas/TableCanvas.Dropdown/TableCanvasDropdown.stories.tsx`,`ExampleAsyncDropdown`)}
`,B=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconSettingsOutline } from '@daisforge/ui/icons';
import React, { useMemo, useState } from 'react';
${I}
${h(`packages/storybook/src/stories/TableCanvas/TableCanvas.Dropdown/TableCanvasDropdown.stories.tsx`,`ExampleGlobalDefaults`)}
`,V={name:`dropdown на Canvas-элементе`,...g({previewSource:`shown`,code:L}),render:w},H={name:`Клик и наведение (trigger)`,...g({previewSource:`shown`,code:R}),render:T},U={name:`Асинхронная подгрузка пунктов (успех)`,...g({previewSource:`shown`,code:z}),render:()=>(0,j.jsx)(D,{shouldFail:!1})},W={name:`Асинхронная подгрузка пунктов (ошибка и повтор)`,...g({previewSource:`hidden`,code:z}),parameters:{screenshot:{skip:!0,skipReason:`Тот же пример, что «успех», отдельный эталон не нужен`}},render:()=>(0,j.jsx)(D,{shouldFail:!0})},G={name:`Дефолты в tableConfig.dropdown`,...g({previewSource:`shown`,code:B}),render:O},K={args:{listWidth:`220px`,longLabel:!1},argTypes:{listWidth:{name:`Ширина меню «Вложенные»`,options:[`220px`,`600px`,`96px`,`20rem`],mapping:{"220px":220,"600px":600},control:{type:`select`,labels:{"220px":`220 (число)`,"600px":`600 (число)`}}},longLabel:{name:`Длинная подпись в меню «Клик»`,control:`boolean`}},name:`Все варианты (стенд)`,parameters:{docs:{disable:!0},screenshot:{skip:!0,skipReason:`Стенд для ручной проверки всех вариантов, не для снимков`}},render:k},q=[`NodeDropdownStory`,`ClickAndHoverStory`,`AsyncSuccessStory`,`AsyncErrorStory`,`GlobalDefaultsStory`,`AllVariantsStory`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'dropdown на Canvas-элементе',
  ...storySourceDoc({
    previewSource: 'shown',
    code: nodeDropdownPreCode
  }),
  render: ExampleNodeDropdown
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Клик и наведение (trigger)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: clickAndHoverPreCode
  }),
  render: ExampleClickAndHoverDropdown
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Асинхронная подгрузка пунктов (успех)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: asyncPreCode
  }),
  render: () => <ExampleAsyncDropdown shouldFail={false} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Асинхронная подгрузка пунктов (ошибка и повтор)',
  ...storySourceDoc({
    previewSource: 'hidden',
    code: asyncPreCode
  }),
  parameters: {
    screenshot: {
      skip: true,
      skipReason: 'Тот же пример, что «успех», отдельный эталон не нужен'
    }
  },
  render: () => <ExampleAsyncDropdown shouldFail />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Дефолты в tableConfig.dropdown',
  ...storySourceDoc({
    previewSource: 'shown',
    code: globalDefaultsPreCode
  }),
  render: ExampleGlobalDefaults
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    listWidth: '220px',
    longLabel: false
  },
  argTypes: {
    listWidth: {
      name: 'Ширина меню «Вложенные»',
      options: ['220px', '600px', '96px', '20rem'],
      mapping: {
        '220px': 220,
        '600px': 600
      },
      control: {
        type: 'select',
        labels: {
          '220px': '220 (число)',
          '600px': '600 (число)'
        }
      }
    },
    longLabel: {
      name: 'Длинная подпись в меню «Клик»',
      control: 'boolean'
    }
  },
  name: 'Все варианты (стенд)',
  parameters: {
    docs: {
      disable: true
    },
    screenshot: {
      skip: true,
      skipReason: 'Стенд для ручной проверки всех вариантов, не для снимков'
    }
  },
  render: ExampleAllVariants
}`,...K.parameters?.docs?.source}}}})))()}export{J as n,S as t};