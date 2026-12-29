import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-N6TN7eO5.js";import{vi as a,yi as o}from"./vendor-BpXYzSAx.js";import{n as s,t as c}from"./TableCanvas.headerDrag.stories-DAgSiXLb.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`перенос-колонок-и-групп`,children:`Перенос колонок и групп`}),`
`,(0,d.jsxs)(t.p,{children:[`Чтобы перемещать колонки и группы за ручку в шапке, включите `,(0,d.jsx)(t.code,{children:`tableConfig.columnsControl.enable`}),`
и передайте `,(0,d.jsx)(t.code,{children:`reorderingHeader: { enable: true }`}),` в том же объекте.
Значение `,(0,d.jsx)(t.code,{children:`reorderingHeader: true`}),` и пропуск поля сохраняют прежний перенос отдельных колонок.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Потяните «Команду» мышью за шесть точек и отпустите после «Плана продаж».
Синяя линия показывает место вставки. Нажмите `,(0,d.jsx)(t.strong,{children:`Esc`}),`, чтобы отменить перенос.
Для работы с клавиатуры сфокусируйте таблицу и нажмите `,(0,d.jsx)(t.strong,{children:`Alt+M`}),`.
В новом режиме начать перенос пером или касанием нельзя.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--groups`,children:`Колонки и группы`}),`.`]}),` За ручку группы перемещается вся ветвь в пределах одного родителя. Отдельная колонка сохраняет свою группу, даже если её вставить между колонками другой группы.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--linked-columns`,children:`Связанные колонки`}),`.`]}),` Укажите в `,(0,d.jsx)(t.code,{children:`linkedColumns`}),` ключи соседних колонок, которые должны перемещаться вместе.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--rules`,children:`Разрешённые места`}),`.`]}),` `,(0,d.jsx)(t.code,{children:`disabledKeys`}),` запрещает захват, но не фиксирует позицию. Допустимые места вставки задают `,(0,d.jsx)(t.code,{children:`rules`}),` и `,(0,d.jsx)(t.code,{children:`canDrop`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`кто-меняет-порядок`,children:`Кто меняет порядок`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию таблица сама переставляет колонки. Используйте `,(0,d.jsx)(t.code,{children:`onMove`}),`, чтобы сохранить новый порядок.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если нужно `,(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--external-drop`,children:`вложить группу`}),`
или `,(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--horizontal-levels`,children:`поменять уровни шапки`}),`,
задайте цель через `,(0,d.jsx)(t.code,{children:`resolveTarget`}),` и примените изменение в `,(0,d.jsx)(t.code,{children:`onDrop`}),`, передав новый `,(0,d.jsx)(t.code,{children:`columnConfig`}),`.
Выберите один обработчик результата — `,(0,d.jsx)(t.code,{children:`onMove`}),` или `,(0,d.jsx)(t.code,{children:`onDrop`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`В `,(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--sidebar`,children:`правой панели`}),` отображаются только конечные колонки. При `,(0,d.jsx)(t.code,{children:`resolveDrag`}),` или `,(0,d.jsx)(t.code,{children:`resolveTarget`}),` перестановка и сброс порядка в списке отключаются. Скрытие и закрепление остаются, если они включены.`]}),`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`onDrop`}),` раздел «Столбцы» скрывается. Если других доступных разделов нет, исчезает и панель.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Вынос за пределы таблицы по умолчанию отменяет перенос. `,(0,d.jsx)(t.a,{href:`?path=/story/organisms-tablecanvas-headerdrag--attribute`,children:`Скрытие колонки или группы`}),` — пример действия приложения.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Код каждого примера доступен по кнопке `,(0,d.jsx)(t.strong,{children:`Show code`}),` под таблицей.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-headerdrag-api--docs`,children:`Типы и параметры HeaderDrag`})}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};