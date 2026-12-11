import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-DGhozW34.js";import{Tn as i,wn as a}from"./vendor-CG32sp_e.js";import{n as o,t as s}from"./TypeSourceViewer-Bhdja16x.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Локальные компоненты/TableCanvas/Tooltip/API`}),`
`,(0,u.jsx)(t.h1,{id:`tooltip-api`,children:`Tooltip API`}),`
`,(0,u.jsx)(t.h2,{id:`источники-конфига-тултипа`,children:`Источники конфига тултипа`}),`
`,(0,u.jsxs)(t.p,{children:[`Тултип может быть задан на `,(0,u.jsx)(t.strong,{children:`трёх уровнях`}),` (проверяются по приоритету, первый непустой побеждает):`]}),`
`,(0,u.jsxs)(t.ol,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`Встроенный маппинг по `,(0,u.jsx)(t.code,{children:`nodeId`})]}),` — внутренний словарь `,(0,u.jsx)(t.code,{children:`TOOLTIP_TEXTS`}),` (например, `,(0,u.jsx)(t.code,{children:`HEADER_TOOLTIP_DRAG_ID`}),` → «Перетащить колонку»). `,(0,u.jsx)(t.strong,{children:`Работает всегда.`}),` Наивысший приоритет — колоночный конфиг не может перебить внутренние тултипы UI таблицы.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`Проп `,(0,u.jsx)(t.code,{children:`tooltip`}),` на Canvas-элементе`]}),` — задаётся прямо на `,(0,u.jsx)(t.code,{children:`Canvas.Container`}),`, `,(0,u.jsx)(t.code,{children:`Canvas.Button`}),` и т.д. внутри `,(0,u.jsx)(t.code,{children:`renderCell`}),` / `,(0,u.jsx)(t.code,{children:`renderHeaderCell`}),`. Тип: `,(0,u.jsx)(t.code,{children:`CanvasNodeTooltipConfig`}),`. `,(0,u.jsx)(t.strong,{children:`Работает всегда.`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`Поле `,(0,u.jsx)(t.code,{children:`cellTooltip`}),` / `,(0,u.jsx)(t.code,{children:`headerCellTooltip`}),` в `,(0,u.jsx)(t.code,{children:`columnConfig`})]}),` — на уровне конфигурации колонки. Может быть строкой, объектом или функцией `,(0,u.jsx)(t.code,{children:`(context) => config | null`}),`. `,(0,u.jsxs)(t.strong,{children:[`Работает только при `,(0,u.jsx)(t.code,{children:`tooltip.enabled: true`}),`.`]})]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Формат конфига:`}),` строка (только текст) или объект с обязательным полем `,(0,u.jsx)(t.code,{children:`text`}),` и опциональными пропсами `,(0,u.jsx)(t.code,{children:`Tooltip`}),` (`,(0,u.jsx)(t.code,{children:`placement`}),`, `,(0,u.jsx)(t.code,{children:`view`}),` и т.д.; без `,(0,u.jsx)(t.code,{children:`opened`}),`, `,(0,u.jsx)(t.code,{children:`target`}),`, `,(0,u.jsx)(t.code,{children:`style`}),`), а также `,(0,u.jsx)(t.code,{children:`mouseEnterDelay`}),` / `,(0,u.jsx)(t.code,{children:`mouseLeaveDelay`}),` для per-node задержек.`]}),`
`,(0,u.jsxs)(t.p,{children:[`По умолчанию текст рендерится с `,(0,u.jsx)(t.code,{children:`white-space: normal`}),` — переносы строк (`,(0,u.jsx)(t.code,{children:`\\n`}),`) в `,(0,u.jsx)(t.code,{children:`text`}),` схлопываются в пробел. Чтобы сохранить переносы (например, в многострочных подсказках), добавьте в объектную форму конфига `,(0,u.jsx)(t.code,{children:`preserveLineBreaks: true`}),` — тогда к тексту тултипа применится `,(0,u.jsx)(t.code,{children:`white-space: pre-line`}),`. Флаг выключен по умолчанию и не меняет поведение существующих строковых тултипов.`]}),`
`,(0,u.jsx)(t.h2,{id:`модуль-tableconfigtooltip`,children:`Модуль tableConfig.tooltip`}),`
`,(0,u.jsxs)(t.p,{children:[`Глобальные настройки тултипа вынесены в `,(0,u.jsx)(t.code,{children:`tableConfig.tooltip`}),` (тип `,(0,u.jsx)(t.code,{children:`TableConfigTooltip`}),`):`]}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`tooltip.enabled`}),` — включает колоночные/кастомные тултипы (`,(0,u.jsx)(t.code,{children:`cellTooltip`}),`, `,(0,u.jsx)(t.code,{children:`headerCellTooltip`}),`). По умолчанию `,(0,u.jsx)(t.code,{children:`false`}),`. Внутренние тултипы (проп `,(0,u.jsx)(t.code,{children:`tooltip`}),` на Canvas-элементе и маппинг по `,(0,u.jsx)(t.code,{children:`nodeId`}),`) работают всегда, независимо от `,(0,u.jsx)(t.code,{children:`enabled`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`tooltip.mouseEnterDelay`}),` — глобальная задержка перед показом (мс, по умолчанию `,(0,u.jsx)(t.code,{children:`500`}),`). Per-node переопределяет.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`tooltip.mouseLeaveDelay`}),` — глобальная задержка перед скрытием (мс, по умолчанию `,(0,u.jsx)(t.code,{children:`0`}),`). Per-node переопределяет.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`tooltip.minWidth`}),` — глобальная минимальная ширина тултипа (число = px, строка с единицей отдаётся как есть). Действует на все canvas-тултипы, включая авто-тултип `,(0,u.jsx)(t.code,{children:`Canvas.Text`}),`. Per-node переопределяет.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`tooltip.maxWidth`}),` — глобальная максимальная ширина тултипа (число = px, строка с единицей отдаётся как есть). Действует на все canvas-тултипы, включая авто-тултип `,(0,u.jsx)(t.code,{children:`Canvas.Text`}),`. Per-node переопределяет.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:`Пример:`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  tooltip: {
    enabled: true,
    mouseEnterDelay: 300,
    maxWidth: 440,
  },
}}
`})}),`
`,(0,u.jsx)(t.h2,{id:`колоночные-celltooltip--headercelltooltip`,children:`Колоночные cellTooltip / headerCellTooltip`}),`
`,(0,u.jsxs)(t.p,{children:[`Задаются в `,(0,u.jsx)(t.code,{children:`columnConfig`}),` на уровне колонки. Значение — строка, объект или функция. Требуют `,(0,u.jsx)(t.code,{children:`tooltip.enabled: true`}),` в `,(0,u.jsx)(t.code,{children:`tableConfig`}),`:`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`const columnConfig = [
  {
    key: 'task',
    name: 'Title',
    // Строка — простой текст
    headerCellTooltip: 'Название задачи',
    // Функция — динамический конфиг
    cellTooltip: ({ row, column }) => {
      return \`\${column.name}: \${row.task}\`;
    },
  },
];
`})}),`
`,(0,u.jsxs)(t.p,{children:[`Контекст функции `,(0,u.jsx)(t.code,{children:`cellTooltip`}),` содержит: `,(0,u.jsx)(t.code,{children:`row`}),`, `,(0,u.jsx)(t.code,{children:`column`}),`, `,(0,u.jsx)(t.code,{children:`ctxs`}),`, `,(0,u.jsx)(t.code,{children:`refTable`}),`, `,(0,u.jsx)(t.code,{children:`colInd`}),`, `,(0,u.jsx)(t.code,{children:`rowInd`}),`, `,(0,u.jsx)(t.code,{children:`theme`}),`.
Контекст функции `,(0,u.jsx)(t.code,{children:`headerCellTooltip`}),` содержит: `,(0,u.jsx)(t.code,{children:`column`}),`, `,(0,u.jsx)(t.code,{children:`ctxs`}),`, `,(0,u.jsx)(t.code,{children:`refTable`}),`, `,(0,u.jsx)(t.code,{children:`colInd`}),`, `,(0,u.jsx)(t.code,{children:`theme`}),`.`]}),`
`,(0,u.jsx)(t.hr,{}),`
`,(0,u.jsx)(t.h2,{id:`типы`,children:`Типы`}),`
`,(0,u.jsx)(t.h3,{id:`canvasnodetooltipconfig`,children:`CanvasNodeTooltipConfig`}),`
`,(0,u.jsxs)(t.p,{children:[`Проп `,(0,u.jsx)(t.code,{children:`tooltip`}),` на Canvas-элементах и базовый формат конфига. Строка (текст) или объект с `,(0,u.jsx)(t.code,{children:`text`}),` и опциональными пропсами Tooltip.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableGlide/lib/canvas/utils/portalHoverEvents.ts`,typeName:`CanvasNodeTooltipConfig`}),`
`,(0,u.jsx)(t.h3,{id:`canvasnodetooltipprops`,children:`CanvasNodeTooltipProps`}),`
`,(0,u.jsxs)(t.p,{children:[`Пропсы Tooltip, которые можно задать через объектную форму конфига. Управляемые внутренне поля (`,(0,u.jsx)(t.code,{children:`opened`}),`, `,(0,u.jsx)(t.code,{children:`target`}),`, `,(0,u.jsx)(t.code,{children:`style`}),`, `,(0,u.jsx)(t.code,{children:`text`}),`, `,(0,u.jsx)(t.code,{children:`mouseEnterDelay`}),`, `,(0,u.jsx)(t.code,{children:`mouseLeaveDelay`}),`, `,(0,u.jsx)(t.code,{children:`hoverTimeout`}),`, `,(0,u.jsx)(t.code,{children:`trigger`}),`) исключены.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableGlide/lib/canvas/utils/portalHoverEvents.ts`,typeName:`CanvasNodeTooltipProps`}),`
`,(0,u.jsx)(t.h3,{id:`tooltipconfigresult`,children:`TooltipConfigResult`}),`
`,(0,u.jsxs)(t.p,{children:[`Алиас: `,(0,u.jsx)(t.code,{children:`CanvasNodeTooltipConfig | null`}),`. Используется как возвращаемый тип функциональной формы `,(0,u.jsx)(t.code,{children:`cellTooltip`}),` / `,(0,u.jsx)(t.code,{children:`headerCellTooltip`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-tooltip/types.ts`,typeName:`TooltipConfigResult`}),`
`,(0,u.jsx)(t.h3,{id:`tooltipdata`,children:`TooltipData`}),`
`,(0,u.jsxs)(t.p,{children:[`Внутренний результат резолвинга: текст, пропсы тултипа и per-node задержки. Возвращается из `,(0,u.jsx)(t.code,{children:`resolveTooltipData`}),` и передаётся в `,(0,u.jsx)(t.code,{children:`usePortalHover`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-tooltip/types.ts`,typeName:`TooltipData`}),`
`,(0,u.jsx)(t.h3,{id:`tableconfigtooltip`,children:`TableConfigTooltip`}),`
`,(0,u.jsxs)(t.p,{children:[`Глобальные настройки тултипа в `,(0,u.jsx)(t.code,{children:`tableConfig.tooltip`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/types/table-config.type.ts`,typeName:`TableConfigTooltip`}),`
`,(0,u.jsx)(t.h3,{id:`canvasportalhoverdetail`,children:`CanvasPortalHoverDetail`}),`
`,(0,u.jsxs)(t.p,{children:[`Объект события hover по canvas-элементу. Содержит координаты, размеры, `,(0,u.jsx)(t.code,{children:`nodeId`}),`, `,(0,u.jsx)(t.code,{children:`source`}),` (`,(0,u.jsx)(t.code,{children:`'header'`}),` | `,(0,u.jsx)(t.code,{children:`'cell'`}),`), `,(0,u.jsx)(t.code,{children:`tooltipFromNode`}),` и `,(0,u.jsx)(t.code,{children:`tooltipContext`}),` (column, row, ctxs, refTable).`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableGlide/lib/canvas/utils/portalHoverEvents.ts`,typeName:`CanvasPortalHoverDetail`})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),a(),r(),o()})))()}d();export{l as default};