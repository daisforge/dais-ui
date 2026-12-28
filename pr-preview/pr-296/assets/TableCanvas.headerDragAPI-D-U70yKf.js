import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-N6TN7eO5.js";import{vi as i,yi as a}from"./vendor-BpXYzSAx.js";import{n as o,t as s}from"./TypeSourceViewer-CFUaWgpI.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,...a(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Organisms/TableCanvas/HeaderDrag/API`}),`
`,(0,u.jsx)(t.h1,{id:`headerdrag-api`,children:`HeaderDrag API`}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-headerdrag--docs`,children:`Примеры переноса колонок и групп`})}),`
`,(0,u.jsx)(t.h2,{id:`headerdragconfig`,children:`HeaderDragConfig`}),`
`,(0,u.jsxs)(t.p,{children:[`Передайте объект в `,(0,u.jsx)(t.code,{children:`tableConfig.columnsControl.reorderingHeader`}),` при `,(0,u.jsx)(t.code,{children:`columnsControl.enable: true`}),`. Для встроенной перестановки без дополнительных правил достаточно `,(0,u.jsx)(t.code,{children:`reorderingHeader: true`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragConfig`}),`
`,(0,u.jsx)(t.h2,{id:`headerlocation`,children:`HeaderLocation`}),`
`,(0,u.jsxs)(t.p,{children:[`Заголовок под курсором. В `,(0,u.jsx)(t.code,{children:`path`}),` записаны ключи предков от корня. Если группа разбита на части, `,(0,u.jsx)(t.code,{children:`leafKeys`}),` относится только к текущей части.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderLocation`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragselection`,children:`HeaderDragSelection`}),`
`,(0,u.jsxs)(t.p,{children:[`Объект, который можно вернуть из `,(0,u.jsx)(t.code,{children:`resolveDrag`}),`. Поля независимы. Без переопределений таблица берёт ветвь с её связями.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragSelection`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragitem`,children:`HeaderDragItem`}),`
`,(0,u.jsxs)(t.p,{children:[`Один захват. `,(0,u.jsx)(t.code,{children:`source`}),` сохраняет фактическую ручку. В `,(0,u.jsx)(t.code,{children:`leafKeys`}),` перечислены переносимые листья, включая связанных соседей. При `,(0,u.jsx)(t.code,{children:`headerOnly`}),` список пуст.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragItem`}),`
`,(0,u.jsx)(t.h2,{id:`headerref`,children:`HeaderRef`}),`
`,(0,u.jsx)(t.p,{children:`Ключ уникального заголовка либо ключ группы вместе с ключом листа для выбора определённого фрагмента.`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderRef`}),`
`,(0,u.jsx)(t.h2,{id:`headertarget`,children:`HeaderTarget`}),`
`,(0,u.jsxs)(t.p,{children:[`Обычное место у заголовка. `,(0,u.jsx)(t.code,{children:`before`}),` и `,(0,u.jsx)(t.code,{children:`after`}),` сохраняют внутренний порядок блока. Для `,(0,u.jsx)(t.code,{children:`inside`}),` нужны группа и обработчик `,(0,u.jsx)(t.code,{children:`onDrop`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderTarget`}),`
`,(0,u.jsx)(t.h2,{id:`headerline`,children:`HeaderLine`}),`
`,(0,u.jsx)(t.p,{children:`Положение линии относительно опоры. Верхняя и нижняя стороны задают горизонталь, левая и правая — вертикаль. Интервал включает оба конца.`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderLine`}),`
`,(0,u.jsx)(t.h2,{id:`headerdroptarget`,children:`HeaderDropTarget`}),`
`,(0,u.jsxs)(t.p,{children:[`Объединяет обычную цель, действие приложения с линией и явное действие снаружи. `,(0,u.jsx)(t.code,{children:`action`}),` задаёт приложение. Для `,(0,u.jsx)(t.code,{children:`custom`}),` и `,(0,u.jsx)(t.code,{children:`outside`}),` нужен `,(0,u.jsx)(t.code,{children:`onDrop`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDropTarget`}),`
`,(0,u.jsx)(t.h2,{id:`headerdrop`,children:`HeaderDrop`}),`
`,(0,u.jsxs)(t.p,{children:[`Аргумент `,(0,u.jsx)(t.code,{children:`onDrop`}),`. По `,(0,u.jsx)(t.code,{children:`target.kind`}),` различайте пользовательское действие, внешний сброс и обычную цель. У обычной цели `,(0,u.jsx)(t.code,{children:`kind`}),` может отсутствовать.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDrop`}),`
`,(0,u.jsx)(t.h2,{id:`headermove`,children:`HeaderMove`}),`
`,(0,u.jsxs)(t.p,{children:[`Ключи источника и назначения и место начала операции. `,(0,u.jsx)(t.code,{children:`canDrop`}),` также получает сторону `,(0,u.jsx)(t.code,{children:`inside`}),`, если решение принимает приложение.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderMove`}),`
`,(0,u.jsx)(t.h2,{id:`appliedheadermove`,children:`AppliedHeaderMove`}),`
`,(0,u.jsxs)(t.p,{children:[`Аргумент `,(0,u.jsx)(t.code,{children:`onMove`}),`. Оба массива порядка содержат ключи данных. `,(0,u.jsx)(t.code,{children:`origin`}),` различает перенос в шапке и применение из правой панели.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`AppliedHeaderMove`})]})}function l(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),i(),r(),o()})))()}d();export{l as default};