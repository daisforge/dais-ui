import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-CuDsc-c9.js";import{Tn as i,wn as a}from"./vendor-ByV3uNCx.js";import{n as o,t as s}from"./TypeSourceViewer-Di9mEw-P.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Локальные компоненты/TableCanvas/Sorting/API`}),`
`,(0,u.jsx)(t.h1,{id:`sorting-api`,children:`Sorting API`}),`
`,(0,u.jsx)(t.h2,{id:`sortcolumn`,children:`SortColumn`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-sorting/types.ts`,typeName:`SortColumn`}),`
`,(0,u.jsx)(t.h2,{id:`sortdirection`,children:`SortDirection`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-sorting/types.ts`,typeName:`SortDirection`}),`
`,(0,u.jsx)(t.h2,{id:`comparator`,children:`Comparator`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/types/column-config.type.ts`,typeName:`Comparator`}),`
`,(0,u.jsx)(t.h2,{id:`sortingtype-в-columnconfig`,children:`sortingType (в ColumnConfig)`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-ts`,children:`sortingType?: 'stringSort' | 'numberSort' | Comparator<Row>;
`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:(0,u.jsx)(t.code,{children:`'stringSort'`})}),` — строковый компаратор. Локаль `,(0,u.jsx)(t.code,{children:`'ru'`}),`, `,(0,u.jsx)(t.code,{children:`numeric: true`}),`, `,(0,u.jsx)(t.code,{children:`sensitivity: 'base'`}),`. Пустые значения — внизу`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:(0,u.jsx)(t.code,{children:`'numberSort'`})}),` — числовой компаратор. Поддержка запятых, пробелов-разделителей тысяч. Невалидные и пустые значения — внизу`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:(0,u.jsx)(t.code,{children:`Comparator<Row>`})}),` — кастомная функция `,(0,u.jsx)(t.code,{children:`(a: Row, b: Row) => number`}),`. Направление (ASC/DESC) применяется автоматически`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`sorting-в-tableconfig`,children:`sorting (в TableConfig)`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-ts`,children:`sorting?: {
  state: [
    readonly SortColumn[],
    React.Dispatch<React.SetStateAction<readonly SortColumn[]>>
  ];
  manualSorting?: boolean;
};
`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:(0,u.jsx)(t.code,{children:`state`})}),` — стейт сортировки. Передать `,(0,u.jsx)(t.code,{children:`useState<readonly SortColumn[]>([])`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:(0,u.jsx)(t.code,{children:`manualSorting`})}),` `,(0,u.jsx)(t.code,{children:`boolean`}),` — если `,(0,u.jsx)(t.code,{children:`true`}),`, таблица не сортирует данные — ожидается серверная сортировка (default: `,(0,u.jsx)(t.code,{children:`false`}),`)`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),a(),r(),o()})))()}d();export{l as default};