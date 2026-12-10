import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{c as a,f as o,o as s}from"./tableData-DMob1pHF.js";import{En as c,_r as l,gr as u,kn as d,vr as f,yr as p}from"./@salutejs/sdds-finai-Y0g6_xpF.js";import{a1 as m,aq as h}from"./@salutejs/plasma-icons-D29oKlGs.js";import{n as g}from"./icons-CBXISch5.js";import{n as _,t as v}from"./Box-BrySHyEA.js";import{n as y,t as b}from"./Table-B0DBeT86.js";import{n as x,t as S}from"./storySourceDoc-CZAtbknf.js";import{n as C,t as w}from"./DocStoryTemplate-CvJ-Enyb.js";var T=n({RowInstruments:()=>A,RowInstrumentsExternalVisibleState:()=>j,__namedExportsOrder:()=>M,default:()=>O}),E,D,O,k,A,j,M;function N(){return(N=e((()=>{o(),C(),S(),p(),_(),l(),y(),d(),g(),E=t(r(),1),D=i(),O={title:`Локальные компоненты/Table/RowInstruments`,tags:[`!autodocs`],parameters:{docs:{page:w}}},k=`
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
`,A={...x({preCode:k,previewSource:`shown`}),name:`Инструменты строк`,render:()=>{let[e,t]=(0,E.useState)(s),n=(0,E.useMemo)(()=>[{key:`id`,name:`id`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]),[r,i]=(0,E.useState)(1),o=(0,E.useCallback)(({row:n,rowIdx:r})=>({items:[...r===0?[{label:`Увеличить счетчик`,value:`counter`,onItemSelect:(e,t)=>{t.preventDefault(),i(e=>e+(r||1))},dividerAfter:!0}]:[],{label:`Удалить строку`,value:`delete row`,onItemSelect:()=>{let r=e.findIndex(e=>e.id===n.id);r!==-1&&t(e=>{let t=[...e];return t.splice(r,1),t})},contentLeft:(0,D.jsx)(h,{color:`inherit`})},{label:`Добавить строку вниз`,value:`add row`,onItemSelect:()=>{let r=e.findIndex(e=>e.id===n.id);r!==-1&&t(t=>{let n=[...t],i={id:a(e.length)()*1e3+e.length,task:``,priority:``,issueType:``,developer:``,complete:0,tr:``,loremIpsum:``};return n.splice(r+1,0,i),n})},contentLeft:(0,D.jsx)(m,{color:`inherit`})}]}),[e]);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(v,{$css:{display:`flex`,gap:`8px`,alignItems:`center`},children:[(0,D.jsx)(c,{children:`Счетчик, который меняется в инструментах(последняя иконка) первой строки`}),(0,D.jsx)(f,{view:`dark`,text:r.toString()})]}),(0,D.jsx)(b,{tableConfig:{containerStyle:{height:700},rowInstruments:{getRowDropdownConfig:o,showInControl:!0,defaultOpened:!1}},columnConfig:n,rows:e})]})}},j={...x({preCode:k,previewSource:`shown`}),name:`Инструменты строк (внешнее управление)`,render:()=>{let[e,t]=(0,E.useState)(s),[n,r]=(0,E.useState)(!1),i=(0,E.useMemo)(()=>[{key:`id`,name:`id`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[]),[o,l]=(0,E.useState)(1),d=(0,E.useCallback)(({row:n,rowIdx:r})=>({items:[...r===0?[{label:`Увеличить счетчик`,value:`counter`,onItemSelect:(e,t)=>{t.preventDefault(),l(e=>e+(r||1))},dividerAfter:!0}]:[],{label:`Удалить строку`,value:`delete row`,onItemSelect:()=>{let r=e.findIndex(e=>e.id===n.id);r!==-1&&t(e=>{let t=[...e];return t.splice(r,1),t})},contentLeft:(0,D.jsx)(h,{color:`inherit`})},{label:`Добавить строку вниз`,value:`add row`,onItemSelect:()=>{let r=e.findIndex(e=>e.id===n.id);r!==-1&&t(t=>{let n=[...t],i={id:a(e.length)()*1e3+e.length,task:``,priority:``,issueType:``,developer:``,complete:0,tr:``,loremIpsum:``};return n.splice(r+1,0,i),n})},contentLeft:(0,D.jsx)(m,{color:`inherit`})}]}),[e]);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(v,{$css:{display:`flex`,gap:`8px`,alignItems:`center`,marginBottom:`10px`},children:[(0,D.jsx)(c,{children:`Счетчик, который меняется в инструментах(последняя иконка) первой строки`}),(0,D.jsx)(f,{view:`dark`,text:o.toString()}),(0,D.jsx)(u,{onClick:()=>r(e=>!e),children:n?`Закрыть RowInstruments`:`Открыть RowInstruments`})]}),(0,D.jsx)(b,{tableConfig:{containerStyle:{height:700},rowInstruments:{getRowDropdownConfig:d,showInControl:!0,defaultOpened:!1,openedState:[n,r]}},columnConfig:i,rows:e})]})}},M=[`RowInstruments`,`RowInstrumentsExternalVisibleState`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Инструменты строк',
  render: () => {
    const [rows, setRows] = useState(createRows);
    const columnConfig = useMemo((): readonly ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'id'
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
    const [value, setValue] = useState(1);
    const getRowDropdownConfig = useCallback<RowInstrumentsType<Row>>(({
      row,
      rowIdx
    }) => ({
      items: [...(rowIdx === 0 ? [{
        label: 'Увеличить счетчик',
        value: 'counter',
        onItemSelect: (_, e) => {
          e.preventDefault();
          setValue(prev => prev + (rowIdx || 1));
        },
        dividerAfter: true
      } as RowInstrumentsDropdownItemOption] : []), {
        label: 'Удалить строку',
        value: 'delete row',
        onItemSelect: () => {
          const index = rows.findIndex(r => r.id === row.id);
          if (index !== -1) {
            setRows(prev => {
              const newV = [...prev];
              newV.splice(index, 1);
              return newV;
            });
          }
        },
        contentLeft: <IconBoxOutline color="inherit" />
      }, {
        label: 'Добавить строку вниз',
        value: 'add row',
        onItemSelect: () => {
          const index = rows.findIndex(r => r.id === row.id);
          if (index !== -1) {
            setRows(prev => {
              const newV = [...prev];
              const newRow: Row = {
                id: createSeededRandom(rows.length)() * 1000 + rows.length,
                task: '',
                priority: '',
                issueType: '',
                developer: '',
                complete: 0,
                tr: '',
                loremIpsum: ''
              } as Row;
              newV.splice(index + 1, 0, newRow);
              return newV;
            });
          }
        },
        contentLeft: <IconAddOutline color="inherit" />
      }]
    }), [rows]);
    return <>
        <Box $css={{
        display: 'flex',
        gap: '8px',
        alignItems: 'center'
      }}>
          <TextM>
            Счетчик, который меняется в инструментах(последняя иконка) первой
            строки
          </TextM>
          <Badge view="dark" text={value.toString()} />
        </Box>

        <Table tableConfig={{
        containerStyle: {
          height: 700
        },
        rowInstruments: {
          getRowDropdownConfig,
          showInControl: true,
          defaultOpened: false
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'Инструменты строк (внешнее управление)',
  render: () => {
    const [rows, setRows] = useState(createRows);
    const [isVisibleRowInstrument, setIsVisibleRowInstrument] = useState(false); // Внешнее управление

    const columnConfig = useMemo((): readonly ColumnConfig<Row>[] => [{
      key: 'id',
      name: 'id'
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
    const [value, setValue] = useState(1);
    const getRowDropdownConfig = useCallback<RowInstrumentsType<Row>>(({
      row,
      rowIdx
    }) => ({
      items: [...(rowIdx === 0 ? [{
        label: 'Увеличить счетчик',
        value: 'counter',
        onItemSelect: (_, e) => {
          e.preventDefault();
          setValue(prev => prev + (rowIdx || 1));
        },
        dividerAfter: true
      } as RowInstrumentsDropdownItemOption] : []), {
        label: 'Удалить строку',
        value: 'delete row',
        onItemSelect: () => {
          const index = rows.findIndex(r => r.id === row.id);
          if (index !== -1) {
            setRows(prev => {
              const newV = [...prev];
              newV.splice(index, 1);
              return newV;
            });
          }
        },
        contentLeft: <IconBoxOutline color="inherit" />
      }, {
        label: 'Добавить строку вниз',
        value: 'add row',
        onItemSelect: () => {
          const index = rows.findIndex(r => r.id === row.id);
          if (index !== -1) {
            setRows(prev => {
              const newV = [...prev];
              const newRow: Row = {
                id: createSeededRandom(rows.length)() * 1000 + rows.length,
                task: '',
                priority: '',
                issueType: '',
                developer: '',
                complete: 0,
                tr: '',
                loremIpsum: ''
              } as Row;
              newV.splice(index + 1, 0, newRow);
              return newV;
            });
          }
        },
        contentLeft: <IconAddOutline color="inherit" />
      }]
    }), [rows]);
    return <>
        <Box $css={{
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
        marginBottom: '10px'
      }}>
          <TextM>
            Счетчик, который меняется в инструментах(последняя иконка) первой
            строки
          </TextM>
          <Badge view="dark" text={value.toString()} />
          <Button onClick={() => setIsVisibleRowInstrument(prev => !prev)}>
            {isVisibleRowInstrument ? 'Закрыть RowInstruments' : 'Открыть RowInstruments'}
          </Button>
        </Box>

        <Table tableConfig={{
        containerStyle: {
          height: 700
        },
        rowInstruments: {
          getRowDropdownConfig,
          showInControl: true,
          defaultOpened: false,
          openedState: [isVisibleRowInstrument, setIsVisibleRowInstrument]
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...j.parameters?.docs?.source}}}})))()}export{N as n,T as t};