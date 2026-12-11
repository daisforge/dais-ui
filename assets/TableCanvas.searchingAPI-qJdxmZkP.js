import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-DdepsKkJ.js";import{Tn as i,wn as a}from"./vendor-DzpQI87D.js";import{n as o,t as s}from"./TypeSourceViewer-Duw8gIww.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,pre:`pre`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Локальные компоненты/TableCanvas/Searching/API`}),`
`,(0,u.jsx)(t.h1,{id:`searching-api`,children:`Searching API`}),`
`,(0,u.jsx)(t.h2,{id:`searchingprops`,children:`SearchingProps`}),`
`,(0,u.jsx)(s,{filePath:`packages/ui-kit/src/components/TableCanvas/feature-searching/types.ts`,typeName:`SearchingProps`,language:`ts`}),`
`,(0,u.jsx)(t.h2,{id:`searchautocompleteconfig`,children:`SearchAutocompleteConfig`}),`
`,(0,u.jsx)(s,{filePath:`packages/ui-kit/src/components/TableCanvas/feature-searching/types.ts`,typeName:`SearchAutocompleteConfig`,language:`ts`}),`
`,(0,u.jsx)(t.h2,{id:`примеры-конфигурации`,children:`Примеры конфигурации`}),`
`,(0,u.jsx)(t.h3,{id:`базовый-поиск`,children:`Базовый поиск`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    searching: {
      enabled: true,
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`})}),`
`,(0,u.jsx)(t.h3,{id:`серверный-поиск`,children:`Серверный поиск`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    searching: {
      enabled: true,
      manualSearching: true,
      onDebouncedChange: (value) => fetchData({ search: value }),
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`})}),`
`,(0,u.jsx)(t.h3,{id:`автокомплит-с-историей`,children:`Автокомплит с историей`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    searching: {
      enabled: true,
      autocomplete: {
        suggestions: [{ label: 'Запрос 1' }, { label: 'Запрос 2' }],
        threshold: 0,
        listMaxHeight: '200px',
        onSuggestionSelect: (item) => console.log(item.label),
      },
    },
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`})})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),a(),r(),o()})))()}d();export{l as default};