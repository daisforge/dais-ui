import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{tm as a}from"./@salutejs/plasma-icons-D6nxApOR.js";import{n as o}from"./icons-gKnaiuke.js";import{n as s,t as c}from"./storySourceDoc-CZAtbknf.js";import{n as l,t as u}from"./NumberFormatAmount-Bm9JCShw.js";var d=n({Default:()=>g,Sizes:()=>_,WithClear:()=>v,__namedExportsOrder:()=>y,default:()=>m}),f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{c(),l(),o(),f=t(r(),1),p=i(),m={title:`Локальные компоненты/NumberFormatAmount`,component:u,parameters:{docs:{toc:!0}},tags:[`!autodocs`],args:{size:`s`,placeholder:`Сумма`,disabled:!1,readOnly:!1,thousandSeparator:` `,decimalSeparator:`.`,decimalScale:2},argTypes:{size:{options:[`s`,`xs`],control:{type:`select`}},disabled:{control:{type:`boolean`}},readOnly:{control:{type:`boolean`}}}},h=`
import { NumberFormatAmount } from '@daisforge/ui';
`,g={name:`Default`,...s({preCode:h}),render:e=>{let[t,n]=(0,f.useState)(``);return(0,p.jsx)(`div`,{style:{padding:`20px`,width:`500px`},children:(0,p.jsx)(u,{...e,value:t,onChange:e=>n(e?.target?.value??``),onClear:()=>n(``)})})}},_={name:`Размеры`,...s({preCode:h}),render:e=>{let t=[`s`,`xs`],[n,r]=(0,f.useState)({s:`123456.78`,xs:`123456.78`});return(0,p.jsx)(`div`,{style:{padding:`20px`,display:`flex`,flexDirection:`column`,gap:`1rem`,width:`500px`},children:t.map(t=>(0,f.createElement)(u,{...e,key:t,size:t,placeholder:`Size: ${t}`,value:n[t],onChange:e=>r(n=>({...n,[t]:e?.target?.value??``})),onClear:()=>r(e=>({...e,[t]:``}))}))})}},v={name:`Различные варианты`,...s({preCode:h}),render:e=>{let[t,n]=(0,f.useState)(`123456.78`),[r,i]=(0,f.useState)(`999.99`),[o,s]=(0,f.useState)(``),[c,l]=(0,f.useState)(`500`);return(0,p.jsxs)(`div`,{style:{padding:`20px`,display:`flex`,flexDirection:`column`,gap:`1rem`,width:`500px`},children:[(0,p.jsx)(u,{...e,placeholder:`onClear + value → крестик`,value:t,onChange:e=>n(e?.target?.value??``),onClear:()=>n(``)}),(0,p.jsx)(u,{...e,placeholder:`onClear + value + contentRight → рядом`,value:r,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>i(e?.target?.value??``),onClear:()=>i(``)}),(0,p.jsx)(u,{...e,placeholder:`Пустое значение — крестик скрыт`,value:o,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>s(e?.target?.value??``),onClear:()=>s(``)}),(0,p.jsx)(u,{...e,placeholder:`ReadOnly — замок`,value:`1000`,readOnly:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{}}),(0,p.jsx)(u,{...e,placeholder:`Disabled — замок`,value:`1000`,disabled:!0,contentRight:(0,p.jsx)(a,{size:`s`}),onClear:()=>{}}),(0,p.jsx)(u,{...e,placeholder:`Только contentRight, без onClear`,value:c,contentRight:(0,p.jsx)(a,{size:`s`}),onChange:e=>l(e?.target?.value??``)})]})}},y=[`Default`,`Sizes`,`WithClear`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  ...storySourceDoc({
    preCode
  }),
  render: (args: NumberFormatAmountProps) => {
    const [value, setValue] = useState('');
    return <div style={{
      padding: '20px',
      width: '500px'
    }}>
        <NumberFormatAmount {...args} value={value} onChange={e => setValue(e?.target?.value ?? '')} onClear={() => setValue('')} />
      </div>;
  }
}`,...g.parameters?.docs?.source},description:{story:`### Базовый NumberFormatAmount

Поле ввода суммы с жирным шрифтом и опциональной кнопкой очистки.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Размеры',
  ...storySourceDoc({
    preCode
  }),
  render: (args: NumberFormatAmountProps) => {
    const sizes = ['s', 'xs'] as const;
    const [values, setValues] = useState<Record<string, string>>({
      s: '123456.78',
      xs: '123456.78'
    });
    return <div style={{
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '500px'
    }}>
        {sizes.map(size => <NumberFormatAmount {...args} key={size} size={size} placeholder={\`Size: \${size}\`} value={values[size]} onChange={e => setValues(prev => ({
        ...prev,
        [size]: e?.target?.value ?? ''
      }))} onClear={() => setValues(prev => ({
        ...prev,
        [size]: ''
      }))} />)}
      </div>;
  }
}`,..._.parameters?.docs?.source},description:{story:`### Все размеры`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Различные варианты',
  ...storySourceDoc({
    preCode
  }),
  render: (args: NumberFormatAmountProps) => {
    const [value1, setValue1] = useState('123456.78');
    const [value2, setValue2] = useState('999.99');
    const [value3, setValue3] = useState('');
    const [value4, setValue4] = useState('500');
    return <div style={{
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '500px'
    }}>
        <NumberFormatAmount {...args} placeholder="onClear + value → крестик" value={value1} onChange={e => setValue1(e?.target?.value ?? '')} onClear={() => setValue1('')} />

        <NumberFormatAmount {...args} placeholder="onClear + value + contentRight → рядом" value={value2} contentRight={<IconSb size="s" />} onChange={e => setValue2(e?.target?.value ?? '')} onClear={() => setValue2('')} />

        <NumberFormatAmount {...args} placeholder="Пустое значение — крестик скрыт" value={value3} contentRight={<IconSb size="s" />} onChange={e => setValue3(e?.target?.value ?? '')} onClear={() => setValue3('')} />

        <NumberFormatAmount {...args} placeholder="ReadOnly — замок" value="1000" readOnly contentRight={<IconSb size="s" />} onClear={() => {}} />

        <NumberFormatAmount {...args} placeholder="Disabled — замок" value="1000" disabled contentRight={<IconSb size="s" />} onClear={() => {}} />

        <NumberFormatAmount {...args} placeholder="Только contentRight, без onClear" value={value4} contentRight={<IconSb size="s" />} onChange={e => setValue4(e?.target?.value ?? '')} />
      </div>;
  }
}`,...v.parameters?.docs?.source},description:{story:"### С кнопкой очистки (onClear) и contentRight\n\nПри передаче `onClear` автоматически появляется крестик, если поле содержит значение.\nЕсли одновременно передан `contentRight`, он отображается правее крестика.",...v.parameters?.docs?.description}}}})))()}export{b as n,d as t};