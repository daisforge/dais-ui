import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-DKGkZ5a8.js";import{C as a,b as o,w as s,y as c}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{Vd as l}from"./@salutejs/plasma-icons-BIC8r9jc.js";import{n as u}from"./icons-Dtx8oAa2.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{c as d,s as f}from"./Typography-CAXdg02C.js";import{n as p,t as m}from"./EmptyState-B16f8Y9_.js";import{n as h,t as g}from"./Autocomplete-B1BrEppF.js";var _,v;function y(){return(y=e((()=>{h(),d(),s(),r(),_=i(g)`
  && {
    .input-wrapper {
      background: ${()=>a.surfaceTransparentSecondary};
      box-shadow: none;
    }
  }
`,v=i(f)`
  padding: 10px 12px;
  color: ${()=>a.textSecondary};
`})))()}var b,x,S;function C(){return(C=e((()=>{p(),u(),s(),o(),b=t(),y(),x=n(),S=({placeholder:e=`Поиск`,size:t=`s`,value:n,onChange:r,handlerClear:i,onClear:o,disabled:s,readOnly:u,beforeListTotal:d,beforeListTotalEntity:f,...p})=>{let h=(0,b.useRef)(0);return(0,x.jsx)(_,{value:n,placeholder:e,size:t,view:`default`,onChange:r,disabled:s,readOnly:u,beforeList:(typeof d==`number`||d)&&h.current&&(0,x.jsxs)(v,{variant:`BodyS`,children:[`Найдено`,f?` ${f}`:``,`:`,` `,typeof d==`number`?d:h.current]}),renderList:e=>(h.current=e?.length??0,e?.length?void 0:(0,x.jsx)(m,{size:`s`,title:`Ничего не нашлось`,variant:`not-result`,$css:{background:a.surfaceSolidCard,borderRadius:`10px`,boxShadow:c.shadowDownSoftS,padding:`16px 0`}})),contentLeft:(0,x.jsx)(l,{color:a.textSecondary,size:t}),onClear:o??i,...p})}})))()}export{C as n,S as t};