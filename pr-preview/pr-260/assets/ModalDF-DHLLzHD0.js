import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DHdhyKob.js";import{Tn as a,wn as o}from"./vendor-BDnjTwVb.js";import{n as s,t as c}from"./ModalDF.stories-Ct9dwCFC.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`modaldf`,children:`ModalDF`}),`
`,(0,d.jsx)(t.p,{children:`Стилизованный модальный компонент дизайн-системы. Собирается из набора готовых блоков — от простого модального окна до двухколоночных сценариев с дополнительной панелью.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Поддержка полноэкранного режима с сохранением состояния`}),`
`,(0,d.jsxs)(t.li,{children:[`Гибкая настройка контейнера контента через `,(0,d.jsx)(t.code,{children:`contentContainerProps`})]}),`
`,(0,d.jsx)(t.li,{children:`Наличие сервисных кнопок (fullscreen / close) даже без шапки`}),`
`,(0,d.jsx)(t.li,{children:`Набор compound-компонентов для построения консистентных шапок и футеров`}),`
`,(0,d.jsxs)(t.li,{children:[`Двухколоночная раскладка через `,(0,d.jsx)(t.code,{children:`ModalDF.Left`}),` и `,(0,d.jsx)(t.code,{children:`ModalDF.Main`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`ModalDF.Left; // Левая колонка
ModalDF.Main; // Основная колонка
ModalDF.Header; // Шапка: заголовок, подзаголовок, бейдж, правый блок, кнопка «назад»
ModalDF.Footer; // Футер: левый и правый блоки кнопок
ModalDF.Content; // Контейнер контента
ModalDF.Divider; // Разделитель
ModalDF.ServiceButtons; // Кнопки fullscreen/close
ModalDF.DotsIconButton; // Иконка «троеточие» с Dropdown
ModalDF.BackIconButton; // Кнопка «назад»
`})}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`ModalDF.Header`}),` — заголовок, подзаголовок, бейдж, правый блок действий и кнопка «назад»`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`ModalDF.Footer`}),` — разделение кнопок и ссылок на левый и правый блоки`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`ModalDF.ServiceButtons`}),` — блок с кнопками fullscreen/close`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`ModalDF.DotsIconButton`}),` — иконка «троеточие» с поддержкой dropdown`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`ModalDF.BackIconButton`}),` — кнопка «назад», доступна для произвольного использования`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`ModalDF.Left`}),`, `,(0,d.jsx)(t.code,{children:`ModalDF.Main`}),`, `,(0,d.jsx)(t.code,{children:`ModalDF.Content`}),`, `,(0,d.jsx)(t.code,{children:`ModalDF.Divider`}),` — контейнеры, наследуют `,(0,d.jsx)(t.code,{children:`BoxProps`}),`, принимают `,(0,d.jsx)(t.code,{children:`$css`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`fullScreen`}),` — включает встроенный менеджер полноэкранного режима. Можно передать callbacks и управлять сохранением состояния между открытиями`]}),`
`,(0,d.jsxs)(t.li,{children:[`Ширину рекомендуется задавать через `,(0,d.jsx)(t.code,{children:`contentContainerProps.css`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Базовые пропсы наследуются от `,(0,d.jsx)(t.code,{children:`ModalCompProps`}),` (`,(0,d.jsx)(t.a,{href:`https://plasma.sberdevices.ru/sdds-finai/components/modal/`,rel:`nofollow`,children:`документация SDDS`}),`)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`календарь-в-прокручиваемом-содержимом`,children:`Календарь в прокручиваемом содержимом`}),`
`,(0,d.jsxs)(t.p,{children:[`Укажите `,(0,d.jsx)(t.code,{children:`portal`}),` у `,(0,d.jsx)(t.code,{children:`FormDatePickerRange`}),`, чтобы открыть календарь поверх границ `,(0,d.jsx)(t.code,{children:`ModalDF.Content`}),`. Выберите `,(0,d.jsx)(t.code,{children:`zIndex`}),` выше слоя модального окна и передайте селектор портала в `,(0,d.jsx)(t.code,{children:`focusTrapSelectors`}),` у `,(0,d.jsx)(t.code,{children:`ModalDF`}),`, чтобы фокус мог переходить на календарь.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<ModalDF
  opened={opened}
  onClose={onClose}
  focusTrapSelectors={['#registry-calendar-portal']}
>
  <ModalDF.Main>
    <ModalDF.Header title="Выберите период" />
    <ModalDF.Content>
      <FormDatePickerRange
        name="period"
        stretchField
        portal="registry-calendar-portal"
        zIndex="10001"
      />
    </ModalDF.Content>
  </ModalDF.Main>
</ModalDF>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов и compound-пропсов — в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-modaldf-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};