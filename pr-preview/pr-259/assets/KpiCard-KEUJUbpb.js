import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{a as n,f as r,r as i,v as a}from"./blocks-DpUyW564.js";import{Tn as o,wn as s}from"./vendor-gP4HEvQ1.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./KpiCard.stories-DLomTPM8.js";function m(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(r,{of:p,name:`Docs`}),`
`,(0,g.jsx)(t.h1,{id:`kpicard`,children:`KpiCard`}),`
`,(0,g.jsx)(t.p,{children:`Карточка для показателей на дашборде показывает текущее значение, сравнение с базой, мини-график или выполнение плана.`}),`
`,(0,g.jsx)(t.h2,{id:`когда-использовать`,children:`Когда использовать`}),`
`,(0,g.jsxs)(t.p,{children:[`Выберите KpiCard, если пользователю нужно быстро оценить один показатель. Для интерактивного просмотра периодов, сравнения нескольких рядов и прогноза используйте `,(0,g.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-trendcard--docs`,children:`TrendCard`}),`.`]}),`
`,(0,g.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[`Одно число использует `,(0,g.jsx)(t.code,{children:`value`}),` и единицу измерения из `,(0,g.jsx)(t.code,{children:`unit`}),`.`]}),`
`,(0,g.jsxs)(t.li,{children:[`Сравнение использует базу и подпись из `,(0,g.jsx)(t.code,{children:`compare`}),`.`]}),`
`,(0,g.jsxs)(t.li,{children:[`Мини-график показывает историю из `,(0,g.jsx)(t.code,{children:`series`}),`.`]}),`
`,(0,g.jsxs)(t.li,{children:[`Шкала показывает выполнение `,(0,g.jsx)(t.code,{children:`plan`}),` и плановый темп из `,(0,g.jsx)(t.code,{children:`expected`}),`.`]}),`
`]}),`
`,(0,g.jsx)(t.h2,{id:`данные`,children:`Данные`}),`
`,(0,g.jsxs)(t.p,{children:[`KpiCard показывает один показатель, поэтому его заголовок, значение и единица измерения передаются напрямую через `,(0,g.jsx)(t.code,{children:`title`}),`, `,(0,g.jsx)(t.code,{children:`value`}),` и `,(0,g.jsx)(t.code,{children:`unit`}),`. История этого показателя в `,(0,g.jsx)(t.code,{children:`series`}),` дополняет основное число.`]}),`
`,(0,g.jsxs)(t.p,{children:[`Передавайте `,(0,g.jsx)(t.code,{children:`value`}),` как число или `,(0,g.jsx)(t.code,{children:`null`}),` для состояния «Нет данных». В `,(0,g.jsx)(t.code,{children:`series`}),` передавайте точки в порядке отображения, каждая точка содержит `,(0,g.jsx)(t.code,{children:`label`}),` и `,(0,g.jsx)(t.code,{children:`value`}),`. Если передан положительный `,(0,g.jsx)(t.code,{children:`plan`}),`, карточка показывает шкалу исполнения. `,(0,g.jsx)(t.code,{children:`expected`}),` задаёт плановую долю на отчётную дату от 0 до 1. Например, `,(0,g.jsx)(t.code,{children:`0.75`}),` отмечает темп в 75% плана.`]}),`
`,(0,g.jsxs)(t.p,{children:[`В `,(0,g.jsx)(t.code,{children:`compare.base`}),` передайте число, с которым сравнивается текущее значение. Для `,(0,g.jsx)(t.code,{children:`unit="%"`}),` абсолютная разница выводится в процентных пунктах: переход с 40% до 50% даёт +10 п.п. и +25% относительно базы. Для относительного изменения разница делится на модуль базы. Если база равна нулю, сравнение показывает только абсолютное изменение.`]}),`
`,(0,g.jsx)(t.h2,{id:`настройка-и-взаимодействие`,children:`Настройка и взаимодействие`}),`
`,(0,g.jsxs)(t.p,{children:[`При стандартной ширине 250 px карточка `,(0,g.jsx)(t.code,{children:`xs`}),` занимает 250 × 120 px, карточка `,(0,g.jsx)(t.code,{children:`s`}),` — 250 × 250 px. Две карточки XS с зазором 10 px помещаются в ячейку S.`]}),`
`,(0,g.jsxs)(t.p,{children:[`В размере `,(0,g.jsx)(t.code,{children:`s`}),` проп `,(0,g.jsx)(t.code,{children:`layout`}),` задаёт компоновку карточки без мини-графика и шкалы плана. Значение по умолчанию `,(0,g.jsx)(t.code,{children:`plain`}),` показывает число стандартного размера, а `,(0,g.jsx)(t.code,{children:`big`}),` увеличивает его. При наличии `,(0,g.jsx)(t.code,{children:`compare`}),` варианты `,(0,g.jsx)(t.code,{children:`bars`}),` и `,(0,g.jsx)(t.code,{children:`delta`}),` показывают сравнение полосами или крупной разницей. В `,(0,g.jsx)(t.code,{children:`xs`}),` проп `,(0,g.jsx)(t.code,{children:`sparkShape`}),` выбирает линию, точки или столбики.`]}),`
`,(0,g.jsx)(t.p,{children:`Относительное изменение, доля плана и темп выводятся со своей точностью. Полосы сравнения идут от общего нуля в сторону знака значения.`}),`
`,(0,g.jsxs)(t.p,{children:[`Если результат можно оценить, свечение, мини-график, шкала и кнопка действия окрашиваются по оценке: зелёным, красным или оранжевым при небольшом отставании от темпа `,(0,g.jsx)(t.code,{children:`expected`}),`. Иначе карточка берёт цвет семейства показателя из `,(0,g.jsx)(t.code,{children:`accent`}),`, по умолчанию `,(0,g.jsx)(t.code,{children:`blue`}),`. При `,(0,g.jsx)(t.code,{children:`value={null}`}),` карточка серая и без свечения.`]}),`
`,(0,g.jsxs)(t.p,{children:[`При сравнении `,(0,g.jsx)(t.code,{children:`better`}),` задаёт благоприятное направление относительно `,(0,g.jsx)(t.code,{children:`compare.base`}),`. Для шкалы плана `,(0,g.jsx)(t.code,{children:`better`}),` задаёт благоприятное направление исполнения. Без `,(0,g.jsx)(t.code,{children:`better`}),` оценки цветом нет ни у сравнения, ни у шкалы. Для лимита расходов задайте `,(0,g.jsx)(t.code,{children:`better="down"`}),`: превышение `,(0,g.jsx)(t.code,{children:`plan`}),` или темпа `,(0,g.jsx)(t.code,{children:`expected`}),` ухудшает оценку.`]}),`
`,(0,g.jsxs)(t.p,{children:[(0,g.jsx)(t.code,{children:`headerSelect`}),` доступен в обоих размерах.`]}),`
`,(0,g.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,g.jsxs)(t.p,{children:[`Мини-график появляется при наличии трёх точек и текущего значения. Если одновременно передать мини-график и план, приоритет получает план. При `,(0,g.jsx)(t.code,{children:`value={null}`}),` карточка показывает состояние без данных без шкалы и графика.`]}),`
`,(0,g.jsx)(t.h2,{id:`песочница`,children:`Песочница`}),`
`,(0,g.jsx)(i,{of:f}),`
`,(0,g.jsx)(n,{of:f}),`
`,(0,g.jsxs)(t.p,{children:[`Типы компонента описаны в разделе `,(0,g.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-kpicard-api--docs`,children:`API`}),`.`]}),`
`,(0,g.jsxs)(t.p,{children:[`Общие настройки описаны в разделе `,(0,g.jsx)(t.a,{href:`?path=/docs/%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA%D0%B8-%D0%BA%D0%B0%D0%BA-%D0%B2%D1%8B%D0%B1%D1%80%D0%B0%D1%82%D1%8C-%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%BA--docs`,children:`«Как выбрать график»`}),`.`]}),`
`,(0,g.jsx)(t.h2,{id:`размеры`,children:`Размеры`}),`
`,(0,g.jsx)(i,{of:l}),`
`,(0,g.jsx)(t.h2,{id:`варианты`,children:`Варианты`}),`
`,(0,g.jsx)(i,{of:c}),`
`,(0,g.jsx)(t.h2,{id:`заполнители-kpi`,children:`Заполнители KPI`}),`
`,(0,g.jsxs)(t.p,{children:[`Пока данные загружаются, карточка может показывать заполнитель без `,(0,g.jsx)(t.code,{children:`title`}),` и `,(0,g.jsx)(t.code,{children:`value`}),`.`]}),`
`,(0,g.jsx)(i,{of:u})]})}function h(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=t(),s(),a(),d()})))()}_();export{h as default};