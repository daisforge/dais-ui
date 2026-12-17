import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-Ld94tcEN.js";import{Vd as a}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as o}from"./icons-CTBMd2U2.js";import{di as s,oi as c,si as l,ui as u}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{o as d,s as f}from"./Typography-sDFwsu4y.js";import{n as p,t as m}from"./EmptyState-DhOsUanx.js";import{n as h,t as g}from"./Autocomplete-whBcOAAb.js";var _,v;function y(){return(y=e((()=>{h(),f(),s(),r(),_=i(g)`
  && {
    .input-wrapper {
      background: ${()=>u.surfaceTransparentSecondary};
      box-shadow: none;
    }
  }
`,v=i(d)`
  padding: 10px 12px;
  color: ${()=>u.textSecondary};
`})))()}var b,x,S;function C(){return(C=e((()=>{p(),o(),s(),l(),b=t(),y(),x=n(),S=({placeholder:e=`Поиск`,size:t=`s`,value:n,onChange:r,handlerClear:i,onClear:o,disabled:s,readOnly:l,beforeListTotal:d,beforeListTotalEntity:f,...p})=>{let h=(0,b.useRef)(0);return(0,x.jsx)(_,{value:n,placeholder:e,size:t,view:`default`,onChange:r,disabled:s,readOnly:l,beforeList:(typeof d==`number`||d)&&h.current&&(0,x.jsxs)(v,{variant:`BodyS`,children:[`Найдено`,f?` ${f}`:``,`:`,` `,typeof d==`number`?d:h.current]}),renderList:e=>(h.current=e?.length??0,e?.length?void 0:(0,x.jsx)(m,{size:`s`,title:`Ничего не нашлось`,variant:`not-result`,$css:{background:u.surfaceSolidCard,borderRadius:`10px`,boxShadow:c.shadowDownSoftS,padding:`16px 0`}})),contentLeft:(0,x.jsx)(a,{color:u.textSecondary,size:t}),onClear:o??i,...p})}})))()}export{C as n,S as t};