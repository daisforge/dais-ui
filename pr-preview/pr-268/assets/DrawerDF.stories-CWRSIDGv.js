import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Aa as a,_n as o,aa as s,bn as c,gn as l,ia as u,ka as d,xn as f}from"./@salutejs/sdds-finai-DLjyO-Pz.js";import{f as p,o as m}from"./constants-BE2HiUrz.js";import{n as h,t as g}from"./getFuncAsString-Rye0TSNA.js";import{n as _,t as v}from"./storySourceDoc-CZAtbknf.js";import{n as y,t as b}from"./DrawerDF-tsVcmANg.js";import{n as x,r as S,t as C}from"./data-Z7Uy8hrD.js";function w({stretch:e=!1,view:t=`divider`}){let n=[,,,,].fill(0),[r,i]=(0,T.useState)(0);return(0,E.jsx)(`div`,{style:{marginBlock:-2,flexShrink:0,...e&&{width:`100%`}},children:(0,E.jsx)(c,{stretch:e,view:t,size:`m`,index:r,children:n.map((e,t)=>(0,E.jsx)(l,{view:`divider`,size:`m`,itemIndex:t,onIndexChange:e=>i(e),selected:t===r,tabIndex:0,onClick:()=>i(t),children:`Label`},`item:${t}`))})})}var T,E;function D(){return(D=e((()=>{o(),f(),T=t(r(),1),E=i();try{w.displayName=`TabsComp`,w.__docgenInfo={description:``,displayName:`TabsComp`,filePath:`/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/DrawerDF/Tabs.tsx`,methods:[],props:{stretch:{defaultValue:{value:`false`},declarations:[{fileName:`storybook/src/stories/DrawerDF/Tabs.tsx`,name:`TypeLiteral`}],description:``,name:`stretch`,required:!1,tags:{},type:{name:`boolean | undefined`}},view:{defaultValue:{value:`divider`},declarations:[{fileName:`storybook/src/stories/DrawerDF/Tabs.tsx`,name:`TypeLiteral`}],description:``,name:`view`,required:!1,tags:{},type:{name:`"clear" | "divider" | undefined`}}},tags:{}}}catch{}})))()}var O=n({DrawerDFWithMultipleMainContent:()=>V,DrawerWithBackButton:()=>U,DrawerWithOneMainContent:()=>B,DrawerWithSingleContentNoHeaderNoFooter:()=>H,__namedExportsOrder:()=>W,default:()=>F});function k(){let[e,t]=(0,N.useState)(!1);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(d,{onClick:()=>t(!0),children:`Открыть drawer`}),(0,P.jsx)(b,{opened:e,onClose:()=>t(!1),header:(0,P.jsx)(b.Header,{title:`Заголовок дровера`,subTitle:`Подзаголовок здесь`,badge:{text:`Label`},rightBlock:(0,P.jsxs)(u,{mainAxisGap:p.x1,style:{flexWrap:`nowrap`,gap:p.x4},children:[(0,P.jsx)(b.DotsIconButton,{}),(0,P.jsx)(d,{text:`Вторичная 1`,size:`xs`,view:`secondary`})]}),footerBlock:(0,P.jsx)(w,{stretch:!0})}),main:(0,P.jsx)(b.Content,{children:x}),footer:(0,P.jsxs)(b.Footer,{$css:{display:`flex`,justifyContent:`space-between`},children:[(0,P.jsx)(d,{view:`clear`,size:`xs`,children:`Очистить`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(d,{view:`secondary`,size:`xs`,children:`Действие 1`}),(0,P.jsx)(d,{view:`accent`,size:`xs`,style:{marginLeft:8},children:`Главная кнопка`})]})]})})]})}function A(){let[e,t]=(0,N.useState)(!1);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(d,{onClick:()=>t(!0),children:`Открыть drawer`}),(0,P.jsx)(b,{opened:e,onClose:()=>t(!1),width:`fit-content`,header:(0,P.jsx)(b.Header,{title:`Заголовок дровера`,subTitle:`Подзаголовок здесь`,badge:{text:`Label`},rightBlock:(0,P.jsxs)(u,{mainAxisGap:p.x1,style:{flexWrap:`nowrap`,gap:p.x4},children:[(0,P.jsx)(b.DotsIconButton,{}),(0,P.jsx)(d,{text:`Вторичная 1`,size:`xs`,view:`secondary`}),(0,P.jsx)(d,{text:`Главная кнопка`,size:`xs`,view:`accent`})]}),footerBlock:(0,P.jsx)(w,{stretch:!0})}),main:[(0,P.jsxs)(b.Content,{fixedWidth:`150px`,children:[(0,P.jsx)(d,{view:`accent`,size:`xs`,children:`Обосновать`}),S]},`left`),(0,P.jsx)(b.Content,{fixedWidth:`50%`,children:x},`middle`),(0,P.jsx)(b.Content,{children:S},`right-1`),(0,P.jsx)(b.Content,{children:S},`right-2`)]})]})}function j(){let[e,t]=(0,N.useState)(!1);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(d,{onClick:()=>t(!0),children:`Открыть drawer (одиночный контент)`}),(0,P.jsx)(b,{opened:e,onClose:()=>t(!1),width:`560px`,main:(0,P.jsx)(b.Content,{children:x})})]})}function M(){let[e,t]=(0,N.useState)(!1);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(d,{onClick:()=>t(!0),children:`Открыть drawer с back`}),(0,P.jsx)(b,{opened:e,onClose:()=>t(!1),showBackButton:!0,onBackClick:()=>t(!1),header:(0,P.jsx)(b.Header,{title:`Заголовок с кнопкой назад`,subTitle:`Кнопка назад закрывает drawer`,rightBlock:(0,P.jsxs)(u,{mainAxisGap:p.x1,style:{flexWrap:`nowrap`,gap:p.x4},children:[(0,P.jsx)(b.DotsIconButton,{}),(0,P.jsx)(d,{text:`Вторичная`,size:`xs`,view:`secondary`})]})}),main:(0,P.jsx)(b.Content,{children:x}),footer:(0,P.jsxs)(b.Footer,{$css:{display:`flex`,justifyContent:`space-between`},children:[(0,P.jsx)(d,{view:`clear`,size:`xs`,children:`Очистить`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(d,{view:`secondary`,size:`xs`,children:`Действие 1`}),(0,P.jsx)(d,{view:`accent`,size:`xs`,style:{marginLeft:8},children:`Действие 2`})]})]})})]})}var N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{h(),v(),a(),y(),s(),m(),N=t(r(),1),C(),D(),P=i(),F={title:`Organisms/DrawerDF`,parameters:{docs:{layout:`fullscreen`}},component:b,tags:[`!autodocs`]},I=`
import { Button, DrawerDF, Flow } from '@daisforge/ui';
import { s } from '@daisforge/ui/constants';
import { longLorem } from './data';
import { TabsComp } from './Tabs';
import React, { useState } from 'react';

${g(`packages/storybook/src/stories/DrawerDF/DrawerDF.stories.tsx`,`DrawerWithOneMainContentExample`)}
`,L=`
import { Button, DrawerDF, Flow } from '@daisforge/ui';
import { s } from '@daisforge/ui/constants';
import { longLorem, shortLorem } from './data';
import { TabsComp } from './Tabs';
import React, { useState } from 'react';

${g(`packages/storybook/src/stories/DrawerDF/DrawerDF.stories.tsx`,`DrawerWithMultipleContentExample`)}
`,R=`
import { Button, DrawerDF } from '@daisforge/ui';
import { longLorem } from './data';
import React, { useState } from 'react';

${g(`packages/storybook/src/stories/DrawerDF/DrawerDF.stories.tsx`,`DrawerSingleContentNoHeaderExample`)}
`,z=`
import { Button, DrawerDF, Flow } from '@daisforge/ui';
import { s } from '@daisforge/ui/constants';
import { longLorem } from './data';
import React, { useState } from 'react';

${g(`packages/storybook/src/stories/DrawerDF/DrawerDF.stories.tsx`,`DrawerWithBackButtonExample`)}
`,B={name:`DrawerDF with one content`,..._({previewSource:`shown`,code:I}),render:k},V={name:`DrawerDF with multiple content`,..._({previewSource:`shown`,code:L}),render:A},H={name:`DrawerDF with single content (no header, no footer)`,..._({previewSource:`shown`,code:R}),render:j},U={name:`DrawerDF with back button`,..._({previewSource:`shown`,code:z}),render:M},W=[`DrawerWithOneMainContent`,`DrawerDFWithMultipleMainContent`,`DrawerWithSingleContentNoHeaderNoFooter`,`DrawerWithBackButton`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'DrawerDF with one content',
  ...storySourceDoc({
    previewSource: 'shown',
    code: drawerWithOneMainContentCode
  }),
  render: DrawerWithOneMainContentExample
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'DrawerDF with multiple content',
  ...storySourceDoc({
    previewSource: 'shown',
    code: drawerWithMultipleContentCode
  }),
  render: DrawerWithMultipleContentExample
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'DrawerDF with single content (no header, no footer)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: drawerSingleContentNoHeaderCode
  }),
  render: DrawerSingleContentNoHeaderExample
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'DrawerDF with back button',
  ...storySourceDoc({
    previewSource: 'shown',
    code: drawerWithBackButtonCode
  }),
  render: DrawerWithBackButtonExample
}`,...U.parameters?.docs?.source}}}})))()}export{G as n,O as t};