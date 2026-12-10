import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-BPoAYc0w.js";import{Tn as a,wn as o}from"./vendor-DQwuOUa2.js";import{n as s,t as c}from"./FormComponents.stories-C00ECfLI.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`компоненты-формы`,children:`Компоненты формы`}),`
`,(0,d.jsxs)(t.p,{children:[`Обёртки над атомарными компонентами, интегрированные с `,(0,d.jsx)(t.code,{children:`react-hook-form`}),` через `,(0,d.jsx)(t.code,{children:`Controller`}),`. Уменьшают boilerplate для управления значениями, валидацией и отображением ошибок.`]}),`
`,(0,d.jsx)(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`14 компонентов-обёрток: `,(0,d.jsx)(t.code,{children:`FormTextField`}),`, `,(0,d.jsx)(t.code,{children:`FormTextArea`}),`, `,(0,d.jsx)(t.code,{children:`FormMask`}),`, `,(0,d.jsx)(t.code,{children:`FormNumberFormat`}),`, `,(0,d.jsx)(t.code,{children:`FormCheckbox`}),`, `,(0,d.jsx)(t.code,{children:`FormSwitch`}),`, `,(0,d.jsx)(t.code,{children:`FormSelect`}),`, `,(0,d.jsx)(t.code,{children:`FormCombobox`}),`, `,(0,d.jsx)(t.code,{children:`FormAutocomplete`}),`, `,(0,d.jsx)(t.code,{children:`FormDatePicker`}),`, `,(0,d.jsx)(t.code,{children:`FormDatePickerRange`}),`, `,(0,d.jsx)(t.code,{children:`FormRadioGroup`}),` + `,(0,d.jsx)(t.code,{children:`FormRadiobox`}),`, `,(0,d.jsx)(t.code,{children:`FormSegmentGroup`})]}),`
`,(0,d.jsxs)(t.li,{children:[`Интеграция с `,(0,d.jsx)(t.code,{children:`react-hook-form`}),` через `,(0,d.jsx)(t.code,{children:`Controller`}),` — автоматическое управление значениями и ошибками`]}),`
`,(0,d.jsxs)(t.li,{children:[`Валидация через проп `,(0,d.jsx)(t.code,{children:`options`}),` (правила `,(0,d.jsx)(t.code,{children:`react-hook-form`}),`) или сторонние библиотеки (`,(0,d.jsx)(t.code,{children:`zod`}),`, `,(0,d.jsx)(t.code,{children:`yup`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[`Типизированные подсказки при вводе `,(0,d.jsx)(t.code,{children:`name`}),` через generic: `,(0,d.jsx)(t.code,{children:`<FormCheckbox<FormValues> name="checkbox" />`})]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`использование`,children:`Использование`}),`
`,(0,d.jsxs)(t.p,{children:[`Оберните форму в `,(0,d.jsx)(t.code,{children:`FormProvider`}),` и передайте каждому компоненту проп `,(0,d.jsx)(t.code,{children:`name`}),`:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<FormProvider {...form}>
  <FormTextField name="fieldName" label="Лейбл" />
</FormProvider>
`})}),`
`,(0,d.jsx)(t.h2,{id:`особенности`,children:`Особенности`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`value`}),` не нужно передавать — управляется внутренне`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`onChange`}),` возвращает значение напрямую (не event)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`FormDatePicker`}),`: при передаче `,(0,d.jsx)(t.code,{children:`validate`}),` в `,(0,d.jsx)(t.code,{children:`options`}),` внутренняя валидация отключается`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`FormRadioGroup`}),`: атрибут `,(0,d.jsx)(t.code,{children:`name`}),` указывается ТОЛЬКО у группы, дочерние `,(0,d.jsx)(t.code,{children:`FormRadiobox`}),` наследуют автоматически`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`FormRadiobox`}),` должны находиться на первом уровне вложенности внутри `,(0,d.jsx)(t.code,{children:`FormRadioGroup`}),` (не оборачивать в `,(0,d.jsx)(t.code,{children:`div`}),`)`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`FormSelect`}),`: ограничена максимальная ширина элемента, при 100% вложенные элементы могут не отобразиться`]}),`
`,(0,d.jsxs)(t.li,{children:[`При `,(0,d.jsx)(t.code,{children:`disabled`}),` у `,(0,d.jsx)(t.code,{children:`FormTextField`}),`, `,(0,d.jsx)(t.code,{children:`FormMask`}),`, `,(0,d.jsx)(t.code,{children:`FormTextArea`}),`, `,(0,d.jsx)(t.code,{children:`FormAutocomplete`}),`, `,(0,d.jsx)(t.code,{children:`FormCombobox`}),`, `,(0,d.jsx)(t.code,{children:`FormSelect`}),`, `,(0,d.jsx)(t.code,{children:`FormNumberFormat`}),`, `,(0,d.jsx)(t.code,{children:`FormDatePicker`}),` и `,(0,d.jsx)(t.code,{children:`FormDatePickerRange`}),` справа отображается иконка замка вместо стрелки, календаря, крестика и `,(0,d.jsx)(t.code,{children:`contentRight`}),`. Так же ведёт себя `,(0,d.jsx)(t.code,{children:`TimePicker`})]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`Описание пропсов и валидации — в разделе `,(0,d.jsx)(t.a,{href:`/docs/%D1%84%D0%BE%D1%80%D0%BC%D1%8B-%D0%BA%D0%BE%D0%BC%D0%BF%D0%BE%D0%BD%D0%B5%D0%BD%D1%82%D1%8B-%D1%84%D0%BE%D1%80%D0%BC%D1%8B-api--docs`,children:`API`}),`.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),o(),i(),s()})))()}f();export{u as default};