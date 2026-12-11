import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{_r as s,gr as c}from"./@salutejs/sdds-finai-CNQtZtgO.js";import{$p as l}from"./@salutejs/plasma-icons-BrcGOupI.js";import{n as u}from"./icons-sKgehcBg.js";import{n as d,t as f}from"./Table-D1tCQ_v2.js";import{n as p,t as m}from"./storySourceDoc-CZAtbknf.js";import{n as h,t as g}from"./DocStoryTemplate-V-GKNqjS.js";var _=n({FullscreenCustomState:()=>w,FullscreenDefaultOpened:()=>C,FullscreenEnabling:()=>S,__namedExportsOrder:()=>T,default:()=>b}),v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{a(),h(),m(),s(),d(),u(),v=t(r(),1),y=i(),b={title:`Локальные компоненты/Table/FullScreenMode`,tags:[`!autodocs`],parameters:{docs:{page:g}}},x=`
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
`,S={...p({preCode:x,previewSource:`shown`}),name:`Полноэкранный режим`,render:()=>{let[e]=(0,v.useState)(o),t=(0,v.useMemo)(()=>[{key:`id`,name:(0,y.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[`id`,(0,y.jsx)(l,{size:`xs`,color:`inherit`})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:200},fullScreenEnabled:!0},columnConfig:t,rows:e})}},C={...p({preCode:x,previewSource:`shown`}),name:`Включение по умолчанию полноэкранного режима`,render:()=>{let[e]=(0,v.useState)(o),t=(0,v.useMemo)(()=>[{key:`id`,name:(0,y.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[`id`,(0,y.jsx)(l,{size:`xs`,color:`inherit`})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,y.jsx)(`div`,{style:{height:500},children:(0,y.jsx)(f,{tableConfig:{containerStyle:{height:200},fullScreenEnabled:{defaultOpened:!0}},columnConfig:t,rows:e})})}},w={...p({preCode:x,previewSource:`shown`}),name:`Полноэкранный режим c ручным управлением и контролем показа иконки в ControlBlock`,render:()=>{let[e]=(0,v.useState)(o),t=(0,v.useMemo)(()=>[{key:`id`,name:(0,y.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[`id`,(0,y.jsx)(l,{size:`xs`,color:`inherit`})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]),[n,r]=(0,v.useState)(!1);return(0,y.jsxs)(`div`,{style:{height:500},children:[(0,y.jsx)(c,{view:`positive`,onClick:()=>r(!0),children:`На весь экран`}),(0,y.jsx)(f,{tableConfig:{containerStyle:{height:200},fullScreenEnabled:{state:[n,r],showInControl:n}},columnConfig:t,rows:e})]})}},T=[`FullscreenEnabling`,`FullscreenDefaultOpened`,`FullscreenCustomState`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Полноэкранный режим',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: <div style={{
        display: 'flex',
        justifyContent: 'space-between'
      }}>
              id
              <IconSber size="xs" color="inherit" />
            </div>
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
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 200
      },
      fullScreenEnabled: true
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Включение по умолчанию полноэкранного режима',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: <div style={{
        display: 'flex',
        justifyContent: 'space-between'
      }}>
              id
              <IconSber size="xs" color="inherit" />
            </div>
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
      key: 'complete',
      name: '% Complete'
    }], []);
    return <div style={{
      height: 500
    }}>
        <Table tableConfig={{
        containerStyle: {
          height: 200
        },
        fullScreenEnabled: {
          defaultOpened: true
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Полноэкранный режим c ручным управлением и контролем показа иконки в ControlBlock',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: <div style={{
        display: 'flex',
        justifyContent: 'space-between'
      }}>
              id
              <IconSber size="xs" color="inherit" />
            </div>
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
      key: 'complete',
      name: '% Complete'
    }], []);
    const [fullScreened, setFullScreened] = useState(false);
    return <div style={{
      height: 500
    }}>
        <Button view="positive" onClick={() => setFullScreened(true)}>
          На весь экран
        </Button>
        <Table tableConfig={{
        containerStyle: {
          height: 200
        },
        fullScreenEnabled: {
          state: [fullScreened, setFullScreened],
          showInControl: fullScreened
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...w.parameters?.docs?.source}}}})))()}export{E as n,_ as t};