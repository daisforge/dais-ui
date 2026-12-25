import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{Aa as o,Bi as s,Vi as c,ka as l}from"./@salutejs/sdds-finai-BoTrrmK8.js";import{n as u,t as d}from"./Select-DqT1k0YF.js";import{c as f,o as p}from"./@daisforge/glide-data-grid-C4szBjz8.js";import{n as m,t as h}from"./storySourceDoc-CZAtbknf.js";import{n as g,t as _}from"./DocStoryTemplate-r8_qCZeF.js";import{i as v,r as y}from"./TableCanvas-_ivZxqtv.js";import{n as b,t as x}from"./StoryHint-CVqxGVHy.js";var S=t({ColumnBreakDiagnostic:()=>V,Controlled:()=>j,EnableToggles:()=>P,MultiRangeSelect:()=>M,OutlineEachRange:()=>N,ProjectionResetDemo:()=>B,SelectionModes:()=>A,ServerSort:()=>F,__namedExportsOrder:()=>H,default:()=>T}),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{i(),g(),b(),h(),o(),c(),u(),f(),v(),C=n(),w=r(),T={title:`Organisms/TableCanvas/CellsSelection`,tags:[`!autodocs`],parameters:{docs:{page:_}}},E=[{label:`range-cell`,value:`range-cell`},{label:`multi-range-cell`,value:`multi-range-cell`},{label:`cell`,value:`cell`},{label:`disabled`,value:`disabled`}],D={current:void 0,rows:p.empty(),columns:p.empty()},O=[{key:`id`,name:`ID`,width:90},{key:`task`,name:`Title`,width:260},{key:`priority`,name:`Priority`,width:180},{key:`issueType`,name:`Issue Type`,width:180},{key:`complete`,name:`% Complete`,width:160}],k=`
import {
  type ColumnConfig,
  CompactSelection,
  type GridSelection,
  type CellsSelectionMode,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

const SELECTION_MODE_OPTIONS: Array<{ label: string; value: CellsSelectionMode }> = [
  { label: 'range-cell', value: 'range-cell' },
  { label: 'multi-range-cell', value: 'multi-range-cell' },
  { label: 'cell', value: 'cell' },
  { label: 'disabled', value: 'disabled' },
];

const EMPTY_SELECTION: GridSelection = {
  current: undefined,
  rows: CompactSelection.empty(),
  columns: CompactSelection.empty(),
};

const COLUMN_CONFIG: readonly ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 90 },
  { key: 'task', name: 'Title', width: 260 },
  { key: 'priority', name: 'Priority', width: 180 },
  { key: 'issueType', name: 'Issue Type', width: 180 },
  { key: 'complete', name: '% Complete', width: 160 },
];

`,A={name:`Режимы выделения (cellsSelection.mode)`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),[t,n]=(0,C.useState)(`range-cell`),r=(0,C.useMemo)(()=>O,[]);return(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`div`,{style:{maxWidth:320,marginBottom:12},children:(0,w.jsx)(d,{label:`Режим выделения`,value:t,onChange:e=>n(e),items:E})}),(0,w.jsxs)(x,{children:[(0,w.jsx)(`b`,{children:`range-cell`}),` — тянем мышкой диапазон ячеек.`,` `,(0,w.jsx)(`b`,{children:`multi-range-cell`}),` — то же + Ctrl/Cmd копит несколько диапазонов.`,` `,(0,w.jsx)(`b`,{children:`cell`}),` — одиночная ячейка. `,(0,w.jsx)(`b`,{children:`disabled`}),` — выделение ячеек отключено.`,(0,w.jsx)(`br`,{}),`Клик/драг по колонке нумерации → выделение строки (Ctrl — группа). Клик по шапке → выделение колонки (Shift — диапазон, Ctrl — несмежно). Copy/Paste (Ctrl+C/V) работают по выделению.`]}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:t},rowMarkers:{startIndex:1},editing:{emptyCellPlaceholder:!0,onRowsChange:()=>void 0,rowKeyGetter:e=>`${e.id}`,defaultEnabled:!0}},columnConfig:r,rows:e})]})}},j={name:`Контролируемое выделение извне (controlled)`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),t=(0,C.useMemo)(()=>O,[]),n=(0,C.useState)(D),[r,i]=n,o=r.current?`x=${r.current.range.x} y=${r.current.range.y} w=${r.current.range.width} h=${r.current.range.height}`:`нет выделения`;return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`,marginBottom:12},children:[(0,w.jsx)(l,{onClick:()=>i(D),children:`Сбросить выделение`}),(0,w.jsx)(l,{onClick:()=>i({current:{cell:[1,0],range:{x:1,y:0,width:2,height:3},rangeStack:[]},rows:p.empty(),columns:p.empty()}),children:`Выделить Title:Priority (строки 1–3)`})]}),(0,w.jsxs)(x,{children:[`Выделение — `,(0,w.jsx)(`b`,{children:`controlled`}),` через`,` `,(0,w.jsx)(`code`,{children:`tableConfig.cellsSelection.state`}),` ([value, setter]). Кнопки задают/сбрасывают внешний стейт, таблица реагирует. Контролируется нативная ось (ячейки/диапазон/смежные строки и колонки); несмежный Ctrl-выбор — внутренний.`,(0,w.jsx)(`br`,{}),`Текущее выделение: `,(0,w.jsx)(`b`,{children:o}),`.`]}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:`range-cell`,state:n},rowMarkers:{startIndex:1}},columnConfig:t,rows:e})]})}},M={name:`Мультивыбор диапазонов (multi-range-cell)`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),t=(0,C.useMemo)(()=>O,[]),[n,r]=(0,C.useState)(null);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(x,{children:[(0,w.jsx)(`b`,{children:`multi-range-cell`}),`: тяни мышкой диапазон, затем `,(0,w.jsx)(`b`,{children:`Ctrl/Cmd`}),` + клик/драг — докидывай ещё диапазоны. По умолчанию каждый диапазон выделен заливкой и рамкой.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Copy (Ctrl+C):`}),` работает, если разрозненный выбор в пределах`,` `,(0,w.jsx)(`b`,{children:`одной колонки`}),` или `,(0,w.jsx)(`b`,{children:`одной строки`}),` — промежутки схлопываются (значения копируются подряд), либо если куски складываются в сплошной прямоугольник. Разброс сразу по строкам и колонкам не копируется — в`,` `,(0,w.jsx)(`b`,{children:`notifications`}),` уходит ошибка (плашка ниже).`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Paste`}),` со схлопыванием промежутков — в режиме редактирования, см. `,(0,w.jsx)(`b`,{children:`Copy-Paste-Fill`}),`.`]}),n&&(0,w.jsxs)(`p`,{style:{fontSize:13,marginBottom:8,padding:`6px 10px`,borderRadius:6,background:`#fdecec`,color:`#a33`},children:[`notifications: `,n]}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:`multi-range-cell`},rowMarkers:{startIndex:1},notifications:{onNotification:e=>r(`[${e.type}/${e.level}] ${e.message} (${e.code})`)}},columnConfig:t,rows:e})]})}},N={name:`Рамка у каждого Ctrl-диапазона (outlineEachRange)`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),t=(0,C.useMemo)(()=>O,[]),[n,r]=(0,C.useState)(!0);return(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`div`,{style:{marginBottom:12},children:(0,w.jsx)(s,{checked:n,onChange:e=>r(e.target.checked),label:(0,w.jsx)(`div`,{children:`cellsSelection.outlineEachRange`})})}),(0,w.jsxs)(x,{children:[`Выдели диапазон, затем с `,(0,w.jsx)(`b`,{children:`Ctrl/Cmd`}),` добавь ещё несколько. По умолчанию рамка есть у каждого диапазона. Сними флажок, чтобы рамка осталась только у последнего, а остальные были видны по заливке.`,(0,w.jsx)(`br`,{}),`Протяни новый диапазон поверх старого: поглощённый диапазон рамку не получает. У соседних диапазонов на стыке видна общая линия.`]}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:`multi-range-cell`,outlineEachRange:n},rowMarkers:{startIndex:1}},columnConfig:t,rows:e})]})}},P={name:`Включение/выключение колонок и строк`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),t=(0,C.useMemo)(()=>O,[]),[n,r]=(0,C.useState)(!0),[i,o]=(0,C.useState)(!0);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`div`,{style:{display:`flex`,gap:20,marginBottom:12},children:[(0,w.jsx)(s,{checked:n,onChange:e=>r(e.target.checked),label:(0,w.jsx)(`div`,{children:`enableColumnSelection`})}),(0,w.jsx)(s,{checked:i,onChange:e=>o(e.target.checked),label:(0,w.jsx)(`div`,{children:`enableRowSelection`})})]}),(0,w.jsx)(x,{children:`Сними галочку — клик по шапке (колонки) или по колонке нумерации (строки) перестанет выделять. Выделение ячеек мышью при этом продолжает работать.`}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:`range-cell`,enableColumnSelection:n,enableRowSelection:i},rowMarkers:{startIndex:1}},columnConfig:t,rows:e})]})}},F={args:{replaceOnLoad:!1,resetOnViewChange:!0,extraRows:0},argTypes:{replaceOnLoad:{name:`Заменить таблицу оверлеем на время запроса`},resetOnViewChange:{name:`Сбрасывать выделение при смене выборки`},extraRows:{name:`Дополнительные строки`,control:{type:`select`},options:[0,100]}},name:`Серверная сортировка`,...m({preCode:`import { useMemo, useState } from 'react';
import { Button, TableCanvas } from '@daisforge/ui';
import { CompactSelection, type GridSelection, type SortColumn } from '@daisforge/ui/components/TableCanvas';`,type:`code`,previewSource:`shown`}),render:({replaceOnLoad:e=!1,resetOnViewChange:t,extraRows:n=0})=>{let[r,i]=(0,C.useState)(!1),a=(0,C.useMemo)(()=>{let e=[{id:10,department:`Учёт`,name:`Анна`},{id:20,department:`Учёт`,name:`Борис`},{id:30,department:`Склад`,name:`Вера`},{id:40,department:`Склад`,name:`Глеб`},...Array.from({length:n},(e,t)=>({id:50+t,department:`Отдел ${t}`,name:`Сотрудник ${t}`}))];return r?e.reverse():e},[n,r]),o=(0,C.useState)({rows:p.empty(),columns:p.empty()}),[s,c]=(0,C.useState)([]),[u,d]=(0,C.useState)(!1),[f,m]=(0,C.useState)(!1),h=(0,C.useMemo)(()=>{let e={key:`department`,name:`Отдел`,width:130},t={key:`name`,name:`Имя`,width:150},n={key:`id`,name:`ID`,width:100,sortingType:`numberSort`};return f?[t,e,n]:[e,t,n]},[f]),{current:g}=o[0];return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,w.jsx)(`p`,{children:`Выделите несколько ячеек. Запросите сортировку, затем примените ответ сервера.`}),(0,w.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,w.jsx)(l,{disabled:u,onClick:()=>{c([{columnKey:`id`,direction:s[0]?.direction===`DESC`?`ASC`:`DESC`}]),d(!0)},children:`Запросить сортировку`}),(0,w.jsx)(l,{disabled:!u,onClick:()=>{i(e=>!e),d(!1)},children:`Применить ответ`}),(0,w.jsx)(l,{onClick:()=>m(e=>!e),children:f?`Вернуть порядок колонок`:`Переместить имя в начало`}),s.length>0&&!u&&(0,w.jsx)(l,{onClick:()=>{let e=a.findIndex(e=>e.id===20),t=h.findIndex(e=>e.key===`name`);t<0||e<0||o[1]({rows:p.empty(),columns:p.empty(),current:{cell:[t,e],range:{x:t,y:e,width:1,height:1},rangeStack:[]}})},children:`Выделить Бориса`})]}),(0,w.jsx)(`output`,{children:g?`ID ${a[g.cell[1]]?.id}, колонка ${g.cell[0]+1}, диапазон ${g.range.width} × ${g.range.height}`:`Выделение пусто`}),(0,w.jsx)(y,{rows:a,columnConfig:h,tableConfig:{containerStyle:{height:280},loadingOverlay:{active:e&&u},sorting:{state:[s,c],manualSorting:!0},mergeCells:{mergeByCellValues:[`department`]},cellsSelection:{resetOnViewChange:t,rowKeyGetter:e=>e.id,state:o}}})]})}},I=[{key:`id`,name:`ID`,width:90,sortingType:`numberSort`},{key:`task`,name:`Title`,width:240,sortingType:`stringSort`},{key:`priority`,name:`Priority`,width:160,sortingType:`stringSort`},{key:`issueType`,name:`Issue Type`,width:160},{key:`complete`,name:`% Complete`,width:140,sortingType:`numberSort`}],L=25,R=Array.from({length:100},(e,t)=>({id:t,task:`Задача ${t}`,priority:t%2?`Средний`:`Высокий`,issueType:`Задача`,complete:t%100})),z=`type TaskRow = { id: number; task: string; priority: string; issueType: string; complete: number };\nconst COLUMNS: readonly ColumnConfig<TaskRow>[] = ${JSON.stringify(I,null,2)};\nconst allRows = Array.from({ length: 100 }, (_, id) => ({ id, task: 'Задача ' + id, priority: id % 2 ? 'Средний' : 'Высокий', issueType: 'Задача', complete: id % 100 }));\n`,B={name:`Смена страницы и обновление данных`,...m({preCode:`import { useState } from 'react';
import { Button, TableCanvas } from '@daisforge/ui';
import type { ColumnConfig, SortColumn } from '@daisforge/ui/components/TableCanvas';
const PAGE_SIZE = ${L};
${z}`,type:`code`,previewSource:`shown`}),render:()=>{let[e,t]=(0,C.useState)([]),[n,r]=(0,C.useState)(0),[i,a]=(0,C.useState)(0),[o,s]=(0,C.useState)(()=>R.slice(0,L)),[c,u]=(0,C.useState)(()=>new Set),d=e=>{r(e),s(R.slice(e*L,(e+1)*L)),a(e=>e+1)};return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,w.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,w.jsx)(l,{size:`xs`,disabled:n===0,onClick:()=>d(n-1),children:`← Страница`}),(0,w.jsx)(l,{size:`xs`,disabled:(n+1)*L>=R.length,onClick:()=>d(n+1),children:`Страница →`}),(0,w.jsx)(l,{size:`xs`,view:`secondary`,onClick:()=>{s(e=>e.map(e=>({...e})))},children:`Live-рефетч того же состава (рамка живёт)`}),(0,w.jsx)(l,{size:`xs`,view:`secondary`,onClick:()=>{s(e=>[...e].reverse()),a(e=>e+1)},children:`Рефетч с новым составом (сброс)`}),(0,w.jsxs)(`span`,{style:{alignSelf:`center`,fontSize:12},children:[`страница `,n+1,` · выбрано строк: `,c.size]})]}),(0,w.jsx)(`div`,{style:{height:420},children:(0,w.jsx)(y,{rows:o,columnConfig:I,tableConfig:{sorting:{state:[e,t]},cellsSelection:{resetOnViewChange:!0,dataRevision:i,rowKeyGetter:e=>e.id},selecting:{state:[c,u],rowKeyGetter:e=>e.id},rowMarkers:{}}})})]})}},V={name:`Скрытие и перестановка колонок`,...m({preCode:`import { useMemo, useState } from 'react';
import { Button, TableCanvas } from '@daisforge/ui';
import type { ColumnConfig } from '@daisforge/ui/components/TableCanvas';
${z}`,type:`code`,previewSource:`shown`}),render:()=>{let[e,t]=(0,C.useState)(null),[n,r]=(0,C.useState)(!1),i=(0,C.useMemo)(()=>R.slice(0,30),[]),a=(0,C.useMemo)(()=>{let t=I.filter(t=>t.key!==e);return n&&(t=[...t].reverse()),t},[e,n]);return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,w.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,w.jsx)(l,{size:`xs`,view:`secondary`,onClick:()=>t(e=>e===`priority`?null:`priority`),children:e?`Вернуть колонку Priority`:`Скрыть колонку Priority`}),(0,w.jsx)(l,{size:`xs`,view:`secondary`,onClick:()=>r(e=>!e),children:n?`Вернуть порядок колонок`:`Обратный порядок колонок`})]}),(0,w.jsx)(`div`,{style:{height:420},children:(0,w.jsx)(y,{rows:i,columnConfig:a,tableConfig:{cellsSelection:{resetOnViewChange:!0,rowKeyGetter:e=>e.id},rowMarkers:{}}})})]})}},H=[`SelectionModes`,`Controlled`,`MultiRangeSelect`,`OutlineEachRange`,`EnableToggles`,`ServerSort`,`ProjectionResetDemo`,`ColumnBreakDiagnostic`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Режимы выделения (cellsSelection.mode)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const [selectionMode, setSelectionMode] = useState<CellsSelectionMode>('range-cell');
    const columnConfig = useMemo(() => COLUMN_CONFIG, []);
    return <div>
        <div style={{
        maxWidth: 320,
        marginBottom: 12
      }}>
          <Select label="Режим выделения" value={selectionMode} onChange={value => setSelectionMode(value as CellsSelectionMode)} items={SELECTION_MODE_OPTIONS} />
        </div>

        <StoryHint>
          <b>range-cell</b> — тянем мышкой диапазон ячеек.{' '}
          <b>multi-range-cell</b> — то же + Ctrl/Cmd копит несколько диапазонов.{' '}
          <b>cell</b> — одиночная ячейка. <b>disabled</b> — выделение ячеек
          отключено.
          <br />
          Клик/драг по колонке нумерации → выделение строки (Ctrl — группа).
          Клик по шапке → выделение колонки (Shift — диапазон, Ctrl — несмежно).
          Copy/Paste (Ctrl+C/V) работают по выделению.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        cellsSelection: {
          mode: selectionMode
        },
        rowMarkers: {
          startIndex: 1
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: () => undefined,
          rowKeyGetter: r => \`\${r.id}\`,
          defaultEnabled: true
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Контролируемое выделение извне (controlled)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo(() => COLUMN_CONFIG, []);
    const gridSelectionState = useState<GridSelection>(EMPTY_SELECTION);
    const [gridSelection, setGridSelection] = gridSelectionState;
    const summary = gridSelection.current ? \`x=\${gridSelection.current.range.x} y=\${gridSelection.current.range.y} w=\${gridSelection.current.range.width} h=\${gridSelection.current.range.height}\` : 'нет выделения';
    return <div>
        <div style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        marginBottom: 12
      }}>
          <Button onClick={() => setGridSelection(EMPTY_SELECTION)}>
            Сбросить выделение
          </Button>
          <Button onClick={() => setGridSelection({
          current: {
            cell: [1, 0],
            range: {
              x: 1,
              y: 0,
              width: 2,
              height: 3
            },
            rangeStack: []
          },
          rows: CompactSelection.empty(),
          columns: CompactSelection.empty()
        })}>
            Выделить Title:Priority (строки 1–3)
          </Button>
        </div>

        <StoryHint>
          Выделение — <b>controlled</b> через{' '}
          <code>tableConfig.cellsSelection.state</code> ([value, setter]).
          Кнопки задают/сбрасывают внешний стейт, таблица реагирует.
          Контролируется нативная ось (ячейки/диапазон/смежные строки и
          колонки); несмежный Ctrl-выбор — внутренний.
          <br />
          Текущее выделение: <b>{summary}</b>.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        cellsSelection: {
          mode: 'range-cell',
          state: gridSelectionState
        },
        rowMarkers: {
          startIndex: 1
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Мультивыбор диапазонов (multi-range-cell)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo(() => COLUMN_CONFIG, []);
    // Таблица сама тосты не рисует: ошибки copy/paste приходят в notifications,
    // показ — на стороне потребителя. Здесь показываем последнее событие плашкой.
    const [lastNotification, setLastNotification] = useState<string | null>(null);
    return <div>
        <StoryHint>
          <b>multi-range-cell</b>: тяни мышкой диапазон, затем <b>Ctrl/Cmd</b> +
          клик/драг — докидывай ещё диапазоны. По умолчанию каждый диапазон
          выделен заливкой и рамкой.
          <br />
          <b>Copy (Ctrl+C):</b> работает, если разрозненный выбор в пределах{' '}
          <b>одной колонки</b> или <b>одной строки</b> — промежутки схлопываются
          (значения копируются подряд), либо если куски складываются в сплошной
          прямоугольник. Разброс сразу по строкам и колонкам не копируется — в{' '}
          <b>notifications</b> уходит ошибка (плашка ниже).
          <br />
          <b>Paste</b> со схлопыванием промежутков — в режиме редактирования,
          см. <b>Copy-Paste-Fill</b>.
        </StoryHint>

        {lastNotification && <p style={{
        fontSize: 13,
        marginBottom: 8,
        padding: '6px 10px',
        borderRadius: 6,
        background: '#fdecec',
        color: '#a33'
      }}>
            notifications: {lastNotification}
          </p>}

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        cellsSelection: {
          mode: 'multi-range-cell'
        },
        rowMarkers: {
          startIndex: 1
        },
        notifications: {
          onNotification: event => setLastNotification(\`[\${event.type}/\${event.level}] \${event.message} (\${event.code})\`)
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Рамка у каждого Ctrl-диапазона (outlineEachRange)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo(() => COLUMN_CONFIG, []);
    const [outlineEachRange, setOutlineEachRange] = useState(true);
    return <div>
        <div style={{
        marginBottom: 12
      }}>
          <Checkbox checked={outlineEachRange} onChange={e => setOutlineEachRange(e.target.checked)} label={<div>cellsSelection.outlineEachRange</div>} />
        </div>

        <StoryHint>
          Выдели диапазон, затем с <b>Ctrl/Cmd</b> добавь ещё несколько. По
          умолчанию рамка есть у каждого диапазона. Сними флажок, чтобы рамка
          осталась только у последнего, а остальные были видны по заливке.
          <br />
          Протяни новый диапазон поверх старого: поглощённый диапазон рамку не
          получает. У соседних диапазонов на стыке видна общая линия.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        cellsSelection: {
          mode: 'multi-range-cell',
          outlineEachRange
        },
        rowMarkers: {
          startIndex: 1
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Включение/выключение колонок и строк',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo(() => COLUMN_CONFIG, []);
    const [enableColumnSelection, setEnableColumnSelection] = useState(true);
    const [enableRowSelection, setEnableRowSelection] = useState(true);
    return <div>
        <div style={{
        display: 'flex',
        gap: 20,
        marginBottom: 12
      }}>
          <Checkbox checked={enableColumnSelection} onChange={e => setEnableColumnSelection(e.target.checked)} label={<div>enableColumnSelection</div>} />
          <Checkbox checked={enableRowSelection} onChange={e => setEnableRowSelection(e.target.checked)} label={<div>enableRowSelection</div>} />
        </div>

        <StoryHint>
          Сними галочку — клик по шапке (колонки) или по колонке нумерации
          (строки) перестанет выделять. Выделение ячеек мышью при этом
          продолжает работать.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        cellsSelection: {
          mode: 'range-cell',
          enableColumnSelection,
          enableRowSelection
        },
        rowMarkers: {
          startIndex: 1
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    replaceOnLoad: false,
    resetOnViewChange: true,
    extraRows: 0
  },
  argTypes: {
    replaceOnLoad: {
      name: 'Заменить таблицу оверлеем на время запроса'
    },
    resetOnViewChange: {
      name: 'Сбрасывать выделение при смене выборки'
    },
    extraRows: {
      name: 'Дополнительные строки',
      control: {
        type: 'select'
      },
      options: [0, 100]
    }
  },
  name: 'Серверная сортировка',
  ...storySourceDoc({
    preCode: \`import { useMemo, useState } from 'react';
import { Button, TableCanvas } from '@daisforge/ui';
import { CompactSelection, type GridSelection, type SortColumn } from '@daisforge/ui/components/TableCanvas';\`,
    type: 'code',
    previewSource: 'shown'
  }),
  render: ({
    replaceOnLoad = false,
    resetOnViewChange,
    extraRows = 0
  }) => {
    const [reversed, setReversed] = useState(false);
    const rows = useMemo(() => {
      const records = [{
        id: 10,
        department: 'Учёт',
        name: 'Анна'
      }, {
        id: 20,
        department: 'Учёт',
        name: 'Борис'
      }, {
        id: 30,
        department: 'Склад',
        name: 'Вера'
      }, {
        id: 40,
        department: 'Склад',
        name: 'Глеб'
      }, ...Array.from({
        length: extraRows
      }, (_, i) => ({
        id: 50 + i,
        department: \`Отдел \${i}\`,
        name: \`Сотрудник \${i}\`
      }))];
      return reversed ? records.reverse() : records;
    }, [extraRows, reversed]);
    const selection = useState<GridSelection>({
      rows: CompactSelection.empty(),
      columns: CompactSelection.empty()
    });
    const [sortColumns, setSortColumns] = useState<readonly SortColumn[]>([]);
    const [waiting, setWaiting] = useState(false);
    const [nameFirst, setNameFirst] = useState(false);
    const columns = useMemo(() => {
      const department = {
        key: 'department',
        name: 'Отдел',
        width: 130
      };
      const name = {
        key: 'name',
        name: 'Имя',
        width: 150
      };
      const id = {
        key: 'id',
        name: 'ID',
        width: 100,
        sortingType: 'numberSort' as const
      };
      return nameFirst ? [name, department, id] : [department, name, id];
    }, [nameFirst]);
    const {
      current
    } = selection[0];
    return <div style={{
      display: 'grid',
      gap: 12
    }}>
        <p>
          Выделите несколько ячеек. Запросите сортировку, затем примените ответ
          сервера.
        </p>
        <div style={{
        display: 'flex',
        gap: 8
      }}>
          <Button disabled={waiting} onClick={() => {
          setSortColumns([{
            columnKey: 'id',
            direction: sortColumns[0]?.direction === 'DESC' ? 'ASC' : 'DESC'
          }]);
          setWaiting(true);
        }}>
            Запросить сортировку
          </Button>
          <Button disabled={!waiting} onClick={() => {
          setReversed(prev => !prev);
          setWaiting(false);
        }}>
            Применить ответ
          </Button>
          <Button onClick={() => setNameFirst(prev => !prev)}>
            {nameFirst ? 'Вернуть порядок колонок' : 'Переместить имя в начало'}
          </Button>
          {sortColumns.length > 0 && !waiting && <Button onClick={() => {
          const y = rows.findIndex(row => row.id === 20);
          const x = columns.findIndex(column => column.key === 'name');
          if (x < 0 || y < 0) return;
          selection[1]({
            rows: CompactSelection.empty(),
            columns: CompactSelection.empty(),
            current: {
              cell: [x, y],
              range: {
                x,
                y,
                width: 1,
                height: 1
              },
              rangeStack: []
            }
          });
        }}>
              Выделить Бориса
            </Button>}
        </div>
        <output>
          {current ? \`ID \${rows[current.cell[1]]?.id}, колонка \${current.cell[0] + 1}, диапазон \${current.range.width} × \${current.range.height}\` : 'Выделение пусто'}
        </output>
        <TableCanvas rows={rows} columnConfig={columns} tableConfig={{
        containerStyle: {
          height: 280
        },
        loadingOverlay: {
          active: replaceOnLoad && waiting
        },
        sorting: {
          state: [sortColumns, setSortColumns],
          manualSorting: true
        },
        mergeCells: {
          mergeByCellValues: ['department']
        },
        cellsSelection: {
          resetOnViewChange,
          rowKeyGetter: row => row.id,
          state: selection
        }
      }} />
      </div>;
  }
}`,...F.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Смена страницы и обновление данных',
  ...storySourceDoc({
    preCode: \`import { useState } from 'react';
import { Button, TableCanvas } from '@daisforge/ui';
import type { ColumnConfig, SortColumn } from '@daisforge/ui/components/TableCanvas';
const PAGE_SIZE = \${PAGE_SIZE};
\${taskTableDataCode}\`,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    const [sortColumns, setSortColumns] = useState<readonly SortColumn[]>([]);
    const [page, setPage] = useState(0);
    // Версия меняется при смене страницы или порядка записей.
    const [revision, setRevision] = useState(0);
    const [rows, setRows] = useState<TaskRow[]>(() => allRows.slice(0, PAGE_SIZE));
    const [selectedRows, setSelectedRows] = useState<ReadonlySet<number>>(() => new Set<number>());
    const goToPage = (next: number) => {
      setPage(next);
      setRows(allRows.slice(next * PAGE_SIZE, (next + 1) * PAGE_SIZE));
      setRevision(r => r + 1);
    };

    // Фоновое обновление сохраняет порядок и ключи записей.
    const refetchSame = () => {
      setRows(prev => prev.map(r => ({
        ...r
      })));
    };
    const refetchChanged = () => {
      setRows(prev => [...prev].reverse());
      setRevision(r => r + 1);
    };
    return <div style={{
      display: 'grid',
      gap: 12
    }}>
        <div style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }}>
          <Button size="xs" disabled={page === 0} onClick={() => goToPage(page - 1)}>
            ← Страница
          </Button>
          <Button size="xs" disabled={(page + 1) * PAGE_SIZE >= allRows.length} onClick={() => goToPage(page + 1)}>
            Страница →
          </Button>
          <Button size="xs" view="secondary" onClick={refetchSame}>
            Live-рефетч того же состава (рамка живёт)
          </Button>
          <Button size="xs" view="secondary" onClick={refetchChanged}>
            Рефетч с новым составом (сброс)
          </Button>
          <span style={{
          alignSelf: 'center',
          fontSize: 12
        }}>
            страница {page + 1} · выбрано строк: {selectedRows.size}
          </span>
        </div>
        <div style={{
        height: 420
      }}>
          <TableCanvas rows={rows} columnConfig={COLUMNS} tableConfig={{
          sorting: {
            state: [sortColumns, setSortColumns]
          },
          cellsSelection: {
            resetOnViewChange: true,
            dataRevision: revision,
            rowKeyGetter: row => row.id
          },
          selecting: {
            state: [selectedRows, setSelectedRows],
            rowKeyGetter: row => row.id
          },
          rowMarkers: {}
        }} />
        </div>
      </div>;
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Скрытие и перестановка колонок',
  ...storySourceDoc({
    preCode: \`import { useMemo, useState } from 'react';
import { Button, TableCanvas } from '@daisforge/ui';
import type { ColumnConfig } from '@daisforge/ui/components/TableCanvas';
\${taskTableDataCode}\`,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    const [hiddenKey, setHiddenKey] = useState<string | null>(null);
    const [swapped, setSwapped] = useState(false);
    const rows = useMemo(() => allRows.slice(0, 30), []);
    const columns = useMemo(() => {
      let cols = COLUMNS.filter(c => c.key !== hiddenKey);
      if (swapped) {
        cols = [...cols].reverse();
      }
      return cols;
    }, [hiddenKey, swapped]);
    return <div style={{
      display: 'grid',
      gap: 12
    }}>
        <div style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }}>
          <Button size="xs" view="secondary" onClick={() => setHiddenKey(k => k === 'priority' ? null : 'priority')}>
            {hiddenKey ? 'Вернуть колонку Priority' : 'Скрыть колонку Priority'}
          </Button>
          <Button size="xs" view="secondary" onClick={() => setSwapped(s => !s)}>
            {swapped ? 'Вернуть порядок колонок' : 'Обратный порядок колонок'}
          </Button>
        </div>
        <div style={{
        height: 420
      }}>
          <TableCanvas rows={rows} columnConfig={columns} tableConfig={{
          cellsSelection: {
            resetOnViewChange: true,
            rowKeyGetter: row => row.id
          },
          rowMarkers: {}
        }} />
        </div>
      </div>;
  }
}`,...V.parameters?.docs?.source}}}})))()}export{U as n,S as t};