import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{n as i,t as a}from"./getFuncAsString-Rye0TSNA.js";import{n as o,t as s}from"./storySourceDoc-CZAtbknf.js";import{i as c,n as l,r as u,t as d}from"./TableCanvas-Drg_crZy.js";var f;function p(){return(p=e((()=>{f=`/dais-ui/pr-preview/pr-263/assets/wide-Cc21x1_y.png`})))()}var m=t({Fits:()=>y,__namedExportsOrder:()=>b,default:()=>_});function h(){let e=[{id:0,image:`Горы`,src:f}],t=[`cover`,`contain`,`fill`].map(e=>({key:e,name:e,width:170,copyData:e=>e.image,renderCell:({row:t,theme:n})=>(0,g.jsx)(d.Container,{padding:8,children:(0,g.jsxs)(d.Container,{position:`relative`,style:{width:88,height:88},tooltip:`${t.image}: ${e}`,children:[(0,g.jsx)(d.Image,{src:t.src,fit:e,style:{width:88,height:88}}),(0,g.jsx)(d.Rect,{position:`absolute`,left:0,top:0,style:{width:88,height:88},borderColor:n.tokens.outlineAccent,borderWidth:1,zIndex:1})]})})}));return(0,g.jsx)(u,{rows:e,columnConfig:t,tableConfig:{rowHeight:104,containerStyle:{height:`160px`}}})}var g,_,v,y,b;function x(){return(x=e((()=>{i(),s(),l(),c(),n(),p(),g=r(),_={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasImage`,tags:[`!autodocs`]},v=`
import React from 'react';
import { Canvas, TableCanvas, type ColumnConfig, type ImageFit } from '@daisforge/ui/components/TableCanvas';
import wideImage from '../CanvasAvatar/images/wide.png';

${a(`packages/storybook/src/stories/TableCanvas/CanvasElements/CanvasImage/CanvasImage.stories.tsx`,`ImageFitsExample`)}
`,y={name:`Режимы вписывания`,...o({code:v,type:`code`,previewSource:`hidden`}),render:h},b=[`Fits`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Режимы вписывания',
  ...storySourceDoc({
    code: exampleCode,
    type: 'code',
    previewSource: 'hidden'
  }),
  render: ImageFitsExample
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,m as t};