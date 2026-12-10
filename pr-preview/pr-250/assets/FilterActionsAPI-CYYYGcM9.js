import{j as e}from"./react-UEdzNlUe.js";import{e2 as o}from"./vendor-CZrWEE8O.js";import{M as r}from"./WithTooltip-KJL26V4Q-C1aG6Cgw.js";import{T as t}from"./TypeSourceViewer-ts0Iegli.js";import"./_commonjsHelpers-BosuxZz1.js";import"./tslib-DoU9Jm1N.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";import"./react-is-CJ4CjPIR.js";import"./styled-components-BPgNlLKU.js";import"./@tanstack/react-virtual-DBefStrK.js";import"./preload-helper-BYa1eQWS.js";import"./index-Cu4lwwaE.js";import"./index-DPv5ZnCZ.js";import"./types.string-ByHdY3cx.js";function n(i){const s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Композиции/FiltersActions/API"}),`
`,e.jsx(s.h1,{id:"filtersactions-api",children:"FiltersActions API"}),`
`,e.jsxs(s.p,{children:["Компонент ",e.jsx(s.code,{children:"FiltersActions"})," построен на основе ",e.jsx(s.strong,{children:"compound-паттерна"}),". Корневой компонент предоставляет набор вложенных компонентов для сборки панели фильтров."]}),`
`,e.jsx(s.h2,{id:"filtersactionsprops",children:"FiltersActionsProps"}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",typeName:"FiltersActionsProps"}),`
`,e.jsx(s.h2,{id:"filtersactionsresizedimensions",children:"FiltersActionsResizeDimensions"}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx",typeName:"FiltersActionsResizeDimensions"}),`
`,e.jsx(s.h2,{id:"compound-компоненты",children:"Compound-компоненты"}),`
`,e.jsx(s.h3,{id:"filtersactionsfiltersbutton",children:"FiltersActions.FiltersButton"}),`
`,e.jsxs(s.p,{children:["Кнопка фильтра. Наследует пропсы ",e.jsx(s.code,{children:"Button"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx",typeName:"FiltersActionsFiltersButtonProps"}),`
`,e.jsx(s.h3,{id:"filtersactionsfiltersbuttonwithpopover",children:"FiltersActions.FiltersButtonWithPopover"}),`
`,e.jsx(s.p,{children:"Кнопка с Popover для содержимого фильтра."}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",typeName:"FiltersActionsFiltersButtonWithPopoverProps"}),`
`,e.jsx(s.h4,{id:"filtertargetrenderapi",children:"FilterTargetRenderApi"}),`
`,e.jsxs(s.p,{children:["Аргумент рендер-пропа ",e.jsx(s.code,{children:"renderTarget"})," — «рычаги» для сборки собственного таргета Popover (иконки, кнопки, любого элемента) с сохранением логики открытия и красной точки-индикатора. Подробнее — в разделе Docs, «Кастомный таргет Popover»."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx",typeName:"FilterTargetRenderApi"}),`
`,e.jsx(s.h3,{id:"filtersactionsreddot",children:"FiltersActions.RedDot"}),`
`,e.jsxs(s.p,{children:["Красная точка-индикатор активных фильтров. Позиционируется абсолютно в правом верхнем углу контейнера с ",e.jsx(s.code,{children:"position: relative"}),". Приходит в ",e.jsx(s.code,{children:"renderTarget"})," (поле ",e.jsx(s.code,{children:"RedDot"}),"), но доступна и как ",e.jsx(s.code,{children:"FiltersActions.RedDot"})," для использования на своём таргете."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/RedDot.tsx",typeName:"RedDotProps"}),`
`,e.jsx(s.h3,{id:"filtersactionsdotsiconbutton",children:"FiltersActions.DotsIconButton"}),`
`,e.jsxs(s.p,{children:["Кнопка-иконка «три точки» с выпадающим меню. Наследует пропсы ",e.jsx(s.code,{children:"IconButton"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/DotsIconButton.tsx",typeName:"FiltersActionsDotsIconButtonProps"}),`
`,e.jsx(s.h3,{id:"filtersactionslistoffilters",children:"FiltersActions.ListOfFilters"}),`
`,e.jsxs(s.p,{children:["Список применённых фильтров. В режиме ",e.jsx(s.code,{children:'chipPresentation="compact"'})," (по умолчанию) чип с метаданными ",e.jsx(s.code,{children:"chip"})," показывает применённое значение или группу значений и позволяет сбросить всё поле. ",e.jsx(s.code,{children:'chipPresentation="legacy"'})," оставляет отдельные чипы значений и действия элементов группы."]}),`
`,e.jsxs(s.p,{children:["Передавайте ",e.jsx(s.code,{children:"chipOptions"})," в ",e.jsx(s.code,{children:"useFiltersList"})," по ключу фильтра. В ",e.jsx(s.code,{children:"compact"})," функция ",e.jsx(s.code,{children:"editor"})," имеет приоритет над меню из ",e.jsx(s.code,{children:"options"}),", а ",e.jsx(s.code,{children:"editor: false"})," отключает открытие и оставляет сброс. ",e.jsx(s.code,{children:"renderLabel"})," задаёт подпись всего значения с приоритетом над форматтерами списка. В ",e.jsx(s.code,{children:"legacy"})," применяются ",e.jsx(s.code,{children:"renderGroupLabel"})," и ",e.jsx(s.code,{children:"renderChipLabel"}),"."]}),`
`,e.jsxs(s.p,{children:["Для подписи ",e.jsx(s.code,{children:"useFiltersList"})," сперва ищет опцию с тем же значением и типом. Если её нет, берёт подпись опции с таким же строковым представлением. В стандартном меню отметка учитывает тип значения. Например, строка ",e.jsx(s.code,{children:'"42"'})," может получить подпись опции с числом ",e.jsx(s.code,{children:"42"}),", а отметка появится после выбора этой опции."]}),`
`,e.jsxs(s.p,{children:["Практические примеры и правила настройки собраны в разделе ",e.jsx(s.a,{href:"?path=/docs/%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%B7%D0%B8%D1%86%D0%B8%D0%B8-filtersactions--docs#%D1%80%D0%B5%D0%B4%D0%B0%D0%BA%D1%82%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5-%D0%BF%D1%80%D0%B8%D0%BC%D0%B5%D0%BD%D1%91%D0%BD%D0%BD%D1%8B%D1%85-%D1%84%D0%B8%D0%BB%D1%8C%D1%82%D1%80%D0%BE%D0%B2",children:"Редактирование применённых фильтров"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/components/ListOfFilters/ListOfFilters.tsx",typeName:"ListOfFiltersProps"}),`
`,e.jsx(s.h4,{id:"filterchipoptions",children:"FilterChipOptions"}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/components/ListOfFilters/types.ts",typeName:"FilterChipOptions"}),`
`,e.jsx(s.h4,{id:"filterchipeditorprops",children:"FilterChipEditorProps"}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/components/ListOfFilters/types.ts",typeName:"FilterChipEditorProps"}),`
`,e.jsx(s.h4,{id:"filterchip",children:"FilterChip"}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/components/ListOfFilters/types.ts",typeName:"FilterChip"}),`
`,e.jsx(s.h4,{id:"filterchipselectoptions",children:"FilterChipSelectOptions"}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/components/ListOfFilters/types.ts",typeName:"FilterChipSelectOptions"}),`
`,e.jsx(s.h3,{id:"filtersactionstextfieldsearch",children:"FiltersActions.TextFieldSearch"}),`
`,e.jsxs(s.p,{children:["Поле поиска. Наследует пропсы ",e.jsx(s.code,{children:"TextField"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/components/TextField/TextFieldSearch.tsx",typeName:"TextFieldSearchProps"}),`
`,e.jsx(s.h3,{id:"filtersactionstabs",children:"FiltersActions.Tabs"}),`
`,e.jsxs(s.p,{children:["Контейнер табов. Наследует пропсы ",e.jsx(s.code,{children:"Tabs"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"}),". Размер по умолчанию: ",e.jsx(s.code,{children:"xs"}),", вид: ",e.jsx(s.code,{children:"filled"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/Tabs.tsx",typeName:"FiltersActionsTabsProps"}),`
`,e.jsx(s.h3,{id:"filtersactionstabitem",children:"FiltersActions.TabItem"}),`
`,e.jsxs(s.p,{children:["Элемент таба. Наследует пропсы ",e.jsx(s.code,{children:"TabItem"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"}),". Размер по умолчанию: ",e.jsx(s.code,{children:"s"}),", вид: ",e.jsx(s.code,{children:"default"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/Tabs.tsx",typeName:"FiltersActionsTabItemProps"}),`
`,e.jsx(s.h3,{id:"filtersactionssegmentitem",children:"FiltersActions.SegmentItem"}),`
`,e.jsxs(s.p,{children:["Элемент сегмента. Наследует пропсы ",e.jsx(s.code,{children:"SegmentItem"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"}),". Размер по умолчанию: ",e.jsx(s.code,{children:"s"}),", вид: ",e.jsx(s.code,{children:"default"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/Segments.tsx",typeName:"FiltersActionsSegmentItemProps"}),`
`,e.jsx(s.h3,{id:"filtersactionstooltiplist",children:"FiltersActions.TooltipList"}),`
`,e.jsxs(s.p,{children:["Тултип со списком элементов. Наследует пропсы ",e.jsx(s.code,{children:"Tooltip"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"})," (кроме ",e.jsx(s.code,{children:"text"})," и ",e.jsx(s.code,{children:"children"}),")."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx",typeName:"FiltersActionsTooltipProps"}),`
`,e.jsx(s.h3,{id:"filtersactionsresetallfiltersbutton",children:"FiltersActions.ResetAllFiltersButton"}),`
`,e.jsxs(s.p,{children:["Кнопка «Сбросить все фильтры». Наследует пропсы ",e.jsx(s.code,{children:"LinkButton"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/ResetAllFiltersButton.tsx",typeName:"ResetAllFiltersButtonProps"}),`
`,e.jsx(s.h3,{id:"filtersactionsswitcherfilter",children:"FiltersActions.SwitcherFilter"}),`
`,e.jsxs(s.p,{children:["Переключатель-фильтр. Наследует пропсы ",e.jsx(s.code,{children:"Switch"})," из ",e.jsx(s.code,{children:"@salutejs/sdds-finai"}),"."]}),`
`,e.jsx(t,{language:"ts",filePath:"packages/ui-kit/src/layouts/FiltersActions/components/SwitcherFilter.tsx",typeName:"SwitcherFilterProps"}),`
`,e.jsx(s.h2,{id:"ренейминг",children:"Ренейминг"}),`
`,e.jsx(s.p,{children:"В целях улучшения читаемости и единообразия именования некоторые compound-компоненты были переименованы."}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Обратная совместимость сохранена"})," — старые имена продолжают работать. Оба варианта ссылаются на один и тот же компонент. Рекомендуем использовать новые имена:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"FiltersActions.FilterPopover"})," → ",e.jsx(s.code,{children:"FiltersActions.FiltersButtonWithPopover"})]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"FiltersActions.Tooltip"})," → ",e.jsx(s.code,{children:"FiltersActions.TooltipList"})]}),`
`]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-diff",children:`- <FiltersActions.FilterPopover
+ <FiltersActions.FiltersButtonWithPopover
    content={...}
    footer={...}
    buttonProps={{ hideLabel: true }}
  />

- <FiltersActions.Tooltip ... />
+ <FiltersActions.TooltipList ... />
`})})]})}function A(i={}){const{wrapper:s}={...o(),...i.components};return s?e.jsx(s,{...i,children:e.jsx(n,{...i})}):n(i)}export{A as default};
