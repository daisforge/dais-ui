import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,i,n as a,o}from"./styled-components-Dy0VOU-L.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-CKJNr741.js";import{A as l,Rr as u,k as ee,zr as d}from"./@salutejs/sdds-finai-B2IKaSls.js";import{GP as f,YB as te,hO as p,lQ as m,qB as h}from"./@salutejs/plasma-icons-DWfA1DEt.js";import{n as g}from"./icons-hEQvgQwN.js";import{_,c as v,m as y,n as b,t as x}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{r as ne,t as S}from"./Typography-XWXiHicX.js";import{i as re,n as ie,r as ae,t as oe}from"./new-year-1920-XfhFJOJV.js";var C;function w(){return(w=e((()=>{C={root:`pageAlert_root`,image:`pageAlert_image`,snow:`pageAlert_snow`,content:`pageAlert_content`,icon:`pageAlert_icon`,texts:`pageAlert_texts`,title:`pageAlert_title`,description:`pageAlert_description`,close:`pageAlert_close`}})))()}var T,se,ce,le,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{v(),g(),ae(),oe(),c(),T=n(),se=`info`,ce={info:s.surfaceTransparentInfo,positive:s.surfaceTransparentPositive,negative:s.surfaceTransparentNegative,warning:s.surfaceTransparentWarning},le={info:(0,T.jsx)(p,{size:`s`,color:s.textAccent}),positive:(0,T.jsx)(f,{size:`s`,color:s.textPositive}),negative:(0,T.jsx)(h,{size:`s`,color:s.textNegative}),warning:(0,T.jsx)(m,{size:`s`,color:s.textWarning})},E={info:`status`,positive:`status`,negative:`alert`,warning:`alert`,custom:`status`,newYear:`status`},D=`#D2EDFF`,O={maxWidth:`min(320px, calc(100vw - 24px))`},k=`${_.xl}px`,A=[{media:`(min-width: 1600px)`,srcSet:`${ie} 2x`},{srcSet:`${re} 2x`}],j=48,M=`${j}px`,N={duration:300,easing:`ease-in-out`},P=[{width:96,flakes:[[12,8,1.5],[40,30,1.5],[66,14,1.5],[84,40,1.5],[28,44,1.5]],duration:8,sway:2,opacity:.7},{width:150,flakes:[[20,12,2.2],[70,36,2.2],[110,6,2.2],[135,26,2.2]],duration:6,sway:4,opacity:.85},{width:230,flakes:[[30,20,3],[120,40,3],[190,8,3]],duration:4.5,sway:6,opacity:1}]})))()}var I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{b(),I=t(),F(),L=typeof window>`u`?I.useEffect:I.useLayoutEffect,R=!1,z=()=>{if(!(R||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){R=!0;try{CSS.registerProperty({name:x,syntax:`<length>`,inherits:!0,initialValue:`0px`})}catch{}}},B=e=>typeof CSS<`u`&&typeof CSS.registerProperty==`function`&&typeof e.animate==`function`&&!(typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),V=e=>{let t=e.current;e.current=void 0,t?.cancel()},H=(e,t)=>{V(e),t.current&&(t.current=!1,document.documentElement.style.removeProperty(x))},U=e=>{let[t,n]=(0,I.useState)(e!==!1),[r,i]=(0,I.useState)(!1),a=(0,I.useRef)(void 0),o=(0,I.useRef)(!1);return e&&!t&&n(!0),L(()=>{if(e===void 0){H(a,o),i(!1);return}z();let t=document.documentElement,r=e?M:`0px`,s=getComputedStyle(t).getPropertyValue(x).trim();V(a),t.style.setProperty(x,r);let c=!o.current;if(o.current=!0,c||!s||s===r||!B(t)){i(!1),e||n(!1);return}i(!0);let l=t.animate([{[x]:s},{[x]:r}],N);a.current=l;let u=()=>{a.current===l&&(a.current=void 0,i(!1),e||n(!1))};l.onfinish=u,l.oncancel=u},[e]),L(()=>{if(e===void 0||typeof MutationObserver>`u`)return;let t=document.documentElement,n=e?M:`0px`,r=new MutationObserver(()=>{t.style.getPropertyValue(`--global-page-alert-height`)!==n&&t.style.setProperty(x,n)});return r.observe(t,{attributes:!0,attributeFilter:[`style`]}),()=>r.disconnect()},[e]),L(()=>()=>H(a,o),[]),{rendered:e===void 0||t,animating:r}}})))()}var G,K,q,J,Y,ue,de,fe,pe,me,he,ge,X,_e,ve;function ye(){return(ye=e((()=>{v(),b(),c(),r(),w(),F(),G=()=>y.x12,K=()=>`linear-gradient(to right, transparent ${y.x32}, #000 ${y.x60}, #000 calc(100% - ${y.x60}), transparent calc(100% - ${y.x32}))`,q=o.div.attrs({className:C.root})`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  /* Пустая колонка слева равна кнопке закрытия: контент центрирован по всей
     ширине алерта одинаково — с кнопкой и без неё. */
  grid-template-columns: ${({$hasClose:e})=>e?`${G()} minmax(0, 1fr) ${G()}`:`minmax(0, 1fr)`};
  column-gap: ${()=>y.x6};
  align-items: center;
  width: 100%;
  /* Высота по макету — 48px при любом шрифте браузера: она же значение
     --global-page-alert-height, и отступы страницы совпадают с алертом.
     Текст в одну строку, по вертикали его центрирует align-items. */
  height: ${M};
  /* С overflow: hidden flex-контейнер может ужать алерт ниже 48px, а отступ
     под него останется 48px. */
  flex-shrink: 0;
  padding-inline: ${()=>y.x16};

  ${({$view:e})=>e===`custom`?``:e===`newYear`?a`
        background: ${D};
      `:a`
      background: ${ce[e]};
    `}

  /* Пока меняется opened, высоту задаёт анимируемая переменная на html:
     алерт и зависящий от неё контент страницы движутся вместе. */
  ${({$animating:e})=>e&&a`
      height: var(${`--global-page-alert-height`});
    `}
`,J=o.div.attrs({className:C.image})`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
`,Y=o.div.attrs({className:C.snow})`
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  /* Снег растворяется у краёв так же, как иллюстрация, и не идёт под крестик. */
  mask-image: ${K()};
`,ue=({width:e,flakes:t})=>{let n=`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="48">${t.map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="${n}"/>`).join(``)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(n)}")`},de=e=>i`
  from {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(${e}px, ${24}px, 0);
  }
  to {
    transform: translate3d(0, ${48}px, 0);
  }
`,fe=o.div`
  position: absolute;
  top: -${48}px;
  right: 0;
  bottom: 0;
  left: 0;
  background: ${s.onDarkSurfaceSolidDefault};
  opacity: ${({$layer:e})=>e.opacity};
  mask-image: ${({$layer:e})=>ue(e)};
  mask-size: ${({$layer:e})=>`${e.width}px 48px`};
  /* Целое число проходов: последний кадр совпадает с базовым стилем, и
     снег останавливается без скачка. */
  animation: ${({$layer:e})=>a`
    ${de(e.sway)} ${e.duration}s linear
      ${Math.round(60/e.duration)}
  `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,pe=o.picture`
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
        max-width: ${k};
        margin-inline: auto;
        object-fit: none;
        mask-image: ${K()};
      }
    `}
`,me=o.div.attrs({className:C.content})`
  grid-column: ${({$hasClose:e})=>e?2:1};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${()=>y.x4};
  min-width: 0;
`,he=o.div.attrs({className:C.icon})`
  display: flex;
  flex-shrink: 0;
`,ge=o.div.attrs({className:C.texts})`
  /* Сетка, а не flex: когда тексты не помещаются, место делится между
     заголовком и описанием поровну, а кому хватает меньшего — отдаёт
     остаток соседу. Во flex длинное описание сжимало заголовок почти до
     нуля. */
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, max-content);
  align-items: center;
  gap: ${()=>y.x6};
  min-width: 0;
`,X=o.div.attrs({className:C.title})`
  min-width: 0;
`,_e=o.div.attrs({className:C.description})`
  min-width: 0;
`,ve=o.div.attrs({className:C.close})`
  display: flex;
  grid-column: 3;
`})))()}var be,Z,Q,xe,Se,Ce,$;function we(){return(we=e((()=>{l(),d(),ne(),g(),c(),be=t(),F(),W(),ye(),Z=n(),Q=e=>e!=null&&e!==!1&&e!==``,xe=(e,t)=>{let n=e.find(({media:e})=>!e)??e[e.length-1];return(0,Z.jsxs)(pe,{$view:t,children:[e.filter(e=>e!==n).map(({media:e,srcSet:t})=>(0,Z.jsx)(`source`,{media:e,srcSet:t},`${e}|${t}`)),(0,Z.jsx)(`img`,{srcSet:n?.srcSet,alt:``})]})},Se=(e,t)=>{if(e===`newYear`)return A;if(e===`custom`)return t},Ce=(e,t)=>typeof e==`string`?(0,Z.jsx)(u,{base:`div`,src:e,height:`100%`}):Array.isArray(e)?xe(e,t):e,$=(0,be.forwardRef)(({view:e=se,opened:t,title:n,description:r,onClose:i,image:a,imageClassName:o,snow:c=!0,...l},u)=>{let{rendered:d,animating:f}=U(t),p=!!i,m=e=>{t!==!1&&i?.(e)},h=n??(e===`newYear`?`Команда FinAI поздравляет вас с Новым годом!`:void 0),g=Se(e,a),_=le[e],v=Array.isArray(g)?g.length>0:!!g;return d?(0,Z.jsxs)(q,{ref:u,role:E[e],$view:e,$hasClose:p,$animating:f,...l,children:[g&&v&&(0,Z.jsx)(J,{"aria-hidden":!0,className:o,children:Ce(g,e)}),c&&e===`newYear`&&(0,Z.jsx)(Y,{"aria-hidden":!0,children:P.map(e=>(0,Z.jsx)(fe,{$layer:e},e.width))}),(0,Z.jsxs)(me,{$hasClose:p,children:[_&&(0,Z.jsx)(he,{children:_}),(0,Z.jsxs)(ge,{children:[Q(h)&&(0,Z.jsx)(X,{children:(0,Z.jsx)(S,{variant:`BodyM`,bold:!0,color:s.textPrimary,tooltipText:h,tooltipProps:O,children:h})}),Q(r)&&(0,Z.jsx)(_e,{children:(0,Z.jsx)(S,{variant:`BodyM`,color:s.textPrimary,tooltipText:r,tooltipProps:O,children:r})})]})]}),i&&(0,Z.jsx)(ve,{children:(0,Z.jsx)(ee,{size:`m`,view:`secondary`,"aria-label":`Закрыть`,onClick:m,children:(0,Z.jsx)(te,{size:`s`,color:`inherit`})})})]}):null}),$.displayName=`PageAlert`})))()}export{w as i,we as n,C as r,$ as t};