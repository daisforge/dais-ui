import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{Fo as n,Po as r}from"./vendor-lZ3xMhBi.js";import{a as i,n as a,o}from"./styled-components-fopW_kFC.js";import{C as s,S as c,w as l,x as u}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as d,o as f,u as p}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./gradient-C4YDvKZV.js";import{v as m,y as h}from"./utils-BCB6xYaw.js";import{i as g,n as _,r as v,t as y}from"./EmptyState-B2-snzje.js";function b(e){return e.loadState===`loading`||e.loadState===`error`}function x(){return(x=e((()=>{})))()}function S({period:e,compact:t}){return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(O,{"data-chart-placeholder":`title`,width:`58%`,height:t?d.x8:d.x10}),e&&(0,w.jsx)(O,{"data-chart-placeholder":`header-period`,width:`24%`,height:t?d.x8:d.x12})]})}function C({loadState:e,onRetry:t,children:n,compact:r=!1}){return e===`error`?(0,w.jsx)(j,{$compact:r,centered:!0,size:`s`,variant:`no-content`,title:(0,w.jsx)(`span`,{role:`alert`,children:`Не удалось загрузить`}),subtitle:`Проверьте соединение и повторите`,buttons:t&&[{type:`button`,props:{type:`button`,view:`secondary`,text:`Обновить`,onClick:()=>t()}}]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(T,{role:`status`,children:`Загрузка данных`}),(0,w.jsx)(E,{"aria-busy":`true`,children:(0,w.jsx)(D,{"aria-hidden":`true`,children:n})})]})}var w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{_(),g(),n(),f(),l(),c(),m(),i(),w=t(),T=o.span`
  position: absolute;
  ${h}
`,E=o.div`
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
`,D=o.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
`,O=o(r).attrs({customGradientColor:u.surfaceSkeletonGradient,animationDuration:1600})`
  flex-shrink: 0;
  background-color: ${s.surfaceTransparentSecondary};

  @media (prefers-reduced-motion: reduce) {
    &&::before {
      animation: none;
    }
  }
`,k=o(O)`
  border-radius: ${p.xs};
  max-height: 100%;
`,A=o.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: ${d.x2};
`,j=o(y)`
  min-width: 0;
  min-height: 0;
  flex: 1;
  overflow-wrap: break-word;

  ${({$compact:e})=>e&&a`
      .${v.icon.trim()} {
        display: none;
      }

      .${v.title}, .${v.subtitle} {
        margin-bottom: ${d.x2};
      }

      .${v.buttons} {
        margin-bottom: 0;
      }
    `}
`})))()}export{C as a,b as c,A as i,S as n,M as o,k as r,x as s,O as t};