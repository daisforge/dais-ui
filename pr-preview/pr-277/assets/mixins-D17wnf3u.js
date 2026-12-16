import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{cs as n,ls as r,os as i,ss as a}from"./vendor-CD-QE7N3.js";import{a as o,i as s,n as c}from"./styled-components-BfWV8QfK.js";import{di as l,fi as u,pi as d,ui as f}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./spacing-DWL0eP9v.js";import"./color-C4YDvKZV.js";import{Gt as p,Wt as m,at as h,f as g}from"./utils-DkTLrY_M.js";var _,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{_=`linear-gradient(to top, rgb(19, 24, 27) 0%, rgba(19, 24, 27, 0) 100%)`,v=`linear-gradient(to top, rgb(6, 10, 12) 0%, rgba(6, 10, 12, 0) 100%)`,y=`linear-gradient(to top, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 100%)`,b=`linear-gradient(to top, rgb(242, 245, 248) 0%, rgba(242, 245, 248, 0) 100%)`,x=`scroll-gradient`,S=`--${x}-timeline`,C=`${x}-animation`,w=`--block-gradient-top`,T=`--block-gradient-left`,E=`--block-gradient-right`,D=`--block-gradient-bottom`,O={light:{white:y,gray:b},dark:{white:_,gray:v},highContrastLight:{white:y,gray:b}}})))()}var A,j;function M(){return(M=e((()=>{g(),k(),A=e=>{let t=h();return O[{light:`light`,dark:`dark`,highContrastLight:`highContrastLight`,highContrastDark:`dark`,betaCoreLight:`light`,betaCoreDark:`dark`}[t]][e]},j=e=>{if(e===void 0)return{top:0,left:0,right:0,bottom:0};if(typeof e==`number`)return{top:e,left:e,right:e,bottom:e};let{top:t,left:n,right:r,bottom:i,inline:a}=e;return{top:t??0,left:n??a??0,right:r??a??0,bottom:i??0}}})))()}var N,P,F,I;function L(){return(L=e((()=>{m(),o(),k(),M(),N=e=>{let{left:t,right:n,bottom:r,top:i}=j(e);return c`
    scroll-timeline: ${S} block;
    padding-top: ${i}px;
    padding-right: ${n}px;
    padding-bottom: ${r}px;
    padding-left: ${t}px;
  `},P=(e,t)=>{let{left:n,right:r,bottom:i}=j(e),a=A(t);return c`
    content: '';
    display: block;
    position: sticky;
    bottom: 0;
    height: ${100}px;
    pointer-events: none;
    background: ${()=>a};
    margin-top: -${100}px;
    opacity: 0;
    animation: ${C} linear both;
    animation-timeline: ${S};

    margin-left: calc(0px - var(${T}, ${n}px));
    margin-right: calc(0px - var(${E}, ${r}px));
    transform: translateY(var(${D}, ${i}px));
    width: calc(
      100% + var(${T}, ${n}px) +
        var(${E}, ${r}px)
    );
    will-change: transform;

    ${p.exact(0,1279)(`
      height: 60px;
      margin-top: -60px;
    `)}
  `},F=c`
  @keyframes ${C} {
    0%,
    85% {
      opacity: 1;
    }
    100% {
      opacity: 0;
    }
  }
`,I=e=>{let{variant:t=`white`,padding:n}=e;return c`
    ${N(n)}

    &::after {
      ${P(n,t)}
    }

    ${F}
  `}})))()}var R,z,B,V,H;function U(){return(U=e((()=>{d(),l(),o(),R={width:`10px`,height:`10px`,borderRadius:`calc(${u.borderRadiusXxs}/1)`,isThin:!0,theme:`light`},z=({thumbColor:e,thumbColorHover:t,trackColor:n,trackColorHover:r,theme:i=R.theme})=>{let a=e??(i===`light`?f.surfaceSolidTertiary:f.onDarkSurfaceSolidTertiary),o=n??`transparent`;return{thumb:a,thumbHover:t??(i===`light`?f.surfaceSolidTertiaryHover:f.onDarkSurfaceSolidTertiaryHover),track:o,trackHover:r??o}},B=({width:e=R.width,height:t=R.height,borderRadius:n=R.borderRadius,isThin:r=R.isThin,thumb:i,thumbHover:a,track:o,trackHover:s})=>c`
  /* Только для Firefox */
  @supports (scrollbar-width: thin) and (not selector(::-webkit-scrollbar)) {
    scrollbar-width: ${r?`thin`:`auto`};
    scrollbar-color: ${i} ${o};
  }

  /* Для WebKit (Chrome, Safari, Edge). &[class] усиливает специфичность */
  &[class]::-webkit-scrollbar,
  &::-webkit-scrollbar {
    width: ${e};
    height: ${t};
  }

  &[class]::-webkit-scrollbar-track,
  &::-webkit-scrollbar-track {
    background: ${()=>o};
    border-radius: ${n};
    margin-block: 6px;
  }

  &[class]::-webkit-scrollbar-track:hover,
  &::-webkit-scrollbar-track:hover {
    background: ${()=>s};
    border-radius: ${n};
    margin-block: 6px;
  }

  &[class]::-webkit-scrollbar-thumb,
  &::-webkit-scrollbar-thumb {
    background: ${()=>i};
    transition: background 0.2s ease;
    background-clip: padding-box;
    border: 2px solid transparent;
    border-radius: 4px;
    cursor: pointer;
  }

  &[class]::-webkit-scrollbar-thumb:hover,
  &::-webkit-scrollbar-thumb:hover {
    transition: background 0.2s ease;
    border: 2px solid transparent;
    border-radius: 4px;
    cursor: pointer;
    background: ${()=>a};
    background-clip: padding-box;
  }
`,V=()=>{let e=z({});return B({...e})},H=({width:e,height:t,borderRadius:n,isThin:r,thumbColor:i,thumbColorHover:a,trackColor:o,trackColorHover:s,theme:c}={})=>{let l=z({thumbColor:i,thumbColorHover:a,trackColor:o,trackColorHover:s,theme:c});return B({width:e,height:t,borderRadius:n,isThin:r,...l})}})))()}var W,G,K;function q(){return(q=e((()=>{o(),W=s`
  0%,
  100% {
    box-shadow:
      0 0 0 2px var(--tour-pulse-border-color),
      0 0 0 6px var(--tour-pulse-shadow-color);
  }

  50% {
    box-shadow:
      0 0 0 3px var(--tour-pulse-border-color-fade),
      0 0 0 12px var(--tour-pulse-shadow-color-fade);
  }
`,G=({duration:e,timingFunction:t,iterationCount:n})=>c`
  animation-name: ${W};
  animation-duration: ${e};
  animation-timing-function: ${t};
  animation-iteration-count: ${n};
`,K=({backgroundColor:e=`transparent`,borderColor:t=`var(--on-light-outline-accent-minor, rgb(82, 186, 255))`,borderColorFade:n=`rgba(82, 186, 255, 0.42)`,shadowColor:r=`rgba(82, 186, 255, 0.24)`,shadowColorFade:i=`rgba(82, 186, 255, 0)`,inset:a=`-4px`,borderRadius:o=`16px`,duration:s=`1.4s`,timingFunction:l=`ease-in-out`,iterationCount:u=`infinite`,pointerEventsNone:d=!0}={})=>c`
  ${c({"--tour-pulse-border-color":t,"--tour-pulse-border-color-fade":n,"--tour-pulse-shadow-color":r,"--tour-pulse-shadow-color-fade":i,inset:a,borderRadius:o,background:e,...d?{pointerEvents:`none`}:{}})}
  ${G({duration:s,timingFunction:l,iterationCount:u})}
`})))()}var J=t({BLOCK_GRADIENT_SCROLL_CLASSNAME:()=>x,BLOCK_GRADIENT_VAR_BOTTOM:()=>D,BLOCK_GRADIENT_VAR_LEFT:()=>T,BLOCK_GRADIENT_VAR_RIGHT:()=>E,BLOCK_GRADIENT_VAR_TOP:()=>w,BlockGradientScrollMixin:()=>I,addFocus:()=>i,getCustomScrollbar:()=>H,getDefaultScrollbar:()=>V,mediaQuery:()=>r,tourPulseMixin:()=>K});function Y(){return(Y=e((()=>{k(),L(),U(),q(),a(),n()})))()}export{H as a,I as c,D as d,T as f,k as h,K as i,L as l,w as m,J as n,V as o,E as p,q as r,U as s,Y as t,x as u};