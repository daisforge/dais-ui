import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-2Nyzt_h2.js";import{vi as a,yi as o}from"./vendor-ElFmhiow.js";import{n as s,t as c}from"./TableCanvas.columnResize.stories-UJ8ND4M4.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`column-resize-minwidth--maxwidth--maxautowidth`,children:`Column Resize (minWidth / maxWidth / maxAutoWidth)`}),`
`,(0,d.jsxs)(t.p,{children:[`Ограничения ширины колонок. Задаются на уровне колонки (`,(0,d.jsx)(t.code,{children:`columnConfig`}),`) или глобально в `,(0,d.jsx)(t.code,{children:`tableConfig`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В истории «Автоподбор по видимым или всем строкам» можно переключить область
автоподбора и проверить результат двойным кликом по границе колонки. Параметр
`,(0,d.jsx)(t.code,{children:`tableConfig.autoSizeColumnScope`}),` принимает `,(0,d.jsx)(t.code,{children:`visible`}),` (значение по умолчанию) или
`,(0,d.jsx)(t.code,{children:`all`}),`. Режим `,(0,d.jsx)(t.code,{children:`all`}),` проверяет значения во всех строках и может быть затратнее на
больших таблицах. Параметр применяется и при вызове `,(0,d.jsx)(t.code,{children:`remeasureColumns`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`tableConfig.autoSizeSelectedColumns: true`}),` включает автоподбор всех выбранных
изменяемых колонок по двойному клику на границе одной из них. Каждая колонка
измеряется отдельно. Поддерживаются Shift и Command/Ctrl. По умолчанию опция
выключена, автоподбор меняет только колонку под курсором.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для Canvas-ячеек можно передать `,(0,d.jsx)(t.code,{children:`getAutoSizeCellText`}),`, чтобы автоподбор
измерял текст напрямую, без вызова `,(0,d.jsx)(t.code,{children:`renderCell`}),`. Дополнительные отступы и
ширина передаются через `,(0,d.jsx)(t.code,{children:`getAutoSizeCellExtraWidth`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import {
  Canvas,
  type ColumnConfig,
} from '@daisforge/ui/components/TableCanvas';

type Row = { title: string };

const column: ColumnConfig<Row> = {
  key: 'title',
  name: 'Название',
  renderCell: ({ row }) => <Canvas.Text>{row.title}</Canvas.Text>,
  getAutoSizeCellText: (row) => row.title,
  getAutoSizeCellExtraWidth: () => 24,
};
`})}),`
`,(0,d.jsxs)(t.p,{children:[`В режиме `,(0,d.jsx)(t.code,{children:`all`}),` для Canvas-колонок рекомендуется задавать
`,(0,d.jsx)(t.code,{children:`getAutoSizeCellText`}),`: без него `,(0,d.jsx)(t.code,{children:`renderCell`}),` вызывается для каждой строки,
что может быть лишней работой и запускать побочные эффекты пользовательского
рендера. Возврат `,(0,d.jsx)(t.code,{children:`undefined`}),` оставляет обычный путь измерения конкретной ячейки.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Колбэки `,(0,d.jsx)(t.code,{children:`tableConfig.onColumnResizeStart`}),` и `,(0,d.jsx)(t.code,{children:`tableConfig.onColumnResizeEnd`}),`
сообщают о начале и завершении ручного изменения ширины и позволяют отличать
ручной ресайз от асинхронного автоподбора.
Это относится и к прямым потребителям `,(0,d.jsx)(t.code,{children:`TableGlide`}),`: `,(0,d.jsx)(t.code,{children:`onColumnResizeStart`}),`
вызывается перед первым изменением ширины, с исходными аргументами Glide,
а `,(0,d.jsx)(t.code,{children:`onColumnResizeEnd`}),` — после изменения. Клик по границе без движения не
вызывает эти события.`]}),`
`,(0,d.jsx)(t.p,{children:`При наведении на границу изменяемой колонки в шапке сразу появляется линия
толщиной 2 px на высоту шапки (включая групповые строки). Зона наведения
совпадает с зоной курсора изменения ширины: по 5 px с каждой стороны границы.
Когда курсор уходит, линия исчезает без задержки и анимации.`}),`
`,(0,d.jsxs)(t.p,{children:[`При перетаскивании линия проходит на всю высоту таблицы. В обоих состояниях
используется `,(0,d.jsx)(t.code,{children:`outline-accent`}),` текущей темы — тот же цвет, что у рамки выделения.
Поведение включается вместе с `,(0,d.jsx)(t.code,{children:`tableConfig.resizableColumn`}),`; у колонок
с запрещённым ресайзом и фиксированными `,(0,d.jsx)(t.code,{children:`minWidth = maxWidth`}),` hover-линии нет.
На границе со скрытыми колонками в шапке остаётся их собственный индикатор.`]}),`
`,(0,d.jsx)(t.h2,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const columnConfig: ColumnConfig<Row>[] = [
  {
    key: 'name',
    name: 'Название',
    width: 250,
    minWidth: 150,
    maxWidth: 400,
  },
  {
    key: 'description',
    name: 'Описание',
    maxAutoWidth: 500,
  },
];
`})}),`
`,(0,d.jsx)(t.h2,{id:`поля-колонки`,children:`Поля колонки`}),`
`,(0,d.jsx)(t.h3,{id:`minwidth`,children:`minWidth`}),`
`,(0,d.jsx)(t.p,{children:`Минимальная ширина колонки (px). Колонка не может стать уже этого значения — ни при ресайзе мышкой, ни при автоматическом расчёте ширины.`}),`
`,(0,d.jsxs)(t.p,{children:[`У каждой колонки есть ещё минимум по содержимому шапки, он считается автоматически и ниже него колонку сжать нельзя даже с меньшим `,(0,d.jsx)(t.code,{children:`minWidth`}),`. Подробнее в разделе «Минимум по содержимому шапки».`]}),`
`,(0,d.jsx)(t.h3,{id:`maxwidth`,children:`maxWidth`}),`
`,(0,d.jsxs)(t.p,{children:[`Максимальная ширина колонки (px). `,(0,d.jsx)(t.strong,{children:`Жёсткий потолок`}),` — ограничивает всё: и автоматический расчёт ширины, и ручной ресайз мышкой. Колонка никогда не станет шире `,(0,d.jsx)(t.code,{children:`maxWidth`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если не задан — берётся глобальный `,(0,d.jsx)(t.code,{children:`maxColumnWidth`}),` из `,(0,d.jsx)(t.code,{children:`tableConfig`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`maxautowidth`,children:`maxAutoWidth`}),`
`,(0,d.jsxs)(t.p,{children:[`Максимальная ширина колонки при `,(0,d.jsx)(t.strong,{children:`автоматическом расчёте`}),` (px). `,(0,d.jsx)(t.strong,{children:`Мягкий потолок`}),` — колонка стремится не превышать это значение при автоматическом распределении ширин, но `,(0,d.jsx)(t.strong,{children:`пользователь может растянуть её шире`}),` вручную.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если не задан — берётся глобальный `,(0,d.jsx)(t.code,{children:`maxColumnAutoWidth`}),` из `,(0,d.jsx)(t.code,{children:`tableConfig`}),`.`]}),`
`,(0,d.jsx)(t.h4,{id:`отличие-maxautowidth-от-maxwidth`,children:`Отличие maxAutoWidth от maxWidth`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`maxWidth`}),` — жёсткий потолок. Ограничивает и автоматическую ширину, и ручной ресайз.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`maxAutoWidth`}),` — мягкий потолок. Ограничивает только автоматическую ширину. Ручной ресайз не ограничен.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если заданы оба — при автоматическом расчёте берётся `,(0,d.jsx)(t.strong,{children:`меньшее`}),` из двух значений. При ручном ресайзе действует только `,(0,d.jsx)(t.code,{children:`maxWidth`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`начальная-ширина`,children:`Начальная ширина`}),`
`,(0,d.jsxs)(t.p,{children:[`Если у колонки задан `,(0,d.jsx)(t.code,{children:`width`}),`, она рендерится с этой шириной (клампится в диапазон `,(0,d.jsx)(t.code,{children:`minWidth`}),`..`,(0,d.jsx)(t.code,{children:`maxWidth`}),`).`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если `,(0,d.jsx)(t.code,{children:`width`}),` не задан — начальная ширина вычисляется автоматически. Колонки без фиксированной ширины заполняют свободное место в контейнере. При этом `,(0,d.jsx)(t.code,{children:`maxAutoWidth`}),` ограничивает, насколько широко колонка может автоматически растянуться.`]}),`
`,(0,d.jsx)(t.h2,{id:`минимум-по-содержимому-шапки`,children:`Минимум по содержимому шапки`}),`
`,(0,d.jsx)(t.p,{children:`Шапка колонки должна оставаться читаемой при любой ширине, поэтому таблица сама считает нижнюю границу ширины колонки. В неё входят:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`отступы ячейки слева и справа по размеру строки (`,(0,d.jsx)(t.code,{children:`rowSize`}),`);`]}),`
`,(0,d.jsx)(t.li,{children:`иконки слева от названия: пин закреплённой колонки, иконка перетаскивания за шапку, кнопка «раскрыть все» у колонки с подстроками;`}),`
`,(0,d.jsx)(t.li,{children:`место под одну букву названия с многоточием;`}),`
`,(0,d.jsx)(t.li,{children:`кнопки справа от названия: фильтр и сортировка, если они есть у колонки. Кнопки появляются при наведении, но место под них учитывается всегда, иначе при наведении они не поместились бы.`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Поэтому колонка с фильтром и сортировкой не сожмётся так же узко, как колонка без них, а на большой строке минимум выше, чем на малой. Свой `,(0,d.jsx)(t.code,{children:`minWidth`}),` колонки может только поднять эту границу: значение меньше автоматического минимума не действует. Фиксированный `,(0,d.jsx)(t.code,{children:`width`}),` меньше минимума тоже поднимается до него.`]}),`
`,(0,d.jsx)(t.p,{children:`Если название колонки всё же не помещается, оно сжимается до первой буквы с многоточием, а полное название показывается в тултипе.`}),`
`,(0,d.jsx)(t.h2,{id:`глобальные-ограничения`,children:`Глобальные ограничения`}),`
`,(0,d.jsxs)(t.p,{children:[`В `,(0,d.jsx)(t.code,{children:`tableConfig`}),` можно задать ограничения по умолчанию для всех колонок:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    minColumnWidth: 80,
    maxColumnWidth: 600,
    maxColumnAutoWidth: 400,
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если у конкретной колонки задано своё значение (`,(0,d.jsx)(t.code,{children:`minWidth`}),`, `,(0,d.jsx)(t.code,{children:`maxWidth`}),`, `,(0,d.jsx)(t.code,{children:`maxAutoWidth`}),`), оно перебивает глобальное.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Глобальный `,(0,d.jsx)(t.code,{children:`minColumnWidth`}),` на колонки с данными сейчас не действует: у каждой такой колонки минимум всегда считается по содержимому шапки, и он приоритетнее. Параметр влияет только на служебные колонки.`]}),`
`,(0,d.jsx)(t.h2,{id:`приоритеты`,children:`Приоритеты`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Колоночные значения (`,(0,d.jsx)(t.code,{children:`minWidth`}),`, `,(0,d.jsx)(t.code,{children:`maxWidth`}),`, `,(0,d.jsx)(t.code,{children:`maxAutoWidth`}),`) приоритетнее глобальных из `,(0,d.jsx)(t.code,{children:`tableConfig`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`minWidth`}),` не может быть ниже автоматического минимума по содержимому шапки`]}),`
`,(0,d.jsxs)(t.li,{children:[`Если `,(0,d.jsx)(t.code,{children:`minWidth`}),` больше `,(0,d.jsx)(t.code,{children:`maxWidth`}),`, приоритет у `,(0,d.jsx)(t.code,{children:`minWidth`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`maxAutoWidth`}),` не влияет на ручной ресайз — пользователь всегда может растянуть колонку шире`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Для итоговых Canvas-ячеек колбэки измерения обычных строк не вызываются,
поскольку итоговая строка может иметь другой тип данных. Их текст через эти
колбэки при автоподборе не учитывается. В проверочном сценарии текстовая
итоговая Canvas-ячейка даёт ширину 570 px в режиме `,(0,d.jsx)(t.code,{children:`all`}),`. В режиме `,(0,d.jsx)(t.code,{children:`visible`}),`
итоговая строка не входит в область измерения, и ширина остаётся 56 px.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Полная типизация колонок: `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-api-columnconfig--docs`,children:`columnConfig API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};