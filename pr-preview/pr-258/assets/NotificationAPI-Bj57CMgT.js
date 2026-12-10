import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-DdhsKf2a.js";import{Tn as i,wn as a}from"./vendor-e8FhYJ9d.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Локальные компоненты/Notification/API`}),`
`,(0,c.jsx)(t.h1,{id:`notification-api`,children:`Notification API`}),`
`,(0,c.jsxs)(t.p,{children:[`Компонент-обёртка над `,(0,c.jsx)(t.code,{children:`Notification`}),` из `,(0,c.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`. Принимает все пропсы оригинального компонента.`]}),`
`,(0,c.jsx)(t.h2,{id:`использование`,children:`Использование`}),`
`,(0,c.jsxs)(t.p,{children:[`Для показа уведомлений используется `,(0,c.jsx)(t.code,{children:`addNotification`}),` из `,(0,c.jsx)(t.code,{children:`NotificationsProvider`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { addNotification } from '@salutejs/sdds-finai';

addNotification({
  title: 'Заголовок',
  children: 'Текст уведомления',
  view: 'positive',
  timeout: 3000,
});
`})}),`
`,(0,c.jsx)(t.h2,{id:`пропсы-addnotification`,children:`Пропсы addNotification`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`id`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — уникальный идентификатор уведомления`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`title`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — заголовок`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`children`}),` (`,(0,c.jsx)(t.code,{children:`ReactNode`}),`) — содержимое / текст уведомления`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`view`}),` (`,(0,c.jsx)(t.code,{children:`'default' | 'positive' | 'negative' | 'warning' | 'info'`}),`) — вид уведомления`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`icon`}),` (`,(0,c.jsx)(t.code,{children:`ReactNode`}),`) — иконка слева`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`timeout`}),` (`,(0,c.jsx)(t.code,{children:`number`}),`) — время автоскрытия (мс). `,(0,c.jsx)(t.code,{children:`0`}),` или `,(0,c.jsx)(t.code,{children:`null`}),` — не скрывать`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`onTimeoutClose`}),` (`,(0,c.jsx)(t.code,{children:`() => void`}),`) — колбэк при автоматическом закрытии`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`titleColor`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — переопределение цвета заголовка`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`textColor`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — переопределение цвета текста`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`width`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — ширина компонента`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`maxWidth`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — максимальная ширина`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`пропсы-notificationsprovider`,children:`Пропсы NotificationsProvider`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`placement`}),` (`,(0,c.jsx)(t.code,{children:`'center' | 'top' | 'bottom' | 'right' | 'left' | 'bottom-left' | 'top-right' | ...`}),`) — позиция уведомлений`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`frame`}),` (`,(0,c.jsx)(t.code,{children:`string | ref`}),`) — контейнер для позиционирования (по умолчанию document)`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`children`}),` (`,(0,c.jsx)(t.code,{children:`ReactNode`}),`) — дочерние компоненты`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Полное описание — в документации `,(0,c.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`: `,(0,c.jsx)(t.a,{href:`https://plasma.sberdevices.ru/sdds-finai/components/notification/`,rel:`nofollow`,children:`Notification`})]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),r()})))()}l();export{s as default};