import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{c as a,f as o,o as s}from"./tableData-DMob1pHF.js";import{da as c,ua as l}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{$p as u,a1 as d,aq as f}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as p}from"./icons-Wyrb_c0k.js";import{di as m,ui as h}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as g,t as _}from"./Box-CCbzQfiA.js";import{n as v,t as y}from"./Table-BxgVkmtL.js";import{n as b,t as x}from"./storySourceDoc-CZAtbknf.js";import{n as S,t as C}from"./DocStoryTemplate-PVNXzlvq.js";var w=n({ColumnsControl:()=>I,ColumnsControlDynamicColumn:()=>R,ColumnsControlInstantApply:()=>L,ColumnsControlWithServiceColumnsForTest:()=>B,SimpleTableDynamicColumn:()=>z,__namedExportsOrder:()=>V,default:()=>j}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{o(),S(),x(),g(),c(),v(),p(),m(),T=t(r(),1),E=i(),{expect:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j={title:`Локальные компоненты/Table/ColumnsControl`,tags:[`!autodocs`],parameters:{docs:{page:C},screenshot:{skip:!0,skipReason:`Пробел покрытия: у DOM ColumnsControl нет PNG-эталона; Canvas проверяет другой компонент`}}},M=`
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
`,N=e=>A(e).queryAllByRole(`columnheader`).map(e=>e.textContent?.trim()??``),P=(e,t)=>e.findIndex(e=>e.includes(t)),F=async({canvasElement:e})=>{let t=A(e);await k(()=>D(P(N(e),`Title`)).not.toBe(-1),{timeout:5e3}),await D(P(N(e),`Developer`)).toBe(-1),await O.click(t.getByRole(`button`,{name:`Добавить колонку Developer`})),await k(()=>{let t=N(e),n=P(t,`Developer`);D(n).not.toBe(-1),D(n).toBe(P(t,`Title`)+1)},{timeout:5e3})},I={...b({preCode:M,previewSource:`shown`}),render:()=>{let[e]=(0,T.useState)(s),t=(0,T.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,E.jsx)(y,{tableConfig:{containerStyle:{height:700},columnsControl:{enable:!0,hiding:!0,disableHiding:[`id`],pinning:!0,disablePinning:[`developer`],reorderingAside:!0,reorderingHeader:!0,columnsLabel:{task:`Задачи`},orderDefault:[`id`,`issueType`,`task`],hiddenDefault:[`tr1`],pinnedDefault:[`complete`],onConfirm:({order:e,hidden:t,pinned:n},r)=>{alert(`
                                    order: ${e.join(`, `)}
                                    pinned: ${n.join(`, `)}
                                    hidden: ${t.join(`, `)}
                                `)}}},columnConfig:t,rows:e})}},L={...b({preCode:M,previewSource:`shown`}),render:()=>{let[e]=(0,T.useState)(s),[t,n]=(0,T.useState)([]),r=(0,T.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]);return(0,E.jsxs)(_,{$css:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,E.jsx)(_,{"data-testid":`confirm-log`,$css:{height:`96px`,overflowY:`auto`,padding:`8px 12px`,borderRadius:`8px`,backgroundColor:h.surfaceTransparentPrimary,fontSize:`12px`,lineHeight:`18px`,fontFamily:`monospace`,whiteSpace:`pre`},children:t.length?t.join(`
`):`Вызовы onConfirm: откройте настройки колонок и измените что-нибудь`}),(0,E.jsx)(y,{tableConfig:{containerStyle:{height:600},columnsControl:{enable:!0,applyMode:`instant`,disableHiding:[`id`],disablePinning:[`developer`],hiddenDefault:[`tr1`],pinnedDefault:[`complete`],onConfirm:({order:e,hidden:t,pinned:r,changed:i})=>{n(n=>[[`#${n.length+1} изменилось: ${Object.keys(i).join(`, `)}`,`    order:  ${e.join(`, `)}`,`    pinned: ${r.join(`, `)}`,`    hidden: ${t.join(`, `)}`].join(`
`),...n])}}},columnConfig:r,rows:e})]})}},R={...b({preCode:M,previewSource:`shown`}),name:`ColumnsControl: динамическое добавление колонки`,play:F,render:()=>{let[e]=(0,T.useState)(s),[t,n]=(0,T.useState)(!1),r=(0,T.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},...t?[{key:`developer`,name:`Developer`}]:[],{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[t]);return(0,E.jsxs)(_,{$css:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,E.jsx)(_,{children:(0,E.jsx)(l,{size:`s`,view:`secondary`,onClick:()=>n(e=>!e),children:t?`Удалить колонку Developer`:`Добавить колонку Developer`})}),(0,E.jsx)(y,{tableConfig:{containerStyle:{height:700},columnsControl:{enable:!0,hiding:!0,pinning:!0,reorderingAside:!0,reorderingHeader:!0}},columnConfig:r,rows:e})]})}},z={...b({preCode:M,previewSource:`shown`}),name:`SimpleTable: динамическое добавление колонки`,play:F,render:()=>{let[e]=(0,T.useState)(s),[t,n]=(0,T.useState)(!1),r=(0,T.useMemo)(()=>[{key:`id`,name:(0,E.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[`id`,(0,E.jsx)(u,{size:`xs`,color:`inherit`})]})},{key:`task`,name:`Title`},...t?[{key:`developer`,name:`Developer`}]:[],{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[t]);return(0,E.jsxs)(_,{$css:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,E.jsx)(_,{children:(0,E.jsx)(l,{size:`s`,view:`secondary`,onClick:()=>n(e=>!e),children:t?`Удалить колонку Developer`:`Добавить колонку Developer`})}),(0,E.jsx)(y,{tableConfig:{containerStyle:{height:700}},columnConfig:r,rows:e})]})}},B={...b({preCode:M,previewSource:`shown`}),render:()=>{let[e,t]=(0,T.useState)(s),[n,r]=(0,T.useState)([]),i=(0,T.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`,keyText:{key:`kek`,name:`Ключ - Title`,renderCell:({row:e})=>e.id}},{key:`priority`,name:`Priority`,rowsGrouping:{groupByColumn:!0}},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`},{key:`tr1`,name:`TR`},{key:`complete`,name:`% Complete`}],[]),[o,c]=(0,T.useState)(1),l=(0,T.useCallback)(({row:n,rowIdx:r})=>({items:[...r===0?[{label:`Увеличить счетчик`,value:`counter`,onItemSelect:(e,t)=>{t.preventDefault(),c(e=>e+(r||1))},dividerAfter:!0}]:[],{label:`Удалить строку`,value:`delete row`,onItemSelect:()=>{let r=e.findIndex(e=>e.id===n.id);r!==-1&&t(e=>{let t=[...e];return t.splice(r,1),t})},contentLeft:(0,E.jsx)(f,{color:`inherit`})},{label:`Добавить строку вниз`,value:`add row`,onItemSelect:()=>{let r=e.findIndex(e=>e.id===n.id);r!==-1&&t(t=>{let n=[...t],i={id:a(e.length)()*1e3+e.length,task:``,priority:``,issueType:``,developer:``,complete:0,tr:``,loremIpsum:``};return n.splice(r+1,0,i),n})},contentLeft:(0,E.jsx)(d,{color:`inherit`})}]}),[e]),u=(0,T.useState)(()=>new Set);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`div`,{children:o}),(0,E.jsx)(y,{tableConfig:{keyText:!0,selecting:{rowCheckboxDisabled:e=>e.id===2,rowShowCheckbox:e=>e.id!==3,state:u,rowKeyGetter:e=>e.id+e.issueType},rowsGrouping:{rowKeyGetter:e=>e.id,groupByState:[n,r]},rowInstruments:{getRowDropdownConfig:l,defaultOpened:!0},containerStyle:{height:700},columnsControl:{enable:!0,hiding:!0,disableHiding:[`id`],pinning:!0,disablePinning:[`developer`],reorderingAside:!0,reorderingHeader:!0,columnsLabel:{task:`Задачи`},orderDefault:[`id`,`issueType`,`task`],hiddenDefault:[`tr1`],pinnedDefault:[`complete`],onConfirm:({order:e,hidden:t,pinned:n},r)=>{alert(`
                                    order: ${e.join(`, `)}
                                    pinned: ${n.join(`, `)}
                                    hidden: ${t.join(`, `)}
                                `)}}},columnConfig:i,rows:e})]})}},V=[`ColumnsControl`,`ColumnsControlInstantApply`,`ColumnsControlDynamicColumn`,`SimpleTableDynamicColumn`,`ColumnsControlWithServiceColumnsForTest`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      columnsControl: {
        enable: true,
        hiding: true,
        disableHiding: ['id'],
        pinning: true,
        disablePinning: ['developer'],
        reorderingAside: true,
        reorderingHeader: true,
        columnsLabel: {
          task: 'Задачи'
        },
        orderDefault: ['id', 'issueType', 'task'],
        hiddenDefault: ['tr1'],
        pinnedDefault: ['complete'],
        onConfirm: ({
          order,
          hidden,
          pinned
        }, _setters) => {
          // eslint-disable-next-line no-alert
          alert(\`
                                    order: \${order.join(', ')}
                                    pinned: \${pinned.join(', ')}
                                    hidden: \${hidden.join(', ')}
                                \`);
        }
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [confirmLog, setConfirmLog] = useState<string[]>([]);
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
    }, {
      key: 'tr1',
      name: 'TR'
    }, {
      key: 'complete',
      name: '% Complete'
    }], []);
    return <Box $css={{
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }}>
        <Box data-testid="confirm-log" $css={{
        height: '96px',
        overflowY: 'auto',
        padding: '8px 12px',
        borderRadius: '8px',
        backgroundColor: surfaceTransparentPrimary,
        fontSize: '12px',
        lineHeight: '18px',
        fontFamily: 'monospace',
        whiteSpace: 'pre'
      }}>
          {confirmLog.length ? confirmLog.join('\\n') : 'Вызовы onConfirm: откройте настройки колонок и измените что-нибудь'}
        </Box>
        <Table tableConfig={{
        containerStyle: {
          height: 600
        },
        columnsControl: {
          enable: true,
          applyMode: 'instant',
          disableHiding: ['id'],
          disablePinning: ['developer'],
          hiddenDefault: ['tr1'],
          pinnedDefault: ['complete'],
          onConfirm: ({
            order,
            hidden,
            pinned,
            changed
          }) => {
            setConfirmLog(prev => [[\`#\${prev.length + 1} изменилось: \${Object.keys(changed).join(', ')}\`, \`    order:  \${order.join(', ')}\`, \`    pinned: \${pinned.join(', ')}\`, \`    hidden: \${hidden.join(', ')}\`].join('\\n'), ...prev]);
          }
        }
      }} columnConfig={columnConfig} rows={rows} />
      </Box>;
  }
}`,...L.parameters?.docs?.source},description:{story:`### Мгновенное применение (applyMode: 'instant')

Кнопок «Отменить» и «Применить» в панели нет: каждое действие (свитч
видимости, пин, перенос, «открепить все», «сбросить порядок») сразу меняет
таблицу. \`onConfirm\` вызывается после каждого действия с тем же контрактом,
что и по кнопке «Применить». Журнал вызовов показан над таблицей.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'ColumnsControl: динамическое добавление колонки',
  play: playDynamicColumn,
  render: () => {
    const [rows] = useState(createRows);
    const [developerIsShown, setDeveloperIsShown] = useState(false);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, ...(developerIsShown ? [{
      key: 'developer',
      name: 'Developer'
    } satisfies ColumnConfig<Row>] : []), {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], [developerIsShown]);
    return <Box $css={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
        <Box>
          <Button size="s" view="secondary" onClick={() => setDeveloperIsShown(prev => !prev)}>
            {developerIsShown ? 'Удалить колонку Developer' : 'Добавить колонку Developer'}
          </Button>
        </Box>
        <Table tableConfig={{
        containerStyle: {
          height: 700
        },
        columnsControl: {
          enable: true,
          hiding: true,
          pinning: true,
          reorderingAside: true,
          reorderingHeader: true
        }
      }} columnConfig={columnConfig} rows={rows} />
      </Box>;
  }
}`,...R.parameters?.docs?.source},description:{story:`### Динамическое добавление колонки

Кнопка над таблицей добавляет колонку Developer в \`columnConfig\` между Title и
Priority, повторный клик удаляет её. Управление колонками включено
(\`columnsControl.enable\`), поэтому порядок колонок хранится внутри таблицы —
стори проверяет, что новая колонка встаёт на своё место в конфиге, а не в конец,
а удалённая пропадает из таблицы и из списка колонок в сайдбаре.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  name: 'SimpleTable: динамическое добавление колонки',
  play: playDynamicColumn,
  render: () => {
    const [rows] = useState(createRows);
    const [developerIsShown, setDeveloperIsShown] = useState(false);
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
    }, ...(developerIsShown ? [{
      key: 'developer',
      name: 'Developer'
    } satisfies ColumnConfig<Row>] : []), {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], [developerIsShown]);
    return <Box $css={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
        <Box>
          <Button size="s" view="secondary" onClick={() => setDeveloperIsShown(prev => !prev)}>
            {developerIsShown ? 'Удалить колонку Developer' : 'Добавить колонку Developer'}
          </Button>
        </Box>
        <Table tableConfig={{
        containerStyle: {
          height: 700
        }
      }} columnConfig={columnConfig} rows={rows} />
      </Box>;
  }
}`,...z.parameters?.docs?.source},description:{story:`### Динамическое добавление колонки (SimpleTable)

Рендер из стори SimpleTable без изменений конфига таблицы. Кнопка над таблицей
добавляет колонку Developer в \`columnConfig\` между Title и Priority, повторный
клик удаляет её.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows, setRows] = useState(createRows);
    const [groupByArr, setGroupByArr] = useState<string[]>([]);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title',
      keyText: {
        key: 'kek',
        name: 'Ключ - Title',
        renderCell: ({
          row
        }) => row.id
      }
    }, {
      key: 'priority',
      name: 'Priority',
      rowsGrouping: {
        groupByColumn: true
      }
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }, {
      key: 'tr1',
      name: 'TR'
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
    const selectingRowStateAndSetter = useState((): ReadonlySet<string | number> => new Set());
    return <>
        <div>{value}</div>
        <Table tableConfig={{
        keyText: true,
        selecting: {
          rowCheckboxDisabled: row => row.id === 2,
          rowShowCheckbox: row => row.id !== 3,
          state: selectingRowStateAndSetter,
          rowKeyGetter: r => r.id + r.issueType
        },
        rowsGrouping: {
          rowKeyGetter: r => r.id,
          groupByState: [groupByArr, setGroupByArr]
        },
        rowInstruments: {
          getRowDropdownConfig,
          defaultOpened: true
        },
        containerStyle: {
          height: 700
        },
        columnsControl: {
          enable: true,
          hiding: true,
          disableHiding: ['id'],
          pinning: true,
          disablePinning: ['developer'],
          reorderingAside: true,
          reorderingHeader: true,
          columnsLabel: {
            task: 'Задачи'
          },
          orderDefault: ['id', 'issueType', 'task'],
          hiddenDefault: ['tr1'],
          pinnedDefault: ['complete'],
          onConfirm: ({
            order,
            hidden,
            pinned
          }, _setters) => {
            // eslint-disable-next-line no-alert
            alert(\`
                                    order: \${order.join(', ')}
                                    pinned: \${pinned.join(', ')}
                                    hidden: \${hidden.join(', ')}
                                \`);
          }
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...B.parameters?.docs?.source}}}})))()}export{H as n,w as t};