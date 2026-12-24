import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gr as r,jr as i,qr as a,tn as o}from"./vendor-De0sxSMK.js";import{Ar as s,jr as c}from"./@salutejs/sdds-finai-CuS1WoR4.js";import{i as l,n as u,r as d}from"./sddsFinaiStories-Bn-3ni3l.js";import{n as f,t as p}from"./Mask-D5zs1QXm.js";var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{u(),t(),o(),c(),f(),m=n(),{action:h}=__STORYBOOK_MODULE_ACTIONS__,g=h(`onChange`),_=h(`onKeyDown`),{views:v,sizes:y}=i(s),b={title:`Data Display/Mask`,component:p,decorators:d([a]),argTypes:{requiredPlacement:{options:[`left`,`right`],control:{type:`select`}},required:{control:{type:`boolean`},if:{arg:`optional`,truthy:!1}},hasRequiredIndicator:{control:{type:`boolean`},if:{arg:`required`,truthy:!0}},optional:{control:{type:`boolean`},if:{arg:`required`,truthy:!1}},view:{options:v,control:{type:`select`}},size:{options:y,control:{type:`inline-radio`}},...r([`helperBlock`,`contentLeft`,`htmlSize`,`$isFocused`,`contentRight`,`onChangeChips`,`onSearch`,`type`,`name`,`onFocus`,`onBlur`,`onChange`,`value`,`checked`,`minLength`,`caption`,`values`,`enumerationType`,`chips`,`label`])},tags:[`!autodocs`,`!test`],parameters:l()},x=({view:e,...t})=>(0,m.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2rem`,width:`50%`},children:[(0,m.jsx)(p,{label:`Маска телефона`,mask:`+7 (000) 000 - 00 - 00`,maskChar:`_`,showStartChars:!1,view:e,onChange:g,onKeyDown:_,...t}),(0,m.jsx)(p,{label:`Маска телефона: отображается всегда`,mask:`+7 (000) 000 - 00 - 00`,maskChar:`_`,view:e,alwaysShowMask:!0,onChange:g,onKeyDown:_,...t}),(0,m.jsx)(p,{label:`Маска даты`,mask:`00/00/0000`,maskString:`DD/MM/YYYY`,alwaysShowMask:!0,view:e,onChange:g,onKeyDown:_,...t}),(0,m.jsx)(p,{label:`Маска даты: значения по умолчанию`,mask:`12.\\04.0000`,maskChar:`_`,alwaysShowMask:!0,view:e,onChange:g,onKeyDown:_,...t}),(0,m.jsx)(p,{label:`Маска времени`,mask:`00:00`,maskChar:`_`,alwaysShowMask:!0,view:e,onChange:g,onKeyDown:_,...t})]}),S={args:{size:`s`,view:`default`,placeholder:`Заполните поле`,disabled:!1,readOnly:!1,required:!1,requiredPlacement:`right`,hasRequiredIndicator:!1,optional:!1,optionalText:`опционально`},render:e=>(0,m.jsx)(x,{...e})},C=[`Default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    size: 's',
    view: 'default',
    placeholder: 'Заполните поле',
    disabled: false,
    readOnly: false,
    required: false,
    requiredPlacement: 'right',
    hasRequiredIndicator: false,
    optional: false,
    optionalText: 'опционально'
  },
  render: args => <StoryDemo {...args} />
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Default,C as __namedExportsOrder,b as default};