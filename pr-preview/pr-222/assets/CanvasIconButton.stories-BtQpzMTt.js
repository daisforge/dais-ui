import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Vd as a}from"./@salutejs/plasma-icons-Cfd541fI.js";import{n as o}from"./icons-DWX4duZ3.js";import{n as s,t as c}from"./getFuncAsString-B0MDlWPR.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{i as d,n as f,r as p,t as m}from"./TableCanvas-RDaTgdsf.js";var h=n({Default:()=>T,Interaction:()=>O,__namedExportsOrder:()=>k,default:()=>C});function g(e){let{disabled:t}=e,n=(0,v.useMemo)(()=>x.map(e=>({key:e,name:e,width:80,renderCell:({row:n})=>(0,y.jsx)(m.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,y.jsx)(m.IconButton,{icon:(0,y.jsx)(a,{}),view:n.view,buttonSize:e,disabled:t})})})),[t]);return(0,y.jsx)(p,{tableConfig:{containerStyle:{height:`800px`},rowHeight:80},columnConfig:n,rows:S})}function _(){let[e,t]=(0,v.useState)([]),n=e=>t(t=>[e,...t].slice(0,5)),r=(0,v.useMemo)(()=>[{key:`task`,name:`Задача`,width:120},{key:`normal`,name:`Без interaction`,width:150,renderCell:({row:e})=>(0,y.jsx)(m.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,y.jsx)(m.IconButton,{icon:(0,y.jsx)(a,{}),view:`clear`,buttonSize:`xs`,onClick:()=>n(`кнопка без interaction, строка ${e.id}`)})})},{key:`keep`,name:`С interaction`,width:150,renderCell:({row:e})=>(0,y.jsx)(m.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,y.jsx)(m.IconButton,{icon:(0,y.jsx)(a,{}),view:`clear`,buttonSize:`xs`,interaction:{selection:`keep`,cellClick:`stop`},onClick:()=>n(`кнопка с interaction, строка ${e.id}`)})})}],[]);return(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`p`,{style:{minHeight:100,fontSize:13,marginBottom:8},children:e.length===0?`событий пока нет`:e.map((e,t)=>(0,y.jsx)(`span`,{style:{display:`block`},children:e},t))}),(0,y.jsx)(p,{tableConfig:{containerStyle:{height:`400px`},onCellClicked:([e,t])=>n(`onCellClicked: колонка ${e}, строка ${t+1}`)},columnConfig:r,rows:E})]})}var v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{s(),u(),f(),d(),o(),v=t(r(),1),y=i(),b=[`default`,`accent`,`secondary`,`clear`,`success`,`warning`,`critical`,`dark`,`black`,`white`],x=[`xs`,`s`,`m`,`l`],S=b.map(e=>({id:e,view:e})),C={title:`Локальные компоненты/TableCanvas/CanvasElements/CanvasIconButton`,tags:[`!autodocs`]},w=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconSearch } from '@daisforge/ui/icons';

${c(`packages/storybook/src/stories/TableCanvas/CanvasElements/CanvasIconButton/CanvasIconButton.stories.tsx`,`Example`)}
`,T={...l({code:w,previewSource:`shown`}),args:{disabled:!1},argTypes:{disabled:{control:`boolean`}},render:g},E=Array.from({length:8},(e,t)=>({id:t+1,task:`Задача ${t+1}`})),D=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconSearch } from '@daisforge/ui/icons';

${c(`packages/storybook/src/stories/TableCanvas/CanvasElements/CanvasIconButton/CanvasIconButton.stories.tsx`,`InteractionExample`)}
`,O={name:`Клик без выделения ячейки (interaction)`,...l({code:D,previewSource:`shown`}),render:()=>(0,y.jsx)(_,{})},k=[`Default`,`Interaction`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code,
    previewSource: 'shown'
  }),
  args: {
    disabled: false
  },
  argTypes: {
    disabled: {
      control: 'boolean'
    }
  },
  render: Example
}`,...T.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Клик без выделения ячейки (interaction)',
  ...storySourceDoc({
    code: interactionCode,
    previewSource: 'shown'
  }),
  render: () => <InteractionExample />
}`,...O.parameters?.docs?.source},description:{story:"`interaction` у кнопки в ячейке: клик по ней не переносит выделение и не доходит до\n`onCellClicked`, как у шеврона дерева или действия в строке.",...O.parameters?.docs?.description}}}})))()}export{A as n,h as t};