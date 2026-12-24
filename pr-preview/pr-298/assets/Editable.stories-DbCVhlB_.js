import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Gr as i,_o as a,qr as o,tn as s,vo as c}from"./vendor-DwFEBQhZ.js";import{Gr as l,Wr as u,ai as d,ii as f,ui as p}from"./@salutejs/sdds-finai-BoTrrmK8.js";import{CN as m,wN as h}from"./@salutejs/plasma-icons-BwmVxv9d.js";import{i as g,n as _,r as v}from"./sddsFinaiStories-CoeQPniF.js";var y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{_(),y=t(n(),1),s(),a(),h(),p(),l(),b=r(),x=`Очень длинное название документа, которое не помещается в одну строку`,S=e=>({[c.iconGap]:e}),C=[{name:`H5`,gap:`6px`,iconSize:`s`,textComponent:f,value:`Header 5`},{name:`H6`,gap:`2px`,iconSize:`xs`,textComponent:d,value:`Header 6`}],w={title:`Data Entry/Editable`,decorators:v([o]),component:u,argTypes:{...i([`ref`,`theme`,`as`,`forwardedAs`,`textComponent`,`icon`,`onChange`,`onBlur`,`onPaste`,`value`,`view`,`size`])},tags:[`!autodocs`,`!test`],parameters:g()},T=({name:e,gap:t,iconSize:n,textComponent:r,value:i,multiline:a,maxWidth:o})=>{let[s,c]=(0,y.useState)(i);return(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`div`,{style:{marginBottom:`0.5rem`,opacity:.56},children:e}),(0,b.jsx)(u,{style:{...S(t),maxWidth:o},multiline:a,icon:(0,b.jsx)(m,{size:n,color:`inherit`}),textComponent:r,value:s,placeholder:`Введите текст`,onChange:e=>c(e.target.textContent||``)})]})},E={render:()=>(0,b.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`},children:C.map(e=>(0,b.jsx)(T,{...e},e.name))})},D={args:{multiline:!0},render:({multiline:e})=>(0,b.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`},children:C.map(t=>(0,b.jsx)(T,{...t,value:x,multiline:e,maxWidth:`20rem`},t.name))})},O=[`Default`,`Multiline`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  }}>
            {variants.map(variant => <Example key={variant.name} {...variant} />)}
        </div>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    multiline: true
  },
  render: ({
    multiline
  }) => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  }}>
            {variants.map(variant => <Example key={variant.name} {...variant} value={longValue} multiline={multiline} maxWidth="20rem" />)}
        </div>
}`,...D.parameters?.docs?.source}}}})))()}k();export{E as Default,D as Multiline,O as __namedExportsOrder,w as default};