import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{fr as a,pr as o}from"./vendor-Dag4UjK7.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{S as ee,_r as te,gr as l,kn as ne,mn as re,x as u}from"./@salutejs/sdds-finai-j9UBFxEv.js";import{n as d,t as f}from"./ModalDF-BS_zj2WL.js";import{f as p,o as ie,u as ae}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{n as oe,t as m}from"./getFuncAsString-Rye0TSNA.js";import{n as h,t as g}from"./storySourceDoc-CZAtbknf.js";import{n as _,t as v}from"./Stories-Dsu-fXwv.js";var y=n({CarouselWrapped:()=>Z,Circle:()=>M,ErrorCustom:()=>B,ErrorState:()=>R,HiddenArrows:()=>K,ImperativeControl:()=>H,InsideModal:()=>W,Loading:()=>I,Rect:()=>P,Titles:()=>J,__namedExportsOrder:()=>Q,default:()=>O});function b(){let[e,t]=(0,E.useState)({});return{viewed:e,markViewed:e=>t(t=>({...t,[e]:!0}))}}function x(){let{viewed:e,markViewed:t}=b();return(0,D.jsxs)(v,{defaultDuration:5e3,onGroupChange:t,children:[(0,D.jsx)(v.Preview,{title:`Обновления`,image:k(`1`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Слайд 1`,`#08c6c9`,`#4f8ef7`),footer:(0,D.jsx)(l,{size:`s`,view:`accent`,stretching:`filled`,text:`Подробнее`,onClick:()=>void 0})},{src:k(`Слайд 2`,`#7b61ff`,`#99b0fe`)},{src:k(`Слайд 3`,`#00b3a4`,`#08c6c9`),objectFit:`contain`}]}),(0,D.jsx)(v.Preview,{title:`Акции недели`,image:k(`2`,`#f7971e`,`#ffd200`),viewed:e[1],slides:[{src:k(`Акция`,`#f7971e`,`#ffd200`),duration:3e3}]}),(0,D.jsx)(v.Preview,{title:`Как это работает`,image:k(`3`,`#c471ed`,`#f64f59`),viewed:e[2],slides:[{src:k(`Шаг 1`,`#c471ed`,`#f64f59`)},{src:k(`Шаг 2`,`#12c2e9`,`#c471ed`)}]})]})}function S(){let{viewed:e,markViewed:t}=b();return(0,D.jsxs)(v,{defaultDuration:4e3,groupTransition:`slide`,onGroupChange:t,children:[(0,D.jsx)(v.Preview,{shape:`rect`,title:`Дайджест`,image:k(`A`,`#08c6c9`,`#4f8ef7`),viewed:e[0],slides:[{src:k(`Новость 1`,`#08c6c9`,`#4f8ef7`)},{src:k(`Новость 2`,`#4f8ef7`,`#7b61ff`)}]}),(0,D.jsx)(v.Preview,{shape:`rect`,title:`Новые возможности`,image:k(`B`,`#00b3a4`,`#08c6c9`),viewed:e[1],slides:[{src:k(`Фича`,`#00b3a4`,`#08c6c9`),footer:(0,D.jsx)(l,{size:`s`,view:`accent`,stretching:`filled`,as:`a`,href:`#`,text:`Открыть`})}]})]})}function C(){let{viewed:e,markViewed:t}=b();return(0,D.jsx)(v,{loadingDelay:2e3,preloadOnHover:!1,onGroupChange:t,children:(0,D.jsx)(v.Preview,{title:`Загрузка`,image:k(`⏳`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Ассет 1`,`#08c6c9`,`#4f8ef7`)},{src:k(`Ассет 2`,`#7b61ff`,`#99b0fe`)}]})})}function w(){return(0,D.jsx)(v,{children:(0,D.jsx)(v.Preview,{title:`Битый ассет`,image:k(`!`,`#8a959d`,`#30373c`),slides:[{src:`data:image/png;base64,not-a-valid-image`}]})})}function se(){return(0,D.jsx)(v,{renderError:({retry:e})=>(0,D.jsxs)(`div`,{style:{boxSizing:`border-box`,display:`flex`,flexDirection:`column`,gap:p.x4,alignItems:`center`,width:`100%`,padding:p.x8,borderRadius:ae.s,border:`1px solid ${s.surfaceInfo}`,color:s.surfaceInfo,backgroundColor:s.surfaceAccentMinor,textAlign:`center`},children:[(0,D.jsx)(re,{children:`Свой контент при ошибке загрузки`}),(0,D.jsx)(l,{size:`s`,view:`secondary`,text:`Повторить`,onClick:e})]}),children:(0,D.jsx)(v.Preview,{title:`Кастомная ошибка`,image:k(`!`,`#8a959d`,`#30373c`),slides:[{src:`data:image/png;base64,broken-custom`}]})})}function ce(){let e=(0,E.useRef)(null),{viewed:t,markViewed:n}=b(),[r,i]=(0,E.useState)({open:!1,group:0,slide:0});return(0,D.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[(0,D.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`,flexWrap:`wrap`},children:[(0,D.jsx)(l,{size:`s`,text:`Открыть группу 1`,onClick:()=>e.current?.open(0)}),(0,D.jsx)(l,{size:`s`,text:`Открыть группу 2`,onClick:()=>e.current?.open(1)}),(0,D.jsx)(`span`,{children:r.open?`Открыто: группа ${r.group}, слайд ${r.slide}`:`Закрыто`})]}),(0,D.jsxs)(v,{ref:e,onGroupChange:n,onOpenChange:(e,t)=>i(n=>({...n,open:e,group:t.groupIndex})),onSlideChange:(e,t)=>i(n=>({...n,group:e,slide:t})),children:[(0,D.jsx)(v.Preview,{title:`Группа 1`,image:k(`1`,`#08c6c9`,`#99b0fe`),viewed:t[0],slides:[{src:k(`1.1`,`#08c6c9`,`#4f8ef7`)},{src:k(`1.2`,`#4f8ef7`,`#7b61ff`)}]}),(0,D.jsx)(v.Preview,{title:`Группа 2`,image:k(`2`,`#f7971e`,`#ffd200`),viewed:t[1],slides:[{src:k(`2.1`,`#f7971e`,`#ffd200`)},{src:k(`2.2`,`#f64f59`,`#c471ed`)},{src:k(`2.3`,`#12c2e9`,`#c471ed`)}]})]})]})}function le(){let{viewed:e,markViewed:t}=b(),[n,r]=(0,E.useState)(!1);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(l,{size:`s`,text:`Открыть модалку со сторями`,onClick:()=>r(!0)}),(0,D.jsx)(f,{opened:n,onClose:()=>r(!1),children:(0,D.jsxs)(f.Main,{children:[(0,D.jsx)(f.Header,{title:`Сторис внутри модалки`,subTitle:`Клик по кружку открывает вьюер поверх модалки (zIndex выше оверлея ModalDF)`}),(0,D.jsx)(f.Content,{children:(0,D.jsxs)(v,{zIndex:1e4,onGroupChange:t,children:[(0,D.jsx)(v.Preview,{title:`Промо`,image:k(`1`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Слайд 1`,`#08c6c9`,`#4f8ef7`)},{src:k(`Слайд 2`,`#7b61ff`,`#99b0fe`)}]}),(0,D.jsx)(v.Preview,{title:`Новости`,image:k(`2`,`#f7971e`,`#ffd200`),viewed:e[1],slides:[{src:k(`Новость`,`#f7971e`,`#ffd200`)}]})]})})]})})]})}function ue(){let{viewed:e,markViewed:t}=b();return(0,D.jsxs)(v,{arrows:`never`,onGroupChange:t,children:[(0,D.jsx)(v.Preview,{title:`Группа 1`,image:k(`1`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Слайд 1`,`#08c6c9`,`#4f8ef7`)}]}),(0,D.jsx)(v.Preview,{title:`Группа 2`,image:k(`2`,`#f7971e`,`#ffd200`),viewed:e[1],slides:[{src:k(`Слайд 2`,`#f7971e`,`#ffd200`)}]}),(0,D.jsx)(v.Preview,{title:`Группа 3`,image:k(`3`,`#c471ed`,`#f64f59`),viewed:e[2],slides:[{src:k(`Слайд 3`,`#c471ed`,`#f64f59`)}]})]})}function de(){let{viewed:e,markViewed:t}=b();return(0,D.jsxs)(v,{onGroupChange:t,children:[(0,D.jsx)(v.Preview,{title:`Очень длинное название сторис, которое не помещается в две строки и уходит в троеточие с тултипом`,image:k(`L`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Слайд`,`#08c6c9`,`#4f8ef7`)}]}),(0,D.jsx)(v.Preview,{title:`Слева`,titleProps:{style:{textAlign:`left`}},image:k(`◀`,`#f7971e`,`#ffd200`),viewed:e[1],slides:[{src:k(`Слайд`,`#f7971e`,`#ffd200`)}]}),(0,D.jsx)(v.Preview,{title:`Крупнее, не жирный, цветной`,titleProps:{variant:`BodyS`,bold:!1,color:`#08c6c9`},image:k(`●`,`#7b61ff`,`#99b0fe`),viewed:e[2],slides:[{src:k(`Слайд`,`#7b61ff`,`#99b0fe`)}]}),(0,D.jsx)(v.Preview,{title:`Справа`,titleProps:{style:{textAlign:`right`}},image:k(`▶`,`#c471ed`,`#f64f59`),viewed:e[3],slides:[{src:k(`Слайд`,`#c471ed`,`#f64f59`)}]})]})}function T(){let{viewed:e,markViewed:t}=b(),[n,r]=(0,E.useState)(0);return(0,D.jsx)(v,{onGroupChange:e=>{t(e),r(e)},children:(0,D.jsx)(u,{index:n,onChangeIndex:r,scrollAlign:`start`,gap:`16px`,style:{maxWidth:360},children:Y.map(([t,n],r)=>{let i=r+1;return(0,D.jsx)(a,{children:(0,D.jsx)(v.Preview,{title:`Превью ${i}`,image:k(String(i),t,n),viewed:e[r],slides:[{src:k(`Слайд ${i}.1`,t,n)},{src:k(`Слайд ${i}.2`,n,t)}]})},i)})})})}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{oe(),g(),te(),ee(),o(),d(),_(),ne(),ie(),c(),E=t(r(),1),D=i(),O={title:`Локальные компоненты/Stories`,component:v,tags:[`!autodocs`]},k=(e,t,n)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="430" height="760"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${n}"/></linearGradient></defs><rect width="430" height="760" fill="url(#g)"/><text x="215" y="380" font-family="sans-serif" font-size="34" fill="#ffffff" text-anchor="middle">${e}</text></svg>`)}`,A=m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`useViewed`),j=`
import { Button, Stories } from '@daisforge/ui';
import { useState } from 'react';

${A}

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`CircleStoriesExample`)}
`,M={name:`Круглые триггеры`,...h({code:j,previewSource:`shown`}),render:x},N=`
import { Button, Stories } from '@daisforge/ui';

${A}

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`RectStoriesExample`)}
`,P={name:`Прямоугольные триггеры`,...h({code:N,previewSource:`shown`}),render:S},F=`
import { Stories } from '@daisforge/ui';

${A}

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`LoadingStoriesExample`)}
`,I={name:`Спиннер загрузки (эмуляция)`,...h({code:F,previewSource:`shown`}),render:C},L=`
import { Stories } from '@daisforge/ui';

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`ErrorStateExample`)}
`,R={name:`Ошибка: дефолтный EmptyState + ретрай`,...h({code:L,previewSource:`shown`}),render:w},z=`
import { BodyS, Button, Stories, surfaceAccentMinor, surfaceInfo } from '@daisforge/ui';
import { br, s } from '@daisforge/ui/constants';

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`ErrorCustomExample`)}
`,B={name:`Ошибка: кастомный контент (renderError)`,...h({code:z,previewSource:`shown`}),render:se},V=`
import { Button, Stories, StoriesRef } from '@daisforge/ui';
import { useRef, useState } from 'react';

${A}

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`ImperativeControlExample`)}
`,H={name:`Внешнее управление через ref`,...h({code:V,previewSource:`shown`}),render:ce},U=`
import { Button, ModalDF, Stories } from '@daisforge/ui';
import { useState } from 'react';

${A}

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`InsideModalExample`)}
`,W={name:`Триггеры внутри ModalDF`,...h({code:U,previewSource:`shown`}),render:le},G=`
import { Stories } from '@daisforge/ui';

${A}

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`HiddenArrowsExample`)}
`,K={name:`Стрелки скрыты (arrows="never")`,...h({code:G,previewSource:`shown`}),render:ue},q=`
import { Stories } from '@daisforge/ui';

${A}

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`TitlesExample`)}
`,J={name:`Подписи: 2 строки, ellipsis, выравнивание`,...h({code:q,previewSource:`shown`}),render:de},Y=[[`#08c6c9`,`#4f8ef7`],[`#f7971e`,`#ffd200`],[`#c471ed`,`#f64f59`],[`#00b3a4`,`#08c6c9`],[`#7b61ff`,`#99b0fe`],[`#12c2e9`,`#c471ed`]],X=`
import { Carousel, CarouselItem, Stories } from '@daisforge/ui';

${A}

${m(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`CarouselWrappedExample`)}
`,Z={name:`Превью внутри Carousel (вложенность)`,...h({code:X,previewSource:`shown`}),render:T},Q=[`Circle`,`Rect`,`Loading`,`ErrorState`,`ErrorCustom`,`ImperativeControl`,`InsideModal`,`HiddenArrows`,`Titles`,`CarouselWrapped`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Круглые триггеры',
  ...storySourceDoc({
    code: circleCode,
    previewSource: 'shown'
  }),
  render: CircleStoriesExample
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Прямоугольные триггеры',
  ...storySourceDoc({
    code: rectCode,
    previewSource: 'shown'
  }),
  render: RectStoriesExample
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Спиннер загрузки (эмуляция)',
  ...storySourceDoc({
    code: loadingCode,
    previewSource: 'shown'
  }),
  render: LoadingStoriesExample
}`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Ошибка: дефолтный EmptyState + ретрай',
  ...storySourceDoc({
    code: errorCode,
    previewSource: 'shown'
  }),
  render: ErrorStateExample
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Ошибка: кастомный контент (renderError)',
  ...storySourceDoc({
    code: errorCustomCode,
    previewSource: 'shown'
  }),
  render: ErrorCustomExample
}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Внешнее управление через ref',
  ...storySourceDoc({
    code: imperativeCode,
    previewSource: 'shown'
  }),
  render: ImperativeControlExample
}`,...H.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Триггеры внутри ModalDF',
  ...storySourceDoc({
    code: insideModalCode,
    previewSource: 'shown'
  }),
  render: InsideModalExample
}`,...W.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Стрелки скрыты (arrows="never")',
  ...storySourceDoc({
    code: hiddenArrowsCode,
    previewSource: 'shown'
  }),
  render: HiddenArrowsExample
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Подписи: 2 строки, ellipsis, выравнивание',
  ...storySourceDoc({
    code: titlesCode,
    previewSource: 'shown'
  }),
  render: TitlesExample
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Превью внутри Carousel (вложенность)',
  ...storySourceDoc({
    code: carouselWrappedCode,
    previewSource: 'shown'
  }),
  render: CarouselWrappedExample
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,y as t};