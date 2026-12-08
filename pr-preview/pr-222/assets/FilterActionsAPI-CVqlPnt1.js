import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-BbZoaVv8.js";import{Tn as i,wn as a}from"./vendor-DmuD6Mrv.js";import{n as o,t as s}from"./TypeSourceViewer-CSTCfJFC.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Композиции/FiltersActions/API`}),`
`,(0,u.jsx)(t.h1,{id:`filtersactions-api`,children:`FiltersActions API`}),`
`,(0,u.jsxs)(t.p,{children:[`Компонент `,(0,u.jsx)(t.code,{children:`FiltersActions`}),` построен на основе `,(0,u.jsx)(t.strong,{children:`compound-паттерна`}),`. Корневой компонент предоставляет набор вложенных компонентов для сборки панели фильтров.`]}),`
`,(0,u.jsx)(t.h2,{id:`filtersactionsprops`,children:`FiltersActionsProps`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx`,typeName:`FiltersActionsProps`}),`
`,(0,u.jsx)(t.h2,{id:`filtersactionsresizedimensions`,children:`FiltersActionsResizeDimensions`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/FiltersActions.tsx`,typeName:`FiltersActionsResizeDimensions`}),`
`,(0,u.jsx)(t.h2,{id:`compound-компоненты`,children:`Compound-компоненты`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionsfiltersbutton`,children:`FiltersActions.FiltersButton`}),`
`,(0,u.jsxs)(t.p,{children:[`Кнопка фильтра. Наследует пропсы `,(0,u.jsx)(t.code,{children:`Button`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/FiltersButton.tsx`,typeName:`FiltersActionsFiltersButtonProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionsfiltersbuttonwithpopover`,children:`FiltersActions.FiltersButtonWithPopover`}),`
`,(0,u.jsx)(t.p,{children:`Кнопка с Popover для содержимого фильтра.`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx`,typeName:`FiltersActionsFiltersButtonWithPopoverProps`}),`
`,(0,u.jsx)(t.h4,{id:`filtertargetrenderapi`,children:`FilterTargetRenderApi`}),`
`,(0,u.jsxs)(t.p,{children:[`Аргумент рендер-пропа `,(0,u.jsx)(t.code,{children:`renderTarget`}),` — «рычаги» для сборки собственного таргета Popover (иконки, кнопки, любого элемента) с сохранением логики открытия и красной точки-индикатора. Подробнее — в разделе Docs, «Кастомный таргет Popover».`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/FiltersButtonWithPopover.tsx`,typeName:`FilterTargetRenderApi`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionsreddot`,children:`FiltersActions.RedDot`}),`
`,(0,u.jsxs)(t.p,{children:[`Красная точка-индикатор активных фильтров. Позиционируется абсолютно в правом верхнем углу контейнера с `,(0,u.jsx)(t.code,{children:`position: relative`}),`. Приходит в `,(0,u.jsx)(t.code,{children:`renderTarget`}),` (поле `,(0,u.jsx)(t.code,{children:`RedDot`}),`), но доступна и как `,(0,u.jsx)(t.code,{children:`FiltersActions.RedDot`}),` для использования на своём таргете.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/RedDot.tsx`,typeName:`RedDotProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionsdotsiconbutton`,children:`FiltersActions.DotsIconButton`}),`
`,(0,u.jsxs)(t.p,{children:[`Кнопка-иконка «три точки» с выпадающим меню. Наследует пропсы `,(0,u.jsx)(t.code,{children:`IconButton`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/DotsIconButton.tsx`,typeName:`FiltersActionsDotsIconButtonProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionslistoffilters`,children:`FiltersActions.ListOfFilters`}),`
`,(0,u.jsx)(t.p,{children:`Список применённых фильтров (чипы).`}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/ListOfFilters/ListOfFilters.tsx`,typeName:`ListOfFiltersProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionstextfieldsearch`,children:`FiltersActions.TextFieldSearch`}),`
`,(0,u.jsxs)(t.p,{children:[`Поле поиска. Наследует пропсы `,(0,u.jsx)(t.code,{children:`TextField`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/components/TextField/TextFieldSearch.tsx`,typeName:`TextFieldSearchProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionstabs`,children:`FiltersActions.Tabs`}),`
`,(0,u.jsxs)(t.p,{children:[`Контейнер табов. Наследует пропсы `,(0,u.jsx)(t.code,{children:`Tabs`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`. Размер по умолчанию: `,(0,u.jsx)(t.code,{children:`xs`}),`, вид: `,(0,u.jsx)(t.code,{children:`filled`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/Tabs.tsx`,typeName:`FiltersActionsTabsProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionstabitem`,children:`FiltersActions.TabItem`}),`
`,(0,u.jsxs)(t.p,{children:[`Элемент таба. Наследует пропсы `,(0,u.jsx)(t.code,{children:`TabItem`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`. Размер по умолчанию: `,(0,u.jsx)(t.code,{children:`s`}),`, вид: `,(0,u.jsx)(t.code,{children:`default`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/Tabs.tsx`,typeName:`FiltersActionsTabItemProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionssegmentitem`,children:`FiltersActions.SegmentItem`}),`
`,(0,u.jsxs)(t.p,{children:[`Элемент сегмента. Наследует пропсы `,(0,u.jsx)(t.code,{children:`SegmentItem`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`. Размер по умолчанию: `,(0,u.jsx)(t.code,{children:`s`}),`, вид: `,(0,u.jsx)(t.code,{children:`default`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/Segments.tsx`,typeName:`FiltersActionsSegmentItemProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionstooltiplist`,children:`FiltersActions.TooltipList`}),`
`,(0,u.jsxs)(t.p,{children:[`Тултип со списком элементов. Наследует пропсы `,(0,u.jsx)(t.code,{children:`Tooltip`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),` (кроме `,(0,u.jsx)(t.code,{children:`text`}),` и `,(0,u.jsx)(t.code,{children:`children`}),`).`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/Tooltip.tsx`,typeName:`FiltersActionsTooltipProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionsresetallfiltersbutton`,children:`FiltersActions.ResetAllFiltersButton`}),`
`,(0,u.jsxs)(t.p,{children:[`Кнопка «Сбросить все фильтры». Наследует пропсы `,(0,u.jsx)(t.code,{children:`LinkButton`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/ResetAllFiltersButton.tsx`,typeName:`ResetAllFiltersButtonProps`}),`
`,(0,u.jsx)(t.h3,{id:`filtersactionsswitcherfilter`,children:`FiltersActions.SwitcherFilter`}),`
`,(0,u.jsxs)(t.p,{children:[`Переключатель-фильтр. Наследует пропсы `,(0,u.jsx)(t.code,{children:`Switch`}),` из `,(0,u.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`.`]}),`
`,(0,u.jsx)(s,{language:`ts`,filePath:`packages/ui-kit/src/layouts/FiltersActions/components/SwitcherFilter.tsx`,typeName:`SwitcherFilterProps`}),`
`,(0,u.jsx)(t.h2,{id:`ренейминг`,children:`Ренейминг`}),`
`,(0,u.jsx)(t.p,{children:`В целях улучшения читаемости и единообразия именования некоторые compound-компоненты были переименованы.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Обратная совместимость сохранена`}),` — старые имена продолжают работать. Оба варианта ссылаются на один и тот же компонент. Рекомендуем использовать новые имена:`]}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`FiltersActions.FilterPopover`}),` → `,(0,u.jsx)(t.code,{children:`FiltersActions.FiltersButtonWithPopover`})]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`FiltersActions.Tooltip`}),` → `,(0,u.jsx)(t.code,{children:`FiltersActions.TooltipList`})]}),`
`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-diff`,children:`- <FiltersActions.FilterPopover
+ <FiltersActions.FiltersButtonWithPopover
    content={...}
    footer={...}
    buttonProps={{ hideLabel: true }}
  />

- <FiltersActions.Tooltip ... />
+ <FiltersActions.TooltipList ... />
`})})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),a(),r(),o()})))()}d();export{l as default};