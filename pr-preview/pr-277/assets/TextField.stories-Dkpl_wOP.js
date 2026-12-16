import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{lG as a}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as o}from"./icons-Wyrb_c0k.js";import{i as s,r as c}from"./TextField-Dx05OnmJ.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";var d=n({Default:()=>g,Sizes:()=>_,WithClear:()=>v,__namedExportsOrder:()=>y,default:()=>m}),f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{u(),s(),o(),f=t(r(),1),p=i(),m={title:`Atoms/Data Entry/TextField`,id:`локальные-компоненты-textfield`,component:c,tags:[`!autodocs`],args:{size:`s`,view:`default`,label:`Лейбл`,labelPlacement:`outer`,placeholder:`Заполните поле`,leftHelper:`Подсказка к полю`,disabled:!1,readOnly:!1,required:!1,optional:!1},argTypes:{size:{options:[`s`,`xs`],control:{type:`select`}},view:{options:[`default`,`positive`,`warning`,`negative`],control:{type:`select`}},labelPlacement:{options:[`outer`,`inner`],control:{type:`inline-radio`}},disabled:{control:{type:`boolean`}},readOnly:{control:{type:`boolean`}},required:{control:{type:`boolean`}},optional:{control:{type:`boolean`}}}},h=`
import { TextField } from '@daisforge/ui';
`,g={name:`Управляемое значение`,...l({preCode:h}),render:e=>{let[t,n]=(0,f.useState)(`Значение поля`);return(0,p.jsx)(`div`,{style:{width:`400px`},children:(0,p.jsx)(c,{...e,value:t,onChange:e=>n(e.target.value)})})}},_={name:`Размеры`,...l({preCode:h}),render:e=>{let t=[`s`,`xs`],[n,r]=(0,f.useState)({l:``,m:``,s:``,xs:``});return(0,p.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,width:`400px`},children:t.map(t=>(0,p.jsx)(c,{...e,size:t,label:`Size: ${t}`,placeholder:`Заполните поле`,value:n[t],onChange:e=>r(n=>({...n,[t]:e.target.value}))},t))})}},v={name:`Кнопка очистки и замок`,...l({preCode:h}),render:e=>{let[t,n]=(0,f.useState)(`Текст для очистки`),[r,i]=(0,f.useState)(`Текст с иконкой`),[o,s]=(0,f.useState)(``),[l,u]=(0,f.useState)(`Текст`);return(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,width:`400px`},children:[(0,p.jsx)(c,{...e,label:`onClear + value → крестик`,value:t,onChange:e=>n(e.target.value),onClear:()=>n(``)}),(0,p.jsx)(c,{...e,label:`onClear + value + contentRight → рядом`,value:r,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>i(e.target.value),onClear:()=>i(``)}),(0,p.jsx)(c,{...e,label:`Пустое значение — крестик скрыт`,value:o,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>s(e.target.value),onClear:()=>s(``)}),(0,p.jsx)(c,{...e,label:`ReadOnly — замок вместо крестика и contentRight`,value:`Только для чтения`,readOnly:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{}}),(0,p.jsx)(c,{...e,label:`Disabled — замок вместо крестика и contentRight`,value:`Заблокировано`,disabled:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{}}),(0,p.jsx)(c,{...e,label:`Только contentRight, без onClear`,value:l,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>u(e.target.value)})]})}},y=[`Default`,`Sizes`,`WithClear`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Управляемое значение',
  ...storySourceDoc({
    preCode
  }),
  render: (args: TextFieldProps) => {
    const [value, setValue] = useState('Значение поля');
    return <div style={{
      width: '400px'
    }}>
        <TextField {...args} value={value} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)} />
      </div>;
  }
}`,...g.parameters?.docs?.source},description:{story:"### Базовый TextField\n\nОбёртка над `TextField` из `@salutejs/sdds-finai`.\n\nПри `disabled` или `readOnly` автоматически отображается иконка замка справа.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    preCode
  }),
  render: (args: TextFieldProps) => {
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
      width: '400px'
    }}>
        {sizes.map(size => <TextField key={size} {...args} size={size} label={\`Size: \${size}\`} placeholder="Заполните поле" value={values[size]} onChange={(e: ChangeEvent<HTMLInputElement>) => setValues(prev => ({
        ...prev,
        [size]: e.target.value
      }))} />)}
      </div>;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка очистки и замок',
  ...storySourceDoc({
    preCode
  }),
  render: (args: TextFieldProps) => {
    const [value1, setValue1] = useState('Текст для очистки');
    const [value2, setValue2] = useState('Текст с иконкой');
    const [value3, setValue3] = useState('');
    const [value4, setValue4] = useState('Текст');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '400px'
    }}>
        {/* Сценарий 3: onClear + value → только крестик */}
        <TextField {...args} label="onClear + value → крестик" value={value1} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue1(e.target.value)} onClear={() => setValue1('')} />

        {/* Сценарий 2: onClear + value + contentRight → [крестик | иконка] рядом */}
        <TextField {...args} label="onClear + value + contentRight → рядом" value={value2} contentRight={<IconCalendarOutline size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue2(e.target.value)} onClear={() => setValue2('')} />

        {/* Сценарий 4: onClear без value → крестик скрыт, contentRight как есть */}
        <TextField {...args} label="Пустое значение — крестик скрыт" value={value3} contentRight={<IconCalendarOutline size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue3(e.target.value)} onClear={() => setValue3('')} />

        {/* Сценарий 1: readOnly → замок (заменяет всё) */}
        <TextField {...args} label="ReadOnly — замок вместо крестика и contentRight" value="Только для чтения" readOnly contentRight={<IconCalendarOutline size="s" />} onClear={() => {}} />

        {/* Сценарий 1: disabled → замок (заменяет всё) */}
        <TextField {...args} label="Disabled — замок вместо крестика и contentRight" value="Заблокировано" disabled contentRight={<IconCalendarOutline size="s" />} onClear={() => {}} />

        {/* Сценарий 4: только contentRight, без onClear */}
        <TextField {...args} label="Только contentRight, без onClear" value={value4} contentRight={<IconCalendarOutline size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue4(e.target.value)} />
      </div>;
  }
}`,...v.parameters?.docs?.source},description:{story:"### С кнопкой очистки (onClear)\n\nПриоритет contentRight:\n1. `disabled`/`readOnly` → замок (заменяет всё)\n2. `onClear` + `value` + `contentRight` → [крестик | contentRight] рядом\n3. `onClear` + `value` → только крестик\n4. иначе → `contentRight` как есть",...v.parameters?.docs?.description}}}})))()}export{b as n,d as t};