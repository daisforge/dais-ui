import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./Select-BYFnDhGc.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-nSBAJr5N.js";import{i as f,r as p}from"./TableCanvas-CKGf_Vz9.js";import{n as m,t as h}from"./StoryHint-DH_h-Xvr.js";var g=t({HoverEffectsPlayground:()=>O,HoverEffectsRowSimple:()=>k,__namedExportsOrder:()=>A,default:()=>y}),_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{i(),u(),m(),l(),o(),f(),_=n(),v=r(),y={title:`Локальные компоненты/TableCanvas/HoverEffects`,parameters:{docs:{page:d}},tags:[`!autodocs`]},b=[`row`,`disabled`],x={disabled:{},row:{row:!0}},S=[`row`,`disabled`],C=[`range-cell`,`multi-range-cell`,`cell`,`disabled`],w=[{key:`id`,name:`ID`,width:90},{key:`task`,name:`Title`,width:260},{key:`priority`,name:`Priority`,width:180},{key:`issueType`,name:`Issue Type`,width:180},{key:`complete`,name:`% Complete`,width:160}],T=e=>e.id+e.issueType,E=`
import {
  type CellsSelectionMode,
  type ColumnConfig,
  type HighlightActiveType,
  type HoverEffectsConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

const COLUMN_CONFIG: readonly ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 90 },
  { key: 'task', name: 'Title', width: 260 },
  { key: 'priority', name: 'Priority', width: 180 },
  { key: 'issueType', name: 'Issue Type', width: 180 },
  { key: 'complete', name: '% Complete', width: 160 },
];
const getRowSelectionKey = (row: Row) => row.id + row.issueType;

`,D=`
import { useMemo, useState } from 'react';
import { Select } from '@daisforge/ui/components/Select';
import {
  type CellsSelectionMode,
  type ColumnConfig,
  type HighlightActiveType,
  type HoverEffectsConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

// Варианты значения tableConfig.hoverEffects для селекта.
type HoverEffectsOption = 'disabled' | 'row';

const HOVER_EFFECTS_OPTIONS: readonly HoverEffectsOption[] = ['row', 'disabled'];

// Каждый вариант это готовое значение tableConfig.hoverEffects.
const HOVER_EFFECTS_BY_OPTION: Record<HoverEffectsOption, HoverEffectsConfig> = {
  disabled: {},
  row: { row: true },
};

const HIGHLIGHT_ACTIVE_TYPE_OPTIONS: readonly HighlightActiveType[] = [
  'row',
  'disabled',
];

const SELECTION_MODE_OPTIONS: readonly CellsSelectionMode[] = [
  'range-cell',
  'multi-range-cell',
  'cell',
  'disabled',
];

const COLUMN_CONFIG: readonly ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 90 },
  { key: 'task', name: 'Title', width: 260 },
  { key: 'priority', name: 'Priority', width: 180 },
  { key: 'issueType', name: 'Issue Type', width: 180 },
  { key: 'complete', name: '% Complete', width: 160 },
];
const getRowSelectionKey = (row: Row) => row.id + row.issueType;

`,O={...c({preCode:D,previewSource:`shown`}),render:()=>{let[e,t]=(0,_.useState)(`row`),[n,r]=(0,_.useState)(`row`),[i,o]=(0,_.useState)(`range-cell`),[c]=(0,_.useState)(a),l=(0,_.useState)(()=>new Set(c.filter(e=>[3,5].includes(Number(e.id))).map(T))),u=(0,_.useMemo)(()=>w,[]);return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`div`,{style:{display:`grid`,gap:12,maxWidth:420,marginBottom:16},children:[(0,v.jsxs)(`div`,{children:[`hoverEffects (эффекты при наведении)`,(0,v.jsx)(s,{value:e,onChange:e=>t(e),items:b.map(e=>({label:e,value:e}))})]}),(0,v.jsxs)(`div`,{children:[`highlightActiveType (залипшая активная строка)`,(0,v.jsx)(s,{value:n,onChange:e=>r(e),items:S.map(e=>({label:e,value:e}))})]}),(0,v.jsxs)(`div`,{children:[`cellsSelection.mode (режим выделения)`,(0,v.jsx)(s,{value:i,onChange:e=>o(e),items:C.map(e=>({label:e,value:e}))})]})]}),(0,v.jsxs)(h,{children:[`Водите мышью по строкам — data-ячейки подсвечиваются серым, служебные колонки (нумерация/чекбокс) — голубым, как при селектинге. Checkbox-строки (3 и 5) под курсором темнеют целиком. Клик по строке (активная строка / выделение) рисуется `,(0,v.jsx)(`b`,{children:`поверх`}),` hover-подсветки и перекрывает её; после сброса выделения hover снова виден.`]}),(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`700px`,maxWidth:980},hoverEffects:x[e],highlightActiveType:n,cellsSelection:{mode:i},rowMarkers:{startIndex:1},selecting:{state:l,rowKeyGetter:T}},columnConfig:u,rows:c},[e,n,i].join(`-`))]})}},k={name:`Минимальное включение`,...c({preCode:E,previewSource:`shown`}),render:()=>{let[e]=(0,_.useState)(a),t=(0,_.useMemo)(()=>w,[]);return(0,v.jsx)(p,{tableConfig:{containerStyle:{height:`600px`},hoverEffects:{row:!0}},columnConfig:t,rows:e})}},A=[`HoverEffectsPlayground`,`HoverEffectsRowSimple`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode: playgroundPreCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [hoverOption, setHoverOption] = useState<HoverEffectsOption>('row');
    const [highlightActiveType, setHighlightActiveType] = useState<HighlightActiveType>('row');
    const [selectionMode, setSelectionMode] = useState<CellsSelectionMode>('range-cell');
    const [rows] = useState(createRows);
    const selectingStateAndSetter = useState<ReadonlySet<string | number>>(() => new Set(rows.filter(row => [3, 5].includes(Number(row.id))).map(getRowSelectionKey)));
    const columnConfig = useMemo<readonly ColumnConfig<TableRow>[]>(() => COLUMN_CONFIG, []);
    return <>
        <div style={{
        display: 'grid',
        gap: 12,
        maxWidth: 420,
        marginBottom: 16
      }}>
          <div>
            hoverEffects (эффекты при наведении)
            <Select value={hoverOption} onChange={value => setHoverOption(value as HoverEffectsOption)} items={HOVER_EFFECTS_OPTIONS.map(item => ({
            label: item,
            value: item
          }))} />
          </div>

          <div>
            highlightActiveType (залипшая активная строка)
            <Select value={highlightActiveType} onChange={value => setHighlightActiveType(value as HighlightActiveType)} items={HIGHLIGHT_ACTIVE_TYPE_OPTIONS.map(item => ({
            label: item,
            value: item
          }))} />
          </div>

          <div>
            cellsSelection.mode (режим выделения)
            <Select value={selectionMode} onChange={value => setSelectionMode(value as CellsSelectionMode)} items={SELECTION_MODE_OPTIONS.map(item => ({
            label: item,
            value: item
          }))} />
          </div>
        </div>

        <StoryHint>
          Водите мышью по строкам — data-ячейки подсвечиваются серым, служебные
          колонки (нумерация/чекбокс) — голубым, как при селектинге.
          Checkbox-строки (3 и 5) под курсором темнеют целиком. Клик по строке
          (активная строка / выделение) рисуется <b>поверх</b> hover-подсветки и
          перекрывает её; после сброса выделения hover снова виден.
        </StoryHint>

        <TableCanvas key={[hoverOption, highlightActiveType, selectionMode].join('-')} tableConfig={{
        containerStyle: {
          height: '700px',
          maxWidth: 980
        },
        hoverEffects: HOVER_EFFECTS_BY_OPTION[hoverOption],
        highlightActiveType,
        cellsSelection: {
          mode: selectionMode
        },
        rowMarkers: {
          startIndex: 1
        },
        selecting: {
          state: selectingStateAndSetter,
          rowKeyGetter: getRowSelectionKey
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...O.parameters?.docs?.source},description:{story:`Playground: hoverEffects.row (подсветка строки под курсором) вместе с
селектингом и highlightActiveType. Hover — самый нижний визуальный слой:
выделение ячеек/строк и «залипшая» активная строка рисуются поверх и
перекрывают его. Служебные колонки hovered-строки темнеют голубым (как при
селектинге), checkbox-строки под курсором темнеют целиком (как hover шапки).`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Минимальное включение',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<TableRow>[]>(() => COLUMN_CONFIG, []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: '600px'
      },
      hoverEffects: {
        row: true
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...k.parameters?.docs?.source},description:{story:"Минимальное включение: `tableConfig.hoverEffects: { row: true }` —\nhover-подсветка строки цветами из темы, без остальных фич.",...k.parameters?.docs?.description}}}})))()}export{j as n,g as t};