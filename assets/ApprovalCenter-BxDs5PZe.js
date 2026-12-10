import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DdepsKkJ.js";import{Tn as a,wn as o}from"./vendor-DzpQI87D.js";import{n as s,t as c}from"./ApprovalCenter.stories-_7eqyBEU.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`approvalcenter`,children:`ApprovalCenter`}),`
`,(0,d.jsx)(t.p,{children:`Компонент согласований. Используется в случаях, когда необходимо необходимо отобразить последовательные согласования между группами лиц. Показывает текущее состояние, а также общую историю.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Поддержка превью `,(0,d.jsx)(t.code,{children:`preview`}),` - экран, необходимый для кейсов, когда данные ещё не были получены`]}),`
`,(0,d.jsxs)(t.li,{children:[`Возможность переключения и скрытия вкладок `,(0,d.jsx)(t.code,{children:`tabs`}),` - управление состоянием вкладок (`,(0,d.jsx)(t.code,{children:`Tabs`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Переименование встроенных вкладок `,(0,d.jsx)(t.code,{children:`tabs.titles`}),` - например, «История согласования» вместо «История изменений»`]}),`
`,(0,d.jsxs)(t.li,{children:[`Собственные вкладки `,(0,d.jsx)(t.code,{children:`customTabs`}),` - вкладки со своим названием и произвольным содержимым после встроенных`]}),`
`,(0,d.jsxs)(t.li,{children:[`Управление жизненным циклом `,(0,d.jsx)(t.code,{children:`lifeCycle`}),` - параметры отображения вкладки жизненного цикла`]}),`
`,(0,d.jsxs)(t.li,{children:[`Управление историей `,(0,d.jsx)(t.code,{children:`history`}),` - параметры отображения вкладки истории`]}),`
`,(0,d.jsxs)(t.li,{children:[`Раскрывающиеся пункты истории `,(0,d.jsx)(t.code,{children:`history[].content`}),` - пункт с дополнительным содержимым становится аккордеоном`]}),`
`,(0,d.jsxs)(t.li,{children:[`Кастомизация через `,(0,d.jsx)(t.code,{children:`$css`}),` - передача собственных CSS стилей в корневой элемент компонента`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Встроенные вкладки (`,(0,d.jsx)(t.code,{children:`LIFE_CYCLE`}),`, `,(0,d.jsx)(t.code,{children:`HISTORY`}),`) и их порядок задаёт `,(0,d.jsx)(t.code,{children:`tabs.available`}),`. Чтобы скрыть встроенную вкладку, не указывайте её: например, `,(0,d.jsx)(t.code,{children:`available: ['LIFE_CYCLE']`}),`. Вместо строк можно использовать константу `,(0,d.jsx)(t.code,{children:`APPROVAL_CENTER_TAB`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Собственные вкладки из `,(0,d.jsx)(t.code,{children:`customTabs`}),` отображаются после встроенных в порядке массива. `,(0,d.jsx)(t.code,{children:`key`}),` должен быть уникальным и не совпадать со встроенными вкладками.`]}),`
`,(0,d.jsxs)(t.li,{children:[`При первом рендере открыта вкладка `,(0,d.jsx)(t.code,{children:`tabs.active`}),`, а если её нет в `,(0,d.jsx)(t.code,{children:`tabs.available`}),` — первая вкладка.`]}),`
`,(0,d.jsx)(t.li,{children:`Если доступна одна вкладка, шапка вкладок не отображается.`}),`
`,(0,d.jsx)(t.li,{children:`Содержимое собственной вкладки прокручивается так же, как встроенные вкладки.`}),`
`,(0,d.jsxs)(t.li,{children:[`Пункт истории с `,(0,d.jsx)(t.code,{children:`content`}),` раскрывается по клику на строку пункта, `,(0,d.jsx)(t.code,{children:`open`}),` задаёт состояние при первом рендере.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Передавайте в пункты истории `,(0,d.jsx)(t.code,{children:`id`}),` события. Без него ключ пункта строится из `,(0,d.jsx)(t.code,{children:`actionDate`}),` и `,(0,d.jsx)(t.code,{children:`actionTitle`}),`: записи с одинаковыми датой и заголовком различаются только порядком, и при изменении списка раскрытие может перейти к другой записи. Если `,(0,d.jsx)(t.code,{children:`actionDate`}),` приходит без секунд, совпадут все одноимённые записи в одну минуту.`]}),`
`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { ApprovalCenter } from '@daisforge/ui';

<ApprovalCenter
  tabs={{
    active: 'LIFE_CYCLE',
    available: ['LIFE_CYCLE', 'HISTORY'],
    titles: { HISTORY: 'История согласования' },
  }}
  customTabs={[
    { key: 'documents', title: 'Документы', content: <DocumentsList /> },
  ]}
  lifeCycle={lifeCycle}
  history={[
    {
      id: 'event-2',
      status: 'WAIT',
      actionTitle: 'Менеджер услуги внес изменения',
      actionDate: '2026-06-28T08:15:00.000Z',
      content: <ServiceChanges />,
      open: true,
    },
  ]}
/>;
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов — в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-approvalcenter-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};