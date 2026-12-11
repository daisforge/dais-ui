import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,v as r}from"./blocks-DHdhyKob.js";import{Tn as i,wn as a}from"./vendor-BDnjTwVb.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Формы/Компоненты формы/API`}),`
`,(0,c.jsx)(t.h1,{id:`компоненты-формы--api`,children:`Компоненты формы — API`}),`
`,(0,c.jsx)(t.h2,{id:`общие-пропсы`,children:`Общие пропсы`}),`
`,(0,c.jsx)(t.p,{children:`Все компоненты формы принимают те же пропсы, что и их атомарные аналоги (TextField, TextArea, Checkbox, Select и т.д.), с учётом следующих отличий:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`value`}),` — не нужно передавать, управляется внутренне через `,(0,c.jsx)(t.code,{children:`react-hook-form`})]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`onChange`}),` — возвращает значение напрямую (не event). Используется для дополнительной логики`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`onChangeInput`}),` — у некоторых компонентов. Для дополнительной логики при изменении`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`defaultValue`}),` — переопределяется значениями `,(0,c.jsx)(t.code,{children:`defaultValues`}),` из `,(0,c.jsx)(t.code,{children:`useForm`})]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`name`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — имя поля в форме. Обязательный проп`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`проп-options`,children:`Проп options`}),`
`,(0,c.jsxs)(t.p,{children:[`У каждого компонента есть проп `,(0,c.jsx)(t.code,{children:`options`}),` типа `,(0,c.jsx)(t.code,{children:`RegisterOptions<FieldValues, string>`}),` для настройки валидации:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`required`}),` (`,(0,c.jsx)(t.code,{children:`boolean | string`}),`) — обязательность поля. Строка — текст ошибки`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`minLength`}),` (`,(0,c.jsx)(t.code,{children:`{ value: number; message: string }`}),`) — минимальная длина`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`maxLength`}),` (`,(0,c.jsx)(t.code,{children:`number | { value: number; message: string }`}),`) — максимальная длина`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`min`}),` / `,(0,c.jsx)(t.code,{children:`max`}),` — минимальное/максимальное значение (для DatePicker — timestamp)`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`validate`}),` (`,(0,c.jsx)(t.code,{children:`(value) => boolean | string`}),`) — кастомная функция валидации`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`список-компонентов`,children:`Список компонентов`}),`
`,(0,c.jsxs)(t.p,{children:[`Каждый Form-компонент оборачивает атомарный аналог из `,(0,c.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`. Принимает все его пропсы, кроме `,(0,c.jsx)(t.code,{children:`value`}),`. Добавляет обязательный `,(0,c.jsx)(t.code,{children:`name`}),` и опциональный `,(0,c.jsx)(t.code,{children:`options`}),` для валидации. Полное описание пропсов атомарных компонентов — в документации `,(0,c.jsx)(t.code,{children:`@salutejs/sdds-finai`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`formtextfield`,children:`FormTextField`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`TextField`}),`. `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает `,(0,c.jsx)(t.code,{children:`string`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`formtextarea`,children:`FormTextArea`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`TextArea`}),`. `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает `,(0,c.jsx)(t.code,{children:`string`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`formmask`,children:`FormMask`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`Mask`}),` (`,(0,c.jsx)(t.code,{children:`react-maskinput`}),`). `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает `,(0,c.jsx)(t.code,{children:`string`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`formnumberformat`,children:`FormNumberFormat`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`NumberFormat`}),`. `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает `,(0,c.jsx)(t.code,{children:`string`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`formcheckbox`,children:`FormCheckbox`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`Checkbox`}),`. `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает `,(0,c.jsx)(t.code,{children:`boolean`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`formswitch`,children:`FormSwitch`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`Switch`}),`. `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает `,(0,c.jsx)(t.code,{children:`boolean`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`formselect`,children:`FormSelect`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`Select`}),`. `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает выбранное значение. Ограничена максимальная ширина элемента — при 100% вложенные элементы могут не отобразиться.`]}),`
`,(0,c.jsx)(t.h3,{id:`formcombobox`,children:`FormCombobox`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`Combobox`}),`. `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает массив выбранных значений.`]}),`
`,(0,c.jsx)(t.h3,{id:`formautocomplete`,children:`FormAutocomplete`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`Autocomplete`}),`. `,(0,c.jsx)(t.code,{children:`onChange`}),` возвращает `,(0,c.jsx)(t.code,{children:`string`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`formradiogroup`,children:`FormRadioGroup`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`RadioGroup`}),`. Атрибут `,(0,c.jsx)(t.code,{children:`name`}),` указывается ТОЛЬКО у группы, дочерние `,(0,c.jsx)(t.code,{children:`FormRadiobox`}),` наследуют автоматически.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`label`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — лейбл группы`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`titleCaption`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — подпись`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`hintText`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — текст подсказки`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`radioGroupMode`}),` (`,(0,c.jsx)(t.code,{children:`'column' | 'row'`}),`) — направление расположения`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`size`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — размер`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`formradiobox`,children:`FormRadiobox`}),`
`,(0,c.jsxs)(t.p,{children:[`Дочерний элемент `,(0,c.jsx)(t.code,{children:`FormRadioGroup`}),`. Наследует `,(0,c.jsx)(t.code,{children:`name`}),` от группы. Должен находиться на первом уровне вложенности (не оборачивать в `,(0,c.jsx)(t.code,{children:`div`}),`).`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`value`}),` (`,(0,c.jsx)(t.code,{children:`string | number`}),`) — значение радиокнопки`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`formsegmentgroup`,children:`FormSegmentGroup`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`SegmentGroup`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`items`}),` (`,(0,c.jsx)(t.code,{children:`Array<{ label: string; value: string; view?: string; size?: string }>`}),`) — элементы сегмента`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`label`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — лейбл`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`titleCaption`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — подпись`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`hasBackground`}),` (`,(0,c.jsx)(t.code,{children:`boolean`}),`) — фон`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`stretch`}),` (`,(0,c.jsx)(t.code,{children:`boolean`}),`) — растянуть на всю ширину`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`pilled`}),` (`,(0,c.jsx)(t.code,{children:`boolean`}),`) — скруглённые края`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`formdatepicker`,children:`FormDatePicker`}),`
`,(0,c.jsxs)(t.p,{children:[`Обёртка над атомарным `,(0,c.jsx)(t.code,{children:`DatePicker`}),`. Встроенная валидация по `,(0,c.jsx)(t.code,{children:`min`}),`/`,(0,c.jsx)(t.code,{children:`max`}),` из `,(0,c.jsx)(t.code,{children:`options`}),`.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Если заданы атомарные пропсы `,(0,c.jsx)(t.code,{children:`min`}),`/`,(0,c.jsx)(t.code,{children:`max`}),`, они переопределяют `,(0,c.jsx)(t.code,{children:`options.min`}),`/`,(0,c.jsx)(t.code,{children:`options.max`})]}),`
`,(0,c.jsxs)(t.li,{children:[`При передаче `,(0,c.jsx)(t.code,{children:`validate`}),` в `,(0,c.jsx)(t.code,{children:`options`}),` — внутренняя валидация отключается`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`invalidFormatMessage`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — текст ошибки при некорректном формате даты`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`formdatepickerrange`,children:`FormDatePickerRange`}),`
`,(0,c.jsxs)(t.p,{children:[`Аналогично `,(0,c.jsx)(t.code,{children:`FormDatePicker`}),`, но для диапазона дат.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`stretchField`}),` (`,(0,c.jsx)(t.code,{children:`boolean`}),`) — растянуть поле до ширины родителя с сохранением стандартного размера календаря. По умолчанию `,(0,c.jsx)(t.code,{children:`false`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`portal`}),` (`,(0,c.jsx)(t.code,{children:`string | RefObject<HTMLElement>`}),`) — ID или ref контейнера для попапа календаря. Для вывода над модальным окном укажите `,(0,c.jsx)(t.code,{children:`zIndex`}),` выше слоя модалки.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`format`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — формат даты`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`invalidFormatMessage`}),` (`,(0,c.jsx)(t.code,{children:`string`}),`) — текст ошибки при некорректном формате`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),r()})))()}l();export{s as default};