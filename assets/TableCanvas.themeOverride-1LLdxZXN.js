import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./TableCanvas.themeOverride.stories-DjFGM_mD.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`theme-override`,children:`Theme Override`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`columnConfig.themeOverride`})}),`
`,(0,d.jsxs)(t.p,{children:[`Переопределение визуальных свойств ячейки на уровне колоночного конфига. Колбэк вызывается для каждой ячейки колонки и возвращает частичный override темы (`,(0,d.jsx)(t.code,{children:`Partial<Theme>`}),`), либо `,(0,d.jsx)(t.code,{children:`undefined`}),`, если для ячейки переопределение не нужно.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`bgCell`}),` — цвет фона ячейки (рисуется нативно, закрашивает всю площадь ячейки, включая паддинги)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`cellHorizontalPadding`}),` — горизонтальные отступы контента ячейки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`cellVerticalPadding`}),` — вертикальные отступы контента ячейки`]}),`
`,(0,d.jsxs)(t.li,{children:[`Колбэк получает `,(0,d.jsx)(t.code,{children:`cellInfo`}),` (row, column, ctxs, theme) и `,(0,d.jsx)(t.code,{children:`lvl`}),` — уровень вложенности subRow (0 для корневых строк, 1+ для дочерних)`]}),`
`,(0,d.jsx)(t.li,{children:`Условное поведение: можно менять стили в зависимости от данных строки или уровня вложенности`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`сигнатура`,children:`Сигнатура`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`themeOverride?: (
  cellInfo: CellInfo<Row, SummRow, CustomCtxs>,
  lvl: number
) => CellThemeOverrideResult | undefined;
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsx)(t.h3,{id:`обычные-колонки`,children:`Обычные колонки`}),`
`,(0,d.jsxs)(t.p,{children:[`Для колонок без `,(0,d.jsx)(t.code,{children:`subRow.isColumnWithArrow`}),` `,(0,d.jsx)(t.code,{children:`cellHorizontalPadding`}),` через `,(0,d.jsx)(t.code,{children:`themeOverride`}),` применяется напрямую и одинаково на всех уровнях вложенности (root и subRows). Левый и правый паддинги получают точное значение из override.`]}),`
`,(0,d.jsx)(t.h3,{id:`tree-колонки-с-шевроном-раскрытия`,children:`Tree-колонки (с шевроном раскрытия)`}),`
`,(0,d.jsxs)(t.p,{children:[`Для колонок с `,(0,d.jsx)(t.code,{children:`subRow.isColumnWithArrow: true`}),` левый край ячейки рассчитывается формулой `,(0,d.jsx)(t.code,{children:`cellHorizontalPadding + step * lvl`}),`, где шаг зависит от размера строки: `,(0,d.jsx)(t.code,{children:`big`}),` — 50 (16 → 66 → 116 → 166 px), `,(0,d.jsx)(t.code,{children:`medium`}),` — 36 (6 → 42 → 78 → 114 px), `,(0,d.jsx)(t.code,{children:`small`}),` — 28 (4 → 32 → 60 → 88 px). Отступ зависит только от уровня вложенности и не зависит от наличия шеврона, поэтому текст дочерней строки всегда правее текста родителя. Шеврон рисуется иконкой без пустого места слева: раскрытый `,(0,d.jsx)(t.code,{children:`∨`}),` начинается ровно на линии уровня (там же, где текст соседнего листа), у свёрнутого `,(0,d.jsx)(t.code,{children:`>`}),` небольшой отступ, чтобы при раскрытии не было скачка. Справа от шеврона места столько же, сколько у исходной иконки, поэтому расстояние до текста прежнее. Двойной шеврон в шапке (`,(0,d.jsx)(t.code,{children:`раскрыть/скрыть все строки`}),`) построен так же и стоит на линии свёрнутого шеврона строки, а заголовок колонки — над текстом строк верхнего уровня. Override влияет на левый край, но итоговое значение `,(0,d.jsx)(t.code,{children:`= override + offsets`}),`, а не ровно значение override. Правый край и `,(0,d.jsx)(t.code,{children:`bgCell`}),` для tree-колонок работают как обычно.`]}),`
`,(0,d.jsx)(t.h3,{id:`кастомный-rendercell`,children:`Кастомный renderCell`}),`
`,(0,d.jsxs)(t.p,{children:[`Для колонок с `,(0,d.jsx)(t.code,{children:`renderCell`}),` системная обёртка с паддингом не добавляется. Разработчик сам управляет отступами через `,(0,d.jsx)(t.code,{children:`theme.cellHorizontalPadding`}),` внутри своего renderCell.`]}),`
`,(0,d.jsx)(t.h3,{id:`bgcell`,children:`bgCell`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`bgCell`}),` рисуется нативно на уровне самой таблицы. Фон закрашивает всю ячейку целиком, включая области паддингов и любых обёрток.`]}),`
`,(0,d.jsx)(t.p,{children:`Цвет задаётся только в этих записях, для них таблица сама считает цвет под курсором и при выделении:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`hex: `,(0,d.jsx)(t.code,{children:`#RGB`}),`, `,(0,d.jsx)(t.code,{children:`#RGBA`}),`, `,(0,d.jsx)(t.code,{children:`#RRGGBB`}),`, `,(0,d.jsx)(t.code,{children:`#RRGGBBAA`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`rgb()`}),` и `,(0,d.jsx)(t.code,{children:`rgba()`})]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Полупрозрачный цвет кладётся на фон ячейки темы и дальше ведёт себя как непрозрачный, поэтому зебра и фон строки сквозь него не видны.`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`hsl()`}),`, `,(0,d.jsx)(t.code,{children:`var()`}),`, названия цветов и другие записи не поддерживаются: в консоли появится предупреждение, а ячейка останется без цвета под курсором и при выделении.`]}),`
`,(0,d.jsx)(t.h2,{id:`см-также`,children:`См. также`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`getRowThemeOverride`}),` — нативный API таблицы для переопределения темы `,(0,d.jsx)(t.strong,{children:`строки целиком`}),` (по индексу строки, без cellInfo). Используется для подсветки summary-строк и selected-строк. Если нужен row-level эффект (например, "выделенная строка целиком") — используйте этот механизм, а не `,(0,d.jsx)(t.code,{children:`themeOverride`}),` на каждой ячейке.`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-themeoverride-api--docs`,children:`Theme Override API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};