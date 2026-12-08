import{b as e,r as H}from"./react-UEdzNlUe.js";import{s as o}from"./storySourceDoc-DI6d-aYW.js";import{b as Y}from"./index-Dgmteq0e.js";import{P as r}from"./PageAlert-D192W9XY.js";import{P as z}from"./PageTitle-CSAiQFJn.js";import{T as G}from"./Typography-CxpDUTEJ.js";import{s as g}from"./constants-NblCJRVg.js";import{dQ as L,y as M}from"./@sddsjs/sdds_finai-n2SDaNy4.js";import{F as Q,t as R}from"./@salutejs/sdds-finai-_scqjQWU.js";const $="/dais-ui/pr-preview/pr-244/assets/new-year-QDvnTR8S.webp",q={title:"Локальные компоненты/PageAlert",tags:["!autodocs"],component:r,argTypes:{view:{control:"select",options:["info","positive","negative","warning","custom"]},title:{control:"text"},description:{control:"text"},backgroundImage:{control:"text"}}},t=`
import { PageAlert } from '@daisforge/ui';

`,J="Сервис «Пилоты» временно недоступен временно недоступен временно недоступен временно недоступен",K="Работы по устранению неполадок уже идут. Срок восстановления работы сервиса 10 августа в 9:00 мск",s={name:"PageAlert",...o({previewSource:"shown",preCode:t,type:"code"}),args:{view:"info",title:"Alert Title",description:"Alert Description",onClose:Y()}},i={name:"Без кнопки закрытия",...o({previewSource:"shown",preCode:t}),render:()=>e.jsxDEV(r,{title:"Alert Title",description:"Alert Description"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:59,columnNumber:5},void 0)},n={name:"Без заголовка",...o({previewSource:"shown",preCode:t}),render:()=>e.jsxDEV(r,{description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:67,columnNumber:5},void 0)},u={name:"Без описания",...o({previewSource:"shown",preCode:t}),render:()=>e.jsxDEV(r,{title:"Alert Title",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:74,columnNumber:17},void 0)},a={name:"Длинный текст (190 символов)",...o({previewSource:"shown",preCode:t}),render:()=>e.jsxDEV(r,{view:"info",title:J,description:K,onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:81,columnNumber:5},void 0)},l={name:"Все view",...o({previewSource:"shown",preCode:t}),render:()=>e.jsxDEV(Q,{orientation:"vertical",mainAxisGap:16,children:[e.jsxDEV(r,{view:"info",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:95,columnNumber:7},void 0),e.jsxDEV(r,{view:"positive",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:101,columnNumber:7},void 0),e.jsxDEV(r,{view:"negative",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:107,columnNumber:7},void 0),e.jsxDEV(r,{view:"warning",title:"Alert Title",description:"Alert Description",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:113,columnNumber:7},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:94,columnNumber:5},void 0)},c={name:"Custom с фоновым изображением",...o({previewSource:"shown",preCode:`
import { PageAlert } from '@daisforge/ui';
import newYearImage from './images/new-year.webp';

`}),render:()=>e.jsxDEV(r,{view:"custom",backgroundImage:$,title:"С Новым годом!",description:"Желаем успехов в новом году",onClose:()=>{}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:134,columnNumber:5},void 0)},U={display:"flex",alignItems:"center",justifyContent:"center",minHeight:40,background:L};function X(){const[d,p]=H.useState(!0);return e.jsxDEV("div",{children:[e.jsxDEV("div",{style:U,children:e.jsxDEV(G,{variant:"BodyM",color:M,children:"Header"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:159,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:158,columnNumber:7},this),d&&e.jsxDEV(r,{view:"positive",title:"Alert Title",description:"Alert Description",onClose:()=>p(!1)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:164,columnNumber:9},this),e.jsxDEV("div",{style:{padding:`${g.x8} ${g.x16}`},children:e.jsxDEV(z,{title:"Заголовок страницы",rightSlot:d?void 0:e.jsxDEV(R,{size:"s",view:"secondary",onClick:()=>p(!0),children:"Показать алерт"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:176,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:172,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:171,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:157,columnNumber:5},this)}const m={name:"Под хедером страницы",...o({previewSource:"shown",type:"code",code:`
import { PageAlert, PageTitle } from '@daisforge/ui';
import { useState } from 'react';

function Page() {
  const [opened, setOpened] = useState(true);

  return (
    <>
      <Header />
      {opened && (
        <PageAlert
          view="positive"
          title="Alert Title"
          description="Alert Description"
          onClose={() => setOpened(false)}
        />
      )}
      <PageContent>
        <PageTitle title="Заголовок страницы" />
      </PageContent>
    </>
  );
}
`}),render:()=>e.jsxDEV(X,{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/PageAlert/PageAlert.stories.tsx",lineNumber:218,columnNumber:17},void 0)};var A,f,w;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'PageAlert',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode,
    type: 'code'
  }),
  args: {
    view: 'info',
    title: 'Alert Title',
    description: 'Alert Description',
    onClose: fn()
  }
}`,...(w=(f=s.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};var P,v,b;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Без кнопки закрытия',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: () => <PageAlert title="Alert Title" description="Alert Description" />
}`,...(b=(v=i.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var D,k,h;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Без заголовка',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: () => <PageAlert description="Alert Description" onClose={() => {}} />
}`,...(h=(k=n.parameters)==null?void 0:k.docs)==null?void 0:h.source}}};var x,N,C;u.parameters={...u.parameters,docs:{...(x=u.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Без описания',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: () => <PageAlert title="Alert Title" onClose={() => {}} />
}`,...(C=(N=u.parameters)==null?void 0:N.docs)==null?void 0:C.source}}};var y,E,S;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Длинный текст (190 символов)',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: () => <PageAlert view="info" title={longTitle} description={longDescription} onClose={() => {}} />
}`,...(S=(E=a.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};var T,j,V;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Все view',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode
  }),
  render: () => <Flow orientation="vertical" mainAxisGap={16}>
      <PageAlert view="info" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="positive" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="negative" title="Alert Title" description="Alert Description" onClose={() => {}} />
      <PageAlert view="warning" title="Alert Title" description="Alert Description" onClose={() => {}} />
    </Flow>
}`,...(V=(j=l.parameters)==null?void 0:j.docs)==null?void 0:V.source}}};var B,O,F;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Custom с фоновым изображением',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
import { PageAlert } from '@daisforge/ui';
import newYearImage from './images/new-year.webp';

\`
  }),
  render: () => <PageAlert view="custom" backgroundImage={newYearImage} title="С Новым годом!" description="Желаем успехов в новом году" onClose={() => {}} />
}`,...(F=(O=c.parameters)==null?void 0:O.docs)==null?void 0:F.source}}};var I,_,W;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Под хедером страницы',
  ...storySourceDoc({
    previewSource: 'shown',
    type: 'code',
    code: \`
import { PageAlert, PageTitle } from '@daisforge/ui';
import { useState } from 'react';

function Page() {
  const [opened, setOpened] = useState(true);

  return (
    <>
      <Header />
      {opened && (
        <PageAlert
          view="positive"
          title="Alert Title"
          description="Alert Description"
          onClose={() => setOpened(false)}
        />
      )}
      <PageContent>
        <PageTitle title="Заголовок страницы" />
      </PageContent>
    </>
  );
}
\`
  }),
  render: () => <OnPageExample />
}`,...(W=(_=m.parameters)==null?void 0:_.docs)==null?void 0:W.source}}};const Z=["Default","WithoutClose","WithoutTitle","WithoutDescription","LongText","Views","Custom","OnPage"],le=Object.freeze(Object.defineProperty({__proto__:null,Custom:c,Default:s,LongText:a,OnPage:m,Views:l,WithoutClose:i,WithoutDescription:u,WithoutTitle:n,__namedExportsOrder:Z,default:q},Symbol.toStringTag,{value:"Module"}));export{le as P};
