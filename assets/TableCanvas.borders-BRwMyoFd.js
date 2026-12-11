import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./TableCanvas.borders.stories-6wBE-4Q0.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`borders-tablecanvas`,children:`Borders (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.borders`})}),`
`,(0,d.jsx)(t.p,{children:`Управление линиями сетки таблицы: их включение и выключение.`}),`
`,(0,d.jsx)(t.p,{children:`Настраивается на четырёх уровнях, от общего к точечному. Каждый следующий уровень
сильнее предыдущего: настройка ячейки важнее настройки колонки и строки, а те
важнее общих настроек.`}),`
`,(0,d.jsx)(t.h2,{id:`уровни`,children:`Уровни`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`вся таблица`}),` — `,(0,d.jsx)(t.code,{children:`borders.vertical`}),` и `,(0,d.jsx)(t.code,{children:`borders.horizontal`}),`: убрать все
вертикальные или все горизонтальные линии тела (по умолчанию линии есть);`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`колонка`}),` — `,(0,d.jsx)(t.code,{children:`borders.getVerticalBorder`}),`: вернуть для колонки `,(0,d.jsx)(t.code,{children:`true`}),` или
`,(0,d.jsx)(t.code,{children:`false`}),`, чтобы переопределить общую настройку вертикалей, или `,(0,d.jsx)(t.code,{children:`undefined`}),`,
чтобы оставить её (например, убрать разделитель справа от одной колонки);`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`строка`}),` — `,(0,d.jsx)(t.code,{children:`borders.getHorizontalBorder`}),`: вернуть для строки `,(0,d.jsx)(t.code,{children:`true`}),` или
`,(0,d.jsx)(t.code,{children:`false`}),`, чтобы переопределить общую настройку горизонталей, или `,(0,d.jsx)(t.code,{children:`undefined`}),`,
чтобы оставить её;`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`ячейка`}),` — `,(0,d.jsx)(t.code,{children:`borders.getCellBorder`}),`: включить или выключить каждую из
четырёх сторон рамки ячейки; для ячеек без переопределений вернуть `,(0,d.jsx)(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`точечные-колбэки`,children:`Точечные колбэки`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`getHorizontalBorder`}),` и `,(0,d.jsx)(t.code,{children:`getCellBorder`}),` получают саму строку (`,(0,d.jsx)(t.code,{children:`row`}),`), её индекс
(`,(0,d.jsx)(t.code,{children:`rowIndex`}),`) и уровень вложенности subRows (`,(0,d.jsx)(t.code,{children:`treeLvl`}),`, где `,(0,d.jsx)(t.code,{children:`0`}),` это корень). При
раскрытии дерева индексы строк сдвигаются, поэтому настройку удобно привязывать к
строке или к уровню, а не к номеру. Для summary-строк колбэки не вызываются.`]}),`
`,(0,d.jsx)(t.p,{children:`Типичные сценарии:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`выключить все линии и точечно дорисовать нужные (например, только контур
объединённого блока);`}),`
`,(0,d.jsxs)(t.li,{children:[`оставить горизонтали, но не рисовать их внутри раскрытых subRows
(`,(0,d.jsx)(t.code,{children:`treeLvl > 0`}),` вернуть `,(0,d.jsx)(t.code,{children:`false`}),`), чтобы родитель с детьми выглядел цельным.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`объединённые-ячейки`,children:`Объединённые ячейки`}),`
`,(0,d.jsxs)(t.p,{children:[`Внутрь объединённого блока линии не рисуются никогда: остаётся только внешний
контур. Чтобы оформить рамку блока, задавайте стороны у его крайних ячеек через
`,(0,d.jsx)(t.code,{children:`getCellBorder`}),` — внутренние рамки всё равно отсекаются.`]}),`
`,(0,d.jsx)(t.h2,{id:`итоговые-summary-строки`,children:`Итоговые (summary) строки`}),`
`,(0,d.jsxs)(t.p,{children:[`Настройки вертикали действуют и на итоговую строку: разделители колонок проходят
через неё насквозь, а `,(0,d.jsx)(t.code,{children:`getVerticalBorder`}),` убирает разделитель у выбранной колонки
и в теле, и в итоге.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Точечные горизонтали (`,(0,d.jsx)(t.code,{children:`getHorizontalBorder`}),`) и рамки отдельных ячеек
(`,(0,d.jsx)(t.code,{children:`getCellBorder`}),`) в итоговых строках пока не поддержаны: на их линии влияют только
по-колоночная вертикаль и общие настройки. Полное управление линиями внутри
итоговых строк появится позже.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-borders-api--docs`,children:`Borders API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};