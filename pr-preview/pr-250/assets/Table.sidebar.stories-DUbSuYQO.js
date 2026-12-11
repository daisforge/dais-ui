import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{_r as s,gr as c}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{A4 as l,O3 as u}from"./@salutejs/plasma-icons-B_3osNH7.js";import{n as d}from"./icons-Bnjzb0X9.js";import{n as f,t as p}from"./Table-DfB_CO1y.js";import{n as m,t as h}from"./storySourceDoc-CZAtbknf.js";import{n as g,t as _}from"./DocStoryTemplate-BtMPQhPX.js";var v=n({ActiveTabCallback:()=>E,ControlledActiveTab:()=>T,DefaultOpen:()=>w,WithCustomTab:()=>C,__namedExportsOrder:()=>D,default:()=>x}),y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{a(),g(),h(),s(),f(),d(),y=t(r(),1),b=i(),x={title:`Локальные компоненты/Table/Sidebar`,parameters:{docs:{page:_}},tags:[`!autodocs`]},S=`
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  ColumnConfig,
  ColumnOrColumnGroupConfig,
  RenderCellProps,
  RowHeightFunc,
  SIZES,
  Select,
  Switch,
  Table,
  TextField,
} from '@daisforge/ui';
import { IconAddOutline, IconBoxOutline, IconSber } from '@daisforge/ui/icons';
`,C={name:`С кастомной вкладкой`,...m({preCode:S,previewSource:`shown`}),render:()=>{let[e]=(0,y.useState)(o),[t,n]=(0,y.useState)(()=>new Set),[r,i]=(0,y.useState)({}),a=(0,y.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,b.jsx)(p,{tableConfig:{sidebarConfig:{customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,b.jsx)(l,{size:`s`}),content:(0,b.jsx)(()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`p`,{children:[`Всего строк: `,e.length]}),(0,b.jsxs)(`p`,{children:[`Выбрано строк: `,t.size]})]}),{}),title:`Информация`,showInSidebar:!0}]},selecting:{state:[t,n],rowKeyGetter:e=>e.id.toString()},filtering:{state:[r,i]}},columnConfig:a,rows:e})}},w={name:`Открыт по умолчанию на кастомной вкладке`,...m({preCode:S,previewSource:`shown`}),render:()=>{let[e]=(0,y.useState)(o),t=(0,y.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,b.jsx)(p,{tableConfig:{sidebarConfig:{defaultOpen:!0,defaultActiveTabId:`customInfo`,customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,b.jsx)(l,{size:`s`}),content:(0,b.jsx)(`p`,{children:`Эта вкладка открыта сразу при первом рендере.`}),title:`Информация`,showInSidebar:!0}]}},columnConfig:t,rows:e})}},T={name:`Внешнее управление активной вкладкой`,...m({preCode:S,previewSource:`shown`}),render:()=>{let[e]=(0,y.useState)(o),[t,n]=(0,y.useState)(!1),[r,i]=(0,y.useState)(null),a=(0,y.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]),s=e=>{i(e),n(!0)};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{style:{display:`flex`,gap:8,marginBottom:12},children:[(0,b.jsx)(c,{onClick:()=>s(`customInfo`),children:`Инфо`}),(0,b.jsx)(c,{onClick:()=>s(`customSettings`),children:`Настройки`}),(0,b.jsx)(c,{onClick:()=>n(!1),children:`Закрыть`})]}),(0,b.jsx)(p,{tableConfig:{sidebarConfig:{openState:[t,n],activeTabState:[r,i],customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,b.jsx)(l,{size:`s`}),content:(0,b.jsx)(`p`,{children:`Вкладка «Информация».`}),title:`Информация`,showInSidebar:!0},{id:`customSettings`,label:`Настройки`,icon:(0,b.jsx)(u,{size:`s`}),content:(0,b.jsx)(`p`,{children:`Вкладка «Настройки».`}),title:`Настройки`,showInSidebar:!0}]}},columnConfig:a,rows:e})]})}},E={name:`Колбэк активной вкладки`,...m({preCode:S,previewSource:`shown`}),render:()=>{let[e]=(0,y.useState)(o),[t,n]=(0,y.useState)(null),r=(0,y.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`}],[]);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`p`,{style:{marginBottom:12},children:[`Активная вкладка: `,(0,b.jsx)(`b`,{children:t??`нет (сайдбар закрыт)`})]}),(0,b.jsx)(p,{tableConfig:{sidebarConfig:{onActiveTabChange:(e,t)=>n(t?.title??e),customTabs:[{id:`customInfo`,label:`Информация`,icon:(0,b.jsx)(l,{size:`s`}),content:(0,b.jsx)(`p`,{children:`Вкладка «Информация».`}),title:`Информация`,showInSidebar:!0},{id:`customSettings`,label:`Настройки`,icon:(0,b.jsx)(u,{size:`s`}),content:(0,b.jsx)(`p`,{children:`Вкладка «Настройки».`}),title:`Настройки`,showInSidebar:!0}]}},columnConfig:r,rows:e})]})}},D=[`WithCustomTab`,`DefaultOpen`,`ControlledActiveTab`,`ActiveTabCallback`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'С кастомной вкладкой',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [selectedRows, setSelectedRows] = useState<ReadonlySet<string>>(() => new Set());
    const [filters, setFilters] = useState({});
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
    const CustomInfoTab = () => <>
        <p>Всего строк: {rows.length}</p>
        <p>Выбрано строк: {selectedRows.size}</p>
      </>;
    return <Table tableConfig={{
      sidebarConfig: {
        customTabs: [{
          id: 'customInfo',
          label: 'Информация',
          icon: <IconInfo size="s" />,
          content: <CustomInfoTab />,
          title: 'Информация',
          showInSidebar: true
        }]
      },
      selecting: {
        state: [selectedRows, setSelectedRows],
        rowKeyGetter: row => row.id.toString()
      },
      filtering: {
        state: [filters, setFilters]
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Открыт по умолчанию на кастомной вкладке',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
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
    return <Table tableConfig={{
      sidebarConfig: {
        defaultOpen: true,
        defaultActiveTabId: 'customInfo',
        customTabs: [{
          id: 'customInfo',
          label: 'Информация',
          icon: <IconInfo size="s" />,
          content: <p>Эта вкладка открыта сразу при первом рендере.</p>,
          title: 'Информация',
          showInSidebar: true
        }]
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Внешнее управление активной вкладкой',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<string | null>(null);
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
    const openTab = (id: string) => {
      setActiveTab(id);
      setIsOpen(true);
    };
    return <>
        <div style={{
        display: 'flex',
        gap: 8,
        marginBottom: 12
      }}>
          <Button onClick={() => openTab('customInfo')}>Инфо</Button>
          <Button onClick={() => openTab('customSettings')}>Настройки</Button>
          <Button onClick={() => setIsOpen(false)}>Закрыть</Button>
        </div>
        <Table tableConfig={{
        sidebarConfig: {
          openState: [isOpen, setIsOpen],
          activeTabState: [activeTab, setActiveTab],
          customTabs: [{
            id: 'customInfo',
            label: 'Информация',
            icon: <IconInfo size="s" />,
            content: <p>Вкладка «Информация».</p>,
            title: 'Информация',
            showInSidebar: true
          }, {
            id: 'customSettings',
            label: 'Настройки',
            icon: <IconSettings size="s" />,
            content: <p>Вкладка «Настройки».</p>,
            title: 'Настройки',
            showInSidebar: true
          }]
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Колбэк активной вкладки',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [currentTab, setCurrentTab] = useState<string | null>(null);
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
        <p style={{
        marginBottom: 12
      }}>
          Активная вкладка: <b>{currentTab ?? 'нет (сайдбар закрыт)'}</b>
        </p>
        <Table tableConfig={{
        sidebarConfig: {
          onActiveTabChange: (tabId, tab) => setCurrentTab(tab?.title ?? tabId),
          customTabs: [{
            id: 'customInfo',
            label: 'Информация',
            icon: <IconInfo size="s" />,
            content: <p>Вкладка «Информация».</p>,
            title: 'Информация',
            showInSidebar: true
          }, {
            id: 'customSettings',
            label: 'Настройки',
            icon: <IconSettings size="s" />,
            content: <p>Вкладка «Настройки».</p>,
            title: 'Настройки',
            showInSidebar: true
          }]
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...E.parameters?.docs?.source}}}})))()}export{O as n,v as t};