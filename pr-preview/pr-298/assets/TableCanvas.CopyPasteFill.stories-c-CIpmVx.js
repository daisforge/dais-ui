import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,i as a,o,r as s,s as c,t as l}from"./tableData-DMob1pHF.js";import{n as u,t as d}from"./Select-DqT1k0YF.js";import{n as f,t as p}from"./storySourceDoc-CZAtbknf.js";import{n as m,t as h}from"./DocStoryTemplate-r8_qCZeF.js";import{i as g,n as _,r as v,t as y}from"./TableCanvas-_ivZxqtv.js";import{n as b,t as x}from"./StoryHint-CVqxGVHy.js";var S=t({ClipboardFullDemo:()=>j,CopyDataExample:()=>N,CustomHotkeys:()=>I,FillHandleWithSourceRow:()=>F,InterceptCopyPaste:()=>M,TypeCheckValidation:()=>P,__namedExportsOrder:()=>L,default:()=>T}),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{i(),m(),b(),p(),u(),_(),g(),C=n(),w=r(),T={title:`Organisms/TableCanvas/Copy-Paste-Fill`,tags:[`!autodocs`],parameters:{docs:{page:h}}},E=[{label:`row`,value:`row`},{label:`disabled`,value:`disabled`}],D=[{label:`cell`,value:`cell`},{label:`range-cell`,value:`range-cell`},{label:`multi-range-cell`,value:`multi-range-cell`},{label:`disabled`,value:`disabled`}],O=`import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';`,k=`const rows = [
  { id: 1, task: 'Task 1', priority: 'Critical', issueType: 'Bug', complete: 20 },
  { id: 2, task: 'Task 2', priority: 'High', issueType: 'Story', complete: 55 },
  { id: 3, task: 'Task 3', priority: 'Medium', issueType: 'Epic', complete: 80 },
];`,A=`const columnConfig: ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 80, editingCell: { component: 'inputNumber' } },
  { key: 'task', name: 'Title', width: 260, editingCell: { component: 'inputString' } },
  { key: 'priority', name: 'Priority', width: 180, editingCell: { component: 'inputString' } },
  { key: 'complete', name: '% Complete', width: 160, editingCell: { component: 'inputNumber' } },
];`,j={name:`Полный пример (все возможности)`,...f({previewSource:`shown`,code:`import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const rows = [
  {
    id: 1,
    block: 'Платформа',
    blockActivity: 'Активный',
    q1: 100,
    q2: 120,
    subRows: [{ id: 11, block: 'Команда A', blockActivity: 'Активный', q1: 40 }],
  },
];

const columnConfig: ColumnConfig<Row>[] = [
  {
    key: 'block',
    name: 'Блок',
    editingCell: { component: 'inputString' },
    subRow: {
      keyOfColumnInSubRow: (lvl) => (lvl === 0 ? 'block' : 'tribe'),
      isColumnWithArrow: true,
      editingCell: { component: 'inputString' },
    },
  },
  {
    key: 'blockActivity',
    name: 'Активность',
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Badge text={row.blockActivity} size="s" />
      </Canvas.Container>
    ),
    copyData: (row) => row.blockActivity ?? '',
    editingCell: { component: 'inputString' },
  },
  { key: 'q1', name: 'Q1', contentFormat: 'number', editingCell: { component: 'inputNumber' } },
  { key: 'q2', name: 'Q2', contentFormat: 'number', editingCell: { component: 'inputNumber' } },
];

<TableCanvas
  tableConfig={{
    cellsSelection: { mode: 'range-cell', enableColumnSelection: true },
    highlightActiveType: 'row',
    rowMarkers: { startIndex: 1 },
    subRows: { getSubRows: (row) => row.subRows, rowKeyGetter: (row) => row.id },
    editing: {
      emptyCellPlaceholder: true, onRowsChange: setRows, rowKeyGetter: (r) => \`\${r.id}\` },
    resizableColumn: true,
  }}
  columnConfig={columnConfig}
  rows={rows}
/>`}),render:()=>{(0,C.useEffect)(()=>{window.__TABLE_CANVAS_CLIPBOARD_DEBUG__=!0},[]);let[e,t]=(0,C.useState)(()=>c()),[n,r]=(0,C.useState)(`row`),[i,o]=(0,C.useState)(`range-cell`),u=(0,C.useMemo)(()=>[{key:`block`,name:`Блок`,editingCell:{editable:e=>e.block===l[1],component:`select`,options:{type:`constant`,options:l.map(e=>({text:e,value:e}))}},subRow:{keyOfColumnInSubRow:e=>{switch(e){case 0:return`block`;case 1:return`tribe`;case 2:return`product`;default:return`block`}},editingCell:{component:`inputString`,inputProps:{placeholder:`Введите значение`}},isColumnWithArrow:!0}},{key:`blockActivity`,name:`Активность блока`,editingCell:{component:`inputString`},renderCell:({row:e})=>(0,w.jsx)(y.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,w.jsx)(y.Badge,{text:e.blockActivity,view:e.blockActivity===`Активный`?`positive`:`warning`,size:`s`})}),copyData:e=>e.blockActivity??``,subRow:{keyOfColumnInSubRow:`blockActivity`,editingCell:{component:`inputString`}}},{key:`tribe`,name:`Трайб`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`tribeOptions`}},renderCell:({row:e,theme:t})=>(0,w.jsx)(y.Container,{padding:8,children:(0,w.jsx)(y.Text,{color:t.textDark,children:e.tribe})}),copyData:e=>e.tribe??``,subRow:{keyOfColumnInSubRow:`tribe`,editingCell:{component:`inputString`}}},{key:`product`,name:`Продукт`,editingCell:{component:`select`,options:{type:`stateInRowContext`,optionsKeyInRowContext:`productOptions`}},subRow:{keyOfColumnInSubRow:`product`,editingCell:{component:`inputString`}}},{key:`q1`,name:`Q1`,editingCell:{component:`inputNumber`},contentFormat:{type:`number`,decimalSeparator:`,`,thousandSeparator:` `,minimumFractionDigits:2,maximumFractionDigits:2},subRow:{keyOfColumnInSubRow:`q1`,editingCell:{component:`inputNumber`}}},{key:`q2`,name:`Q2`,contentFormat:`number`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q2`,editingCell:{component:`inputNumber`}}},{key:`q3`,name:`Q3`,contentFormat:`number`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q3`,editingCell:{component:`inputNumber`}}},{key:`q4`,name:`Q4`,contentFormat:`number`,editingCell:{component:`inputNumber`},subRow:{keyOfColumnInSubRow:`q4`,editingCell:{component:`inputNumber`}}}],[]),f=(0,C.useMemo)(()=>({tribeOptions:a.map(e=>({text:e,value:e})),productOptions:s.map(e=>({text:e,value:e}))}),[]),p=(0,C.useRef)(null);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`div`,{style:{display:`flex`,gap:12,maxWidth:760,marginBottom:12},children:[(0,w.jsx)(d,{label:`Режим выделения`,value:i,onChange:e=>o(e),items:D}),(0,w.jsx)(d,{label:`highlightActiveType (подсветка)`,value:n,onChange:e=>r(e),items:E})]}),(0,w.jsxs)(x,{children:[(0,w.jsx)(`b`,{children:`Copy:`}),` работает всегда (Ctrl+C). `,(0,w.jsx)(`b`,{children:`Paste/Fill:`}),` только в режиме редактирования.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Выделение строк:`}),` клик/драг по колонке нумерации — строка(и);`,` `,(0,w.jsx)(`b`,{children:`Ctrl/Cmd+клик`}),` по номерам — набор отдельных строк (группа). Скопированное (Ctrl+C) можно вставить (Ctrl+V) на выделенные строки.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Выделение колонок:`}),` клик по шапке (Ctrl/Shift — мультивыбор), copy/paste по колонкам.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Колонки:`}),` Блок (select, readonly часть), Активность (Canvas.Badge + copyData), Трайб (Canvas.Text + copyData + select), Продукт (select), Q1 (число + contentFormat), Q2-Q4 (число).`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Debug:`}),` логи включены (DevTools → Verbose).`]}),(0,w.jsx)(v,{tableConfig:{containerStyle:{height:`700px`},highlightActiveType:n,rowMarkers:{startIndex:1},cellsSelection:{mode:i,enableColumnSelection:!0},rowSize:{showInControl:!0,default:`big`},editing:{emptyCellPlaceholder:!0,onEnableEditing(t){p.current=JSON.parse(JSON.stringify(e)),t()},onCancel(e){p.current&&t(p.current),e()},onSave(e){p.current=null,e()},onRowsChange:t,rowKeyGetter:e=>`${e.id}`,rowEditable:e=>e.block!==l[1]},subRows:{getSubRows:e=>e?.subRows,rowKeyGetter:e=>e.id},resizableColumn:!0},columnConfig:u,rows:e,rowContextValue:f})]})}},M={name:`Перехват onBeforeCopy / onBeforePaste`,...f({previewSource:`shown`,code:`${O}

${k}

${A}

<TableCanvas
  tableConfig={{
    cellTransfer: {
      onBeforeCopy: (data, meta) => {
        console.log('copy', data, meta.cells);
        return data;
      },
      onBeforePaste: (data) => (data.length > 5 ? false : data),
    },
    editing: {
      emptyCellPlaceholder: true,
      onRowsChange: setRows,
      rowKeyGetter: (r) => \`\${r.id}\`,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>`}),render:()=>{let[e,t]=(0,C.useState)(o),n=(0,C.useMemo)(()=>[{key:`id`,name:`ID`,width:90,editingCell:{component:`inputNumber`}},{key:`task`,name:`Title`,width:260,editingCell:{component:`inputString`}},{key:`priority`,name:`Priority`,width:180,editingCell:{component:`inputString`}},{key:`issueType`,name:`Issue Type`,width:180,editingCell:{component:`inputString`}},{key:`complete`,name:`% Complete`,width:160,editingCell:{component:`inputNumber`}}],[]);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(x,{children:[(0,w.jsx)(`b`,{children:`onBeforeCopy:`}),` при Ctrl+C в консоль выводятся скопированные данные, колонки и rawValue каждой ячейки.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`onBeforePaste:`}),` при Ctrl+V выводятся вставляемые данные и info о target-ячейках. Если вставляется больше 5 строк, вставка блокируется (return false).`]}),(0,w.jsx)(v,{tableConfig:{containerStyle:{height:`500px`},rowSize:{default:`medium`,showInControl:!0},cellTransfer:{onBeforeCopy:(e,t)=>(console.log(`[onBeforeCopy] data:`,e),console.log(`[onBeforeCopy] колонки:`,t.cells[0]?.map(e=>e.column.key)),console.log(`[onBeforeCopy] rawValues:`,t.cells.map(e=>e.map(e=>e.rawValue))),e),onBeforePaste:(e,t)=>(console.log(`[onBeforePaste] data:`,e),console.log(`[onBeforePaste] target:`,t.target),console.log(`[onBeforePaste] targetCells:`,t.targetCells.map(e=>e.map(e=>`${e.column.key} (${e.column.editingCell?`editable`:`readonly`})`))),e.length>5?(console.warn(`[onBeforePaste] Блокировка: больше 5 строк`),!1):e)},editing:{emptyCellPlaceholder:!0,onRowsChange:t,rowKeyGetter:e=>`${e.id}`,defaultEnabled:!0},resizableColumn:!0},columnConfig:n,rows:e})]})}},N={name:`copyData для кастомных ячеек`,...f({previewSource:`shown`,code:`import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

${k}

const columnConfig: ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'task', name: 'Title', width: 240 },
  {
    key: 'priority',
    name: 'Priority',
    width: 220,
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Badge text={row.priority} size="s" />
      </Canvas.Container>
    ),
    copyData: (row) => row.priority ?? '',
  },
  { key: 'complete', name: '% Complete', width: 140 },
];

<TableCanvas
  tableConfig={{
    editing: {
      emptyCellPlaceholder: true,
      onRowsChange: setRows,
      rowKeyGetter: (r) => \`\${r.id}\`,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>`}),render:()=>{let[e,t]=(0,C.useState)(o),n=(0,C.useMemo)(()=>[{key:`id`,name:`ID`,width:80,editingCell:{component:`inputNumber`}},{key:`task`,name:`Title`,width:240,editingCell:{component:`inputString`}},{key:`priority`,name:`Priority (Badge + copyData)`,width:220,editingCell:{component:`inputString`},renderCell:({row:e})=>(0,w.jsx)(y.Container,{direction:`row`,alignItems:`center`,padding:8,children:(0,w.jsx)(y.Badge,{text:e.priority,view:e.priority===`Critical`?`negative`:`default`,size:`s`})}),copyData:e=>e.priority??``},{key:`issueType`,name:`Type (Text + copyData)`,width:200,editingCell:{component:`inputString`},renderCell:({row:e,theme:t})=>(0,w.jsx)(y.Container,{padding:8,children:(0,w.jsx)(y.Text,{color:t.textDark,children:e.issueType})}),copyData:e=>e.issueType??``},{key:`complete`,name:`% Complete`,width:140,editingCell:{component:`inputNumber`}}],[]);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(x,{children:[(0,w.jsx)(`b`,{children:`Priority`}),` — Canvas.Badge с `,(0,w.jsx)(`code`,{children:`copyData`}),`. `,(0,w.jsx)(`b`,{children:`Type`}),` — Canvas.Text с `,(0,w.jsx)(`code`,{children:`copyData`}),`.`,(0,w.jsx)(`br`,{}),`Выделите ячейку Priority → Ctrl+C → вставьте в блокнот: скопируется текст бейджа (например "Critical"), а не пустая строка.`]}),(0,w.jsx)(v,{tableConfig:{containerStyle:{height:`400px`},rowSize:{default:`medium`,showInControl:!0},editing:{emptyCellPlaceholder:!0,onRowsChange:t,rowKeyGetter:e=>`${e.id}`,defaultEnabled:!0}},columnConfig:n,rows:e})]})}},P={name:`Валидация типов при вставке`,...f({previewSource:`shown`,code:`${O}

${k}

const columnConfig: ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'task', name: 'Title', width: 240, editingCell: { component: 'inputString' } },
  {
    key: 'priority',
    name: 'Priority',
    width: 180,
    editingCell: {
      component: 'select',
      options: {
        type: 'constant',
        options: [
          { value: 'Critical', text: 'Critical' },
          { value: 'High', text: 'High' },
          { value: 'Medium', text: 'Medium' },
          { value: 'Low', text: 'Low' },
        ],
      },
    },
  },
  { key: 'complete', name: '% Complete', width: 180, editingCell: { component: 'inputNumber' } },
];

<TableCanvas
  tableConfig={{
    editing: {
      emptyCellPlaceholder: true,
      onRowsChange: setRows,
      rowKeyGetter: (r) => \`\${r.id}\`,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>`}),render:()=>{(0,C.useEffect)(()=>{window.__TABLE_CANVAS_CLIPBOARD_DEBUG__=!0},[]);let[e,t]=(0,C.useState)(o),n=(0,C.useMemo)(()=>[{key:`id`,name:`ID`,width:80},{key:`task`,name:`Title (строка)`,width:240,editingCell:{component:`inputString`}},{key:`priority`,name:`Priority (select)`,width:180,editingCell:{component:`select`,options:{type:`constant`,options:[{value:`Critical`,text:`Critical`},{value:`High`,text:`High`},{value:`Medium`,text:`Medium`},{value:`Low`,text:`Low`}]}}},{key:`complete`,name:`% Complete (число)`,width:180,editingCell:{component:`inputNumber`},contentFormat:{type:`number`,decimalSeparator:`,`,thousandSeparator:` `}}],[]);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(x,{children:[(0,w.jsx)(`b`,{children:`Priority`}),` — select (Critical / High / Medium / Low). Вставка "Unknown" пропустится.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`% Complete`}),` — число. Вставка "hello" пропустится.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Title`}),` — строка, принимает всё.`,(0,w.jsx)(`br`,{}),`Debug логи включены — смотрите`,` `,(0,w.jsx)(`code`,{children:`[TableCanvas/paste] skipped by validation`}),` в консоли.`]}),(0,w.jsx)(v,{tableConfig:{containerStyle:{height:`400px`},rowSize:{default:`medium`,showInControl:!0},editing:{emptyCellPlaceholder:!0,onRowsChange:t,rowKeyGetter:e=>`${e.id}`,defaultEnabled:!0}},columnConfig:n,rows:e})]})}},F={name:`Fill Handle — доступ к source row (onBeforeFill)`,...f({previewSource:`shown`,code:`${O}

${k}

${A}

<TableCanvas
  tableConfig={{
    cellTransfer: {
      fillHandle: true,
      onBeforeFill: (data, meta) => {
        console.log('source row', meta.sourceCells[0]?.[0]?.row);
        return data;
      },
    },
    editing: {
      emptyCellPlaceholder: true,
      rowKeyGetter: (r) => \`\${r.id}\`,
      onRowsChange: (newRows, { indexes, column, type, fillMeta }) => {
        if (type === 'fill' && fillMeta && column.key === 'complete') {
          const sourceRow = fillMeta.sourceCells[0]?.[0]?.row;
          if (sourceRow) {
            setRows(
              newRows.map((row, i) =>
                indexes.includes(i)
                  ? { ...row, priority: sourceRow.priority }
                  : row,
              ),
            );
            return;
          }
        }
        setRows(newRows);
      },
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>`}),render:()=>{let[e,t]=(0,C.useState)(o),n=(0,C.useRef)(null),r=(0,C.useMemo)(()=>[{key:`id`,name:`ID`,width:80,editingCell:{component:`inputNumber`}},{key:`task`,name:`Title`,width:260,editingCell:{component:`inputString`}},{key:`priority`,name:`Priority`,width:180,editingCell:{component:`inputString`}},{key:`issueType`,name:`Issue Type`,width:180,editingCell:{component:`inputString`}},{key:`complete`,name:`% Complete`,width:160,editingCell:{component:`inputNumber`}}],[]);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(x,{children:[`Выделите ячейку в колонке `,(0,w.jsx)(`b`,{children:`% Complete`}),` и перетащите fill handle вниз.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`onRowsChange`}),` получает `,(0,w.jsx)(`code`,{children:`type: 'fill'`}),` и`,` `,(0,w.jsx)(`code`,{children:`fillMeta`}),` с source row, что позволяет дополнительно скопировать `,(0,w.jsx)(`b`,{children:`priority`}),` из исходной строки.`]}),(0,w.jsx)(v,{tableConfig:{containerStyle:{height:`500px`},highlightActiveType:`range-cell`,rowSize:{default:`medium`,showInControl:!0},cellTransfer:{fillHandle:!0,onBeforeFill:(e,t)=>(console.log(`[onBeforeFill] source row:`,t.sourceCells[0]?.[0]?.row),console.log(`[onBeforeFill] data:`,e),e)},editing:{emptyCellPlaceholder:!0,onEnableEditing(t){n.current=JSON.parse(JSON.stringify(e)),t()},onCancel(e){n.current&&=(t(n.current),null),e()},onRowsChange:(e,{indexes:n,column:r,type:i,fillMeta:a})=>{if(i===`fill`&&a&&r.key===`complete`){let r=a.sourceCells[0]?.[0]?.row;if(r){let i=e.map((e,t)=>n.includes(t)?{...e,priority:r.priority}:e);t(i);return}}t(e)},rowKeyGetter:e=>`${e.id}`,defaultEnabled:!1},resizableColumn:!0},columnConfig:r,rows:e})]})}},I={name:`Кастомные хоткеи`,...f({previewSource:`shown`,code:`${O}

${k}

${A}

<TableCanvas
  tableConfig={{
    cellTransfer: {
      hotkeys: {
        copy: { code: 'KeyC', ctrl: true, alt: true },
        paste: { code: 'KeyV', ctrl: true, alt: true },
      },
    },
    editing: {
      emptyCellPlaceholder: true,
      onRowsChange: setRows,
      rowKeyGetter: (r) => \`\${r.id}\`,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>`}),render:()=>{let[e,t]=(0,C.useState)(o),n=(0,C.useMemo)(()=>[{key:`id`,name:`ID`,width:80,editingCell:{component:`inputNumber`}},{key:`task`,name:`Title`,width:260,editingCell:{component:`inputString`}},{key:`priority`,name:`Priority`,width:180,editingCell:{component:`inputString`}},{key:`complete`,name:`% Complete`,width:160,editingCell:{component:`inputNumber`}}],[]);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(x,{children:[`Copy: `,(0,w.jsx)(`b`,{children:`Ctrl+Alt+C`}),`. Paste: `,(0,w.jsx)(`b`,{children:`Ctrl+Alt+V`}),`.`,(0,w.jsx)(`br`,{}),`Обычные Ctrl+C / Ctrl+V для этой таблицы не работают — хук блокирует дефолт, когда задан кастомный хоткей.`]}),(0,w.jsx)(v,{tableConfig:{containerStyle:{height:`400px`},rowSize:{default:`medium`,showInControl:!0},cellTransfer:{hotkeys:{copy:{code:`KeyC`,ctrl:!0,alt:!0},paste:{code:`KeyV`,ctrl:!0,alt:!0}}},editing:{emptyCellPlaceholder:!0,onRowsChange:t,rowKeyGetter:e=>`${e.id}`,defaultEnabled:!0}},columnConfig:n,rows:e})]})}},L=[`ClipboardFullDemo`,`InterceptCopyPaste`,`CopyDataExample`,`TypeCheckValidation`,`FillHandleWithSourceRow`,`CustomHotkeys`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Полный пример (все возможности)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const rows = [
  {
    id: 1,
    block: 'Платформа',
    blockActivity: 'Активный',
    q1: 100,
    q2: 120,
    subRows: [{ id: 11, block: 'Команда A', blockActivity: 'Активный', q1: 40 }],
  },
];

const columnConfig: ColumnConfig<Row>[] = [
  {
    key: 'block',
    name: 'Блок',
    editingCell: { component: 'inputString' },
    subRow: {
      keyOfColumnInSubRow: (lvl) => (lvl === 0 ? 'block' : 'tribe'),
      isColumnWithArrow: true,
      editingCell: { component: 'inputString' },
    },
  },
  {
    key: 'blockActivity',
    name: 'Активность',
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Badge text={row.blockActivity} size="s" />
      </Canvas.Container>
    ),
    copyData: (row) => row.blockActivity ?? '',
    editingCell: { component: 'inputString' },
  },
  { key: 'q1', name: 'Q1', contentFormat: 'number', editingCell: { component: 'inputNumber' } },
  { key: 'q2', name: 'Q2', contentFormat: 'number', editingCell: { component: 'inputNumber' } },
];

<TableCanvas
  tableConfig={{
    cellsSelection: { mode: 'range-cell', enableColumnSelection: true },
    highlightActiveType: 'row',
    rowMarkers: { startIndex: 1 },
    subRows: { getSubRows: (row) => row.subRows, rowKeyGetter: (row) => row.id },
    editing: {
      emptyCellPlaceholder: true, onRowsChange: setRows, rowKeyGetter: (r) => \\\`\\\${r.id}\\\` },
    resizableColumn: true,
  }}
  columnConfig={columnConfig}
  rows={rows}
/>\`
  }),
  render: () => {
    useEffect(() => {
      (window as unknown as Record<string, boolean>).__TABLE_CANVAS_CLIPBOARD_DEBUG__ = true;
    }, []);
    const [rows, setRows] = useState(() => createRowsTree());
    const [highlightActiveType, setHighlightActiveType] = useState<HighlightActiveType>('row');
    const [selectionMode, setSelectionMode] = useState<CellsSelectionMode>('range-cell');
    const columns = useMemo((): readonly ColumnConfig<TreeRow>[] => [{
      key: 'block',
      name: 'Блок',
      editingCell: {
        editable: r => r.block === BLOCKS[1],
        component: 'select',
        options: {
          type: 'constant',
          options: BLOCKS.map(i => ({
            text: i,
            value: i
          }))
        }
      },
      subRow: {
        keyOfColumnInSubRow: lvl => {
          switch (lvl) {
            case 0:
              return 'block';
            case 1:
              return 'tribe';
            case 2:
              return 'product';
            default:
              return 'block';
          }
        },
        editingCell: {
          component: 'inputString',
          inputProps: {
            placeholder: 'Введите значение'
          }
        },
        isColumnWithArrow: true
      }
    }, {
      key: 'blockActivity',
      name: 'Активность блока',
      editingCell: {
        component: 'inputString'
      },
      renderCell: ({
        row
      }) => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Badge text={row.blockActivity} view={row.blockActivity === 'Активный' ? 'positive' : 'warning'} size="s" />
            </Canvas.Container>,
      copyData: (row: TreeRow) => row.blockActivity ?? '',
      subRow: {
        keyOfColumnInSubRow: 'blockActivity',
        editingCell: {
          component: 'inputString'
        }
      }
    }, {
      key: 'tribe',
      name: 'Трайб',
      editingCell: {
        component: 'select',
        options: {
          type: 'stateInRowContext',
          optionsKeyInRowContext: 'tribeOptions'
        }
      },
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={8}>
              <Canvas.Text color={theme.textDark}>{row.tribe}</Canvas.Text>
            </Canvas.Container>,
      copyData: (row: TreeRow) => row.tribe ?? '',
      subRow: {
        keyOfColumnInSubRow: 'tribe',
        editingCell: {
          component: 'inputString'
        }
      }
    }, {
      key: 'product',
      name: 'Продукт',
      editingCell: {
        component: 'select',
        options: {
          type: 'stateInRowContext',
          optionsKeyInRowContext: 'productOptions'
        }
      },
      subRow: {
        keyOfColumnInSubRow: 'product',
        editingCell: {
          component: 'inputString'
        }
      }
    }, {
      key: 'q1',
      name: 'Q1',
      editingCell: {
        component: 'inputNumber'
      },
      contentFormat: {
        type: 'number',
        decimalSeparator: ',',
        thousandSeparator: ' ',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      },
      subRow: {
        keyOfColumnInSubRow: 'q1',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }, {
      key: 'q2',
      name: 'Q2',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      },
      subRow: {
        keyOfColumnInSubRow: 'q2',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }, {
      key: 'q3',
      name: 'Q3',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      },
      subRow: {
        keyOfColumnInSubRow: 'q3',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }, {
      key: 'q4',
      name: 'Q4',
      contentFormat: 'number',
      editingCell: {
        component: 'inputNumber'
      },
      subRow: {
        keyOfColumnInSubRow: 'q4',
        editingCell: {
          component: 'inputNumber'
        }
      }
    }], []);
    const rowContextValue = useMemo(() => ({
      tribeOptions: TRIBES.map(i => ({
        text: i,
        value: i
      })),
      productOptions: PRODUCTS.map(i => ({
        text: i,
        value: i
      }))
    }), []);
    const savedRowsRef = useRef<null | typeof rows>(null);
    return <div>
        <div style={{
        display: 'flex',
        gap: 12,
        maxWidth: 760,
        marginBottom: 12
      }}>
          <Select label="Режим выделения" value={selectionMode} onChange={value => setSelectionMode(value as CellsSelectionMode)} items={SELECTION_MODE_OPTIONS} />
          <Select label="highlightActiveType (подсветка)" value={highlightActiveType} onChange={value => setHighlightActiveType(value as HighlightActiveType)} items={HIGHLIGHT_ACTIVE_TYPE_OPTIONS} />
        </div>

        <StoryHint>
          <b>Copy:</b> работает всегда (Ctrl+C). <b>Paste/Fill:</b> только в
          режиме редактирования.
          <br />
          <b>Выделение строк:</b> клик/драг по колонке нумерации — строка(и);{' '}
          <b>Ctrl/Cmd+клик</b> по номерам — набор отдельных строк (группа).
          Скопированное (Ctrl+C) можно вставить (Ctrl+V) на выделенные строки.
          <br />
          <b>Выделение колонок:</b> клик по шапке (Ctrl/Shift — мультивыбор),
          copy/paste по колонкам.
          <br />
          <b>Колонки:</b> Блок (select, readonly часть), Активность
          (Canvas.Badge + copyData), Трайб (Canvas.Text + copyData + select),
          Продукт (select), Q1 (число + contentFormat), Q2-Q4 (число).
          <br />
          <b>Debug:</b> логи включены (DevTools → Verbose).
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '700px'
        },
        // Подсветка строки — отдельная визуальная ось (Фаза 2+).
        highlightActiveType,
        // Нумерация строк: клик/драг по ней выделяет строку(и); Ctrl/Meta —
        // накопительный выбор отдельных строк. Copy/Paste работают по строкам.
        rowMarkers: {
          startIndex: 1
        },
        // Режим выделения ячеек: по нему работают copy/paste и рамка.
        // Выделение колонок по клику на шапку (по умолчанию включено).
        cellsSelection: {
          mode: selectionMode,
          enableColumnSelection: true
        },
        rowSize: {
          showInControl: true,
          default: 'big'
        },
        editing: {
          emptyCellPlaceholder: true,
          onEnableEditing(enableEditorMode) {
            savedRowsRef.current = JSON.parse(JSON.stringify(rows));
            enableEditorMode();
          },
          onCancel(disableEditorMode) {
            if (savedRowsRef.current) setRows(savedRowsRef.current);
            disableEditorMode();
          },
          onSave(disableEditorMode) {
            savedRowsRef.current = null;
            disableEditorMode();
          },
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          rowEditable: r => r.block !== BLOCKS[1]
        },
        subRows: {
          getSubRows: row => row?.subRows,
          rowKeyGetter: row => row.id
        },
        resizableColumn: true
      }} columnConfig={columns} rows={rows} rowContextValue={rowContextValue} />
      </div>;
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Перехват onBeforeCopy / onBeforePaste',
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`\${CPF_IMPORTS}

\${CPF_ROWS}

\${CPF_COLUMNS}

<TableCanvas
  tableConfig={{
    cellTransfer: {
      onBeforeCopy: (data, meta) => {
        console.log('copy', data, meta.cells);
        return data;
      },
      onBeforePaste: (data) => (data.length > 5 ? false : data),
    },
    editing: {
      emptyCellPlaceholder: true,
      onRowsChange: setRows,
      rowKeyGetter: (r) => \\\`\\\${r.id}\\\`,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>\`
  }),
  render: () => {
    const [rows, setRows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 90,
      editingCell: {
        component: 'inputNumber'
      }
    }, {
      key: 'task',
      name: 'Title',
      width: 260,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'priority',
      name: 'Priority',
      width: 180,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'issueType',
      name: 'Issue Type',
      width: 180,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'complete',
      name: '% Complete',
      width: 160,
      editingCell: {
        component: 'inputNumber'
      }
    }], []);
    return <div>
        <StoryHint>
          <b>onBeforeCopy:</b> при Ctrl+C в консоль выводятся скопированные
          данные, колонки и rawValue каждой ячейки.
          <br />
          <b>onBeforePaste:</b> при Ctrl+V выводятся вставляемые данные и info о
          target-ячейках. Если вставляется больше 5 строк, вставка блокируется
          (return false).
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '500px'
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        cellTransfer: {
          onBeforeCopy: (data, meta) => {
            console.log('[onBeforeCopy] data:', data);
            console.log('[onBeforeCopy] колонки:', meta.cells[0]?.map(c => c.column.key));
            console.log('[onBeforeCopy] rawValues:', meta.cells.map(row => row.map(c => c.rawValue)));
            return data;
          },
          onBeforePaste: (data, meta) => {
            console.log('[onBeforePaste] data:', data);
            console.log('[onBeforePaste] target:', meta.target);
            console.log('[onBeforePaste] targetCells:', meta.targetCells.map(row => row.map(c => \`\${c.column.key} (\${c.column.editingCell ? 'editable' : 'readonly'})\`)));
            if (data.length > 5) {
              console.warn('[onBeforePaste] Блокировка: больше 5 строк');
              return false;
            }
            return data;
          }
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          defaultEnabled: true
        },
        resizableColumn: true
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'copyData для кастомных ячеек',
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

\${CPF_ROWS}

const columnConfig: ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'task', name: 'Title', width: 240 },
  {
    key: 'priority',
    name: 'Priority',
    width: 220,
    renderCell: ({ row }) => (
      <Canvas.Container direction="row" alignItems="center" padding={8}>
        <Canvas.Badge text={row.priority} size="s" />
      </Canvas.Container>
    ),
    copyData: (row) => row.priority ?? '',
  },
  { key: 'complete', name: '% Complete', width: 140 },
];

<TableCanvas
  tableConfig={{
    editing: {
      emptyCellPlaceholder: true,
      onRowsChange: setRows,
      rowKeyGetter: (r) => \\\`\\\${r.id}\\\`,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>\`
  }),
  render: () => {
    const [rows, setRows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 80,
      editingCell: {
        component: 'inputNumber'
      }
    }, {
      key: 'task',
      name: 'Title',
      width: 240,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'priority',
      name: 'Priority (Badge + copyData)',
      width: 220,
      editingCell: {
        component: 'inputString'
      },
      renderCell: ({
        row
      }) => <Canvas.Container direction="row" alignItems="center" padding={8}>
              <Canvas.Badge text={row.priority} view={row.priority === 'Critical' ? 'negative' : 'default'} size="s" />
            </Canvas.Container>,
      copyData: (row: Row) => row.priority ?? ''
    }, {
      key: 'issueType',
      name: 'Type (Text + copyData)',
      width: 200,
      editingCell: {
        component: 'inputString'
      },
      renderCell: ({
        row,
        theme
      }) => <Canvas.Container padding={8}>
              <Canvas.Text color={theme.textDark}>{row.issueType}</Canvas.Text>
            </Canvas.Container>,
      copyData: (row: Row) => row.issueType ?? ''
    }, {
      key: 'complete',
      name: '% Complete',
      width: 140,
      editingCell: {
        component: 'inputNumber'
      }
    }], []);
    return <div>
        <StoryHint>
          <b>Priority</b> — Canvas.Badge с <code>copyData</code>. <b>Type</b> —
          Canvas.Text с <code>copyData</code>.
          <br />
          Выделите ячейку Priority → Ctrl+C → вставьте в блокнот: скопируется
          текст бейджа (например &quot;Critical&quot;), а не пустая строка.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '400px'
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          defaultEnabled: true
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Валидация типов при вставке',
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`\${CPF_IMPORTS}

\${CPF_ROWS}

const columnConfig: ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'task', name: 'Title', width: 240, editingCell: { component: 'inputString' } },
  {
    key: 'priority',
    name: 'Priority',
    width: 180,
    editingCell: {
      component: 'select',
      options: {
        type: 'constant',
        options: [
          { value: 'Critical', text: 'Critical' },
          { value: 'High', text: 'High' },
          { value: 'Medium', text: 'Medium' },
          { value: 'Low', text: 'Low' },
        ],
      },
    },
  },
  { key: 'complete', name: '% Complete', width: 180, editingCell: { component: 'inputNumber' } },
];

<TableCanvas
  tableConfig={{
    editing: {
      emptyCellPlaceholder: true,
      onRowsChange: setRows,
      rowKeyGetter: (r) => \\\`\\\${r.id}\\\`,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>\`
  }),
  render: () => {
    useEffect(() => {
      (window as unknown as Record<string, boolean>).__TABLE_CANVAS_CLIPBOARD_DEBUG__ = true;
    }, []);
    const [rows, setRows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 80
    }, {
      key: 'task',
      name: 'Title (строка)',
      width: 240,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'priority',
      name: 'Priority (select)',
      width: 180,
      editingCell: {
        component: 'select',
        options: {
          type: 'constant',
          options: [{
            value: 'Critical',
            text: 'Critical'
          }, {
            value: 'High',
            text: 'High'
          }, {
            value: 'Medium',
            text: 'Medium'
          }, {
            value: 'Low',
            text: 'Low'
          }]
        }
      }
    }, {
      key: 'complete',
      name: '% Complete (число)',
      width: 180,
      editingCell: {
        component: 'inputNumber'
      },
      contentFormat: {
        type: 'number',
        decimalSeparator: ',',
        thousandSeparator: ' '
      }
    }], []);
    return <div>
        <StoryHint>
          <b>Priority</b> — select (Critical / High / Medium / Low). Вставка
          &quot;Unknown&quot; пропустится.
          <br />
          <b>% Complete</b> — число. Вставка &quot;hello&quot; пропустится.
          <br />
          <b>Title</b> — строка, принимает всё.
          <br />
          Debug логи включены — смотрите{' '}
          <code>[TableCanvas/paste] skipped by validation</code> в консоли.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '400px'
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          defaultEnabled: true
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Fill Handle — доступ к source row (onBeforeFill)',
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`\${CPF_IMPORTS}

\${CPF_ROWS}

\${CPF_COLUMNS}

<TableCanvas
  tableConfig={{
    cellTransfer: {
      fillHandle: true,
      onBeforeFill: (data, meta) => {
        console.log('source row', meta.sourceCells[0]?.[0]?.row);
        return data;
      },
    },
    editing: {
      emptyCellPlaceholder: true,
      rowKeyGetter: (r) => \\\`\\\${r.id}\\\`,
      onRowsChange: (newRows, { indexes, column, type, fillMeta }) => {
        if (type === 'fill' && fillMeta && column.key === 'complete') {
          const sourceRow = fillMeta.sourceCells[0]?.[0]?.row;
          if (sourceRow) {
            setRows(
              newRows.map((row, i) =>
                indexes.includes(i)
                  ? { ...row, priority: sourceRow.priority }
                  : row,
              ),
            );
            return;
          }
        }
        setRows(newRows);
      },
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>\`
  }),
  render: () => {
    const [rows, setRows] = useState(createRows);
    const savedRowsRef = useRef<Row[] | null>(null);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 80,
      editingCell: {
        component: 'inputNumber'
      }
    }, {
      key: 'task',
      name: 'Title',
      width: 260,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'priority',
      name: 'Priority',
      width: 180,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'issueType',
      name: 'Issue Type',
      width: 180,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'complete',
      name: '% Complete',
      width: 160,
      editingCell: {
        component: 'inputNumber'
      }
    }], []);
    return <div>
        <StoryHint>
          Выделите ячейку в колонке <b>% Complete</b> и перетащите fill handle
          вниз.
          <br />
          <b>onRowsChange</b> получает <code>type: &apos;fill&apos;</code> и{' '}
          <code>fillMeta</code> с source row, что позволяет дополнительно
          скопировать <b>priority</b> из исходной строки.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '500px'
        },
        highlightActiveType: 'range-cell',
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        cellTransfer: {
          fillHandle: true,
          onBeforeFill: (data, meta) => {
            console.log('[onBeforeFill] source row:', meta.sourceCells[0]?.[0]?.row);
            console.log('[onBeforeFill] data:', data);
            return data;
          }
        },
        editing: {
          emptyCellPlaceholder: true,
          onEnableEditing(enableEditorMode) {
            savedRowsRef.current = JSON.parse(JSON.stringify(rows));
            enableEditorMode();
          },
          onCancel(disableEditorMode) {
            if (savedRowsRef.current) {
              setRows(savedRowsRef.current);
              savedRowsRef.current = null;
            }
            disableEditorMode();
          },
          onRowsChange: (newRows, {
            indexes,
            column,
            type,
            fillMeta
          }) => {
            if (type === 'fill' && fillMeta && column.key === 'complete') {
              const sourceRow = fillMeta.sourceCells[0]?.[0]?.row as Row | undefined;
              if (sourceRow) {
                const updated = newRows.map((row, i) => indexes.includes(i) ? {
                  ...row,
                  priority: sourceRow.priority
                } : row);
                setRows(updated);
                return;
              }
            }
            setRows(newRows);
          },
          rowKeyGetter: r => \`\${r.id}\`,
          defaultEnabled: false
        },
        resizableColumn: true
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Кастомные хоткеи',
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`\${CPF_IMPORTS}

\${CPF_ROWS}

\${CPF_COLUMNS}

<TableCanvas
  tableConfig={{
    cellTransfer: {
      hotkeys: {
        copy: { code: 'KeyC', ctrl: true, alt: true },
        paste: { code: 'KeyV', ctrl: true, alt: true },
      },
    },
    editing: {
      emptyCellPlaceholder: true,
      onRowsChange: setRows,
      rowKeyGetter: (r) => \\\`\\\${r.id}\\\`,
      defaultEnabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>\`
  }),
  render: () => {
    const [rows, setRows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(() => [{
      key: 'id',
      name: 'ID',
      width: 80,
      editingCell: {
        component: 'inputNumber'
      }
    }, {
      key: 'task',
      name: 'Title',
      width: 260,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'priority',
      name: 'Priority',
      width: 180,
      editingCell: {
        component: 'inputString'
      }
    }, {
      key: 'complete',
      name: '% Complete',
      width: 160,
      editingCell: {
        component: 'inputNumber'
      }
    }], []);
    return <div>
        <StoryHint>
          Copy: <b>Ctrl+Alt+C</b>. Paste: <b>Ctrl+Alt+V</b>.
          <br />
          Обычные Ctrl+C / Ctrl+V для этой таблицы не работают — хук блокирует
          дефолт, когда задан кастомный хоткей.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '400px'
        },
        rowSize: {
          default: 'medium',
          showInControl: true
        },
        cellTransfer: {
          hotkeys: {
            copy: {
              code: 'KeyC',
              ctrl: true,
              alt: true
            },
            paste: {
              code: 'KeyV',
              ctrl: true,
              alt: true
            }
          }
        },
        editing: {
          emptyCellPlaceholder: true,
          onRowsChange: setRows,
          rowKeyGetter: r => \`\${r.id}\`,
          defaultEnabled: true
        }
      }} columnConfig={columnConfig} rows={rows} />
      </div>;
  }
}`,...I.parameters?.docs?.source}}}})))()}export{R as n,S as t};