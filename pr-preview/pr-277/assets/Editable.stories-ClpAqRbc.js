import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Gr as i,Xi as a,Zi as o,qr as s,tn as c}from"./vendor-BkL9tTI9.js";import{Ea as l,Ft as u,It as d,Nt as f,Pt as p,ja as m}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{CN as h,wN as g}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{i as _,n as v,r as y}from"./sddsFinaiStories-DUlSWUH-.js";var b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{v(),b=t(n(),1),c(),a(),g(),d(),p(),m(),x=r(),S=`Очень длинное название документа, которое не помещается в одну строку`,C=e=>({[o.iconGap]:e}),w=[{name:`H5`,gap:`6px`,iconSize:`s`,textComponent:l,value:`Header 5`},{name:`H6`,gap:`2px`,iconSize:`xs`,textComponent:u,value:`Header 6`}],T={title:`Data Entry/Editable`,decorators:y([s]),component:f,argTypes:{...i([`ref`,`theme`,`as`,`forwardedAs`,`textComponent`,`icon`,`onChange`,`onBlur`,`onPaste`,`value`,`view`,`size`])},tags:[`!autodocs`,`!test`],parameters:_()},E=({name:e,gap:t,iconSize:n,textComponent:r,value:i,multiline:a,maxWidth:o})=>{let[s,c]=(0,b.useState)(i);return(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{style:{marginBottom:`0.5rem`,opacity:.56},children:e}),(0,x.jsx)(f,{style:{...C(t),maxWidth:o},multiline:a,icon:(0,x.jsx)(h,{size:n,color:`inherit`}),textComponent:r,value:s,placeholder:`Введите текст`,onChange:e=>c(e.target.textContent||``)})]})},D={render:()=>(0,x.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`},children:w.map(e=>(0,x.jsx)(E,{...e},e.name))})},O={args:{multiline:!0},render:({multiline:e})=>(0,x.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`},children:w.map(t=>(0,x.jsx)(E,{...t,value:S,multiline:e,maxWidth:`20rem`},t.name))})},k=[`Default`,`Multiline`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  }}>
            {variants.map(variant => <Example key={variant.name} {...variant} />)}
        </div>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}}})))()}A();export{D as Default,O as Multiline,k as __namedExportsOrder,T as default};