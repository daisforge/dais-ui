import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{tm as a}from"./@salutejs/plasma-icons-Cfd541fI.js";import{n as o}from"./icons-DWX4duZ3.js";import{n as s,t as c}from"./TextField-BYmh8oa8.js";import{n as l,t as u}from"./storySourceDoc-CZAtbknf.js";var d=n({Default:()=>g,Sizes:()=>_,WithClear:()=>v,__namedExportsOrder:()=>y,default:()=>m}),f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{u(),s(),o(),f=t(r(),1),p=i(),m={title:`Локальные компоненты/TextFieldSearch`,component:c,parameters:{docs:{toc:!0}},tags:[`!autodocs`],args:{size:`s`,placeholder:`Поиск`,disabled:!1,readOnly:!1},argTypes:{size:{options:[`s`,`xs`],control:{type:`select`}},disabled:{control:{type:`boolean`}},readOnly:{control:{type:`boolean`}}}},h=`
import { TextFieldSearch } from '@daisforge/ui';
`,g={name:`Default`,...l({preCode:h}),render:e=>{let[t,n]=(0,f.useState)(``);return(0,p.jsx)(`div`,{style:{padding:`20px`,width:`500px`},children:(0,p.jsx)(c,{...e,value:t,onChange:e=>n(e.target.value),onClear:()=>n(``)})})}},_={name:`Размеры`,...l({preCode:h}),render:e=>{let t=[`s`,`xs`],[n,r]=(0,f.useState)({s:``,xs:``});return(0,p.jsx)(`div`,{style:{padding:`20px`,display:`flex`,flexDirection:`column`,gap:`1rem`,width:`500px`},children:t.map(t=>(0,f.createElement)(c,{...e,key:t,size:t,placeholder:`Size: ${t}`,value:n[t],onChange:e=>r(n=>({...n,[t]:e.target.value})),onClear:()=>r(e=>({...e,[t]:``}))}))})}},v={name:`Различные варианты`,...l({preCode:h}),render:e=>{let[t,n]=(0,f.useState)(`Поисковый запрос`),[r,i]=(0,f.useState)(`С иконкой`),[o,s]=(0,f.useState)(``),[l,u]=(0,f.useState)(`Текст`);return(0,p.jsxs)(`div`,{style:{padding:`20px`,display:`flex`,flexDirection:`column`,gap:`1rem`,width:`500px`},children:[(0,p.jsx)(c,{...e,placeholder:`onClear + value → крестик`,value:t,onChange:e=>n(e.target.value),onClear:()=>n(``)}),(0,p.jsx)(c,{...e,placeholder:`onClear + value + contentRight → рядом`,value:r,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>i(e.target.value),onClear:()=>i(``)}),(0,p.jsx)(c,{...e,placeholder:`Пустое значение — крестик скрыт`,value:o,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>s(e.target.value),onClear:()=>s(``)}),(0,p.jsx)(c,{...e,placeholder:`ReadOnly — замок`,value:`Только для чтения`,readOnly:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{}}),(0,p.jsx)(c,{...e,placeholder:`Disabled — замок`,value:`Заблокировано`,disabled:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{}}),(0,p.jsx)(c,{...e,placeholder:`Только contentRight, без onClear`,value:l,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>u(e.target.value)})]})}},y=[`Default`,`Sizes`,`WithClear`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  ...storySourceDoc({
    preCode
  }),
  render: (args: TextFieldSearchProps) => {
    const [value, setValue] = useState('');
    return <div style={{
      padding: '20px',
      width: '500px'
    }}>
        <TextFieldSearch {...args} value={value} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)} onClear={() => setValue('')} />
      </div>;
  }
}`,...g.parameters?.docs?.source},description:{story:`### Базовый TextFieldSearch

Поле поиска с иконкой лупы слева и крестиком очистки справа.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    preCode
  }),
  render: (args: TextFieldSearchProps) => {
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
      width: '500px'
    }}>
        {sizes.map(size => <TextFieldSearch {...args} key={size} size={size} placeholder={\`Size: \${size}\`} value={values[size]} onChange={(e: ChangeEvent<HTMLInputElement>) => setValues(prev => ({
        ...prev,
        [size]: e.target.value
      }))} onClear={() => setValues(prev => ({
        ...prev,
        [size]: ''
      }))} />)}
      </div>;
  }
}`,..._.parameters?.docs?.source},description:{story:"### Все размеры\n\nДемонстрация TextFieldSearch в доступных размерах: `s`, `xs`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Различные варианты',
  ...storySourceDoc({
    preCode
  }),
  render: (args: TextFieldSearchProps) => {
    const [value1, setValue1] = useState('Поисковый запрос');
    const [value2, setValue2] = useState('С иконкой');
    const [value3, setValue3] = useState('');
    const [value4, setValue4] = useState('Текст');
    return <div style={{
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '500px'
    }}>
        <TextFieldSearch {...args} placeholder="onClear + value → крестик" value={value1} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue1(e.target.value)} onClear={() => setValue1('')} />

        <TextFieldSearch {...args} placeholder="onClear + value + contentRight → рядом" value={value2} contentRight={<IconSb size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue2(e.target.value)} onClear={() => setValue2('')} />

        <TextFieldSearch {...args} placeholder="Пустое значение — крестик скрыт" value={value3} contentRight={<IconSb size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue3(e.target.value)} onClear={() => setValue3('')} />

        <TextFieldSearch {...args} placeholder="ReadOnly — замок" value="Только для чтения" readOnly contentRight={<IconSb size="s" />} onClear={() => {}} />

        <TextFieldSearch {...args} placeholder="Disabled — замок" value="Заблокировано" disabled contentRight={<IconSb size="s" />} onClear={() => {}} />

        <TextFieldSearch {...args} placeholder="Только contentRight, без onClear" value={value4} contentRight={<IconSb size="s" />} onChange={(e: ChangeEvent<HTMLInputElement>) => setValue4(e.target.value)} />
      </div>;
  }
}`,...v.parameters?.docs?.source},description:{story:"### С кнопкой очистки (onClear)\n\nПриоритет contentRight:\n1. `disabled`/`readOnly` → замок (заменяет всё)\n2. `onClear` + `value` + `contentRight` → [крестик | contentRight] рядом\n3. `onClear` + `value` → только крестик\n4. иначе → `contentRight` как есть",...v.parameters?.docs?.description}}}})))()}export{b as n,d as t};