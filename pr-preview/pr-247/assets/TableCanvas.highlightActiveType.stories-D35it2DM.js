import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{_r as o,gr as s}from"./@salutejs/sdds-finai-OgonjryJ.js";import{n as c,t as l}from"./Select-BYFnDhGc.js";import{n as u,t as d}from"./storySourceDoc-CZAtbknf.js";import{n as f,t as p}from"./DocStoryTemplate-nSBAJr5N.js";import{i as m,r as h}from"./TableCanvas-B9a5M1il.js";import{n as g,t as _}from"./StoryHint-DH_h-Xvr.js";var v=t({HighlightActiveRowControlled:()=>A,HighlightActiveTypePlayground:()=>k,__namedExportsOrder:()=>j,default:()=>x}),y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{i(),f(),g(),d(),o(),c(),m(),y=n(),b=r(),x={title:`Локальные компоненты/TableCanvas/HighlightActiveType`,parameters:{docs:{page:p}},tags:[`!autodocs`]},S=[`row`,`disabled`],C=[`range-cell`,`multi-range-cell`,`cell`,`disabled`],w=[`big`,`medium`,`small`],T={big:48,medium:32,small:24},E=[{key:`id`,name:`ID`,width:90},{key:`task`,name:`Title`,width:260},{key:`priority`,name:`Priority`,width:180},{key:`issueType`,name:`Issue Type`,width:180},{key:`complete`,name:`% Complete`,width:160}],D=e=>e.id+e.issueType,O=`
import {
  type ColumnConfig,
  type HighlightActiveType,
  type CellsSelectionMode,
  type SIZE_GLIDE_INSTANCE as RowSize,
  TableCanvas,
} from '@daisforge/ui/components/TableCanvas';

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
const ROW_SIZE_OPTIONS: readonly RowSize[] = ['big', 'medium', 'small'];
const ROW_MARKER_WIDTH_BY_SIZE: Record<RowSize, number> = {
  big: 48,
  medium: 32,
  small: 24,
};
const COLUMN_CONFIG: readonly ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 90 },
  { key: 'task', name: 'Title', width: 260 },
  { key: 'priority', name: 'Priority', width: 180 },
  { key: 'issueType', name: 'Issue Type', width: 180 },
  { key: 'complete', name: '% Complete', width: 160 },
];
const getRowSelectionKey = (row: Row) => row.id + row.issueType;

`,k={...u({preCode:O,previewSource:`shown`}),render:()=>{let[e,t]=(0,y.useState)(`row`),[n,r]=(0,y.useState)(`range-cell`),[i,o]=(0,y.useState)(`medium`),[s]=(0,y.useState)(a),c=(0,y.useState)(()=>new Set(s.filter(e=>[3,5].includes(Number(e.id))).map(D))),u=(0,y.useMemo)(()=>E,[]);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{style:{display:`grid`,gap:12,maxWidth:420,marginBottom:16},children:[(0,b.jsxs)(`div`,{children:[`cellsSelection.mode (режим выделения)`,(0,b.jsx)(l,{value:n,onChange:e=>r(e),items:C.map(e=>({label:e,value:e}))})]}),(0,b.jsxs)(`div`,{children:[`highlightActiveType (подсветка строки)`,(0,b.jsx)(l,{value:e,onChange:e=>t(e),items:S.map(e=>({label:e,value:e}))})]}),(0,b.jsxs)(`div`,{children:[`Размер строки`,(0,b.jsx)(l,{value:i,onChange:e=>o(e),items:w.map(e=>({label:e,value:e}))})]})]}),(0,b.jsx)(h,{tableConfig:{containerStyle:{height:`700px`,maxWidth:980},rowSize:{default:i,showInControl:!1},cellsSelection:{mode:n},highlightActiveType:e,rowMarkers:{startIndex:1,width:T[i]},selecting:{state:c,rowKeyGetter:D}},columnConfig:u,rows:s},[e,n,i,`row-markers`,`summary-checkbox`].join(`-`))]})}},A={name:`Контролируемая подсветка строки (controlled)`,...u({preCode:O,previewSource:`shown`}),render:()=>{let[e]=(0,y.useState)(a),t=(0,y.useMemo)(()=>E,[]),n=(0,y.useState)(void 0),[r,i]=n;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`,marginBottom:12},children:[(0,b.jsx)(s,{onClick:()=>i(2),children:`Подсветить строку №3`}),(0,b.jsx)(s,{onClick:()=>i(void 0),children:`Сбросить подсветку строки`})]}),(0,b.jsxs)(_,{children:[`Подсветка активной строки — `,(0,b.jsx)(`b`,{children:`controlled`}),` через`,` `,(0,b.jsx)(`code`,{children:`tableConfig.highlightActiveRow.state`}),`. Кнопки задают/сбрасывают внешний стейт; клик по строке тоже обновляет его. Подсвеченная строка: `,(0,b.jsx)(`b`,{children:r??`—`}),`.`]}),(0,b.jsx)(h,{tableConfig:{containerStyle:{height:`600px`},highlightActiveType:`row`,rowMarkers:{startIndex:1},highlightActiveRow:{state:n}},columnConfig:t,rows:e})]})}},j=[`HighlightActiveTypePlayground`,`HighlightActiveRowControlled`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [highlightActiveType, setHighlightActiveType] = useState<HighlightActiveType>('row');
    const [selectionMode, setSelectionMode] = useState<CellsSelectionMode>('range-cell');
    const [rowSize, setRowSize] = useState<RowSize>('medium');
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
            cellsSelection.mode (режим выделения)
            <Select value={selectionMode} onChange={value => setSelectionMode(value as CellsSelectionMode)} items={SELECTION_MODE_OPTIONS.map(item => ({
            label: item,
            value: item
          }))} />
          </div>

          <div>
            highlightActiveType (подсветка строки)
            <Select value={highlightActiveType} onChange={value => setHighlightActiveType(value as HighlightActiveType)} items={HIGHLIGHT_ACTIVE_TYPE_OPTIONS.map(item => ({
            label: item,
            value: item
          }))} />
          </div>

          <div>
            Размер строки
            <Select value={rowSize} onChange={value => setRowSize(value as RowSize)} items={ROW_SIZE_OPTIONS.map(item => ({
            label: item,
            value: item
          }))} />
          </div>
        </div>

        <TableCanvas key={[highlightActiveType, selectionMode, rowSize, 'row-markers', 'summary-checkbox'].join('-')} tableConfig={{
        containerStyle: {
          height: '700px',
          maxWidth: 980
        },
        rowSize: {
          default: rowSize,
          showInControl: false
        },
        cellsSelection: {
          mode: selectionMode
        },
        highlightActiveType,
        rowMarkers: {
          startIndex: 1,
          width: ROW_MARKER_WIDTH_BY_SIZE[rowSize]
        },
        selecting: {
          state: selectingStateAndSetter,
          rowKeyGetter: getRowSelectionKey
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...k.parameters?.docs?.source},description:{story:`Playground: highlightActiveType (подсветка строки 'row'/'disabled') и
cellsSelection.mode (режим выделения ячеек) — независимые оси. Подсветка строки
«залипает» на кликнутой строке и темнеет, если строка выбрана чекбоксом.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Контролируемая подсветка строки (controlled)',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const [rows] = useState(createRows);
    const columnConfig = useMemo<readonly ColumnConfig<TableRow>[]>(() => COLUMN_CONFIG, []);
    const highlightActiveRowState = useState<number | undefined>(undefined);
    const [highlightActiveRow, setHighlightActiveRow] = highlightActiveRowState;
    return <>
        <div style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        marginBottom: 12
      }}>
          <Button onClick={() => setHighlightActiveRow(2)}>
            Подсветить строку №3
          </Button>
          <Button onClick={() => setHighlightActiveRow(undefined)}>
            Сбросить подсветку строки
          </Button>
        </div>

        <StoryHint>
          Подсветка активной строки — <b>controlled</b> через{' '}
          <code>tableConfig.highlightActiveRow.state</code>. Кнопки
          задают/сбрасывают внешний стейт; клик по строке тоже обновляет его.
          Подсвеченная строка: <b>{highlightActiveRow ?? '—'}</b>.
        </StoryHint>

        <TableCanvas tableConfig={{
        containerStyle: {
          height: '600px'
        },
        highlightActiveType: 'row',
        rowMarkers: {
          startIndex: 1
        },
        highlightActiveRow: {
          state: highlightActiveRowState
        }
      }} columnConfig={columnConfig} rows={rows} />
      </>;
  }
}`,...A.parameters?.docs?.source},description:{story:`Подсветкой активной строки можно управлять снаружи (controlled) через
state-кортеж \`tableConfig.highlightActiveRow.state\` ([value, setter]).
Значение — индекс строки (0-based) или undefined (нет подсветки).`,...A.parameters?.docs?.description}}}})))()}export{M as n,v as t};