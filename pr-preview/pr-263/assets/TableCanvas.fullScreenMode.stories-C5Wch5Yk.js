import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{_r as s,gr as c}from"./@salutejs/sdds-finai-B7HUWEJx.js";import{$p as l}from"./@salutejs/plasma-icons-Bnbd8o0T.js";import{n as u}from"./icons-DGus9mls.js";import{n as d,t as f}from"./storySourceDoc-CZAtbknf.js";import{n as p,t as m}from"./DocStoryTemplate-BI8KhQtl.js";import{i as h,n as g,r as _,t as v}from"./TableCanvas-DcPBgtzb.js";var y=n({FullscreenCustomState:()=>E,FullscreenDefaultOpened:()=>T,FullscreenEnabling:()=>w,__namedExportsOrder:()=>D,default:()=>S}),b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{a(),p(),f(),s(),g(),h(),u(),b=t(r(),1),x=i(),S={title:`Локальные компоненты/TableCanvas/FullScreenMode`,tags:[`!autodocs`],parameters:{docs:{page:m}}},C=`
import React, { useMemo, useState } from 'react';
import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';
import { Button } from '@daisforge/ui';
import { IconSber } from '@daisforge/ui/icons';
`,w={...d({preCode:C,previewSource:`shown`}),name:`Полноэкранный режим`,render:()=>{let[e]=(0,b.useState)(o),t=(0,b.useMemo)(()=>[{key:`id`,name:(0,x.jsxs)(v.Container,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,children:[(0,x.jsx)(v.Text,{children:`id`}),(0,x.jsx)(v.Icon,{icon:(0,x.jsx)(l,{size:`xs`,color:`inherit`})})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,x.jsx)(_,{tableConfig:{containerStyle:{height:200},fullScreenEnabled:!0},columnConfig:t,rows:e})}},T={...d({preCode:C,previewSource:`shown`}),name:`Включение по умолчанию полноэкранного режима`,render:()=>{let[e]=(0,b.useState)(o),t=(0,b.useMemo)(()=>[{key:`id`,name:(0,x.jsxs)(v.Container,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,children:[(0,x.jsx)(v.Text,{children:`id`}),(0,x.jsx)(v.Icon,{icon:(0,x.jsx)(l,{size:`xs`,color:`inherit`})})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]);return(0,x.jsx)(`div`,{style:{height:500},children:(0,x.jsx)(_,{tableConfig:{containerStyle:{height:200},fullScreenEnabled:{defaultOpened:!0}},columnConfig:t,rows:e})})}},E={...d({preCode:C,previewSource:`shown`}),name:`Полноэкранный режим c ручным управлением и контролем показа иконки в ControlBlock`,render:()=>{let[e]=(0,b.useState)(o),t=(0,b.useMemo)(()=>[{key:`id`,name:(0,x.jsxs)(v.Container,{direction:`row`,justifyContent:`space-between`,alignItems:`center`,children:[(0,x.jsx)(v.Text,{children:`id`}),(0,x.jsx)(v.Icon,{icon:(0,x.jsx)(l,{size:`xs`,color:`inherit`})})]})},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]),[n,r]=(0,b.useState)(!1);return(0,x.jsxs)(`div`,{style:{height:500},children:[(0,x.jsx)(c,{view:`positive`,onClick:()=>r(!0),children:`На весь экран`}),(0,x.jsx)(_,{tableConfig:{containerStyle:{height:200},fullScreenEnabled:{state:[n,r],showInControl:n}},columnConfig:t,rows:e})]})}},D=[`FullscreenEnabling`,`FullscreenDefaultOpened`,`FullscreenCustomState`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Полноэкранный режим',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: <Canvas.Container direction="row" justifyContent="space-between" alignItems="center">
              <Canvas.Text>id</Canvas.Text>
              <Canvas.Icon icon={<IconSber size="xs" color="inherit" />} />
            </Canvas.Container>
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
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 200
      },
      fullScreenEnabled: true
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Включение по умолчанию полноэкранного режима',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: <Canvas.Container direction="row" justifyContent="space-between" alignItems="center">
              <Canvas.Text>id</Canvas.Text>
              <Canvas.Icon icon={<IconSber size="xs" color="inherit" />} />
            </Canvas.Container>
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
        <TableCanvas tableConfig={{
        containerStyle: {
          height: 200
        },
        fullScreenEnabled: {
          defaultOpened: true
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Полноэкранный режим c ручным управлением и контролем показа иконки в ControlBlock',
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: <Canvas.Container direction="row" justifyContent="space-between" alignItems="center">
              <Canvas.Text>id</Canvas.Text>
              <Canvas.Icon icon={<IconSber size="xs" color="inherit" />} />
            </Canvas.Container>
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
        <TableCanvas tableConfig={{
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
}`,...E.parameters?.docs?.source}}}})))()}export{O as n,y as t};