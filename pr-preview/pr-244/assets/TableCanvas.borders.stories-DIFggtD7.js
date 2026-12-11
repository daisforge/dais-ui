import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{f as i,o as a}from"./tableData-DMob1pHF.js";import{n as o,t as s}from"./storySourceDoc-CZAtbknf.js";import{n as c,t as l}from"./DocStoryTemplate-jq7UUnuZ.js";import{i as u,n as d,r as f,t as p}from"./TableCanvas-D5C4DJZ9.js";var m=t({HideColumnBorder:()=>P,MillionRows:()=>B,NoHorizontalLines:()=>I,NoVerticalLines:()=>M,PerCellBorders:()=>R,SubRowsWithoutInnerLines:()=>z,SummaryVerticalBorders:()=>W,WithMergedCells:()=>H,__namedExportsOrder:()=>G,default:()=>b});function h(e){let t=Array(e);for(let n=0;n<e;n+=1)t[n]={id:n+1,task:`Task ${n+1}`,priority:T[n%4]??``,issueType:E[Math.floor(n/4)%4]??``,complete:n*37%101,developer:``,done:!1,inspiredDay:0,tr:``,loremIpsum:``};return t}function g(e){if(e<=w.length)return[...w];let t=[];for(let n=w.length;n<e;n+=1)t.push({key:`m${n}`,name:`M${n-w.length+1}`,width:90,renderCell:({row:e})=>(0,y.jsx)(p.Text,{children:String(Number(e.id)*(n+1)%1e3)})});return[...w,...t]}function _(){let e=[`Север`,`Юг`,`Запад`],t=[`Продажи`,`Развитие`],n=[],r=1;return e.forEach(e=>{for(let i=0;i<4;i+=1)n.push({id:r,region:e,team:`Команда ${i+1}`,dept:t[Math.floor(i/2)%2]??``,metric:r*29%101,status:r%2?`OK`:`Warn`}),r+=1}),n}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{i(),c(),s(),d(),u(),v=n(),y=r(),b={title:`Локальные компоненты/TableCanvas/Borders`,tags:[`!autodocs`],parameters:{docs:{page:l}}},x=`import { ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';`,S=`const COLS: ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 120 },
  { key: 'task', name: 'Title', width: 160 },
  { key: 'priority', name: 'Priority', width: 140 },
  { key: 'issueType', name: 'Issue Type', width: 140 },
  { key: 'complete', name: '% Complete', width: 140 },
];`,C=`const BOTTOM_ON = { bottom: true } as const;`,w=[{key:`id`,name:`ID`,width:120},{key:`task`,name:`Title`,width:160},{key:`priority`,name:`Priority`,width:140},{key:`issueType`,name:`Issue Type`,width:140},{key:`complete`,name:`% Complete`,width:140}],T=[`Critical`,`High`,`Medium`,`Low`],E=[`Bug`,`Improvement`,`Epic`,`Story`],D={bottom:!0},O={top:!0,right:!0,bottom:!0,left:!0},k={left:!0,right:!0},A={left:!0,right:!0,bottom:!0},j=`${x}

${S}

<TableCanvas
  tableConfig={{ borders: { vertical: false } }}
  columnConfig={COLS}
  rows={rows}
/>`,M={...o({previewSource:`shown`,code:j}),render:()=>{let[e]=(0,v.useState)(a);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:360},rowMarkers:{startIndex:1},borders:{vertical:!1}},columnConfig:w,rows:e})}},N=`import { useMemo } from 'react';
${x}

${S}

const columnsWithoutRightBorder = useMemo(
  () => new Set(['priority', 'issueType']),
  [],
);

<TableCanvas
  tableConfig={{
    borders: {
      getVerticalBorder: ({ columnKey }) =>
        columnsWithoutRightBorder.has(columnKey) ? false : undefined,
    },
  }}
  columnConfig={COLS}
  rows={rows}
/>`,P={...o({previewSource:`shown`,code:N}),render:()=>{let[e]=(0,v.useState)(a),t=(0,v.useMemo)(()=>new Set([`priority`,`issueType`]),[]);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:360},rowMarkers:{startIndex:1},borders:{getVerticalBorder:({columnKey:e})=>!t.has(e)&&void 0}},columnConfig:w,rows:e})}},F=`${x}

${S}

<TableCanvas
  tableConfig={{ borders: { horizontal: false } }}
  columnConfig={COLS}
  rows={rows}
/>`,I={...o({previewSource:`shown`,code:F}),render:()=>{let[e]=(0,v.useState)(a);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:360},rowMarkers:{startIndex:1},borders:{horizontal:!1}},columnConfig:w,rows:e})}},L=`${x}

${S}

${C}

<TableCanvas
  tableConfig={{
    borders: {
      horizontal: false,
      getCellBorder: ({ columnKey, row }) =>
        columnKey === 'complete' && row.complete >= 50 ? BOTTOM_ON : undefined,
    },
  }}
  columnConfig={COLS}
  rows={rows}
/>`,R={...o({previewSource:`shown`,code:L}),render:()=>{let[e]=(0,v.useState)(a);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:360},rowMarkers:{startIndex:1},borders:{horizontal:!1,getCellBorder:({columnKey:e,row:t})=>e===`complete`&&t.complete>=50?D:void 0}},columnConfig:w,rows:e})}},z={...o({previewSource:`shown`,code:`${x}

const COLS: ColumnConfig<Row>[] = [
  {
    key: 'task',
    name: 'Title',
    width: 220,
    subRow: { keyOfColumnInSubRow: 'task', isColumnWithArrow: true },
  },
  { key: 'priority', name: 'Priority', width: 140 },
  { key: 'issueType', name: 'Issue Type', width: 140 },
  { key: 'complete', name: '% Complete', width: 140 },
];

<TableCanvas
  tableConfig={{
    subRows: {
      getSubRows: (row) => row.subRows,
      rowKeyGetter: (row) => row.id,
    },
    borders: {
      vertical: false,
      getHorizontalBorder: ({ treeLvl }) => (treeLvl > 0 ? false : undefined),
    },
  }}
  columnConfig={COLS}
  rows={rows}
/>`}),render:()=>{let[e]=(0,v.useState)(a);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:420},rowMarkers:{startIndex:1},subRows:{getSubRows:e=>e.subRows,rowKeyGetter:e=>e.id},borders:{vertical:!1,getHorizontalBorder:({treeLvl:e})=>e>0?!1:void 0}},columnConfig:[{key:`task`,name:`Title`,width:220,subRow:{keyOfColumnInSubRow:`task`,isColumnWithArrow:!0}},{key:`priority`,name:`Priority`,width:140},{key:`issueType`,name:`Issue Type`,width:140},{key:`complete`,name:`% Complete`,width:140}],rows:e})}},B={...o({previewSource:`shown`,code:`${x}

${C}

<TableCanvas
  tableConfig={{
    borders: {
      horizontal: false,
      getCellBorder: ({ columnKey, row, rowIndex }) => {
        if (rowIndex % 10 === 9) return BOTTOM_ON;
        if (columnKey !== 'complete') return undefined;
        return row.complete >= 50 ? BOTTOM_ON : undefined;
      },
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>`}),parameters:{docs:{disable:!0}},argTypes:{rowsCount:{name:`Строк`,control:`select`,options:[1e5,5e5,1e6]},colsCount:{name:`Колонок`,control:`select`,options:[5,100,500,1e3]},perCell:{name:`Рамки ячеек (getCellBorder)`,control:`boolean`}},args:{rowsCount:1e5,colsCount:100,perCell:!0},render:({rowsCount:e,colsCount:t,perCell:n})=>{let r=(0,v.useMemo)(()=>h(e),[e]),i=(0,v.useMemo)(()=>g(t),[t]);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:480},rowMarkers:{startIndex:1},borders:n?{horizontal:!1,getCellBorder:({columnKey:e,row:t,rowIndex:n})=>{if(n%10==9)return D;if(e===`complete`)return t.complete>=50?D:void 0}}:{vertical:!1}},columnConfig:i,rows:r})}},V=[{key:`region`,name:`Регион (merged, у нумерации)`,width:200},{key:`team`,name:`Команда`,width:150},{key:`dept`,name:`Отдел (merged, средний)`,width:190},{key:`metric`,name:`Метрика`,width:120},{key:`status`,name:`Статус`,width:120}],H={...o({previewSource:`shown`,code:`${x}

const MERGE_COLS: ColumnConfig<MergeRow>[] = [
  { key: 'region', name: 'Регион', width: 200 },
  { key: 'team', name: 'Команда', width: 150 },
  { key: 'dept', name: 'Отдел', width: 190 },
  { key: 'metric', name: 'Метрика', width: 120 },
  { key: 'status', name: 'Статус', width: 120 },
];

const FRAME_ON = { top: true, right: true, bottom: true, left: true } as const;
const SIDES_ON = { left: true, right: true } as const;
const SIDES_WITH_BOTTOM = { left: true, right: true, bottom: true } as const;

<TableCanvas
  tableConfig={{
    mergeCells: { mergeByCellValues: ['region', 'dept'] },
    hoverEffects: { row: true },
    cellsSelection: { mode: 'range-cell' },
    borders: {
      vertical: false,
      horizontal: false,
      getCellBorder: ({ columnKey, row }) => {
        if (columnKey === 'region' || columnKey === 'dept') return FRAME_ON;
        if (columnKey === 'metric')
          return row.metric >= 50 ? SIDES_WITH_BOTTOM : SIDES_ON;
        if (columnKey === 'status') return SIDES_ON;
        return undefined;
      },
    },
  }}
  columnConfig={MERGE_COLS}
  rows={rows}
/>`}),render:()=>{let[e]=(0,v.useState)(_);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:420},rowMarkers:{startIndex:1},mergeCells:{mergeByCellValues:[`region`,`dept`]},hoverEffects:{row:!0},cellsSelection:{mode:`range-cell`},borders:{vertical:!1,horizontal:!1,getCellBorder:({columnKey:e,row:t})=>{if(e===`region`||e===`dept`)return O;if(e===`metric`)return t.metric>=50?A:k;if(e===`status`)return k}}},columnConfig:V,rows:e})}},U=[{key:`id`,name:`ID`,width:120,renderSummaryCell:({theme:e})=>(0,y.jsx)(p.Container,{padding:{left:e.cellHorizontalPadding,right:e.cellHorizontalPadding},alignItems:`center`,children:(0,y.jsx)(p.Text,{font:e.baseFontStyle,children:`Итого`})})},{key:`task`,name:`Title`,width:200},{key:`priority`,name:`Priority`,width:140},{key:`complete`,name:`% Complete`,width:160,renderSummaryCell:({row:e,theme:t})=>(0,y.jsx)(p.Container,{padding:{left:t.cellHorizontalPadding,right:t.cellHorizontalPadding},alignItems:`center`,children:(0,y.jsx)(p.Text,{font:t.baseFontStyle,children:`Среднее: ${e}%`})})}],W={...o({previewSource:`shown`,code:`import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const SUMMARY_COLS: ColumnConfig<Row, number>[] = [
  {
    key: 'id',
    name: 'ID',
    width: 120,
    renderSummaryCell: ({ theme }) => (
      <Canvas.Text font={theme.baseFontStyle}>Итого</Canvas.Text>
    ),
  },
  { key: 'task', name: 'Title', width: 200 },
  { key: 'priority', name: 'Priority', width: 140 },
  {
    key: 'complete',
    name: '% Complete',
    width: 160,
    renderSummaryCell: ({ row: avg, theme }) => (
      <Canvas.Text font={theme.baseFontStyle}>{\`Среднее: \${avg}%\`}</Canvas.Text>
    ),
  },
];

<TableCanvas
  tableConfig={{
    summaryRows: { showDefault: true, showInControl: false },
    borders: {
      getVerticalBorder: ({ columnKey }) =>
        columnKey === 'priority' ? false : undefined,
    },
  }}
  columnConfig={SUMMARY_COLS}
  rows={rows}
  bottomSummaryRows={[avgComplete]}
/>`}),render:()=>{let[e]=(0,v.useState)(a),t=(0,v.useMemo)(()=>Math.round(e.reduce((e,t)=>e+t.complete,0)/e.length),[e]);return(0,y.jsx)(f,{tableConfig:{containerStyle:{height:420},rowMarkers:{startIndex:1},summaryRows:{showDefault:!0,showInControl:!1},borders:{getVerticalBorder:({columnKey:e})=>e!==`priority`&&void 0}},columnConfig:U,rows:e,bottomSummaryRows:[t]})}},G=[`NoVerticalLines`,`HideColumnBorder`,`NoHorizontalLines`,`PerCellBorders`,`SubRowsWithoutInnerLines`,`MillionRows`,`WithMergedCells`,`SummaryVerticalBorders`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'shown',
    code: noVerticalLinesCode
  }),
  render: () => {
    const [rows] = useState(createRows);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 360
      },
      rowMarkers: {
        startIndex: 1
      },
      borders: {
        vertical: false
      }
    }} columnConfig={COLS} rows={rows} />;
  }
}`,...M.parameters?.docs?.source},description:{story:`Выключены все вертикальные линии, остаются только горизонтальные.
Самый частый случай: убрать разделители колонок.`,...M.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'shown',
    code: hideColumnBorderCode
  }),
  render: () => {
    const [rows] = useState(createRows);
    // Набор считаем один раз (useMemo), а не на каждый вызов колбэка.
    const columnsWithoutRightBorder = useMemo(() => new Set(['priority', 'issueType']), []);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 360
      },
      rowMarkers: {
        startIndex: 1
      },
      borders: {
        getVerticalBorder: ({
          columnKey
        }) => columnsWithoutRightBorder.has(columnKey) ? false : undefined
      }
    }} columnConfig={COLS} rows={rows} />;
  }
}`,...P.parameters?.docs?.source},description:{story:`Точечно: у колонок Priority и Issue Type убран разделитель справа
(borders.getVerticalBorder), остальные линии на месте.

Best practice: набор колонок готовим заранее в Set и в колбэке делаем быстрый
has(). getVerticalBorder зовётся на каждую видимую колонку при перерисовке,
поэтому такая проверка остаётся дешёвой и не растёт с числом колонок.`,...P.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'shown',
    code: noHorizontalLinesCode
  }),
  render: () => {
    const [rows] = useState(createRows);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 360
      },
      rowMarkers: {
        startIndex: 1
      },
      borders: {
        horizontal: false
      }
    }} columnConfig={COLS} rows={rows} />;
  }
}`,...I.parameters?.docs?.source},description:{story:`Выключены все горизонтальные линии тела.`,...I.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'shown',
    code: perCellBordersCode
  }),
  render: () => {
    const [rows] = useState(createRows);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 360
      },
      rowMarkers: {
        startIndex: 1
      },
      borders: {
        horizontal: false,
        getCellBorder: ({
          columnKey,
          row
        }) => columnKey === 'complete' && row.complete >= 50 ? BOTTOM_ON : undefined
      }
    }} columnConfig={COLS} rows={rows} />;
  }
}`,...R.parameters?.docs?.source},description:{story:`Рамки отдельных ячеек: горизонтальные линии выключены целиком, а в колонке
% Complete нижняя рамка точечно включена у значений от 50. getCellBorder
получает саму строку, поэтому порог проверяется прямо по её полю.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`\${IMPORTS_CODE}

const COLS: ColumnConfig<Row>[] = [
  {
    key: 'task',
    name: 'Title',
    width: 220,
    subRow: { keyOfColumnInSubRow: 'task', isColumnWithArrow: true },
  },
  { key: 'priority', name: 'Priority', width: 140 },
  { key: 'issueType', name: 'Issue Type', width: 140 },
  { key: 'complete', name: '% Complete', width: 140 },
];

<TableCanvas
  tableConfig={{
    subRows: {
      getSubRows: (row) => row.subRows,
      rowKeyGetter: (row) => row.id,
    },
    borders: {
      vertical: false,
      getHorizontalBorder: ({ treeLvl }) => (treeLvl > 0 ? false : undefined),
    },
  }}
  columnConfig={COLS}
  rows={rows}
/>\`
  }),
  render: () => {
    const [rows] = useState(createRows);
    const cols: readonly ColumnConfig<Row>[] = [{
      key: 'task',
      name: 'Title',
      width: 220,
      subRow: {
        keyOfColumnInSubRow: 'task',
        isColumnWithArrow: true
      }
    }, {
      key: 'priority',
      name: 'Priority',
      width: 140
    }, {
      key: 'issueType',
      name: 'Issue Type',
      width: 140
    }, {
      key: 'complete',
      name: '% Complete',
      width: 140
    }];
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 420
      },
      rowMarkers: {
        startIndex: 1
      },
      subRows: {
        getSubRows: row => row.subRows,
        rowKeyGetter: row => row.id
      },
      borders: {
        vertical: false,
        getHorizontalBorder: ({
          treeLvl
        }) => treeLvl > 0 ? false : undefined
      }
    }} columnConfig={cols} rows={rows} />;
  }
}`,...z.parameters?.docs?.source},description:{story:`Дерево subRows: вертикальные линии выключены целиком, остаются только
горизонтальные между корневыми строками, а внутри раскрытых блоков они не
рисуются, и родитель с детьми выглядит цельным.

vertical: false убирает все разделители колонок. getHorizontalBorder получает
саму строку и уровень вложенности treeLvl: у дочерних строк (treeLvl больше 0)
линия сверху выключается. Гаснет и линия между родителем и первым ребёнком, и
линии между детьми, а линия сверху следующей корневой строки остаётся. Индексы
строк при раскрытии сдвигаются, поэтому настройка привязана к строке, а не к
номеру.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`\${IMPORTS_CODE}

\${BOTTOM_ON_CODE}

<TableCanvas
  tableConfig={{
    borders: {
      horizontal: false,
      getCellBorder: ({ columnKey, row, rowIndex }) => {
        if (rowIndex % 10 === 9) return BOTTOM_ON;
        if (columnKey !== 'complete') return undefined;
        return row.complete >= 50 ? BOTTOM_ON : undefined;
      },
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>\`
  }),
  // Нагрузочный стенд не показываем в агрегации Docs: 100k+ строк рендерились бы
  // прямо в доке. Стенд доступен отдельной стори.
  parameters: {
    docs: {
      disable: true
    }
  },
  argTypes: {
    rowsCount: {
      name: 'Строк',
      control: 'select',
      options: [100_000, 500_000, 1_000_000]
    },
    colsCount: {
      name: 'Колонок',
      control: 'select',
      options: [5, 100, 500, 1000]
    },
    perCell: {
      name: 'Рамки ячеек (getCellBorder)',
      control: 'boolean'
    }
  },
  args: {
    rowsCount: 100_000,
    colsCount: 100,
    perCell: true
  },
  render: ({
    rowsCount,
    colsCount,
    perCell
  }: {
    rowsCount: number;
    colsCount: number;
    perCell: boolean;
  }) => {
    const rows = useMemo(() => makeLeanRows(rowsCount), [rowsCount]);
    const columnConfig = useMemo(() => makeManyCols(colsCount), [colsCount]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 480
      },
      rowMarkers: {
        startIndex: 1
      },
      borders: perCell ? {
        horizontal: false,
        getCellBorder: ({
          columnKey,
          row,
          rowIndex
        }) => {
          if (rowIndex % 10 === 9) return BOTTOM_ON;
          if (columnKey !== 'complete') return undefined;
          return row.complete >= 50 ? BOTTOM_ON : undefined;
        }
      } : {
        vertical: false
      }
    }} columnConfig={columnConfig} rows={rows} />;
  }
}`,...B.parameters?.docs?.source},description:{story:`Нагрузочный стенд. Генерируем до миллиона строк и включаем рамки отдельных ячеек.

Что проверяем: скролл остаётся плавным независимо от числа строк, потому что glide
рисует только видимую область. В режиме рамок горизонтали выключены целиком, а
getCellBorder точечно включает нижнюю рамку: у каждой 10-й строки (граница десятки)
и в колонке % Complete у значений от 50.

Контролы: «Строк» (100k / 500k / 1M), «Колонок» (5 / 100 / 500 / 1000) и «Рамки
ячеек» (включить разбивку линий по ячейкам через getCellBorder или оставить
сплошные линии). 1000 колонок x 1M строк скролл держит: рисуется только
видимая область.`,...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`\${IMPORTS_CODE}

const MERGE_COLS: ColumnConfig<MergeRow>[] = [
  { key: 'region', name: 'Регион', width: 200 },
  { key: 'team', name: 'Команда', width: 150 },
  { key: 'dept', name: 'Отдел', width: 190 },
  { key: 'metric', name: 'Метрика', width: 120 },
  { key: 'status', name: 'Статус', width: 120 },
];

const FRAME_ON = { top: true, right: true, bottom: true, left: true } as const;
const SIDES_ON = { left: true, right: true } as const;
const SIDES_WITH_BOTTOM = { left: true, right: true, bottom: true } as const;

<TableCanvas
  tableConfig={{
    mergeCells: { mergeByCellValues: ['region', 'dept'] },
    hoverEffects: { row: true },
    cellsSelection: { mode: 'range-cell' },
    borders: {
      vertical: false,
      horizontal: false,
      getCellBorder: ({ columnKey, row }) => {
        if (columnKey === 'region' || columnKey === 'dept') return FRAME_ON;
        if (columnKey === 'metric')
          return row.metric >= 50 ? SIDES_WITH_BOTTOM : SIDES_ON;
        if (columnKey === 'status') return SIDES_ON;
        return undefined;
      },
    },
  }}
  columnConfig={MERGE_COLS}
  rows={rows}
/>\`
  }),
  render: () => {
    const [rows] = useState(makeMergeRows);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 420
      },
      rowMarkers: {
        startIndex: 1
      },
      mergeCells: {
        mergeByCellValues: ['region', 'dept']
      },
      hoverEffects: {
        row: true
      },
      cellsSelection: {
        mode: 'range-cell'
      },
      borders: {
        vertical: false,
        horizontal: false,
        getCellBorder: ({
          columnKey,
          row
        }) => {
          if (columnKey === 'region' || columnKey === 'dept') {
            return FRAME_ON;
          }
          if (columnKey === 'metric') {
            return row.metric >= 50 ? SIDES_WITH_BOTTOM : SIDES_ON;
          }
          if (columnKey === 'status') {
            return SIDES_ON;
          }
          return undefined;
        }
      }
    }} columnConfig={MERGE_COLS} rows={rows} />;
  }
}`,...H.parameters?.docs?.source},description:{story:`Линии + объединённые ячейки. «Регион» слит блоками по 4 (прижат к нумерации),
«Отдел» слит блоками по 2 в средней колонке.

Все линии сетки выключены, точечно дорисованы:
- контур у слитых колонок «Регион» и «Отдел»: внутрь блока линии не попадают
  никогда, от рамок ячеек остаётся только внешний контур блока;
- у обычных колонок «Метрика» и «Статус» есть вертикальные разделители по бокам;
- в «Метрике» дополнительно нижняя рамка у значений от 50.

hoverEffects.row и выделение включены, чтобы проверять поведение ховера
на объединённых ячейках.`,...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    previewSource: 'shown',
    code: \`import { Canvas, ColumnConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

const SUMMARY_COLS: ColumnConfig<Row, number>[] = [
  {
    key: 'id',
    name: 'ID',
    width: 120,
    renderSummaryCell: ({ theme }) => (
      <Canvas.Text font={theme.baseFontStyle}>Итого</Canvas.Text>
    ),
  },
  { key: 'task', name: 'Title', width: 200 },
  { key: 'priority', name: 'Priority', width: 140 },
  {
    key: 'complete',
    name: '% Complete',
    width: 160,
    renderSummaryCell: ({ row: avg, theme }) => (
      <Canvas.Text font={theme.baseFontStyle}>{\\\`Среднее: \\\${avg}%\\\`}</Canvas.Text>
    ),
  },
];

<TableCanvas
  tableConfig={{
    summaryRows: { showDefault: true, showInControl: false },
    borders: {
      getVerticalBorder: ({ columnKey }) =>
        columnKey === 'priority' ? false : undefined,
    },
  }}
  columnConfig={SUMMARY_COLS}
  rows={rows}
  bottomSummaryRows={[avgComplete]}
/>\`
  }),
  render: () => {
    const [rows] = useState(createRows);
    const avgComplete = useMemo(() => Math.round(rows.reduce((sum, r) => sum + r.complete, 0) / rows.length), [rows]);
    return <TableCanvas tableConfig={{
      containerStyle: {
        height: 420
      },
      rowMarkers: {
        startIndex: 1
      },
      summaryRows: {
        showDefault: true,
        showInControl: false
      },
      borders: {
        getVerticalBorder: ({
          columnKey
        }) => columnKey === 'priority' ? false : undefined
      }
    }} columnConfig={SUMMARY_COLS} rows={rows} bottomSummaryRows={[avgComplete]} />;
  }
}`,...W.parameters?.docs?.source},description:{story:`Итоговые (summary) строки и вертикальные линии. Настройки вертикали действуют
и на итоговую строку: разделители колонок проходят через неё насквозь, а
getVerticalBorder убирает разделитель у выбранной колонки и в теле, и в итоге
(здесь скрыт разделитель справа от Priority).

Ограничение движка: точечные горизонтали (getHorizontalBorder) и рамки
отдельных ячеек (getCellBorder) в итоговых строках пока не поддержаны, поэтому
на их линии влияют только по-колоночная вертикаль и общие настройки.`,...W.parameters?.docs?.description}}}})))()}export{K as n,m as t};