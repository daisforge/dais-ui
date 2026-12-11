import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,n as a,o as ee,t as o}from"./styled-components-CP4U3poo.js";import{C as s,S as te,a as c,b as ne,c as l,d as re,f as u,i as d,l as ie,m as ae,o as f,p as oe,r as p,s as m,u as se,w as ce,x as h,y as le}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import"./color-C4YDvKZV.js";import"./gradient-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{I as ue,p as de}from"./utils-CW2Q-F-R.js";import{a as g,t as fe}from"./mixins-rrzSLez7.js";import{i as pe,n as me,r as he,t as ge}from"./@salutejs/plasma-typo-C0xRO9Gk.js";import"./themes-C4YDvKZV.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{ce(),te(),ne(),i(),_=`dais-ui__`,v=`notification-wrapper`,y=`notification-text`,b=`notification-title`,x={wrapper:`${_}notification`,positive:`${_}notification--positive`,negative:`${_}notification--negative`,warning:`${_}notification--warning`,info:`${_}notification--info`,hasBackground:`${_}notification--has-background`,hasTitleColor:`${_}notification--has-title-color`,hasBorderColor:`${_}notification--has-border-color`},S={positive:{background:h.dataPositiveGradient,borderColor:s.outlinePositive},negative:{background:h.dataNegativeGradient,borderColor:s.outlineNegative},warning:{background:h.dataWarningGradient,borderColor:s.outlineWarning},info:{background:h.dataInfoGradient,borderColor:s.outlineInfo}},C=()=>Object.entries(S).map(([e,t])=>{let n=x[e];return a`
        /* Фон (если нет hasBackground) */
        .${x.wrapper}.${n}:not(.${x.hasBackground}) {
          .${v} {
            overflow: hidden;
          }

          .notification-buttons-wrapper,
          .${y}, .${b} {
            z-index: 1;
          }

          .${v}::after {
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
        .${x.wrapper}.${n}:not(.${x.hasTitleColor}) {
          .${b} {
            color: ${s.textPrimary};
          }
        }

        /* Обводка */
        .${x.wrapper}.${n} {
          .${v} {
            border: 1px solid ${t.borderColor};
            box-shadow: ${le.shadowDownHardS};
          }
        }
      `}).flat()})))()}var T;function E(){return(E=e((()=>{T=`tooltip--fullWidth`})))()}function D(e,t){return e.join(`
`).replace(/:root/g,t)}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{fe(),de(),O=n(),i(),pe(),ge(),re(),u(),oe(),ae(),ie(),se(),w(),E(),k=r(),A=o(me),j=o(he),M=o(f.sdds_finai_default__light),N=o`
  * {
    ${()=>g({theme:`light`})}
  }
`,P=o`
  * {
    ${()=>g({theme:`dark`})}
  }
`,F=o`
  * {
    ${()=>C()}
  }
`,I=a`
  .popover-wrapper:has(> .${T}) {
    width: 100%;
  }
`,L=o`
  ${I}
`,R=o(c.sdds_finai_default__dark),z=o(l.sdds_finai_high_contrast__light),B=o(m.sdds_finai_high_contrast__dark),V=o(d.sdds_finai_beta_core__light),H=o(p.sdds_finai_beta_core__dark),U=()=>((0,O.useEffect)(()=>(document.documentElement.setAttribute(`data-theme`,`dark`),()=>{document.documentElement.removeAttribute(`data-theme`)}),[]),(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(A,{}),(0,k.jsx)(j,{}),(0,k.jsx)(R,{}),(0,k.jsx)(P,{}),(0,k.jsx)(L,{})]})),W={light:f.sdds_finai_default__light,dark:c.sdds_finai_default__dark,highContrastLight:l.sdds_finai_high_contrast__light,highContrastDark:m.sdds_finai_high_contrast__dark,betaCoreLight:d.sdds_finai_beta_core__light,betaCoreDark:p.sdds_finai_beta_core__dark},G={light:M,dark:R,highContrastLight:z,highContrastDark:B,betaCoreLight:V,betaCoreDark:H},K=({theme:e=`light`})=>{(0,O.useEffect)(()=>{document.documentElement.setAttribute(`data-theme`,e)},[e]);let t=G[e];return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(A,{}),(0,k.jsx)(j,{}),(0,k.jsx)(t,{}),e===`light`||e===`highContrastLight`||e===`betaCoreLight`?(0,k.jsx)(N,{}):(0,k.jsx)(P,{}),(0,k.jsx)(L,{}),(0,k.jsx)(F,{})]})},q=o`
  ${({$theme:e,$scopeSelector:t})=>t?D(W[e],t):``}
`,J=({theme:e=`light`,scopeSelector:t})=>(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(q,{$theme:e,$scopeSelector:t}),e===`light`||e===`highContrastLight`||e===`betaCoreLight`?(0,k.jsx)(N,{}):(0,k.jsx)(P,{}),(0,k.jsx)(L,{}),(0,k.jsx)(F,{})]}),Y=({isLightBase:e,theme:t})=>a`
  ${D(W[t],`&`)}
  ${g({theme:e?`light`:`dark`})}
  ${I}
  ${C()}
`,X=ee.div`
  ${({isLightBase:e,activeTheme:t})=>Y({isLightBase:e,theme:t})}
`,Z=({theme:e=`light`,className:t,children:n,...r})=>{let i=e===`light`||e===`highContrastLight`||e===`betaCoreLight`;return(0,k.jsx)(X,{className:ue(`TestRootIsolatedThemeProviderLayout`,t),...r,isLightBase:i,activeTheme:e,children:n})}})))()}var _e=t({DarkGlobalStyle:()=>U,GlobalPopoverStyles:()=>L,GlobalStyle:()=>K,StyledTestRootIsolatedThemeProviderLayout:()=>X,TOOLTIP_FULL_WIDTH_CLASS:()=>T,TestGlobalIsolatedStyleWithReplace:()=>J,TestRootIsolatedThemeProviderLayout:()=>Z,scopeTheme:()=>D,styledTestRootIsolatedThemeProviderLayoutMixin:()=>Y,testGlobalPopoverStylesMixin:()=>I});function $(){return($=e((()=>{Q(),E()})))()}export{K as a,Z as c,Y as d,I as f,w as g,x as h,L as i,Q as l,E as m,_e as n,X as o,T as p,U as r,J as s,$ as t,D as u};