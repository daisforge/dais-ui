import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-CKLGds2-.js";import{C as o,S as s,w as c,x as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{_r as u,gr as d,ir as f,rr as p}from"./@salutejs/sdds-finai-PdMQDohg.js";import{a as m,b as h,n as g,o as _,t as v,y}from"./ModalDF-CTF9ATmC.js";import{f as b,o as x}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./gradient-C4YDvKZV.js";var S,C,w,T,E;function D(){return(D=e((()=>{g(),h(),_(),c(),s(),i(),S={positive:()=>l.dataPositiveGradient,warning:()=>l.dataWarningGradient,info:()=>l.dataInfoGradient,negative:()=>l.dataNegativeGradient,default:()=>o.surfaceSolidCard},C={positive:o.textPositive,warning:o.textWarning,info:o.textInfo,negative:o.textNegative},w=a(v)`
  & .${y.container} {
    position: relative;
    overflow: hidden;
    padding-top: ${({$view:e})=>e?`76px`:`0`};
  }

  & .${y.container}::after {
    content: '';
    position: absolute;
    z-index: -2;
    height: 804px;
    width: 804px;
    top: -610px;
    left: calc(50% - 402px);
    background: ${({$view:e})=>e?S[e]:S.default};
  }
`,T=a.div`
  position: absolute;
  z-index: -1;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  padding-top: 35px;
  display: flex;
  justify-content: center;
`,E=a(m)`
  position: absolute;
  top: 16px;
  right: 16px;
`})))()}var O,k,A,j,M;function N(){return(N=e((()=>{u(),f(),g(),x(),O=t(n(),1),D(),k=r(),A=(0,O.forwardRef)(({content:e,view:t,icon:n,...r},i)=>{let{header:a,body:o,bodyMarginBlock:s,mainButton:c,secondaryButton:l,footer:u}=e??{},f=!!(c||l),m=s??(typeof o==`string`?b.x4:void 0),h=O.Children.map(n,e=>{if(O.isValidElement(e))return(0,O.cloneElement)(e,{size:`m`,color:t?C[t]:``})});return(0,k.jsxs)(w,{ref:i,$view:t,...r,children:[(0,k.jsxs)(v.Main,{children:[(0,k.jsx)(v.Header,{title:a,showServiceButtons:!(t&&n)}),(0,k.jsx)(v.Content,{$css:{marginBlock:m},children:o}),u??(f&&(0,k.jsx)(v.Footer,{rightBlock:(0,k.jsxs)(p,{mainAxisGap:b.x4,children:[l&&(0,k.jsx)(d,{view:`secondary`,size:`s`,...l}),c&&(0,k.jsx)(d,{view:`accent`,size:`s`,...c})]})}))]}),t&&n&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(E,{hasBackground:!1}),(0,k.jsx)(T,{children:h})]})]})}),j=v.Footer,M=Object.assign(A,{Footer:j}),M.displayName=`ModalDFConfirmation`})))()}export{j as n,N as r,M as t};