import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BmjT8g3F.js";import{Tn as a,wn as o}from"./vendor-DNEARJQY.js";import{n as s,t as c}from"./Widget.stories-DpVjMOyN.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`widget`,children:`Widget`}),`
`,(0,d.jsx)(t.p,{children:`Компонент-layout, который может быть использован как отдельно, так и в рамках ModalDF, DrawerDF.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Compound-структура: Header, Footer, Content, Divider, ServiceButtons`}),`
`,(0,d.jsxs)(t.li,{children:[`Поддержка разных контекстов через `,(0,d.jsx)(t.code,{children:`containerType`}),`: `,(0,d.jsx)(t.code,{children:`'default'`}),`, `,(0,d.jsx)(t.code,{children:`'modal'`}),`, `,(0,d.jsx)(t.code,{children:`'splitView'`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомизация через `,(0,d.jsx)(t.code,{children:`$css`}),`, `,(0,d.jsx)(t.code,{children:`classes`}),` и `,(0,d.jsx)(t.code,{children:`styled`}),`-обёртки`]}),`
`,(0,d.jsx)(t.li,{children:`Кнопки «назад» и «три точки» с поддержкой Dropdown`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`Widget.Header = WidgetHeader;
Widget.Footer = WidgetFooter;
Widget.Content = StyledContent;
Widget.Divider = WidgetDivider;
Widget.ServiceButtons = WidgetServiceButtons;
Widget.IconButtonDots = WidgetIconButtonDots;
Widget.IconButtonBack = WidgetIconButtonBack;
`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Widget.Header`}),` — шапка с заголовком, подзаголовком, бейджем, кнопкой «назад» и правым блоком действий`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Widget.Footer`}),` — футер с левым и правым блоком`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Widget.Content`}),` — контейнер контента, принимает `,(0,d.jsx)(t.code,{children:`$css`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Widget.Divider`}),` — разделитель (реэкспорт стандартного Divider)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Widget.ServiceButtons`}),` — сервисные кнопки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Widget.IconButtonDots`}),` — кнопка-иконка «три точки» с поддержкой Dropdown`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`Widget.IconButtonBack`}),` — кнопка «назад»`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Объект `,(0,d.jsx)(t.code,{children:`widgetClassNames`}),` доступен для импорта и используется для обращения к подэлементам компонента. Также можно обернуть в `,(0,d.jsx)(t.code,{children:`styled`}),` или использовать `,(0,d.jsx)(t.code,{children:`$css`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Проп `,(0,d.jsx)(t.code,{children:`containerType`}),` влияет на стили: `,(0,d.jsx)(t.code,{children:`'default'`}),` — стандартный виджет, `,(0,d.jsx)(t.code,{children:`'modal'`}),` — внутри модалки, `,(0,d.jsx)(t.code,{children:`'splitView'`}),` — внутри SplitView`]}),`
`,(0,d.jsxs)(t.li,{children:[`Для выравнивания Badge в Header используйте `,(0,d.jsx)(t.code,{children:`badgeMarginTop`}),`:`,`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`titleSize='H3'`}),` → `,(0,d.jsx)(t.code,{children:`badgeMarginTop={5}`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`titleSize='H4'`}),` → `,(0,d.jsx)(t.code,{children:`badgeMarginTop={2}`}),` (по умолчанию)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`titleSize='H5'`}),` → `,(0,d.jsx)(t.code,{children:`badgeMarginTop={1}`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов и compound-пропсов — в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-widget-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};