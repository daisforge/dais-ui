import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-BfWV8QfK.js";import{ci as o,si as s,vi as c,yi as l}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{GP as u,YB as d,hO as f,lQ as p,qB as m}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as h}from"./icons-Wyrb_c0k.js";import{f as g,h as ee,o as _}from"./constants-hzZtYMlZ.js";import{di as v,ui as y}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as te,t as b}from"./Typography-gGuun9fQ.js";import{i as x,n as S,r as ne,t as re}from"./new-year-1920-BzDiPzG8.js";var C;function w(){return(w=e((()=>{C={root:`pageAlert_root`,image:`pageAlert_image`,content:`pageAlert_content`,icon:`pageAlert_icon`,texts:`pageAlert_texts`,title:`pageAlert_title`,description:`pageAlert_description`,close:`pageAlert_close`}})))()}var T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{_(),h(),ne(),re(),v(),T=n(),E=`info`,D={info:y.surfaceTransparentInfo,positive:y.surfaceTransparentPositive,negative:y.surfaceTransparentNegative,warning:y.surfaceTransparentWarning},O={info:(0,T.jsx)(f,{size:`s`,color:y.textAccent}),positive:(0,T.jsx)(u,{size:`s`,color:y.textPositive}),negative:(0,T.jsx)(m,{size:`s`,color:y.textNegative}),warning:(0,T.jsx)(p,{size:`s`,color:y.textWarning})},k={info:`status`,positive:`status`,negative:`alert`,warning:`alert`,custom:`status`,newYear:`status`},A=`#D2EDFF`,j=`${ee.xl}px`,M=[{media:`(min-width: 1600px)`,srcSet:`${S} 2x`},{srcSet:`${x} 2x`}]})))()}var P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{_(),r(),w(),N(),P=()=>g.x12,F=()=>`linear-gradient(to right, transparent ${g.x32}, #000 ${g.x60}, #000 calc(100% - ${g.x60}), transparent calc(100% - ${g.x32}))`,I=a.div.attrs({className:C.root})`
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
`})))()}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{l(),o(),te(),h(),v(),K=t(),N(),G(),q=n(),J=e=>e!=null&&e!==!1&&e!==``,Y=(e,t)=>{let n=e.find(({media:e})=>!e)??e[e.length-1];return(0,q.jsxs)(R,{$view:t,children:[e.filter(e=>e!==n).map(({media:e,srcSet:t})=>(0,q.jsx)(`source`,{media:e,srcSet:t},`${e}|${t}`)),(0,q.jsx)(`img`,{srcSet:n?.srcSet,alt:``})]})},X=(e,t)=>{if(e===`newYear`)return M;if(e===`custom`)return t},Z=(e,t)=>typeof e==`string`?(0,q.jsx)(s,{base:`div`,src:e,height:`100%`}):Array.isArray(e)?Y(e,t):e,Q=(0,K.forwardRef)(({view:e=E,title:t,description:n,onClose:r,image:i,imageClassName:a,...o},s)=>{let l=!!r,u=t??(e===`newYear`?`Команда FinAI поздравляет вас с Новым годом!`:void 0),f=X(e,i),p=O[e],m=Array.isArray(f)?f.length>0:!!f;return(0,q.jsxs)(I,{ref:s,role:k[e],$view:e,$hasClose:l,...o,children:[f&&m&&(0,q.jsx)(L,{"aria-hidden":!0,className:a,children:Z(f,e)}),(0,q.jsxs)(z,{$hasClose:l,children:[p&&(0,q.jsx)(B,{children:p}),(0,q.jsxs)(V,{children:[J(u)&&(0,q.jsx)(H,{children:(0,q.jsx)(b,{variant:`BodyM`,bold:!0,color:y.textPrimary,tooltipText:u,children:u})}),J(n)&&(0,q.jsx)(U,{children:(0,q.jsx)(b,{variant:`BodyM`,color:y.textPrimary,tooltipText:n,children:n})})]})]}),r&&(0,q.jsx)(W,{children:(0,q.jsx)(c,{size:`m`,view:`secondary`,"aria-label":`Закрыть`,onClick:r,children:(0,q.jsx)(d,{size:`s`,color:`inherit`})})})]})}),Q.displayName=`PageAlert`})))()}export{w as i,$ as n,C as r,Q as t};