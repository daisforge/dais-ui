import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-B-Q7Ffnm.js";import{Tn as a,wn as o}from"./vendor-D1oX4N9v.js";import{n as s,t as c}from"./TableCanvas.controlBlock.stories-Q2XPWWWp.js";function l(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`controlblock-tablecanvas`,children:`ControlBlock (TableCanvas)`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`tableConfig.controlBlock`})}),`
`,(0,d.jsx)(t.p,{children:`Панель управления таблицы (верхний блок с кнопками).`}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsx)(t.li,{children:`Поиск по таблице`}),`
`,(0,d.jsxs)(t.li,{children:[`Кнопки действий (`,(0,d.jsx)(t.code,{children:`rightSideInner`}),`) и кастомные фичи с иконками (`,(0,d.jsx)(t.code,{children:`customFeatures`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Встроенные фичи: ключ-текст, группировка строк, размер строк, полноэкранный режим`}),`
`,(0,d.jsxs)(t.li,{children:[`Режим редактирования с кастомным слотом слева (`,(0,d.jsx)(t.code,{children:`editModeLeftSlot`}),`)`]}),`
`,(0,d.jsx)(t.li,{children:`Заголовок таблицы и сворачивание, внутри панели или над таблицей`}),`
`,(0,d.jsxs)(t.li,{children:[`Три размера панели: `,(0,d.jsx)(t.code,{children:`m`}),`, `,(0,d.jsx)(t.code,{children:`s`}),`, `,(0,d.jsx)(t.code,{children:`xs`}),`. `,(0,d.jsx)(t.code,{children:`m`}),` и `,(0,d.jsx)(t.code,{children:`s`}),` одинаковы и подходят всем продуктам, `,(0,d.jsx)(t.code,{children:`xs`}),` использует команда APE`]}),`
`,(0,d.jsxs)(t.li,{children:[`Компрессия по ширине: лишние фичи уезжают в overflow-дропдаун, его ширина, размер и иконки внутри подстраиваются под `,(0,d.jsx)(t.code,{children:`rowSize`})]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Списки кнопок и их подменю по умолчанию растут по содержимому в диапазоне своего размера: `,(0,d.jsx)(t.code,{children:`small`}),` — XS Tight (120–300 px), `,(0,d.jsx)(t.code,{children:`medium`}),` — S (120–380 px), `,(0,d.jsx)(t.code,{children:`big`}),` — M (140–440 px). При достижении максимума длинные подписи переносятся. Явный `,(0,d.jsx)(t.code,{children:`listWidth`}),` задаёт ширину, в том числе за пределами диапазона. В строке `,(0,d.jsx)(t.code,{children:`medium`}),` иконки пунктов имеют размер 16 px.`]}),`
`,(0,d.jsx)(t.p,{children:`В примере «Все фичи» откройте вкладку «Основная» и нажмите «Экспорт». Сузьте окно примера до появления «Экспорт» в меню «…» и снова откройте список. В обоих случаях доступны CSV, Excel и PDF.`}),`
`,(0,d.jsx)(t.h2,{id:`размеры`,children:`Размеры`}),`
`,(0,d.jsxs)(t.p,{children:[`Размер панели задаётся в `,(0,d.jsx)(t.code,{children:`tableConfig.controlBlock.size`}),`: `,(0,d.jsx)(t.code,{children:`m`}),`, `,(0,d.jsx)(t.code,{children:`s`}),` или `,(0,d.jsx)(t.code,{children:`xs`}),`. Размер каскадно применяется к кнопкам, поиску, заголовку и кнопке сворачивания. Высота панели: `,(0,d.jsx)(t.code,{children:`m`}),` и `,(0,d.jsx)(t.code,{children:`s`}),` дают 40px, `,(0,d.jsx)(t.code,{children:`xs`}),` дает 32px.`]}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`m`}),` и `,(0,d.jsx)(t.code,{children:`s`}),` дают одинаковый размер и предназначены для всех продуктов. `,(0,d.jsx)(t.code,{children:`xs`}),` это компактный режим, его использует команда APE. Примеры `,(0,d.jsx)(t.code,{children:`xs`}),` смотрите в разделе ControlBlock APE.`]}),`
`,(0,d.jsx)(t.h2,{id:`заголовок-и-сворачивание`,children:`Заголовок и сворачивание`}),`
`,(0,d.jsxs)(t.p,{children:[`Заголовок и сворачивание настраиваются в `,(0,d.jsx)(t.code,{children:`tableConfig.collapsing`}),` (на уровне всей таблицы, рядом с `,(0,d.jsx)(t.code,{children:`controlBlock`}),`, а не внутри него).`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`titleText`}),` показывает заголовок таблицы (для своего узла есть `,(0,d.jsx)(t.code,{children:`titleRender`}),`).`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`enableCollapse`}),` добавляет кнопку сворачивания таблицы.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`collapseButtonPlacement`}),` задаёт, где живут заголовок и кнопка: `,(0,d.jsx)(t.code,{children:`inside`}),` (по умолчанию) рисует их внутри самой панели, `,(0,d.jsx)(t.code,{children:`above`}),` выносит в отдельную полосу над таблицей. Для режима `,(0,d.jsx)(t.code,{children:`above`}),` есть `,(0,d.jsx)(t.code,{children:`collapseButtonAboveRightSlot`}),` под свой контент справа.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`фичи-и-details`,children:`Фичи и details`}),`
`,(0,d.jsxs)(t.p,{children:[`Кастомные фичи задаются в `,(0,d.jsx)(t.code,{children:`tableConfig.controlBlock.customFeatures`}),` (массив). Каждая фича рисуется в панели как иконка, а при компрессии может уехать в overflow-дропдаун.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Иконку в самой панели задают на фиче через `,(0,d.jsx)(t.code,{children:`Icon`}),` (компонент иконки) или `,(0,d.jsx)(t.code,{children:`CustomIconRender`}),` (свой рендер).`]}),`
`,(0,d.jsxs)(t.p,{children:[`Поле `,(0,d.jsx)(t.code,{children:`details`}),` (на той же фиче) описывает, как фича выглядит, когда уезжает в дропдаун. Раньше `,(0,d.jsx)(t.code,{children:`details`}),` отвечал за правый сайдбар, теперь за дропдаун. Имя оставили, чтобы не ломать существующий код.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Типы `,(0,d.jsx)(t.code,{children:`details`}),`:`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`button`}),` — пункт с иконкой и действием`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`switch`}),` — переключатель`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`select`}),` — выпадающий список`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`custom`}),` — свой рендер пункта`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Точные типы фич и `,(0,d.jsx)(t.code,{children:`details`}),` смотрите в `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-controlblock-api--docs`,children:`ControlBlock API`}),`, готовые примеры — в stories ниже.`]}),`
`,(0,d.jsx)(t.h2,{id:`поведение-при-компрессии`,children:`Поведение при компрессии`}),`
`,(0,d.jsxs)(t.p,{children:[`Когда таблице не хватает ширины, фичи по одной уезжают в overflow-дропдаун (троеточие). В дропдауне фича показывается по своему `,(0,d.jsx)(t.code,{children:`details`}),`; фича без `,(0,d.jsx)(t.code,{children:`details`}),` при нехватке места просто скрывается.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Оба флага ниже задаются на самой фиче (элемент массива `,(0,d.jsx)(t.code,{children:`customFeatures`}),`):`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`canBeCompressedInToolsMenu`}),` управляет уходом фичи в дропдаун. По умолчанию `,(0,d.jsx)(t.code,{children:`true`}),`, при нехватке места фича может уехать в overflow-дропдаун. Поставьте `,(0,d.jsx)(t.code,{children:`false`}),`, чтобы фича всегда оставалась видимой в панели и никогда не пряталась.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`mandatory: true`}),` ставит фичу в начало панели и закрепляет её там. Влияет на порядок и присутствие фичи в панели (наследие старого распределения панель и сайдбар), а уходом в дропдаун управляет именно `,(0,d.jsx)(t.code,{children:`canBeCompressedInToolsMenu`}),`.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`размер-иконок-в-дропдауне`,children:`Размер иконок в дропдауне`}),`
`,(0,d.jsxs)(t.p,{children:[`Сам дропдаун подстраивается под `,(0,d.jsx)(t.code,{children:`rowSize`}),`: на маленьком `,(0,d.jsx)(t.code,{children:`rowSize`}),` он уже и компактнее. Поэтому и иконки внутри берутся на ступень меньше, чем в самой панели.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Наши штатные фичи мы размеряем сами по дизайн-макетам. Иконки-компоненты (`,(0,d.jsx)(t.code,{children:`Icon`}),`), а также ключ-текст, группировка и вид отображения мельчают в дропдауне автоматически, ничего делать не нужно.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Свои кастомные фичи в правой части размеряете вы. Готовый JSX размер сам не знает, поэтому кастомные рендеры получают контекст `,(0,d.jsx)(t.code,{children:`{ rowSize, isInDropdown }`}),` и подбирают размер сами. `,(0,d.jsx)(t.code,{children:`isInDropdown`}),` отличает панель (`,(0,d.jsx)(t.code,{children:`false`}),`, иконка обычная) от дропдауна (`,(0,d.jsx)(t.code,{children:`true`}),`, мельче при маленьком `,(0,d.jsx)(t.code,{children:`rowSize`}),`):`]}),`
`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`// кастомная иконка фичи в панели и в дропдауне (поле CustomIconRender фичи)
CustomIconRender: ({ rowSize, isInDropdown }) => (
  <IconStar size={isInDropdown && rowSize === 'small' ? 'xs' : 's'} />
),

// иконка фичи в details, задаём функцией вместо готового узла
details: {
  type: 'button',
  label: 'Экспорт',
  icon: ({ rowSize, isInDropdown }) => (
    <IconExport size={isInDropdown && rowSize === 'small' ? 'xs' : 's'} />
  ),
  onClick: handleExport,
},

// иконка кнопки rightSideInner, когда она уезжает в дропдаун
{
  text: 'Сохранить',
  contentLeft: <IconSave />,
  dropdownIconRender: ({ rowSize }) => (
    <IconSave size={rowSize === 'small' ? 'xs' : 's'} />
  ),
},
`})}),`
`,(0,d.jsxs)(t.p,{children:[`Если оставить статичный узел (`,(0,d.jsx)(t.code,{children:`icon: <IconExport />`}),`, `,(0,d.jsx)(t.code,{children:`CustomIconRender: () => <Icon />`}),`), он работает как раньше, просто размер в дропдауне не меняется.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Подробнее смотрите примеры в сториях ниже: там кастомные фичи получают `,(0,d.jsx)(t.code,{children:`rowSize`}),` и `,(0,d.jsx)(t.code,{children:`isInDropdown`}),` и сами выбирают размер иконки для дропдауна.`]}),`
`,(0,d.jsx)(t.h2,{id:`размер-строк-снаружи`,children:`Размер строк снаружи`}),`
`,(0,d.jsxs)(t.p,{children:[`Кнопка размера строк в панели включается `,(0,d.jsx)(t.code,{children:`rowSize.showInControl`}),`. По умолчанию
размер хранится внутри таблицы (начальное значение — `,(0,d.jsx)(t.code,{children:`rowSize.default`}),`). Если
переключатель нужен и вне таблицы, передайте `,(0,d.jsx)(t.code,{children:`rowSize.state`}),` — кортеж
`,(0,d.jsx)(t.code,{children:`[size, setSize]`}),`: таблица читает размер оттуда, а кнопка в панели меняет его
через тот же setter.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const rowSizeState = useState<SIZE>('medium');

tableConfig={{ rowSize: { state: rowSizeState, showInControl: true } }}
`})}),`
`,(0,d.jsx)(t.h2,{id:`кнопки-с-дропдауном`,children:`Кнопки с дропдауном`}),`
`,(0,d.jsxs)(t.p,{children:[`Для кнопки в `,(0,d.jsx)(t.code,{children:`rightSideInner`}),` можно ограничить высоту списка через `,(0,d.jsx)(t.code,{children:`dropdown.listMaxHeight`}),`, например `,(0,d.jsx)(t.code,{children:`'240px'`}),`. Длинный список прокручивается и при открытии с панели, и при открытии этой кнопки через «…».`]}),`
`,(0,d.jsxs)(t.p,{children:[`У кнопок правой части (`,(0,d.jsx)(t.code,{children:`rightSideInner`}),`) с `,(0,d.jsx)(t.code,{children:`dropdown`}),` шеврон раскрытия рисуется автоматически. Если `,(0,d.jsx)(t.code,{children:`contentRight`}),` не задан, кнопка сама показывает справа `,(0,d.jsx)(t.code,{children:`IconChevronDown`}),` с анимацией флипа при открытии дропдауна. Размер шеврона берётся из той же размерной сетки, что и иконки кнопок, отдельно его задавать не нужно.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Если `,(0,d.jsx)(t.code,{children:`contentRight`}),` задан (например счётчик у группировки), используется он, авто-шеврон не добавляется. Анимацию флипа панель навешивает только на свой авто-шеврон, ваш `,(0,d.jsx)(t.code,{children:`contentRight`}),` рендерится как есть, контроль за анимация остается на вашей стороне в этом случае.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Размер иконки кнопки (`,(0,d.jsx)(t.code,{children:`contentLeft`}),`) панель задаёт сама под свой размер, отдельно его указывать не нужно. Но если вы явно проставили `,(0,d.jsx)(t.code,{children:`size`}),` на иконке своей кнопки, он сохраняется, панель его не перезаписывает.`]}),`
`,(0,d.jsx)(t.h2,{id:`разделители`,children:`Разделители`}),`
`,(0,d.jsxs)(t.p,{children:[`На фиче в `,(0,d.jsx)(t.code,{children:`customFeatures`}),` можно включить разделитель слева через `,(0,d.jsx)(t.code,{children:`dividerLeft: true`}),`. Если по дизайн-макету ваша кастомная фича отделена разделителем, задайте `,(0,d.jsx)(t.code,{children:`dividerLeft`}),`. Разделители сохраняются и в overflow-дропдауне, в той же последовательности, что и в панели.`]}),`
`,(0,d.jsx)(t.h2,{id:`устаревшее`,children:`Устаревшее`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`controlBlock.leftSideInner`}),` (кнопки в левой части панели, блок «Действия»). Используйте `,(0,d.jsx)(t.code,{children:`controlBlock.rightSideInner`}),` или `,(0,d.jsx)(t.code,{children:`controlBlock.customFeatures`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Link-стили у кнопок панели (`,(0,d.jsx)(t.code,{children:`view: 'linkDefault'`}),`, `,(0,d.jsx)(t.code,{children:`'linkAccent'`}),` и подобные на `,(0,d.jsx)(t.code,{children:`ControlBlockButtonProps`}),`) и `,(0,d.jsx)(t.code,{children:`controlButtonDefaultProps`}),`. Кнопки панели теперь рисуются как обычные, link-стиль маппится автоматически.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Старый `,(0,d.jsx)(t.code,{children:`dropdown`}),` на фиче заменён на `,(0,d.jsx)(t.code,{children:`details`}),`, `,(0,d.jsx)(t.code,{children:`customDropdownItem`}),` больше не поддерживается.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Свойство `,(0,d.jsx)(t.code,{children:`view`}),` в `,(0,d.jsx)(t.code,{children:`tableConfig`}),` не используется.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`пример-конфигурации`,children:`Пример конфигурации`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const tableConfig = {
  // заголовок и сворачивание — на уровне таблицы, рядом с controlBlock
  collapsing: {
    enableCollapse: true,
    titleText: 'Реестр задач',
    collapseButtonPlacement: 'above',
  },
  controlBlock: {
    size: 's',
    customFeatures: [
      {
        value: 'customPin',
        label: pinIsActive ? 'Открепить' : 'Закрепить',
        Icon: pinIsActive ? IconPinOutline : IconPinFill,
        onClick: () => setPinIsActive(!pinIsActive),
        // по умолчанию true; поставьте false, чтобы фича не пряталась в дропдаун
        canBeCompressedInToolsMenu: true,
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
`,(0,d.jsxs)(t.blockquote,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Подробнее о типах — `,(0,d.jsx)(t.a,{href:`?path=/docs/%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-tablecanvas-controlblock-api--docs`,children:`ControlBlock API`})]}),`
`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};