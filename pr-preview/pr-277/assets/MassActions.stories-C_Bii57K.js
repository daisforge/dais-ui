import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,o}from"./styled-components-BfWV8QfK.js";import{da as s,fi as c,pi as l,ua as u}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{_P as d,xy as f}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as p}from"./icons-Wyrb_c0k.js";import{f as m,o as h}from"./constants-hzZtYMlZ.js";import{di as g,ui as _}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as v,t as y}from"./MassActions-Bm0C-iHB.js";import{n as b,t as x}from"./getFuncAsString-Rye0TSNA.js";import{n as S,t as C}from"./storySourceDoc-CZAtbknf.js";import{n as w,t as T}from"./LeftPanel-C16K2mam.js";import{n as E,t as D}from"./MassActionsStatic-BpJjmp7w.js";var ee=n({Adaptive1280:()=>Y,CounterMaxCount:()=>Z,NarrowContainer:()=>q,Standalone:()=>G,WithLeftPanel:()=>J,WithShowProp:()=>K,__namedExportsOrder:()=>Q,default:()=>N});function O(){let e=(0,j.useRef)(null),[t,n]=(0,j.useState)(()=>new Set),r=[{id:1,name:`Документ 1`},{id:2,name:`Документ 2`},{id:3,name:`Документ 3`},{id:4,name:`Документ 4`},{id:5,name:`Документ 5`}],i=t.size===r.length,a=t.size>0&&t.size<r.length,o=i,s=a,c=e=>{let r=new Set(t);r.has(e)?r.delete(e):r.add(e),n(r)},l=e=>{n(e?new Set(r.map(e=>e.id)):new Set)};return(0,M.jsx)(P,{children:(0,M.jsxs)(F,{ref:e,style:{position:`relative`},children:[(0,M.jsx)(I,{children:`Standalone MassActions`}),(0,M.jsx)(L,{children:`Выберите элементы ниже, чтобы увидеть панель массовых действий`}),(0,M.jsx)(R,{children:r.map(e=>(0,M.jsx)(z,{$selected:t.has(e.id),onClick:()=>c(e.id),children:e.name},e.id))}),t.size>0&&(0,M.jsx)(y,{containerRef:e,selectedCount:t.size,leftSection:(0,M.jsx)(y.Counter,{selectedCount:t.size,showCheckbox:!0,checked:o,indeterminate:s,onCheckboxChange:e=>l(e.target.checked)}),buttons:[{text:`Экспорт`,onClick:()=>{alert(`Экспорт ${t.size} элементов`)},type:`button`,view:`secondary`},{text:`Архивировать`,onClick:()=>{alert(`Архивация ${t.size} элементов`)},type:`button`,view:`secondary`},{view:`accent`,onClick:()=>{alert(`Отправить ${t.size} элементов`)},type:`button`,text:`Отправить`}]})]})})}function te(){let e=(0,j.useRef)(null),[t,n]=(0,j.useState)(!1),[r,i]=(0,j.useState)(()=>new Set),a=[{id:1,name:`Документ 1`},{id:2,name:`Документ 2`},{id:3,name:`Документ 3`}],o=r.size===a.length,s=r.size>0&&r.size<a.length,c=o,l=s,d=e=>{let t=new Set(r);t.has(e)?t.delete(e):t.add(e),i(t)},f=e=>{i(e?new Set(a.map(e=>e.id)):new Set)};return(0,M.jsx)(P,{children:(0,M.jsxs)(F,{ref:e,style:{position:`relative`},children:[(0,M.jsx)(I,{children:`Пример с пропом show`}),(0,M.jsx)(L,{children:`Проп show позволяет явно контролировать видимость панели, даже если selectedCount === 0. Чекбокс работает так же, как в базовом примере: галочка когда все выбрано, минус когда выбрано частично, пусто когда ничего не выбрано.`}),(0,M.jsxs)(`div`,{style:{marginBottom:m.x8,display:`flex`,gap:m.x4},children:[(0,M.jsxs)(u,{onClick:()=>n(!t),children:[t?`Скрыть`:`Показать`,` панель`]}),(0,M.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:m.x2},children:[(0,M.jsxs)(`span`,{children:[`selectedCount: `,r.size]}),(0,M.jsxs)(`span`,{children:[`show: `,t?`true`:`false`]})]})]}),(0,M.jsx)(R,{children:a.map(e=>(0,M.jsx)(z,{$selected:r.has(e.id),onClick:()=>d(e.id),children:e.name},e.id))}),(0,M.jsx)(y,{containerRef:e,selectedCount:r.size,show:t,leftSection:(0,M.jsx)(y.Counter,{selectedCount:r.size,showCheckbox:!0,checked:c,indeterminate:l,onCheckboxChange:e=>f(e.target.checked)}),buttons:[{text:`Действие 1`,onClick:()=>alert(`Действие 1`),type:`button`,view:`secondary`},{text:`Действие 2`,onClick:()=>alert(`Действие 2`),type:`button`,view:`secondary`}]})]})})}function ne(){let e=(0,j.useRef)(null),[t,n]=(0,j.useState)(()=>new Set),r=[{id:1,name:`Документ 1`},{id:2,name:`Документ 2`},{id:3,name:`Документ 3`},{id:4,name:`Документ 4`},{id:5,name:`Документ 5`}],i=t.size===r.length,a=t.size>0&&t.size<r.length,o=i,s=a,c=e=>{let r=new Set(t);r.has(e)?r.delete(e):r.add(e),n(r)},l=e=>{n(e?new Set(r.map(e=>e.id)):new Set)};return(0,M.jsx)(P,{children:(0,M.jsxs)(F,{ref:e,style:{maxWidth:`600px`,margin:`0 auto`,position:`relative`},children:[(0,M.jsx)(I,{children:`Узкий контейнер`}),(0,M.jsx)(L,{children:`При недостатке места кнопки автоматически скрываются в дропдаун скрытых действий. Выберите элементы ниже, чтобы увидеть компрессию кнопок.`}),(0,M.jsx)(R,{style:{marginTop:m.x8,marginBottom:m.x8},children:r.map(e=>(0,M.jsx)(z,{$selected:t.has(e.id),onClick:()=>c(e.id),children:e.name},e.id))}),t.size>0&&(0,M.jsx)(y,{containerRef:e,selectedCount:t.size,leftSection:(0,M.jsx)(y.Counter,{selectedCount:t.size,showCheckbox:!0,checked:o,indeterminate:s,onCheckboxChange:e=>l(e.target.checked)}),buttons:[{text:`Экспорт`,onClick:()=>alert(`Экспорт`),view:`secondary`,type:`button`},{text:`Копировать`,onClick:()=>alert(`Копировать`),view:`secondary`,type:`button`},{text:`Переместить`,onClick:()=>alert(`Переместить`),view:`secondary`,type:`button`},{text:`Архивировать`,onClick:()=>alert(`Архивировать`),view:`secondary`,type:`button`},{text:`Заморозить`,onClick:()=>alert(`Заморозить`),view:`secondary`,type:`button`},{type:`button`,text:`Отправить`,view:`accent`,onClick:()=>alert(`Отправить`)}]})]})})}function k(){let e=(0,j.useRef)(null),[t,n]=(0,j.useState)(!1),[r,i]=(0,j.useState)(!1),[a,o]=(0,j.useState)(()=>new Set),s=[{id:1,name:`Документ 1`},{id:2,name:`Документ 2`},{id:3,name:`Документ 3`},{id:4,name:`Документ 4`},{id:5,name:`Документ 5`}],l=a.size===s.length,p=a.size>0&&a.size<s.length,h=l,g=p,v=e=>{let t=new Set(a);t.has(e)?t.delete(e):t.add(e),o(t)},b=e=>{o(e?new Set(s.map(e=>e.id)):new Set)},x=e=>{n(e)};return(0,M.jsxs)(`div`,{style:{height:`100vh`,padding:`20px`,display:`flex`,backgroundColor:`#f5f5f5`},children:[(0,M.jsx)(T,{onToggleCollapse:x,collapseState:[t,n],expandedContent:(0,M.jsxs)(`div`,{style:{padding:m.x8,height:`100%`,display:`flex`,flexDirection:`column`},children:[(0,M.jsx)(I,{style:{fontSize:`18px`,marginBottom:m.x4},children:`Левая панель`}),(0,M.jsx)(L,{style:{fontSize:`14px`,marginBottom:m.x8},children:`В левой панели используется StaticMassActionsPanel с базовыми кнопками`}),(0,M.jsxs)(D,{show:r,children:[(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(d,{})}),(0,M.jsx)(u,{text:`Label 1`,contentLeft:(0,M.jsx)(f,{}),size:`s`,view:`secondary`,onClick:()=>alert(`Label 1`),style:{flexGrow:1}}),(0,M.jsx)(u,{text:`Label 2`,size:`s`,contentLeft:(0,M.jsx)(f,{}),view:`secondary`,onClick:()=>alert(`Label 2`),style:{flexGrow:1}})]})]}),collapsedContent:r&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(d,{})}),(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(f,{})}),(0,M.jsx)(c,{size:`s`,view:`secondary`,children:(0,M.jsx)(f,{})})]})}),(0,M.jsxs)(`div`,{ref:e,style:{flex:1,padding:m.x8,backgroundColor:_.surfaceSolidCard,borderRadius:m.x8,position:`relative`},children:[(0,M.jsx)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:m.x8},children:(0,M.jsx)(I,{style:{fontSize:`20px`,margin:0},children:`Основной контент`})}),(0,M.jsx)(L,{style:{fontSize:`14px`,marginBottom:m.x8},children:`В основном контенте используется адаптивный MassActions. Выберите документ.`}),(0,M.jsx)(`div`,{style:{marginBottom:`16px`},children:(0,M.jsxs)(`div`,{style:{display:`flex`,gap:`16px`},children:[(0,M.jsxs)(u,{onClick:()=>x(!t),children:[t?`Закрыть`:`Открыть`,` левую панель`]}),(0,M.jsxs)(u,{onClick:()=>i(e=>!e),children:[r?`Закрыть`:`Открыть`,` `,`MassActionsStatic в левой части`]})]})}),(0,M.jsx)(R,{children:s.map(e=>(0,M.jsx)(z,{$selected:a.has(e.id),onClick:()=>v(e.id),children:e.name},e.id))}),a.size>0&&(0,M.jsx)(y,{containerRef:e,selectedCount:a.size,leftSection:(0,M.jsx)(y.Counter,{selectedCount:a.size,showCheckbox:!0,checked:h,indeterminate:g,onCheckboxChange:e=>b(e.target.checked)}),buttons:[{text:`Экспорт`,onClick:()=>alert(`Экспорт`),type:`button`,view:`secondary`},{text:`Архивировать`,onClick:()=>alert(`Архивировать`),type:`button`,view:`secondary`},{text:`Копировать`,onClick:()=>alert(`Копировать`),type:`button`,view:`secondary`},{text:`Переместить`,onClick:()=>alert(`Переместить`),type:`button`,view:`secondary`},{view:`accent`,onClick:()=>alert(`Отправить`),type:`button`,text:`Отправить`}]})]})]})}function A(){let e=(0,j.useRef)(null),t=Array.from({length:150},(e,t)=>({id:t+1,name:`Документ ${t+1}`})),[n,r]=(0,j.useState)(()=>new Set(t.map(e=>e.id))),i=n.size===t.length,a=n.size>0&&n.size<t.length,o=e=>{let t=new Set(n);t.has(e)?t.delete(e):t.add(e),r(t)},s=e=>{r(e?new Set(t.map(e=>e.id)):new Set)};return(0,M.jsx)(P,{children:(0,M.jsxs)(F,{ref:e,style:{position:`relative`},children:[(0,M.jsx)(I,{children:`MassActions.Counter — maxCount`}),(0,M.jsxs)(L,{children:[`Выбрано `,n.size,` из `,t.length,`. maxCount = 99, поэтому счётчик показывает «99+». Снимите выделение до ≤ 99, чтобы увидеть точное число.`]}),(0,M.jsx)(R,{style:{maxHeight:260,overflow:`auto`},children:t.map(e=>(0,M.jsx)(z,{$selected:n.has(e.id),onClick:()=>o(e.id),children:e.name},e.id))}),n.size>0&&(0,M.jsx)(y,{containerRef:e,selectedCount:n.size,leftSection:(0,M.jsx)(y.Counter,{selectedCount:n.size,maxCount:99,showCheckbox:!0,checked:i,indeterminate:a,onCheckboxChange:e=>s(e.target.checked)}),buttons:[{text:`Экспорт`,onClick:()=>alert(`Экспорт ${n.size} элементов`),type:`button`,view:`secondary`}]})]})})}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{b(),C(),s(),l(),w(),v(),E(),h(),p(),g(),j=t(r(),1),a(),M=i(),N={title:`Локальные компоненты/MassActions`,component:y,parameters:{docs:{layout:`fullscreen`}},tags:[`!autodocs`]},P=o.div`
  position: relative;
  width: 100%;
  height: 600px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
`,F=o.div`
  width: 90%;
  max-width: 1200px;
  height: 550px;
  background: ${_.surfaceSolidCard};
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
`,I=o.h2`
  margin: 0 0 16px 0;
  color: #333;
  font-size: 24px;
`,L=o.p`
  margin: 0 0 24px 0;
  color: #666;
  font-size: 16px;
`,R=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,z=o.div`
  padding: 16px;
  background: ${({$selected:e})=>e?`#e3f2fd`:`#f5f5f5`};
  border: 2px solid
    ${({$selected:e})=>e?`#2196f3`:`transparent`};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${({$selected:e})=>e?`#bbdefb`:`#eeeeee`};
  }
`,B=`
import { useRef, useState } from 'react';
import { MassActions } from '@ui-kit/components/MassActions';

${x(`packages/storybook/src/stories/MassActions/MassActions.stories.tsx`,`StandaloneExample`)}
`,V=`
import { useRef, useState } from 'react';
import { Button } from '@ui-kit/components/Button';
import { MassActions } from '@ui-kit/components/MassActions';
import { s } from '@ui-kit/constants';

${x(`packages/storybook/src/stories/MassActions/MassActions.stories.tsx`,`ShowPropExample`)}
`,H=`
import { useRef, useState } from 'react';
import { MassActions } from '@ui-kit/components/MassActions';

${x(`packages/storybook/src/stories/MassActions/MassActions.stories.tsx`,`NarrowContainerExample`)}
`,U=`
import { useRef, useState } from 'react';
import { Button } from '@ui-kit/components/Button';
import { IconButton } from '@ui-kit/components/IconButton';
import { LeftPanel } from '@ui-kit/components/LeftPanel';
import { MassActions } from '@ui-kit/components/MassActions';
import { StaticMassActionsPanel } from '@ui-kit/components/StaticMassActionsPanel';
import { s } from '@ui-kit/constants';
import { IconDotsVerticalCenteredOutline, IconPlasma } from '@ui-kit/icons';
import { surfaceSolidCard } from '@ui-kit/tokens';

${x(`packages/storybook/src/stories/MassActions/MassActions.stories.tsx`,`WithLeftPanelExample`)}
`,W=`
import { useRef, useState } from 'react';
import { MassActions } from '@ui-kit/components/MassActions';

${x(`packages/storybook/src/stories/MassActions/MassActions.stories.tsx`,`StandaloneExample`)}
`,G={name:`Standalone MassActions`,...S({previewSource:`shown`,code:B}),render:O},K={name:`С явным контролем видимости (show)`,...S({previewSource:`shown`,code:V}),render:te},q={name:`Узкий контейнер (компрессия)`,...S({previewSource:`shown`,code:H}),render:ne},J={name:`В комбинации с LeftPanel`,...S({previewSource:`shown`,code:U}),render:k},Y={name:`1280 Адаптив`,parameters:{layout:`fullscreen`},globals:{viewport:{value:`mobile`,isRotated:!1}},...S({previewSource:`shown`,code:W}),render:O},X=`
import { useRef, useState } from 'react';
import { MassActions } from '@ui-kit/components/MassActions';

${x(`packages/storybook/src/stories/MassActions/MassActions.stories.tsx`,`CounterMaxCountExample`)}
`,Z={name:`Ограничение счётчика (99+)`,...S({previewSource:`shown`,code:X}),render:A},Q=[`Standalone`,`WithShowProp`,`NarrowContainer`,`WithLeftPanel`,`Adaptive1280`,`CounterMaxCount`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Standalone MassActions',
  ...storySourceDoc({
    previewSource: 'shown',
    code: standalonePreCode
  }),
  render: StandaloneExample
}`,...G.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'С явным контролем видимости (show)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: showPropPreCode
  }),
  render: ShowPropExample
}`,...K.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Узкий контейнер (компрессия)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: narrowContainerPreCode
  }),
  render: NarrowContainerExample
}`,...q.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'В комбинации с LeftPanel',
  ...storySourceDoc({
    previewSource: 'shown',
    code: withLeftPanelPreCode
  }),
  render: WithLeftPanelExample
}`,...J.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: '1280 Адаптив',
  parameters: {
    layout: 'fullscreen'
  },
  globals: {
    viewport: {
      value: 'mobile',
      isRotated: false
    }
  },
  ...storySourceDoc({
    previewSource: 'shown',
    code: adaptive1280PreCode
  }),
  render: StandaloneExample
}`,...Y.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...Y.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Ограничение счётчика (99+)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: counterMaxCountPreCode
  }),
  render: CounterMaxCountExample
}`,...Z.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...Z.parameters?.docs?.description}}}})))()}export{$ as n,ee as t};