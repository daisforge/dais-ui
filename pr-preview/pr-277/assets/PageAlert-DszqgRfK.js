import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,i,n as a,o}from"./styled-components-Ld94tcEN.js";import{ci as s,si as c,vi as l,yi as u}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{GP as d,YB as ee,hO as f,lQ as p,qB as te}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as m}from"./icons-CTBMd2U2.js";import{_ as h,c as g,m as _,n as ne,t as v}from"./constants-k-vhEGuj.js";import{di as y,ui as b}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{r as re,t as x}from"./Typography-Dr_zPwpR.js";import{i as ie,n as ae,r as oe,t as se}from"./new-year-1920-BzDiPzG8.js";var S;function C(){return(C=e((()=>{S={root:`pageAlert_root`,image:`pageAlert_image`,snow:`pageAlert_snow`,content:`pageAlert_content`,icon:`pageAlert_icon`,texts:`pageAlert_texts`,title:`pageAlert_title`,description:`pageAlert_description`,close:`pageAlert_close`}})))()}var w,ce,le,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{g(),m(),oe(),se(),y(),w=n(),ce=`info`,le={info:b.surfaceTransparentInfo,positive:b.surfaceTransparentPositive,negative:b.surfaceTransparentNegative,warning:b.surfaceTransparentWarning},T={info:(0,w.jsx)(f,{size:`s`,color:b.textAccent}),positive:(0,w.jsx)(d,{size:`s`,color:b.textPositive}),negative:(0,w.jsx)(te,{size:`s`,color:b.textNegative}),warning:(0,w.jsx)(p,{size:`s`,color:b.textWarning})},E={info:`status`,positive:`status`,negative:`alert`,warning:`alert`,custom:`status`,newYear:`status`},D=`#D2EDFF`,O=`${h.xl}px`,k=[{media:`(min-width: 1600px)`,srcSet:`${ae} 2x`},{srcSet:`${ie} 2x`}],A=48,j=`${A}px`,M={duration:300,easing:`ease-in-out`},N=[{width:96,flakes:[[12,8,1.5],[40,30,1.5],[66,14,1.5],[84,40,1.5],[28,44,1.5]],duration:8,sway:2,opacity:.7},{width:150,flakes:[[20,12,2.2],[70,36,2.2],[110,6,2.2],[135,26,2.2]],duration:6,sway:4,opacity:.85},{width:230,flakes:[[30,20,3],[120,40,3],[190,8,3]],duration:4.5,sway:6,opacity:1}]})))()}var F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{ne(),F=t(),P(),I=typeof window>`u`?F.useEffect:F.useLayoutEffect,L=!1,R=()=>{if(!(L||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){L=!0;try{CSS.registerProperty({name:v,syntax:`<length>`,inherits:!0,initialValue:`0px`})}catch{}}},z=e=>typeof CSS<`u`&&typeof CSS.registerProperty==`function`&&typeof e.animate==`function`&&!(typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),B=e=>{let t=e.current;e.current=void 0,t?.cancel()},V=(e,t)=>{B(e),t.current&&(t.current=!1,document.body.style.removeProperty(v))},H=e=>{let[t,n]=(0,F.useState)(e!==!1),[r,i]=(0,F.useState)(!1),a=(0,F.useRef)(void 0),o=(0,F.useRef)(!1);return e&&!t&&n(!0),I(()=>{if(e===void 0){V(a,o),i(!1);return}R();let{body:t}=document,r=e?j:`0px`,s=getComputedStyle(t).getPropertyValue(v).trim();B(a),t.style.setProperty(v,r);let c=!o.current;if(o.current=!0,c||!s||s===r||!z(t)){i(!1),e||n(!1);return}i(!0);let l=t.animate([{[v]:s},{[v]:r}],M);a.current=l;let u=()=>{a.current===l&&(a.current=void 0,i(!1),e||n(!1))};l.onfinish=u,l.oncancel=u},[e]),I(()=>()=>V(a,o),[]),{rendered:e===void 0||t,animating:r}}})))()}var W,G,K,q,J,Y,ue,de,fe,pe,me,he,ge,X,_e;function ve(){return(ve=e((()=>{g(),ne(),y(),r(),C(),P(),W=()=>_.x12,G=()=>`linear-gradient(to right, transparent ${_.x32}, #000 ${_.x60}, #000 calc(100% - ${_.x60}), transparent calc(100% - ${_.x32}))`,K=o.div.attrs({className:S.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${W()} minmax(0, 1fr) ${W()}`:`minmax(0, 1fr)`};
  column-gap: ${()=>_.x6};
  align-items: center;
  width: 100%;
  /* Высота по макету — 48px при любом шрифте браузера: она же значение
     --global-page-alert-height, и отступы страницы совпадают с алертом.
     Текст в одну строку, по вертикали его центрирует align-items. */
  height: ${j};
  /* С overflow: hidden flex-контейнер может ужать алерт ниже 48px, а отступ
     под него останется 48px. */
  flex-shrink: 0;
  padding-inline: ${()=>_.x16};

  ${({$view:e})=>e===`custom`?``:e===`newYear`?a`
        background: ${D};
      `:a`
      background: ${le[e]};
    `}

  /* Пока меняется opened, высоту задаёт анимируемая переменная на body:
     алерт и зависящий от неё контент страницы движутся вместе. */
  ${({$animating:e})=>e&&a`
      height: var(${`--global-page-alert-height`});
    `}
`,q=o.div.attrs({className:S.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,J=o.div.attrs({className:S.snow})`
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  /* Снег растворяется у краёв так же, как иллюстрация, и не идёт под крестик. */
  mask-image: ${G()};
`,Y=({width:e,flakes:t})=>{let n=`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="48">${t.map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="${n}"/>`).join(``)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(n)}")`},ue=e=>i`
  from {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(${e}px, ${24}px, 0);
  }
  to {
    transform: translate3d(0, ${48}px, 0);
  }
`,de=o.div`
  position: absolute;
  top: -${48}px;
  right: 0;
  bottom: 0;
  left: 0;
  background: ${b.onDarkSurfaceSolidDefault};
  opacity: ${({$layer:e})=>e.opacity};
  mask-image: ${({$layer:e})=>Y(e)};
  mask-size: ${({$layer:e})=>`${e.width}px 48px`};
  /* Целое число проходов: последний кадр совпадает с базовым стилем, и
     снег останавливается без скачка. */
  animation: ${({$layer:e})=>a`
    ${ue(e.sway)} ${e.duration}s linear
      ${Math.round(60/e.duration)}
  `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fe=o.picture`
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
        max-width: ${O};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${G()};
      }
    `}
`,pe=o.div.attrs({className:S.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>_.x4};
  min-width: 0;
`,me=o.div.attrs({className:S.icon})`
  display: flex;
  flex-shrink: 0;
`,he=o.div.attrs({className:S.texts})`
  display: flex;
  align-items: center;
  gap: ${()=>_.x6};
  min-width: 0;
`,ge=o.div.attrs({className:S.title})`
  min-width: 0;
`,X=o.div.attrs({className:S.description})`
  min-width: 0;
`,_e=o.div.attrs({className:S.close})`
  display: flex;
  grid-column: 3;
`})))()}var ye,Z,Q,be,xe,Se,$;function Ce(){return(Ce=e((()=>{u(),s(),re(),m(),y(),ye=t(),P(),U(),ve(),Z=n(),Q=e=>e!=null&&e!==!1&&e!==``,be=(e,t)=>{let n=e.find(({media:e})=>!e)??e[e.length-1];return(0,Z.jsxs)(fe,{$view:t,children:[e.filter(e=>e!==n).map(({media:e,srcSet:t})=>(0,Z.jsx)(`source`,{media:e,srcSet:t},`${e}|${t}`)),(0,Z.jsx)(`img`,{srcSet:n?.srcSet,alt:``})]})},xe=(e,t)=>{if(e===`newYear`)return k;if(e===`custom`)return t},Se=(e,t)=>typeof e==`string`?(0,Z.jsx)(c,{base:`div`,src:e,height:`100%`}):Array.isArray(e)?be(e,t):e,$=(0,ye.forwardRef)(({view:e=ce,opened:t,title:n,description:r,onClose:i,image:a,imageClassName:o,snow:s=!0,...c},u)=>{let{rendered:d,animating:f}=H(t),p=!!i,te=e=>{t!==!1&&i?.(e)},m=n??(e===`newYear`?`Команда FinAI поздравляет вас с Новым годом!`:void 0),h=xe(e,a),g=T[e],_=Array.isArray(h)?h.length>0:!!h;return d?(0,Z.jsxs)(K,{ref:u,role:E[e],$view:e,$hasClose:p,$animating:f,...c,children:[h&&_&&(0,Z.jsx)(q,{"aria-hidden":!0,className:o,children:Se(h,e)}),s&&e===`newYear`&&(0,Z.jsx)(J,{"aria-hidden":!0,children:N.map(e=>(0,Z.jsx)(de,{$layer:e},e.width))}),(0,Z.jsxs)(pe,{$hasClose:p,children:[g&&(0,Z.jsx)(me,{children:g}),(0,Z.jsxs)(he,{children:[Q(m)&&(0,Z.jsx)(ge,{children:(0,Z.jsx)(x,{variant:`BodyM`,bold:!0,color:b.textPrimary,tooltipText:m,children:m})}),Q(r)&&(0,Z.jsx)(X,{children:(0,Z.jsx)(x,{variant:`BodyM`,color:b.textPrimary,tooltipText:r,children:r})})]})]}),i&&(0,Z.jsx)(_e,{children:(0,Z.jsx)(l,{size:`m`,view:`secondary`,"aria-label":`Закрыть`,onClick:te,children:(0,Z.jsx)(ee,{size:`s`,color:`inherit`})})})]}):null}),$.displayName=`PageAlert`})))()}export{C as i,Ce as n,S as r,$ as t};