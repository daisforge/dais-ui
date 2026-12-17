import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-oAv8fBHj.js";import{vi as a,yi as o}from"./vendor-De0sxSMK.js";import{n as s,t as c}from"./TypographyWithAutoTooltip.stories-yaN_a3TR.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`typographywithautotooltip`,children:`TypographyWithAutoTooltip`}),`
`,(0,d.jsxs)(t.p,{children:[`Компонент для автоматического отображения подсказки (Tooltip) при обрезании текста. Является оберткой над `,(0,d.jsx)(t.a,{href:`https://plasma.sberdevices.ru/sdds-finai/components/Tooltip/`,rel:`nofollow`,children:`SDDS Tooltip`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Автоматически определяет, обрезан ли текст`}),`
`,(0,d.jsx)(t.li,{children:`Поддерживает как однострочное, так и многострочное обрезание`}),`
`,(0,d.jsx)(t.li,{children:`Показывает подсказку только при необходимости`}),`
`,(0,d.jsx)(t.li,{children:`Полностью совместим с Typography компонентом`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsx)(t.li,{children:`Компонент измеряет размеры текстового блока`}),`
`,(0,d.jsx)(t.li,{children:`При наведении проверяет, обрезан ли текст`}),`
`,(0,d.jsx)(t.li,{children:`Если текст обрезан — показывает подсказку с полным текстом`}),`
`,(0,d.jsx)(t.li,{children:`Если текст помещается — подсказка не показывается`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`перенос-по-словам`,children:`Перенос по словам`}),`
`,(0,d.jsxs)(t.p,{children:[`Включите `,(0,d.jsx)(t.code,{children:`truncateByWords`}),` для строкового текста. Слова переносятся целиком. Если слово шире всей строки, оно заканчивается многоточием, а следующее слово может занять следующую строку в пределах `,(0,d.jsx)(t.code,{children:`lines`}),`. При наведении на обрезанный текст появится полная строка или заданный `,(0,d.jsx)(t.code,{children:`tooltipText`}),`. По умолчанию режим выключен. Для JSX сохраняется обычная обрезка.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В этом режиме `,(0,d.jsx)(t.code,{children:`className`}),` применяется к самому тексту. Отдельной обёртки нет. Если стили зависят от вложенности элементов, проверьте селекторы.`]}),`
`,(0,d.jsxs)(t.p,{children:[`При смене `,(0,d.jsx)(t.code,{children:`variant`}),`, `,(0,d.jsx)(t.code,{children:`size`}),`, `,(0,d.jsx)(t.code,{children:`bold`}),`, `,(0,d.jsx)(t.code,{children:`medium`}),`, `,(0,d.jsx)(t.code,{children:`extraBold`}),`, `,(0,d.jsx)(t.code,{children:`isItalic`}),` или `,(0,d.jsx)(t.code,{children:`isNumeric`}),` компонент заново измеряет текст. Если шрифт меняется через `,(0,d.jsx)(t.code,{children:`className`}),`, `,(0,d.jsx)(t.code,{children:`style`}),` или тему, а размеры контейнера остаются прежними, обрезка может обновиться только при следующем изменении размеров.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Без `,(0,d.jsx)(t.code,{children:`tooltipText`}),` подсказка показывает полный текст. По умолчанию отступ равен `,(0,d.jsx)(t.code,{children:`[3, 8]`}),`. Подсказка появляется сверху, а если там мало места, то снизу. Изменить отступ и положение можно через `,(0,d.jsx)(t.code,{children:`tooltipProps.offset`}),` и `,(0,d.jsx)(t.code,{children:`tooltipProps.placement`}),`.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-typographywithautotooltip-api--docs`,children:`TypographyWithAutoTooltip API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};