import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{a,n as o,o as s,t as c}from"./styled-components-Ld94tcEN.js";import{i as l,n as ee,r as te,t as ne}from"./@salutejs/plasma-typo-BjvlAeP5.js";import{a as re,c as ie,ci as u,d as ae,di as oe,f as se,fi as ce,i as d,l as le,li as ue,m as de,o as fe,oi as pe,p as me,pi as he,r as ge,s as _e,si as ve,u as ye,ui as f}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./spacing-DWL0eP9v.js";import"./color-C4YDvKZV.js";import"./gradient-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{F as be,f as xe}from"./utils-_JiChZG3.js";import{a as Se,t as Ce}from"./mixins-BJsxebyX.js";import"./themes-C4YDvKZV.js";var p,m,we,Te,Ee,De,h;function Oe(){return(Oe=e((()=>{p=t(r(),1),m=[],we=0,Te=e=>{let t=m.findIndex(({order:t})=>t>e.order),n=t===-1?void 0:m[t],r=m[m.length-1];n?n.element.before(e.element):r?r.element.after(e.element):document.head.append(e.element),m.splice(t===-1?m.length:t,0,e)},Ee=e=>{let t=m.indexOf(e);t!==-1&&m.splice(t,1),e.element.remove()},De=p.useInsertionEffect??(typeof document>`u`?()=>void 0:p.useLayoutEffect),h=(e,t)=>{let n,r=r=>{let i=typeof e==`string`?e:e(r);return De(()=>{if(!i)return;n??=we++;let e=document.createElement(`style`);e.setAttribute(`data-dais-ui-global`,t),e.textContent=i;let r={order:n,element:e};return Te(r),()=>Ee(r)},[i]),null};return r.displayName=t,r}})))()}var g;function _(){return(_=e((()=>{g=`tooltip--fullWidth`})))()}var v,y,ke,b,x,S,C;function w(){return(w=e((()=>{he(),oe(),l(),ne(),_(),v=e=>typeof e==`string`||typeof e==`number`?`${e}`:Array.isArray(e)?e.map(v).join(``):typeof e==`function`?v(e({})):``,y=(e,t)=>{let n=1,r=t;for(;n>0&&r<e.length;)e[r]===`{`?n+=1:e[r]===`}`&&--n,r+=1;return r},ke=e=>{let t=[],n=0;for(let r=e.indexOf(`{`);r!==-1;r=e.indexOf(`{`,n)){let i=e.slice(n,r).trim(),a=y(e,r+1),o=e.slice(r+1,a-1);if(n=a,i.startsWith(`@`)){t.push(`${i} {${o}}`);continue}let s=[],c=[],l=0;for(let e=o.indexOf(`{`);e!==-1;e=o.indexOf(`{`,l)){let t=o.slice(l,e),n=Math.max(t.lastIndexOf(`;`),t.lastIndexOf(`}`));s.push(t.slice(0,n+1));let r=y(o,e+1);c.push(`${t.slice(n+1).trim()} {\n${i} {${o.slice(e+1,r-1)}}\n}`),l=r}s.push(o.slice(l)),t.push(`${i} {${s.join(``)}}`,...c)}return t.join(`
`)},b=()=>ke(v(ee({}))),x=()=>Object.entries(te).map(([e,t])=>`${e} {\n${Object.entries(t).map(([e,t])=>`  ${e}: ${String(t)};`).join(`
`)}\n}`).join(`
`),S=e=>{let t=e===`light`?f.surfaceSolidTertiary:f.onDarkSurfaceSolidTertiary,n=e===`light`?f.surfaceSolidTertiaryHover:f.onDarkSurfaceSolidTertiaryHover,r=`calc(${ce.borderRadiusXxs}/1)`;return`
@supports (scrollbar-width: thin) and (not selector(::-webkit-scrollbar)) {
  * {
    scrollbar-width: thin;
    scrollbar-color: ${t} transparent;
  }
}

*[class]::-webkit-scrollbar,
*::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

*[class]::-webkit-scrollbar-track,
*::-webkit-scrollbar-track {
  background: transparent;
  border-radius: ${r};
  margin-block: 6px;
}

*[class]::-webkit-scrollbar-track:hover,
*::-webkit-scrollbar-track:hover {
  background: transparent;
  border-radius: ${r};
  margin-block: 6px;
}

*[class]::-webkit-scrollbar-thumb,
*::-webkit-scrollbar-thumb {
  background: ${t};
  transition: background 0.2s ease;
  background-clip: padding-box;
  border: 2px solid transparent;
  border-radius: 4px;
  cursor: pointer;
}

*[class]::-webkit-scrollbar-thumb:hover,
*::-webkit-scrollbar-thumb:hover {
  transition: background 0.2s ease;
  border: 2px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  background: ${n};
  background-clip: padding-box;
}
`},C=`
.popover-wrapper:has(> .${g}) {
  width: 100%;
}
`})))()}var T,E,D,O,k,A,Ae,je;function j(){return(j=e((()=>{oe(),ue(),ve(),a(),T=`dais-ui__`,E=`notification-wrapper`,D=`notification-text`,O=`notification-title`,k={wrapper:`${T}notification`,positive:`${T}notification--positive`,negative:`${T}notification--negative`,warning:`${T}notification--warning`,info:`${T}notification--info`,hasBackground:`${T}notification--has-background`,hasTitleColor:`${T}notification--has-title-color`,hasBorderColor:`${T}notification--has-border-color`},A={positive:{background:u.dataPositiveGradient,borderColor:f.outlinePositive},negative:{background:u.dataNegativeGradient,borderColor:f.outlineNegative},warning:{background:u.dataWarningGradient,borderColor:f.outlineWarning},info:{background:u.dataInfoGradient,borderColor:f.outlineInfo}},Ae=e=>Object.entries(A).map(([t,n])=>{let r=`${e} .${k.wrapper}.${k[t]}`,i=`${r}:not(.${k.hasBackground})`;return`
/* Фон (если нет hasBackground) */
${i} .${E} {
  overflow: hidden;
}

${i} .notification-buttons-wrapper,
${i} .${D},
${i} .${O} {
  z-index: 1;
}

${i} .${E}::after {
  content: '';
  position: absolute;
  z-index: 0;
  height: 600px;
  width: 600px;
  top: 0;
  right: 0;
  transform: translate(50%, -80%);
  background: ${n.background};
  pointer-events: none;
}

/* Цвет текста (если нет hasTitle) */
${r}:not(.${k.hasTitleColor}) .${O} {
  color: ${f.textPrimary};
}

/* Обводка */
${r} .${E} {
  border: 1px solid ${n.borderColor};
  box-shadow: ${pe.shadowDownHardS};
}
`}).join(``),je=()=>Object.entries(A).map(([e,t])=>{let n=k[e];return o`
        /* Фон (если нет hasBackground) */
        .${k.wrapper}.${n}:not(.${k.hasBackground}) {
          .${E} {
            overflow: hidden;
          }

          .notification-buttons-wrapper,
          .${D}, .${O} {
            z-index: 1;
          }

          .${E}::after {
            content: '';
            position: absolute;
            z-index: 0;
            height: 600px;
            width: 600px;
            top: 0;
            right: 0;
            transform: translate(50%, -80%);
            background: ${t.background};
            pointer-events: none;
          }
        }

        /* Цвет текста (если нет hasTitle) */
        .${k.wrapper}.${n}:not(.${k.hasTitleColor}) {
          .${O} {
            color: ${f.textPrimary};
          }
        }

        /* Обводка */
        .${k.wrapper}.${n} {
          .${E} {
            border: 1px solid ${t.borderColor};
            box-shadow: ${pe.shadowDownHardS};
          }
        }
      `}).flat()})))()}function M(e,t){return e.join(`
`).replace(/:root/g,t)}var N,P,F,I,L,Me,R,z,B,V,H,U,W,Ne,Pe,Fe,Ie,G,K,q,J,Le,Y,X,Z,Q;function $(){return($=e((()=>{Ce(),xe(),N=r(),a(),ae(),se(),me(),de(),le(),ye(),Oe(),w(),j(),_(),P=i(),F=e=>{let t;return()=>(t??=e(),t)},I=h(F(b),`StandardTypoTheme`),L=h(F(x),`CompatibleTypoTheme`),Me=h(F(()=>fe.sdds_finai_default__light.join(``)),`SDDSTheme`),R=h(S(`light`),`GlobalScrollbarLightStyles`),z=h(S(`dark`),`GlobalScrollbarDarkStyles`),B=h(Ae(`*`),`GlobalNotificationStyles`),V=h(C,`GlobalPopoverCss`),H=o`
  .popover-wrapper:has(> .${g}) {
    width: 100%;
  }
`,U=c`
  ${H}
`,W=h(F(()=>re.sdds_finai_default__dark.join(``)),`DarkSDDSTheme`),Ne=h(F(()=>ie.sdds_finai_high_contrast__light.join(``)),`HCLightSDDSTheme`),Pe=h(F(()=>_e.sdds_finai_high_contrast__dark.join(``)),`HCDarkSDDSTheme`),Fe=h(F(()=>d.sdds_finai_beta_core__light.join(``)),`BetaCoreLightSDDSTheme`),Ie=h(F(()=>ge.sdds_finai_beta_core__dark.join(``)),`BetaCoreDarkSDDSTheme`),G=()=>((0,N.useEffect)(()=>(document.documentElement.setAttribute(`data-theme`,`dark`),()=>{document.documentElement.removeAttribute(`data-theme`)}),[]),(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(I,{}),(0,P.jsx)(L,{}),(0,P.jsx)(W,{}),(0,P.jsx)(z,{}),(0,P.jsx)(V,{})]})),K={light:fe.sdds_finai_default__light,dark:re.sdds_finai_default__dark,highContrastLight:ie.sdds_finai_high_contrast__light,highContrastDark:_e.sdds_finai_high_contrast__dark,betaCoreLight:d.sdds_finai_beta_core__light,betaCoreDark:ge.sdds_finai_beta_core__dark},q={light:Me,dark:W,highContrastLight:Ne,highContrastDark:Pe,betaCoreLight:Fe,betaCoreDark:Ie},J=({theme:e=`light`})=>{(0,N.useEffect)(()=>{document.documentElement.setAttribute(`data-theme`,e)},[e]);let t=q[e];return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(I,{}),(0,P.jsx)(L,{}),(0,P.jsx)(t,{}),e===`light`||e===`highContrastLight`||e===`betaCoreLight`?(0,P.jsx)(R,{}):(0,P.jsx)(z,{}),(0,P.jsx)(V,{}),(0,P.jsx)(B,{})]})},Le=h(({theme:e,scopeSelector:t})=>t?M(K[e],t):``,`ScopedTheme`),Y=({theme:e=`light`,scopeSelector:t})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Le,{theme:e,scopeSelector:t}),e===`light`||e===`highContrastLight`||e===`betaCoreLight`?(0,P.jsx)(R,{}):(0,P.jsx)(z,{}),(0,P.jsx)(V,{}),(0,P.jsx)(B,{})]}),X=({isLightBase:e,theme:t})=>o`
  ${M(K[t],`&`)}
  ${Se({theme:e?`light`:`dark`})}
  ${H}
  ${je()}
`,Z=s.div`
  ${({isLightBase:e,activeTheme:t})=>X({isLightBase:e,theme:t})}
`,Q=({theme:e=`light`,className:t,children:n,...r})=>{let i=e===`light`||e===`highContrastLight`||e===`betaCoreLight`;return(0,P.jsx)(Z,{className:be(`TestRootIsolatedThemeProviderLayout`,t),...r,isLightBase:i,activeTheme:e,children:n})}})))()}var Re=n({DarkGlobalStyle:()=>G,GlobalPopoverStyles:()=>U,GlobalStyle:()=>J,StyledTestRootIsolatedThemeProviderLayout:()=>Z,TOOLTIP_FULL_WIDTH_CLASS:()=>g,TestGlobalIsolatedStyleWithReplace:()=>Y,TestRootIsolatedThemeProviderLayout:()=>Q,scopeTheme:()=>M,styledTestRootIsolatedThemeProviderLayoutMixin:()=>X,testGlobalPopoverStylesMixin:()=>H});function ze(){return(ze=e((()=>{$(),_()})))()}export{J as a,Q as c,X as d,H as f,_ as g,g as h,U as i,$ as l,j as m,Re as n,Z as o,k as p,G as r,Y as s,ze as t,M as u};