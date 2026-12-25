import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Vd as a}from"./@salutejs/plasma-icons-B3K4ecrE.js";import{n as o}from"./icons-D_w98XEK.js";import{i as s,n as c,r as l,t as u}from"./TableCanvas-I028nAWf.js";import{n as d,t as f}from"./getFuncAsString-VkqYB8R3.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";var h=n({Default:()=>w,__namedExportsOrder:()=>T,default:()=>S});function g(e){let{disabled:t}=e,n=(0,_.useMemo)(()=>b.map(e=>({key:e,name:e,width:80,renderCell:({row:n})=>(0,v.jsx)(u.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,v.jsx)(u.EmbedIconButton,{icon:(0,v.jsx)(a,{}),view:n.view,buttonSize:e,disabled:t})})})),[t]);return(0,v.jsx)(l,{tableConfig:{containerStyle:{height:`800px`},rowHeight:80},columnConfig:n,rows:x})}var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{d(),m(),c(),s(),o(),_=t(r(),1),v=i(),y=[`default`,`accent`,`secondary`,`clear`,`success`,`warning`,`critical`,`dark`,`black`,`white`],b=[`xs`,`s`,`m`,`l`],x=y.map(e=>({id:e,view:e})),S={title:`Organisms/TableCanvas/CanvasElements/CanvasEmbedIconButton`,tags:[`!autodocs`]},C=`
import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { IconSearch } from '@daisforge/ui/icons';

${f(`packages/storybook/src/stories/TableCanvas/CanvasElements/CanvasEmbedIconButton/CanvasEmbedIconButton.stories.tsx`,`Example`)}
`,w={...p({code:C,previewSource:`shown`}),args:{disabled:!1},argTypes:{disabled:{control:`boolean`}},render:g},T=[`Default`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,h as t};