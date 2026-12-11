import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./getFuncAsString-Rye0TSNA.js";import{n as o,t as s}from"./storySourceDoc-CZAtbknf.js";import{i as c,n as l,r as u,t as d}from"./TableCanvas-Dresk5aN.js";import{i as f,n as p}from"./avatarFixtures-VgwnMHEB.js";var m=t({ContentAndSizes:()=>y,__namedExportsOrder:()=>b,default:()=>_});function h(){let e=[`s`,`m`,`l`,`xxl`].map((e,t)=>({id:t,size:e})),t=[{key:`size`,name:`Размер`,width:110,renderCell:({row:e})=>(0,g.jsx)(d.Text,{children:e.size})},...[{key:`photo`,name:`Фото`,url:p[0]?.url},{key:`initials`,name:`Инициалы`},{key:`custom`,name:`customText`,customText:`AI`,url:p[0]?.url},{key:`broken`,name:`Ошибка первой загрузки`,url:`/canvas-images/missing.png`}].map(({key:e,name:t,...n})=>({key:e,name:t,width:150,copyData:`Анна Иванова`,renderCell:({row:e})=>(0,g.jsx)(d.Container,{padding:8,children:(0,g.jsx)(d.Avatar,{name:`Анна Иванова`,size:e.size,...n,tooltip:`Анна Иванова`})})}))];return(0,g.jsx)(u,{rows:e,columnConfig:t,tableConfig:{rowHeight:104,containerStyle:{height:`490px`}}})}var g,_,v,y,b;function x(){return(x=e((()=>{i(),s(),l(),c(),n(),f(),g=r(),_={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasAvatar`,tags:[`!autodocs`],parameters:{screenshot:{allowedResourceErrors:[`/canvas-images/missing.png`]}}},v=`
import React from 'react';
import { Canvas, TableCanvas, type ColumnConfig, type AvatarSize } from '@daisforge/ui/components/TableCanvas';
import { avatarItems } from './avatarFixtures';

${a(`packages/storybook/src/stories/TableCanvas/CanvasElements/CanvasAvatar/CanvasAvatar.stories.tsx`,`AvatarContentAndSizesExample`)}
`,y={name:`Содержимое и размеры`,...o({code:v,type:`code`,previewSource:`hidden`}),render:h},b=[`ContentAndSizes`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Содержимое и размеры',
  ...storySourceDoc({
    code: exampleCode,
    type: 'code',
    previewSource: 'hidden'
  }),
  render: AvatarContentAndSizesExample
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,m as t};