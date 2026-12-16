import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,i,n as a,o}from"./styled-components-B-XZhjbA.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-CKJNr741.js";import{A as l,Rr as u,k as ee,zr as d}from"./@salutejs/sdds-finai-U-QjT7rt.js";import{GP as f,YB as te,hO as p,lQ as m,qB as h}from"./@salutejs/plasma-icons-CkPFWzZ0.js";import{n as g}from"./icons-DxP27NzB.js";import{_,c as v,m as y,n as b,t as x}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{n as ne,t as re}from"./Typography-Dczt9O6C.js";import{i as ie,n as ae,r as oe,t as se}from"./new-year-1920-DwTMqqZr.js";var S;function C(){return(C=e((()=>{S={root:`pageAlert_root`,image:`pageAlert_image`,snow:`pageAlert_snow`,content:`pageAlert_content`,icon:`pageAlert_icon`,texts:`pageAlert_texts`,title:`pageAlert_title`,description:`pageAlert_description`,close:`pageAlert_close`}})))()}var w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{v(),g(),oe(),se(),c(),w=n(),T=`info`,E={info:s.surfaceTransparentInfo,positive:s.surfaceTransparentPositive,negative:s.surfaceTransparentNegative,warning:s.surfaceTransparentWarning},D={info:(0,w.jsx)(p,{size:`s`,color:s.textAccent}),positive:(0,w.jsx)(f,{size:`s`,color:s.textPositive}),negative:(0,w.jsx)(h,{size:`s`,color:s.textNegative}),warning:(0,w.jsx)(m,{size:`s`,color:s.textWarning})},O={info:`status`,positive:`status`,negative:`alert`,warning:`alert`,custom:`status`,newYear:`status`},k=`#D2EDFF`,A=`${_.xl}px`,j=[{media:`(min-width: 1600px)`,srcSet:`${ae} 2x`},{srcSet:`${ie} 2x`}],M=48,N=`${M}px`,P={duration:300,easing:`ease-in-out`},F=[{width:96,flakes:[[12,8,1.5],[40,30,1.5],[66,14,1.5],[84,40,1.5],[28,44,1.5]],duration:8,sway:2,opacity:.7},{width:150,flakes:[[20,12,2.2],[70,36,2.2],[110,6,2.2],[135,26,2.2]],duration:6,sway:4,opacity:.85},{width:230,flakes:[[30,20,3],[120,40,3],[190,8,3]],duration:4.5,sway:6,opacity:1}]})))()}var L,R,z,B,ce,V;function H(){return(H=e((()=>{b(),L=t(),I(),R=typeof window>`u`?L.useEffect:L.useLayoutEffect,z=!1,B=()=>{if(!(z||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){z=!0;try{CSS.registerProperty({name:x,syntax:`<length>`,inherits:!0,initialValue:`0px`})}catch{}}},ce=e=>typeof e.animate==`function`&&!(typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),V=e=>{let[t,n]=(0,L.useState)(e!==!1),[r,i]=(0,L.useState)(!1),a=(0,L.useRef)(void 0),o=(0,L.useRef)(!1);return e&&!t&&n(!0),R(()=>{if(e===void 0)return;B();let{body:t}=document,r=e?N:`0px`,s=getComputedStyle(t).getPropertyValue(x).trim();a.current?.cancel(),a.current=void 0,t.style.setProperty(x,r);let c=!o.current;if(o.current=!0,c||!s||s===r||!ce(t)){i(!1),e||n(!1);return}i(!0);let l=t.animate([{[x]:s},{[x]:r}],P);a.current=l,l.onfinish=()=>{a.current=void 0,i(!1),e||n(!1)}},[e]),R(()=>()=>{a.current?.cancel(),a.current=void 0,o.current&&(o.current=!1,document.body.style.removeProperty(x))},[]),{rendered:t,animating:r}}})))()}var U,W,G,K,q,J,le,ue,de,fe,pe,me,he,ge,_e;function Y(){return(Y=e((()=>{v(),b(),c(),r(),C(),I(),U=()=>y.x12,W=()=>`linear-gradient(to right, transparent ${y.x32}, #000 ${y.x60}, #000 calc(100% - ${y.x60}), transparent calc(100% - ${y.x32}))`,G=o.div.attrs({className:S.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${U()} minmax(0, 1fr) ${U()}`:`minmax(0, 1fr)`};
  column-gap: ${()=>y.x6};
  align-items: center;
  width: 100%;
  min-height: ${()=>y.x24};
  padding: ${()=>`${y.x6} ${y.x16}`};

  ${({$view:e})=>e===`custom`?``:e===`newYear`?a`
        background: ${k};
      `:a`
      background: ${E[e]};
    `}

  /* Пока меняется opened, высоту задаёт анимируемая переменная на body:
     алерт и зависящий от неё контент страницы движутся вместе. */
  ${({$animating:e})=>e&&a`
      box-sizing: border-box;
      height: var(${`--global-page-alert-height`});
      min-height: 0;
      padding-block: 0;
    `}
`,K=o.div.attrs({className:S.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,q=o.div.attrs({className:S.snow})`
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  /* Снег растворяется у краёв так же, как иллюстрация, и не идёт под крестик. */
  mask-image: ${W()};
`,J=({width:e,flakes:t})=>{let n=`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="48">${t.map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="${n}"/>`).join(``)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(n)}")`},le=e=>i`
  from {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(${e}px, ${24}px, 0);
  }
  to {
    transform: translate3d(0, ${48}px, 0);
  }
`,ue=o.div`
  position: absolute;
  top: -${48}px;
  right: 0;
  bottom: 0;
  left: 0;
  background: ${s.onDarkSurfaceSolidDefault};
  opacity: ${({$layer:e})=>e.opacity};
  mask-image: ${({$layer:e})=>J(e)};
  mask-size: ${({$layer:e})=>`${e.width}px 48px`};
  /* Целое число проходов: последний кадр совпадает с базовым стилем, и
     снег останавливается без скачка. */
  animation: ${({$layer:e})=>a`
    ${le(e.sway)} ${e.duration}s linear
      ${Math.round(60/e.duration)}
  `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,de=o.picture`
  display: block;
  height: 100%;

  & > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Иллюстрация в своём размере в сетке PageLayout: дальше — заливка. */
  ${({$view:e})=>e===`newYear`&&a`
      & > img {
        max-width: ${A};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${W()};
      }
    `}
`,fe=o.div.attrs({className:S.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>y.x4};
  min-width: 0;
`,pe=o.div.attrs({className:S.icon})`
  display: flex;
  flex-shrink: 0;
`,me=o.div.attrs({className:S.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>y.x6};
  min-width: 0;
`,he=o.div.attrs({className:S.title})`
  min-width: 0;
`,ge=o.div.attrs({className:S.description})`
  min-width: 0;
`,_e=o.div.attrs({className:S.close})`
  display: flex;
  grid-column: 3;
`})))()}var ve,X,Z,ye,be,xe,Q;function $(){return($=e((()=>{l(),d(),ne(),g(),c(),ve=t(),I(),H(),Y(),X=n(),Z=e=>e!=null&&e!==!1&&e!==``,ye=(e,t)=>{let n=e.find(({media:e})=>!e)??e[e.length-1];return(0,X.jsxs)(de,{$view:t,children:[e.filter(e=>e!==n).map(({media:e,srcSet:t})=>(0,X.jsx)(`source`,{media:e,srcSet:t},`${e}|${t}`)),(0,X.jsx)(`img`,{srcSet:n?.srcSet,alt:``})]})},be=(e,t)=>{if(e===`newYear`)return j;if(e===`custom`)return t},xe=(e,t)=>typeof e==`string`?(0,X.jsx)(u,{base:`div`,src:e,height:`100%`}):Array.isArray(e)?ye(e,t):e,Q=(0,ve.forwardRef)(({view:e=T,opened:t,title:n,description:r,onClose:i,image:a,imageClassName:o,snow:c=!0,...l},u)=>{let{rendered:d,animating:f}=V(t),p=!!i,m=n??(e===`newYear`?`Команда FinAI поздравляет вас с Новым годом!`:void 0),h=be(e,a),g=D[e],_=Array.isArray(h)?h.length>0:!!h;return d?(0,X.jsxs)(G,{ref:u,role:O[e],$view:e,$hasClose:p,$animating:f,...l,children:[h&&_&&(0,X.jsx)(K,{"aria-hidden":!0,className:o,children:xe(h,e)}),c&&e===`newYear`&&(0,X.jsx)(q,{"aria-hidden":!0,children:F.map(e=>(0,X.jsx)(ue,{$layer:e},e.width))}),(0,X.jsxs)(fe,{$hasClose:p,children:[g&&(0,X.jsx)(pe,{children:g}),(0,X.jsxs)(me,{children:[Z(m)&&(0,X.jsx)(he,{children:(0,X.jsx)(re,{variant:`BodyM`,bold:!0,color:s.textPrimary,tooltipText:m,children:m})}),Z(r)&&(0,X.jsx)(ge,{children:(0,X.jsx)(re,{variant:`BodyM`,color:s.textPrimary,tooltipText:r,children:r})})]})]}),i&&(0,X.jsx)(_e,{children:(0,X.jsx)(ee,{size:`m`,view:`secondary`,"aria-label":`Закрыть`,onClick:i,children:(0,X.jsx)(te,{size:`s`,color:`inherit`})})})]}):null}),Q.displayName=`PageAlert`})))()}export{C as i,$ as n,S as r,Q as t};