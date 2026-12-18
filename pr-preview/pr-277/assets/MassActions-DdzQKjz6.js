import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-DCyYL5AQ.js";import{vi as a,yi as o}from"./vendor-BkL9tTI9.js";import{n as s,t as c}from"./MassActions.stories-CFasr6ei.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`massactions`,children:`MassActions`}),`
`,(0,d.jsx)(t.p,{children:`Базовый адаптивный компонент панели массовых действий. Независим от таблицы - может использоваться с любым контейнером. Поддерживает автоматическую компрессию кнопок при нехватке места, сворачивание/разворачивание, удобное позиционирование и другие возможности.`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Автоматическая компрессия кнопок при нехватке места`}),`
`,(0,d.jsx)(t.li,{children:`Accent-кнопки всегда остаются видимыми`}),`
`,(0,d.jsx)(t.li,{children:`Автоцентрирование относительно контейнера`}),`
`,(0,d.jsx)(t.li,{children:`Поддержка двух типов кнопок: Button и LinkButton`}),`
`,(0,d.jsxs)(t.li,{children:[`Размеры кнопок подбираются автоматически — передавать `,(0,d.jsx)(t.code,{children:`size`}),` кнопкам не нужно (если задан, используется как есть)`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,d.jsx)(t.h3,{id:`counter`,children:`Counter`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`MassActions.Counter`}),` — компонент счетчика выбранных элементов. Может отображать чекбокс, текст и анимированный badge с количеством.`]}),`
`,(0,d.jsx)(t.h4,{id:`логика-работы-чекбокса`,children:`Логика работы чекбокса`}),`
`,(0,d.jsx)(t.p,{children:`Чекбокс в Counter имеет три состояния:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`checked = true`}),` — когда все элементы выбраны (`,(0,d.jsx)(t.code,{children:`selectedCount === totalCount`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`indeterminate = true`}),` — когда выбрано частично (`,(0,d.jsx)(t.code,{children:`0 < selectedCount < totalCount`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`checked = false, indeterminate = false`}),` — когда ничего не выбрано (`,(0,d.jsx)(t.code,{children:`selectedCount === 0`}),`)`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Важно:`}),` Состояние чекбокса должно вычисляться на основе `,(0,d.jsx)(t.code,{children:`selectedCount`}),` и общего количества элементов, а не храниться в отдельном состоянии. Это обеспечивает синхронизацию между ручным выделением элементов и состоянием чекбокса.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`// Правильная реализация логики чекбокса
const items = [...]; // массив всех элементов
const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

// Вычисляем состояние на основе selectedItems
const allSelected = selectedItems.size === items.length;
const someSelected = selectedItems.size > 0 && selectedItems.size < items.length;
const checked = allSelected;
const indeterminate = someSelected;

const handleCheckboxChange = (isChecked: boolean) => {
  if (isChecked) {
    // Выделяем все элементы
    setSelectedItems(new Set(items.map((item) => item.id)));
  } else {
    // Снимаем выделение со всех элементов
    setSelectedItems(new Set());
  }
};

<MassActions.Counter
  selectedCount={selectedItems.size}
  showCheckbox
  checked={checked}
  indeterminate={indeterminate}
  onCheckboxChange={(e) => handleCheckboxChange(e.target.checked)}
/>
`})}),`
`,(0,d.jsx)(t.h2,{id:`massactionsstatic`,children:`MassActionsStatic`}),`
`,(0,d.jsx)(t.p,{children:`Статический компонент панели действий без адаптивной компрессии. Предназначен для использования в местах, где не требуется автоматическое скрытие кнопок (например, в боковых панелях LeftPanel).`}),`
`,(0,d.jsxs)(t.p,{children:[`В отличие от `,(0,d.jsx)(t.code,{children:`MassActions`}),`, `,(0,d.jsx)(t.code,{children:`MassActionsStatic`}),` не поддерживает компрессию кнопок и позиционирование относительно контейнера. Поддерживает блочное отображение через проп `,(0,d.jsx)(t.code,{children:`position`}),` (`,(0,d.jsx)(t.code,{children:`static`}),` или `,(0,d.jsx)(t.code,{children:`relative`}),`), что позволяет использовать компонент как обычный блок без абсолютного позиционирования.`]}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsx)(t.h3,{id:`компрессия-кнопок`,children:`Компрессия кнопок`}),`
`,(0,d.jsx)(t.p,{children:`При нехватке места кнопки автоматически скрываются в дропдауне скрытых действий:`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsx)(t.li,{children:`Все accent-кнопки всегда видимы`}),`
`,(0,d.jsx)(t.li,{children:`Обычные кнопки добавляются по порядку, пока помещаются`}),`
`,(0,d.jsx)(t.li,{children:`Остальные кнопки идут в дропдаун скрытых действий`}),`
`]}),`
`,(0,d.jsx)(t.h3,{id:`позиционирование`,children:`Позиционирование`}),`
`,(0,d.jsxs)(t.p,{children:[`Панель автоматически центрируется относительно переданного контейнера (`,(0,d.jsx)(t.code,{children:`containerRef`}),`). В большинстве сценариев достаточно просто передать корректный контейнер, дополнительная настройка через `,(0,d.jsx)(t.code,{children:`sidebarConfig`}),` нужна только для продвинутых кейсов.`]}),`
`,(0,d.jsx)(t.h3,{id:`размеры-кнопок`,children:`Размеры кнопок`}),`
`,(0,d.jsxs)(t.p,{children:[`Размеры кнопок и дропдаунов панель подбирает сама — по режиму отображения. В обычном режиме кнопки рендерятся размером `,(0,d.jsx)(t.code,{children:`s`}),`, в компактном (узкий вьюпорт, до 1280px включительно) — `,(0,d.jsx)(t.code,{children:`xs`}),`. Передавать `,(0,d.jsx)(t.code,{children:`size`}),` кнопкам отдельно `,(0,d.jsx)(t.strong,{children:`не нужно`}),`. Если `,(0,d.jsx)(t.code,{children:`size`}),` всё же задан — он используется как есть.`]}),`
`,(0,d.jsx)(t.h2,{id:`типы-кнопок`,children:`Типы кнопок`}),`
`,(0,d.jsxs)(t.p,{children:[`Каждый элемент массива `,(0,d.jsx)(t.code,{children:`buttons`}),` — это либо обычная кнопка (`,(0,d.jsx)(t.code,{children:`type: 'button'`}),`, компонент `,(0,d.jsx)(t.code,{children:`Button`}),`), либо кнопка-ссылка (`,(0,d.jsx)(t.code,{children:`type: 'linkButton'`}),`, компонент `,(0,d.jsx)(t.code,{children:`LinkButton`}),`). Кнопки с `,(0,d.jsx)(t.code,{children:`view: 'accent'`}),` никогда не скрываются в дропдауне скрытых действий.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`buttons={[
  {
    type: 'button',
    text: 'Действие',
    view: 'secondary', // 'accent' / 'critical' / 'primary' и т.д.
    onClick: () => {},
  },
  {
    type: 'linkButton',
    text: 'Ссылка-действие',
    view: 'linkSecondary', // link-стили: 'linkAccent' / 'linkDefault' и т.д.
    onClick: () => {},
  },
]}
`})}),`
`,(0,d.jsx)(t.h2,{id:`disabled-состояние`,children:`Disabled-состояние`}),`
`,(0,d.jsxs)(t.p,{children:[`Если у кнопки `,(0,d.jsx)(t.code,{children:`disabled: true`}),`, можно передать `,(0,d.jsx)(t.code,{children:`disabledTooltipProps`}),` — подсказку, которая покажется при наведении на неактивную кнопку:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  type: 'button',
  text: 'Действие',
  view: 'secondary',
  disabled: true,
  disabledTooltipProps: {
    text: 'Выберите элементы для выполнения действия',
  },
  onClick: () => {},
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`Важно:`}),` disabled-кнопка остаётся неактивной и после ухода в дропдаун скрытых действий — `,(0,d.jsx)(t.code,{children:`disabled`}),` пробрасывается на пункт меню. Подсказка `,(0,d.jsx)(t.code,{children:`disabledTooltipProps`}),` при этом показывается только у кнопок на самой панели, в меню её нет.`]}),`
`,(0,d.jsx)(t.h2,{id:`dropdown-в-кнопках`,children:`Dropdown в кнопках`}),`
`,(0,d.jsx)(t.p,{children:`Кнопка может открывать вложенный dropdown:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`{
  type: 'button',
  text: 'Действие с меню',
  view: 'secondary',
  dropdown: {
    items: [
      { label: 'Опция 1', value: '1' },
      { label: 'Опция 2', value: '2' },
    ],
    onItemSelect: (item) => {},
  },
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Стили меню задаются через `,(0,d.jsx)(t.code,{children:`className`}),` или `,(0,d.jsx)(t.code,{children:`style`}),` в `,(0,d.jsx)(t.code,{children:`dropdown`}),`, стили меню «Ещё» со скрытыми кнопками — через `,(0,d.jsx)(t.code,{children:`collapsedDropdownProps.className`}),` или `,(0,d.jsx)(t.code,{children:`collapsedDropdownProps.style`}),`. Поле `,(0,d.jsx)(t.code,{children:`$css`}),` в `,(0,d.jsx)(t.code,{children:`dropdown`}),` и `,(0,d.jsx)(t.code,{children:`collapsedDropdownProps`}),` устарело, как и проп `,(0,d.jsx)(t.code,{children:`buttonStyles`}),` у `,(0,d.jsx)(t.code,{children:`MassActionsButton`}),` (используйте `,(0,d.jsx)(t.code,{children:`className`}),` или `,(0,d.jsx)(t.code,{children:`style`}),` кнопки); они будут удалены в следующей major-версии.`]}),`
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах и пропсах — `,(0,d.jsx)(t.a,{href:`?path=/docs/organisms-massactions-api--docs`,children:`MassActions API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};