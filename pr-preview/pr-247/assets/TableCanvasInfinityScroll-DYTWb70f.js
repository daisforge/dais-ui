import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DGhozW34.js";import{Tn as a,wn as o}from"./vendor-CG32sp_e.js";import{n as s,t as c}from"./TableCanvasInfinityScroll.stories-lBtmOBix.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`infinity-scroll`,children:`Infinity Scroll`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.infinityScroll`})}),`
`,(0,d.jsxs)(t.p,{children:[`Бесконечная подгрузка данных при скролле. Для активации в `,(0,d.jsx)(t.code,{children:`tableConfig`}),` заполняется `,(0,d.jsx)(t.code,{children:`infinityScroll`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`принцип-работы`,children:`Принцип работы`}),`
`,(0,d.jsxs)(t.p,{children:[`При приближении скролла к концу таблицы вызывается функция `,(0,d.jsx)(t.code,{children:`onTrigger`}),`, в этот момент можно подгружать новую пачку данных и управлять состоянием загрузки через `,(0,d.jsx)(t.code,{children:`isLoading`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При активации `,(0,d.jsx)(t.code,{children:`infinityScroll`}),` `,(0,d.jsx)(t.strong,{children:`отключается дефолтная сортировка и фильтрация`}),`. Предполагается, что если есть infinityScroll, то в таблице представлен не весь объем данных, по этой причине дефолтная сортировка и фильтрация не подходят и будут отображать некорректные данные. Нужно использовать версии данных фичей с ручным управлением (например, для отправки на бэкенд выбранных фильтров и сортировки).`]}),`
`,(0,d.jsx)(t.h2,{id:`как-работает-определение-позиции-скролла`,children:`Как работает определение позиции скролла`}),`
`,(0,d.jsxs)(t.p,{children:[`Используется callback `,(0,d.jsx)(t.code,{children:`onVisibleRegionChanged`}),`. Работа ведётся на уровне индексов строк — триггер срабатывает, когда пользователь доскролливает до `,(0,d.jsx)(t.code,{children:`rowThreshold`}),` строк от конца (по умолчанию 5).`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  infinityScroll: {
    rowThreshold: 5,
    onTrigger,
    isLoading,
    hasMore: rows.length < 300,
  },
}}
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Примечание:`}),` К значению `,(0,d.jsx)(t.code,{children:`rowThreshold`}),` автоматически прибавляется количество skeleton-строк, чтобы триггер загрузки срабатывал раньше и пользователь не видел скелетоны.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`конфигурация`,children:`Конфигурация`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`infinityScroll: {
  onTrigger: (rows: RowType[]) => Promise<void> | void;
  isLoading: boolean;
  hasMore?: boolean;              // default: true
  rowThreshold?: number;          // default: 5 (строк)
}
`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`onTrigger`})}),` — вызывается при достижении скроллом зоны подгрузки. Получает текущий массив строк.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`isLoading`})}),` — состояние загрузки. При `,(0,d.jsx)(t.code,{children:`true`}),` внизу таблицы отображаются skeleton-строки, повторные триггеры блокируются.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`hasMore`})}),` — когда все данные загружены, передать `,(0,d.jsx)(t.code,{children:`false`}),`. Скелетоны скроются, триггер перестанет вызываться.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`rowThreshold`})}),` — за сколько строк до конца стригерить загрузку. @default=5`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Подробное описание типов доступно в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-infinityscroll-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};