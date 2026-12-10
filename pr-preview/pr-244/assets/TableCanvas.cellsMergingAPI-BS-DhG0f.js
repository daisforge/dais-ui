import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-DOizNLf3.js";import{Tn as i,wn as a}from"./vendor-B45Q1Yhn.js";import{n as o,t as s}from"./TypeSourceViewer-vusvNe5r.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Локальные компоненты/TableCanvas/CellsMerging/API`}),`
`,(0,u.jsx)(t.h1,{id:`cellsmerging-api`,children:`CellsMerging API`}),`
`,(0,u.jsx)(t.h2,{id:`tableconfigmergecells`,children:`tableConfig.mergeCells`}),`
`,(0,u.jsx)(t.p,{children:`Точка входа для объединения ячеек тела. Все поля опциональны:`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-ts`,children:`mergeCells?: {
  /** Колонки, объединяемые по подряд идущим одинаковым значениям. */
  mergeByCellValues?: Array<string | { colKey: string; value: (row) => unknown }>;
  /** Управляемый список объединений по ключам строк и колонок. */
  mergedCellsRegions?: MergedCellsRegion[];
  /** Нужен для mergedCellsRegions: сопоставляет rowKeys со строками. */
  rowKeyGetter?: (row) => string | number;
  /** Общий (табличный) дефолт выравнивания контента в блоках. */
  mergedCellsAlign?: MergedCellsAlign;
};
`})}),`
`,(0,u.jsx)(t.h2,{id:`mergedcellsregion`,children:`MergedCellsRegion`}),`
`,(0,u.jsx)(t.p,{children:`Один управляемый регион: ключи строк, ключи колонок и точечное выравнивание.`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/types/table-config.type.ts`,typeName:`MergedCellsRegion`}),`
`,(0,u.jsx)(t.h2,{id:`mergedcellsalign`,children:`MergedCellsAlign`}),`
`,(0,u.jsxs)(t.p,{children:[`Выравнивание контента в блоке. Задаётся на трёх уровнях: `,(0,u.jsx)(t.code,{children:`mergedCellsAlign`}),` региона,
`,(0,u.jsx)(t.code,{children:`columnConfig[].mergedCellsAlign`}),` (колонка), `,(0,u.jsx)(t.code,{children:`mergeCells.mergedCellsAlign`}),` или
`,(0,u.jsx)(t.code,{children:`rowsGrouping.mergedCellsAlign`}),` (дефолт). Точечное важнее общего.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Колоночный `,(0,u.jsx)(t.code,{children:`mergedCellsAlign`}),` — это `,(0,u.jsx)(t.code,{children:`MergedCellsAlign`}),` (одно на все блоки колонки) или
функция `,(0,u.jsx)(t.code,{children:`(row) => MergedCellsAlign | undefined`}),` по данным верхней строки блока. Функция
даёт разное выравнивание разным блокам, включая merged-виды группировки/subRows, где
границы блоков решает таблица.`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`columnConfig={[
  { key: 'dept', mergedCellsAlign: (row) =>
      row.critical ? { vertical: 'top' } : { vertical: 'center' } },
]}
`})}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/types/merged-cells.type.ts`,typeName:`MergedCellsAlign`}),`
`,(0,u.jsx)(t.h2,{id:`rowsgrouping-merged-вид`,children:`rowsGrouping (merged-вид)`}),`
`,(0,u.jsxs)(t.p,{children:[`Поля группировки, относящиеся к merged-виду: `,(0,u.jsx)(t.code,{children:`view: 'merged'`}),`,
`,(0,u.jsx)(t.code,{children:`mergedCellsAlign`}),`, `,(0,u.jsx)(t.code,{children:`disableGroupColumnsSort`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-rows-grouping/types.ts`,typeName:`RowsGrouping`}),`
`,(0,u.jsx)(t.h2,{id:`subrows-merged-вид`,children:`subRows (merged-вид)`}),`
`,(0,u.jsxs)(t.p,{children:[`Поля subRows, относящиеся к merged-виду: `,(0,u.jsx)(t.code,{children:`view: 'merged'`}),` и `,(0,u.jsx)(t.code,{children:`mergedColumns`}),`
(упорядоченный список колонок-предков, индекс = глубина уровня дерева).`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-tree/types.ts`,typeName:`SubRows`})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),a(),r(),o()})))()}d();export{l as default};