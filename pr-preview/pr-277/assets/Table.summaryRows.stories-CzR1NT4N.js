import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{da as s,ga as c,ja as l,ua as u}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{f as d,o as f}from"./constants-DhAaGV54.js";import{di as p,ui as m}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as h,t as g}from"./Table-BxgVkmtL.js";import{n as _,t as v}from"./storySourceDoc-CZAtbknf.js";import{n as y,t as b}from"./DocStoryTemplate-PVNXzlvq.js";var x=n({SummaryRows:()=>A,SummaryRowsOnChange:()=>F,__namedExportsOrder:()=>I,default:()=>O}),S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{a(),y(),v(),s(),h(),l(),f(),p(),S=t(r(),1),C=i(),{expect:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O={title:`Локальные компоненты/Table/SummaryRows`,tags:[`!autodocs`],parameters:{docs:{page:b}}},k=`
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
`,A={..._({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,S.useState)(o),t=[{type:`top`,values:[{columnId:`id`,value:`Итого`},{columnId:`priority`,value:`Критичных приоритетов ${e.filter(e=>e.priority===`Critical`).length}`}]},{type:`top`,values:[{columnId:`id`,value:`Итого`},{columnId:`priority`,value:`Высоких приоритетов ${e.filter(e=>e.priority===`High`).length}`}]}],n=[{type:`bottom`,values:[{columnId:`id`,value:`Итого`},{columnId:`task`,value:`Всего тасков ${e.length}`},{columnId:`priority`,value:`Средних приоритетов ${e.filter(e=>e.priority===`Medium`).length}`}]}],r=(0,S.useCallback)(e=>e.row.values.find(t=>t.columnId===e.column.key)?.value,[]),i=(0,S.useMemo)(()=>[{key:`id`,name:`ID`,renderSummaryCell:r},{key:`task`,name:`Title`,renderSummaryCell:r},{key:`priority`,name:`Priority`,renderSummaryCell:e=>{let t=e.row;return(0,C.jsx)(`div`,{style:{color:t.type===`top`?m.textNegative:m.textWarning},children:r(e)})}},{key:`issueType`,name:`Issue Type`},{key:`complete`,name:`% Complete`}],[r]);return(0,C.jsx)(g,{tableConfig:{containerStyle:{height:`700px`},summaryRows:{showDefault:!0,showInControl:!0}},columnConfig:i,topSummaryRows:t,bottomSummaryRows:n,rows:e})}},j=`storybook:table:summary-rows`,M={settingsTab:`summary-rows-settings-tab`,switch:`summary-rows-switch`,remount:`summary-rows-remount`,reset:`summary-rows-reset`,log:`summary-rows-log`},N=()=>{try{return localStorage.getItem(j)!==`false`}catch{return!0}},P=async({canvasElement:e,step:t})=>{let n=D(e),r=()=>localStorage.getItem(j),i=()=>n.queryByText(`Итого`)!==null,a=async()=>{n.queryByTestId(M.switch)||await T.click(await n.findByTestId(M.settingsTab));let e=await n.findByTestId(M.switch);await T.click(D(e).getByText(`Итоговые строки`))};await t(`Сброс сохранённого выбора`,async()=>{await T.click(await n.findByTestId(M.reset)),await E(()=>w(i()).toBe(!0)),await w(r()).toBeNull(),await w(n.getByTestId(M.log)).toHaveTextContent(`onChange ещё не вызывался`)}),await t(`Выключение тогла вызывает onChange(false)`,async()=>{await a(),await E(()=>w(i()).toBe(!1)),await w(n.getByTestId(M.log)).toHaveTextContent(`onChange: false`),await w(r()).toBe(`false`)}),await t(`После перемонтирования выбор восстановлен, onChange не вызывается`,async()=>{await T.click(n.getByTestId(M.remount)),await E(()=>w(n.getByTestId(M.log)).toHaveTextContent(`onChange ещё не вызывался`)),await w(i()).toBe(!1)}),await t(`Включение тогла вызывает onChange(true)`,async()=>{await a(),await E(()=>w(i()).toBe(!0)),await w(n.getByTestId(M.log)).toHaveTextContent(`onChange: true`),await w(r()).toBe(`true`)})},F={name:`Сохранение выбора (onChange)`,..._({preCode:k,previewSource:`shown`}),play:P,render:()=>{let[e]=(0,S.useState)(o),[t,n]=(0,S.useState)(0),[r,i]=(0,S.useState)(N),[a,s]=(0,S.useState)([]),l=[{type:`bottom`,values:[{columnId:`id`,value:`Итого`},{columnId:`task`,value:`Всего тасков ${e.length}`}]}],f=(0,S.useMemo)(()=>[{key:`id`,name:`ID`,renderSummaryCell:e=>e.row.values.find(t=>t.columnId===e.column.key)?.value},{key:`task`,name:`Title`,renderSummaryCell:e=>e.row.values.find(t=>t.columnId===e.column.key)?.value},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`}],[]),p=e=>{try{localStorage.setItem(j,String(e))}catch{}s(t=>[...t,e])},h=()=>{i(N()),s([]),n(e=>e+1)};return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:d.x4},children:[(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:d.x4},children:[(0,C.jsx)(u,{size:`xs`,view:`secondary`,onClick:h,"data-testid":M.remount,children:`Перемонтировать таблицу`}),(0,C.jsx)(u,{size:`xs`,view:`secondary`,onClick:()=>{try{localStorage.removeItem(j)}catch{}h()},"data-testid":M.reset,children:`Сбросить сохранённый выбор`}),(0,C.jsx)(c,{color:m.textSecondary,"data-testid":M.log,children:a.length?`onChange: ${a.join(`, `)}`:`onChange ещё не вызывался`})]}),(0,C.jsx)(g,{tableConfig:{containerStyle:{height:`600px`},summaryRows:{showDefault:r,showInControl:!0,onChange:p,domMetadata:{dataAttributes:{"data-testid":M.switch}}},sidebarConfig:{defaultTabs:[{id:`tableSettings`,domMetadata:{dataAttributes:{"data-testid":M.settingsTab}}}]}},columnConfig:f,bottomSummaryRows:l,rows:e},t)]})}},I=[`SummaryRows`,`SummaryRowsOnChange`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const topSummaryRowsData: TSummaryRowData[] = [{
      type: 'top',
      values: [{
        columnId: 'id',
        value: 'Итого'
      }, {
        columnId: 'priority',
        value: \`Критичных приоритетов \${rows.filter(el => el.priority === 'Critical').length}\`
      }]
    }, {
      type: 'top',
      values: [{
        columnId: 'id',
        value: 'Итого'
      }, {
        columnId: 'priority',
        value: \`Высоких приоритетов \${rows.filter(el => el.priority === 'High').length}\`
      }]
    }];
    const bottomSummaryRowsData: TSummaryRowData[] = [{
      type: 'bottom',
      values: [{
        columnId: 'id',
        value: 'Итого'
      }, {
        columnId: 'task',
        value: \`Всего тасков \${rows.length}\`
      }, {
        columnId: 'priority',
        value: \`Средних приоритетов \${rows.filter(el => el.priority === 'Medium').length}\`
      }]
    }];
    const renderCommonSummaryCell = useCallback((props: RenderSummaryCellProps<unknown, Row>) => (props.row as TSummaryRowData).values.find(el => el.columnId === props.column.key)?.value, []);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      renderSummaryCell: renderCommonSummaryCell
    }, {
      key: 'task',
      name: 'Title',
      renderSummaryCell: renderCommonSummaryCell
    }, {
      key: 'priority',
      name: 'Priority',
      renderSummaryCell: props => {
        const rowData = props.row as TSummaryRowData;
        return <div style={{
          color: rowData.type === 'top' ? textNegative : textWarning
        }}>
                {renderCommonSummaryCell(props)}
              </div>;
      }
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'complete',
      name: '% Complete'
    }], [renderCommonSummaryCell]);
    return <Table tableConfig={{
      containerStyle: {
        height: '700px'
      },
      summaryRows: {
        showDefault: true,
        showInControl: true
      }
    }} columnConfig={columnConfig} topSummaryRows={topSummaryRowsData} bottomSummaryRows={bottomSummaryRowsData} rows={rows} />;
  }
}`,...A.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Сохранение выбора (onChange)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  play: playSummaryRowsOnChange,
  render: () => {
    const [rows] = useState(createRows);
    // showDefault читается только при монтировании, поэтому для применения
    // сохранённого значения перемонтируем таблицу через key
    const [tableKey, setTableKey] = useState(0);
    const [showDefault, setShowDefault] = useState(readSavedSummaryRows);
    const [log, setLog] = useState<boolean[]>([]);
    const bottomSummaryRowsData: TSummaryRowData[] = [{
      type: 'bottom',
      values: [{
        columnId: 'id',
        value: 'Итого'
      }, {
        columnId: 'task',
        value: \`Всего тасков \${rows.length}\`
      }]
    }];
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      renderSummaryCell: props => (props.row as TSummaryRowData).values.find(el => el.columnId === props.column.key)?.value
    }, {
      key: 'task',
      name: 'Title',
      renderSummaryCell: props => (props.row as TSummaryRowData).values.find(el => el.columnId === props.column.key)?.value
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }], []);
    const handleSummaryRowsChange = (checked: boolean) => {
      try {
        localStorage.setItem(SUMMARY_ROWS_STORAGE_KEY, String(checked));
      } catch {
        // localStorage недоступен — просто не сохраняем
      }
      setLog(prev => [...prev, checked]);
    };

    // Имитация перезагрузки страницы: читаем сохранённое значение
    // и монтируем таблицу заново
    const handleRemount = () => {
      setShowDefault(readSavedSummaryRows());
      setLog([]);
      setTableKey(prev => prev + 1);
    };
    const handleReset = () => {
      try {
        localStorage.removeItem(SUMMARY_ROWS_STORAGE_KEY);
      } catch {
        // localStorage недоступен
      }
      handleRemount();
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: s.x4
    }}>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: s.x4
      }}>
          <Button size="xs" view="secondary" onClick={handleRemount} data-testid={TEST_ID.remount}>
            Перемонтировать таблицу
          </Button>
          <Button size="xs" view="secondary" onClick={handleReset} data-testid={TEST_ID.reset}>
            Сбросить сохранённый выбор
          </Button>
          <BodyS color={textSecondary} data-testid={TEST_ID.log}>
            {log.length ? \`onChange: \${log.join(', ')}\` : 'onChange ещё не вызывался'}
          </BodyS>
        </div>
        <Table key={tableKey} tableConfig={{
        containerStyle: {
          height: '600px'
        },
        summaryRows: {
          showDefault,
          showInControl: true,
          onChange: handleSummaryRowsChange,
          domMetadata: {
            dataAttributes: {
              'data-testid': TEST_ID.switch
            }
          }
        },
        sidebarConfig: {
          defaultTabs: [{
            id: 'tableSettings',
            domMetadata: {
              dataAttributes: {
                'data-testid': TEST_ID.settingsTab
              }
            }
          }]
        }
      }} columnConfig={columnConfig} bottomSummaryRows={bottomSummaryRowsData} rows={rows} />
      </div>;
  }
}`,...F.parameters?.docs?.source}}}})))()}export{L as n,x as t};