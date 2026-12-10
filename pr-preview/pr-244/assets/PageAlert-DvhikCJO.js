import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-CKLGds2-.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{_ as c,cn as l,ln as u,v as d}from"./@salutejs/sdds-finai-PdMQDohg.js";import{GP as f,YB as p,hO as m,lQ as h,qB as ee}from"./@salutejs/plasma-icons-BMyQK8AE.js";import{n as g}from"./icons-kGvE2K6A.js";import{f as _,h as v,o as y}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{n as te,t as b}from"./Typography-7tXoEddh.js";import{i as x,n as S,r as C,t as ne}from"./new-year-1920-DEFN6vm9.js";var w;function T(){return(T=e((()=>{w={root:`pageAlert_root`,image:`pageAlert_image`,content:`pageAlert_content`,icon:`pageAlert_icon`,texts:`pageAlert_texts`,title:`pageAlert_title`,description:`pageAlert_description`,close:`pageAlert_close`}})))()}var E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{y(),g(),C(),ne(),s(),E=n(),D=`info`,O={info:o.surfaceTransparentInfo,positive:o.surfaceTransparentPositive,negative:o.surfaceTransparentNegative,warning:o.surfaceTransparentWarning},k={info:(0,E.jsx)(m,{size:`s`,color:o.textAccent}),positive:(0,E.jsx)(f,{size:`s`,color:o.textPositive}),negative:(0,E.jsx)(ee,{size:`s`,color:o.textNegative}),warning:(0,E.jsx)(h,{size:`s`,color:o.textWarning})},A={info:`status`,positive:`status`,negative:`alert`,warning:`alert`,custom:`status`,newYear:`status`},j=`#D2EDFF`,M=`${v.xl}px`,N=[{media:`(min-width: 1600px)`,srcSet:`${S} 2x`},{srcSet:`${x} 2x`}]})))()}var F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{y(),r(),T(),P(),F=()=>_.x12,I=()=>`linear-gradient(to right, transparent ${_.x32}, #000 ${_.x60}, #000 calc(100% - ${_.x60}), transparent calc(100% - ${_.x32}))`,L=a.div.attrs({className:w.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${F()} minmax(0, 1fr) ${F()}`:`minmax(0, 1fr)`};
  column-gap: ${()=>_.x6};
  align-items: center;
  width: 100%;
  min-height: 3rem;
  padding: ${()=>`${_.x6} ${_.x16}`};

  ${({$view:e})=>e===`custom`?``:e===`newYear`?i`
        background: ${j};
      `:i`
      background: ${O[e]};
    `}
`,R=a.div.attrs({className:w.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,z=a.picture`
  display: block;
  height: 100%;

  & > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Иллюстрация в своём размере в сетке PageLayout: дальше — заливка. */
  ${({$view:e})=>e===`newYear`&&i`
      & > img {
        max-width: ${M};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${I()};
      }
    `}
`,B=a.div.attrs({className:w.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>_.x4};
  min-width: 0;
`,V=a.div.attrs({className:w.icon})`
  display: flex;
  flex-shrink: 0;
`,H=a.div.attrs({className:w.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>_.x6};
  min-width: 0;
`,U=a.div.attrs({className:w.title})`
  min-width: 0;
`,W=a.div.attrs({className:w.description})`
  min-width: 0;
`,G=a.div.attrs({className:w.close})`
  display: flex;
  grid-column: 3;
`})))()}var q,J,Y,X,Z,Q;function $(){return($=e((()=>{d(),u(),te(),g(),s(),q=t(),P(),K(),J=n(),Y=(e,t)=>{let n=e.find(({media:e})=>!e)??e[e.length-1];return(0,J.jsxs)(z,{$view:t,children:[e.filter(e=>e!==n).map(({media:e,srcSet:t})=>(0,J.jsx)(`source`,{media:e,srcSet:t},`${e}|${t}`)),(0,J.jsx)(`img`,{srcSet:n?.srcSet,alt:``})]})},X=(e,t)=>{if(e===`newYear`)return N;if(e===`custom`)return t},Z=(e,t)=>typeof e==`string`?(0,J.jsx)(l,{base:`div`,src:e,height:`100%`}):Array.isArray(e)?Y(e,t):e,Q=(0,q.forwardRef)(({view:e=D,title:t,description:n,onClose:r,image:i,imageClassName:a,...s},l)=>{let u=!!r,d=t??(e===`newYear`?`Команда FinAI поздравляет вас с Новым годом!`:void 0),f=X(e,i),m=k[e],h=Array.isArray(f)?f.length>0:!!f;return(0,J.jsxs)(L,{ref:l,role:A[e],$view:e,$hasClose:u,...s,children:[f&&h&&(0,J.jsx)(R,{"aria-hidden":!0,className:a,children:Z(f,e)}),(0,J.jsxs)(B,{$hasClose:u,children:[m&&(0,J.jsx)(V,{children:m}),(0,J.jsxs)(H,{children:[d&&(0,J.jsx)(U,{children:(0,J.jsx)(b,{variant:`BodyS`,bold:!0,color:o.textPrimary,tooltipText:d,children:d})}),n&&(0,J.jsx)(W,{children:(0,J.jsx)(b,{variant:`BodyS`,color:o.textPrimary,tooltipText:n,children:n})})]})]}),r&&(0,J.jsx)(G,{children:(0,J.jsx)(c,{size:`m`,view:`secondary`,"aria-label":`Закрыть`,onClick:r,children:(0,J.jsx)(p,{size:`s`,color:`inherit`})})})]})}),Q.displayName=`PageAlert`})))()}export{T as i,$ as n,w as r,Q as t};