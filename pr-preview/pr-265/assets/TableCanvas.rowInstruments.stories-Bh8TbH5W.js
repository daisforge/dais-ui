import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{C as a,w as o}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{Xt as s,Zt as c,_r as l,at as u,dn as d,gr as f,ot as p,un as m}from"./@salutejs/sdds-finai-JKwX8wTX.js";import{_P as h,dy as g}from"./@salutejs/plasma-icons-Dp8jCdJ_.js";import{n as _}from"./icons-BA4iNoKi.js";import"./color-C4YDvKZV.js";import{n as v,t as y}from"./getFuncAsString-D-hsfUNw.js";import{n as b,t as x}from"./storySourceDoc-CZAtbknf.js";import{i as S,r as C}from"./TableCanvas-DsR8F9vE.js";import{n as w,r as T,t as E}from"./visual-helpers-BY1h4DZt.js";var D=n({Demo:()=>L,Interactions:()=>R,__namedExportsOrder:()=>z,default:()=>I});function O({prefix:e,hoverPaint:t,instruments:n,readyMenu:r=!1,rowGeometry:i=!1,fullscreenPortal:o}){let c=e=>Array.from({length:48},(t,n)=>({id:`${e}-${String(n+1).padStart(2,`0`)}`,task:[`Сверка договоров`,`Проверка лимитов`,`Архивный отчёт`][n]??`Отчёт №${n+1}`,owner:[`Анна Волкова`,`Иван Соколов`,`Мария Лебедева`][n%3]??``,department:[`Финансы`,`Риски`,`Аудит`][n%3]??``,notes:n===2?`Архивная запись без действий`:`Ожидает проверки`,count:0,checked:!1,readOnly:n===2})),l=(0,A.useMemo)(()=>[{key:`id`,name:`ID`,width:84,renderSummaryCell:()=>`Итого`},{key:`task`,name:`Задача`,width:250,renderSummaryCell:({row:e})=>`Записей: ${e.total}`},{key:`owner`,name:`Ответственный`,width:220},{key:`department`,name:`Подразделение`,width:240},{key:`notes`,name:`Примечание`,width:330},{key:`count`,name:`Счётчик`,width:88}],[]),d=(0,A.useCallback)(e=>e.id,[]),p=(0,A.useMemo)(()=>{if(!i)return{};let t=[62,38,48,56,40];return{rowHeight:(e,n,r)=>t[r]??42,stickyRows:t=>t.id===`${e}-01`,mergeCells:{rowKeyGetter:d,mergedCellsRegions:[{rowKeys:[`${e}-04`,`${e}-05`],colKeys:[`id`]}]}}},[d,e,i]),[_,v]=(0,A.useState)(()=>c(e)),[y,b]=(0,A.useState)(`ожидается`),[x,S]=(0,A.useState)(`—`),[w,T]=(0,A.useState)(!1),E=()=>{v(e=>{let[t,n,...r]=e;return t&&n?[n,t,...r]:e})},D=e=>{v(t=>t.filter(t=>t.id!==e))},O=e=>{let t=e.count+1;v(n=>n.map(n=>n.id===e.id?{...n,count:t}:n)),b(`${e.id} · счётчик ${t}`)},k=e=>{v(t=>t.map(t=>t.id===e.id?{...t,checked:!t.checked}:t)),b(`${e.id} · ${e.checked?`снята отметка`:`проверено`}`)},M=(0,A.useCallback)(e=>{let t=e.current?.range;S(t?`${t.width} × ${t.height}`:`—`)},[]),N=({row:e,portalRef:t,opened:n,onOpenChange:r})=>e.readOnly?null:(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(u,{trigger:`hover`,text:`Увеличить счётчик`,usePortal:!0,frame:t,target:(0,j.jsx)(m,{size:`xs`,view:`secondary`,"aria-label":`Увеличить счётчик ${e.id}`,onClick:()=>O(e),children:(0,j.jsx)(g,{size:`xs`})})}),(0,j.jsx)(s,{usePortal:!0,frame:t,opened:n,onToggle:r,closeOnEsc:!1,closeOnOverlayClick:!0,placement:`bottom-end`,offset:[0,6],target:(0,j.jsx)(m,{size:`xs`,view:`secondary`,"aria-label":`Открыть действия ${e.id}`,"aria-haspopup":`dialog`,"aria-expanded":n,children:(0,j.jsx)(h,{size:`xs`})}),children:(0,j.jsxs)(`div`,{role:`dialog`,"aria-label":`Действия для ${e.id}`,style:{display:`grid`,gap:8,padding:12,width:236,backgroundColor:a.surfaceSolidCard,borderRadius:12,color:a.textPrimary,fontFamily:`"SB Sans Text", Arial, sans-serif`,fontSize:14},children:[(0,j.jsxs)(`strong`,{children:[e.id,` · `,e.task]}),(0,j.jsx)(f,{size:`xs`,view:`secondary`,onClick:()=>k(e),children:e.checked?`Снять отметку`:`Отметить проверенным`}),(0,j.jsx)(f,{size:`xs`,view:`secondary`,onClick:E,children:`Поменять первые две строки`}),(0,j.jsx)(f,{size:`xs`,view:`secondary`,onClick:()=>D(e.id),children:`Убрать текущую строку`}),(0,j.jsx)(f,{size:`xs`,view:`secondary`,onClick:()=>r(!1),children:`Закрыть действия`})]})})]}),P=(()=>{if(n)return r?{mode:`hover`,rowKeyGetter:d,getRowDropdownConfig:({row:e})=>({items:e.readOnly?[]:[{value:`increment`,label:`Увеличить счётчик ${e.id}`,onItemSelect:()=>O(e)},{value:`checked`,label:e.checked?`Снять отметку`:`Отметить проверенным`,onItemSelect:()=>k(e)}]})}:{rowKeyGetter:d,renderActions:N}})();return(0,j.jsxs)(`section`,{"aria-label":e===`A`?`Основная таблица`:`Вторая таблица`,style:{width:`min(100%, 900px)`,display:`grid`,gap:8},children:[e===`A`&&(0,j.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,j.jsx)(f,{size:`xs`,view:`secondary`,onClick:()=>T(!0),children:`Развернуть основную таблицу`}),(0,j.jsx)(f,{size:`xs`,view:`secondary`,onClick:E,children:`Поменять первые две строки`}),(0,j.jsx)(f,{size:`xs`,view:`secondary`,onClick:()=>{_[0]&&D(_[0].id)},children:`Убрать первую строку`})]}),(0,j.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16},children:[(0,j.jsxs)(`span`,{role:`status`,children:[`Действие: `,y]}),(0,j.jsxs)(`span`,{children:[`Выделение: `,x]})]}),(0,j.jsx)(C,{columnConfig:l,rows:_,bottomSummaryRows:[{total:_.length}],tableConfig:{containerStyle:{height:e===`A`?330:200},headerRowHeight:34,rowHeight:42,...p,summaryRows:{showDefault:!0,showInControl:!1},hoverEffects:{row:t},cellsSelection:{mode:`range-cell`,onChange:M},fullScreenEnabled:o?{state:[w,T],showInControl:w,portal:o}:void 0,rowInstruments:P}})]})}function k({rowGeometry:e=!1,showSecondTable:t=!0}){let n=(0,A.useId)(),[r,i]=(0,A.useState)(!0),[o,s]=(0,A.useState)(!0),[c,l]=(0,A.useState)(!0),[u,d]=(0,A.useState)(t),[f,p]=(0,A.useState)(!1),[m,h]=(0,A.useState)(null);return(0,j.jsxs)(`div`,{style:{display:`grid`,gap:12,color:a.textPrimary,fontFamily:`"SB Sans Text", Arial, sans-serif`,fontSize:14},children:[(0,j.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16},children:[(0,j.jsxs)(`label`,{htmlFor:`${n}-paint`,children:[(0,j.jsx)(`input`,{type:`checkbox`,id:`${n}-paint`,checked:r,onChange:e=>i(e.target.checked)}),`Подсветка строки`]}),(0,j.jsxs)(`label`,{htmlFor:`${n}-primary`,children:[(0,j.jsx)(`input`,{type:`checkbox`,id:`${n}-primary`,checked:o,onChange:e=>s(e.target.checked)}),`Инструменты в основной таблице`]}),(0,j.jsxs)(`label`,{htmlFor:`${n}-show-secondary`,children:[(0,j.jsx)(`input`,{type:`checkbox`,id:`${n}-show-secondary`,checked:u,onChange:e=>d(e.target.checked)}),`Показать вторую таблицу`]}),u&&(0,j.jsxs)(`label`,{htmlFor:`${n}-secondary`,children:[(0,j.jsx)(`input`,{type:`checkbox`,id:`${n}-secondary`,checked:c,onChange:e=>l(e.target.checked)}),`Инструменты во второй таблице`]}),u&&c&&(0,j.jsxs)(`label`,{htmlFor:`${n}-ready-menu`,children:[(0,j.jsx)(`input`,{type:`checkbox`,id:`${n}-ready-menu`,checked:f,onChange:e=>p(e.target.checked)}),`Готовое меню во второй таблице`]})]}),(0,j.jsx)(O,{prefix:`A`,hoverPaint:r,instruments:o,rowGeometry:e,fullscreenPortal:m}),u&&(0,j.jsx)(O,{prefix:`B`,hoverPaint:r,instruments:c,readyMenu:f}),(0,j.jsx)(`div`,{ref:h,role:`region`,"aria-label":`Пользовательский полноэкранный контейнер`})]})}var A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{v(),x(),l(),d(),c(),S(),p(),_(),o(),A=t(r(),1),T(),j=i(),{expect:M,userEvent:N,waitFor:P,within:F}=__STORYBOOK_MODULE_TEST__,I={title:`Локальные компоненты/TableCanvas/RowInstruments`,id:`tablecanvas-row-instruments`,args:{rowGeometry:!1,showSecondTable:!0},argTypes:{rowGeometry:{name:`Закрепление, разная высота и объединение строк`},showSecondTable:{control:!1,table:{disable:!0}}},tags:[`!autodocs`]},L={name:`Действия по наведению`,...b({code:`import React, { useCallback, useId, useMemo, useState } from 'react';
import { Button, IconButton, Popover, Tooltip } from '@daisforge/ui';
import { IconDotsVerticalCenteredOutline, IconPlus } from '@daisforge/ui/icons';
import { surfaceSolidCard, textPrimary } from '@daisforge/ui/tokens';
import { type ColumnConfig, type GridSelection, type RowInstrumentsConfig, type RowInstrumentsRenderProps, TableCanvas } from '@daisforge/ui/components/TableCanvas';

type RowInstrumentsStoryArgs = {
  rowGeometry?: boolean;
  showSecondTable?: boolean;
};

${y(`packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx`,`RowInstrumentsTable`)}

${y(`packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx`,`RowInstrumentsDemo`)}
`,previewSource:`hidden`,type:`code`}),render:k},R={name:`Действия и окно строки`,parameters:{...L.parameters,screenshot:{keepState:!0}},render:()=>(0,j.jsx)(k,{}),play:async({canvasElement:e,step:t})=>{let n=F(e),r=n.getByRole(`region`,{name:`Основная таблица`}),i=F(r),a=await E(r);await P(()=>M(a.getBoundingClientRect().height).toBeGreaterThan(160));let o=(e,t=a)=>{let{left:n,top:r}=t.getBoundingClientRect();w(t,{x:n+42,y:r+34+42*e+21})},s=e=>i.findByRole(`button`,{name:`Открыть действия ${e}`}),c={name:`Действия для A-02`},l=async e=>{let{left:t,top:n,width:r,height:i}=e.getBoundingClientRect();await N.pointer({target:e,keys:`[MouseLeft]`,coords:{clientX:t+r/2,clientY:n+i/2}})};await t(`Кнопка меняет счётчик только выбранной строки`,async()=>{let e=await P(()=>(o(0),i.getByRole(`button`,{name:`Увеличить счётчик A-01`})));await l(e),await P(()=>M(i.getByRole(`status`)).toHaveTextContent(`Действие: A-01 · счётчик 1`))}),await t(`Окно остаётся на своей записи при наведении на другую строку`,async()=>{o(1),await l(await s(`A-02`));let e=await i.findByRole(`dialog`,c);o(0),await M(e).toBeVisible(),await M(i.queryByRole(`button`,{name:`Открыть действия A-01`})).not.toBeInTheDocument()}),await t(`Escape закрывает окно, а архивная строка остаётся без действий`,async()=>{let e=i.getByRole(`dialog`,c);F(e).getByRole(`button`,{name:`Закрыть действия`}).focus(),await N.keyboard(`{Escape}`),await P(()=>M(i.queryByRole(`dialog`,c)).not.toBeInTheDocument()),await M(await s(`A-02`)).toHaveFocus(),await N.keyboard(`{Escape}`),await M(r.querySelector(`canvas[tabindex]`)).toHaveFocus(),o(2),await P(()=>M(i.queryByRole(`group`,{name:`Инструменты строки`})).not.toBeInTheDocument())}),await t(`Готовое меню меняет запись второй таблицы`,async()=>{await N.click(n.getByRole(`checkbox`,{name:`Готовое меню во второй таблице`}));let e=n.getByRole(`region`,{name:`Вторая таблица`}),t=F(e),r=await E(e);o(0,r),await l(await t.findByRole(`combobox`,{name:`Действия строки`})),await l(await t.findByText(`Увеличить счётчик B-01`)),await P(()=>M(t.getByRole(`status`)).toHaveTextContent(`Действие: B-01 · счётчик 1`)),await M(i.getByRole(`status`)).toHaveTextContent(`Действие: A-01 · счётчик 1`)}),o(1),await l(await s(`A-02`)),await M(await i.findByRole(`dialog`,c)).toBeVisible()}},z=[`Demo`,`Interactions`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Действия по наведению',
  ...storySourceDoc({
    code: \`import React, { useCallback, useId, useMemo, useState } from 'react';
import { Button, IconButton, Popover, Tooltip } from '@daisforge/ui';
import { IconDotsVerticalCenteredOutline, IconPlus } from '@daisforge/ui/icons';
import { surfaceSolidCard, textPrimary } from '@daisforge/ui/tokens';
import { type ColumnConfig, type GridSelection, type RowInstrumentsConfig, type RowInstrumentsRenderProps, TableCanvas } from '@daisforge/ui/components/TableCanvas';

type RowInstrumentsStoryArgs = {
  rowGeometry?: boolean;
  showSecondTable?: boolean;
};

\${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx', 'RowInstrumentsTable')}

\${getFuncAsString('packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx', 'RowInstrumentsDemo')}
\`,
    previewSource: 'hidden',
    type: 'code'
  }),
  render: RowInstrumentsDemo
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Действия и окно строки',
  parameters: {
    ...Demo.parameters,
    screenshot: {
      keepState: true
    }
  },
  render: () => <RowInstrumentsDemo />,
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
        y: top + 34 + 42 * index + 21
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
        hoverRow(0);
        return withinMain.getByRole('button', {
          name: 'Увеличить счётчик A-01'
        });
      });
      await clickAction(increase);
      await waitFor(() => expect(withinMain.getByRole('status')).toHaveTextContent('Действие: A-01 · счётчик 1'));
    });
    await step('Окно остаётся на своей записи при наведении на другую строку', async () => {
      hoverRow(1);
      await clickAction(await menuButton('A-02'));
      const dialog = await withinMain.findByRole('dialog', dialogName);
      hoverRow(0);
      await expect(dialog).toBeVisible();
      await expect(withinMain.queryByRole('button', {
        name: 'Открыть действия A-01'
      })).not.toBeInTheDocument();
    });
    await step('Escape закрывает окно, а архивная строка остаётся без действий', async () => {
      const dialog = withinMain.getByRole('dialog', dialogName);
      within(dialog).getByRole('button', {
        name: 'Закрыть действия'
      }).focus();
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(withinMain.queryByRole('dialog', dialogName)).not.toBeInTheDocument());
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
      await expect(withinMain.getByRole('status')).toHaveTextContent('Действие: A-01 · счётчик 1');
    });
    hoverRow(1);
    await clickAction(await menuButton('A-02'));
    await expect(await withinMain.findByRole('dialog', dialogName)).toBeVisible();
  }
}`,...R.parameters?.docs?.source}}}})))()}export{B as n,D as t};