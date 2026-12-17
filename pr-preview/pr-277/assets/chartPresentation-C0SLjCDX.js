import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-Ld94tcEN.js";import{c as o,f as s}from"./constants-k-vhEGuj.js";import{di as c,ui as l}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{N as u}from"./utils-_JiChZG3.js";import{n as d,t as f}from"./chartColors-CvliGY_f.js";function p(e=m){return Math.round((Number.isFinite(e)?Math.max(0,Math.min(1,e)):m)*26)}var m;function h(){return(h=e((()=>{m=.35})))()}var g,_,v;function y(){return(y=e((()=>{o(),c(),r(),h(),g=i`
  &&& {
    flex: 1 1 auto;
    width: 100%;
    max-width: none;
    min-width: 0;
    height: 100%;
    min-height: var(--chart-card-height);
  }
`,_=`color-mix(in srgb, ${l.surfaceTransparentCard} 51.5152%, ${l.surfaceSolidCard})`,v=a.article`
  ${({$stretch:e})=>e&&g}

  --chart-card-point-ring: ${l.surfaceSolidCard};

  @supports (color: color-mix(in srgb, black, white)) {
    --chart-card-point-ring: ${_};
  }

  @supports (color: rgb(from black r g b / 1)) {
    --chart-card-point-ring: rgb(from ${_} r g b / 1);
  }

  --chart-card-glow: ${({$glow:e})=>p(e)}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  border-radius: ${s.l};
  background-color: ${({$solid:e})=>e?l.surfaceSolidCard:l.surfaceTransparentCard};
  background-image: ${({$solid:e})=>e?`linear-gradient(${l.surfaceTransparentCard}, ${l.surfaceTransparentCard})`:`none`};

  @supports (color: color-mix(in oklab, currentColor, transparent)) {
    background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
            in ${({$glowSpace:e=`oklab`})=>e},
            ${({$cardAccent:e=l.dataBlue})=>e}
              var(--chart-card-glow),
            transparent
          )
          0%,
        transparent 62%
      )
      ${({$solid:e})=>e?`, linear-gradient(${l.surfaceTransparentCard}, ${l.surfaceTransparentCard})`:``};
  }
`})))()}var b;function x(){return(x=e((()=>{r(),b=i`
  .recharts-wrapper:focus:not(:focus-visible),
  .recharts-wrapper *:focus:not(:focus-visible),
  [role='application']:focus:not(:focus-visible),
  [role='slider']:focus:not(:focus-visible) {
    outline: none;
  }
`})))()}function S({id:e,cx:t,cy:n,color:r,r:i}){let a=i*2.7;return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`defs`,{children:(0,E.jsx)(`filter`,{id:e,x:`-1`,y:`-1`,width:`3`,height:`3`,children:(0,E.jsx)(`feGaussianBlur`,{stdDeviation:a*.42})})}),(0,E.jsx)(`circle`,{cx:t,cy:n,r:a,fill:r,opacity:.45,filter:`url(#${e})`})]})}function C({cx:e,cy:t,color:n,r=4.5}){let i=`point-glow-${(0,T.useId)().replace(/:/g,``)}`;return e==null||t==null?null:(0,E.jsx)(`g`,{pointerEvents:`none`,children:(0,E.jsx)(S,{id:i,cx:e,cy:t,color:n,r})})}function w({cx:e,cy:t,color:n,ring:r,r:i=4.5}){let a=`point-glow-${(0,T.useId)().replace(/:/g,``)}`;return e==null||t==null?null:(0,E.jsxs)(`g`,{pointerEvents:`none`,children:[(0,E.jsx)(S,{id:a,cx:e,cy:t,color:n,r:i}),(0,E.jsx)(`circle`,{cx:e,cy:t,r:i,fill:n,stroke:r,strokeWidth:2})]})}var T,E;function D(){return(D=e((()=>{T=t(),E=n()})))()}function O(e,t,n){let[r,i]=(0,k.useState)(null),[a,o]=(0,k.useState)(),[s,c]=(0,k.useState)(),l=(0,k.useMemo)(()=>u(n,e=>i(e)),[n]);return A(()=>{if(!t||!r)return;let e=()=>{o(r.offsetWidth||void 0),c(r.offsetHeight||void 0)};if(e(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(e);return n.observe(r),()=>n.disconnect()},[r,t]),[l,t&&a?a:e.width,t&&s?s:e.height]}var k,A;function j(){return(j=e((()=>{k=t(),A=typeof window>`u`?k.useEffect:k.useLayoutEffect})))()}function M({action:e,className:t}){return e?(0,N.jsx)(P,{className:t,type:`button`,"aria-label":e.label,onClick:()=>e.onClick(),children:(0,N.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,N.jsx)(`path`,{d:`M3 8h10M9 4l4 4-4 4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}):null}var N,P;function F(){return(F=e((()=>{r(),N=n(),P=a.button`
  appearance: none;
  border: 0;
  padding: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`})))()}function I(e,t){let n=new Set,r=[];for(let i of new Set(e)){let e=t.get(i);e===void 0||n.has(e)?r.push(i):n.add(e)}if(!r.length)return t;let i=new Set(t.values()),a=d.filter(e=>!n.has(e)),o=[...a.filter(e=>!i.has(e)),...a.filter(e=>i.has(e))],s=new Map(t);return r.forEach((e,n)=>{s.set(e,o[n]??t.get(e)??d[n%d.length]??l.dataBlue)}),s}function L(e){let[t,n]=(0,R.useState)(()=>({keys:e,colors:I(e,new Map)}));if(t.keys===e)return t.colors;let r=I(e,t.colors);return n({keys:e,colors:r}),r}var R;function z(){return(z=e((()=>{f(),c(),R=t()})))()}function B(){let[e,t]=(0,V.useState)(null),[n,r]=(0,V.useState)();return(0,V.useEffect)(()=>{if(!e){r(void 0);return}if(typeof CanvasRenderingContext2D>`u`)return;let t=document.createElement(`canvas`).getContext(`2d`);if(!t)return;let n=getComputedStyle(e).fontFamily;r({context:t,family:n});let i=!0;return document.fonts?.ready.then(()=>{i&&r({context:t,family:n})}),()=>{i=!1}},[e]),{ref:t,measure:(e,t=12,r=400)=>{if(!n)return e.length*t*.6;let{context:i,family:a}=n;return i.font=`${r} ${t}px ${a}`,i.measureText(e).width}}}var V;function H(){return(H=e((()=>{V=t()})))()}export{M as a,O as c,D as d,b as f,y as h,L as i,w as l,v as m,B as n,F as o,x as p,z as r,j as s,H as t,C as u};