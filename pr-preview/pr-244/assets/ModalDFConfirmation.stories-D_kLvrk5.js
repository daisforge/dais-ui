import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{_r as a,gr as o,ir as s,rr as c}from"./@salutejs/sdds-finai-PdMQDohg.js";import{xy as l}from"./@salutejs/plasma-icons-BMyQK8AE.js";import{n as u}from"./icons-kGvE2K6A.js";import{f as d,o as f}from"./constants-CxkdQyal.js";import{r as p,t as m}from"./ModalDFConfirmation-vThCeo8B.js";import{n as h,t as g}from"./getFuncAsString-Rye0TSNA.js";import{n as _,t as v}from"./storySourceDoc-CZAtbknf.js";var y=n({CustomFooterExample:()=>j,SavingExample:()=>k,VariantsExample:()=>A,__namedExportsOrder:()=>M,default:()=>T});function b(){let[e,t]=(0,C.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(o,{onClick:()=>t(!0),children:`Открыть модальное окно`}),(0,w.jsx)(m,{opened:e,onClose:()=>t(!1),contentContainerProps:{css:{maxWidth:`500px`}},content:{header:`Сохранить изменения перед выходом?`,body:`У вас есть несохранённые данные. При выходе без сохранения восстановить их будет невозможно`,bodyMarginBlock:d.x4,mainButton:{text:`Сохранить`},secondaryButton:{text:`Выйти без сохранения`}}})]})}function x(){let[e,t]=(0,C.useState)(!1),[n,r]=(0,C.useState)(!1),[i,a]=(0,C.useState)(!1),[s,c]=(0,C.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`div`,{style:{display:`flex`,gap:d.x2},children:[(0,w.jsx)(o,{view:`positive`,onClick:()=>t(!0),children:`Открыть модальное окно`}),(0,w.jsx)(o,{view:`warning`,onClick:()=>r(!0),children:`Открыть модальное окно`}),(0,w.jsx)(o,{view:`accent`,onClick:()=>a(!0),children:`Открыть модальное окно`}),(0,w.jsx)(o,{view:`negative`,onClick:()=>c(!0),children:`Открыть модальное окно`})]}),(0,w.jsx)(m,{view:`positive`,icon:(0,w.jsx)(l,{}),opened:e,onClose:()=>t(!1),contentContainerProps:{css:{maxWidth:`500px`}},content:{header:`Изменения сохранены`,body:`Данные были сохранены. Можно закрыть форму и продолжить пользоваться услугами`,bodyMarginBlock:d.x4,mainButton:{text:`Далее`,view:`positive`}}}),(0,w.jsx)(m,{view:`warning`,icon:(0,w.jsx)(l,{}),opened:n,onClose:()=>r(!1),contentContainerProps:{css:{maxWidth:`500px`}},content:{header:`Что-то пошло не так`,body:`Произошла ошибка. Нужно проверить введенные данные`,bodyMarginBlock:d.x4,mainButton:{text:`Сохранить`,view:`warning`},secondaryButton:{text:`Выйти без сохранения`}}}),(0,w.jsx)(m,{view:`info`,icon:(0,w.jsx)(l,{}),opened:i,onClose:()=>a(!1),contentContainerProps:{css:{maxWidth:`500px`}},content:{header:`Сохранить изменения перед выходом?`,body:`У вас есть несохранённые данные. При выходе без сохранения восстановить их будет невозможно`,bodyMarginBlock:d.x4,mainButton:{text:`Сохранить`},secondaryButton:{text:`Выйти без сохранения`}}}),(0,w.jsx)(m,{view:`negative`,icon:(0,w.jsx)(l,{}),opened:s,onClose:()=>c(!1),contentContainerProps:{css:{maxWidth:`432px`}},content:{header:`Удалить данные?`,body:`Если удалить данные, восстановить их и продолжить работу будет невозможно`,mainButton:{text:`Удалить`,view:`negative`},secondaryButton:{text:`Отменить`,onClick:()=>c(!1)}}})]})}function S(){let[e,t]=(0,C.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(o,{onClick:()=>t(!0),children:`Открыть модальное окно`}),(0,w.jsx)(m,{opened:e,onClose:()=>t(!1),content:{header:`Заголовок модального окна`,body:`Добавьте кастомный футер, когда нужно встроить нестандартные кнопки или дополнительный контент.`,footer:(0,w.jsx)(m.Footer,{leftBlock:(0,w.jsx)(o,{size:`s`,text:`Кнопка`,view:`clear`}),rightBlock:(0,w.jsxs)(c,{mainAxisGap:d.x4,children:[(0,w.jsx)(o,{size:`s`,view:`secondary`,text:`Кнопка 2`}),(0,w.jsx)(o,{size:`s`,view:`accent`,text:`Кнопка 1`})]})})}})]})}var C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{h(),v(),a(),s(),p(),f(),u(),C=t(r(),1),w=i(),T={title:`Локальные компоненты/ModalDFConfirmation`,parameters:{docs:{layout:`fullscreen`}},tags:[`!autodocs`],component:m},E=`
import { Button, ModalDFConfirmation } from '@daisforge/ui';
import { s } from '@daisforge/ui/constants';
import React, { useState } from 'react';

${g(`packages/storybook/src/stories/ModalDFConfirmation/ModalDFConfirmation.stories.tsx`,`SavingExampleRender`)}
`,D=`
import { Button, ModalDFConfirmation } from '@daisforge/ui';
import React, { useState } from 'react';

${g(`packages/storybook/src/stories/ModalDFConfirmation/ModalDFConfirmation.stories.tsx`,`VariantsExampleRender`)}
`,O=`
import { Button, Flow, ModalDFConfirmation } from '@daisforge/ui';
import { s } from '@daisforge/ui/constants';
import React, { useState } from 'react';

${g(`packages/storybook/src/stories/ModalDFConfirmation/ModalDFConfirmation.stories.tsx`,`CustomFooterExampleRender`)}
`,k={name:`Пример сохранения`,..._({previewSource:`shown`,code:E}),render:b},A={name:`Примеры разных view и иконок`,..._({previewSource:`shown`,code:D}),render:x},j={name:`Пример c кастомным footer-oм`,..._({previewSource:`shown`,code:O}),render:S},M=[`SavingExample`,`VariantsExample`,`CustomFooterExample`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Пример сохранения',
  ...storySourceDoc({
    previewSource: 'shown',
    code: savingExamplePreCode
  }),
  render: SavingExampleRender
}`,...k.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Примеры разных view и иконок',
  ...storySourceDoc({
    previewSource: 'shown',
    code: variantsExamplePreCode
  }),
  render: VariantsExampleRender
}`,...A.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Пример c кастомным footer-oм',
  ...storySourceDoc({
    previewSource: 'shown',
    code: customFooterExamplePreCode
  }),
  render: CustomFooterExampleRender
}`,...j.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...j.parameters?.docs?.description}}}})))()}export{N as n,y as t};