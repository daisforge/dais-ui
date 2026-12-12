import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-5hH29Vqu.js";import{Tn as a,wn as o}from"./vendor-BOmfsfUh.js";import{n as s,t as c}from"./TableCanvas.splitIconButton.stories-BR_6ZdkU.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`spliticonbutton-tablecanvas`,children:`SplitIconButton (TableCanvas)`}),`
`,(0,d.jsxs)(t.p,{children:[`Переиспользуемый компонент для кастомных слотов ControlBlock. Это пара кнопок-иконок рядом: основное действие слева и кнопка-шеврон справа, открывающая дропдаун (паттерн split button). Реэкспортируется из TableCanvas, импорт: `,(0,d.jsx)(t.code,{children:`import { SplitIconButton } from '@daisforge/ui/components/TableCanvas'`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Две независимые кнопки: основная иконка (`,(0,d.jsx)(t.code,{children:`onIconClick`}),`) и кнопка-шеврон, открывающая дропдаун`]}),`
`,(0,d.jsx)(t.li,{children:`Шеврон и анимация раскрытия идут от компонента, левую иконку и размеры задаёт разработчик`}),`
`,(0,d.jsxs)(t.li,{children:[`Дропдаун под капотом это TableDropdown, поэтому ширина и размер списка подхватывают `,(0,d.jsx)(t.code,{children:`rowSize`}),` таблицы автоматически`]}),`
`,(0,d.jsxs)(t.li,{children:[`Пункты дропдауна (`,(0,d.jsx)(t.code,{children:`items`}),`) полностью на стороне разработчика: галочки, иконки или ничего, библиотека их только прокидывает`]}),`
`,(0,d.jsxs)(t.li,{children:[`Если `,(0,d.jsx)(t.code,{children:`items`}),` не заданы, шеврон работает как обычная кнопка (`,(0,d.jsx)(t.code,{children:`onChevronClick`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`где-использовать`,children:`Где использовать`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`editing.editModeLeftSlot`}),` это кастомный слот слева в режиме редактирования`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`controlBlock.customFeatures[].CustomIconRender`}),` это кастомная фича в правой части панели`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Работает только внутри контекста TableCanvas, потому что дропдаун использует контекст таблицы (`,(0,d.jsx)(t.code,{children:`rowSize`}),`, контейнер). Вне таблицы не используется.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Размеры задаёт потребитель: `,(0,d.jsx)(t.code,{children:`size`}),` для кнопок, `,(0,d.jsx)(t.code,{children:`chevronSize`}),` для иконки шеврона, размер своей иконки слева.`]}),`
`,(0,d.jsxs)(t.li,{children:[`При компрессии фича уезжает в overflow-дропдаун. Её свёрнутый вид описывается через `,(0,d.jsx)(t.code,{children:`details`}),` самой фичи, а не через сам компонент. Например `,(0,d.jsx)(t.code,{children:`details: { type: 'select' }`}),` с галочкой активного пункта в `,(0,d.jsx)(t.code,{children:`contentLeft`}),` опций.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-controlblock-spliticonbutton-api--docs`,children:`SplitIconButton API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};