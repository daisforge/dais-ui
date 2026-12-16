import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{$r as i,Qr as a}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{di as o,ui as s}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as c,t as l}from"./Box-CCbzQfiA.js";import{n as u,t as d}from"./storySourceDoc-CZAtbknf.js";var f=t({BoxAnyComponent:()=>y,BoxHtmlComponent:()=>b,CSSObject:()=>g,CSSProps:()=>v,CSSString:()=>_,Default:()=>h,__namedExportsOrder:()=>x,default:()=>m}),p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{d(),c(),i(),o(),n(),p=r(),m={title:`Локальные компоненты/Box`,component:l,args:{hidden:!1},argTypes:{$css:{description:`Кастомные стили styled-components для корневого узла`},as:{description:"Компонент, используемый для корневого узла. Либо строка для использования элемента HTML, либо компонента. (Например: `li`, `p`, `button` и т.д.)",control:{type:`text`},table:{defaultValue:{summary:`div`},type:{summary:`string`}}},hidden:{description:`Скрытие элемента`,table:{defaultValue:{summary:`false`},type:{summary:`boolean`}},control:{type:`boolean`}}},tags:[`!autodocs`]},h={name:`Box`,...u({preCode:`
// textAccent - токен акцентного цвета
import { Box, textAccent, textNegative } from '@daisforge/ui';

`,previewSource:`shown`}),render:()=>(0,p.jsxs)(l,{$css:{height:`200px`,width:`500px`,display:`flex`,justifyContent:`center`,alignItems:`center`,gap:16,background:s.textAccent,borderRadius:16,color:`white`},children:[`Box №1`,(0,p.jsx)(l,{height:100,background:s.textNegative,children:`Box №2`})]})},g={name:`Стилизация через CSS Object`,...u({preCode:`import { Box, textAccent } from '@daisforge/ui';

    `,previewSource:`shown`}),render:()=>(0,p.jsx)(l,{$css:{height:`200px`,width:`500px`,background:s.textAccent,borderRadius:16,color:`white`}})},_={name:`Стилизация через CSS String`,...u({preCode:`import { Box, textPositive } from '@daisforge/ui';

    `,previewSource:`shown`}),render:()=>(0,p.jsx)(l,{$css:`
            height: 100px;
            width: 300px;
            background: ${s.textPositive};
            border-radius: 8px;
        `})},v={name:`Стилизация через props`,...u({preCode:`import { Box } from '@daisforge/ui';

    `,previewSource:`shown`}),render:()=>(0,p.jsx)(l,{height:200,width:200,background:`yellow`,border:`8px solid green`})},y={name:`React компонент корневого узла`,...u({preCode:`import { Box, Button } from '@daisforge/ui';

    `,previewSource:`shown`}),render:()=>(0,p.jsx)(l,{as:a,onClick:()=>alert(`Я кнопка`),children:`Теперь это кнопка (нажми на меня)`})},b={name:`HTML корневого узла`,...u({preCode:`import { Box } from '@daisforge/ui';

    `,previewSource:`shown`}),render:()=>(0,p.jsx)(l,{as:`input`,placeholder:`Теперь это Input`})},x=[`Default`,`CSSObject`,`CSSString`,`CSSProps`,`BoxAnyComponent`,`BoxHtmlComponent`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Box',
  ...storySourceDoc({
    preCode: \`
// textAccent - токен акцентного цвета
import { Box, textAccent, textNegative } from '@daisforge/ui';

\`,
    previewSource: 'shown'
  }),
  render: () => <Box $css={{
    height: '200px',
    width: '500px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    background: textAccent,
    borderRadius: 16,
    color: 'white'
  }}>
      Box №1
      <Box height={100} background={textNegative}>
        Box №2
      </Box>
    </Box>
}`,...h.parameters?.docs?.source},description:{story:"```ts\nimport { Box, BoxProps } from '@daisforge/ui';\n```\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Стилизация через CSS Object',
  ...storySourceDoc({
    preCode: \`import { Box, textAccent } from '@daisforge/ui';

    \`,
    previewSource: 'shown'
  }),
  render: () => <Box $css={{
    height: '200px',
    width: '500px',
    background: textAccent,
    borderRadius: 16,
    color: 'white'
  }} />
}`,...g.parameters?.docs?.source},description:{story:"`Box` позволяет добавить стили через пропс `$css`, которые трансформируются в хешируемый класс, а не в inline стили.\nВ данном примере стили добавляются через объект `CSSObject`.\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Стилизация через CSS String',
  ...storySourceDoc({
    preCode: \`import { Box, textPositive } from '@daisforge/ui';

    \`,
    previewSource: 'shown'
  }),
  render: () => <Box $css={\`
            height: 100px;
            width: 300px;
            background: \${textPositive};
            border-radius: 8px;
        \`} />
}`,..._.parameters?.docs?.source},description:{story:"В данном примере стили `$css` добавляются через `string`.\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Стилизация через props',
  ...storySourceDoc({
    preCode: \`import { Box } from '@daisforge/ui';

    \`,
    previewSource: 'shown'
  }),
  render: () => <Box height={200} width={200} background="yellow" border="8px solid green" />
}`,...v.parameters?.docs?.source},description:{story:"В `Box` заложен функционал стилизации напрямую через `props`. Например можно установть `width`, `background`, `margin` и т.д.\nВ данном примере стили добавляются напрямую через `props`.\n\n*Примечание: присутствуют не все варианты стилей из `CSSProperties`.*\n\n#####ℹ️ Для просмотра примера нажми `Show code`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'React компонент корневого узла',
  ...storySourceDoc({
    preCode: \`import { Box, Button } from '@daisforge/ui';

    \`,
    previewSource: 'shown'
  }),
  render: () => <Box as={Link} onClick={() => alert('Я кнопка')}>
      Теперь это кнопка (нажми на меня)
    </Box>
}`,...y.parameters?.docs?.source},description:{story:"`Box` позволяет устанавливать любой React-компонент в качестве корневого узла через пропс `as`.\nВ данном примере в качестве узлового элемента используется `Link` из SDDS.\n\n#####ℹ️ Для просмотра примера нажми `Show code`",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'HTML корневого узла',
  ...storySourceDoc({
    preCode: \`import { Box } from '@daisforge/ui';

    \`,
    previewSource: 'shown'
  }),
  render: () => <Box as="input" placeholder="Теперь это Input" />
}`,...b.parameters?.docs?.source},description:{story:"`Box` позволяет устанавливать любой HTML элемент (через `string`) в качестве корневого узла через пропс `as` (например: `li`, `p`, `input` и т.д.).\nВ данном примере в качестве узлового элемента используется `input`.\n\n#####ℹ️ Для просмотра примера нажми `Show code`",...b.parameters?.docs?.description}}}})))()}export{S as n,f as t};