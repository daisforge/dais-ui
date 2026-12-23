import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{f as n,m as r,v as i}from"./blocks-N6TN7eO5.js";import{vi as a,yi as o}from"./vendor-BpXYzSAx.js";import{n as s,t as c}from"./TableCanvas.headerDrag.stories-DLEZdGF7.js";function l(e){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{of:c,name:`Docs`}),`
`,(0,d.jsx)(t.h1,{id:`перенос-колонок-и-групп`,children:`Перенос колонок и групп`}),`
`,(0,d.jsxs)(t.p,{children:[`Для включения передайте `,(0,d.jsx)(t.code,{children:`tableConfig={{ headerDrag: {} }}`}),`. Потяните за иконку слева от названия. Движение на 4 пикселя начинает перенос сразу. Если держать мышь неподвижно, превью появится через `,(0,d.jsx)(t.code,{children:`startDelayMs`}),` (по умолчанию 200 мс). За текст перенос не начинается. Синяя линия показывает место вставки на уровне захвата. Esc или отпускание вне шапки отменяет перенос.`]}),`
`,(0,d.jsx)(t.p,{children:`Таблица запоминает порядок по уникальным ключам на время жизни компонента. Отдельная колонка сохраняет принадлежность к своей группе даже при вставке между колонками другой группы. Если поставить «Оценку» между планом и фактом затрат, над «Оценкой» появится ещё один заголовок «Аудитория». При возврате колонки в исходный блок соседние части группы снова объединяются.`}),`
`,(0,d.jsxs)(t.p,{children:[`За иконку группы перемещается непрерывный блок под этим заголовком. Менять местами можно группы одного родителя, в том числе группы верхнего уровня. Закреплённые колонки недоступны для захвата. Режим заменяет перестановку через `,(0,d.jsx)(t.code,{children:`columnsControl`}),` в панели и в шапке.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { TableCanvas } from '@daisforge/ui';

<TableCanvas
  rows={[{ city: 'Москва', plan: 125, fact: 134 }]}
  columnConfig={[
    { key: 'city', name: 'Город' },
    { key: 'plan', name: 'План' },
    { key: 'fact', name: 'Факт' },
  ]}
  tableConfig={{
    headerDrag: {
      disabledKeys: ['city'],
      rules: { plan: { before: ['fact'], after: ['fact'] } },
    },
  }}
/>
`})}),`
`,(0,d.jsxs)(t.p,{children:[`У каждого ключа в `,(0,d.jsx)(t.code,{children:`rules`}),` перечисляются допустимые места до и после других ключей. Для остальных источников действуют обычные правила. Для динамической проверки служит `,(0,d.jsx)(t.code,{children:`canDrop`}),`, для уведомления после переноса — `,(0,d.jsx)(t.code,{children:`onMove`}),`. Оба получают объект с полями `,(0,d.jsx)(t.code,{children:`sourceKey`}),`, `,(0,d.jsx)(t.code,{children:`targetKey`}),`, `,(0,d.jsx)(t.code,{children:`side`}),`.`]}),`
`,(0,d.jsxs)(t.p,{children:[`В Controls примера с группами можно изменить масштаб снимка, интенсивность приглушения и высоту линии. `,(0,d.jsx)(t.code,{children:`preview: 'header'`}),` показывает только родительскую ячейку, `,(0,d.jsx)(t.code,{children:`preview: 'branch'`}),` включает дочерние элементы. Состав переносимой группы от этого не меняется.`]}),`
`,(0,d.jsx)(r,{})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),i(),s()})))()}f();export{u as default};