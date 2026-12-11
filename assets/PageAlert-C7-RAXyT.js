import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-DZk6paOQ.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{_ as ee,cn as c,ln as l,v as u}from"./@salutejs/sdds-finai-B2M8t0QP.js";import{GP as d,YB as f,hO as p,lQ as m,qB as te}from"./@salutejs/plasma-icons-CJWi_6Z_.js";import{n as h}from"./icons-CbHCuGm3.js";import{f as g,h as _,o as v}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{n as y,t as b}from"./Typography-BeMacP3L.js";import{i as x,n as S,r as ne,t as re}from"./new-year-1920-hyOE7zem.js";var C;function w(){return(w=e((()=>{C={root:`pageAlert_root`,image:`pageAlert_image`,content:`pageAlert_content`,icon:`pageAlert_icon`,texts:`pageAlert_texts`,title:`pageAlert_title`,description:`pageAlert_description`,close:`pageAlert_close`}})))()}var T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{v(),h(),ne(),re(),s(),T=n(),E=`info`,D={info:o.surfaceTransparentInfo,positive:o.surfaceTransparentPositive,negative:o.surfaceTransparentNegative,warning:o.surfaceTransparentWarning},O={info:(0,T.jsx)(p,{size:`s`,color:o.textAccent}),positive:(0,T.jsx)(d,{size:`s`,color:o.textPositive}),negative:(0,T.jsx)(te,{size:`s`,color:o.textNegative}),warning:(0,T.jsx)(m,{size:`s`,color:o.textWarning})},k={info:`status`,positive:`status`,negative:`alert`,warning:`alert`,custom:`status`,newYear:`status`},A=`#D2EDFF`,j=`${_.xl}px`,M=[{media:`(min-width: 1600px)`,srcSet:`${S} 2x`},{srcSet:`${x} 2x`}]})))()}var P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{v(),r(),w(),N(),P=()=>g.x12,F=()=>`linear-gradient(to right, transparent ${g.x32}, #000 ${g.x60}, #000 calc(100% - ${g.x60}), transparent calc(100% - ${g.x32}))`,I=a.div.attrs({className:C.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${P()} minmax(0, 1fr) ${P()}`:`minmax(0, 1fr)`};
  column-gap: ${()=>g.x6};
  align-items: center;
  width: 100%;
  min-height: ${()=>g.x24};
  padding: ${()=>`${g.x6} ${g.x16}`};

  ${({$view:e})=>e===`custom`?``:e===`newYear`?i`
        background: ${A};
      `:i`
      background: ${D[e]};
    `}
`,L=a.div.attrs({className:C.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,R=a.picture`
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
        max-width: ${j};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${F()};
      }
    `}
`,z=a.div.attrs({className:C.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>g.x4};
  min-width: 0;
`,B=a.div.attrs({className:C.icon})`
  display: flex;
  flex-shrink: 0;
`,V=a.div.attrs({className:C.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>g.x6};
  min-width: 0;
`,H=a.div.attrs({className:C.title})`
  min-width: 0;
`,U=a.div.attrs({className:C.description})`
  min-width: 0;
`,W=a.div.attrs({className:C.close})`
  display: flex;
  grid-column: 3;
`})))()}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{u(),l(),y(),h(),s(),K=t(),N(),G(),q=n(),J=e=>e!=null&&e!==!1&&e!==``,Y=(e,t)=>{let n=e.find(({media:e})=>!e)??e[e.length-1];return(0,q.jsxs)(R,{$view:t,children:[e.filter(e=>e!==n).map(({media:e,srcSet:t})=>(0,q.jsx)(`source`,{media:e,srcSet:t},`${e}|${t}`)),(0,q.jsx)(`img`,{srcSet:n?.srcSet,alt:``})]})},X=(e,t)=>{if(e===`newYear`)return M;if(e===`custom`)return t},Z=(e,t)=>typeof e==`string`?(0,q.jsx)(c,{base:`div`,src:e,height:`100%`}):Array.isArray(e)?Y(e,t):e,Q=(0,K.forwardRef)(({view:e=E,title:t,description:n,onClose:r,image:i,imageClassName:a,...s},c)=>{let l=!!r,u=t??(e===`newYear`?`Команда FinAI поздравляет вас с Новым годом!`:void 0),d=X(e,i),p=O[e],m=Array.isArray(d)?d.length>0:!!d;return(0,q.jsxs)(I,{ref:c,role:k[e],$view:e,$hasClose:l,...s,children:[d&&m&&(0,q.jsx)(L,{"aria-hidden":!0,className:a,children:Z(d,e)}),(0,q.jsxs)(z,{$hasClose:l,children:[p&&(0,q.jsx)(B,{children:p}),(0,q.jsxs)(V,{children:[J(u)&&(0,q.jsx)(H,{children:(0,q.jsx)(b,{variant:`BodyS`,bold:!0,color:o.textPrimary,tooltipText:u,children:u})}),J(n)&&(0,q.jsx)(U,{children:(0,q.jsx)(b,{variant:`BodyS`,color:o.textPrimary,tooltipText:n,children:n})})]})]}),r&&(0,q.jsx)(W,{children:(0,q.jsx)(ee,{size:`m`,view:`secondary`,"aria-label":`Закрыть`,onClick:r,children:(0,q.jsx)(f,{size:`s`,color:`inherit`})})})]})}),Q.displayName=`PageAlert`})))()}export{w as i,$ as n,C as r,Q as t};