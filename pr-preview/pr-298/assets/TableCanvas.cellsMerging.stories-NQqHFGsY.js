import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Aa as i,ka as a}from"./@salutejs/sdds-finai-BoTrrmK8.js";import{n as o,t as s}from"./Select-DqT1k0YF.js";import{n as c,t as l}from"./storySourceDoc-CZAtbknf.js";import{n as u,t as d}from"./DocStoryTemplate-r8_qCZeF.js";import{i as f,n as ee,r as p,t as m}from"./TableCanvas-_ivZxqtv.js";import{n as te,t as h}from"./StoryHint-CVqxGVHy.js";var ne=t({Colspan:()=>A,ControlledSpans:()=>P,DerivedGroupingSortFilter:()=>w,FormatInBlock:()=>I,LazyRowSpanBlocks:()=>H,LazyRowSpanSorted:()=>G,MergedSelectEditing:()=>O,Rectangular:()=>M,RowSpanBasic:()=>S,SpanByWithEditing:()=>E,StickyContent:()=>Q,__namedExportsOrder:()=>$,default:()=>v}),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function re(){return(re=e((()=>{u(),te(),l(),i(),o(),ee(),f(),g=n(),_=r(),v={title:`Organisms/TableCanvas/CellsMerging`,tags:[`!autodocs`],parameters:{docs:{page:d}}},y=[{label:`cell`,value:`cell`},{label:`range-cell`,value:`range-cell`},{label:`multi-range-cell`,value:`multi-range-cell`},{label:`disabled`,value:`disabled`}],b=[{label:`row`,value:`row`},{label:`disabled`,value:`disabled`}],x=`
import { useMemo, useRef, useState } from 'react';
import { Select } from '@daisforge/ui';
import {
  Canvas,
  type CellsSelectionMode,
  type ColumnConfig,
  type HighlightActiveType,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

type Row = {
  id: number;
  role: string;
  dept: string;
  period: string;
  plan: number;
  fact: number;
};

// role/dept повторяются в данных блоками по 3 строки — объединение
// выводится из повторяющихся значений, данные не мутируются.
const GROUPS = [
  { role: 'Аналитик', dept: 'Отдел A' },
  { role: 'Разработчик', dept: 'Отдел B' },
  { role: 'Тестировщик', dept: 'Отдел C' },
  { role: 'Менеджер', dept: 'Отдел D' },
];
const PERIODS = ['Q1', 'Q2', 'Q3'];
const INITIAL_ROWS: Row[] = [];
let counter = 1;
for (const g of GROUPS) {
  for (const p of PERIODS) {
    INITIAL_ROWS.push({
      id: counter,
      role: g.role,
      dept: g.dept,
      period: p,
      plan: counter * 10,
      fact: counter * 8,
    });
    counter += 1;
  }
}

const SELECTION_MODE_OPTIONS: Array<{
  label: string;
  value: CellsSelectionMode;
}> = [
  { label: 'cell', value: 'cell' },
  { label: 'range-cell', value: 'range-cell' },
  { label: 'multi-range-cell', value: 'multi-range-cell' },
  { label: 'disabled', value: 'disabled' },
];

const HIGHLIGHT_ACTIVE_TYPE_OPTIONS: Array<{
  label: string;
  value: HighlightActiveType;
}> = [
  { label: 'row', value: 'row' },
  { label: 'disabled', value: 'disabled' },
];

export const Example = () => {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);
  const beforeEditRef = useRef(rows);
  const [selectionMode, setSelectionMode] =
    useState<CellsSelectionMode>('range-cell');
  const [highlightActiveType, setHighlightActiveType] =
    useState<HighlightActiveType>('disabled');

  const columns = useMemo<readonly ColumnConfig<Row>[]>(
    () => [
      { key: 'role', name: 'Роль (merge ×3)', width: 220 },
      {
        key: 'dept',
        name: 'Отдел (custom + merge ×3)',
        width: 220,
        renderCell: ({ row, theme }) => (
          <Canvas.Container padding={8} alignItems="center" justifyContent="center">
            <Canvas.Text color={theme.textDark}>{row.dept}</Canvas.Text>
          </Canvas.Container>
        ),
        copyData: (row) => row.dept,
        // У canvas-колонок превью по умолчанию выключено — включаем явно.
        renderCellPreview: 'cellEditorAsPreview',
      },
      { key: 'period', name: 'Период', width: 120, editingCell: { component: 'inputString' } },
      { key: 'plan', name: 'План', width: 120, editingCell: { component: 'inputNumber' } },
      { key: 'fact', name: 'Факт', width: 120, editingCell: { component: 'inputNumber' } },
    ],
    [],
  );

  return (
    <div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
        <Select
          target="textfield-like"
          label="Режим выделения"
          value={selectionMode}
          onChange={(v) => setSelectionMode(v as CellsSelectionMode)}
          items={SELECTION_MODE_OPTIONS}
        />
        <Select
          target="textfield-like"
          label="Highlight active"
          value={highlightActiveType}
          onChange={(v) => setHighlightActiveType(v as HighlightActiveType)}
          items={HIGHLIGHT_ACTIVE_TYPE_OPTIONS}
        />
      </div>
      <TableCanvas
        tableConfig={{
          containerStyle: { height: '600px' },
          highlightActiveType,
          rowMarkers: { startIndex: 1 },
          columnsControl: { enable: true },
          rowSize: { default: 'medium', showInControl: true },
          fullScreenEnabled: true,
          mergeCells: { mergeByCellValues: ['role', 'dept'] },
          cellsSelection: { mode: selectionMode, enableColumnSelection: true },
          cellTransfer: { fillHandle: true },
          editing: {
            emptyCellPlaceholder: true,
            onRowsChange: setRows,
            rowKeyGetter: (r) => \`\${r.id}\`,
            onEnableEditing: (enable) => {
              beforeEditRef.current = rows;
              enable();
            },
            onCancel: (disable) => {
              setRows(beforeEditRef.current);
              disable();
            },
            onSave: (disable) => {
              disable();
            },
          },
          resizableColumn: true,
        }}
        columnConfig={columns}
        rows={rows}
      />
    </div>
  );
};
`,S={name:`mergeByCellValues: объединение по значению`,...c({code:x,type:`code`,previewSource:`shown`}),render:()=>{let e=[{role:`Аналитик`,dept:`Отдел A`},{role:`Разработчик`,dept:`Отдел B`},{role:`Тестировщик`,dept:`Отдел C`},{role:`Менеджер`,dept:`Отдел D`}],t=[`Q1`,`Q2`,`Q3`],n=[],r=1;for(let i of e)for(let e of t)n.push({id:r,role:i.role,dept:i.dept,period:e,plan:r*10,fact:r*8}),r+=1;let[i,a]=(0,g.useState)(n),o=(0,g.useRef)(i),[c,l]=(0,g.useState)(`range-cell`),[u,d]=(0,g.useState)(`disabled`),f=(0,g.useMemo)(()=>[{key:`role`,name:`Роль (merge ×3)`,width:220},{key:`dept`,name:`Отдел (custom + merge ×3)`,width:220,renderCell:({row:e,theme:t})=>(0,_.jsx)(m.Container,{padding:8,alignItems:`center`,justifyContent:`center`,children:(0,_.jsx)(m.Text,{color:t.textDark,children:e.dept})}),copyData:e=>e.dept,renderCellPreview:`cellEditorAsPreview`},{key:`period`,name:`Период`,width:120,editingCell:{component:`inputString`}},{key:`plan`,name:`План`,width:120,editingCell:{component:`inputNumber`}},{key:`fact`,name:`Факт`,width:120,editingCell:{component:`inputNumber`}}],[]);return(0,_.jsxs)(`div`,{children:[(0,_.jsxs)(`div`,{style:{display:`flex`,gap:16,marginBottom:12},children:[(0,_.jsx)(s,{target:`textfield-like`,label:`Режим выделения`,value:c,onChange:e=>l(e),items:y}),(0,_.jsx)(s,{target:`textfield-like`,label:`Highlight active`,value:u,onChange:e=>d(e),items:b})]}),(0,_.jsx)(h,{children:`«Роль» и «Отдел» слиты блоками по три строки: значения в этих строках действительно одинаковые, объединение просто показывает их одной ячейкой. Остальные колонки обычные.`}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`600px`},highlightActiveType:u,rowMarkers:{startIndex:1},columnsControl:{enable:!0},rowSize:{default:`medium`,showInControl:!0},fullScreenEnabled:!0,mergeCells:{mergeByCellValues:[`role`,`dept`]},cellsSelection:{mode:c,enableColumnSelection:!0},cellTransfer:{fillHandle:!0},editing:{emptyCellPlaceholder:!0,onRowsChange:a,rowKeyGetter:e=>`${e.id}`,onEnableEditing:e=>{o.current=i,e()},onCancel:e=>{a(o.current),e()},onSave:e=>{e()}},resizableColumn:!0},columnConfig:f,rows:i})]})}},C=`
import { useState } from 'react';
import {
  type ColumnConfig,
  type SortColumn,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

type Row = {
  id: number;
  role: string;
  dept: string;
  person: string;
  plan: number;
};

const GROUPS = [
  { role: 'Аналитик', dept: 'Отдел A' },
  { role: 'Разработчик', dept: 'Отдел B' },
  { role: 'Тестировщик', dept: 'Отдел C' },
  { role: 'Менеджер', dept: 'Отдел D' },
];
const ALL: Row[] = [];
let counter = 1;
for (const g of GROUPS) {
  for (let p = 0; p < 3; p += 1) {
    ALL.push({
      id: counter,
      role: g.role,
      dept: g.dept,
      person: \`Сотрудник \${counter}\`,
      plan: (13 - counter) * 5,
    });
    counter += 1;
  }
}

const columns: readonly ColumnConfig<Row>[] = [
  {
    key: 'role',
    name: 'Роль (mergeByCellValues)',
    width: 260,
    sortingType: 'stringSort',
    filtering: {
      component: 'select',
      keyInFilterState: 'role',
      valueInRow: (r) => r.role,
      selectOptions: {
        type: 'constant',
        options: [
          { value: 'Все', text: 'Все' },
          ...GROUPS.map((g) => ({ value: g.role, text: g.role })),
        ],
      },
      filter: {
        typeOfValue: 'single',
        filteringType: (fv, rv) => fv === 'Все' || rv === fv,
      },
    },
  },
  {
    key: 'dept',
    name: 'Отдел (mergeByCellValues)',
    width: 260,
    sortingType: 'stringSort',
  },
  { key: 'person', name: 'Сотрудник', width: 170 },
  { key: 'plan', name: 'План', width: 110, sortingType: 'numberSort' },
];

export const Example = () => {
  const sortState = useState<readonly SortColumn[]>([]);
  const filteringState = useState<{ role: string }>({ role: 'Все' });

  // Обёртка сама объединяет role/dept по подряд идущим одинаковым значениям.
  // Sort/filter встроенные, блоки пересобираются автоматически.
  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: '520px' },
        rowMarkers: { startIndex: 1 },
        columnsControl: { enable: true },
        rowSize: { default: 'medium', showInControl: true },
        fullScreenEnabled: true,
        mergeCells: { mergeByCellValues: ['role', 'dept'] },
        sorting: { state: sortState },
        filtering: {
          state: filteringState,
          filtersInfo: { role: { label: 'Роль', clearedValue: 'Все' } },
        },
      }}
      columnConfig={columns}
      rows={ALL}
    />
  );
};
`,w={name:`mergeByCellValues: сортировка и фильтр`,...c({code:C,type:`code`,previewSource:`shown`}),render:()=>{let e=[{role:`Аналитик`,dept:`Отдел A`},{role:`Разработчик`,dept:`Отдел B`},{role:`Тестировщик`,dept:`Отдел C`},{role:`Менеджер`,dept:`Отдел D`}],t=[],n=1;for(let r of e)for(let e=0;e<3;e+=1)t.push({id:n,role:r.role,dept:r.dept,person:`Сотрудник ${n}`,plan:(13-n)*5}),n+=1;let r=(0,g.useState)([]),i=(0,g.useState)({role:`Все`}),a=[{key:`role`,name:`Роль (mergeByCellValues)`,width:260,sortingType:`stringSort`,filtering:{component:`select`,keyInFilterState:`role`,valueInRow:e=>e.role,selectOptions:{type:`constant`,options:[{value:`Все`,text:`Все`},...e.map(e=>({value:e.role,text:e.role}))]},filter:{typeOfValue:`single`,filteringType:(e,t)=>e===`Все`||t===e}}},{key:`dept`,name:`Отдел (mergeByCellValues)`,width:260,sortingType:`stringSort`},{key:`person`,name:`Сотрудник`,width:170},{key:`plan`,name:`План`,width:110,sortingType:`numberSort`}];return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(h,{children:`Таблица сама сливает соседние одинаковые значения. Отсортируй по «Роль» — блоки соберутся, по «План» — распадутся; фильтр в шапке «Роли» тоже пересобирает блоки.`}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`520px`},rowMarkers:{startIndex:1},columnsControl:{enable:!0},rowSize:{default:`medium`,showInControl:!0},fullScreenEnabled:!0,mergeCells:{mergeByCellValues:[`role`,`dept`]},sorting:{state:r},filtering:{state:i,filtersInfo:{role:{label:`Роль`,clearedValue:`Все`}}}},columnConfig:a,rows:t})]})}},T=`
import { useRef, useState } from 'react';
import {
  type ColumnConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

type Row = { id: number; region: string; team: string; person: string };

// 6 регионов × 4 строки: регион слит блоками по 4, команда — по 2 (вложенно).
const REGIONS = ['Север', 'Юг', 'Запад', 'Восток', 'Центр', 'Урал'];
const INITIAL_ROWS: Row[] = [];
let c = 1;
for (const region of REGIONS) {
  for (let t = 0; t < 4; t += 1) {
    INITIAL_ROWS.push({
      id: c,
      region,
      team: \`Команда \${Math.floor(t / 2) + 1}\`,
      person: \`Сотрудник \${c}\`,
    });
    c += 1;
  }
}

const columns: readonly ColumnConfig<Row>[] = [
  {
    key: 'region',
    name: 'Регион (mergeByCellValues)',
    width: 220,
    editingCell: { component: 'inputString' },
  },
  {
    key: 'team',
    name: 'Команда (mergeByCellValues)',
    width: 220,
    editingCell: { component: 'inputString' },
  },
  {
    key: 'person',
    name: 'Сотрудник',
    width: 220,
    editingCell: { component: 'inputString' },
  },
];

export const Example = () => {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);
  const beforeEditRef = useRef(rows);

  // Правка значения перестраивает блоки: объединение выводится из данных.
  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: '600px' },
        rowMarkers: { startIndex: 1 },
        columnsControl: { enable: true },
        rowSize: { default: 'medium', showInControl: true },
        fullScreenEnabled: true,
        mergeCells: { mergeByCellValues: ['region', 'team'] },
        cellsSelection: { mode: 'range-cell' },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: (r) => \`\${r.id}\`,
          onEnableEditing: (enable) => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: (disable) => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: (disable) => {
            disable();
          },
        },
      }}
      columnConfig={columns}
      rows={rows}
    />
  );
};
`,E={name:`mergeByCellValues: редактирование`,...c({code:T,type:`code`,previewSource:`shown`}),render:()=>{let e=[`Север`,`Юг`,`Запад`,`Восток`,`Центр`,`Урал`],t=[],n=1;for(let r of e)for(let e=0;e<4;e+=1)t.push({id:n,region:r,team:`Команда ${Math.floor(e/2)+1}`,person:`Сотрудник ${n}`}),n+=1;let[r,i]=(0,g.useState)(t),a=(0,g.useRef)(r);return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(h,{children:`Правка пересобирает блоки: измени «Регион» у блока, и он разъедется или сольётся с соседним. В данных значения просто повторяются, объединение — только способ показа.`}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`600px`},rowMarkers:{startIndex:1},columnsControl:{enable:!0},rowSize:{default:`medium`,showInControl:!0},fullScreenEnabled:!0,mergeCells:{mergeByCellValues:[`region`,`team`]},cellsSelection:{mode:`range-cell`},editing:{emptyCellPlaceholder:!0,onRowsChange:i,rowKeyGetter:e=>`${e.id}`,onEnableEditing:e=>{a.current=r,e()},onCancel:e=>{i(a.current),e()},onSave:e=>{e()}}},columnConfig:[{key:`region`,name:`Регион (mergeByCellValues)`,width:220,editingCell:{component:`inputString`}},{key:`team`,name:`Команда (mergeByCellValues)`,width:220,editingCell:{component:`inputString`}},{key:`person`,name:`Сотрудник`,width:220,editingCell:{component:`inputString`}}],rows:r})]})}},D=`
import { useRef, useState } from 'react';
import {
  type ColumnConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

type Row = {
  id: number;
  status: string;
  owner: string;
  priority: string;
  stage: string;
  task: string;
};

const STATUSES = ['В работе', 'Готово', 'Отменено', 'На паузе'];
const OWNERS = ['Иванов', 'Петров', 'Сидоров'];
const PRIORITIES = ['Высокий', 'Средний', 'Низкий'];
// Неслитый Select (per-row) — для проверки обычных ячеек рядом со слитыми.
const STAGES = ['Анализ', 'Разработка', 'Тест', 'Релиз'];

// Блоки разной высоты: 4 строки, 3 строки, 2 строки. Все три select-колонки
// слиты синхронно (одинаковые границы).
const INITIAL_ROWS: Row[] = [
  { id: 1, status: 'В работе', owner: 'Иванов', priority: 'Высокий', stage: 'Анализ', task: 'Задача 1' },
  { id: 2, status: 'В работе', owner: 'Иванов', priority: 'Высокий', stage: 'Разработка', task: 'Задача 2' },
  { id: 3, status: 'В работе', owner: 'Иванов', priority: 'Высокий', stage: 'Тест', task: 'Задача 3' },
  { id: 4, status: 'В работе', owner: 'Иванов', priority: 'Высокий', stage: 'Релиз', task: 'Задача 4' },
  { id: 5, status: 'Готово', owner: 'Петров', priority: 'Средний', stage: 'Анализ', task: 'Задача 5' },
  { id: 6, status: 'Готово', owner: 'Петров', priority: 'Средний', stage: 'Разработка', task: 'Задача 6' },
  { id: 7, status: 'Готово', owner: 'Петров', priority: 'Средний', stage: 'Тест', task: 'Задача 7' },
  { id: 8, status: 'Отменено', owner: 'Сидоров', priority: 'Низкий', stage: 'Анализ', task: 'Задача 8' },
  { id: 9, status: 'Отменено', owner: 'Сидоров', priority: 'Низкий', stage: 'Релиз', task: 'Задача 9' },
];

const columns: readonly ColumnConfig<Row>[] = [
  {
    key: 'status',
    name: 'Статус — низ/лево',
    width: 220,
    // Выравнивание контента блока: вертикаль низ, горизонталь лево.
    mergedCellsAlign: { vertical: 'bottom', horizontal: 'left' },
    editingCell: {
      component: 'select',
      options: {
        type: 'constant',
        options: STATUSES.map((s) => ({ text: s, value: s })),
      },
    },
  },
  {
    key: 'owner',
    name: 'Ответственный — низ/право',
    width: 220,
    mergedCellsAlign: { vertical: 'bottom', horizontal: 'right' },
    editingCell: {
      component: 'select',
      options: {
        type: 'constant',
        options: OWNERS.map((s) => ({ text: s, value: s })),
      },
    },
  },
  {
    key: 'priority',
    name: 'Приоритет — центр/центр',
    width: 200,
    mergedCellsAlign: { vertical: 'center', horizontal: 'center' },
    editingCell: {
      component: 'select',
      options: {
        type: 'constant',
        options: PRIORITIES.map((s) => ({ text: s, value: s })),
      },
    },
  },
  {
    key: 'stage',
    name: 'Этап (Select, НЕ слит)',
    width: 200,
    editingCell: {
      component: 'select',
      options: {
        type: 'constant',
        options: STAGES.map((s) => ({ text: s, value: s })),
      },
    },
  },
  {
    key: 'task',
    name: 'Задача (текст, не слит)',
    width: 180,
    editingCell: { component: 'inputString' },
  },
];

export const Example = () => {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);
  const beforeEditRef = useRef(rows);

  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: '560px' },
        rowMarkers: { startIndex: 1 },
        columnsControl: { enable: true },
        rowSize: { default: 'medium', showInControl: true },
        fullScreenEnabled: true,
        mergeCells: {
          mergeByCellValues: ['status', 'owner', 'priority'],
        },
        cellsSelection: { mode: 'range-cell' },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: (r) => \`\${r.id}\`,
          onEnableEditing: (enable) => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: (disable) => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: (disable) => {
            disable();
          },
        },
      }}
      columnConfig={columns}
      rows={rows}
    />
  );
};
`,O={name:`Select в объединённой ячейке`,...c({code:D,type:`code`,previewSource:`shown`}),render:()=>{let e=[`В работе`,`Готово`,`Отменено`,`На паузе`],t=[`Иванов`,`Петров`,`Сидоров`],n=[`Высокий`,`Средний`,`Низкий`],r=[`Анализ`,`Разработка`,`Тест`,`Релиз`],[i,a]=(0,g.useState)([{id:1,status:`В работе`,owner:`Иванов`,priority:`Высокий`,stage:`Анализ`,task:`Задача 1`},{id:2,status:`В работе`,owner:`Иванов`,priority:`Высокий`,stage:`Разработка`,task:`Задача 2`},{id:3,status:`В работе`,owner:`Иванов`,priority:`Высокий`,stage:`Тест`,task:`Задача 3`},{id:4,status:`В работе`,owner:`Иванов`,priority:`Высокий`,stage:`Релиз`,task:`Задача 4`},{id:5,status:`Готово`,owner:`Петров`,priority:`Средний`,stage:`Анализ`,task:`Задача 5`},{id:6,status:`Готово`,owner:`Петров`,priority:`Средний`,stage:`Разработка`,task:`Задача 6`},{id:7,status:`Готово`,owner:`Петров`,priority:`Средний`,stage:`Тест`,task:`Задача 7`},{id:8,status:`Отменено`,owner:`Сидоров`,priority:`Низкий`,stage:`Анализ`,task:`Задача 8`},{id:9,status:`Отменено`,owner:`Сидоров`,priority:`Низкий`,stage:`Релиз`,task:`Задача 9`}]),o=(0,g.useRef)(i),s=[{key:`status`,name:`Статус — низ/лево`,width:220,mergedCellsAlign:{vertical:`bottom`,horizontal:`left`},editingCell:{component:`select`,options:{type:`constant`,options:e.map(e=>({text:e,value:e}))}}},{key:`owner`,name:`Ответственный — низ/право`,width:220,mergedCellsAlign:{vertical:`bottom`,horizontal:`right`},editingCell:{component:`select`,options:{type:`constant`,options:t.map(e=>({text:e,value:e}))}}},{key:`priority`,name:`Приоритет — центр/центр`,width:200,mergedCellsAlign:{vertical:`center`,horizontal:`center`},editingCell:{component:`select`,options:{type:`constant`,options:n.map(e=>({text:e,value:e}))}}},{key:`stage`,name:`Этап (Select, НЕ слит)`,width:200,editingCell:{component:`select`,options:{type:`constant`,options:r.map(e=>({text:e,value:e}))}}},{key:`task`,name:`Задача (текст, не слит)`,width:180,editingCell:{component:`inputString`}}];return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(h,{children:`Три select-колонки слиты, у каждой своё выравнивание: низ-лево, низ-право и центр. Кликни по блоку: редактор откроется там же, где подпись. У нижних список раскроется вверх, если над подписью хватает места, иначе вниз. «Этап» и «Задача» не слиты — для сравнения.`}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`560px`},rowMarkers:{startIndex:1},columnsControl:{enable:!0},rowSize:{default:`medium`,showInControl:!0},fullScreenEnabled:!0,mergeCells:{mergeByCellValues:[`status`,`owner`,`priority`]},cellsSelection:{mode:`range-cell`},editing:{emptyCellPlaceholder:!0,onRowsChange:a,rowKeyGetter:e=>`${e.id}`,onEnableEditing:e=>{o.current=i,e()},onCancel:e=>{a(o.current),e()},onSave:e=>{e()}}},columnConfig:s,rows:i})]})}},k=`
import { useMemo, useRef, useState } from 'react';
import {
  Canvas,
  type ColumnConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

type Row = {
  id: number;
  kind: 'header' | 'data';
  label: string;
  a: string;
  b: string;
};

// Правило блока: данные одинаковы во всех его ячейках. Блок показывает свою
// левую верхнюю видимую ячейку, а после закрепления или перестановки колонок
// ею может стать другая колонка — заголовок при этом останется видимым.
const buildRows = (): Row[] => {
  const out: Row[] = [];
  let id = 1;
  for (let s = 0; s < 3; s += 1) {
    out.push({
      id: id++,
      kind: 'header',
      label: \`Секция \${s + 1}\`,
      a: \`Секция \${s + 1}\`,
      b: \`Секция \${s + 1}\`,
    });
    for (let r = 0; r < 3; r += 1) {
      out.push({
        id: id++,
        kind: 'data',
        label: \`Строка \${r + 1}\`,
        a: \`A\${s}\${r}\`,
        b: \`B\${s}\${r}\`,
      });
    }
  }
  return out;
};

const columns: readonly ColumnConfig<Row>[] = [
  {
    key: 'label',
    name: 'Заголовок / Строка',
    width: 220,
    editingCell: { component: 'inputString' },
    renderCell: ({ row, theme }) => (
      <Canvas.Container padding={8} alignItems="center">
        <Canvas.Text color={theme.textDark}>{row.label}</Canvas.Text>
      </Canvas.Container>
    ),
    // У canvas-колонок превью по умолчанию выключено — включаем явно.
    renderCellPreview: 'cellEditorAsPreview',
  },
  { key: 'a', name: 'A', width: 200, editingCell: { component: 'inputString' } },
  { key: 'b', name: 'B', width: 200, editingCell: { component: 'inputString' } },
];

export const Example = () => {
  const [rows, setRows] = useState<Row[]>(buildRows);
  const beforeEditRef = useRef(rows);

  // Заголовки секций через controlled-список regions: каждая header-строка
  // сливает все 3 колонки (label, a, b). Строки находятся по id.
  const regions = useMemo(
    () =>
      rows
        .filter((r) => r.kind === 'header')
        .map((r) => ({ rowKeys: [r.id], colKeys: ['label', 'a', 'b'] })),
    [rows],
  );

  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: '520px' },
        rowMarkers: { startIndex: 1 },
        columnsControl: { enable: true },
        rowSize: { default: 'medium', showInControl: true },
        fullScreenEnabled: true,
        mergeCells: {
          mergedCellsRegions: regions,
          rowKeyGetter: (r) => r.id,
        },
        cellsSelection: { mode: 'range-cell', enableColumnSelection: true },
        cellTransfer: { fillHandle: true },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: (r) => \`\${r.id}\`,
          onEnableEditing: (enable) => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: (disable) => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: (disable) => {
            disable();
          },
        },
      }}
      columnConfig={columns}
      rows={rows}
    />
  );
};
`,A={name:`mergedCellsRegions: заголовки секций`,...c({code:k,type:`code`,previewSource:`shown`}),render:()=>{let e=[],t=1;for(let n=0;n<3;n+=1){e.push({id:t++,kind:`header`,label:`Секция ${n+1}`,a:`Секция ${n+1}`,b:`Секция ${n+1}`});for(let r=0;r<3;r+=1)e.push({id:t++,kind:`data`,label:`Строка ${r+1}`,a:`A${n}${r}`,b:`B${n}${r}`})}let[n,r]=(0,g.useState)(e),i=(0,g.useRef)(n),a=(0,g.useMemo)(()=>n.filter(e=>e.kind===`header`).map(e=>({rowKeys:[e.id],colKeys:[`label`,`a`,`b`]})),[n]);return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(h,{children:`Строки-заголовки секций слиты на всю ширину списком регионов. Обычные строки редактируются как всегда; правка заголовка меняет всю его строку.`}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`520px`},rowMarkers:{startIndex:1},columnsControl:{enable:!0},rowSize:{default:`medium`,showInControl:!0},fullScreenEnabled:!0,mergeCells:{mergedCellsRegions:a,rowKeyGetter:e=>e.id},cellsSelection:{mode:`range-cell`,enableColumnSelection:!0},cellTransfer:{fillHandle:!0},editing:{emptyCellPlaceholder:!0,onRowsChange:r,rowKeyGetter:e=>`${e.id}`,onEnableEditing:e=>{i.current=n,e()},onCancel:e=>{r(i.current),e()},onSave:e=>{e()}}},columnConfig:[{key:`label`,name:`Заголовок / Строка`,width:220,editingCell:{component:`inputString`},renderCell:({row:e,theme:t})=>(0,_.jsx)(m.Container,{padding:8,alignItems:`center`,children:(0,_.jsx)(m.Text,{color:t.textDark,children:e.label})}),renderCellPreview:`cellEditorAsPreview`},{key:`a`,name:`A`,width:200,editingCell:{component:`inputString`}},{key:`b`,name:`B`,width:200,editingCell:{component:`inputString`}}],rows:n})]})}},j=`
import { useRef, useState } from 'react';
import {
  Canvas,
  type ColumnConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

type Row = { id: number; a: string; b: string; c: string; d: string };

const INITIAL_ROWS: Row[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  a: \`A·\${i}\`,
  b: \`B·\${i}\`,
  c: \`C·\${i}\`,
  d: \`D·\${i}\`,
}));

// Блок 2×3: колонки A,B × строки 2..4 (rowInd 1..3, id 2..4). Задаётся
// controlled-списком mergeCells.mergedCellsRegions (id строк + ключи колонок).
const inBlock = (rowInd: number) => rowInd >= 1 && rowInd <= 3;
const regions = [{ rowKeys: [2, 3, 4], colKeys: ['a', 'b'] }];

const columns: readonly ColumnConfig<Row>[] = [
  {
    key: 'a',
    name: 'A (значение блока)',
    width: 160,
    editingCell: { component: 'inputString' },
    renderCell: ({ row, rowInd, theme }) => (
      <Canvas.Container
        padding={8}
        alignItems="center"
        justifyContent={inBlock(rowInd) ? 'center' : 'flex-start'}
      >
        <Canvas.Text color={theme.textDark}>
          {inBlock(rowInd) ? 'Блок 2×3' : row.a}
        </Canvas.Text>
      </Canvas.Container>
    ),
    // У canvas-колонок превью по умолчанию выключено — включаем явно.
    renderCellPreview: 'cellEditorAsPreview',
  },
  { key: 'b', name: 'B', width: 160, editingCell: { component: 'inputString' } },
  { key: 'c', name: 'C', width: 160, editingCell: { component: 'inputString' } },
  { key: 'd', name: 'D', width: 160, editingCell: { component: 'inputString' } },
];

export const Example = () => {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);
  // Снимок «сохранённого» состояния: отмена = потребитель откатывает свой стейт.
  const savedRef = useRef<Row[]>(INITIAL_ROWS);

  return (
    <TableCanvas
      tableConfig={{
        containerStyle: { height: '520px' },
        rowMarkers: { startIndex: 1 },
        columnsControl: { enable: true },
        rowSize: { default: 'medium', showInControl: true },
        fullScreenEnabled: true,
        mergeCells: {
          mergedCellsRegions: regions,
          rowKeyGetter: (r) => r.id,
        },
        cellsSelection: { mode: 'range-cell', enableColumnSelection: true },
        cellTransfer: { fillHandle: true },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: (r) => \`\${r.id}\`,
          // Отмена/сохранение данных — на стороне потребителя: снимок при
          // входе, восстановление по «Отменить», фиксация по «Сохранить».
          onEnableEditing: (enable) => {
            savedRef.current = rows;
            enable();
          },
          onCancel: (disable) => {
            setRows(savedRef.current);
            disable();
          },
          onSave: (disable) => {
            savedRef.current = rows;
            disable();
          },
        },
      }}
      columnConfig={columns}
      rows={rows}
    />
  );
};
`,M={name:`mergedCellsRegions: прямоугольный блок`,...c({code:j,type:`code`,previewSource:`shown`}),render:()=>{let e=Array.from({length:10},(e,t)=>({id:t+1,a:`A·${t}`,b:`B·${t}`,c:`C·${t}`,d:`D·${t}`})),[t,n]=(0,g.useState)(e),r=(0,g.useRef)(e),i=e=>e>=1&&e<=3;return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(h,{children:`Блок два на три задан регионом: ключи строк и ключи колонок. Кликни — выделится целиком; стрелки перепрыгивают блок; правка пишет во весь блок.`}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`520px`},rowMarkers:{startIndex:1},columnsControl:{enable:!0},rowSize:{default:`medium`,showInControl:!0},fullScreenEnabled:!0,mergeCells:{mergedCellsRegions:[{rowKeys:[2,3,4],colKeys:[`a`,`b`]}],rowKeyGetter:e=>e.id},cellsSelection:{mode:`range-cell`,enableColumnSelection:!0},cellTransfer:{fillHandle:!0},editing:{emptyCellPlaceholder:!0,onRowsChange:n,rowKeyGetter:e=>`${e.id}`,onEnableEditing:e=>{r.current=t,e()},onCancel:e=>{n(r.current),e()},onSave:e=>{r.current=t,e()}}},columnConfig:[{key:`a`,name:`A (значение блока)`,width:160,editingCell:{component:`inputString`},renderCell:({row:e,rowInd:t,theme:n})=>(0,_.jsx)(m.Container,{padding:8,alignItems:`center`,justifyContent:i(t)?`center`:`flex-start`,children:(0,_.jsx)(m.Text,{color:n.textDark,children:i(t)?`Блок 2×3`:e.a})}),renderCellPreview:`cellEditorAsPreview`},{key:`b`,name:`B`,width:160,editingCell:{component:`inputString`}},{key:`c`,name:`C`,width:160,editingCell:{component:`inputString`}},{key:`d`,name:`D`,width:160,editingCell:{component:`inputString`}}],rows:t})]})}},N=`
import { useState } from 'react';
import { Button } from '@daisforge/ui';
import {
  type ColumnConfig,
  type MergedCellsRegion,
  type SortColumn,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

type Row = {
  id: number;
  dept: string;
  role: string;
  person: string;
  plan: number;
};

const GROUPS = [
  { dept: 'Отдел A', role: 'Аналитик', ids: [1, 2, 3] },
  { dept: 'Отдел B', role: 'Разработчик', ids: [4, 5, 6] },
  { dept: 'Отдел C', role: 'Тестировщик', ids: [7, 8, 9, 10] },
];
const ROWS: Row[] = [];
for (const g of GROUPS) {
  for (const id of g.ids) {
    ROWS.push({
      id,
      dept: g.dept,
      role: g.role,
      person: \`Сотрудник \${id}\`,
      plan: (11 - id) * 5,
    });
  }
}

const columns: readonly ColumnConfig<Row>[] = [
  { key: 'dept', name: 'Отдел', width: 180, sortingType: 'stringSort' },
  { key: 'role', name: 'Роль', width: 180, sortingType: 'stringSort' },
  { key: 'person', name: 'Сотрудник', width: 180 },
  { key: 'plan', name: 'План', width: 110, sortingType: 'numberSort' },
];

export const Example = () => {
  // Объединения — во внешнем стейте: список регионов по id строк и ключам
  // колонок. Блоки привязаны к ключам, поэтому переживают скрытие и перестановку
  // колонок; если сортировка разорвала строки региона, он не рисуется — как
  // ограничение сортировки в Excel.
  const [regions, setRegions] = useState<MergedCellsRegion[]>([
    { rowKeys: [1, 2, 3], colKeys: ['dept'] },
  ]);
  const [sort, setSort] = useState<readonly SortColumn[]>([]);

  const keyOf = (r: MergedCellsRegion) => JSON.stringify(r);
  const toggle = (r: MergedCellsRegion) =>
    setRegions((prev) =>
      prev.some((s) => keyOf(s) === keyOf(r))
        ? prev.filter((s) => keyOf(s) !== keyOf(r))
        : [...prev, r],
    );

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
        <Button
          view="secondary"
          size="s"
          onClick={() => toggle({ rowKeys: [1, 2, 3], colKeys: ['dept'] })}
        >
          Слить 1-3 (Отдел)
        </Button>
        <Button
          view="secondary"
          size="s"
          onClick={() => toggle({ rowKeys: [4, 5, 6], colKeys: ['dept'] })}
        >
          Слить 4-6 (Отдел)
        </Button>
        <Button
          view="secondary"
          size="s"
          onClick={() => toggle({ rowKeys: [1, 2, 3], colKeys: ['dept', 'role'], mergedCellsAlign: { horizontal: 'center', vertical: 'center' } })}
        >
          Прямоугольник 1-3 × Отдел+Роль (центр)
        </Button>
        <Button view="secondary" size="s" onClick={() => setRegions([])}>
          Очистить
        </Button>
      </div>
      <TableCanvas
        tableConfig={{
          containerStyle: { height: '520px' },
          rowMarkers: { startIndex: 1 },
          columnsControl: { enable: true },
          rowSize: { default: 'medium', showInControl: true },
          fullScreenEnabled: true,
          sorting: { state: [sort, setSort] },
          mergeCells: {
            mergedCellsRegions: regions,
            rowKeyGetter: (r) => r.id,
          },
        }}
        columnConfig={columns}
        rows={ROWS}
      />
    </div>
  );
};
`,P={name:`mergedCellsRegions: управление кнопками`,...c({code:N,type:`code`,previewSource:`shown`}),render:()=>{let e=[{dept:`Отдел A`,role:`Аналитик`,ids:[1,2,3]},{dept:`Отдел B`,role:`Разработчик`,ids:[4,5,6]},{dept:`Отдел C`,role:`Тестировщик`,ids:[7,8,9,10]}],t=[];for(let n of e)for(let e of n.ids)t.push({id:e,dept:n.dept,role:n.role,person:`Сотрудник ${e}`,plan:(11-e)*5});let[n,r]=(0,g.useState)([{rowKeys:[1,2,3],colKeys:[`dept`]}]),[i,o]=(0,g.useState)([]),s=e=>JSON.stringify(e),c=e=>r(t=>t.some(t=>s(t)===s(e))?t.filter(t=>s(t)!==s(e)):[...t,e]);return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(h,{children:`Объединениями управляют кнопки: список блоков хранится у потребителя. Отсортируй по «План» — блок с разъехавшимися строками перестанет рисоваться; сними сортировку — вернётся. Скрытие и перестановку колонок блоки переживают.`}),(0,_.jsxs)(`div`,{style:{display:`flex`,gap:8,marginBottom:8,flexWrap:`wrap`},children:[(0,_.jsx)(a,{view:`secondary`,size:`s`,onClick:()=>c({rowKeys:[1,2,3],colKeys:[`dept`]}),children:`Слить 1-3 (Отдел)`}),(0,_.jsx)(a,{view:`secondary`,size:`s`,onClick:()=>c({rowKeys:[4,5,6],colKeys:[`dept`]}),children:`Слить 4-6 (Отдел)`}),(0,_.jsx)(a,{view:`secondary`,size:`s`,onClick:()=>c({rowKeys:[1,2,3],colKeys:[`dept`,`role`],mergedCellsAlign:{horizontal:`center`,vertical:`center`}}),children:`Прямоугольник 1-3 × Отдел+Роль (центр)`}),(0,_.jsx)(a,{view:`secondary`,size:`s`,onClick:()=>r([]),children:`Очистить`})]}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`520px`},rowMarkers:{startIndex:1},columnsControl:{enable:!0},rowSize:{default:`medium`,showInControl:!0},fullScreenEnabled:!0,sorting:{state:[i,o]},mergeCells:{mergedCellsRegions:n,rowKeyGetter:e=>e.id}},columnConfig:[{key:`dept`,name:`Отдел`,width:180,sortingType:`stringSort`},{key:`role`,name:`Роль`,width:180,sortingType:`stringSort`},{key:`person`,name:`Сотрудник`,width:180},{key:`plan`,name:`План`,width:110,sortingType:`numberSort`}],rows:t})]})}},F=`
import { useState } from 'react';
import { Button } from '@daisforge/ui';
import {
  Canvas,
  type ColumnConfig,
  type MergedCellsRegion,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

type Row = {
  id: number;
  dept: string;
  role: string;
  person: string;
  plan: number;
  fact: number;
};

// dept/role повторяются в данных: 3 отдела, в каждом 2 роли по 2 сотрудника.
const DEPTS = [
  { dept: 'Отдел A', roles: ['Аналитик', 'Разработчик'] },
  { dept: 'Отдел B', roles: ['Разработчик', 'Тестировщик'] },
  { dept: 'Отдел C', roles: ['Менеджер', 'Аналитик'] },
];
const ROWS: Row[] = [];
let id = 1;
for (const d of DEPTS) {
  for (const role of d.roles) {
    for (let i = 0; i < 2; i += 1) {
      ROWS.push({
        id,
        dept: d.dept,
        role,
        person: \`Сотрудник \${id}\`,
        plan: (id % 7) * 1000 + 500.5,
        fact: (id % 5) * 900 + 250.25,
      });
      id += 1;
    }
  }
}

export const Example = () => {
  const [regions, setRegions] = useState<MergedCellsRegion[]>([
    { rowKeys: [1, 2], colKeys: ['plan', 'fact'] },
  ]);

  const columns: readonly ColumnConfig<Row>[] = [
    { key: 'dept', name: 'Отдел (слит)', width: 160 },
    {
      key: 'role',
      name: 'Роль (свой рендер)',
      width: 200,
      // Свой canvas-рендер: в блоке рисуется верхняя-левая ячейка, контент
      // растягивается на весь прямоугольник блока.
      renderCell: ({ row }) => (
        <Canvas.Container padding={8} alignItems="center" justifyContent="center">
          <Canvas.Badge text={row.role} />
        </Canvas.Container>
      ),
      copyData: (row) => row.role,
      // У колонок со своим рендером предпросмотр по умолчанию выключен.
      renderCellPreview: 'cellEditorAsPreview',
    },
    { key: 'person', name: 'Сотрудник', width: 170 },
    {
      key: 'plan',
      name: 'План (число, вправо)',
      width: 170,
      contentFormat: {
        type: 'number',
        minimumFractionDigits: 2,
        alignContent: 'right',
      },
    },
    {
      key: 'fact',
      name: 'Факт (свой формат)',
      width: 170,
      contentFormat: { customFormat: (v) => \`\${v} ₽\` },
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <Button
          view="secondary"
          size="s"
          onClick={() =>
            setRegions([{ rowKeys: [1, 2], colKeys: ['plan', 'fact'] }])
          }
        >
          Слить План+Факт (строки 1-2)
        </Button>
        <Button view="secondary" size="s" onClick={() => setRegions([])}>
          Очистить
        </Button>
      </div>
      <TableCanvas
        tableConfig={{
          containerStyle: { height: '520px' },
          rowMarkers: { startIndex: 1 },
          columnsControl: { enable: true },
          rowSize: { default: 'medium', showInControl: true },
          fullScreenEnabled: true,
          mergeCells: {
            mergeByCellValues: [
              'dept',
              // Составной ключ: «Разработчик» из разных отделов не сольётся
              // в один блок, слияние обрывается на границе отдела.
              { colKey: 'role', value: (r) => \`\${r.dept}:\${r.role}\` },
            ],
            mergedCellsRegions: regions,
            rowKeyGetter: (r) => r.id,
          },
        }}
        columnConfig={columns}
        rows={ROWS}
      />
    </div>
  );
};
`,I={name:`Форматирование и свой рендер в блоке`,...c({code:F,type:`code`,previewSource:`shown`}),render:()=>{let e=(0,g.useMemo)(()=>{let e=[{dept:`Отдел A`,roles:[`Аналитик`,`Разработчик`]},{dept:`Отдел B`,roles:[`Разработчик`,`Тестировщик`]},{dept:`Отдел C`,roles:[`Менеджер`,`Аналитик`]}],t=[],n=1;for(let r of e)for(let e of r.roles)for(let i=0;i<2;i+=1)t.push({id:n,dept:r.dept,role:e,person:`Сотрудник ${n}`,plan:n%7*1e3+500.5,fact:n%5*900+250.25}),n+=1;return t},[]),[t,n]=(0,g.useState)([{rowKeys:[1,2],colKeys:[`plan`,`fact`]}]);return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(h,{children:`Блок показывает свою первую ячейку: у «Роли» — свой рендер (бейдж), у «Плана» — числовой формат. Слей «План+Факт» кнопкой: блок возьмёт значение и формат «Плана», формат «Факта» не участвует.`}),(0,_.jsxs)(`div`,{style:{display:`flex`,gap:8,marginBottom:8},children:[(0,_.jsx)(a,{view:`secondary`,size:`s`,onClick:()=>n([{rowKeys:[1,2],colKeys:[`plan`,`fact`]}]),children:`Слить План+Факт (строки 1-2)`}),(0,_.jsx)(a,{view:`secondary`,size:`s`,onClick:()=>n([]),children:`Очистить`})]}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`520px`},rowMarkers:{startIndex:1},columnsControl:{enable:!0},rowSize:{default:`medium`,showInControl:!0},fullScreenEnabled:!0,mergeCells:{mergeByCellValues:[`dept`,{colKey:`role`,value:e=>`${e.dept}:${e.role}`}],mergedCellsRegions:t,rowKeyGetter:e=>e.id}},columnConfig:[{key:`dept`,name:`Отдел (слит)`,width:160},{key:`role`,name:`Роль (свой рендер)`,width:200,renderCell:({row:e})=>(0,_.jsx)(m.Container,{padding:8,alignItems:`center`,justifyContent:`center`,children:(0,_.jsx)(m.Badge,{text:e.role})}),copyData:e=>e.role,renderCellPreview:`cellEditorAsPreview`},{key:`person`,name:`Сотрудник`,width:170},{key:`plan`,name:`План (число, вправо)`,width:170,contentFormat:{type:`number`,minimumFractionDigits:2,alignContent:`right`}},{key:`fact`,name:`Факт (свой формат)`,width:170,contentFormat:{customFormat:e=>`${e} ₽`}}],rows:e})]})}},L=1e5,R=1e3,z=50,B=(e,t)=>{let n=Math.floor(e/t)*t;return[n,Math.min(n+t,L)-1]},V=(e,t,n)=>t===`region`?B(n,R):t===`team`?B(n,z):null,H={name:`lazyRowSpan: ленивые блоки на 100 000 строк`,...c({type:`code`,previewSource:`shown`}),render:()=>{let e=(0,g.useMemo)(()=>Array.from({length:L},(e,t)=>({id:t,region:`Регион ${Math.floor(t/R)+1}`,team:`Команда ${Math.floor(t/z)%20+1}`,person:`Сотрудник ${t+1}`,plan:100+t*37%900})),[]),t=(0,g.useMemo)(()=>[{key:`region`,name:`Регион (lazyRowSpan ×1000)`,width:220},{key:`team`,name:`Команда (lazyRowSpan ×50)`,width:220},{key:`person`,name:`Сотрудник`,width:200},{key:`plan`,name:`План`,width:120,contentFormat:`number`}],[]);return(0,_.jsxs)(`div`,{children:[(0,_.jsxs)(h,{children:[(0,_.jsx)(`code`,{children:`mergeCells.lazyRowSpan(row, colKey, rowInd)`}),` возвращает первую и последнюю строку блока ячейки или `,(0,_.jsx)(`code`,{children:`null`}),`. Таблица вызывает его только для видимых ячеек, поэтому способ подходит для больших и ленивых данных, где обход всех строк (`,(0,_.jsx)(`code`,{children:`mergeByCellValues`}),`) дорог. Здесь блоки считаются по номеру строки: регион — по 1000 строк, команда — по 50. Резолвер должен быть стабильной функцией.`]}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`600px`},rowMarkers:{startIndex:1},mergeCells:{lazyRowSpan:V,mergedCellsAlign:{vertical:`top`}}},columnConfig:t,rows:e})]})}},U=[`Север`,`Север`,`Север`,`Юг`,`Юг`,`Запад`,`Запад`,`Запад`,`Восток`].map((e,t)=>({id:t,region:e,person:`Сотрудник ${t+1}`,plan:100+t*37%900})),W=(e,t,n,{rows:r})=>{if(t!==`region`)return null;let i=n,a=n;for(;r[i-1]?.region===e.region;)--i;for(;r[a+1]?.region===e.region;)a+=1;return a>i?[i,a]:null},G={name:`lazyRowSpan по соседям: с сортировкой`,...c({type:`code`,previewSource:`shown`}),render:()=>{let e=(0,g.useMemo)(()=>[{key:`region`,name:`Регион`,width:180,sortingType:`stringSort`},{key:`person`,name:`Сотрудник`,width:200},{key:`plan`,name:`План`,width:120,contentFormat:`number`,sortingType:`numberSort`}],[]),t=(0,g.useState)([{columnKey:`region`,direction:`DESC`}]);return(0,_.jsxs)(`div`,{children:[(0,_.jsxs)(h,{children:[`Первый аргумент `,(0,_.jsx)(`code`,{children:`lazyRowSpan`}),` — строка ячейки, в`,` `,(0,_.jsx)(`code`,{children:`ctx.rows`}),` — отображаемые строки в порядке на экране. Блок считается по соседям с тем же регионом, поэтому остаётся верным после сортировки: нажмите на заголовок колонки.`]}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`420px`},sorting:{state:t},mergeCells:{lazyRowSpan:W}},columnConfig:e,rows:U})]})}},K=`
import { Button } from '@daisforge/ui';
import {
  Canvas,
  type ColumnConfig,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';
import { useMemo, useState } from 'react';

type StickyRow = {
  id: number;
  dept: string;
  deptCustom: string;
  team: string;
  person: string;
};
type StickySummaryRow = { values: Record<string, string> };
type StickyVertical = 'top' | 'center' | 'bottom';

const STICKY_DEPTS = ['Продажи', 'Разработка', 'Поддержка', 'Финансы'];
const STICKY_TEAMS = ['Север', 'Юг', 'Запад'];
const STICKY_ROWS: StickyRow[] = Array.from({ length: 60 }, (_, i) => {
  const dept = STICKY_DEPTS[Math.floor(i / 15)] ?? '';
  return {
    id: i + 1,
    dept,
    deptCustom: dept,
    team: STICKY_TEAMS[Math.floor(i / 5) % STICKY_TEAMS.length] ?? '',
    person: \`Сотрудник \${i + 1}\`,
  };
});
const STICKY_SUMMARY: StickySummaryRow[] = [
  { values: { person: \`Всего: \${STICKY_ROWS.length}\` } },
];
const STICKY_FLEX_BY_VERTICAL = {
  top: 'flex-start',
  center: 'center',
  bottom: 'flex-end',
} as const;
`,q=[`Продажи`,`Разработка`,`Поддержка`,`Финансы`],J=[`Север`,`Юг`,`Запад`],Y=Array.from({length:60},(e,t)=>{let n=q[Math.floor(t/15)]??``;return{id:t+1,dept:n,deptCustom:n,team:J[Math.floor(t/5)%J.length]??``,person:`Сотрудник ${t+1}`}}),X=[{values:{person:`Всего: ${Y.length}`}}],Z={top:`flex-start`,center:`center`,bottom:`flex-end`},Q={name:`Прилипание подписи в высоком блоке`,...c({preCode:K,type:`code`,previewSource:`shown`}),decorators:[e=>(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(h,{children:`Прокрути таблицу: содержимое всех колонок держится в видимой части блока по выбранному выравниванию, у конца блока уезжает вместе с ним и не обрезается. Свой renderCell выравнивает содержимое сам, отступы берёт из theme. Клик по «Команде» открывает Select.`}),(0,_.jsx)(e,{})]})],render:()=>{let[e,t]=(0,g.useState)(`top`),[n,r]=(0,g.useState)(Y),i=(0,g.useMemo)(()=>[{key:`dept`,name:`Отдел (текст)`,width:160},{key:`team`,name:`Команда (Select)`,width:180,editingCell:{component:`select`,options:{type:`constant`,options:J.map(e=>({text:e,value:e}))}}},{key:`deptCustom`,name:`Отдел (свой renderCell)`,width:200,renderCell:({row:t,theme:n})=>(0,_.jsxs)(m.Container,{direction:`column`,justifyContent:Z[e],alignItems:`flex-start`,gap:4,padding:{top:n.cellVerticalPadding,bottom:n.cellVerticalPadding,left:n.cellHorizontalPadding,right:n.cellHorizontalPadding},children:[(0,_.jsx)(m.Text,{color:n.textDark,children:t.deptCustom}),(0,_.jsx)(m.Badge,{text:`Отдел`,view:`accent`,size:`s`})]})},{key:`person`,name:`Сотрудник`,width:200,renderSummaryCell:({row:e})=>e.values.person??``}],[e]);return(0,_.jsxs)(`div`,{children:[(0,_.jsx)(`div`,{style:{display:`flex`,gap:8,marginBottom:12},children:[`top`,`center`,`bottom`].map(n=>(0,_.jsx)(a,{size:`s`,view:e===n?`accent`:`secondary`,onClick:()=>t(n),children:n},n))}),(0,_.jsx)(p,{tableConfig:{containerStyle:{height:`480px`},rowMarkers:{startIndex:1},hoverEffects:{row:!0},summaryRows:{showDefault:!0,showInControl:!1},editing:{emptyCellPlaceholder:!0,onRowsChange:e=>r([...e]),rowKeyGetter:e=>e.id,defaultEnabled:!0},mergeCells:{mergeByCellValues:[`dept`,`deptCustom`,`team`],mergedCellsAlign:{vertical:e}}},columnConfig:i,bottomSummaryRows:X,rows:n})]})}},$=[`RowSpanBasic`,`DerivedGroupingSortFilter`,`SpanByWithEditing`,`MergedSelectEditing`,`Colspan`,`Rectangular`,`ControlledSpans`,`FormatInBlock`,`LazyRowSpanBlocks`,`LazyRowSpanSorted`,`StickyContent`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'mergeByCellValues: объединение по значению',
  ...storySourceDoc({
    code: ROW_SPAN_BASIC_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    type MRow = {
      id: number;
      role: string;
      dept: string;
      period: string;
      plan: number;
      fact: number;
    };
    const GROUPS = [{
      role: 'Аналитик',
      dept: 'Отдел A'
    }, {
      role: 'Разработчик',
      dept: 'Отдел B'
    }, {
      role: 'Тестировщик',
      dept: 'Отдел C'
    }, {
      role: 'Менеджер',
      dept: 'Отдел D'
    }];
    const PERIODS = ['Q1', 'Q2', 'Q3'];
    const initialRows: MRow[] = [];
    let counter = 1;
    for (const g of GROUPS) {
      for (const p of PERIODS) {
        initialRows.push({
          id: counter,
          role: g.role,
          dept: g.dept,
          period: p,
          plan: counter * 10,
          fact: counter * 8
        });
        counter += 1;
      }
    }
    const [rows, setRows] = useState<MRow[]>(initialRows);
    const beforeEditRef = useRef(rows);
    const [selectionMode, setSelectionMode] = useState<CellsSelectionMode>('range-cell');
    const [highlightActiveType, setHighlightActiveType] = useState<HighlightActiveType>('disabled');
    const columns = useMemo<readonly ColumnConfig<MRow>[]>(() => [{
      key: 'role',
      name: 'Роль (merge ×3)',
      width: 220
    }, {
      key: 'dept',
      name: 'Отдел (custom + merge ×3)',
      width: 220,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={8} alignItems="center" justifyContent="center">
              <Canvas.Text color={theme.textDark}>{row.dept}</Canvas.Text>
            </Canvas.Container>,
      copyData: row => row.dept,
      // У canvas-колонок превью по умолчанию выключено — включаем явно.
      renderCellPreview: 'cellEditorAsPreview'
    }, {
      key: 'period',
      name: 'Период',
      width: 120,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'plan',
      name: 'План',
      width: 120,
      editingCell: {
        component: 'inputNumber'
      }
    }, {
      key: 'fact',
      name: 'Факт',
      width: 120,
      editingCell: {
        component: 'inputNumber'
      }
    }], []);
    return <div>
        <div style={{
        display: 'flex',
        gap: 16,
        marginBottom: 12
      }}>
          <Select target="textfield-like" label="Режим выделения" value={selectionMode} onChange={v => setSelectionMode(v as CellsSelectionMode)} items={SELECTION_MODE_OPTIONS} />
          <Select target="textfield-like" label="Highlight active" value={highlightActiveType} onChange={v => setHighlightActiveType(v as HighlightActiveType)} items={HIGHLIGHT_ACTIVE_TYPE_OPTIONS} />
        </div>

        <StoryHint>
          «Роль» и «Отдел» слиты блоками по три строки: значения в этих строках
          действительно одинаковые, объединение просто показывает их одной
          ячейкой. Остальные колонки обычные.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        highlightActiveType,
        rowMarkers: {
          startIndex: 1
        },
        columnsControl: {
          enable: true
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        fullScreenEnabled: true,
        mergeCells: {
          mergeByCellValues: ['role', 'dept']
        },
        cellsSelection: {
          mode: selectionMode,
          enableColumnSelection: true
        },
        cellTransfer: {
          fillHandle: true
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          onEnableEditing: enable => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: disable => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: disable => {
            disable();
          }
        },
        resizableColumn: true
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'mergeByCellValues: сортировка и фильтр',
  ...storySourceDoc({
    code: DERIVED_GROUPING_SORT_FILTER_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    type GRow = {
      id: number;
      role: string;
      dept: string;
      person: string;
      plan: number;
    };
    const GROUPS = [{
      role: 'Аналитик',
      dept: 'Отдел A'
    }, {
      role: 'Разработчик',
      dept: 'Отдел B'
    }, {
      role: 'Тестировщик',
      dept: 'Отдел C'
    }, {
      role: 'Менеджер',
      dept: 'Отдел D'
    }];
    const ALL: GRow[] = [];
    let counter = 1;
    for (const g of GROUPS) {
      for (let p = 0; p < 3; p += 1) {
        ALL.push({
          id: counter,
          role: g.role,
          dept: g.dept,
          person: \`Сотрудник \${counter}\`,
          plan: (13 - counter) * 5
        });
        counter += 1;
      }
    }
    const sortState = useState<readonly SortColumn[]>([]);
    const filteringState = useState<{
      role: string;
    }>({
      role: 'Все'
    });
    const columns: readonly ColumnConfig<GRow>[] = [{
      key: 'role',
      name: 'Роль (mergeByCellValues)',
      width: 260,
      sortingType: 'stringSort',
      filtering: {
        component: 'select',
        keyInFilterState: 'role',
        valueInRow: r => r.role,
        selectOptions: {
          type: 'constant',
          options: [{
            value: 'Все',
            text: 'Все'
          }, ...GROUPS.map(g => ({
            value: g.role,
            text: g.role
          }))]
        },
        filter: {
          typeOfValue: 'single',
          filteringType: (fv, rv) => fv === 'Все' || rv === fv
        }
      }
    }, {
      key: 'dept',
      name: 'Отдел (mergeByCellValues)',
      width: 260,
      sortingType: 'stringSort'
    }, {
      key: 'person',
      name: 'Сотрудник',
      width: 170
    }, {
      key: 'plan',
      name: 'План',
      width: 110,
      sortingType: 'numberSort'
    }];
    return <div>
        <StoryHint>
          Таблица сама сливает соседние одинаковые значения. Отсортируй по
          «Роль» — блоки соберутся, по «План» — распадутся; фильтр в шапке
          «Роли» тоже пересобирает блоки.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '520px'
        },
        rowMarkers: {
          startIndex: 1
        },
        columnsControl: {
          enable: true
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        fullScreenEnabled: true,
        mergeCells: {
          mergeByCellValues: ['role', 'dept']
        },
        sorting: {
          state: sortState
        },
        filtering: {
          state: filteringState,
          filtersInfo: {
            role: {
              label: 'Роль',
              clearedValue: 'Все'
            }
          }
        }
      }} columnConfig={columns} rows={ALL} />
      </div>;
  }
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'mergeByCellValues: редактирование',
  ...storySourceDoc({
    code: SPAN_BY_WITH_EDITING_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    type ERow = {
      id: number;
      region: string;
      team: string;
      person: string;
    };
    const REGIONS = ['Север', 'Юг', 'Запад', 'Восток', 'Центр', 'Урал'];
    const initial: ERow[] = [];
    let c = 1;
    for (const region of REGIONS) {
      for (let t = 0; t < 4; t += 1) {
        initial.push({
          id: c,
          region,
          team: \`Команда \${Math.floor(t / 2) + 1}\`,
          person: \`Сотрудник \${c}\`
        });
        c += 1;
      }
    }
    const [rows, setRows] = useState<ERow[]>(initial);
    const beforeEditRef = useRef(rows);
    const columns: readonly ColumnConfig<ERow>[] = [{
      key: 'region',
      name: 'Регион (mergeByCellValues)',
      width: 220,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'team',
      name: 'Команда (mergeByCellValues)',
      width: 220,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'person',
      name: 'Сотрудник',
      width: 220,
      editingCell: {
        component: 'inputString'
      }
    }];
    return <div>
        <StoryHint>
          Правка пересобирает блоки: измени «Регион» у блока, и он разъедется
          или сольётся с соседним. В данных значения просто повторяются,
          объединение — только способ показа.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        rowMarkers: {
          startIndex: 1
        },
        columnsControl: {
          enable: true
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        fullScreenEnabled: true,
        mergeCells: {
          mergeByCellValues: ['region', 'team']
        },
        cellsSelection: {
          mode: 'range-cell'
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          onEnableEditing: enable => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: disable => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: disable => {
            disable();
          }
        }
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Select в объединённой ячейке',
  ...storySourceDoc({
    code: MERGED_SELECT_EDITING_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    type SRow = {
      id: number;
      status: string;
      owner: string;
      priority: string;
      stage: string;
      task: string;
    };
    const STATUSES = ['В работе', 'Готово', 'Отменено', 'На паузе'];
    const OWNERS = ['Иванов', 'Петров', 'Сидоров'];
    const PRIORITIES = ['Высокий', 'Средний', 'Низкий'];
    // Неслитый Select (per-row) — для проверки обычных ячеек рядом со слитыми.
    const STAGES = ['Анализ', 'Разработка', 'Тест', 'Релиз'];
    // Блоки разной высоты: 4 строки, 3 строки, 2 строки. Все три select-колонки
    // слиты синхронно (одинаковые границы), чтобы сравнить выравнивание на разной
    // высоте блока.
    const initial: SRow[] = [{
      id: 1,
      status: 'В работе',
      owner: 'Иванов',
      priority: 'Высокий',
      stage: 'Анализ',
      task: 'Задача 1'
    },
    // prettier-ignore
    {
      id: 2,
      status: 'В работе',
      owner: 'Иванов',
      priority: 'Высокий',
      stage: 'Разработка',
      task: 'Задача 2'
    },
    // prettier-ignore
    {
      id: 3,
      status: 'В работе',
      owner: 'Иванов',
      priority: 'Высокий',
      stage: 'Тест',
      task: 'Задача 3'
    },
    // prettier-ignore
    {
      id: 4,
      status: 'В работе',
      owner: 'Иванов',
      priority: 'Высокий',
      stage: 'Релиз',
      task: 'Задача 4'
    },
    // prettier-ignore
    {
      id: 5,
      status: 'Готово',
      owner: 'Петров',
      priority: 'Средний',
      stage: 'Анализ',
      task: 'Задача 5'
    },
    // prettier-ignore
    {
      id: 6,
      status: 'Готово',
      owner: 'Петров',
      priority: 'Средний',
      stage: 'Разработка',
      task: 'Задача 6'
    },
    // prettier-ignore
    {
      id: 7,
      status: 'Готово',
      owner: 'Петров',
      priority: 'Средний',
      stage: 'Тест',
      task: 'Задача 7'
    },
    // prettier-ignore
    {
      id: 8,
      status: 'Отменено',
      owner: 'Сидоров',
      priority: 'Низкий',
      stage: 'Анализ',
      task: 'Задача 8'
    },
    // prettier-ignore
    {
      id: 9,
      status: 'Отменено',
      owner: 'Сидоров',
      priority: 'Низкий',
      stage: 'Релиз',
      task: 'Задача 9'
    } // prettier-ignore
    ];
    const [rows, setRows] = useState<SRow[]>(initial);
    const beforeEditRef = useRef(rows);
    const columns: readonly ColumnConfig<SRow>[] = [{
      key: 'status',
      name: 'Статус — низ/лево',
      width: 220,
      // Выравнивание контента блока: вертикаль низ, горизонталь лево.
      mergedCellsAlign: {
        vertical: 'bottom',
        horizontal: 'left'
      },
      editingCell: {
        component: 'select',
        options: {
          type: 'constant',
          options: STATUSES.map(s => ({
            text: s,
            value: s
          }))
        }
      }
    }, {
      key: 'owner',
      name: 'Ответственный — низ/право',
      width: 220,
      mergedCellsAlign: {
        vertical: 'bottom',
        horizontal: 'right'
      },
      editingCell: {
        component: 'select',
        options: {
          type: 'constant',
          options: OWNERS.map(s => ({
            text: s,
            value: s
          }))
        }
      }
    }, {
      key: 'priority',
      name: 'Приоритет — центр/центр',
      width: 200,
      mergedCellsAlign: {
        vertical: 'center',
        horizontal: 'center'
      },
      editingCell: {
        component: 'select',
        options: {
          type: 'constant',
          options: PRIORITIES.map(s => ({
            text: s,
            value: s
          }))
        }
      }
    }, {
      key: 'stage',
      name: 'Этап (Select, НЕ слит)',
      width: 200,
      editingCell: {
        component: 'select',
        options: {
          type: 'constant',
          options: STAGES.map(s => ({
            text: s,
            value: s
          }))
        }
      }
    }, {
      key: 'task',
      name: 'Задача (текст, не слит)',
      width: 180,
      editingCell: {
        component: 'inputString'
      }
    }];
    return <div>
        <StoryHint>
          Три select-колонки слиты, у каждой своё выравнивание: низ-лево,
          низ-право и центр. Кликни по блоку: редактор откроется там же, где
          подпись. У нижних список раскроется вверх, если над подписью хватает
          места, иначе вниз. «Этап» и «Задача» не слиты — для сравнения.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '560px'
        },
        rowMarkers: {
          startIndex: 1
        },
        columnsControl: {
          enable: true
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        fullScreenEnabled: true,
        mergeCells: {
          mergeByCellValues: ['status', 'owner', 'priority']
        },
        cellsSelection: {
          mode: 'range-cell'
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          onEnableEditing: enable => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: disable => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: disable => {
            disable();
          }
        }
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'mergedCellsRegions: заголовки секций',
  ...storySourceDoc({
    code: COLSPAN_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    type MRow = {
      id: number;
      kind: 'header' | 'data';
      label: string;
      a: string;
      b: string;
    };
    const initialRows: MRow[] = [];
    let id = 1;
    for (let s = 0; s < 3; s += 1) {
      // Правило блока: данные одинаковы во всех его ячейках. Блок показывает
      // свою левую верхнюю видимую ячейку, а после закрепления или перестановки
      // колонок ею может стать другая колонка — заголовок при этом останется
      // видимым.
      initialRows.push({
        id: id++,
        kind: 'header',
        label: \`Секция \${s + 1}\`,
        a: \`Секция \${s + 1}\`,
        b: \`Секция \${s + 1}\`
      });
      for (let r = 0; r < 3; r += 1) {
        initialRows.push({
          id: id++,
          kind: 'data',
          label: \`Строка \${r + 1}\`,
          a: \`A\${s}\${r}\`,
          b: \`B\${s}\${r}\`
        });
      }
    }
    const [rows, setRows] = useState<MRow[]>(initialRows);
    const beforeEditRef = useRef(rows);

    // Заголовки секций через controlled-список regions: каждая header-строка
    // сливает все 3 колонки (label, a, b). Строки находятся по id.
    const regions = useMemo(() => rows.filter(r => r.kind === 'header').map(r => ({
      rowKeys: [r.id],
      colKeys: ['label', 'a', 'b']
    })), [rows]);
    const columns: readonly ColumnConfig<MRow>[] = [{
      key: 'label',
      name: 'Заголовок / Строка',
      width: 220,
      editingCell: {
        component: 'inputString'
      },
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={8} alignItems="center">
            <Canvas.Text color={theme.textDark}>{row.label}</Canvas.Text>
          </Canvas.Container>,
      // У canvas-колонок превью по умолчанию выключено — включаем явно.
      renderCellPreview: 'cellEditorAsPreview'
    }, {
      key: 'a',
      name: 'A',
      width: 200,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'b',
      name: 'B',
      width: 200,
      editingCell: {
        component: 'inputString'
      }
    }];
    return <div>
        <StoryHint>
          Строки-заголовки секций слиты на всю ширину списком регионов. Обычные
          строки редактируются как всегда; правка заголовка меняет всю его
          строку.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '520px'
        },
        rowMarkers: {
          startIndex: 1
        },
        columnsControl: {
          enable: true
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        fullScreenEnabled: true,
        mergeCells: {
          mergedCellsRegions: regions,
          rowKeyGetter: r => r.id
        },
        cellsSelection: {
          mode: 'range-cell',
          enableColumnSelection: true
        },
        cellTransfer: {
          fillHandle: true
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          onEnableEditing: enable => {
            beforeEditRef.current = rows;
            enable();
          },
          onCancel: disable => {
            setRows(beforeEditRef.current);
            disable();
          },
          onSave: disable => {
            disable();
          }
        }
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'mergedCellsRegions: прямоугольный блок',
  ...storySourceDoc({
    code: RECTANGULAR_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    type MRow = {
      id: number;
      a: string;
      b: string;
      c: string;
      d: string;
    };
    const initialRows: MRow[] = Array.from({
      length: 10
    }, (_, i) => ({
      id: i + 1,
      a: \`A·\${i}\`,
      b: \`B·\${i}\`,
      c: \`C·\${i}\`,
      d: \`D·\${i}\`
    }));
    const [rows, setRows] = useState<MRow[]>(initialRows);
    // Снимок «сохранённого» состояния: отмена = потребитель откатывает свой стейт.
    const savedRef = useRef<MRow[]>(initialRows);

    // Блок 2×3: колонки A,B × строки 2..4 (rowInd 1..3, id 2..4). Задаётся
    // controlled-списком mergeCells.mergedCellsRegions (id строк + ключи колонок).
    const inBlock = (rowInd: number) => rowInd >= 1 && rowInd <= 3;
    const regions = [{
      rowKeys: [2, 3, 4],
      colKeys: ['a', 'b']
    }];
    const columns: readonly ColumnConfig<MRow>[] = [{
      key: 'a',
      name: 'A (значение блока)',
      width: 160,
      editingCell: {
        component: 'inputString'
      },
      renderCell: ({
        row,
        rowInd,
        theme
      }) => <Canvas.Container padding={8} alignItems="center" justifyContent={inBlock(rowInd) ? 'center' : 'flex-start'}>
            <Canvas.Text color={theme.textDark}>
              {inBlock(rowInd) ? 'Блок 2×3' : row.a}
            </Canvas.Text>
          </Canvas.Container>,
      // У canvas-колонок превью по умолчанию выключено — включаем явно.
      renderCellPreview: 'cellEditorAsPreview'
    }, {
      key: 'b',
      name: 'B',
      width: 160,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'c',
      name: 'C',
      width: 160,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'd',
      name: 'D',
      width: 160,
      editingCell: {
        component: 'inputString'
      }
    }];
    return <div>
        <StoryHint>
          Блок два на три задан регионом: ключи строк и ключи колонок. Кликни —
          выделится целиком; стрелки перепрыгивают блок; правка пишет во весь
          блок.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '520px'
        },
        rowMarkers: {
          startIndex: 1
        },
        columnsControl: {
          enable: true
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        fullScreenEnabled: true,
        mergeCells: {
          mergedCellsRegions: regions,
          rowKeyGetter: r => r.id
        },
        cellsSelection: {
          mode: 'range-cell',
          enableColumnSelection: true
        },
        cellTransfer: {
          fillHandle: true
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          // Отмена/сохранение данных — на стороне потребителя: снимок при
          // входе, восстановление по «Отменить», фиксация по «Сохранить».
          onEnableEditing: enable => {
            savedRef.current = rows;
            enable();
          },
          onCancel: disable => {
            setRows(savedRef.current);
            disable();
          },
          onSave: disable => {
            savedRef.current = rows;
            disable();
          }
        }
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'mergedCellsRegions: управление кнопками',
  ...storySourceDoc({
    code: CONTROLLED_SPANS_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    type CRow = {
      id: number;
      dept: string;
      role: string;
      person: string;
      plan: number;
    };
    const GROUPS = [{
      dept: 'Отдел A',
      role: 'Аналитик',
      ids: [1, 2, 3]
    }, {
      dept: 'Отдел B',
      role: 'Разработчик',
      ids: [4, 5, 6]
    }, {
      dept: 'Отдел C',
      role: 'Тестировщик',
      ids: [7, 8, 9, 10]
    }];
    const rows: CRow[] = [];
    for (const g of GROUPS) {
      for (const id of g.ids) {
        rows.push({
          id,
          dept: g.dept,
          role: g.role,
          person: \`Сотрудник \${id}\`,
          plan: (11 - id) * 5
        });
      }
    }
    const [regions, setRegions] = useState<MergedCellsRegion[]>([{
      rowKeys: [1, 2, 3],
      colKeys: ['dept']
    }]);
    const [sort, setSort] = useState<readonly SortColumn[]>([]);
    const keyOf = (r: MergedCellsRegion) => JSON.stringify(r);
    const toggle = (r: MergedCellsRegion) => setRegions(prev => prev.some(s => keyOf(s) === keyOf(r)) ? prev.filter(s => keyOf(s) !== keyOf(r)) : [...prev, r]);
    const columns: readonly ColumnConfig<CRow>[] = [{
      key: 'dept',
      name: 'Отдел',
      width: 180,
      sortingType: 'stringSort'
    }, {
      key: 'role',
      name: 'Роль',
      width: 180,
      sortingType: 'stringSort'
    }, {
      key: 'person',
      name: 'Сотрудник',
      width: 180
    }, {
      key: 'plan',
      name: 'План',
      width: 110,
      sortingType: 'numberSort'
    }];
    return <div>
        <StoryHint>
          Объединениями управляют кнопки: список блоков хранится у потребителя.
          Отсортируй по «План» — блок с разъехавшимися строками перестанет
          рисоваться; сними сортировку — вернётся. Скрытие и перестановку
          колонок блоки переживают.
        </StoryHint>
        <div style={{
        display: 'flex',
        gap: 8,
        marginBottom: 8,
        flexWrap: 'wrap'
      }}>
          <Button view="secondary" size="s" onClick={() => toggle({
          rowKeys: [1, 2, 3],
          colKeys: ['dept']
        })}>
            Слить 1-3 (Отдел)
          </Button>
          <Button view="secondary" size="s" onClick={() => toggle({
          rowKeys: [4, 5, 6],
          colKeys: ['dept']
        })}>
            Слить 4-6 (Отдел)
          </Button>
          <Button view="secondary" size="s" onClick={() => toggle({
          rowKeys: [1, 2, 3],
          colKeys: ['dept', 'role'],
          mergedCellsAlign: {
            horizontal: 'center',
            vertical: 'center'
          }
        })}>
            Прямоугольник 1-3 × Отдел+Роль (центр)
          </Button>
          <Button view="secondary" size="s" onClick={() => setRegions([])}>
            Очистить
          </Button>
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '520px'
        },
        rowMarkers: {
          startIndex: 1
        },
        columnsControl: {
          enable: true
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        fullScreenEnabled: true,
        sorting: {
          state: [sort, setSort]
        },
        mergeCells: {
          mergedCellsRegions: regions,
          rowKeyGetter: r => r.id
        }
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Форматирование и свой рендер в блоке',
  ...storySourceDoc({
    code: FORMAT_IN_BLOCK_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    type FRow = {
      id: number;
      dept: string;
      role: string;
      person: string;
      plan: number;
      fact: number;
    };
    const rows = useMemo(() => {
      const depts = [{
        dept: 'Отдел A',
        roles: ['Аналитик', 'Разработчик']
      }, {
        dept: 'Отдел B',
        roles: ['Разработчик', 'Тестировщик']
      }, {
        dept: 'Отдел C',
        roles: ['Менеджер', 'Аналитик']
      }];
      const out: FRow[] = [];
      let rowId = 1;
      for (const d of depts) {
        for (const role of d.roles) {
          for (let i = 0; i < 2; i += 1) {
            out.push({
              id: rowId,
              dept: d.dept,
              role,
              person: \`Сотрудник \${rowId}\`,
              plan: rowId % 7 * 1000 + 500.5,
              fact: rowId % 5 * 900 + 250.25
            });
            rowId += 1;
          }
        }
      }
      return out;
    }, []);
    const [regions, setRegions] = useState<MergedCellsRegion[]>([{
      rowKeys: [1, 2],
      colKeys: ['plan', 'fact']
    }]);
    const columns: readonly ColumnConfig<FRow>[] = [{
      key: 'dept',
      name: 'Отдел (слит)',
      width: 160
    }, {
      key: 'role',
      name: 'Роль (свой рендер)',
      width: 200,
      // Свой canvas-рендер: в блоке рисуется верхняя-левая ячейка, контент
      // растягивается на весь прямоугольник блока.
      renderCell: ({
        row
      }) => <Canvas.Container padding={8} alignItems="center" justifyContent="center">
            <Canvas.Badge text={row.role} />
          </Canvas.Container>,
      copyData: row => row.role,
      // У колонок со своим рендером предпросмотр по умолчанию выключен.
      renderCellPreview: 'cellEditorAsPreview'
    }, {
      key: 'person',
      name: 'Сотрудник',
      width: 170
    }, {
      key: 'plan',
      name: 'План (число, вправо)',
      width: 170,
      contentFormat: {
        type: 'number',
        minimumFractionDigits: 2,
        alignContent: 'right'
      }
    }, {
      key: 'fact',
      name: 'Факт (свой формат)',
      width: 170,
      contentFormat: {
        customFormat: v => \`\${v} ₽\`
      }
    }];
    return <div>
        <StoryHint>
          Блок показывает свою первую ячейку: у «Роли» — свой рендер (бейдж), у
          «Плана» — числовой формат. Слей «План+Факт» кнопкой: блок возьмёт
          значение и формат «Плана», формат «Факта» не участвует.
        </StoryHint>
        <div style={{
        display: 'flex',
        gap: 8,
        marginBottom: 8
      }}>
          <Button view="secondary" size="s" onClick={() => setRegions([{
          rowKeys: [1, 2],
          colKeys: ['plan', 'fact']
        }])}>
            Слить План+Факт (строки 1-2)
          </Button>
          <Button view="secondary" size="s" onClick={() => setRegions([])}>
            Очистить
          </Button>
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '520px'
        },
        rowMarkers: {
          startIndex: 1
        },
        columnsControl: {
          enable: true
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        fullScreenEnabled: true,
        mergeCells: {
          mergeByCellValues: ['dept',
          // Составной ключ: «Разработчик» из разных отделов не сольётся
          // в один блок, слияние обрывается на границе отдела.
          {
            colKey: 'role',
            value: r => \`\${r.dept}:\${r.role}\`
          }],
          mergedCellsRegions: regions,
          rowKeyGetter: r => r.id
        }
      }} columnConfig={columns} rows={rows} />
      </div>;
  }
}`,...I.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'lazyRowSpan: ленивые блоки на 100 000 строк',
  ...storySourceDoc({
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    const rows = useMemo<LazyRow[]>(() => Array.from({
      length: LAZY_ROWS_COUNT
    }, (_, index) => ({
      id: index,
      region: \`Регион \${Math.floor(index / REGION_BLOCK) + 1}\`,
      team: \`Команда \${Math.floor(index / TEAM_BLOCK) % 20 + 1}\`,
      person: \`Сотрудник \${index + 1}\`,
      plan: 100 + index * 37 % 900
    })), []);
    const columnConfig = useMemo<readonly ColumnConfig<LazyRow>[]>(() => [{
      key: 'region',
      name: 'Регион (lazyRowSpan ×1000)',
      width: 220
    }, {
      key: 'team',
      name: 'Команда (lazyRowSpan ×50)',
      width: 220
    }, {
      key: 'person',
      name: 'Сотрудник',
      width: 200
    }, {
      key: 'plan',
      name: 'План',
      width: 120,
      contentFormat: 'number'
    }], []);
    return <div>
        <StoryHint>
          <code>mergeCells.lazyRowSpan(row, colKey, rowInd)</code> возвращает
          первую и последнюю строку блока ячейки или <code>null</code>. Таблица
          вызывает его только для видимых ячеек, поэтому способ подходит для
          больших и ленивых данных, где обход всех строк (
          <code>mergeByCellValues</code>) дорог. Здесь блоки считаются по номеру
          строки: регион — по 1000 строк, команда — по 50. Резолвер должен быть
          стабильной функцией.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        rowMarkers: {
          startIndex: 1
        },
        mergeCells: {
          lazyRowSpan: getLazyRowSpan,
          // Блоки длинные: подпись наверху блока, а не в его середине.
          mergedCellsAlign: {
            vertical: 'top'
          }
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...H.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'lazyRowSpan по соседям: с сортировкой',
  ...storySourceDoc({
    type: 'code',
    previewSource: 'shown'
  }),
  render: () => {
    const columnConfig = useMemo<readonly ColumnConfig<SortableRow>[]>(() => [{
      key: 'region',
      name: 'Регион',
      width: 180,
      sortingType: 'stringSort'
    }, {
      key: 'person',
      name: 'Сотрудник',
      width: 200
    }, {
      key: 'plan',
      name: 'План',
      width: 120,
      contentFormat: 'number',
      sortingType: 'numberSort'
    }], []);
    const sortingState = useState<readonly SortColumn[]>([{
      columnKey: 'region',
      direction: 'DESC'
    }]);
    return <div>
        <StoryHint>
          Первый аргумент <code>lazyRowSpan</code> — строка ячейки, в{' '}
          <code>ctx.rows</code> — отображаемые строки в порядке на экране. Блок
          считается по соседям с тем же регионом, поэтому остаётся верным после
          сортировки: нажмите на заголовок колонки.
        </StoryHint>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '420px'
        },
        sorting: {
          state: sortingState
        },
        mergeCells: {
          lazyRowSpan: getRegionRowSpan
        }
      }} columnConfig={columnConfig} rows={SORTABLE_ROWS} />
      </div>;
  }
}`,...G.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Прилипание подписи в высоком блоке',
  ...storySourceDoc({
    preCode: STICKY_CONTENT_PRE_CODE,
    type: 'code',
    previewSource: 'shown'
  }),
  decorators: [Story => <>
        <StoryHint>
          Прокрути таблицу: содержимое всех колонок держится в видимой части
          блока по выбранному выравниванию, у конца блока уезжает вместе с ним и
          не обрезается. Свой renderCell выравнивает содержимое сам, отступы
          берёт из theme. Клик по «Команде» открывает Select.
        </StoryHint>
        <Story />
      </>],
  render: () => {
    const [vertical, setVertical] = useState<StickyVertical>('top');
    const [rows, setRows] = useState<StickyRow[]>(STICKY_ROWS);
    const columns = useMemo((): ColumnConfig<StickyRow, StickySummaryRow>[] => [{
      key: 'dept',
      name: 'Отдел (текст)',
      width: 160
    }, {
      key: 'team',
      name: 'Команда (Select)',
      width: 180,
      editingCell: {
        component: 'select',
        options: {
          type: 'constant',
          options: STICKY_TEAMS.map(t => ({
            text: t,
            value: t
          }))
        }
      }
    }, {
      key: 'deptCustom',
      name: 'Отдел (свой renderCell)',
      width: 200,
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container direction="column" justifyContent={STICKY_FLEX_BY_VERTICAL[vertical]} alignItems="flex-start" gap={4} padding={{
        top: theme.cellVerticalPadding,
        bottom: theme.cellVerticalPadding,
        left: theme.cellHorizontalPadding,
        right: theme.cellHorizontalPadding
      }}>
              <Canvas.Text color={theme.textDark}>{row.deptCustom}</Canvas.Text>
              <Canvas.Badge text="Отдел" view="accent" size="s" />
            </Canvas.Container>
    }, {
      key: 'person',
      name: 'Сотрудник',
      width: 200,
      renderSummaryCell: ({
        row
      }) => row.values['person'] ?? ''
    }], [vertical]);
    return <div>
        <div style={{
        display: 'flex',
        gap: 8,
        marginBottom: 12
      }}>
          {(['top', 'center', 'bottom'] as const).map(v => <Button key={v} size="s" view={vertical === v ? 'accent' : 'secondary'} onClick={() => setVertical(v)}>
              {v}
            </Button>)}
        </div>
        <TableCanvas tableConfig={{
        containerStyle: {
          height: '480px'
        },
        rowMarkers: {
          startIndex: 1
        },
        hoverEffects: {
          row: true
        },
        summaryRows: {
          showDefault: true,
          showInControl: false
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: (next: StickyRow[]) => setRows([...next]),
          rowKeyGetter: (r: StickyRow) => r.id,
          defaultEnabled: true
        },
        mergeCells: {
          mergeByCellValues: ['dept', 'deptCustom', 'team'],
          mergedCellsAlign: {
            vertical
          }
        }
      }} columnConfig={columns} bottomSummaryRows={STICKY_SUMMARY} rows={rows} />
      </div>;
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{re as n,ne as t};