import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{n as s,t as c}from"./Switch-ppxVFqv3.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";import{n as d,t as f}from"./DocStoryTemplate-V-GKNqjS.js";import{i as p,r as m}from"./TableCanvas-iZ1C8MYX.js";var h=n({CoverOverlay:()=>S,IsLoading:()=>b,__namedExportsOrder:()=>C,default:()=>v}),g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),d(),u(),s(),p(),g=t(r(),1),_=i(),v={title:`Локальные компоненты/TableCanvas/IsLoading`,tags:[`!autodocs`],parameters:{docs:{page:f},screenshot:{skip:!0,skipReason:`Пробел покрытия: пока нет фиксированного состояния загрузчика и проверок в play`}}},y=`
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

`,b={...l({preCode:y,previewSource:`shown`}),name:`IsLoading`,render:()=>{let[e]=(0,g.useState)(o),[t,n]=(0,g.useState)(!1),r=(0,g.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{style:{width:`fit-content`},label:t?`Скрыть overlay`:`Показать overlay`,checked:t,onChange:()=>n(e=>!e)}),(0,_.jsx)(m,{tableConfig:{containerStyle:{height:500},isLoading:{boolean:!0,skeletonRowsCount:5},loadingOverlay:{active:t,showSubtitleDelay:3e3,subtitle:`Данные обрабатываются, обычно это занимает не более 10 секунд`}},columnConfig:r,rows:e})]})}},x=`
import { Switch } from '@daisforge/ui/components/Switch';
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import React, { useMemo, useRef, useState } from 'react';

`,S={...l({preCode:x,previewSource:`shown`}),name:`Оверлей поверх таблицы (mode: cover)`,render:()=>{let[e,t]=(0,g.useState)(o),n=(0,g.useState)(()=>new Set),[r,i]=n,[a,s]=(0,g.useState)(!1),l=(0,g.useRef)(),u=(0,g.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{style:{width:`fit-content`},label:`Показать оверлей`,checked:a,onChange:()=>s(e=>!e)}),(0,_.jsx)(m,{tableConfig:{containerStyle:{height:500},fullScreenEnabled:!0,selecting:{state:n,rowKeyGetter:e=>e.id},controlBlock:{massActionPanel:{buttons:[{type:`button`,text:`Удалить выбранные`,view:`secondary`,onClick:()=>{s(!0),clearTimeout(l.current),l.current=setTimeout(()=>{t(e=>e.filter(e=>!r.has(e.id))),i(new Set),s(!1)},3e3)}}]}},loadingOverlay:{mode:`cover`,active:a,showSubtitleDelay:1e3,subtitle:`Обычно это занимает не более 10 секунд`}},columnConfig:u,rows:e})]})}},C=[`IsLoading`,`CoverOverlay`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'IsLoading',
  render: () => {
    const [rows] = useState(createRows);
    const [isVisibleLoadingOverlay, setIsVisibleLoadingOverlay] = useState(false);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }], []);
    return <>
        <Switch style={{
        width: 'fit-content'
      }} label={isVisibleLoadingOverlay ? 'Скрыть overlay' : 'Показать overlay'} checked={isVisibleLoadingOverlay} onChange={() => setIsVisibleLoadingOverlay(prev => !prev)} />
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 500
        },
        isLoading: {
          boolean: true,
          skeletonRowsCount: 5
        },
        loadingOverlay: {
          active: isVisibleLoadingOverlay,
          showSubtitleDelay: 3000,
          subtitle: 'Данные обрабатываются, обычно это занимает не более 10 секунд'
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: coverPreCode,
    previewSource: 'shown'
  }),
  name: 'Оверлей поверх таблицы (mode: cover)',
  render: () => {
    const [rows, setRows] = useState(createRows);
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    const [selectedRows, setSelectedRows] = selectingRowStateAndSetter;
    const [isUpdating, setIsUpdating] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout>>();
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);

    // Имитация запроса на удаление: пока он идёт, таблица закрыта оверлеем,
    // но не размонтируется — прокрутка и выделение остаются на месте.
    const deleteSelected = () => {
      setIsUpdating(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setRows(prev => prev.filter(row => !selectedRows.has(row.id)));
        setSelectedRows(new Set());
        setIsUpdating(false);
      }, 3000);
    };
    return <>
        <Switch style={{
        width: 'fit-content'
      }} label="Показать оверлей" checked={isUpdating} onChange={() => setIsUpdating(prev => !prev)} />
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 500
        },
        fullScreenEnabled: true,
        selecting: {
          state: selectingRowStateAndSetter,
          rowKeyGetter: row => row.id
        },
        controlBlock: {
          massActionPanel: {
            buttons: [{
              type: 'button',
              text: 'Удалить выбранные',
              view: 'secondary',
              onClick: deleteSelected
            }]
          }
        },
        loadingOverlay: {
          mode: 'cover',
          active: isUpdating,
          showSubtitleDelay: 1000,
          subtitle: 'Обычно это занимает не более 10 секунд'
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,h as t};