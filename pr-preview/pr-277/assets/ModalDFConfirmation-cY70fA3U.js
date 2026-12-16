import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-BfWV8QfK.js";import{_i as o,da as s,gi as c,ua as l}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{a as u,b as d,n as f,o as p,t as m,y as h}from"./ModalDF-C8p9kSX2.js";import{f as g,o as _}from"./constants-DhAaGV54.js";import{ci as v,di as y,li as b,ui as x}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./gradient-C4YDvKZV.js";var S,C,w,T,E;function D(){return(D=e((()=>{f(),d(),p(),y(),b(),i(),S={positive:()=>v.dataPositiveGradient,warning:()=>v.dataWarningGradient,info:()=>v.dataInfoGradient,negative:()=>v.dataNegativeGradient,default:()=>x.surfaceSolidCard},C={positive:x.textPositive,warning:x.textWarning,info:x.textInfo,negative:x.textNegative},w=a(m)`
  & .${h.container} {
    position: relative;
    overflow: hidden;
    padding-top: ${({$view:e})=>e?`76px`:`0`};
  }

  & .${h.container}::after {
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
`,E=a(u)`
  position: absolute;
  top: 16px;
  right: 16px;
`})))()}var O,k,A,j,M;function N(){return(N=e((()=>{s(),o(),f(),_(),O=t(n(),1),D(),k=r(),A=(0,O.forwardRef)(({content:e,view:t,icon:n,...r},i)=>{let{header:a,body:o,bodyMarginBlock:s,mainButton:u,secondaryButton:d,footer:f}=e??{},p=!!(u||d),h=s??(typeof o==`string`?g.x4:void 0),_=O.Children.map(n,e=>{if(O.isValidElement(e))return(0,O.cloneElement)(e,{size:`m`,color:t?C[t]:``})});return(0,k.jsxs)(w,{ref:i,$view:t,...r,children:[(0,k.jsxs)(m.Main,{children:[(0,k.jsx)(m.Header,{title:a,showServiceButtons:!(t&&n)}),(0,k.jsx)(m.Content,{$css:{marginBlock:h},children:o}),f??(p&&(0,k.jsx)(m.Footer,{rightBlock:(0,k.jsxs)(c,{mainAxisGap:g.x4,children:[d&&(0,k.jsx)(l,{view:`secondary`,size:`s`,...d}),u&&(0,k.jsx)(l,{view:`accent`,size:`s`,...u})]})}))]}),t&&n&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(E,{hasBackground:!1}),(0,k.jsx)(T,{children:_})]})]})}),j=m.Footer,M=Object.assign(A,{Footer:j}),M.displayName=`ModalDFConfirmation`})))()}export{j as n,N as r,M as t};