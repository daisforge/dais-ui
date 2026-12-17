import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{oa as a,sa as o}from"./vendor-CEO3sXPb.js";import{C as s,w as ee}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as te,Jr as ne,L as re,R as ie,ka as c,ui as ae}from"./@salutejs/sdds-finai-U-QjT7rt.js";import{n as oe,t as l}from"./ModalDF-BpAx6s9n.js";import{c as se,f as u,m as d}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as f,t as p}from"./getFuncAsString-CisVH8gG.js";import{n as m,t as ce}from"./storySourceDoc-CZAtbknf.js";import{n as h,t as g}from"./Stories-Dj1w-mYq.js";var le=n({CarouselWrapped:()=>Z,Circle:()=>M,ErrorCustom:()=>B,ErrorState:()=>R,HiddenArrows:()=>K,ImperativeControl:()=>H,InsideModal:()=>W,Loading:()=>I,Rect:()=>P,Titles:()=>J,__namedExportsOrder:()=>Q,default:()=>O});function _(){let[e,t]=(0,E.useState)({});return{viewed:e,markViewed:e=>t(t=>({...t,[e]:!0}))}}function v(){let{viewed:e,markViewed:t}=_();return(0,D.jsxs)(g,{defaultDuration:5e3,onGroupChange:t,children:[(0,D.jsx)(g.Preview,{title:`Обновления`,image:k(`1`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Слайд 1`,`#08c6c9`,`#4f8ef7`),footer:(0,D.jsx)(c,{size:`s`,view:`accent`,stretching:`filled`,text:`Подробнее`,onClick:()=>void 0})},{src:k(`Слайд 2`,`#7b61ff`,`#99b0fe`)},{src:k(`Слайд 3`,`#00b3a4`,`#08c6c9`),objectFit:`contain`}]}),(0,D.jsx)(g.Preview,{title:`Акции недели`,image:k(`2`,`#f7971e`,`#ffd200`),viewed:e[1],slides:[{src:k(`Акция`,`#f7971e`,`#ffd200`),duration:3e3}]}),(0,D.jsx)(g.Preview,{title:`Как это работает`,image:k(`3`,`#c471ed`,`#f64f59`),viewed:e[2],slides:[{src:k(`Шаг 1`,`#c471ed`,`#f64f59`)},{src:k(`Шаг 2`,`#12c2e9`,`#c471ed`)}]})]})}function ue(){let{viewed:e,markViewed:t}=_();return(0,D.jsxs)(g,{defaultDuration:4e3,groupTransition:`slide`,onGroupChange:t,children:[(0,D.jsx)(g.Preview,{shape:`rect`,title:`Дайджест`,image:k(`A`,`#08c6c9`,`#4f8ef7`),viewed:e[0],slides:[{src:k(`Новость 1`,`#08c6c9`,`#4f8ef7`)},{src:k(`Новость 2`,`#4f8ef7`,`#7b61ff`)}]}),(0,D.jsx)(g.Preview,{shape:`rect`,title:`Новые возможности`,image:k(`B`,`#00b3a4`,`#08c6c9`),viewed:e[1],slides:[{src:k(`Фича`,`#00b3a4`,`#08c6c9`),footer:(0,D.jsx)(c,{size:`s`,view:`accent`,stretching:`filled`,as:`a`,href:`#`,text:`Открыть`})}]})]})}function y(){let{viewed:e,markViewed:t}=_();return(0,D.jsx)(g,{loadingDelay:2e3,preloadOnHover:!1,onGroupChange:t,children:(0,D.jsx)(g.Preview,{title:`Загрузка`,image:k(`⏳`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Ассет 1`,`#08c6c9`,`#4f8ef7`)},{src:k(`Ассет 2`,`#7b61ff`,`#99b0fe`)}]})})}function b(){return(0,D.jsx)(g,{children:(0,D.jsx)(g.Preview,{title:`Битый ассет`,image:k(`!`,`#8a959d`,`#30373c`),slides:[{src:`data:image/png;base64,not-a-valid-image`}]})})}function x(){return(0,D.jsx)(g,{renderError:({retry:e})=>(0,D.jsxs)(`div`,{style:{boxSizing:`border-box`,display:`flex`,flexDirection:`column`,gap:d.x4,alignItems:`center`,width:`100%`,padding:d.x8,borderRadius:u.s,border:`1px solid ${s.surfaceInfo}`,color:s.surfaceInfo,backgroundColor:s.surfaceAccentMinor,textAlign:`center`},children:[(0,D.jsx)(ne,{children:`Свой контент при ошибке загрузки`}),(0,D.jsx)(c,{size:`s`,view:`secondary`,text:`Повторить`,onClick:e})]}),children:(0,D.jsx)(g.Preview,{title:`Кастомная ошибка`,image:k(`!`,`#8a959d`,`#30373c`),slides:[{src:`data:image/png;base64,broken-custom`}]})})}function S(){let e=(0,E.useRef)(null),{viewed:t,markViewed:n}=_(),[r,i]=(0,E.useState)({open:!1,group:0,slide:0});return(0,D.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[(0,D.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`,flexWrap:`wrap`},children:[(0,D.jsx)(c,{size:`s`,text:`Открыть группу 1`,onClick:()=>e.current?.open(0)}),(0,D.jsx)(c,{size:`s`,text:`Открыть группу 2`,onClick:()=>e.current?.open(1)}),(0,D.jsx)(`span`,{children:r.open?`Открыто: группа ${r.group}, слайд ${r.slide}`:`Закрыто`})]}),(0,D.jsxs)(g,{ref:e,onGroupChange:n,onOpenChange:(e,t)=>i(n=>({...n,open:e,group:t.groupIndex})),onSlideChange:(e,t)=>i(n=>({...n,group:e,slide:t})),children:[(0,D.jsx)(g.Preview,{title:`Группа 1`,image:k(`1`,`#08c6c9`,`#99b0fe`),viewed:t[0],slides:[{src:k(`1.1`,`#08c6c9`,`#4f8ef7`)},{src:k(`1.2`,`#4f8ef7`,`#7b61ff`)}]}),(0,D.jsx)(g.Preview,{title:`Группа 2`,image:k(`2`,`#f7971e`,`#ffd200`),viewed:t[1],slides:[{src:k(`2.1`,`#f7971e`,`#ffd200`)},{src:k(`2.2`,`#f64f59`,`#c471ed`)},{src:k(`2.3`,`#12c2e9`,`#c471ed`)}]})]})]})}function C(){let{viewed:e,markViewed:t}=_(),[n,r]=(0,E.useState)(!1);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(c,{size:`s`,text:`Открыть модалку со сторями`,onClick:()=>r(!0)}),(0,D.jsx)(l,{opened:n,onClose:()=>r(!1),children:(0,D.jsxs)(l.Main,{children:[(0,D.jsx)(l.Header,{title:`Сторис внутри модалки`,subTitle:`Клик по кружку открывает вьюер поверх модалки (zIndex выше оверлея ModalDF)`}),(0,D.jsx)(l.Content,{children:(0,D.jsxs)(g,{zIndex:1e4,onGroupChange:t,children:[(0,D.jsx)(g.Preview,{title:`Промо`,image:k(`1`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Слайд 1`,`#08c6c9`,`#4f8ef7`)},{src:k(`Слайд 2`,`#7b61ff`,`#99b0fe`)}]}),(0,D.jsx)(g.Preview,{title:`Новости`,image:k(`2`,`#f7971e`,`#ffd200`),viewed:e[1],slides:[{src:k(`Новость`,`#f7971e`,`#ffd200`)}]})]})})]})})]})}function w(){let{viewed:e,markViewed:t}=_();return(0,D.jsxs)(g,{arrows:`never`,onGroupChange:t,children:[(0,D.jsx)(g.Preview,{title:`Группа 1`,image:k(`1`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Слайд 1`,`#08c6c9`,`#4f8ef7`)}]}),(0,D.jsx)(g.Preview,{title:`Группа 2`,image:k(`2`,`#f7971e`,`#ffd200`),viewed:e[1],slides:[{src:k(`Слайд 2`,`#f7971e`,`#ffd200`)}]}),(0,D.jsx)(g.Preview,{title:`Группа 3`,image:k(`3`,`#c471ed`,`#f64f59`),viewed:e[2],slides:[{src:k(`Слайд 3`,`#c471ed`,`#f64f59`)}]})]})}function T(){let{viewed:e,markViewed:t}=_();return(0,D.jsxs)(g,{onGroupChange:t,children:[(0,D.jsx)(g.Preview,{title:`Очень длинное название сторис, которое не помещается в две строки и уходит в троеточие с тултипом`,image:k(`L`,`#08c6c9`,`#99b0fe`),viewed:e[0],slides:[{src:k(`Слайд`,`#08c6c9`,`#4f8ef7`)}]}),(0,D.jsx)(g.Preview,{title:`Слева`,titleProps:{style:{textAlign:`left`}},image:k(`◀`,`#f7971e`,`#ffd200`),viewed:e[1],slides:[{src:k(`Слайд`,`#f7971e`,`#ffd200`)}]}),(0,D.jsx)(g.Preview,{title:`Крупнее, не жирный, цветной`,titleProps:{variant:`BodyS`,bold:!1,color:`#08c6c9`},image:k(`●`,`#7b61ff`,`#99b0fe`),viewed:e[2],slides:[{src:k(`Слайд`,`#7b61ff`,`#99b0fe`)}]}),(0,D.jsx)(g.Preview,{title:`Справа`,titleProps:{style:{textAlign:`right`}},image:k(`▶`,`#c471ed`,`#f64f59`),viewed:e[3],slides:[{src:k(`Слайд`,`#c471ed`,`#f64f59`)}]})]})}function de(){let{viewed:e,markViewed:t}=_(),[n,r]=(0,E.useState)(0);return(0,D.jsx)(g,{onGroupChange:e=>{t(e),r(e)},children:(0,D.jsx)(re,{index:n,onChangeIndex:r,scrollAlign:`start`,gap:`16px`,style:{maxWidth:360},children:Y.map(([t,n],r)=>{let i=r+1;return(0,D.jsx)(a,{children:(0,D.jsx)(g.Preview,{title:`Превью ${i}`,image:k(String(i),t,n),viewed:e[r],slides:[{src:k(`Слайд ${i}.1`,t,n)},{src:k(`Слайд ${i}.2`,n,t)}]})},i)})})})}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),ce(),te(),ie(),o(),oe(),h(),ae(),se(),ee(),E=t(r(),1),D=i(),O={title:`Локальные компоненты/Stories`,component:g,tags:[`!autodocs`]},k=(e,t,n)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="430" height="760"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${n}"/></linearGradient></defs><rect width="430" height="760" fill="url(#g)"/><text x="215" y="380" font-family="sans-serif" font-size="34" fill="#ffffff" text-anchor="middle">${e}</text></svg>`)}`,A=p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`useViewed`),j=`
import { Button, Stories } from '@daisforge/ui';
import { useState } from 'react';

${A}

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`CircleStoriesExample`)}
`,M={name:`Круглые триггеры`,...m({code:j,previewSource:`shown`}),render:v},N=`
import { Button, Stories } from '@daisforge/ui';

${A}

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`RectStoriesExample`)}
`,P={name:`Прямоугольные триггеры`,...m({code:N,previewSource:`shown`}),render:ue},F=`
import { Stories } from '@daisforge/ui';

${A}

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`LoadingStoriesExample`)}
`,I={name:`Спиннер загрузки (эмуляция)`,...m({code:F,previewSource:`shown`}),render:y},L=`
import { Stories } from '@daisforge/ui';

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`ErrorStateExample`)}
`,R={name:`Ошибка: дефолтный EmptyState + ретрай`,...m({code:L,previewSource:`shown`}),render:b},z=`
import { BodyS, Button, Stories, surfaceAccentMinor, surfaceInfo } from '@daisforge/ui';
import { br, s } from '@daisforge/ui/constants';

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`ErrorCustomExample`)}
`,B={name:`Ошибка: кастомный контент (renderError)`,...m({code:z,previewSource:`shown`}),render:x},V=`
import { Button, Stories, StoriesRef } from '@daisforge/ui';
import { useRef, useState } from 'react';

${A}

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`ImperativeControlExample`)}
`,H={name:`Внешнее управление через ref`,...m({code:V,previewSource:`shown`}),render:S},U=`
import { Button, ModalDF, Stories } from '@daisforge/ui';
import { useState } from 'react';

${A}

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`InsideModalExample`)}
`,W={name:`Триггеры внутри ModalDF`,...m({code:U,previewSource:`shown`}),render:C},G=`
import { Stories } from '@daisforge/ui';

${A}

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`HiddenArrowsExample`)}
`,K={name:`Стрелки скрыты (arrows="never")`,...m({code:G,previewSource:`shown`}),render:w},q=`
import { Stories } from '@daisforge/ui';

${A}

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`TitlesExample`)}
`,J={name:`Подписи: 2 строки, ellipsis, выравнивание`,...m({code:q,previewSource:`shown`}),render:T},Y=[[`#08c6c9`,`#4f8ef7`],[`#f7971e`,`#ffd200`],[`#c471ed`,`#f64f59`],[`#00b3a4`,`#08c6c9`],[`#7b61ff`,`#99b0fe`],[`#12c2e9`,`#c471ed`]],X=`
import { Carousel, CarouselItem, Stories } from '@daisforge/ui';

${A}

${p(`packages/storybook/src/stories/Stories/Stories.stories.tsx`,`CarouselWrappedExample`)}
`,Z={name:`Превью внутри Carousel (вложенность)`,...m({code:X,previewSource:`shown`}),render:de},Q=[`Circle`,`Rect`,`Loading`,`ErrorState`,`ErrorCustom`,`ImperativeControl`,`InsideModal`,`HiddenArrows`,`Titles`,`CarouselWrapped`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,le as t};