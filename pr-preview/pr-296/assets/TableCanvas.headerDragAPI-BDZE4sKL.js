import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-N6TN7eO5.js";import{vi as i,yi as a}from"./vendor-BpXYzSAx.js";import{n as o,t as s}from"./TypeSourceViewer-BIQQmzJ2.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Organisms/TableCanvas/HeaderDrag/API`}),`
`,(0,u.jsx)(t.h1,{id:`headerdrag-api`,children:`HeaderDrag API`}),`
`,(0,u.jsx)(t.p,{children:(0,u.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-headerdrag--docs`,children:`Примеры переноса колонок и групп`})}),`
`,(0,u.jsx)(t.h2,{id:`headerdragconfig`,children:`HeaderDragConfig`}),`
`,(0,u.jsxs)(t.p,{children:[`Передайте объект в `,(0,u.jsx)(t.code,{children:`tableConfig.columnsControl.reorderingHeader`}),` при `,(0,u.jsx)(t.code,{children:`columnsControl.enable: true`}),`.`]}),`
`,(0,u.jsx)(t.h3,{id:`когда-вызываются-колбэки`,children:`Когда вызываются колбэки`}),`
`,(0,u.jsxs)(t.ol,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`До захвата.`}),` Таблица проверяет `,(0,u.jsx)(t.code,{children:`disabledKeys`}),` и вызывает `,(0,u.jsx)(t.code,{children:`canDrag(key)`}),`, чтобы показать доступные ручки. Право на захват проверяется и во время жеста.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`При захвате.`}),` `,(0,u.jsx)(t.code,{children:`resolveDrag(source)`}),` выбирает колонки и оформление. Таблица учитывает `,(0,u.jsx)(t.code,{children:`linkedColumns`}),` и передаёт итоговый состав в `,(0,u.jsx)(t.code,{children:`item`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`При движении и отпускании.`}),` `,(0,u.jsx)(t.code,{children:`resolveTarget`}),` выбирает цель. Для `,(0,u.jsx)(t.code,{children:`kind: 'header'`}),` таблица проверяет `,(0,u.jsx)(t.code,{children:`rules`}),`, затем вызывает `,(0,u.jsx)(t.code,{children:`canDrop`}),`. Для `,(0,u.jsx)(t.code,{children:`custom`}),` и `,(0,u.jsx)(t.code,{children:`outside`}),` проверяйте разрешение в самом `,(0,u.jsx)(t.code,{children:`resolveTarget`}),`. Все проверки синхронные и могут повторяться.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`При завершении.`}),` `,(0,u.jsx)(t.code,{children:`onMove`}),` получает уже применённый порядок. Если передан `,(0,u.jsx)(t.code,{children:`onDrop`}),`, приложение само применяет действие вместо таблицы. Эти обработчики взаимоисключающие. Явный отказ `,(0,u.jsx)(t.code,{children:`reject`}),` вызывает `,(0,u.jsx)(t.code,{children:`onReject`}),` при отпускании и не требует `,(0,u.jsx)(t.code,{children:`onDrop`}),`.`]}),`
`]}),`
`,(0,u.jsx)(t.h3,{id:`как-запретить-перенос`,children:`Как запретить перенос`}),`
`,(0,u.jsxs)(t.p,{children:[`Возьмём группу «Продажи» (`,(0,u.jsx)(t.code,{children:`sales`}),`) внутри «Финансов» (`,(0,u.jsx)(t.code,{children:`money`}),`). В ней есть «План продаж» (`,(0,u.jsx)(t.code,{children:`salesPlan`}),`) и «Факт продаж» (`,(0,u.jsx)(t.code,{children:`salesFact`}),`).`]}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`disabledKeys: ['salesPlan']`}),` убирает ручки у плана и `,(0,u.jsx)(t.strong,{children:`обоих предков`}),`. Факт можно взять отдельно. Если план и факт объединены в `,(0,u.jsx)(t.code,{children:`linkedColumns`}),`, блокируется вся связка.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`disabledKeys: ['sales']`}),` запрещает брать «Продажи» и «Финансы» целиком. План и факт можно брать отдельно.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`canDrag: key => key !== 'salesPlan'`}),` убирает только ручку плана. Его можно переместить вместе с «Продажами» или связкой.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`Запрет захвата не фиксирует позицию. Чтобы «Город» оставался первым, запретите брать его через `,(0,u.jsx)(t.code,{children:`disabledKeys`}),` и отклоняйте в `,(0,u.jsx)(t.code,{children:`canDrop`}),` вставку перед ним (`,(0,u.jsx)(t.code,{children:`targetKey === 'city'`}),` и `,(0,u.jsx)(t.code,{children:`side === 'before'`}),`).`]}),`
`,(0,u.jsx)(t.h3,{id:`влияние-на-правую-панель`,children:`Влияние на правую панель`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`Кнопка «Сбросить порядок» неактивна, если заданы `,(0,u.jsx)(t.code,{children:`canDrag`}),`, `,(0,u.jsx)(t.code,{children:`canDrop`}),`, `,(0,u.jsx)(t.code,{children:`rules`}),` или хотя бы один ключ в `,(0,u.jsx)(t.code,{children:`disabledKeys`}),` или `,(0,u.jsx)(t.code,{children:`linkedColumns`}),`. Перестановка в списке учитывает ограничения.`]}),`
`,(0,u.jsxs)(t.li,{children:[`При `,(0,u.jsx)(t.code,{children:`resolveDrag`}),` или `,(0,u.jsx)(t.code,{children:`resolveTarget`}),` отключаются и сброс, и перестановка в списке. Доступные настройки видимости и закрепления остаются.`]}),`
`,(0,u.jsxs)(t.li,{children:[`При `,(0,u.jsx)(t.code,{children:`onDrop`}),` скрывается раздел «Столбцы». Другие доступные вкладки остаются.`]}),`
`]}),`
`,(0,u.jsx)(t.h3,{id:`какие-результаты-принимают-resolvedrag-и-resolvetarget`,children:`Какие результаты принимают resolveDrag и resolveTarget`}),`
`,(0,u.jsxs)(t.p,{children:[`Без `,(0,u.jsx)(t.code,{children:`onDrop`}),` можно выбирать листья и оформление, вставлять до или после заголовка, возвращать `,(0,u.jsx)(t.code,{children:`null`}),` или отклонять цель через `,(0,u.jsx)(t.code,{children:`reject`}),`. Вариант `,(0,u.jsx)(t.code,{children:`{ preview: 'header' }`}),` меняет только снимок.`]}),`
`,(0,u.jsxs)(t.p,{children:[`С `,(0,u.jsx)(t.code,{children:`onDrop`}),` дополнительно доступны захват узла группы без детей (строка `,(0,u.jsx)(t.code,{children:`'header'`}),`), вложение `,(0,u.jsx)(t.code,{children:`inside`}),` и действия `,(0,u.jsx)(t.code,{children:`custom`}),` и `,(0,u.jsx)(t.code,{children:`outside`}),`. Тип конфигурации проверяет эти сочетания, даже если `,(0,u.jsx)(t.code,{children:`onMove`}),` не задан.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragConfig`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragtargetcontext`,children:`HeaderDragTargetContext`}),`
`,(0,u.jsxs)(t.p,{children:[`Аргумент `,(0,u.jsx)(t.code,{children:`resolveTarget`}),`. При перемещении между уровнями `,(0,u.jsx)(t.code,{children:`hit.header`}),` указывает на заголовок под мышью, а `,(0,u.jsx)(t.code,{children:`candidate`}),` предлагает место на уровне захвата. Верните `,(0,u.jsx)(t.code,{children:`candidate`}),`, чтобы оставить штатное решение.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragTargetContext`}),`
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
`,(0,u.jsx)(t.h2,{id:`headerdragreordertarget`,children:`HeaderDragReorderTarget`}),`
`,(0,u.jsxs)(t.p,{children:[`Штатная цель `,(0,u.jsx)(t.code,{children:`candidate`}),` и допустимое место перестановки без `,(0,u.jsx)(t.code,{children:`onDrop`}),`. Для вставки используйте `,(0,u.jsx)(t.code,{children:`before`}),` или `,(0,u.jsx)(t.code,{children:`after`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragReorderTarget`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragtarget`,children:`HeaderDragTarget`}),`
`,(0,u.jsxs)(t.p,{children:[`Для вставки внутрь группы укажите `,(0,u.jsx)(t.code,{children:`side: 'inside'`}),` и передайте `,(0,u.jsx)(t.code,{children:`onDrop`}),`. Для обычного стыка можно вернуть `,(0,u.jsx)(t.code,{children:`candidate`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragTarget`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragline`,children:`HeaderDragLine`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`edge`}),` задаёт сторону, `,(0,u.jsx)(t.code,{children:`span`}),` — длину линии. Диапазон `,(0,u.jsx)(t.code,{children:`from`}),`–`,(0,u.jsx)(t.code,{children:`to`}),` включает обе границы.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TableCanvas/feature-header-drag/types.ts`,typeName:`HeaderDragLine`}),`
`,(0,u.jsx)(t.h2,{id:`headerdragdroptarget`,children:`HeaderDragDropTarget`}),`
`,(0,u.jsxs)(t.p,{children:[`Для внешней цели `,(0,u.jsx)(t.code,{children:`kind: 'outside'`}),` только `,(0,u.jsx)(t.code,{children:`action: 'hide'`}),` добавляет к превью красную обводку и перечёркнутый глаз. При переносе нескольких колонок появляется счётчик. Для других действий рядом с обычным превью видна подпись `,(0,u.jsx)(t.code,{children:`label`}),` (по умолчанию «За пределами таблицы»). Само действие выполняет приложение в `,(0,u.jsx)(t.code,{children:`onDrop`}),`.`]}),`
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