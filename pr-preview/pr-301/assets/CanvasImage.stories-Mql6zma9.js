import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{i,n as a,r as o,t as s}from"./TableCanvas-Iz66_hBx.js";import{n as c,t as l}from"./getFuncAsString-VkqYB8R3.js";import{n as u,t as d}from"./storySourceDoc-CZAtbknf.js";var f;function p(){return(p=e((()=>{f=`/dais-ui/pr-preview/pr-301/assets/wide-Cc21x1_y.png`})))()}var m=t({Fits:()=>y,__namedExportsOrder:()=>b,default:()=>_});function h(){let e=[{id:0,image:`Горы`,src:f}],t=[`cover`,`contain`,`fill`].map(e=>({key:e,name:e,width:170,copyData:e=>e.image,renderCell:({row:t,theme:n})=>(0,g.jsx)(s.Container,{padding:8,children:(0,g.jsxs)(s.Container,{position:`relative`,style:{width:88,height:88},tooltip:`${t.image}: ${e}`,children:[(0,g.jsx)(s.Image,{src:t.src,fit:e,style:{width:88,height:88}}),(0,g.jsx)(s.Rect,{position:`absolute`,left:0,top:0,style:{width:88,height:88},borderColor:n.tokens.outlineAccent,borderWidth:1,zIndex:1})]})})}));return(0,g.jsx)(o,{rows:e,columnConfig:t,tableConfig:{rowHeight:104,containerStyle:{height:`160px`}}})}var g,_,v,y,b;function x(){return(x=e((()=>{c(),d(),a(),i(),n(),p(),g=r(),_={title:`Organisms/TableCanvas/CanvasElements/CanvasImage`,tags:[`!autodocs`]},v=`
import React from 'react';
import { Canvas, TableCanvas, type ColumnConfig, type ImageFit } from '@daisforge/ui/components/TableCanvas';
import wideImage from '../CanvasAvatar/images/wide.png';

${l(`packages/storybook/src/stories/TableCanvas/CanvasElements/CanvasImage/CanvasImage.stories.tsx`,`ImageFitsExample`)}
`,y={name:`Режимы вписывания`,...u({code:v,type:`code`,previewSource:`hidden`}),render:h},b=[`Fits`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Режимы вписывания',
  ...storySourceDoc({
    code: exampleCode,
    type: 'code',
    previewSource: 'hidden'
  }),
  render: ImageFitsExample
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,m as t};