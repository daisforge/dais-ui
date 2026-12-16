import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-B-XZhjbA.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-CKJNr741.js";import{A as c,Rr as l,k as ee,zr as u}from"./@salutejs/sdds-finai-U-QjT7rt.js";import{GP as d,YB as te,hO as f,lQ as p,qB as m}from"./@salutejs/plasma-icons-CkPFWzZ0.js";import{n as h}from"./icons-DxP27NzB.js";import{_ as g,c as _,m as v,n as y,t as b}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as ne,t as re}from"./Typography-Dczt9O6C.js";import{i as ie,n as ae,r as oe,t as se}from"./new-year-1920-DwTMqqZr.js";var x;function S(){return(S=e((()=>{x={root:`pageAlert_root`,image:`pageAlert_image`,content:`pageAlert_content`,icon:`pageAlert_icon`,texts:`pageAlert_texts`,title:`pageAlert_title`,description:`pageAlert_description`,close:`pageAlert_close`}})))()}var C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{_(),h(),oe(),se(),s(),C=n(),w=`info`,T={info:o.surfaceTransparentInfo,positive:o.surfaceTransparentPositive,negative:o.surfaceTransparentNegative,warning:o.surfaceTransparentWarning},E={info:(0,C.jsx)(f,{size:`s`,color:o.textAccent}),positive:(0,C.jsx)(d,{size:`s`,color:o.textPositive}),negative:(0,C.jsx)(m,{size:`s`,color:o.textNegative}),warning:(0,C.jsx)(p,{size:`s`,color:o.textWarning})},D={info:`status`,positive:`status`,negative:`alert`,warning:`alert`,custom:`status`,newYear:`status`},O=`#D2EDFF`,k=`${g.xl}px`,A=[{media:`(min-width: 1600px)`,srcSet:`${ae} 2x`},{srcSet:`${ie} 2x`}],j=`48px`,M={duration:300,easing:`ease-in-out`}})))()}var P,F,I,L,R,ce;function z(){return(z=e((()=>{y(),P=t(),N(),F=typeof window>`u`?P.useEffect:P.useLayoutEffect,I=!1,L=()=>{if(!(I||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){I=!0;try{CSS.registerProperty({name:b,syntax:`<length>`,inherits:!0,initialValue:`0px`})}catch{}}},R=e=>typeof e.animate==`function`&&!(typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),ce=e=>{let[t,n]=(0,P.useState)(e!==!1),[r,i]=(0,P.useState)(!1),a=(0,P.useRef)(void 0),o=(0,P.useRef)(!1);return e&&!t&&n(!0),F(()=>{if(e===void 0)return;L();let{body:t}=document,r=e?j:`0px`,s=getComputedStyle(t).getPropertyValue(b).trim();a.current?.cancel(),a.current=void 0,t.style.setProperty(b,r);let c=!o.current;if(o.current=!0,c||!s||s===r||!R(t)){i(!1),e||n(!1);return}i(!0);let l=t.animate([{[b]:s},{[b]:r}],M);a.current=l,l.onfinish=()=>{a.current=void 0,i(!1),e||n(!1)}},[e]),F(()=>()=>{a.current?.cancel(),a.current=void 0,o.current&&(o.current=!1,document.body.style.removeProperty(b))},[]),{rendered:t,animating:r}}})))()}var B,V,H,U,W,G,K,q,J,Y,le;function X(){return(X=e((()=>{_(),y(),r(),S(),N(),B=()=>v.x12,V=()=>`linear-gradient(to right, transparent ${v.x32}, #000 ${v.x60}, #000 calc(100% - ${v.x60}), transparent calc(100% - ${v.x32}))`,H=a.div.attrs({className:x.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${B()} minmax(0, 1fr) ${B()}`:`minmax(0, 1fr)`};
  column-gap: ${()=>v.x6};
  align-items: center;
  width: 100%;
  min-height: ${()=>v.x24};
  padding: ${()=>`${v.x6} ${v.x16}`};

  ${({$view:e})=>e===`custom`?``:e===`newYear`?i`
        background: ${O};
      `:i`
      background: ${T[e]};
    `}

  /* Пока меняется opened, высоту задаёт анимируемая переменная на body:
     алерт и зависящий от неё контент страницы движутся вместе. */
  ${({$animating:e})=>e&&i`
      box-sizing: border-box;
      height: var(${`--global-page-alert-height`});
      min-height: 0;
      padding-block: 0;
    `}
`,U=a.div.attrs({className:x.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,W=a.picture`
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
        max-width: ${k};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${V()};
      }
    `}
`,G=a.div.attrs({className:x.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>v.x4};
  min-width: 0;
`,K=a.div.attrs({className:x.icon})`
  display: flex;
  flex-shrink: 0;
`,q=a.div.attrs({className:x.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>v.x6};
  min-width: 0;
`,J=a.div.attrs({className:x.title})`
  min-width: 0;
`,Y=a.div.attrs({className:x.description})`
  min-width: 0;
`,le=a.div.attrs({className:x.close})`
  display: flex;
  grid-column: 3;
`})))()}var ue,Z,Q,de,fe,pe,$;function me(){return(me=e((()=>{c(),u(),ne(),h(),s(),ue=t(),N(),z(),X(),Z=n(),Q=e=>e!=null&&e!==!1&&e!==``,de=(e,t)=>{let n=e.find(({media:e})=>!e)??e[e.length-1];return(0,Z.jsxs)(W,{$view:t,children:[e.filter(e=>e!==n).map(({media:e,srcSet:t})=>(0,Z.jsx)(`source`,{media:e,srcSet:t},`${e}|${t}`)),(0,Z.jsx)(`img`,{srcSet:n?.srcSet,alt:``})]})},fe=(e,t)=>{if(e===`newYear`)return A;if(e===`custom`)return t},pe=(e,t)=>typeof e==`string`?(0,Z.jsx)(l,{base:`div`,src:e,height:`100%`}):Array.isArray(e)?de(e,t):e,$=(0,ue.forwardRef)(({view:e=w,opened:t,title:n,description:r,onClose:i,image:a,imageClassName:s,...c},l)=>{let{rendered:u,animating:d}=ce(t),f=!!i,p=n??(e===`newYear`?`Команда FinAI поздравляет вас с Новым годом!`:void 0),m=fe(e,a),h=E[e],g=Array.isArray(m)?m.length>0:!!m;return u?(0,Z.jsxs)(H,{ref:l,role:D[e],$view:e,$hasClose:f,$animating:d,...c,children:[m&&g&&(0,Z.jsx)(U,{"aria-hidden":!0,className:s,children:pe(m,e)}),(0,Z.jsxs)(G,{$hasClose:f,children:[h&&(0,Z.jsx)(K,{children:h}),(0,Z.jsxs)(q,{children:[Q(p)&&(0,Z.jsx)(J,{children:(0,Z.jsx)(re,{variant:`BodyM`,bold:!0,color:o.textPrimary,tooltipText:p,children:p})}),Q(r)&&(0,Z.jsx)(Y,{children:(0,Z.jsx)(re,{variant:`BodyM`,color:o.textPrimary,tooltipText:r,children:r})})]})]}),i&&(0,Z.jsx)(le,{children:(0,Z.jsx)(ee,{size:`m`,view:`secondary`,"aria-label":`Закрыть`,onClick:i,children:(0,Z.jsx)(te,{size:`s`,color:`inherit`})})})]}):null}),$.displayName=`PageAlert`})))()}export{S as i,me as n,x as r,$ as t};