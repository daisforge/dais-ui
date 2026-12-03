import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{_ as n,d as r,p as i}from"./blocks-GpZbEV-P.js";import{mt as a,pt as o}from"./vendor-D2qwZbwG.js";import{n as s,t as c}from"./Table.controlBlock.stories-Bk1NO5Kq.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`control-block-configuration`,children:`Control Block Configuration`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Верхняя панель инструментов таблицы`}),`
`,(0,d.jsx)(t.li,{children:`Кастомные фичи с отображением в controlBlock или sidebar`}),`
`,(0,d.jsx)(t.li,{children:`Компрессия и перенос фич при нехватке места`}),`
`]}),`
`,(0,d.jsx)(t.p,{children:`В таблице присутствует возможность настраивать панель управления таблицы (верхний блок с кнопками).`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.controlBlock`})}),`
`,(0,d.jsx)(t.h2,{id:`breaking-changes-v20`,children:`Breaking Changes (v2.0)`}),`
`,(0,d.jsx)(t.h3,{id:`1-удалены-устаревшие-свойства`,children:`1. Удалены устаревшие свойства:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`dropdown`}),` - заменен на `,(0,d.jsx)(t.code,{children:`details`}),` для Sidebar-представления`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`customDropdownItem`}),` - больше не поддерживается`]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`2-новые-обязательные-требования`,children:`2. Новые обязательные требования:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Для отображения в Sidebar необходимо указывать `,(0,d.jsx)(t.code,{children:`details`})]}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`3-новые-типы-фич`,children:`3. Новые типы фич:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`button`}),` - кнопка с иконкой и действием`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`switch`}),` - переключатель`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`select`}),` - выпадающий список`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`custom`}),` - кастомный рендер`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности-работы-controlblock`,children:`Особенности работы ControlBlock`}),`
`,(0,d.jsx)(t.h3,{id:`1-лимит-отображения`,children:`1. Лимит отображения`}),`
`,(0,d.jsx)(t.p,{children:`Не более 5 фич одновременно в ControlBlock`}),`
`,(0,d.jsx)(t.h3,{id:`2-обязательные-фичи`,children:`2. Обязательные фичи`}),`
`,(0,d.jsxs)(t.p,{children:[`С `,(0,d.jsx)(t.code,{children:`mandatory: true`}),` всегда остаются в ControlBlock, при включённой компрессии при минимально возможном размере таблицы они будут скрыты в кнопку-dropdown ... (многоточие). Если это ваша кастомная фича, то надо обязательно описать ее details (будет использоваться для отображения в кнопке-dropdown)`]}),`
`,(0,d.jsx)(t.h3,{id:`3-автоматическое-распределение`,children:`3. Автоматическое распределение:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Фичи с `,(0,d.jsx)(t.code,{children:`details`}),` переносятся в Sidebar при превышении лимита (у которых mandatory: false)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Фичи без `,(0,d.jsx)(t.code,{children:`details`}),` скрываются при превышении лимита`]}),`
`]}),`
`,(0,d.jsx)(t.h4,{id:`пример-миграции-с-v1-на-v2`,children:`Пример миграции с v1 на v2:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`  // Было (v1):
  {
    value: 'feature',
    dropdown: { contentRight: <Component /> }
  }
  // Стало (v2):
  {
    value: 'feature',
    onClick: () => {}, // обязательно
    details: {
    type: 'custom',
    render: () => <Component />
    }
  }
`})}),`
`,(0,d.jsx)(t.h4,{id:`конфигурация-таблицы-v20`,children:`Конфигурация таблицы (v2.0)`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-jsx`,children:`const [rows] = useState(createRows);
const [pinIsActive, setPinIsActive] = useState(false);

const tableConfig = {
  controlBlock: {
    customFeatures: [
      {
        value: 'customPin',
        label: pinIsActive ? 'Открепить' : 'Закрепить',
        Icon: pinIsActive ? IconPinOutline : IconPinFill,
        onClick: () => setPinIsActive(!pinIsActive),
        details: {
          type: 'switch',
          label: 'Закрепление колонок',
          checked: pinIsActive,
          onChange: () => setPinIsActive(!pinIsActive),
        },
      },
    ],
  },
};
`})}),`
`,(0,d.jsx)(t.h3,{id:`правила-использования`,children:`Правила использования:`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Для Sidebar-представления используйте `,(0,d.jsx)(t.code,{children:`details`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Фичи без `,(0,d.jsx)(t.code,{children:`details`}),` не попадают в Sidebar`]}),`
`,(0,d.jsxs)(t.li,{children:[`Используйте `,(0,d.jsx)(t.code,{children:`mandatory: true`}),` для важных фич`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание типов - в разделе `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-table-controlblock-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(i,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),n(),s()})))()}f();export{u as default};