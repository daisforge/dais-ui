import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./TableCanvasTooltip.stories-S0dV-K1u.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`tooltip-на-канвасной-таблице`,children:`Tooltip на канвасной таблице`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.tooltip + columnConfig.cellTooltip / headerCellTooltip`})}),`
`,(0,d.jsx)(t.p,{children:`Один общий тултип для элементов, отрисованных на канвасе (ячейки, заголовки, кнопки и т.д.). Тултип показывается при наведении на те канвас-элементы, которые явно участвуют в механике тултипа.`}),`
`,(0,d.jsx)(t.h2,{id:`принцип-работы`,children:`Принцип работы`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`На таблице работает `,(0,d.jsx)(t.strong,{children:`один тултип`}),`: при наведении на разные элементы отображается один и тот же тултип-оверлей с нужным текстом/пропсами для текущего элемента.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Участие элемента в показе тултипа задаётся через проп `,(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`portalHoverEnabled`})}),` на Canvas-примитиве — без этого пропса наведение на элемент не будет передаваться в подсистему тултипа.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`три-источника-конфига-по-приоритету`,children:`Три источника конфига (по приоритету)`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`Проп `,(0,d.jsx)(t.code,{children:`tooltip`}),` на Canvas-элементе`]}),` — задаётся прямо на `,(0,d.jsx)(t.code,{children:`Canvas.Container`}),`, `,(0,d.jsx)(t.code,{children:`Canvas.Button`}),` и т.д. Строка или объект с `,(0,d.jsx)(t.code,{children:`text`}),`. Самый высокий приоритет. `,(0,d.jsx)(t.strong,{children:`Работает всегда.`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`Поле `,(0,d.jsx)(t.code,{children:`cellTooltip`}),` / `,(0,d.jsx)(t.code,{children:`headerCellTooltip`}),` в `,(0,d.jsx)(t.code,{children:`columnConfig`})]}),` — конфиг на уровне колонки. Может быть строкой, объектом или функцией `,(0,d.jsx)(t.code,{children:`(context) => config | null`}),`. Для ячеек используется `,(0,d.jsx)(t.code,{children:`cellTooltip`}),`, для заголовков — `,(0,d.jsx)(t.code,{children:`headerCellTooltip`}),`. `,(0,d.jsxs)(t.strong,{children:[`Требует `,(0,d.jsx)(t.code,{children:`tooltip.enabled: true`}),` в `,(0,d.jsx)(t.code,{children:`tableConfig`}),`.`]})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`Встроенный маппинг по `,(0,d.jsx)(t.code,{children:`nodeId`})]}),` — внутренний словарь (например, иконка drag в заголовке → «Перетащить колонку»). `,(0,d.jsx)(t.strong,{children:`Работает всегда.`})]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`тултип-ячейки-с-ошибкой`,children:`Тултип ячейки с ошибкой`}),`
`,(0,d.jsxs)(t.p,{children:[`В режиме редактирования у колонки может быть `,(0,d.jsx)(t.code,{children:`editingCell.error.tooltip(row, treeLevel)`}),`. Он показывается при наведении на любую точку ячейки, которую `,(0,d.jsx)(t.code,{children:`editingCell.error.value`}),` пометила как ошибочную. По приоритету он стоит между первым и вторым источником: перекрывает `,(0,d.jsx)(t.code,{children:`cellTooltip`}),` колонки, но уступает пропу `,(0,d.jsx)(t.code,{children:`tooltip`}),` на Canvas-элементе внутри той же ячейки. `,(0,d.jsx)(t.strong,{children:`Работает всегда`}),`, `,(0,d.jsx)(t.code,{children:`tooltip.enabled`}),` не требуется. Тултип индикатора ошибок строки (`,(0,d.jsx)(t.code,{children:`editing.rowErrors.tooltip`}),`) это обычный `,(0,d.jsx)(t.code,{children:`tooltip`}),` на Canvas-иконке служебного столбца. Подробности в `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-editing--docs`,children:`доке Editing`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`как-включить-тултип-на-элементе`,children:`Как включить тултип на элементе`}),`
`,(0,d.jsxs)(t.h3,{id:`через-tooltip-на-canvas-примитиве`,children:[`Через `,(0,d.jsx)(t.code,{children:`tooltip`}),` на Canvas-примитиве`]}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`renderCell`}),` / `,(0,d.jsx)(t.code,{children:`renderHeaderCell`}),` задать `,(0,d.jsx)(t.code,{children:`portalHoverEnabled`}),` и `,(0,d.jsx)(t.code,{children:`tooltip`}),` на нужном элементе:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`renderCell: () => (
  <Canvas.Button
    portalHoverEnabled
    tooltip="Нажмите для перехода"
    onClick={() => {}}
  >
    Подробнее
  </Canvas.Button>
);
`})}),`
`,(0,d.jsxs)(t.h3,{id:`авто-тултип-для-обрезанного-текста-autotooltip-на-canvastext`,children:[`Авто-тултип для обрезанного текста (`,(0,d.jsx)(t.code,{children:`autoTooltip`}),` на `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),`)`]}),`
`,(0,d.jsxs)(t.p,{children:[`Частный случай node-тултипа: `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),` с пропом `,(0,d.jsx)(t.code,{children:`autoTooltip`}),` показывает тултип с полным текстом `,(0,d.jsx)(t.strong,{children:`только когда текст реально обрезан в многоточие`}),` (однострочный ellipsis или многострочный clamp). `,(0,d.jsx)(t.code,{children:`portalHoverEnabled`}),` включается автоматически, `,(0,d.jsx)(t.code,{children:`tooltip.enabled: true`}),` в `,(0,d.jsx)(t.code,{children:`tableConfig`}),` не требуется — работает всегда, как и остальные node-тултипы.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`renderCell: ({ row }) => (
  <Canvas.Text
    overflow="hidden"
    textOverflow="ellipsis"
    autoTooltip
    style={{ flexGrow: 1 }}
  >
    {row.longText}
  </Canvas.Text>
);
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Поведение настраивается объектом: `,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`view`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),` / `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay`}),`, трансформация текста через `,(0,d.jsx)(t.code,{children:`text`}),`, выключение через `,(0,d.jsx)(t.code,{children:`enabled: false`}),`. Подробности и правила — в `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-canvaselements-canvastext--docs`,children:`доке Canvas.Text`}),`, тип — `,(0,d.jsx)(t.code,{children:`CanvasTextAutoTooltip`}),`.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Действует только на `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),` в canvas-разметке (`,(0,d.jsx)(t.code,{children:`renderCell`}),` / `,(0,d.jsx)(t.code,{children:`renderHeaderCell`}),`). Обычные текстовые ячейки (примитивные значения без `,(0,d.jsx)(t.code,{children:`renderCell`}),`) рисуются встроенным text-рендерером glide — авто-тултип на них пока не распространяется.`]}),`
`]}),`
`,(0,d.jsxs)(t.h3,{id:`через-celltooltip--headercelltooltip-в-columnconfig`,children:[`Через `,(0,d.jsx)(t.code,{children:`cellTooltip`}),` / `,(0,d.jsx)(t.code,{children:`headerCellTooltip`}),` в `,(0,d.jsx)(t.code,{children:`columnConfig`})]}),`
`,(0,d.jsxs)(t.p,{children:[`Задать на уровне колонки — строкой, объектом или функцией. Не забудьте включить `,(0,d.jsx)(t.code,{children:`tooltip.enabled: true`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  tooltip: { enabled: true },
}}
columnConfig={[
  {
    key: 'task',
    name: 'Title',
    headerCellTooltip: 'Название задачи',
    cellTooltip: ({ row }) => \`Задача: \${row.task}\`,
  },
]}
`})}),`
`,(0,d.jsx)(t.h2,{id:`ширина-тултипа`,children:`Ширина тултипа`}),`
`,(0,d.jsxs)(t.p,{children:[`Ширину тултипа можно задать глобально для всей таблицы через `,(0,d.jsx)(t.code,{children:`tableConfig.tooltip`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  tooltip: { minWidth: 120, maxWidth: 440 },
}}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Эта ширина применяется ко всем canvas-тултипам, включая авто-тултип `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Число трактуется как пиксели. Если нужна другая единица, передайте строку: `,(0,d.jsx)(t.code,{children:`maxWidth: '20rem'`}),`, `,(0,d.jsx)(t.code,{children:`maxWidth: '50%'`}),`.`]}),`
`,(0,d.jsx)(t.p,{children:`Приоритет от высокого к низкому:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`ширина, заданная на самом тултипе (`,(0,d.jsx)(t.code,{children:`tooltip`}),` или `,(0,d.jsx)(t.code,{children:`autoTooltip`}),` на Canvas-элементе);`]}),`
`,(0,d.jsxs)(t.li,{children:[`глобальная `,(0,d.jsx)(t.code,{children:`tableConfig.tooltip.minWidth`}),` / `,(0,d.jsx)(t.code,{children:`maxWidth`}),`;`]}),`
`,(0,d.jsxs)(t.li,{children:[`дефолт компонента `,(0,d.jsx)(t.code,{children:`Tooltip`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`То есть глобальное значение работает как значение по умолчанию, а точечное на элементе его перекрывает:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`// у этого тултипа своя ширина, глобальная не применится
<Canvas.Text
  overflow="hidden"
  textOverflow="ellipsis"
  autoTooltip={{ maxWidth: 300 }}
>
  {row.longText}
</Canvas.Text>
`})}),`
`,(0,d.jsx)(t.h2,{id:`формат-конфига`,children:`Формат конфига`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Строка`}),` — используется как текст тултипа с дефолтными пропсами.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Объект`}),` `,(0,d.jsx)(t.code,{children:`{ text: string, placement?, view?, mouseEnterDelay?, ... }`}),` — текст и кастомные пропсы для `,(0,d.jsx)(t.code,{children:`Tooltip`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`null`})}),` — тултип для этого элемента не показывается (переход к следующему приоритету или без тултипа).`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Подробное описание типов и контракта — в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-tooltip-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};