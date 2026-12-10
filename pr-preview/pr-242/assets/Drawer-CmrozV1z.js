import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BPoAYc0w.js";import{Tn as a,wn as o}from"./vendor-DQwuOUa2.js";import{n as s,t as c}from"./DrawerDF.stories-BIihZ1J4.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`drawerdf`,children:`DrawerDF`}),`
`,(0,d.jsxs)(t.p,{children:[`Расширенный `,(0,d.jsx)(t.code,{children:`Drawer`}),` (`,(0,d.jsx)(t.a,{href:`https://plasma.sberdevices.ru/sdds-finai/components/drawer/`,rel:`nofollow`,children:`документация SDDS`}),`) с готовыми layout-ами для шапки/контента/футера, кнопкой «назад» и сервисными элементами. Из блоков можно собрать как простой выезжающий сайдбар, так и сложные многоколоночные сценарии.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Набор compound-компонентов (`,(0,d.jsx)(t.code,{children:`Header`}),`, `,(0,d.jsx)(t.code,{children:`Content`}),`, `,(0,d.jsx)(t.code,{children:`Footer`}),`, `,(0,d.jsx)(t.code,{children:`DotsIconButton`}),`, `,(0,d.jsx)(t.code,{children:`BackIconButton`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Поддержка множественных контентных колонок с автоматическими отступами`}),`
`,(0,d.jsxs)(t.li,{children:[`Управление кнопкой «назад» на уровне родительского компонента (`,(0,d.jsx)(t.code,{children:`showBackButton`}),`, `,(0,d.jsx)(t.code,{children:`onBackClick`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Готовые стили для бейджей, правого блока действий и табов в шапке`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`DrawerDF.Header; // Шапка: заголовок, подзаголовок, бейдж, правый блок, футер-блок (табы)
DrawerDF.Content; // Контейнер контента с поддержкой фиксированной ширины
DrawerDF.Footer; // Футер с преднастроенными отступами
DrawerDF.DotsIconButton; // Иконка «три точки» с Dropdown
DrawerDF.BackIconButton; // Кнопка «назад»
`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`DrawerDF.Header`}),` — автоматически выстраивает заголовок, подзаголовок, бейдж, правый блок и нижний блок (табы)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`DrawerDF.Content`}),` — поддерживает `,(0,d.jsx)(t.code,{children:`fixedWidth`}),` для формирования колонок`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`DrawerDF.Footer`}),` — имеет преднастроенные отступы, принимает любые элементы управления`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`DrawerDF.DotsIconButton`}),` — иконка меню с `,(0,d.jsx)(t.code,{children:`dropdownProps`})]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`DrawerDF.BackIconButton`}),` — используется в кнопке «назад», доступен для произвольного использования`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`main`}),` принимает одиночный `,(0,d.jsx)(t.code,{children:`DrawerDF.Content`}),` или массив — при массиве автоматически формируются колонки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`showBackButton`}),` заменяет крестик закрытия на кнопку «назад»`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов и compound-пропсов — в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-drawerdf-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};