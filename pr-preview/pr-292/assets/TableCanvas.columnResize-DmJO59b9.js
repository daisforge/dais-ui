import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,r,v as i}from"./blocks-2Nyzt_h2.js";import{vi as a,yi as o}from"./vendor-ElFmhiow.js";import{a as s,c,i as l,n as u,o as d,r as f,s as p,t as m}from"./TableCanvas.columnResize.stories-CpzPYpao.js";function h(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(n,{of:p,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`column-resize-minwidth--maxwidth--maxautowidth`,children:`Column Resize (minWidth / maxWidth / maxAutoWidth)`}),`
`,(0,_.jsxs)(t.p,{children:[`Ограничения ширины колонок. Задаются на уровне колонки (`,(0,_.jsx)(t.code,{children:`columnConfig`}),`) или глобально в `,(0,_.jsx)(t.code,{children:`tableConfig`}),`.`]}),`
`,(0,_.jsxs)(t.p,{children:[`В истории «Автоподбор по видимым или всем строкам» можно переключить область
автоподбора и проверить результат двойным кликом по границе колонки. Параметр
`,(0,_.jsx)(t.code,{children:`tableConfig.autoSizeColumnScope`}),` принимает `,(0,_.jsx)(t.code,{children:`visible`}),` (значение по умолчанию) или
`,(0,_.jsx)(t.code,{children:`all`}),`. Режим `,(0,_.jsx)(t.code,{children:`all`}),` проверяет значения во всех строках и может быть затратнее на
больших таблицах. Параметр применяется и при вызове `,(0,_.jsx)(t.code,{children:`remeasureColumns`}),`.`]}),`
`,(0,_.jsx)(t.p,{children:`При наведении на границу изменяемой колонки в шапке сразу появляется линия
толщиной 2 px на высоту шапки (включая групповые строки). Зона наведения
совпадает с зоной курсора изменения ширины: по 5 px с каждой стороны границы.
Когда курсор уходит, линия исчезает без задержки и анимации.`}),`
`,(0,_.jsxs)(t.p,{children:[`При перетаскивании линия проходит на всю высоту таблицы. В обоих состояниях
используется `,(0,_.jsx)(t.code,{children:`outline-accent`}),` текущей темы — тот же цвет, что у рамки выделения.
Поведение включается вместе с `,(0,_.jsx)(t.code,{children:`tableConfig.resizableColumn`}),`; у колонок
с запрещённым ресайзом и фиксированными `,(0,_.jsx)(t.code,{children:`minWidth = maxWidth`}),` hover-линии нет.
На границе со скрытыми колонками в шапке остаётся их собственный индикатор.`]}),`
`,(0,_.jsx)(t.h2,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,(0,_.jsx)(t.pre,{children:(0,_.jsx)(t.code,{className:`language-tsx`,children:`const columnConfig: ColumnConfig<Row>[] = [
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
`,(0,_.jsx)(t.h2,{id:`поля-колонки`,children:`Поля колонки`}),`
`,(0,_.jsx)(t.h3,{id:`minwidth`,children:`minWidth`}),`
`,(0,_.jsx)(t.p,{children:`Минимальная ширина колонки (px). Колонка не может стать уже этого значения — ни при ресайзе мышкой, ни при автоматическом расчёте ширины.`}),`
`,(0,_.jsxs)(t.p,{children:[`У каждой колонки есть ещё минимум по содержимому шапки, он считается автоматически и ниже него колонку сжать нельзя даже с меньшим `,(0,_.jsx)(t.code,{children:`minWidth`}),`. Подробнее в разделе «Минимум по содержимому шапки».`]}),`
`,(0,_.jsx)(t.h3,{id:`maxwidth`,children:`maxWidth`}),`
`,(0,_.jsxs)(t.p,{children:[`Максимальная ширина колонки (px). `,(0,_.jsx)(t.strong,{children:`Жёсткий потолок`}),` — ограничивает всё: и автоматический расчёт ширины, и ручной ресайз мышкой. Колонка никогда не станет шире `,(0,_.jsx)(t.code,{children:`maxWidth`}),`.`]}),`
`,(0,_.jsxs)(t.p,{children:[`Если не задан — берётся глобальный `,(0,_.jsx)(t.code,{children:`maxColumnWidth`}),` из `,(0,_.jsx)(t.code,{children:`tableConfig`}),`.`]}),`
`,(0,_.jsx)(t.h3,{id:`maxautowidth`,children:`maxAutoWidth`}),`
`,(0,_.jsxs)(t.p,{children:[`Максимальная ширина колонки при `,(0,_.jsx)(t.strong,{children:`автоматическом расчёте`}),` (px). `,(0,_.jsx)(t.strong,{children:`Мягкий потолок`}),` — колонка стремится не превышать это значение при автоматическом распределении ширин, но `,(0,_.jsx)(t.strong,{children:`пользователь может растянуть её шире`}),` вручную.`]}),`
`,(0,_.jsxs)(t.p,{children:[`Если не задан — берётся глобальный `,(0,_.jsx)(t.code,{children:`maxColumnAutoWidth`}),` из `,(0,_.jsx)(t.code,{children:`tableConfig`}),`.`]}),`
`,(0,_.jsx)(t.h4,{id:`отличие-maxautowidth-от-maxwidth`,children:`Отличие maxAutoWidth от maxWidth`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`maxWidth`}),` — жёсткий потолок. Ограничивает и автоматическую ширину, и ручной ресайз.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`maxAutoWidth`}),` — мягкий потолок. Ограничивает только автоматическую ширину. Ручной ресайз не ограничен.`]}),`
`]}),`
`,(0,_.jsxs)(t.p,{children:[`Если заданы оба — при автоматическом расчёте берётся `,(0,_.jsx)(t.strong,{children:`меньшее`}),` из двух значений. При ручном ресайзе действует только `,(0,_.jsx)(t.code,{children:`maxWidth`}),`.`]}),`
`,(0,_.jsx)(t.h2,{id:`начальная-ширина`,children:`Начальная ширина`}),`
`,(0,_.jsxs)(t.p,{children:[`Если у колонки задан `,(0,_.jsx)(t.code,{children:`width`}),`, она рендерится с этой шириной (клампится в диапазон `,(0,_.jsx)(t.code,{children:`minWidth`}),`..`,(0,_.jsx)(t.code,{children:`maxWidth`}),`).`]}),`
`,(0,_.jsxs)(t.p,{children:[`Если `,(0,_.jsx)(t.code,{children:`width`}),` не задан — начальная ширина вычисляется автоматически. Колонки без фиксированной ширины заполняют свободное место в контейнере. При этом `,(0,_.jsx)(t.code,{children:`maxAutoWidth`}),` ограничивает, насколько широко колонка может автоматически растянуться.`]}),`
`,(0,_.jsx)(t.h2,{id:`минимум-по-содержимому-шапки`,children:`Минимум по содержимому шапки`}),`
`,(0,_.jsx)(t.p,{children:`Шапка колонки должна оставаться читаемой при любой ширине, поэтому таблица сама считает нижнюю границу ширины колонки. В неё входят:`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`отступы ячейки слева и справа по размеру строки (`,(0,_.jsx)(t.code,{children:`rowSize`}),`);`]}),`
`,(0,_.jsx)(t.li,{children:`иконки слева от названия: пин закреплённой колонки, иконка перетаскивания за шапку, кнопка «раскрыть все» у колонки с подстроками;`}),`
`,(0,_.jsx)(t.li,{children:`место под одну букву названия с многоточием;`}),`
`,(0,_.jsx)(t.li,{children:`кнопки справа от названия: фильтр и сортировка, если они есть у колонки. Кнопки появляются при наведении, но место под них учитывается всегда, иначе при наведении они не поместились бы.`}),`
`]}),`
`,(0,_.jsxs)(t.p,{children:[`Поэтому колонка с фильтром и сортировкой не сожмётся так же узко, как колонка без них, а на большой строке минимум выше, чем на малой. Свой `,(0,_.jsx)(t.code,{children:`minWidth`}),` колонки может только поднять эту границу: значение меньше автоматического минимума не действует. Фиксированный `,(0,_.jsx)(t.code,{children:`width`}),` меньше минимума тоже поднимается до него.`]}),`
`,(0,_.jsx)(t.p,{children:`Если название колонки всё же не помещается, оно сжимается до первой буквы с многоточием, а полное название показывается в тултипе.`}),`
`,(0,_.jsx)(t.h2,{id:`глобальные-ограничения`,children:`Глобальные ограничения`}),`
`,(0,_.jsxs)(t.p,{children:[`В `,(0,_.jsx)(t.code,{children:`tableConfig`}),` можно задать ограничения по умолчанию для всех колонок:`]}),`
`,(0,_.jsx)(t.pre,{children:(0,_.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    minColumnWidth: 80,
    maxColumnWidth: 600,
    maxColumnAutoWidth: 400,
  }}
  columnConfig={columnConfig}
  rows={rows}
/>
`})}),`
`,(0,_.jsxs)(t.p,{children:[`Если у конкретной колонки задано своё значение (`,(0,_.jsx)(t.code,{children:`minWidth`}),`, `,(0,_.jsx)(t.code,{children:`maxWidth`}),`, `,(0,_.jsx)(t.code,{children:`maxAutoWidth`}),`), оно перебивает глобальное.`]}),`
`,(0,_.jsxs)(t.p,{children:[`Глобальный `,(0,_.jsx)(t.code,{children:`minColumnWidth`}),` на колонки с данными сейчас не действует: у каждой такой колонки минимум всегда считается по содержимому шапки, и он приоритетнее. Параметр влияет только на служебные колонки.`]}),`
`,(0,_.jsx)(t.h2,{id:`приоритеты`,children:`Приоритеты`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`Колоночные значения (`,(0,_.jsx)(t.code,{children:`minWidth`}),`, `,(0,_.jsx)(t.code,{children:`maxWidth`}),`, `,(0,_.jsx)(t.code,{children:`maxAutoWidth`}),`) приоритетнее глобальных из `,(0,_.jsx)(t.code,{children:`tableConfig`})]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`minWidth`}),` не может быть ниже автоматического минимума по содержимому шапки`]}),`
`,(0,_.jsxs)(t.li,{children:[`Если `,(0,_.jsx)(t.code,{children:`minWidth`}),` больше `,(0,_.jsx)(t.code,{children:`maxWidth`}),`, приоритет у `,(0,_.jsx)(t.code,{children:`minWidth`})]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`maxAutoWidth`}),` не влияет на ручной ресайз — пользователь всегда может растянуть колонку шире`]}),`
`]}),`
`,(0,_.jsxs)(t.p,{children:[`Полная типизация колонок: `,(0,_.jsx)(t.a,{href:`?path=/docs/organisms-tablecanvas-api-columnconfig--docs`,children:`columnConfig API`}),`.`]}),`
`,(0,_.jsx)(t.h3,{id:`minwidth--maxwidth`,children:`minWidth / maxWidth`}),`
`,(0,_.jsx)(r,{of:d}),`
`,(0,_.jsx)(t.h3,{id:`автоподбор-по-видимым-или-всем-строкам`,children:`Автоподбор по видимым или всем строкам`}),`
`,(0,_.jsx)(r,{of:m}),`
`,(0,_.jsx)(t.h4,{id:`итоговые-строки`,children:`Итоговые строки`}),`
`,(0,_.jsx)(t.p,{children:`Для итоговых Canvas-ячеек колбэки измерения обычных строк не вызываются,
поскольку итоговая строка может иметь другой тип данных. Их текст через эти
колбэки при автоподборе не учитывается.`}),`
`,(0,_.jsx)(t.h3,{id:`maxautowidth--базовый`,children:`maxAutoWidth — базовый`}),`
`,(0,_.jsx)(r,{of:f}),`
`,(0,_.jsx)(t.h3,{id:`maxautowidth--maxwidth-комбинация`,children:`maxAutoWidth + maxWidth (комбинация)`}),`
`,(0,_.jsx)(r,{of:s}),`
`,(0,_.jsx)(t.h3,{id:`maxcolumnautowidth-глобальный`,children:`maxColumnAutoWidth (глобальный)`}),`
`,(0,_.jsx)(r,{of:l}),`
`,(0,_.jsx)(t.h3,{id:`maxautowidth-не-ограничивает-ручной-ресайз`,children:`maxAutoWidth не ограничивает ручной ресайз`}),`
`,(0,_.jsx)(r,{of:u})]})}function g(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),a(),i(),c()})))()}v();export{g as default};