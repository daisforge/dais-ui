import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Fi as r,Pi as i}from"./vendor-BDnjTwVb.js";import{_r as a,gr as o,ir as s,rr as c}from"./@salutejs/sdds-finai-CnHR6-r1.js";import{b as l,n as u,t as d,y as f}from"./ModalDF-DoTu1C1F.js";import{f as p,o as m}from"./constants-CxkdQyal.js";import{n as h,t as g}from"./getFuncAsString-2zBKX5zY.js";import{n as _,t as v}from"./storySourceDoc-CZAtbknf.js";import{a as y,n as b,s as x}from"./react-hook-form-DiANGBbi.js";import{i as S,r as C}from"./FormDatePickers-JEGOPyqq.js";function w({stretchField:e,calendarInPortal:t}){let[n,r]=(0,O.useState)(!1),i=()=>r(!1),a=t?`registry-calendar-portal`:void 0,s=x({defaultValues:{period:{dateFrom:``,dateTo:``}}});return(0,k.jsxs)(`div`,{style:{minHeight:`calc(100vh - 2rem)`},children:[(0,k.jsx)(o,{onClick:()=>r(!0),children:`Выбрать период`}),(0,k.jsx)(b,{...s,children:(0,k.jsx)(d,{opened:n,onClose:i,focusTrapSelectors:a?[`#${a}`]:void 0,children:(0,k.jsxs)(d.Main,{style:{width:`min(540px, calc(100vw - 64px))`},children:[(0,k.jsx)(d.Header,{title:`Выберите период формирования реестра`}),(0,k.jsx)(d.Content,{children:(0,k.jsx)(C,{name:`period`,size:`s`,className:`registry-period-field`,stretchField:e,portal:a,zIndex:a?`10001`:void 0,renderFromDate:new Date(2024,5,15),firstPlaceholder:`ДД.ММ.ГГ`,secondPlaceholder:`ДД.ММ.ГГ`})}),(0,k.jsx)(d.Footer,{rightBlock:(0,k.jsxs)(c,{mainAxisGap:p.x4,children:[(0,k.jsx)(o,{size:`s`,view:`secondary`,onClick:i,children:`Отменить`}),(0,k.jsx)(o,{size:`s`,view:`accent`,children:`Сформировать`})]})})]})})})]})}async function T(e){let t=N(e);await j.click(t.getByRole(`button`,{name:`Выбрать период`}));let n=N(e.ownerDocument.body);return await n.findByRole(`heading`,{name:`Выберите период формирования реестра`}),n}async function E(e){let t=e.closest(`.${f.main}`);if(!t)throw Error(`Не найдена основная колонка модального окна`);let{overflowX:n,overflowY:r}=getComputedStyle(t),i=getComputedStyle(e,`::before`),a=parseFloat(i.outlineWidth)+parseFloat(i.outlineOffset),o=e.getBoundingClientRect(),s=t.getBoundingClientRect();await A(n===`visible`||o.left-a>=s.left&&o.right+a<=s.right,`Обводка видна по горизонтали`).toBe(!0),await A(r===`visible`||o.top-a>=s.top&&o.bottom+a<=s.bottom,`Обводка видна по вертикали`).toBe(!0)}function D(e){let t=e.closest(`.${i.datePickerRoot}`),n=t?.querySelector(`[class*="__FloatingTarget"]`)?.firstElementChild,r=t?.closest(`.${f.content}`);if(!n||!r)throw Error(`Не найдены поле диапазона и его контейнер`);return{field:Math.round(n.getBoundingClientRect().width),parent:Math.round(r.getBoundingClientRect().width)}}var O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{h(),v(),a(),r(),s(),u(),l(),m(),S(),O=t(),y(),k=n(),{expect:A,userEvent:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,P=`
import { Button, Flow, FormDatePickerRange, ModalDF, s } from '@daisforge/ui';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

${g(`packages/storybook/src/stories/ModalDF/ModalDF.DatePickerRange.stories.tsx`,`PeriodModalExample`)}
`,F={title:`Локальные компоненты/ModalDF/Выбор периода`,component:w,tags:[`!autodocs`],..._({code:P,previewSource:`shown`})},I={name:`Ширина поля внутри Content`,play:async({canvasElement:e})=>{let[t]=(await T(e)).getAllByRole(`textbox`);if(!t)throw Error(`Не найдено первое поле даты`);let{field:n,parent:r}=D(t);await A(n).toBeLessThan(r)}},L={name:`Поле на всю ширину`,args:{stretchField:!0},play:async({canvasElement:e})=>{let[t]=(await T(e)).getAllByRole(`textbox`);if(!t)throw Error(`Не найдено первое поле даты`);let{field:n,parent:r}=D(t);await A(n).toBe(r),await A(t.closest(`.${i.datePickerRoot}`)).toHaveClass(`registry-period-field`)}},R={name:`Фокус на кнопке в футере`,play:async({canvasElement:e})=>{let t=await T(e),n=t.getByRole(`button`,{name:`Закрыть`}),r=t.getByRole(`button`,{name:`Отменить`}),i=t.getAllByRole(`textbox`)[0];if(!i)throw Error(`Не найдено первое поле даты`);i.focus(),await j.tab({shift:!0}),await A(n).toHaveFocus(),await E(n),t.getByRole(`button`,{name:`Сформировать`}).focus(),await j.tab({shift:!0}),await A(r).toHaveFocus(),await E(r)}},z={name:`Календарь в портале`,args:{stretchField:!0,calendarInPortal:!0},play:async({canvasElement:e})=>{let t=await T(e),[n]=t.getAllByRole(`textbox`);if(!n)throw Error(`Не найдено первое поле даты`);await j.click(n),await j.keyboard(` `);let r=await t.findAllByRole(`grid`);await A(r).toHaveLength(2);let[a]=r;if(!a)throw Error(`Не найдена сетка календаря`);let o=a.closest(`.${i.datePickerRoot}`);await A(o).not.toHaveClass(i.datePickerstretched),await M(async()=>{let{x:e,y:t,width:n,height:r}=a.getBoundingClientRect(),i=a.ownerDocument.elementFromPoint(e+n/2,t+r/2);await A(a.contains(i),`Сетка календаря доступна для клика`).toBe(!0)})}},B=[`FieldWidth`,`StretchedField`,`FooterFocus`,`CalendarInsideContent`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Ширина поля внутри Content',
  play: async ({
    canvasElement
  }) => {
    const page = await openPeriodModal(canvasElement);
    const [startDate] = page.getAllByRole('textbox');
    if (!startDate) throw new Error('Не найдено первое поле даты');
    const {
      field,
      parent
    } = getRangeGeometry(startDate);
    await expect(field).toBeLessThan(parent);
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Поле на всю ширину',
  args: {
    stretchField: true
  },
  play: async ({
    canvasElement
  }) => {
    const page = await openPeriodModal(canvasElement);
    const [startDate] = page.getAllByRole('textbox');
    if (!startDate) throw new Error('Не найдено первое поле даты');
    const {
      field,
      parent
    } = getRangeGeometry(startDate);
    await expect(field).toBe(parent);
    await expect(startDate.closest(\`.\${datePickerClasses.datePickerRoot}\`)).toHaveClass('registry-period-field');
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Фокус на кнопке в футере',
  play: async ({
    canvasElement
  }) => {
    const page = await openPeriodModal(canvasElement);
    const close = page.getByRole('button', {
      name: 'Закрыть'
    });
    const cancel = page.getByRole('button', {
      name: 'Отменить'
    });
    const startDate = page.getAllByRole('textbox')[0];
    if (!startDate) throw new Error('Не найдено первое поле даты');
    startDate.focus();
    await userEvent.tab({
      shift: true
    });
    await expect(close).toHaveFocus();
    await expectUnclippedOutline(close);
    page.getByRole('button', {
      name: 'Сформировать'
    }).focus();
    await userEvent.tab({
      shift: true
    });
    await expect(cancel).toHaveFocus();
    await expectUnclippedOutline(cancel);
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Календарь в портале',
  args: {
    stretchField: true,
    calendarInPortal: true
  },
  play: async ({
    canvasElement
  }) => {
    const page = await openPeriodModal(canvasElement);
    const [startDate] = page.getAllByRole('textbox');
    if (!startDate) throw new Error('Не найдено первое поле даты');
    await userEvent.click(startDate);
    await userEvent.keyboard(' ');
    const grids = await page.findAllByRole('grid');
    await expect(grids).toHaveLength(2);
    const [firstGrid] = grids;
    if (!firstGrid) throw new Error('Не найдена сетка календаря');
    const calendarRoot = firstGrid.closest(\`.\${datePickerClasses.datePickerRoot}\`);
    await expect(calendarRoot).not.toHaveClass(datePickerClasses.datePickerstretched);
    await waitFor(async () => {
      const {
        x,
        y,
        width,
        height
      } = firstGrid.getBoundingClientRect();
      const hit = firstGrid.ownerDocument.elementFromPoint(x + width / 2, y + height / 2);
      await expect(firstGrid.contains(hit), 'Сетка календаря доступна для клика').toBe(true);
    });
  }
}`,...z.parameters?.docs?.source}}}})))()}V();export{z as CalendarInsideContent,I as FieldWidth,R as FooterFocus,L as StretchedField,B as __namedExportsOrder,F as default};