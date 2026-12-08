import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{tm as a}from"./@salutejs/plasma-icons-D6nxApOR.js";import{n as o}from"./icons-gKnaiuke.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./AutocompleteSearch-LzuCjM0S.js";var d=n({Default:()=>_,Sizes:()=>v,WithClear:()=>y,__namedExportsOrder:()=>b,default:()=>h}),f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{c(),l(),o(),f=t(r(),1),p=i(),m=[{label:`Алексей Смирнов`},{label:`Екатерина Иванова`},{label:`Дмитрий Петров`},{label:`Ольга Васильева`},{label:`Сергей Сидоров`},{label:`Мария Кузнецова`},{label:`Андрей Попов`},{label:`Анна Николаева`},{label:`Иван Федоров`},{label:`Наталья Морозова`}],h={title:`Локальные компоненты/AutocompleteSearch`,component:u,parameters:{docs:{toc:!0}},tags:[`!autodocs`],args:{size:`s`,placeholder:`Поиск`,disabled:!1,readOnly:!1},argTypes:{size:{options:[`s`,`xs`],control:{type:`select`}},disabled:{control:{type:`boolean`}},readOnly:{control:{type:`boolean`}}}},g=`
import { AutocompleteSearch } from '@daisforge/ui';
`,_={name:`Default`,...s({preCode:g}),render:e=>{let[t,n]=(0,f.useState)(``);return(0,p.jsx)(`div`,{style:{padding:`20px`,minHeight:`500px`,width:`500px`},children:(0,p.jsx)(u,{...e,value:t,onChange:e=>n(e.target.value),onSuggestionSelect:e=>n(e.label),onClear:()=>n(``),suggestions:m,beforeListTotal:!0,beforeListTotalEntity:`[сущность]`})})}},v={name:`Размеры`,...s({preCode:g}),render:e=>{let t=[`s`,`xs`],[n,r]=(0,f.useState)({s:``,xs:``});return(0,p.jsx)(`div`,{style:{padding:`20px`,display:`flex`,flexDirection:`column`,gap:`1rem`,width:`500px`,minHeight:`500px`},children:t.map(t=>(0,f.createElement)(u,{...e,key:t,size:t,placeholder:`Size: ${t}`,value:n[t],onChange:e=>r(n=>({...n,[t]:e.target.value})),onSuggestionSelect:e=>r(n=>({...n,[t]:e.label})),onClear:()=>r(e=>({...e,[t]:``})),suggestions:m}))})}},y={name:`Различные варианты`,...s({preCode:g}),render:e=>{let[t,n]=(0,f.useState)(`Алексей`),[r,i]=(0,f.useState)(`Екатерина`),[o,s]=(0,f.useState)(``),[c,l]=(0,f.useState)(`Дмитрий`);return(0,p.jsxs)(`div`,{style:{padding:`20px`,display:`flex`,flexDirection:`column`,gap:`1rem`,width:`500px`,minHeight:`500px`},children:[(0,p.jsx)(u,{...e,placeholder:`onClear + value → крестик`,value:t,onChange:e=>n(e.target.value),onSuggestionSelect:e=>n(e.label),onClear:()=>n(``),suggestions:m}),(0,p.jsx)(u,{...e,placeholder:`onClear + value + contentRight → рядом`,value:r,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>i(e.target.value),onSuggestionSelect:e=>i(e.label),onClear:()=>i(``),suggestions:m}),(0,p.jsx)(u,{...e,placeholder:`Пустое значение — крестик скрыт`,value:o,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>s(e.target.value),onSuggestionSelect:e=>s(e.label),onClear:()=>s(``),suggestions:m}),(0,p.jsx)(u,{...e,placeholder:`ReadOnly — замок`,value:`Только для чтения`,readOnly:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{},suggestions:m}),(0,p.jsx)(u,{...e,placeholder:`Disabled — замок`,value:`Заблокировано`,disabled:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{},suggestions:m}),(0,p.jsx)(u,{...e,placeholder:`Только contentRight, без onClear`,value:c,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>l(e.target.value),onSuggestionSelect:e=>l(e.label),suggestions:m})]})}},b=[`Default`,`Sizes`,`WithClear`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  ...storySourceDoc({
    preCode
  }),
  render: (args: AutocompleteSearchProps) => {
    const [value, setValue] = useState('');
    return <div style={{
      padding: '20px',
      minHeight: '500px',
      width: '500px'
    }}>
        <AutocompleteSearch {...args} value={value} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)} onSuggestionSelect={item => setValue(item.label)} onClear={() => setValue('')} suggestions={mockData} beforeListTotal beforeListTotalEntity="[сущность]" />
      </div>;
  }
}`,..._.parameters?.docs?.source},description:{story:`### Базовый AutocompleteSearch

Поле поиска с автодополнением, иконкой лупы слева и крестиком очистки справа.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    preCode
  }),
  render: (args: AutocompleteSearchProps) => {
    const sizes = ['s', 'xs'] as const;
    const [values, setValues] = useState<Record<string, string>>({
      s: '',
      xs: ''
    });
    return <div style={{
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '500px',
      minHeight: '500px'
    }}>
        {sizes.map(size => <AutocompleteSearch {...args} key={size} size={size} placeholder={\`Size: \${size}\`} value={values[size]} onChange={(e: ChangeEvent<HTMLInputElement>) => setValues(prev => ({
        ...prev,
        [size]: e.target.value
      }))} onSuggestionSelect={item => setValues(prev => ({
        ...prev,
        [size]: item.label
      }))} onClear={() => setValues(prev => ({
        ...prev,
        [size]: ''
      }))} suggestions={mockData} />)}
      </div>;
  }
}`,...v.parameters?.docs?.source},description:{story:"### Все размеры\n\nДемонстрация AutocompleteSearch в доступных размерах: `s`, `xs`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Различные варианты',
  ...storySourceDoc({
    preCode
  }),
  render: (args: AutocompleteSearchProps) => {
    const [value1, setValue1] = useState('Алексей');
    const [value2, setValue2] = useState('Екатерина');
    const [value3, setValue3] = useState('');
    const [value4, setValue4] = useState('Дмитрий');
    return <div style={{
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '500px',
      minHeight: '500px'
    }}>
        {/* Сценарий 3: onClear + value → только крестик */}
        <AutocompleteSearch {...args} placeholder="onClear + value → крестик" value={value1} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue1(e.target.value)} onSuggestionSelect={item => setValue1(item.label)} onClear={() => setValue1('')} suggestions={mockData} />

        {/* Сценарий 2: onClear + value + contentRight → [крестик | иконка] рядом */}
        <AutocompleteSearch {...args} placeholder="onClear + value + contentRight → рядом" value={value2} contentRight={<IconSb size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue2(e.target.value)} onSuggestionSelect={item => setValue2(item.label)} onClear={() => setValue2('')} suggestions={mockData} />

        {/* Сценарий 4: onClear без value → крестик скрыт, contentRight как есть */}
        <AutocompleteSearch {...args} placeholder="Пустое значение — крестик скрыт" value={value3} contentRight={<IconSb size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue3(e.target.value)} onSuggestionSelect={item => setValue3(item.label)} onClear={() => setValue3('')} suggestions={mockData} />

        {/* Сценарий 1: readOnly → замок (заменяет всё) */}
        <AutocompleteSearch {...args} placeholder="ReadOnly — замок" value="Только для чтения" readOnly contentRight={<IconSb size="s" />} onClear={() => {}} suggestions={mockData} />

        {/* Сценарий 1: disabled → замок (заменяет всё) */}
        <AutocompleteSearch {...args} placeholder="Disabled — замок" value="Заблокировано" disabled contentRight={<IconSb size="s" />} onClear={() => {}} suggestions={mockData} />

        {/* Сценарий 4: только contentRight, без onClear */}
        <AutocompleteSearch {...args} placeholder="Только contentRight, без onClear" value={value4} contentRight={<IconSb size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue4(e.target.value)} onSuggestionSelect={item => setValue4(item.label)} suggestions={mockData} />
      </div>;
  }
}`,...y.parameters?.docs?.source},description:{story:"### С кнопкой очистки (onClear)\n\nПриоритет contentRight:\n1. `disabled`/`readOnly` → замок (заменяет всё)\n2. `onClear` + `value` + `contentRight` → [крестик | contentRight] рядом\n3. `onClear` + `value` → только крестик\n4. иначе → `contentRight` как есть",...y.parameters?.docs?.description}}}})))()}export{x as n,d as t};