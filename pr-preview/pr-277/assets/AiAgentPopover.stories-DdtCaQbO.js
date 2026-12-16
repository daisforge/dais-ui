import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{da as i,ga as a,ja as o,ua as s,wa as c}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{di as l,ui as u}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as d,t as f}from"./getFuncAsString-Rye0TSNA.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";import{n as h,t as g}from"./AiAgentPopover-na-l7Cr0.js";var _=t({Resizable:()=>S,Uncontrolled:()=>C,__namedExportsOrder:()=>w,default:()=>b});function v({onClose:e}){return(0,y.jsxs)(`div`,{style:{minWidth:`224px`,display:`flex`,flexDirection:`column`,height:`100%`},children:[(0,y.jsx)(c,{children:`AI Assistant`}),(0,y.jsx)(a,{style:{margin:`8px 0`,color:u.textSecondary},children:`Пример содержимого AI-ассистента`}),(0,y.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,width:`100%`,marginTop:`auto`},children:[(0,y.jsx)(s,{size:`s`,view:`secondary`,onClick:e,style:{flexGrow:1},children:`Отмена`}),(0,y.jsx)(s,{size:`s`,view:`accent`,style:{flexGrow:1},children:`Применить`})]})]})}var y,b,x,S,C,w;function T(){return(T=e((()=>{d(),m(),h(),i(),o(),l(),n(),y=r(),b={title:`Локальные компоненты/AiAgentPopover`,component:g,tags:[`!autodocs`],parameters:{layout:`fullscreen`}},x=`
import { AiAgentPopover } from '@daisforge/ui';

${f(`packages/storybook/src/stories/AiAgentPopover/AiAgentPopover.stories.tsx`,`PopoverContent`)}

`,S={name:`Resizable`,...p({preCode:x,previewSource:`shown`}),render(){return(0,y.jsx)(`div`,{style:{height:`100vh`},children:(0,y.jsx)(g,{draggable:!0,defaultPosition:`bottom-right`,dragBoundary:{bottom:10,top:10,left:10,right:10},resizable:()=>({minWidth:250}),onResizeStart:()=>{console.debug(`resize start`)},onResizeEnd:()=>{console.debug(`resize end`)},useStorage:!0,targetDataAttributes:{"data-testid":`aiAgentPopover`},children:(0,y.jsx)(v,{onClose:()=>alert(`close`)})})})}},C={name:`Example`,...p({preCode:x,previewSource:`shown`}),render(){return(0,y.jsx)(`div`,{style:{height:`100vh`},children:(0,y.jsx)(g,{draggable:!0,defaultPosition:`bottom-right`,dragBoundary:{bottom:10,top:10,left:10,right:10},onPositionChange:e=>{console.debug(`pos`,e)},useStorage:!0,targetDataAttributes:{"data-testid":`aiAgentPopover`},children:(0,y.jsx)(v,{onClose:()=>alert(`close`)})})})}},w=[`Resizable`,`Uncontrolled`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Resizable',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render() {
    return <div style={{
      height: '100vh'
    }}>
        <AiAgentPopover draggable defaultPosition="bottom-right" dragBoundary={{
        bottom: 10,
        top: 10,
        left: 10,
        right: 10
      }} resizable={() => ({
        minWidth: 250
      })} onResizeStart={() => {
        // eslint-disable-next-line no-console
        console.debug('resize start');
      }} onResizeEnd={() => {
        // eslint-disable-next-line no-console
        console.debug('resize end');
      }} useStorage targetDataAttributes={{
        'data-testid': 'aiAgentPopover'
      }}>
          <PopoverContent onClose={() => alert('close')} />
        </AiAgentPopover>
      </div>;
  }
}`,...S.parameters?.docs?.source},description:{story:`Пример с поддержкой ресайза контента popover.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Example',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render() {
    return <div style={{
      height: '100vh'
    }}>
        <AiAgentPopover draggable defaultPosition="bottom-right" dragBoundary={{
        bottom: 10,
        top: 10,
        left: 10,
        right: 10
      }} onPositionChange={pos => {
        // eslint-disable-next-line no-console
        console.debug('pos', pos);
      }} useStorage targetDataAttributes={{
        'data-testid': 'aiAgentPopover'
      }}>
          <PopoverContent onClose={() => alert('close')} />
        </AiAgentPopover>
      </div>;
  }
}`,...C.parameters?.docs?.source},description:{story:`Состояние открытия управляется внутри компонента.`,...C.parameters?.docs?.description}}}})))()}export{T as n,_ as t};