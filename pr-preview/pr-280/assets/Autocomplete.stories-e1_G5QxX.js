import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{lG as a}from"./@salutejs/plasma-icons-DN9FiUqH.js";import{n as o}from"./icons-B-Z0f-nw.js";import{n as s,t as c}from"./Autocomplete-BcBVk1vq.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";var d=n({Default:()=>_,Sizes:()=>v,WithClear:()=>y,__namedExportsOrder:()=>b,default:()=>h}),f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{u(),s(),o(),f=t(r(),1),p=i(),m=[{label:`Алексей Смирнов`},{label:`Екатерина Иванова`},{label:`Дмитрий Петров`},{label:`Ольга Васильева`},{label:`Сергей Сидоров`},{label:`Мария Кузнецова`},{label:`Андрей Попов`},{label:`Анна Николаева`}],h={title:`Atoms/Data Entry/Autocomplete`,id:`локальные-компоненты-autocomplete`,component:c,parameters:{docs:{toc:!0}},tags:[`!autodocs`],args:{size:`s`,view:`default`,label:`Лейбл`,labelPlacement:`outer`,placeholder:`Начните вводить`,leftHelper:`Подсказка к полю`,disabled:!1,readOnly:!1},argTypes:{size:{options:[`s`,`xs`],control:{type:`select`}},view:{options:[`default`,`positive`,`warning`,`negative`],control:{type:`select`}},labelPlacement:{options:[`outer`,`inner`],control:{type:`inline-radio`}},disabled:{control:{type:`boolean`}},readOnly:{control:{type:`boolean`}}}},g=`
import { Autocomplete } from '@daisforge/ui';
`,_={name:`С подсказками`,...l({preCode:g}),render:e=>{let[t,n]=(0,f.useState)(``);return(0,p.jsx)(`div`,{style:{width:`400px`,minHeight:`300px`},children:(0,p.jsx)(c,{...e,value:t,onChange:e=>n(e.target.value),onSuggestionSelect:e=>n(e.label),suggestions:m})})}},v={name:`Размеры`,...l({preCode:g}),render:e=>{let t=[`s`,`xs`],[n,r]=(0,f.useState)({l:``,m:``,s:``,xs:``});return(0,p.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,width:`400px`,minHeight:`300px`},children:t.map(t=>(0,p.jsx)(c,{...e,size:t,label:`Size: ${t}`,placeholder:`Начните вводить`,value:n[t],onChange:e=>r(n=>({...n,[t]:e.target.value})),onSuggestionSelect:e=>r(n=>({...n,[t]:e.label})),suggestions:m},t))})}},y={name:`Кнопка очистки и замок`,...l({preCode:g}),render:e=>{let[t,n]=(0,f.useState)(`Алексей`),[r,i]=(0,f.useState)(`Екатерина`),[o,s]=(0,f.useState)(``),[l,u]=(0,f.useState)(`Дмитрий`);return(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,width:`400px`,minHeight:`300px`},children:[(0,p.jsx)(c,{...e,label:`onClear + value → крестик`,value:t,onChange:e=>n(e.target.value),onSuggestionSelect:e=>n(e.label),onClear:()=>n(``),suggestions:m}),(0,p.jsx)(c,{...e,label:`onClear + value + contentRight → рядом`,value:r,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>i(e.target.value),onSuggestionSelect:e=>i(e.label),onClear:()=>i(``),suggestions:m}),(0,p.jsx)(c,{...e,label:`Пустое значение — крестик скрыт`,value:o,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>s(e.target.value),onSuggestionSelect:e=>s(e.label),onClear:()=>s(``),suggestions:m}),(0,p.jsx)(c,{...e,label:`ReadOnly — замок вместо крестика и contentRight`,value:`Только для чтения`,readOnly:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{},suggestions:m}),(0,p.jsx)(c,{...e,label:`Disabled — замок вместо крестика и contentRight`,value:`Заблокировано`,disabled:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{},suggestions:m}),(0,p.jsx)(c,{...e,label:`Только contentRight, без onClear`,value:l,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>u(e.target.value),onSuggestionSelect:e=>u(e.label),suggestions:m})]})}},b=[`Default`,`Sizes`,`WithClear`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'С подсказками',
  ...storySourceDoc({
    preCode
  }),
  render: (args: AutocompleteProps) => {
    const [value, setValue] = useState('');
    return <div style={{
      width: '400px',
      minHeight: '300px'
    }}>
        <Autocomplete {...args} value={value} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)} onSuggestionSelect={item => setValue(item.label)} suggestions={mockData} />
      </div>;
  }
}`,..._.parameters?.docs?.source},description:{story:"### Базовый Autocomplete\n\nОбёртка над `Autocomplete` из `@salutejs/sdds-finai`.\n\nПри `disabled` или `readOnly` автоматически отображается иконка замка справа.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    preCode
  }),
  render: (args: AutocompleteProps) => {
    const sizes = ['s', 'xs'] as const;
    const [values, setValues] = useState<Record<string, string>>({
      l: '',
      m: '',
      s: '',
      xs: ''
    });
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '400px',
      minHeight: '300px'
    }}>
        {sizes.map(size => <Autocomplete key={size} {...args} size={size} label={\`Size: \${size}\`} placeholder="Начните вводить" value={values[size]} onChange={(e: ChangeEvent<HTMLInputElement>) => setValues(prev => ({
        ...prev,
        [size]: e.target.value
      }))} onSuggestionSelect={item => setValues(prev => ({
        ...prev,
        [size]: item.label
      }))} suggestions={mockData} />)}
      </div>;
  }
}`,...v.parameters?.docs?.source},description:{story:"### Все размеры\n\nДемонстрация Autocomplete во всех доступных размерах: `l`, `m`, `s`, `xs`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка очистки и замок',
  ...storySourceDoc({
    preCode
  }),
  render: (args: AutocompleteProps) => {
    const [value1, setValue1] = useState('Алексей');
    const [value2, setValue2] = useState('Екатерина');
    const [value3, setValue3] = useState('');
    const [value4, setValue4] = useState('Дмитрий');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '400px',
      minHeight: '300px'
    }}>
        {/* Сценарий 3: onClear + value → только крестик */}
        <Autocomplete {...args} label="onClear + value → крестик" value={value1} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue1(e.target.value)} onSuggestionSelect={item => setValue1(item.label)} onClear={() => setValue1('')} suggestions={mockData} />

        {/* Сценарий 2: onClear + value + contentRight → [крестик | иконка] рядом */}
        <Autocomplete {...args} label="onClear + value + contentRight → рядом" value={value2} contentRight={<IconCalendarOutline size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue2(e.target.value)} onSuggestionSelect={item => setValue2(item.label)} onClear={() => setValue2('')} suggestions={mockData} />

        {/* Сценарий 4: onClear без value → крестик скрыт, contentRight как есть */}
        <Autocomplete {...args} label="Пустое значение — крестик скрыт" value={value3} contentRight={<IconCalendarOutline size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue3(e.target.value)} onSuggestionSelect={item => setValue3(item.label)} onClear={() => setValue3('')} suggestions={mockData} />

        {/* Сценарий 1: readOnly → замок (заменяет всё) */}
        <Autocomplete {...args} label="ReadOnly — замок вместо крестика и contentRight" value="Только для чтения" readOnly contentRight={<IconCalendarOutline size="s" />} onClear={() => {}} suggestions={mockData} />

        {/* Сценарий 1: disabled → замок (заменяет всё) */}
        <Autocomplete {...args} label="Disabled — замок вместо крестика и contentRight" value="Заблокировано" disabled contentRight={<IconCalendarOutline size="s" />} onClear={() => {}} suggestions={mockData} />

        {/* Сценарий 4: только contentRight, без onClear */}
        <Autocomplete {...args} label="Только contentRight, без onClear" value={value4} contentRight={<IconCalendarOutline size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue4(e.target.value)} onSuggestionSelect={item => setValue4(item.label)} suggestions={mockData} />
      </div>;
  }
}`,...y.parameters?.docs?.source},description:{story:"### С кнопкой очистки (onClear)\n\nПриоритет contentRight:\n1. `disabled`/`readOnly` → замок (заменяет всё)\n2. `onClear` + `value` + `contentRight` → [крестик | contentRight] рядом\n3. `onClear` + `value` → только крестик\n4. иначе → `contentRight` как есть",...y.parameters?.docs?.description}}}})))()}export{x as n,d as t};