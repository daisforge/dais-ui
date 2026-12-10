import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./TableCanvas.isLoading.stories-0hmL8971.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`isloading-tablecanvas`,children:`IsLoading (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.isLoading / tableConfig.loadingOverlay`})}),`
`,(0,d.jsx)(t.p,{children:`Состояние загрузки таблицы. Поддерживает скелетон-строки и полноэкранный оверлей.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Скелетон-строки при загрузке данных (`,(0,d.jsx)(t.code,{children:`isLoading`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Настраиваемое количество скелетон-строк (`,(0,d.jsx)(t.code,{children:`skeletonRowsCount`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Полноэкранный оверлей с кастомным спиннером (`,(0,d.jsx)(t.code,{children:`loadingOverlay`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Задержка показа подзаголовка (`,(0,d.jsx)(t.code,{children:`showSubtitleDelay`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Оверлей поверх таблицы без её размонтирования (`,(0,d.jsx)(t.code,{children:`loadingOverlay.mode: 'cover'`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`когда-использовать-loadingoverlay`,children:`Когда использовать loadingOverlay`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Динамическая загрузка схемы таблицы — колонки загружаются с бэкенда`}),`
`,(0,d.jsx)(t.li,{children:`Конфигурируемые таблицы — пользователь сам настраивает колонки`}),`
`,(0,d.jsx)(t.li,{children:`Ошибки загрузки структуры — не удалось загрузить метаданные`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`когда-использовать-mode-cover`,children:`Когда использовать mode: 'cover'`}),`
`,(0,d.jsxs)(t.p,{children:[`Обычный `,(0,d.jsx)(t.code,{children:`loadingOverlay`}),` показывается вместо таблицы: таблица размонтируется, и после снятия оверлея выделение, страница пагинации и прокрутка начинаются заново.`]}),`
`,(0,d.jsxs)(t.p,{children:[`С `,(0,d.jsx)(t.code,{children:`mode: 'cover'`}),` таблица остаётся на месте, а оверлей ложится поверх неё полупрозрачным размытым слоем. Он закрывает control block, боковые панели, нижнюю панель и пагинацию, в fullscreen тоже, и блокирует мышь, клавиатуру и фокус. Когда оверлей снимается, таблица продолжает работу с того же состояния.`]}),`
`,(0,d.jsx)(t.p,{children:`Подходит для долгих действий с уже открытой таблицей: удаление или сохранение строк, пересчёт данных.`}),`
`,(0,d.jsxs)(t.p,{children:[`Режимы можно совмещать: на первой загрузке показывать `,(0,d.jsx)(t.code,{children:`'replace'`}),`, а когда таблица загружена, тем же `,(0,d.jsx)(t.code,{children:`loadingOverlay`}),` с `,(0,d.jsx)(t.code,{children:`mode: 'cover'`}),` закрывать её на время действий.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`loadingOverlay: {
  mode: isFirstLoad ? 'replace' : 'cover',
  active: isFirstLoad || isUpdating,
}
`})}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<TableCanvas
  tableConfig={{
    loadingOverlay: {
      mode: 'cover',
      active: isUpdating,
      subtitle: 'Обычно это занимает не более 10 секунд',
    },
  }}
/>
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-isloading-api--docs`,children:`IsLoading API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};