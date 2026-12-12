import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{Gn as o,Kn as s,_r as c,gr as l}from"./@salutejs/sdds-finai-B7HUWEJx.js";import{n as u,t as d}from"./Select-DTBZU3BM.js";import{c as f,o as p}from"./@daisforge/glide-data-grid-BxK0JLFU.js";import{n as m,t as h}from"./storySourceDoc-CZAtbknf.js";import{n as g,t as _}from"./DocStoryTemplate-BI8KhQtl.js";import{i as v,r as y}from"./TableCanvas-IyVGEyje.js";import{n as b,t as x}from"./StoryHint-DH_h-Xvr.js";var S=t({Controlled:()=>j,EnableToggles:()=>P,MultiRangeSelect:()=>M,OutlineEachRange:()=>N,SelectionModes:()=>A,__namedExportsOrder:()=>F,default:()=>T}),C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),g(),b(),h(),c(),s(),u(),f(),v(),C=n(),w=r(),T={title:`Локальные компоненты/TableCanvas/CellsSelection`,tags:[`!autodocs`],parameters:{docs:{page:_}}},E=[{label:`range-cell`,value:`range-cell`},{label:`multi-range-cell`,value:`multi-range-cell`},{label:`cell`,value:`cell`},{label:`disabled`,value:`disabled`}],D={current:void 0,rows:p.empty(),columns:p.empty()},O=[{key:`id`,name:`ID`,width:90},{key:`task`,name:`Title`,width:260},{key:`priority`,name:`Priority`,width:180},{key:`issueType`,name:`Issue Type`,width:180},{key:`complete`,name:`% Complete`,width:160}],k=`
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

`,A={name:`Режимы выделения (cellsSelection.mode)`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),[t,n]=(0,C.useState)(`range-cell`),r=(0,C.useMemo)(()=>O,[]);return(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`div`,{style:{maxWidth:320,marginBottom:12},children:(0,w.jsx)(d,{label:`Режим выделения`,value:t,onChange:e=>n(e),items:E})}),(0,w.jsxs)(x,{children:[(0,w.jsx)(`b`,{children:`range-cell`}),` — тянем мышкой диапазон ячеек.`,` `,(0,w.jsx)(`b`,{children:`multi-range-cell`}),` — то же + Ctrl/Cmd копит несколько диапазонов.`,` `,(0,w.jsx)(`b`,{children:`cell`}),` — одиночная ячейка. `,(0,w.jsx)(`b`,{children:`disabled`}),` — выделение ячеек отключено.`,(0,w.jsx)(`br`,{}),`Клик/драг по колонке нумерации → выделение строки (Ctrl — группа). Клик по шапке → выделение колонки (Shift — диапазон, Ctrl — несмежно). Copy/Paste (Ctrl+C/V) работают по выделению.`]}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:t},rowMarkers:{startIndex:1},editing:{onRowsChange:()=>void 0,rowKeyGetter:e=>`${e.id}`,defaultEnabled:!0}},columnConfig:r,rows:e})]})}},j={name:`Контролируемое выделение извне (controlled)`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),t=(0,C.useMemo)(()=>O,[]),n=(0,C.useState)(D),[r,i]=n,o=r.current?`x=${r.current.range.x} y=${r.current.range.y} w=${r.current.range.width} h=${r.current.range.height}`:`нет выделения`;return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`,marginBottom:12},children:[(0,w.jsx)(l,{onClick:()=>i(D),children:`Сбросить выделение`}),(0,w.jsx)(l,{onClick:()=>i({current:{cell:[1,0],range:{x:1,y:0,width:2,height:3},rangeStack:[]},rows:p.empty(),columns:p.empty()}),children:`Выделить Title:Priority (строки 1–3)`})]}),(0,w.jsxs)(x,{children:[`Выделение — `,(0,w.jsx)(`b`,{children:`controlled`}),` через`,` `,(0,w.jsx)(`code`,{children:`tableConfig.cellsSelection.state`}),` ([value, setter]). Кнопки задают/сбрасывают внешний стейт, таблица реагирует. Контролируется нативная ось (ячейки/диапазон/смежные строки и колонки); несмежный Ctrl-выбор — внутренний.`,(0,w.jsx)(`br`,{}),`Текущее выделение: `,(0,w.jsx)(`b`,{children:o}),`.`]}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:`range-cell`,state:n},rowMarkers:{startIndex:1}},columnConfig:t,rows:e})]})}},M={name:`Мультивыбор диапазонов (multi-range-cell)`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),t=(0,C.useMemo)(()=>O,[]),[n,r]=(0,C.useState)(null);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(x,{children:[(0,w.jsx)(`b`,{children:`multi-range-cell`}),`: тяни мышкой диапазон, затем `,(0,w.jsx)(`b`,{children:`Ctrl/Cmd`}),` + клик/драг — докидывай ещё диапазоны. По умолчанию каждый диапазон выделен заливкой и рамкой.`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Copy (Ctrl+C):`}),` работает, если разрозненный выбор в пределах`,` `,(0,w.jsx)(`b`,{children:`одной колонки`}),` или `,(0,w.jsx)(`b`,{children:`одной строки`}),` — промежутки схлопываются (значения копируются подряд), либо если куски складываются в сплошной прямоугольник. Разброс сразу по строкам и колонкам не копируется — в`,` `,(0,w.jsx)(`b`,{children:`notifications`}),` уходит ошибка (плашка ниже).`,(0,w.jsx)(`br`,{}),(0,w.jsx)(`b`,{children:`Paste`}),` со схлопыванием промежутков — в режиме редактирования, см. `,(0,w.jsx)(`b`,{children:`Copy-Paste-Fill`}),`.`]}),n&&(0,w.jsxs)(`p`,{style:{fontSize:13,marginBottom:8,padding:`6px 10px`,borderRadius:6,background:`#fdecec`,color:`#a33`},children:[`notifications: `,n]}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:`multi-range-cell`},rowMarkers:{startIndex:1},notifications:{onNotification:e=>r(`[${e.type}/${e.level}] ${e.message} (${e.code})`)}},columnConfig:t,rows:e})]})}},N={name:`Рамка у каждого Ctrl-диапазона (outlineEachRange)`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),t=(0,C.useMemo)(()=>O,[]),[n,r]=(0,C.useState)(!0);return(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`div`,{style:{marginBottom:12},children:(0,w.jsx)(o,{checked:n,onChange:e=>r(e.target.checked),label:(0,w.jsx)(`div`,{children:`cellsSelection.outlineEachRange`})})}),(0,w.jsxs)(x,{children:[`Выдели диапазон, затем с `,(0,w.jsx)(`b`,{children:`Ctrl/Cmd`}),` добавь ещё несколько. По умолчанию рамка есть у каждого диапазона. Сними флажок, чтобы рамка осталась только у последнего, а остальные были видны по заливке.`,(0,w.jsx)(`br`,{}),`Протяни новый диапазон поверх старого: поглощённый диапазон рамку не получает. У соседних диапазонов на стыке видна общая линия.`]}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:`multi-range-cell`,outlineEachRange:n},rowMarkers:{startIndex:1}},columnConfig:t,rows:e})]})}},P={name:`Включение/выключение колонок и строк`,...m({preCode:k,previewSource:`shown`}),render:()=>{let[e]=(0,C.useState)(a),t=(0,C.useMemo)(()=>O,[]),[n,r]=(0,C.useState)(!0),[i,s]=(0,C.useState)(!0);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`div`,{style:{display:`flex`,gap:20,marginBottom:12},children:[(0,w.jsx)(o,{checked:n,onChange:e=>r(e.target.checked),label:(0,w.jsx)(`div`,{children:`enableColumnSelection`})}),(0,w.jsx)(o,{checked:i,onChange:e=>s(e.target.checked),label:(0,w.jsx)(`div`,{children:`enableRowSelection`})})]}),(0,w.jsx)(x,{children:`Сними галочку — клик по шапке (колонки) или по колонке нумерации (строки) перестанет выделять. Выделение ячеек мышью при этом продолжает работать.`}),(0,w.jsx)(y,{tableConfig:{containerStyle:{height:`600px`},cellsSelection:{mode:`range-cell`,enableColumnSelection:n,enableRowSelection:i},rowMarkers:{startIndex:1}},columnConfig:t,rows:e})]})}},F=[`SelectionModes`,`Controlled`,`MultiRangeSelect`,`OutlineEachRange`,`EnableToggles`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}}})))()}export{I as n,S as t};