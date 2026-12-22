import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,i,n as a,o}from"./styled-components-DCxvu26T.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-CKJNr741.js";import{A as l,Rr as u,k as ee,zr as d}from"./@salutejs/sdds-finai-Ba3_Iuwe.js";import{GP as te,YB as ne,hO as f,lQ as p,qB as m}from"./@salutejs/plasma-icons-BPfewaoI.js";import{n as h}from"./icons-BmgKhQpa.js";import{_ as g,c as _,m as v,n as y,t as b}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{r as re,t as x}from"./Typography-CrLAJ7ec.js";import{a as ie,i as ae,n as oe,o as se,r as ce,t as le}from"./new-year-2560-B4DxbAt0.js";var S;function C(){return(C=e((()=>{S={root:`pageAlert_root`,image:`pageAlert_image`,snow:`pageAlert_snow`,content:`pageAlert_content`,icon:`pageAlert_icon`,texts:`pageAlert_texts`,title:`pageAlert_title`,description:`pageAlert_description`,close:`pageAlert_close`}})))()}var w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{_(),h(),ie(),ce(),le(),c(),w=n(),T=`info`,E={info:s.surfaceTransparentInfo,positive:s.surfaceTransparentPositive,negative:s.surfaceTransparentNegative,warning:s.surfaceTransparentWarning},D={info:(0,w.jsx)(f,{size:`s`,color:s.textAccent}),positive:(0,w.jsx)(te,{size:`s`,color:s.textPositive}),negative:(0,w.jsx)(m,{size:`s`,color:s.textNegative}),warning:(0,w.jsx)(p,{size:`s`,color:s.textWarning})},O={info:`status`,positive:`status`,negative:`alert`,warning:`alert`,custom:`status`,newYear:`status`},k=`#D2EDFF`,A=`${g.xxl}px`,j=[{media:`(min-width: 2240px)`,srcSet:`${oe} 2x`},{media:`(min-width: 1600px)`,srcSet:`${ae} 2x`},{srcSet:`${se} 2x`}],M=48,N=`${M}px`,P={duration:300,easing:`ease-in-out`},F=[{width:96,flakes:[[12,8,1.5],[40,30,1.5],[66,14,1.5],[84,40,1.5],[28,44,1.5]],duration:8,sway:2,opacity:.7},{width:150,flakes:[[20,12,2.2],[70,36,2.2],[110,6,2.2],[135,26,2.2]],duration:6,sway:4,opacity:.85},{width:230,flakes:[[30,20,3],[120,40,3],[190,8,3]],duration:4.5,sway:6,opacity:1}]})))()}var L,R,z,B,V,H,U,ue;function W(){return(W=e((()=>{y(),L=t(),I(),R=typeof window>`u`?L.useEffect:L.useLayoutEffect,z=!1,B=()=>{if(!(z||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){z=!0;try{CSS.registerProperty({name:b,syntax:`<length>`,inherits:!0,initialValue:`0px`})}catch{}}},V=e=>typeof CSS<`u`&&typeof CSS.registerProperty==`function`&&typeof e.animate==`function`&&!(typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),H=e=>{let t=e.current;e.current=void 0,t?.cancel()},U=(e,t)=>{H(e),t.current&&(t.current=!1,document.body.style.removeProperty(b))},ue=e=>{let[t,n]=(0,L.useState)(e!==!1),[r,i]=(0,L.useState)(!1),a=(0,L.useRef)(void 0),o=(0,L.useRef)(!1);return e&&!t&&n(!0),R(()=>{if(e===void 0){U(a,o),i(!1);return}B();let{body:t}=document,r=e?N:`0px`,s=getComputedStyle(t).getPropertyValue(b).trim();H(a),t.style.setProperty(b,r);let c=!o.current;if(o.current=!0,c||!s||s===r||!V(t)){i(!1),e||n(!1);return}i(!0);let l=t.animate([{[b]:s},{[b]:r}],P);a.current=l;let u=()=>{a.current===l&&(a.current=void 0,i(!1),e||n(!1))};l.onfinish=u,l.oncancel=u},[e]),R(()=>()=>U(a,o),[]),{rendered:e===void 0||t,animating:r}}})))()}var G,K,q,J,Y,de,fe,pe,me,he,ge,_e,ve,ye,be;function xe(){return(xe=e((()=>{_(),y(),c(),r(),C(),I(),G=()=>v.x12,K=()=>`linear-gradient(to right, transparent ${v.x32}, #000 ${v.x60}, #000 calc(100% - ${v.x60}), transparent calc(100% - ${v.x32}))`,q=o.div.attrs({className:S.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${G()} minmax(0, 1fr) ${G()}`:`minmax(0, 1fr)`};
  column-gap: ${()=>v.x6};
  align-items: center;
  width: 100%;
  /* Высота по макету — 48px при любом шрифте браузера: она же значение
     --global-page-alert-height, и отступы страницы совпадают с алертом.
     Текст в одну строку, по вертикали его центрирует align-items. */
  height: ${N};
  /* С overflow: hidden flex-контейнер может ужать алерт ниже 48px, а отступ
     под него останется 48px. */
  flex-shrink: 0;
  padding-inline: ${()=>v.x16};

  ${({$view:e})=>e===`custom`?``:e===`newYear`?a`
        background: ${k};
      `:a`
      background: ${E[e]};
    `}

  /* Пока меняется opened, высоту задаёт анимируемая переменная на body:
     алерт и зависящий от неё контент страницы движутся вместе. */
  ${({$animating:e})=>e&&a`
      height: var(${`--global-page-alert-height`});
    `}
`,J=o.div.attrs({className:S.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,Y=o.div.attrs({className:S.snow})`
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  /* Снег растворяется у краёв так же, как иллюстрация, и не идёт под крестик. */
  mask-image: ${K()};
`,de=({width:e,flakes:t})=>{let n=`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="48">${t.map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="${n}"/>`).join(``)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(n)}")`},fe=e=>i`
  from {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(${e}px, ${24}px, 0);
  }
  to {
    transform: translate3d(0, ${48}px, 0);
  }
`,pe=o.div`
  position: absolute;
  top: -${48}px;
  right: 0;
  bottom: 0;
  left: 0;
  background: ${s.onDarkSurfaceSolidDefault};
  opacity: ${({$layer:e})=>e.opacity};
  mask-image: ${({$layer:e})=>de(e)};
  mask-size: ${({$layer:e})=>`${e.width}px 48px`};
  /* Целое число проходов: последний кадр совпадает с базовым стилем, и
     снег останавливается без скачка. */
  animation: ${({$layer:e})=>a`
    ${fe(e.sway)} ${e.duration}s linear
      ${Math.round(60/e.duration)}
  `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,me=o.picture`
  display: block;
  height: 100%;

  & > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Сохраняем размер иллюстрации, свободное место по бокам занимает заливка. */
  ${({$view:e})=>e===`newYear`&&a`
      & > img {
        max-width: ${A};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${K()};
      }
    `}
`,he=o.div.attrs({className:S.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>v.x4};
  min-width: 0;
`,ge=o.div.attrs({className:S.icon})`
  display: flex;
  flex-shrink: 0;
`,_e=o.div.attrs({className:S.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>v.x6};
  min-width: 0;
`,ve=o.div.attrs({className:S.title})`
  min-width: 0;
`,ye=o.div.attrs({className:S.description})`
  min-width: 0;
`,be=o.div.attrs({className:S.close})`
  display: flex;
  grid-column: 3;
`})))()}var Se,X,Z,Ce,we,Q,$;function Te(){return(Te=e((()=>{l(),d(),re(),h(),c(),Se=t(),I(),W(),xe(),X=n(),Z=e=>e!=null&&e!==!1&&e!==``,Ce=(e,t)=>{let n=e.find(({media:e})=>!e)??e[e.length-1];return(0,X.jsxs)(me,{$view:t,children:[e.filter(e=>e!==n).map(({media:e,srcSet:t})=>(0,X.jsx)(`source`,{media:e,srcSet:t},`${e}|${t}`)),(0,X.jsx)(`img`,{srcSet:n?.srcSet,alt:``})]})},we=(e,t)=>{if(e===`newYear`)return j;if(e===`custom`)return t},Q=(e,t)=>typeof e==`string`?(0,X.jsx)(u,{base:`div`,src:e,height:`100%`}):Array.isArray(e)?Ce(e,t):e,$=(0,Se.forwardRef)(({view:e=T,opened:t,title:n,description:r,onClose:i,image:a,imageClassName:o,snow:c=!0,...l},u)=>{let{rendered:d,animating:te}=ue(t),f=!!i,p=e=>{t!==!1&&i?.(e)},m=n??(e===`newYear`?`Команда FinAI поздравляет вас с Новым годом!`:void 0),h=we(e,a),g=D[e],_=Array.isArray(h)?h.length>0:!!h;return d?(0,X.jsxs)(q,{ref:u,role:O[e],$view:e,$hasClose:f,$animating:te,...l,children:[h&&_&&(0,X.jsx)(J,{"aria-hidden":!0,className:o,children:Q(h,e)}),c&&e===`newYear`&&(0,X.jsx)(Y,{"aria-hidden":!0,children:F.map(e=>(0,X.jsx)(pe,{$layer:e},e.width))}),(0,X.jsxs)(he,{$hasClose:f,children:[g&&(0,X.jsx)(ge,{children:g}),(0,X.jsxs)(_e,{children:[Z(m)&&(0,X.jsx)(ve,{children:(0,X.jsx)(x,{variant:`BodyM`,bold:!0,color:s.textPrimary,tooltipText:m,children:m})}),Z(r)&&(0,X.jsx)(ye,{children:(0,X.jsx)(x,{variant:`BodyM`,color:s.textPrimary,tooltipText:r,children:r})})]})]}),i&&(0,X.jsx)(be,{children:(0,X.jsx)(ee,{size:`m`,view:`secondary`,"aria-label":`Закрыть`,onClick:p,children:(0,X.jsx)(ne,{size:`s`,color:`inherit`})})})]}):null}),$.displayName=`PageAlert`})))()}export{C as i,Te as n,S as r,$ as t};