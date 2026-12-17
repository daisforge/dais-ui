import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./PageTitle.stories-Ck18qKbw.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`pagetitle`,children:`PageTitle`}),`
`,(0,d.jsx)(t.p,{children:`Компонент заголовка страницы с опциональными breadcrumbs, кнопкой «назад», подзаголовком и блоком действий.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Опциональные breadcrumbs с настраиваемым размером (по умолчанию `,(0,d.jsx)(t.code,{children:`size='m'`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Кнопка «назад» слева от заголовка (`,(0,d.jsx)(t.code,{children:`showBackButton`}),`, `,(0,d.jsx)(t.code,{children:`onBackClick`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Заголовок и подзаголовок с автоматическим тултипом при обрезке текста`}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомный слот правее заголовка (`,(0,d.jsx)(t.code,{children:`titleSlot`}),`), обычно для Badge. Стоит сразу за текстом заголовка, а не за подзаголовком, и выровнен по центру строки заголовка`]}),`
`,(0,d.jsxs)(t.li,{children:[`Правый блок действий (`,(0,d.jsx)(t.code,{children:`rightSlot`}),`), прижатый к правому краю`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`PageTitle.UsefulKnowledgeButton`}),` — кнопка «Полезно знать» для `,(0,d.jsx)(t.code,{children:`rightSlot`}),`. `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-usefulknowledgebutton--docs`,children:`Документация компонента`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Компонент всегда использует `,(0,d.jsx)(t.code,{children:`TypographyWithAutoTooltip`}),` для `,(0,d.jsx)(t.code,{children:`title`}),` и `,(0,d.jsx)(t.code,{children:`subtitle`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Если `,(0,d.jsx)(t.code,{children:`tooltipText`}),` не передан, текстом тултипа используется сам `,(0,d.jsx)(t.code,{children:`title`}),` или `,(0,d.jsx)(t.code,{children:`subtitle`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Слоты `,(0,d.jsx)(t.code,{children:`titleSlot`}),` и `,(0,d.jsx)(t.code,{children:`rightSlot`}),` принимают `,(0,d.jsx)(t.code,{children:`ReactNode`}),` или callback с размерами для адаптива`]}),`
`,(0,d.jsxs)(t.li,{children:[`По умолчанию адаптив на viewport `,(0,d.jsx)(t.code,{children:`<= 1280px`}),` включен; временно отключить его можно через deprecated-проп `,(0,d.jsx)(t.code,{children:`disableMediaAdaptive`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Проп `,(0,d.jsx)(t.code,{children:`$css`}),` устарел и стили к корню не применяет — используйте `,(0,d.jsx)(t.code,{children:`className`}),` или `,(0,d.jsx)(t.code,{children:`style`}),`; `,(0,d.jsx)(t.code,{children:`$css`}),` будет удалён в следующей major-версии`]}),`
`,(0,d.jsxs)(t.li,{children:[`Код примеров отображается через `,(0,d.jsx)(t.code,{children:`storySourceDoc`}),`, вкладка `,(0,d.jsx)(t.code,{children:`Show code`}),` синхронизирована с реализацией`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`использование-адаптивных-слотов`,children:`Использование адаптивных слотов`}),`
`,(0,d.jsxs)(t.p,{children:[`Если слот не должен менять размеры, передавайте обычный `,(0,d.jsx)(t.code,{children:`ReactNode`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<PageTitle
  title="Заголовок страницы"
  titleSlot={<Badge size="m" view="default" text="Черновик" />}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если в слоте есть кнопки, которые должны уменьшаться на 1280px, передавайте callback и используйте `,(0,d.jsx)(t.code,{children:`buttonSize`}),` из аргумента:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<PageTitle
  title="Заголовок страницы"
  rightSlot={({ buttonSize }) => (
    <Flow mainAxisGap={8}>
      <Button size={buttonSize} view="secondary">
        Отмена
      </Button>
      <Button size={buttonSize} view="accent">
        Сохранить
      </Button>
    </Flow>
  )}
/>
`})}),`
`,(0,d.jsx)(t.p,{children:`Размер, который приходит в callback:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{children:`buttonSize
| viewport <= 1280px | viewport > 1280px |
| xs                 | s                 |
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/layout-organisms-pagetitle-api--docs`,children:`PageTitle API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};