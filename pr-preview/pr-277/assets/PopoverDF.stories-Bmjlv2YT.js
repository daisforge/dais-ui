import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{_i as a,da as o,gi as s,ua as c}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{f as l,o as u}from"./constants-hzZtYMlZ.js";import{di as d,ui as f}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as p,t as m}from"./getFuncAsString-Rye0TSNA.js";import{n as h,t as g}from"./storySourceDoc-CZAtbknf.js";import{n as _,t as v}from"./PopoverDF-Cpavyf4z.js";var y=n({CustomTarget:()=>Y,Playground:()=>J,Simple:()=>q,__namedExportsOrder:()=>X,default:()=>V});function b({children:e}){return(0,j.jsx)(`div`,{style:H,children:e})}function x(){return(0,j.jsx)(`div`,{style:U,children:`PopoverDF.Header / bottomBlock`})}function S(){return(0,j.jsx)(`div`,{style:W,children:`PopoverDF.Body`})}function C({size:e=`m`}){let t=M[e];return(0,j.jsxs)(s,{mainAxisGap:l.x2,children:[(0,j.jsx)(c,{size:t,view:`secondary`,children:`Label`}),(0,j.jsx)(c,{size:t,view:`accent`,children:`Label`})]})}function w({size:e=`m`}){return(0,j.jsx)(`div`,{style:{width:`100%`,display:`flex`,justifyContent:`flex-end`},children:(0,j.jsx)(C,{size:e})})}function T({size:e=`m`,placement:t=`bottom`,trigger:n=`click`,defaultOpened:r=!1,hasTail:i=!0,flip:a=!1,shift:o=!1,offset:s=8,outsideClick:l=!0,delayOpen:u=0,delayClose:d=0,showCloseButton:f=!0,withHeaderSlot:p=!0,withBody:m=!0,withFooter:h=!0,resizable:g,resizableDisabled:_=!1,resizableDirections:y,resizableHiddenIcons:b,resizableDefaultSize:C,resizableMinWidth:T,resizableMinHeight:E,resizableMaxWidth:D,resizableMaxHeight:O,resizableIconSize:k}){let A=(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(v.Header,{title:`Title`,description:`Description`,showCloseButton:f,bottomBlock:p?(0,j.jsx)(x,{}):void 0}),m&&(0,j.jsx)(v.Body,{children:(0,j.jsx)(S,{})}),h&&(0,j.jsx)(v.Footer,{children:(0,j.jsx)(w,{size:e})})]});return(0,j.jsx)(v,{target:(0,j.jsx)(c,{children:`Открыть PopoverDF`}),placement:t,trigger:n,defaultOpened:r,flip:a,shift:o,offset:s,outsideClick:l,delayOpen:u,delayClose:d,size:e,hasTail:i,resizable:g?{disabled:_,directions:y,hiddenIcons:b,defaultSize:C,minWidth:T,minHeight:E,maxWidth:D,maxHeight:O,iconSize:k}:void 0,style:g?void 0:{width:`320px`},children:A})}function E(e){return(0,j.jsx)(b,{children:e})}function D(){let[e,t]=(0,A.useState)(!1);return(0,j.jsxs)(v,{target:(0,j.jsx)(c,{onClick:()=>t(!0),children:`Открыть PopoverDF`}),opened:e,onToggle:t,placement:`bottom-start`,offset:8,size:`m`,style:{width:`320px`},children:[(0,j.jsx)(v.Header,{title:`Title`,description:`Description`}),(0,j.jsx)(v.Body,{children:(0,j.jsx)(S,{})}),(0,j.jsx)(v.Footer,{children:(0,j.jsx)(w,{})})]})}function O({children:e,...t},n){return(0,j.jsx)(`button`,{ref:n,type:`button`,...t,children:e})}function k(){let[e,t]=(0,A.useState)(!1);return(0,j.jsx)(v,{target:(0,j.jsx)(G,{children:`Открыть PopoverDF`}),opened:e,onToggle:t,placement:`bottom`,hasTail:!0,flip:!0,shift:!0,offset:8,children:(0,j.jsx)(v.Body,{children:`Контент всплывающего окна.`})})}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{p(),g(),o(),a(),_(),u(),d(),A=t(r(),1),j=i(),M={m:`xs`,s:`xxs`},N=[`top`,`top-start`,`top-end`,`right`,`right-start`,`right-end`,`bottom`,`bottom-start`,`bottom-end`,`left`,`left-start`,`left-end`],P=[`top`,`top-right`,`right`,`bottom-right`,`bottom`,`bottom-left`,`left`,`top-left`],F=[`top-left`,`top-right`,`bottom-left`,`bottom-right`],I={control:!1,table:{disable:!0}},L={size:I,target:I,placement:I,trigger:I,defaultOpened:I,opened:I,onToggle:I,hasTail:I,flip:I,shift:I,offset:I,outsideClick:I,delayOpen:I,delayClose:I,showCloseButton:I,withHeaderSlot:I,withBody:I,withFooter:I,resizable:I,resizableDisabled:I,resizableDirections:I,resizableHiddenIcons:I,resizableDefaultSize:I,resizableMinWidth:I,resizableMinHeight:I,resizableMaxWidth:I,resizableMaxHeight:I,resizableIconSize:I},R=`import { useState } from 'react';
import { Button, Flow, PopoverDF } from '@daisforge/ui';

// Контент футера — обычные кнопки, которые вы кладёте в PopoverDF.Footer
function FooterActions() {
  return (
    <Flow mainAxisGap={8}>
      <Button size="xs" view="secondary">
        Отмена
      </Button>
      <Button size="xs" view="accent">
        Применить
      </Button>
    </Flow>
  );
}
`,z=`${R}
function Example() {
  const [opened, setOpened] = useState(false);

  return (
    <PopoverDF
      target={
        <Button onClick={() => setOpened(true)}>Открыть PopoverDF</Button>
      }
      opened={opened}
      onToggle={setOpened}
      placement="bottom-start"
      offset={8}
      size="m"
      style={{ width: '320px' }}
    >
      <PopoverDF.Header title="Title" description="Description" />
      <PopoverDF.Body>Контент поповера</PopoverDF.Body>
      <PopoverDF.Footer>
        <FooterActions />
      </PopoverDF.Footer>
    </PopoverDF>
  );
}`,B=`${R}
function Example() {
  const [opened, setOpened] = useState(false);

  return (
    <PopoverDF
      target={
        <Button onClick={() => setOpened(true)}>Открыть PopoverDF</Button>
      }
      opened={opened}
      onToggle={setOpened}
      placement="bottom"
      trigger="click"
      size="m"
      hasTail
      offset={8}
      resizable={{
        defaultSize: { width: 320, height: 180 },
        minWidth: 240,
        minHeight: 120,
        iconSize: 's',
      }}
    >
      <PopoverDF.Header
        title="Title"
        description="Description"
        showCloseButton
      />
      <PopoverDF.Body>Контент поповера</PopoverDF.Body>
      <PopoverDF.Footer>
        <FooterActions />
      </PopoverDF.Footer>
    </PopoverDF>
  );
}`,V={title:`Локальные компоненты/PopoverDF`,component:v,tags:[`!autodocs`],parameters:{layout:`fullscreen`},argTypes:{size:{options:[`m`,`s`],control:{type:`inline-radio`}},target:{control:!1,table:{disable:!0}},placement:{options:N,control:{type:`select`}},trigger:{options:[`click`,`hover`,`focus`],control:{type:`select`}},defaultOpened:{control:`boolean`},hasTail:{control:`boolean`},flip:{control:`boolean`},shift:{control:`boolean`},offset:{control:`number`},outsideClick:{control:`boolean`},delayOpen:{control:`number`},delayClose:{control:`number`},showCloseButton:{control:`boolean`},withHeaderSlot:{control:`boolean`},withBody:{control:`boolean`},withFooter:{control:`boolean`},resizable:{control:`boolean`},resizableDisabled:{control:`boolean`},resizableDirections:{control:`check`,options:P},resizableHiddenIcons:{control:`check`,options:F},resizableDefaultSize:{control:`object`},resizableMinWidth:{control:`number`},resizableMinHeight:{control:`number`},resizableMaxWidth:{control:`number`},resizableMaxHeight:{control:`number`},resizableIconSize:{options:[`xs`,`s`,`m`],control:{type:`select`}}},args:{size:`m`,placement:`bottom`,trigger:`click`,defaultOpened:!1,hasTail:!0,flip:!1,shift:!1,offset:8,outsideClick:!0,delayOpen:0,delayClose:0,showCloseButton:!0,withHeaderSlot:!0,withBody:!0,withFooter:!0,resizable:!1,resizableDisabled:!1,resizableDirections:void 0,resizableHiddenIcons:void 0,resizableDefaultSize:{width:320,height:180},resizableMinWidth:240,resizableMinHeight:120,resizableIconSize:`s`}},H={minHeight:`400px`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:l.x16,backgroundColor:f.backgroundPrimary},U={minHeight:`56px`,border:`1px solid ${f.outlineAccent}`,background:f.surfaceAccentMinor,display:`flex`,alignItems:`center`,color:f.surfaceInfo,padding:`12px`},W={minHeight:`56px`,border:`1px solid ${f.outlineAccent}`,background:f.surfaceAccentMinor,display:`flex`,alignItems:`center`,justifyContent:`center`,color:f.surfaceInfo,padding:`12px`},G=(0,A.forwardRef)(O),K=`import { forwardRef, useState } from 'react';
import type { ButtonHTMLAttributes, ForwardedRef } from 'react';

import { PopoverDF } from '@daisforge/ui';

const PopoverTarget = forwardRef(PopoverTargetRender);

${m(`packages/storybook/src/stories/PopoverDF/PopoverDF.stories.tsx`,`PopoverTargetRender`)}
${m(`packages/storybook/src/stories/PopoverDF/PopoverDF.stories.tsx`,`PopoverDFCustomTargetExample`)}`,q={name:`Simple`,argTypes:L,args:{},parameters:{controls:{disable:!0,exclude:/.*/},docs:{controls:{exclude:/.*/}}},...h({code:z,previewSource:`shown`}),render:()=>E((0,j.jsx)(D,{}))},J={name:`Playground`,...h({code:B,previewSource:`shown`}),render:e=>E((0,j.jsx)(T,{...e}))},Y={name:`Кастомный target`,...h({code:K,previewSource:`shown`}),render:()=>E((0,j.jsx)(k,{}))},X=[`Simple`,`Playground`,`CustomTarget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Simple',
  argTypes: simpleArgTypes,
  args: {},
  parameters: {
    controls: {
      disable: true,
      exclude: /.*/
    },
    docs: {
      controls: {
        exclude: /.*/
      }
    }
  },
  ...storySourceDoc({
    code: simpleCode,
    previewSource: 'shown'
  }),
  render: () => renderInStage(<PopoverDFSimpleExample />)
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  ...storySourceDoc({
    code: playgroundCode,
    previewSource: 'shown'
  }),
  render: args => renderInStage(<PopoverDFPlaygroundExample {...args} />)
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Кастомный target',
  ...storySourceDoc({
    code: customTargetCode,
    previewSource: 'shown'
  }),
  render: () => renderInStage(<PopoverDFCustomTargetExample />)
}`,...Y.parameters?.docs?.source}}}})))()}export{Z as n,y as t};