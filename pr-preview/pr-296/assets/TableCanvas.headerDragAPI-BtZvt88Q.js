import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-N6TN7eO5.js";import{vi as i,yi as a}from"./vendor-BpXYzSAx.js";import{n as o,t as s}from"./TypeSourceViewer-CR7K8Wkx.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,...a(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Organisms/TableCanvas/HeaderDrag/API`}),`
`,(0,u.jsx)(t.h1,{id:`headerdrag-api`,children:`HeaderDrag API`}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-headerdrag--docs`,children:`Примеры переноса колонок и групп`})}),`
`,(0,u.jsx)(t.h2,{id:`headerdragconfig`,children:`HeaderDragConfig`}),`
`,(0,u.jsxs)(t.p,{children:[`Передайте объект в `,(0,u.jsx)(t.code,{children:`tableConfig.columnsControl.reorderingHeader`}),` при `,(0,u.jsx)(t.code,{children:`columnsControl.enable: true`}),`.`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`canDrag`}),`, `,(0,u.jsx)(t.code,{children:`resolveDrag`}),`, `,(0,u.jsx)(t.code,{children:`resolveTarget`}),` и `,(0,u.jsx)(t.code,{children:`canDrop`}),` могут вызываться многократно. Выполняйте в них только синхронные проверки. Для сохранения порядка после перестановки используйте `,(0,u.jsx)(t.code,{children:`onMove`}),`. Если порядок или структуру меняет приложение, используйте `,(0,u.jsx)(t.code,{children:`onDrop`}),`. Одновременно передать оба обработчика нельзя.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragConfig`}),`
`,(0,u.jsx)(t.h2,{id:`headerdraglocation`,children:`HeaderDragLocation`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`path`}),` содержит ключи предков. Если группа разделена, `,(0,u.jsx)(t.code,{children:`leafKeys`}),` относится к текущему фрагменту.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragLocation`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragselection`,children:`HeaderDragSelection`}),`
`,(0,u.jsxs)(t.p,{children:[`Результат `,(0,u.jsx)(t.code,{children:`resolveDrag`}),`. Состав переноса, превью и приглушение можно настроить независимо.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragSelection`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragitem`,children:`HeaderDragItem`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`source`}),` — исходный заголовок, `,(0,u.jsx)(t.code,{children:`leafKeys`}),` — фактически захваченные колонки с учётом связок. При `,(0,u.jsx)(t.code,{children:`headerOnly`}),` список пуст.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragItem`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragref`,children:`HeaderDragRef`}),`
`,(0,u.jsxs)(t.p,{children:[`Для повторяющейся группы укажите `,(0,u.jsx)(t.code,{children:`key`}),` группы и `,(0,u.jsx)(t.code,{children:`leafKey`}),` нужного фрагмента.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragRef`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragtarget`,children:`HeaderDragTarget`}),`
`,(0,u.jsxs)(t.p,{children:[`Для вставки внутрь группы укажите `,(0,u.jsx)(t.code,{children:`side: 'inside'`}),` и передайте `,(0,u.jsx)(t.code,{children:`onDrop`}),`. Для обычного стыка можно вернуть `,(0,u.jsx)(t.code,{children:`candidate`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragTarget`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragline`,children:`HeaderDragLine`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`edge`}),` задаёт сторону, `,(0,u.jsx)(t.code,{children:`span`}),` — длину линии. Диапазон `,(0,u.jsx)(t.code,{children:`from`}),`–`,(0,u.jsx)(t.code,{children:`to`}),` включает обе границы.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragLine`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragdroptarget`,children:`HeaderDragDropTarget`}),`
`,(0,u.jsxs)(t.p,{children:[`Для `,(0,u.jsx)(t.code,{children:`custom`}),` и `,(0,u.jsx)(t.code,{children:`outside`}),` нужны `,(0,u.jsx)(t.code,{children:`onDrop`}),` и собственная проверка в `,(0,u.jsx)(t.code,{children:`resolveTarget`}),`. Правила `,(0,u.jsx)(t.code,{children:`rules`}),` и `,(0,u.jsx)(t.code,{children:`canDrop`}),` применяются только к обычным целям.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragDropTarget`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragdrop`,children:`HeaderDragDrop`}),`
`,(0,u.jsxs)(t.p,{children:[`Аргумент `,(0,u.jsx)(t.code,{children:`onDrop`}),`. Значение `,(0,u.jsx)(t.code,{children:`target.kind`}),` определяет вид цели — `,(0,u.jsx)(t.code,{children:`header`}),`, `,(0,u.jsx)(t.code,{children:`custom`}),` или `,(0,u.jsx)(t.code,{children:`outside`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragDrop`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragmove`,children:`HeaderDragMove`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`origin`}),` указывает, где начался перенос — в шапке или в правой панели.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragMove`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragappliedmove`,children:`HeaderDragAppliedMove`}),`
`,(0,u.jsxs)(t.p,{children:[`Аргумент `,(0,u.jsx)(t.code,{children:`onMove`}),`. Оба массива порядка содержат только ключи пользовательских колонок.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragAppliedMove`})]})}function l(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),i(),r(),o()})))()}d();export{l as default};