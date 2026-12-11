import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DOizNLf3.js";import{Tn as a,wn as o}from"./vendor-B45Q1Yhn.js";import{n as s,t as c}from"./TableCanvas.massPanelAction.stories-BQB44lzq.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`tablecanvas-masspanelaction`,children:`TableCanvas MassPanelAction`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Панель действий для выбранных строк`}),`
`,(0,d.jsx)(t.li,{children:`Автоматическое появление при активном selecting`}),`
`,(0,d.jsx)(t.li,{children:`Компрессия кнопок и отдельное поведение accent-кнопок`}),`
`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.controlBlock.massActionPanel`})}),`
`,(0,d.jsx)(t.p,{children:`Панель массовых действий (MassPanelAction) - это компонент, который отображается внизу таблицы и позволяет применять действия к выбранным строкам. Панель появляется автоматически, когда в таблице выбраны строки.`}),`
`,(0,d.jsx)(t.h2,{id:`когда-открывается-панель`,children:`Когда открывается панель`}),`
`,(0,d.jsx)(t.p,{children:`Панель массовых действий появляется автоматически, когда:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Включена функция выбора строк (`,(0,d.jsx)(t.code,{children:`selecting`}),` в `,(0,d.jsx)(t.code,{children:`tableConfig`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Выбрана хотя бы одна строка в таблице`}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`selectingRowsIsActive`}),` равен `,(0,d.jsx)(t.code,{children:`true`})]}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`Панель скрывается автоматически, когда все строки сняты с выбора.`}),`
`,(0,d.jsx)(t.h2,{id:`управление-видимостью`,children:`Управление видимостью`}),`
`,(0,d.jsxs)(t.p,{children:[`По умолчанию панель показывается автоматически при активном `,(0,d.jsx)(t.code,{children:`selecting`}),` и хотя бы одной выбранной строке. Это поведение переопределяется через `,(0,d.jsx)(t.code,{children:`massActionPanel.show`}),`:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`undefined`}),` (по умолчанию) — штатное поведение (selecting + выбранные строки)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`false`}),` — панель не рендерится, действиями вы управляете сами`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`true`}),` — панель показывается всегда, даже без активного selecting и выбранных строк (см. стори «Панель без selecting»)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`замена-leftsideinner`,children:`Замена leftSideInner`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Важно:`}),` Панель массовых действий (`,(0,d.jsx)(t.code,{children:`massActionPanel`}),`) была создана как `,(0,d.jsx)(t.strong,{children:`замена`}),` для `,(0,d.jsx)(t.code,{children:`leftSideInner`}),` в `,(0,d.jsx)(t.code,{children:`controlBlock`}),`.`]}),`
`,(0,d.jsx)(t.h3,{id:`️-не-рекомендуется-использовать-вместе`,children:`⚠️ Не рекомендуется использовать вместе`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`НЕ ЖЕЛАТЕЛЬНО`}),` использовать `,(0,d.jsx)(t.code,{children:`leftSideInner`}),` и `,(0,d.jsx)(t.code,{children:`massActionPanel`}),` одновременно, так как:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Это создает дублирование функциональности`}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`massActionPanel`}),` специально разработан для работы с выбранными строками`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`massActionPanel`}),` имеет адаптивную компрессию и автоматическое позиционирование`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`massActionPanel`}),` лучше интегрирован с функцией выбора строк`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`рекомендация`,children:`Рекомендация`}),`
`,(0,d.jsxs)(t.p,{children:[`Используйте `,(0,d.jsx)(t.code,{children:`massActionPanel`}),` вместо `,(0,d.jsx)(t.code,{children:`leftSideInner`}),` для кнопок, которые должны работать с выбранными строками. Кнопки, которые не зависят от выбора строк, можно оставить в `,(0,d.jsx)(t.code,{children:`leftSideInner`}),` или `,(0,d.jsx)(t.code,{children:`rightSideInner`}),`.`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности-работы`,children:`Особенности работы`}),`
`,(0,d.jsx)(t.h3,{id:`accent-кнопки-всегда-видимы`,children:`Accent кнопки всегда видимы`}),`
`,(0,d.jsxs)(t.p,{children:[`Кнопки с `,(0,d.jsx)(t.code,{children:`view: 'accent'`}),` `,(0,d.jsx)(t.strong,{children:`никогда не скрываются`}),` в дропдауне скрытых действий, даже если панель не помещается по ширине. Они всегда остаются видимыми и сохраняют свой оригинальный порядок относительно других кнопок.`]}),`
`,(0,d.jsx)(t.h3,{id:`адаптивная-компрессия`,children:`Адаптивная компрессия`}),`
`,(0,d.jsx)(t.p,{children:`При нехватке места панель автоматически:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Скрывает обычные кнопки в дропдаун скрытых действий`}),`
`,(0,d.jsx)(t.li,{children:`Оставляет accent кнопки всегда видимыми`}),`
`,(0,d.jsx)(t.li,{children:`Сохраняет порядок кнопок (accent кнопки остаются на своих позициях)`}),`
`,(0,d.jsx)(t.li,{children:`Автоматически центрируется по текущей ширине canvas с учетом обеих боковых панелей`}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`взаимодействие-с-боковыми-панелями`,children:`Взаимодействие с боковыми панелями`}),`
`,(0,d.jsx)(t.p,{children:`При открытии левой или правой Sidebar панель массовых действий автоматически сворачивается, если была развёрнута. Пока открыта хотя бы одна Sidebar, автоматическое состояние остаётся свёрнутым.`}),`
`,(0,d.jsx)(t.p,{children:`Панель автоматически разворачивается только после закрытия всех Sidebar. Если открыты обе, закрытие одной сохраняет автоматическое сворачивание. Позиция и компрессия кнопок пересчитываются по текущей ширине canvas после изменения панелей. Ручное сворачивание и разворачивание остаются доступными.`}),`
`,(0,d.jsx)(t.h3,{id:`размеры-кнопок`,children:`Размеры кнопок`}),`
`,(0,d.jsxs)(t.p,{children:[`Размеры кнопок и дропдаунов панель подбирает сама — по размеру панели (`,(0,d.jsx)(t.code,{children:`massActionPanel.size`}),`: `,(0,d.jsx)(t.code,{children:`m`}),`/`,(0,d.jsx)(t.code,{children:`s`}),`/`,(0,d.jsx)(t.code,{children:`xs`}),`) и компактности. Передавать `,(0,d.jsx)(t.code,{children:`size`}),` кнопкам отдельно `,(0,d.jsx)(t.strong,{children:`не нужно`}),`. Если `,(0,d.jsx)(t.code,{children:`size`}),` всё же задан — он используется как есть.`]}),`
`,(0,d.jsx)(t.h2,{id:`конфигурация`,children:`Конфигурация`}),`
`,(0,d.jsxs)(t.p,{children:[`Панель массовых действий настраивается через `,(0,d.jsx)(t.code,{children:`tableConfig.controlBlock.massActionPanel`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`tableConfig={{
  selecting: {
    state: selectingRowState,
    rowKeyGetter: (row) => row.id,
  },
  controlBlock: {
    massActionPanel: {
      buttons: [
        {
          type: 'button',
          text: 'Действие',
          view: 'secondary', // или 'accent', 'critical', 'primary' и т.д.
          onClick: () => {
            // Обработчик клика
          },
        },
      ],
    },
  },
}}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Помимо `,(0,d.jsx)(t.code,{children:`buttons`}),`, у панели есть необязательные пропсы: `,(0,d.jsx)(t.code,{children:`size`}),` (размер панели, см. «Размеры кнопок»), `,(0,d.jsx)(t.code,{children:`show`}),` (управление видимостью), `,(0,d.jsx)(t.code,{children:`bottom`}),` (отступ панели снизу от контейнера, по умолчанию 24px) и `,(0,d.jsx)(t.code,{children:`collapsedDropdownProps`}),` (пропсы дропдауна скрытых действий). Полное описание типов — в разделе API.`]}),`
`,(0,d.jsx)(t.h2,{id:`типы-кнопок`,children:`Типы кнопок`}),`
`,(0,d.jsx)(t.h3,{id:`button`,children:`Button`}),`
`,(0,d.jsxs)(t.p,{children:[`Используется компонент `,(0,d.jsx)(t.code,{children:`Button`}),` с `,(0,d.jsx)(t.code,{children:`type: 'button'`}),`:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Доступны view: `,(0,d.jsx)(t.code,{children:`'accent'`}),`, `,(0,d.jsx)(t.code,{children:`'secondary'`}),`, `,(0,d.jsx)(t.code,{children:`'critical'`}),`, `,(0,d.jsx)(t.code,{children:`'primary'`}),` и т.д.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`view: 'accent'`}),` - accent кнопки, которые всегда остаются видимыми`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`linkbutton`,children:`LinkButton`}),`
`,(0,d.jsxs)(t.p,{children:[`Кнопка-ссылка с `,(0,d.jsx)(t.code,{children:`type: 'linkButton'`}),` (компонент `,(0,d.jsx)(t.code,{children:`LinkButton`}),`). View задаётся в link-нотации:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  type: 'linkButton',
  text: 'Ссылка-действие',
  view: 'linkSecondary', // 'linkAccent' / 'linkDefault' и т.д.
  onClick: () => {},
}
`})}),`
`,(0,d.jsx)(t.h2,{id:`disabled-состояние`,children:`Disabled состояние`}),`
`,(0,d.jsxs)(t.p,{children:[`Если кнопка имеет `,(0,d.jsx)(t.code,{children:`disabled: true`}),`, можно передать `,(0,d.jsx)(t.code,{children:`disabledTooltipProps`}),` для отображения подсказки при наведении на disabled кнопку:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  type: 'button',
  text: 'Действие',
  view: 'secondary',
  disabled: true,
  disabledTooltipProps: {
    text: 'Выберите строки для выполнения действия',
  },
  onClick: () => {},
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Важно:`}),` disabled кнопка остаётся неактивной и после перемещения в дропдаун скрытых действий — `,(0,d.jsx)(t.code,{children:`disabled`}),` пробрасывается на пункт меню. Подсказка `,(0,d.jsx)(t.code,{children:`disabledTooltipProps`}),` при этом показывается только у кнопок на самой панели, в меню её нет.`]}),`
`,(0,d.jsx)(t.h2,{id:`dropdown-в-кнопках`,children:`Dropdown в кнопках`}),`
`,(0,d.jsx)(t.p,{children:`Кнопки могут иметь вложенный dropdown:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  type: 'button',
  text: 'Действие с меню',
  view: 'secondary',
  dropdown: {
    items: [
      { label: 'Опция 1', value: '1' },
      { label: 'Опция 2', value: '2' },
    ],
    onItemSelect: (item) => {
      // Обработчик выбора
    },
  },
}
`})}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-controlblock-masspanelaction-api--docs`,children:`MassPanelAction API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};