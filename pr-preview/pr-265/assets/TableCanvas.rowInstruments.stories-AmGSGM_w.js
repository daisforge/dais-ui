import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{C as a,w as o}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as s,di as c,fi as l,ka as u}from"./@salutejs/sdds-finai-DxnQEKmx.js";import{n as d,t as f}from"./ModalDF-C-KsYPID.js";import{CN as p,Li as m,VL as h,dy as g}from"./@salutejs/plasma-icons-DpcM5iU6.js";import{n as _}from"./icons-GELOxyrp.js";import"./color-C4YDvKZV.js";import{i as v,r as y}from"./TextField-BC2BqDzi.js";import{n as b,t as x}from"./getFuncAsString-B4eybHBk.js";import{n as S,t as C}from"./storySourceDoc-CZAtbknf.js";import{i as w,r as T}from"./TableCanvas-B7lNwfZe.js";import{n as E,r as D,t as O}from"./visual-helpers-BY1h4DZt.js";var k=n({Demo:()=>W,Interactions:()=>Z,MergedCells:()=>G,TallRows:()=>K,Variants:()=>X,__namedExportsOrder:()=>Q,default:()=>z});function A({rowSize:e=`medium`,variant:t=`default`}){let[n,r]=(0,N.useState)(()=>[{id:1,department:`Финансы`,task:`Сверить платежи за месяц`,owner:`Анна Волкова`,status:`В работе`},{id:2,department:`Финансы`,task:`Согласовать бюджет`,owner:`Анна Волкова`,status:`На согласовании`},{id:3,department:`Финансы`,task:`Закрыть отчётный период`,owner:`Иван Соколов`,status:`В очереди`},{id:4,department:`Закупки`,task:`Сравнить предложения`,owner:`Мария Лебедева`,status:`Готово`},{id:5,department:`Закупки`,task:`Составить перечень поставщиков`,owner:`Мария Лебедева`,status:`В работе`},{id:6,department:`Закупки`,task:`Обновить условия поставки`,owner:`Павел Орлов`,status:`На согласовании`},{id:7,department:`Аудит`,task:`Проверить договоры`,owner:`Софья Белова`,status:`В работе`},{id:8,department:`Аудит`,task:`Подготовить заключение`,owner:`Софья Белова`,status:`В очереди`},{id:9,department:`Аудит`,task:`Передать отчёт заказчику`,owner:`Алексей Попов`,status:`В очереди`}]),i=(0,N.useRef)(10),[a,o]=(0,N.useState)(null),[s,c]=(0,N.useState)(()=>new Set),l=(0,N.useCallback)(e=>e.id,[]),d=(0,N.useMemo)(()=>[{key:`department`,name:`Подразделение`,width:160},{key:`owner`,name:`Ответственный`,width:180},{key:`task`,name:`Задача`,width:310},{key:`status`,name:`Статус`,width:200}],[]),g=e=>{let t={...e,id:i.current++,task:`${e.task} (копия)`};r(n=>n.flatMap(n=>n.id===e.id?[n,t]:[n]))},_=e=>{r(t=>t.filter(t=>t.id!==e)),c(t=>{let n=new Set(t);return n.delete(e),n})};return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(T,{columnConfig:d,rows:n,tableConfig:{containerStyle:{height:500,maxWidth:980},rowSize:{default:e,showInControl:!0},rowMarkers:{startIndex:1},selecting:{state:[s,c],rowKeyGetter:l},cellsSelection:{mode:`range-cell`},hoverEffects:{row:!0},mergeCells:t===`merged`?{mergeByCellValues:[`department`,`owner`]}:void 0,rowHeight:t===`tall`?(e,t,n)=>[80,144,240][n%3]??80:void 0,rowInstruments:{rowKeyGetter:l,getRowInstrument:({row:e})=>({label:`Действия: ${e.task}`,items:[{value:`edit`,label:`Редактировать`,contentLeft:(0,P.jsx)(p,{size:`xs`,color:`inherit`}),onItemSelect:()=>o(e)},{value:`duplicate`,label:`Дублировать`,contentLeft:(0,P.jsx)(h,{size:`xs`,color:`inherit`}),onItemSelect:()=>g(e)},{value:`delete`,label:`Удалить строку`,dividerBefore:!0,view:`negative`,contentLeft:(0,P.jsx)(m,{size:`xs`,color:`inherit`}),onItemSelect:()=>_(e.id)}]})}}},e),a&&(0,P.jsx)(f,{opened:!0,onClose:()=>o(null),children:(0,P.jsxs)(f.Main,{children:[(0,P.jsx)(f.Header,{title:`Редактировать задачу`}),(0,P.jsx)(f.Content,{children:(0,P.jsx)(y,{autoFocus:!0,label:`Название задачи`,value:a.task,onChange:e=>o({...a,task:e.target.value})})}),(0,P.jsx)(f.Footer,{rightBlock:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(u,{view:`secondary`,onClick:()=>o(null),children:`Отмена`}),(0,P.jsx)(u,{disabled:!a.task.trim(),onClick:()=>{a?.task.trim()&&(r(e=>e.map(e=>e.id===a.id?{...a,task:a.task.trim()}:e)),o(null))},children:`Сохранить`})]})})]})})]})}function j({prefix:e,hoverPaint:t,instruments:n,rowSize:r,setInstruments:i,readyMenu:o=!1,rowGeometry:s=!1,rowSelection:l=!1,fullscreenPortal:d}){let f=e=>Array.from({length:48},(t,n)=>({id:`${e}-${String(n+1).padStart(2,`0`)}`,task:[`Сверка договоров`,`Проверка лимитов`,`Архивный отчёт`][n]??`Отчёт №${n+1}`,owner:[`Анна Волкова`,`Иван Соколов`,`Мария Лебедева`][n%3]??``,department:[`Финансы`,`Риски`,`Аудит`][n%3]??``,notes:n===2?`Архивная запись без действий`:`Ожидает проверки`,count:0,checked:!1,readOnly:n===2})),p=(0,N.useMemo)(()=>[{key:`id`,name:`ID`,width:84,renderSummaryCell:()=>`Итого`},{key:`task`,name:`Задача`,width:250,renderSummaryCell:({row:e})=>`Записей: ${e.total}`},{key:`owner`,name:`Ответственный`,width:220},{key:`department`,name:`Подразделение`,width:240},{key:`notes`,name:`Примечание`,width:330},{key:`count`,name:`Счётчик`,width:88}],[]),h=(0,N.useCallback)(e=>e.id,[]),_=(0,N.useCallback)(e=>`task-${e.id}`,[]),v=(0,N.useMemo)(()=>{if(!s)return{};let t=[62,38,48,56,40];return{rowHeight:(e,n,r)=>t[r]??42,stickyRows:t=>t.id===`${e}-01`,mergeCells:{rowKeyGetter:h,mergedCellsRegions:[{rowKeys:[`${e}-04`,`${e}-05`],colKeys:[`id`]}]}}},[h,e,s]),[y,b]=(0,N.useState)(()=>f(e)),[x,S]=(0,N.useState)(`ожидается`),[C,w]=(0,N.useState)(0),E=(0,N.useState)(()=>new Set),[D,O]=(0,N.useState)(`—`),[k,A]=(0,N.useState)(!1),j=()=>{b(e=>{let[t,n,...r]=e;return t&&n?[n,t,...r]:e})},M=e=>{b(t=>t.filter(t=>t.id!==e))},F=e=>{let t=e.count+1;b(n=>n.map(n=>n.id===e.id?{...n,count:t}:n)),S(`${e.id} · счётчик ${t}`)},I=e=>{b(t=>t.map(t=>t.id===e.id?{...t,checked:!t.checked}:t)),S(`${e.id} · ${e.checked?`снята отметка`:`проверено`}`)},L=(0,N.useCallback)(e=>{let t=e.current?.range;O(t?`${t.width} × ${t.height}`:`—`),l&&!t&&b(e=>e.map(e=>({...e})))},[l]),R={enabled:[n,i],getRowInstrument:({row:t,rowKey:n})=>t.readOnly?null:o||t.id.endsWith(`-07`)?{onClose:e===`A`?()=>w(e=>e+1):void 0,dropdownProps:{beforeList:(0,P.jsx)(u,{size:`xs`,view:`secondary`,onClick:()=>b(e=>e.map(e=>e.id===t.id?{...e,count:0}:e)),children:`Сбросить счётчик`})},items:[{value:`increment`,label:`Увеличить счётчик ${t.id}`,contentLeft:(0,P.jsx)(g,{size:`xs`}),onItemSelect:()=>F(t)},{value:`checked`,label:t.checked?`Снять отметку`:`Отметить проверенным`,onItemSelect:()=>I(t)},{value:`remove`,label:`Убрать строку`,view:`negative`,dividerBefore:!0,contentLeft:(0,P.jsx)(m,{size:`xs`,color:`inherit`}),onItemSelect:()=>M(t.id)}]}:t.id.endsWith(`-06`)?{icon:g,label:`Увеличить счётчик ${t.id}`,onClick:()=>F(t)}:t.id.endsWith(`-08`)?{label:`Поставить отметку`,renderButton:({buttonProps:e})=>(0,P.jsx)(`button`,{...e,type:`button`,children:`✓`}),onClick:()=>I(t)}:{label:`Открыть действия ${n}`,renderContent:({close:e,portalRef:n})=>(0,P.jsxs)(`div`,{role:`group`,"aria-label":`Действия для ${t.id}`,style:{display:`grid`,gap:8,padding:12,width:236,backgroundColor:a.surfaceSolidCard,borderRadius:12,color:a.textPrimary,fontFamily:`"SB Sans Text", Arial, sans-serif`,fontSize:14},children:[(0,P.jsxs)(`strong`,{children:[t.id,` · `,t.task]}),(0,P.jsxs)(u,{size:`xs`,view:`secondary`,onClick:()=>F(t),children:[`Увеличить счётчик `,t.id]}),(0,P.jsx)(u,{size:`xs`,view:`secondary`,onClick:()=>I(t),children:t.checked?`Снять отметку`:`Отметить проверенным`}),t.id.endsWith(`-01`)&&(0,P.jsx)(c,{portal:n,items:[{value:`check`,label:`Изменить отметку`}],onItemSelect:()=>I(t),children:(0,P.jsx)(u,{size:`xs`,view:`secondary`,"aria-label":`Другие действия`,children:`Другие действия`})}),(0,P.jsx)(u,{size:`xs`,view:`secondary`,onClick:j,children:`Поменять первые две строки`}),(0,P.jsx)(u,{size:`xs`,view:`secondary`,onClick:()=>M(t.id),children:`Убрать текущую строку`}),(0,P.jsx)(u,{size:`xs`,view:`secondary`,onClick:e,children:`Закрыть действия`})]})}};return(0,P.jsxs)(`section`,{"aria-label":e===`A`?`Основная таблица`:`Вторая таблица`,style:{width:`min(100%, 900px)`,display:`grid`,gap:8},children:[e===`A`&&(0,P.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,P.jsx)(u,{size:`xs`,view:`secondary`,onClick:()=>A(!0),children:`Развернуть основную таблицу`}),(0,P.jsx)(u,{size:`xs`,view:`secondary`,onClick:j,children:`Поменять первые две строки`}),(0,P.jsx)(u,{size:`xs`,view:`secondary`,onClick:()=>{y[0]&&M(y[0].id)},children:`Убрать первую строку`})]}),(0,P.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16},children:[(0,P.jsxs)(`span`,{role:`status`,children:[`Действие: `,x]}),(0,P.jsxs)(`span`,{children:[`Выделение: `,D]}),l&&(0,P.jsxs)(`span`,{children:[`Отмечены: `,[...E[0]].join(`, `)||`—`]}),C>0&&(0,P.jsxs)(`span`,{children:[`Закрытий меню: `,C]})]}),(0,P.jsx)(T,{columnConfig:p,rows:y,bottomSummaryRows:[{total:y.length}],tableConfig:{containerStyle:{height:e===`A`?330:200},headerRowHeight:34,rowSize:{default:r,showInControl:!1},...v,selecting:l?{state:E,rowKeyGetter:_}:void 0,summaryRows:{showDefault:!0,showInControl:!1},hoverEffects:{row:t},cellsSelection:{mode:`range-cell`,onChange:L},fullScreenEnabled:d?{state:[k,A],showInControl:k,portal:d}:void 0,rowInstruments:R}},r)]})}function M({rowSize:e=`medium`,rowGeometry:t=!1,rowSelection:n=!1,showSecondTable:r=!1}){let i=(0,N.useId)(),[o,s]=(0,N.useState)(!0),[c,l]=(0,N.useState)(!0),[u,d]=(0,N.useState)(!0),[f,p]=(0,N.useState)(r),[m,h]=(0,N.useState)(!1),[g,_]=(0,N.useState)(null);return(0,P.jsxs)(`div`,{style:{display:`grid`,gap:12,color:a.textPrimary,fontFamily:`"SB Sans Text", Arial, sans-serif`,fontSize:14},children:[(0,P.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16},children:[(0,P.jsxs)(`label`,{htmlFor:`${i}-paint`,children:[(0,P.jsx)(`input`,{type:`checkbox`,id:`${i}-paint`,checked:o,onChange:e=>s(e.target.checked)}),`Подсветка строки`]}),(0,P.jsxs)(`label`,{htmlFor:`${i}-primary`,children:[(0,P.jsx)(`input`,{type:`checkbox`,id:`${i}-primary`,checked:c,onChange:e=>l(e.target.checked)}),`Инструменты в основной таблице`]}),(0,P.jsxs)(`label`,{htmlFor:`${i}-show-secondary`,children:[(0,P.jsx)(`input`,{type:`checkbox`,id:`${i}-show-secondary`,checked:f,onChange:e=>p(e.target.checked)}),`Показать вторую таблицу`]}),f&&(0,P.jsxs)(`label`,{htmlFor:`${i}-secondary`,children:[(0,P.jsx)(`input`,{type:`checkbox`,id:`${i}-secondary`,checked:u,onChange:e=>d(e.target.checked)}),`Инструменты во второй таблице`]}),f&&u&&(0,P.jsxs)(`label`,{htmlFor:`${i}-ready-menu`,children:[(0,P.jsx)(`input`,{type:`checkbox`,id:`${i}-ready-menu`,checked:m,onChange:e=>h(e.target.checked)}),`Готовое меню во второй таблице`]})]}),(0,P.jsx)(j,{prefix:`A`,hoverPaint:o,instruments:c,setInstruments:l,rowSize:e,rowGeometry:t,rowSelection:n,fullscreenPortal:g}),f&&(0,P.jsx)(j,{prefix:`B`,hoverPaint:o,instruments:u,setInstruments:d,rowSize:e,readyMenu:m}),(0,P.jsx)(`div`,{ref:_,role:`region`,"aria-label":`Пользовательский полноэкранный контейнер`})]})}var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{b(),C(),s(),l(),d(),w(),v(),_(),o(),N=t(r(),1),D(),P=i(),{expect:F,userEvent:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,z={title:`Organisms/TableCanvas/RowInstruments`,id:`tablecanvas-row-instruments`,args:{rowSize:`medium`},argTypes:{rowSize:{name:`Размер строки`,options:[`small`,`medium`,`big`],control:`radio`},rowSelection:{control:!1,table:{disable:!0}},rowGeometry:{control:!1,table:{disable:!0}},showSecondTable:{control:!1,table:{disable:!0}}},tags:[`!autodocs`]},B=`import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Button, ModalDF, TextField } from '@daisforge/ui';
import { IconCopyOutline, IconEditOutline, IconTrashOutline } from '@daisforge/ui/icons';
import { type ColumnConfig, type RowInstrumentsConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

${x(`packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx`,`RowMenuExample`)}`,V=`${B}

export const Example = () => <RowMenuExample />;`,H=`${B}

export const Example = () => <RowMenuExample variant="merged" />;`,U=`${B}

export const Example = () => <RowMenuExample variant="tall" />;`,W={...S({code:V,previewSource:`hidden`,type:`code`}),name:`Меню действий строки`,render:({rowSize:e})=>(0,P.jsx)(A,{rowSize:e})},G={...S({code:H,previewSource:`hidden`,type:`code`}),name:`Объединённые ячейки`,render:({rowSize:e})=>(0,P.jsx)(A,{rowSize:e,variant:`merged`})},K={...S({code:U,previewSource:`hidden`,type:`code`}),name:`Высокие строки`,render:({rowSize:e})=>(0,P.jsx)(A,{rowSize:e,variant:`tall`})},q=`import React, { useCallback, useId, useMemo, useState } from 'react';
import { Button, Dropdown } from '@daisforge/ui';
import { IconPlus, IconTrashOutline } from '@daisforge/ui/icons';
import { surfaceSolidCard, textPrimary } from '@daisforge/ui/tokens';
import { type ColumnConfig, type GridSelection, type RowInstrumentsConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

type RowInstrumentsStoryArgs = {
  rowSize?: 'small' | 'medium' | 'big';
  rowGeometry?: boolean;
  rowSelection?: boolean;
  showSecondTable?: boolean;
};

${x(`packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx`,`RowInstrumentsTable`)}

${x(`packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx`,`RowInstrumentsDemo`)}`,J=`${q}

export const Example = () => <RowInstrumentsDemo />;`,Y=`${q}

export const Example = () => <RowInstrumentsDemo showSecondTable />;`,X={name:`Одиночное действие и Popover`,args:{rowGeometry:!1,rowSelection:!1,showSecondTable:!1},argTypes:{rowSelection:{name:`Чекбоксы строк`,control:`boolean`,table:{disable:!1}},rowGeometry:{name:`Закрепление, разная высота и объединение строк`,control:`boolean`,table:{disable:!1}}},...S({code:J,previewSource:`hidden`,type:`code`}),render:M},Z={name:`Проверка двух таблиц`,parameters:{docs:{canvas:{sourceState:`hidden`},source:S({code:Y,type:`code`},`lastLevel`)},screenshot:{keepState:!0}},render:()=>(0,P.jsx)(M,{showSecondTable:!0}),play:async({canvasElement:e,step:t})=>{let n=R(e),r=n.getByRole(`region`,{name:`Основная таблица`}),i=R(r),a=await O(r);await L(()=>F(a.getBoundingClientRect().height).toBeGreaterThan(160));let o=(e,t=a)=>{let{left:n,top:r}=t.getBoundingClientRect();E(t,{x:n+42,y:r+34+32*e+16})},s=e=>i.findByRole(`button`,{name:`Открыть действия ${e}`}),c={name:`Действия для A-02`},l=async e=>{let{left:t,top:n,width:r,height:i}=e.getBoundingClientRect();await I.pointer({target:e,keys:`[MouseLeft]`,coords:{clientX:t+r/2,clientY:n+i/2}})};await t(`Кнопка меняет счётчик только выбранной строки`,async()=>{let e=await L(()=>(o(5),i.getByRole(`button`,{name:`Увеличить счётчик A-06`})));await l(e),await L(()=>F(i.getByRole(`status`)).toHaveTextContent(`Действие: A-06 · счётчик 1`))}),await t(`Окно остаётся на своей записи при наведении на другую строку`,async()=>{o(1),await l(await s(`A-02`));let e=await i.findByRole(`group`,c);o(0),await F(e).toBeVisible(),await F(i.getByRole(`dialog`)).toContainElement(e),await F(i.queryByRole(`button`,{name:`Открыть действия A-01`})).not.toBeInTheDocument()}),await t(`Escape закрывает окно, а архивная строка остаётся без действий`,async()=>{let e=i.getByRole(`group`,c);R(e).getByRole(`button`,{name:`Закрыть действия`}).focus(),await I.keyboard(`{Escape}`),await L(()=>F(i.queryByRole(`group`,c)).not.toBeInTheDocument()),await F(await s(`A-02`)).toHaveFocus(),await I.keyboard(`{Escape}`),await F(r.querySelector(`canvas[tabindex]`)).toHaveFocus(),o(2),await L(()=>F(i.queryByRole(`group`,{name:`Инструменты строки`})).not.toBeInTheDocument())}),await t(`Готовое меню меняет запись второй таблицы`,async()=>{await I.click(n.getByRole(`checkbox`,{name:`Готовое меню во второй таблице`}));let e=n.getByRole(`region`,{name:`Вторая таблица`}),t=R(e),r=await O(e);o(0,r),await l(await t.findByRole(`combobox`,{name:`Действия строки`})),await l(await t.findByText(`Увеличить счётчик B-01`)),await L(()=>F(t.getByRole(`status`)).toHaveTextContent(`Действие: B-01 · счётчик 1`)),await F(i.getByRole(`status`)).toHaveTextContent(`Действие: A-06 · счётчик 1`)}),o(1),await l(await s(`A-02`)),await F(await i.findByRole(`group`,c)).toBeVisible()}},Q=[`Demo`,`MergedCells`,`TallRows`,`Variants`,`Interactions`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: demoCode,
    previewSource: 'hidden',
    type: 'code'
  }),
  name: 'Меню действий строки',
  render: ({
    rowSize
  }) => <RowMenuExample rowSize={rowSize} />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: mergedCode,
    previewSource: 'hidden',
    type: 'code'
  }),
  name: 'Объединённые ячейки',
  render: ({
    rowSize
  }) => <RowMenuExample rowSize={rowSize} variant="merged" />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    code: tallCode,
    previewSource: 'hidden',
    type: 'code'
  }),
  name: 'Высокие строки',
  render: ({
    rowSize
  }) => <RowMenuExample rowSize={rowSize} variant="tall" />
}`,...K.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Одиночное действие и Popover',
  args: {
    rowGeometry: false,
    rowSelection: false,
    showSecondTable: false
  },
  argTypes: {
    rowSelection: {
      name: 'Чекбоксы строк',
      control: 'boolean',
      table: {
        disable: false
      }
    },
    rowGeometry: {
      name: 'Закрепление, разная высота и объединение строк',
      control: 'boolean',
      table: {
        disable: false
      }
    }
  },
  ...storySourceDoc({
    code: variantsCode,
    previewSource: 'hidden',
    type: 'code'
  }),
  render: RowInstrumentsDemo
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Проверка двух таблиц',
  parameters: {
    docs: {
      canvas: {
        sourceState: 'hidden'
      },
      source: storySourceDoc({
        code: interactionsCode,
        type: 'code'
      }, 'lastLevel')
    },
    screenshot: {
      keepState: true
    }
  },
  render: () => <RowInstrumentsDemo showSecondTable />,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const main = canvas.getByRole('region', {
      name: 'Основная таблица'
    });
    const withinMain = within(main);
    const grid = await getGridTarget(main);
    await waitFor(() => expect(grid.getBoundingClientRect().height).toBeGreaterThan(160));
    const hoverRow = (index: number, target = grid) => {
      const {
        left,
        top
      } = target.getBoundingClientRect();
      hover(target, {
        x: left + 42,
        y: top + 34 + 32 * index + 16
      });
    };
    const menuButton = (rowId: string) => withinMain.findByRole('button', {
      name: \`Открыть действия \${rowId}\`
    });
    const dialogName = {
      name: 'Действия для A-02'
    };
    const clickAction = async (target: HTMLElement) => {
      const {
        left,
        top,
        width,
        height
      } = target.getBoundingClientRect();
      await userEvent.pointer({
        target,
        keys: '[MouseLeft]',
        coords: {
          clientX: left + width / 2,
          clientY: top + height / 2
        }
      });
    };
    await step('Кнопка меняет счётчик только выбранной строки', async () => {
      const increase = await waitFor(() => {
        hoverRow(5);
        return withinMain.getByRole('button', {
          name: 'Увеличить счётчик A-06'
        });
      });
      await clickAction(increase);
      await waitFor(() => expect(withinMain.getByRole('status')).toHaveTextContent('Действие: A-06 · счётчик 1'));
    });
    await step('Окно остаётся на своей записи при наведении на другую строку', async () => {
      hoverRow(1);
      await clickAction(await menuButton('A-02'));
      const dialog = await withinMain.findByRole('group', dialogName);
      hoverRow(0);
      await expect(dialog).toBeVisible();
      await expect(withinMain.getByRole('dialog')).toContainElement(dialog);
      await expect(withinMain.queryByRole('button', {
        name: 'Открыть действия A-01'
      })).not.toBeInTheDocument();
    });
    await step('Escape закрывает окно, а архивная строка остаётся без действий', async () => {
      const dialog = withinMain.getByRole('group', dialogName);
      within(dialog).getByRole('button', {
        name: 'Закрыть действия'
      }).focus();
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(withinMain.queryByRole('group', dialogName)).not.toBeInTheDocument());
      await expect(await menuButton('A-02')).toHaveFocus();
      await userEvent.keyboard('{Escape}');
      await expect(main.querySelector('canvas[tabindex]')).toHaveFocus();
      hoverRow(2);
      await waitFor(() => expect(withinMain.queryByRole('group', {
        name: 'Инструменты строки'
      })).not.toBeInTheDocument());
    });
    await step('Готовое меню меняет запись второй таблицы', async () => {
      await userEvent.click(canvas.getByRole('checkbox', {
        name: 'Готовое меню во второй таблице'
      }));
      const second = canvas.getByRole('region', {
        name: 'Вторая таблица'
      });
      const withinSecond = within(second);
      const secondGrid = await getGridTarget(second);
      hoverRow(0, secondGrid);
      await clickAction(await withinSecond.findByRole('combobox', {
        name: 'Действия строки'
      }));
      await clickAction(await withinSecond.findByText('Увеличить счётчик B-01'));
      await waitFor(() => expect(withinSecond.getByRole('status')).toHaveTextContent('Действие: B-01 · счётчик 1'));
      await expect(withinMain.getByRole('status')).toHaveTextContent('Действие: A-06 · счётчик 1');
    });
    hoverRow(1);
    await clickAction(await menuButton('A-02'));
    await expect(await withinMain.findByRole('group', dialogName)).toBeVisible();
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,k as t};