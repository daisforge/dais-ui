import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./getFuncAsString-Rye0TSNA.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{i as d,n as f,r as p,t as m}from"./TableCanvas-Dresk5aN.js";var h=n({RegionModeStory:()=>C,__namedExportsOrder:()=>w,default:()=>b});function g(e){let{indexForStart:t=0,countOfNewRows:n=200,timeout:r=1e3}=e??{};return new Promise(e=>{let i=o(t,n);setTimeout(()=>e(i),r)})}function _(){let[e,t]=(0,v.useState)(()=>o(0,50)),[n,r]=(0,v.useState)(!1),i=(0,v.useCallback)(async e=>{if(n)return;r(!0);let i=await g({indexForStart:e.length,countOfNewRows:50,timeout:2e3});t(e=>[...e,...i]),r(!1)},[n]);return(0,y.jsx)(p,{tableConfig:{containerStyle:{height:700},infinityScroll:{rowThreshold:5,onTrigger:i,isLoading:n,hasMore:e.length<6e3}},columnConfig:x,rows:e})}var v,y,b,x,S,C,w;function T(){return(T=e((()=>{a(),s(),u(),f(),d(),v=t(r(),1),y=i(),b={title:`Локальные компоненты/TableCanvas/InfinityScroll`,component:p,parameters:{docs:{},screenshot:{skip:!0,skipReason:`Пробел покрытия: для асинхронной пагинации пока нет ожидания завершения и проверок в play`}},tags:[`!autodocs`]},x=[{key:`id`,name:`ID`},{key:`task`,name:`Title`,renderCell:({row:e})=>(0,y.jsx)(m.Text,{children:e.task??`—`})},{key:`priority`,name:`Priority`,renderCell:({row:e})=>(0,y.jsx)(m.Text,{children:e.priority??`—`})},{key:`issueType`,name:`Issue Type`,renderCell:({row:e})=>(0,y.jsx)(m.Text,{children:e.issueType??`—`})},{key:`developer`,name:`Developer`,renderCell:({row:e})=>(0,y.jsx)(m.Text,{children:e.developer??`—`})}],S=`
import { createRows, type Row } from '@df-storybook/data/tableData';
import { Canvas, ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React, { useCallback, useState } from 'react';

${c(`packages/storybook/src/stories/TableCanvas/TableCanvas.InfinityScroll/TableCanvasInfinityScroll.stories.tsx`,`ExampleRegionMode`)}
`,C={name:`Region Mode (default)`,...l({previewSource:`shown`,code:S}),render:_},w=[`RegionModeStory`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Region Mode (default)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: regionModePreCode
  }),
  render: ExampleRegionMode
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,h as t};