import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdhsKf2a.js";import{Tn as a,wn as o}from"./vendor-e8FhYJ9d.js";import{n as s,t as c}from"./CanvasText.stories-D7zLqYb8.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`canvastext`,children:`Canvas.Text`}),`
`,(0,d.jsxs)(t.p,{children:[`Текстовый элемент для canvas-ячеек `,(0,d.jsx)(t.code,{children:`TableCanvas`}),` с поддержкой ellipsis и многострочного clamp.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Однострочный ellipsis через `,(0,d.jsx)(t.code,{children:`overflow="hidden"`}),` + `,(0,d.jsx)(t.code,{children:`textOverflow="ellipsis"`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Многострочный clamp через `,(0,d.jsx)(t.code,{children:`wordWrap`}),` + `,(0,d.jsx)(t.code,{children:`maxLines`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Clip без маркера: `,(0,d.jsx)(t.code,{children:`textOverflow="clip"`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомный маркер обрезки через `,(0,d.jsx)(t.code,{children:`ellipsis`}),` (по умолчанию `,(0,d.jsx)(t.code,{children:`…`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Авто-тултип с полным текстом при обрезке через `,(0,d.jsx)(t.code,{children:`autoTooltip`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`однострочный-ellipsis`,children:`Однострочный ellipsis`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Text overflow="hidden" textOverflow="ellipsis" style={{ flexGrow: 1 }}>
  Очень длинный текст
</Canvas.Text>
`})}),`
`,(0,d.jsx)(t.h2,{id:`многострочный-clamp`,children:`Многострочный clamp`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Text
  wordWrap
  maxLines={2}
  overflow="hidden"
  textOverflow="ellipsis"
  lineHeight={1.2}
  style={{ flexGrow: 1 }}
>
  Длинный текст на несколько строк
</Canvas.Text>
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`maxLines`}),` работает только при `,(0,d.jsx)(t.code,{children:`wordWrap`}),` и `,(0,d.jsx)(t.code,{children:`overflow="hidden"`}),`. `,(0,d.jsx)(t.code,{children:`maxLines={1}`}),` ведёт себя как однострочный ellipsis.`]}),`
`,(0,d.jsx)(t.h2,{id:`высота-строки`,children:`Высота строки`}),`
`,(0,d.jsxs)(t.p,{children:[`Для многострочного текста высота строки таблицы должна оставлять место под нужное количество строк с учётом `,(0,d.jsx)(t.code,{children:`lineHeight`}),` и padding.`]}),`
`,(0,d.jsxs)(t.h2,{id:`авто-тултип-при-обрезке-autotooltip`,children:[`Авто-тултип при обрезке (`,(0,d.jsx)(t.code,{children:`autoTooltip`}),`)`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если текст обрезается в многоточие, `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),` может сам показывать тултип с полным текстом — без ручного `,(0,d.jsx)(t.code,{children:`portalHoverEnabled`}),` и `,(0,d.jsx)(t.code,{children:`tooltip`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Text overflow="hidden" textOverflow="ellipsis" autoTooltip style={{ flexGrow: 1 }}>
  {row.longText}
</Canvas.Text>
`})}),`
`,(0,d.jsx)(t.p,{children:`Правила:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Тултип показывается `,(0,d.jsx)(t.strong,{children:`только когда текст реально обрезан в многоточие`}),`. Если текст помещается целиком — тултипа нет.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Работает и для многострочного clamp (`,(0,d.jsx)(t.code,{children:`wordWrap`}),` + `,(0,d.jsx)(t.code,{children:`maxLines`}),`): тултип появляется, когда есть скрытые строки ниже `,(0,d.jsx)(t.code,{children:`maxLines`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`textOverflow="clip"`}),` (обрезка без маркера `,(0,d.jsx)(t.code,{children:`…`}),`) тултип не показывается.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`autoTooltip`}),` сам делает ноду hover-таргетом (неявно включает `,(0,d.jsx)(t.code,{children:`portalHoverEnabled`}),`).`]}),`
`,(0,d.jsxs)(t.li,{children:[`Явный проп `,(0,d.jsx)(t.code,{children:`tooltip`}),` приоритетнее: если заданы оба — показывается `,(0,d.jsx)(t.code,{children:`tooltip`}),` (always-on, без условия обрезки).`]}),`
`,(0,d.jsx)(t.li,{children:`Обрезанность определяется по фактической ширине ноды после layout, поэтому при ресайзе колонки тултип автоматически появляется/исчезает вместе с многоточием.`}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Кастомизация — объектом (тип `,(0,d.jsx)(t.code,{children:`CanvasTextAutoTooltip`}),`):`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<Canvas.Text
  overflow="hidden"
  textOverflow="ellipsis"
  autoTooltip={{
    placement: 'top',
    mouseEnterDelay: 300,
    // По умолчанию текст тултипа = полный текст ноды.
    // Строка — заменить, функция — трансформировать, null из функции — не показывать.
    text: (fullText) => \`Полностью: \${fullText}\`,
  }}
  style={{ flexGrow: 1 }}
>
  {row.longText}
</Canvas.Text>
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`autoTooltip={{ enabled: false }}`}),` (или `,(0,d.jsx)(t.code,{children:`autoTooltip={false}`}),`) выключает авто-тултип. Доступные пропсы оформления — те же, что у обычного node-тултипа: `,(0,d.jsx)(t.code,{children:`placement`}),`, `,(0,d.jsx)(t.code,{children:`view`}),`, `,(0,d.jsx)(t.code,{children:`minWidth`}),`, `,(0,d.jsx)(t.code,{children:`maxWidth`}),`, `,(0,d.jsx)(t.code,{children:`mouseEnterDelay`}),`, `,(0,d.jsx)(t.code,{children:`mouseLeaveDelay`}),`.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Авто-тултип действует только на `,(0,d.jsx)(t.code,{children:`Canvas.Text`}),` внутри canvas-разметки (`,(0,d.jsx)(t.code,{children:`renderCell`}),` / `,(0,d.jsx)(t.code,{children:`renderHeaderCell`}),`, включая хедеры и групп-хедеры). Обычные текстовые ячейки таблицы (примитивные значения без `,(0,d.jsx)(t.code,{children:`renderCell`}),`) рисуются встроенным text-рендерером glide и в этой механике не участвуют.`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Общая механика тултипов таблицы описана в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-tooltip--docs`,children:`Tooltip`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-canvaselements-canvastext-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};