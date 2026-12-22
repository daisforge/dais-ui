import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{Gr as i,jr as a,qr as o,tn as s}from"./vendor-BkL9tTI9.js";import{_t as c,br as l,vt as u,yr as d}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{i as f,n as p,r as m}from"./sddsFinaiStories-B53O-GAj.js";var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{p(),h=t(n(),1),s(),u(),l(),g=r(),{action:_}=__STORYBOOK_MODULE_ACTIONS__,v=_(`onChange`),y=_(`onFocus`),b=_(`onBlur`),{sizes:x}=a(c),S={title:`Data Entry/Radiobox`,component:d,decorators:m([o]),argTypes:{size:{options:x,control:{type:`inline-radio`}},view:{options:[`accent`],control:{type:`inline-radio`}},...i([`view`])},tags:[`!autodocs`,`!test`],parameters:f()},C=({name:e,label:t,description:n,disabled:r,singleLine:i,size:a,view:o})=>{let[s,c]=h.useState(!0);return(0,g.jsx)(d,{name:e,value:0,label:t,description:n,disabled:r,checked:s,singleLine:i,size:a,view:o,onChange:e=>{e.persist(),c(e.target.checked),v(e)},onFocus:y,onBlur:b})},w={args:{name:`Radiobox`,label:`Label`,description:`Description`,disabled:!1,singleLine:!1,size:`m`,view:`accent`},render:e=>(0,g.jsx)(C,{...e})},T=[`Default`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Radiobox',
    label: 'Label',
    description: 'Description',
    disabled: false,
    singleLine: false,
    size: 'm',
    view: 'accent'
  },
  render: args => <StoryDefault {...args} />
}`,...w.parameters?.docs?.source}}}})))()}E();export{w as Default,T as __namedExportsOrder,S as default};