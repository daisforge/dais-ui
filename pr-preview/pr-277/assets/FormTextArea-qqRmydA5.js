import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-BfWV8QfK.js";import{_a as a,_i as o,da as s,gi as c,ja as l,ua as u}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{di as d,ui as f}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as p,t as m}from"./TextArea-CTirSIc6.js";import{a as h,t as g}from"./react-hook-form-DiANGBbi.js";import{a as _,c as v,d as y,f as b,m as x,n as S,o as C,p as w,s as T,t as E}from"./FormUtils-DKnuf1Zq.js";var D;function O(){return(O=e((()=>{s(),d(),r(),D=i(u)`
  padding: 0;
  height: fit-content;
  color: ${()=>f.textAccent};

  &:hover {
    background: transparent;
    color: ${()=>f.textAccentHover};
  }
`})))()}var k;function A(){return(A=e((()=>{p(),r(),k=i(m)`
  .textarea-container {
    div:first-child {
      flex: 1;
    }
  }
`})))()}var j,M;function N(){return(N=e((()=>{o(),l(),d(),t(),O(),j=n(),M=({onClear:e,currentCount:t,maxCount:n,showClearButton:r=!0})=>{let i;return n&&(i=t>n?f.textNegative:f.textSecondary),(0,j.jsxs)(c,{mainAxisGap:`8px`,crossAxisGap:`8px`,children:[t>0&&r&&(0,j.jsx)(D,{view:`clear`,onClick:e,children:(0,j.jsx)(a,{children:`Очистить`})}),n&&(0,j.jsxs)(c,{children:[(0,j.jsx)(a,{color:i,children:t}),(0,j.jsx)(a,{color:f.textSecondary,children:`/`}),(0,j.jsx)(a,{color:f.textSecondary,children:n})]})]})}})))()}var P,F;function I(){return(I=e((()=>{t(),h(),x(),b(),v(),C(),E(),N(),A(),P=n(),F=({name:e,options:t,onChange:n,label:r,leftHelper:i=``,onBlur:a,onFocus:o,view:s,showClearButton:c=!0,required:l,...u})=>{let d={...t,required:T({options:t,ruleName:`required`})?t?.required:l},f=S(d),{control:p,rules:m,remOptions:h,setValue:v}=f,b=_({rule:m.maxLength,typeValue:`number`});return(0,P.jsx)(g,{control:p,name:e,...h,rules:m,render:({field:{name:t,onBlur:o,onChange:l,...p},fieldState:{error:m}})=>(0,P.jsx)(k,{...p,label:r,labelPlacement:`outer`,leftHelper:w(m,i),leftHelperPlacement:`inner`,name:e,required:!!d.required||void 0,requiredPlacement:`right`,hasRequiredIndicator:!!d.required||void 0,rightHelper:!p.disabled&&!u.disabled&&!u.readOnly&&(0,P.jsx)(M,{currentCount:p.value?.length||0,maxCount:b,onClear:()=>{v(e,``,{shouldDirty:!0}),n?.(``,f)},showClearButton:c}),size:`s`,view:y(m,s),onBlur:e=>{e.relatedTarget||(o(),a?.(e))},onChange:e=>{l(e.target.value),n?.(e.target.value,f)},onFocus:e=>{a?.(e)},...b!==void 0&&{maxLength:b},...u})})}})))()}export{I as n,F as t};