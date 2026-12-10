import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-xh4wf6Ng.js";import{Tn as a,wn as o}from"./vendor-Dag4UjK7.js";import{n as s,t as c}from"./TableCanvas.columnsGrouping.stories-BpIGOnH5.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`columnsgrouping-tablecanvas`,children:`ColumnsGrouping (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`columnConfig.children`})}),`
`,(0,d.jsx)(t.p,{children:`Группировка колонок — вложенная структура шапки таблицы. Позволяет объединять несколько колонок под одним общим заголовком, создавая иерархию в шапке.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Поддержка многоуровневой вложенности (2, 3+ уровня)`}),`
`,(0,d.jsxs)(t.li,{children:[`Совместимость с `,(0,d.jsx)(t.code,{children:`columnsControl`}),`, `,(0,d.jsx)(t.code,{children:`resizableColumn`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомизация `,(0,d.jsx)(t.code,{children:`name`}),` через `,(0,d.jsx)(t.code,{children:`ReactNode`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`как-работает`,children:`Как работает`}),`
`,(0,d.jsxs)(t.p,{children:[`Для создания группы колонок используется `,(0,d.jsx)(t.code,{children:`ColumnGroupConfig`}),` вместо обычного `,(0,d.jsx)(t.code,{children:`ColumnConfig`}),`. Группа определяется наличием ключа `,(0,d.jsx)(t.code,{children:`children`}),`, в котором перечисляются дочерние колонки или вложенные группы.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const columnConfig = [
  {
    name: 'Основные данные',
    children: [
      { key: 'name', name: 'Имя' },
      { key: 'age', name: 'Возраст' },
    ],
  },
  {
    name: 'Статистика',
    children: [
      { key: 'score', name: 'Баллы' },
      { key: 'rank', name: 'Ранг' },
    ],
  },
];
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Группа не имеет собственного `,(0,d.jsx)(t.code,{children:`key`}),` — это чисто визуальный элемент шапки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`name`}),` группы может быть строкой или `,(0,d.jsx)(t.code,{children:`ReactNode`}),` для кастомного рендера`]}),`
`,(0,d.jsxs)(t.li,{children:[`При использовании с `,(0,d.jsx)(t.code,{children:`columnsControl`}),` скрытие/показ работает на уровне дочерних колонок, не на уровне группы`]}),`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`resizableColumn`}),` ресайз работает на уровне дочерних колонок`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`слияние-ячеек-шапки-squashemptycells`,children:`Слияние ячеек шапки (squashEmptyCells)`}),`
`,(0,d.jsxs)(t.p,{children:[`В многоуровневой шапке рядом с группами остаются пустые ячейки: у одиночной колонки без группы — пустая полоса СВЕРХУ, у «мелкой» группы (под которой нет более глубоких подгрупп) — пустая полоса СНИЗУ. `,(0,d.jsx)(t.code,{children:`tableConfig.columnsGrouping.squashEmptyCells`}),` схлопывает их: одиночная колонка тянется вверх, мелкая группа — вниз, всё одной ячейкой без пустых полос. `,(0,d.jsx)(t.strong,{children:`Включено по умолчанию`}),`; выключить — `,(0,d.jsx)(t.code,{children:`squashEmptyCells: false`}),`.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{ columnsGrouping: { squashEmptyCells: true } }}
`})}),`
`,(0,d.jsx)(t.p,{children:`Один переключатель на всю таблицу — не нужно решать по каждой колонке/группе. Пример с тумблером — стори «Группировка (squash)».`}),`
`,(0,d.jsx)(t.h3,{id:`выравнивание-заголовка-в-слитой-ячейке`,children:`Выравнивание заголовка в слитой ячейке`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`squashedHeaderAlign: { horizontal, vertical }`}),` задаёт положение текста в слитой ячейке:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`дефолт на таблице — `,(0,d.jsx)(t.code,{children:`tableConfig.columnsGrouping.squashedHeaderAlign`}),`;`]}),`
`,(0,d.jsxs)(t.li,{children:[`точечно на колонке (лист) — `,(0,d.jsx)(t.code,{children:`columnConfig[].squashedHeaderAlign`}),`;`]}),`
`,(0,d.jsxs)(t.li,{children:[`точечно на группе — `,(0,d.jsx)(t.code,{children:`ColumnGroupConfig.squashedHeaderAlign`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Значение на колонке или группе перекрывает табличный дефолт.`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`horizontal`}),` — `,(0,d.jsx)(t.code,{children:`left | center | right`}),`; `,(0,d.jsx)(t.code,{children:`vertical`}),` — `,(0,d.jsx)(t.code,{children:`top | center | bottom`}),`. Дефолт — `,(0,d.jsx)(t.code,{children:`left`}),` / по центру по высоте. Действует только на слитой шапке. Пример — стори «Выравнивание заголовка».`]}),`
`,(0,d.jsx)(t.h3,{id:`кастомный-контент-в-слитой-шапке`,children:`Кастомный контент в слитой шапке`}),`
`,(0,d.jsxs)(t.p,{children:[`Если `,(0,d.jsx)(t.code,{children:`name`}),` колонки или группы — canvas-элемент (`,(0,d.jsx)(t.code,{children:`Canvas.Text`}),` / `,(0,d.jsx)(t.code,{children:`Canvas.Container`}),`), в слитой шапке он центрируется по всей высоте объединённой ячейки. Пример — группа с кастомным `,(0,d.jsx)(t.code,{children:`name`}),` в стори «Группировка (squash)».`]}),`
`,(0,d.jsx)(t.h3,{id:`реордер-и-группы`,children:`Реордер и группы`}),`
`,(0,d.jsxs)(t.p,{children:[`Слияние совместимо с реордером колонок за шапку (`,(0,d.jsx)(t.code,{children:`columnsControl.reorderingHeader`}),`, включён по умолчанию при `,(0,d.jsx)(t.code,{children:`columnsControl.enable`}),`). Drag-иконка показывается на листовых колонках, у групп своей нет — перетаскиваются листья.`]}),`
`,(0,d.jsx)(t.h2,{id:`клик-по-заголовку-группы`,children:`Клик по заголовку группы`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`tableConfig.onGroupHeaderClicked(colIndex, { key, children }, event)`}),` и
`,(0,d.jsx)(t.code,{children:`tableConfig.onGroupHeaderContextMenu(colIndex, { key, children }, event)`}),` — клик
и правый клик по заголовку группы. Второй аргумент — группа уровня, по которому
кликнули, из `,(0,d.jsx)(t.code,{children:`columnConfig`}),`: `,(0,d.jsx)(t.code,{children:`key`}),` и `,(0,d.jsx)(t.code,{children:`children`}),` (вложенные колонки и подгруппы).
`,(0,d.jsx)(t.code,{children:`event`}),` — событие glide, в `,(0,d.jsx)(t.code,{children:`event.group`}),` тот же ключ.
`,(0,d.jsx)(t.code,{children:`colIndex`}),` — индекс колонки в координатах грида: служебные колонки слева
(нумерация `,(0,d.jsx)(t.code,{children:`rowMarkers`}),`, чекбоксы `,(0,d.jsx)(t.code,{children:`selecting`}),`) входят в счёт.`]}),`
`,(0,d.jsx)(t.li,{children:`Клик по группе выделяет её колонки (если включено выделение колонок).`}),`
`,(0,d.jsxs)(t.li,{children:[`Canvas-элементы в кастомном `,(0,d.jsx)(t.code,{children:`name`}),` группы получают клик первыми, как в листовой
шапке: кнопка с `,(0,d.jsx)(t.code,{children:`interaction={{ selection: 'keep', cellClick: 'stop' }}`}),`
обрабатывает клик сама, группа при этом не выделяется и обработчик группы не
вызывается. Пример — стори «Клик по заголовку группы».`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`ограничения--edge-кейсы`,children:`Ограничения / edge-кейсы`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Слияние имеет смысл при наличии групп в шапке (иначе групп-рядов нет и сливать нечего).`}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`squashedHeaderAlign`}),` действует только на слитой шапке (при `,(0,d.jsx)(t.code,{children:`squashEmptyCells`}),`).`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-columnsgrouping-api--docs`,children:`ColumnsGrouping API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};