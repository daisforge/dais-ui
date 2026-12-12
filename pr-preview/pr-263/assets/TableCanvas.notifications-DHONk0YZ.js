import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-CawI_JBT.js";import{Tn as a,wn as o}from"./vendor-lZ3xMhBi.js";import{n as s,t as c}from"./TableCanvas.notifications.stories-B9v-9IRw.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`notifications`,children:`Notifications`}),`
`,(0,d.jsxs)(t.p,{children:[`Стандартизированный канал событий таблицы для внешних потребителей. Таблица
`,(0,d.jsx)(t.strong,{children:`не рисует UI сама`}),` — она вызывает `,(0,d.jsx)(t.code,{children:`onNotification`}),`, а тост/модалку/уведомление
показывает потребитель на своей стороне. Задаётся через
`,(0,d.jsx)(t.code,{children:`tableConfig.notifications`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Единый колбэк`}),` `,(0,d.jsx)(t.code,{children:`notifications.onNotification(event)`}),` — вызывается на каждое
событие таблицы.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Стандартизированные типы`}),` событий: широкая категория `,(0,d.jsx)(t.code,{children:`type`}),` +
уточняющий машинный `,(0,d.jsx)(t.code,{children:`code`}),` + `,(0,d.jsx)(t.code,{children:`level`}),` (серьёзность) + дефолтный `,(0,d.jsx)(t.code,{children:`message`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`UI на стороне потребителя`}),` — библиотека не навязывает вид уведомления,
отдаёт только данные (`,(0,d.jsx)(t.code,{children:`message`}),` можно игнорировать и показать свой текст).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Расширяемость`}),` — новые события добавляются в каталог, конвейер не меняется.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`каталог-событий`,children:`Каталог событий`}),`
`,(0,d.jsxs)(t.p,{children:[`Сейчас эмитятся события copy / paste / fill и закрепления колонок (pin).
Каждое событие — это `,(0,d.jsx)(t.code,{children:`TableNotification`}),` с полями `,(0,d.jsx)(t.code,{children:`type`}),` / `,(0,d.jsx)(t.code,{children:`code`}),` / `,(0,d.jsx)(t.code,{children:`level`}),`
(см. `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-notifications-api--docs`,children:`API`}),`).
Формат пункта ниже — `,(0,d.jsx)(t.code,{children:`type`}),` · `,(0,d.jsx)(t.code,{children:`code`}),` · `,(0,d.jsx)(t.code,{children:`level`}),`:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`copy`}),` · `,(0,d.jsx)(t.code,{children:`multi-range-scattered`}),` · `,(0,d.jsx)(t.code,{children:`error`})]}),` — копирование при разрозненном
выборе сразу по разным строкам И колонкам (2D-разброс).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`paste`}),` · `,(0,d.jsx)(t.code,{children:`multi-range-scattered`}),` · `,(0,d.jsx)(t.code,{children:`error`})]}),` — вставка при таком же
2D-разбросе выделения.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`paste`}),` · `,(0,d.jsx)(t.code,{children:`readonly-abort`}),` · `,(0,d.jsx)(t.code,{children:`error`})]}),` — при `,(0,d.jsx)(t.code,{children:`paste.readonlyBehavior: 'abort'`}),` в области вставки оказалась нередактируемая ячейка.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`paste`}),` · `,(0,d.jsx)(t.code,{children:`overflow-abort`}),` · `,(0,d.jsx)(t.code,{children:`error`})]}),` — при `,(0,d.jsx)(t.code,{children:`paste.overflowBehavior: 'abort'`}),` данные не поместились в границы таблицы.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`paste`}),` · `,(0,d.jsx)(t.code,{children:`validation-skipped`}),` · `,(0,d.jsx)(t.code,{children:`warning`})]}),` — часть значений пропущена
проверкой типа ячеек (в `,(0,d.jsx)(t.code,{children:`meta.count`}),` — сколько).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`fill`}),` · `,(0,d.jsx)(t.code,{children:`readonly-abort`}),` · `,(0,d.jsx)(t.code,{children:`error`})]}),` — при автозаполнении (fill handle) в
области заполнения оказалась нередактируемая ячейка.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`fill`}),` · `,(0,d.jsx)(t.code,{children:`validation-skipped`}),` · `,(0,d.jsx)(t.code,{children:`warning`})]}),` — при автозаполнении часть
значений пропущена проверкой типа ячеек (в `,(0,d.jsx)(t.code,{children:`meta.count`}),` — сколько).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`pin`}),` · `,(0,d.jsx)(t.code,{children:`no-selection`}),` · `,(0,d.jsx)(t.code,{children:`warning`})]}),` — попытка закрепить столбцы из меню
закрепления (контрл-блок) без выделенных колонок.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`как-подписаться`,children:`Как подписаться`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    notifications: {
      onNotification: (event) => {
        // event: { type, code, level, message, meta? }
        if (event.level === 'error') showToast(event.message, 'error');
        // или ветвление по event.code для своих текстов
      },
    },
  }}
/>
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Событие — это `,(0,d.jsx)(t.strong,{children:`данные`}),`, а не рендер: показывать/скрывать/группировать
уведомления решает потребитель.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`meta`}),` несёт детали события (например, `,(0,d.jsx)(t.code,{children:`validation-skipped`}),` → `,(0,d.jsx)(t.code,{children:`{ count }`}),`).`]}),`
`,(0,d.jsxs)(t.li,{children:[`Наличие/отсутствие подписки не меняет поведение copy/paste — при ошибке
операция и так не выполняется, `,(0,d.jsx)(t.code,{children:`onNotification`}),` лишь дополнительно сообщает о
причине.`]}),`
`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-notifications-api--docs`,children:`Notifications API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};