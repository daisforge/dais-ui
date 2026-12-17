import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,n as a,o}from"./styled-components-Ld94tcEN.js";import{fi as s,pi as c}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./spacing-DWL0eP9v.js";import{Gt as l,Kt as u,f as d,rt as f}from"./utils-_JiChZG3.js";import{n as p,t as m}from"./Box-DcxK8lxb.js";var h,g;function _(){return(_=e((()=>{h={wrapper:`container__wrapper`,left:`container__wrapper_left`,middle:`container__wrapper_middle`,right:`container__wrapper_right`},g={MIN_COL_WIDTH:`360px`,GAP:`24px`,FIXED_WIDTH:`360px`,MIN_FIXED_WIDTH:`240px`}})))()}var v;function y(){return(y=e((()=>{l(),i(),v=e=>{switch(e){case`30/70`:return a`
        grid-template-columns:
          minmax(var(--container-min-col-width), 30%)
          minmax(0, 1fr);
      `;case`20/80`:return a`
        grid-template-columns:
          minmax(var(--container-min-col-width), 20%)
          minmax(0, 1fr);
      `;case`70/30`:return a`
        grid-template-columns:
          minmax(0, 1fr)
          minmax(var(--container-min-col-width), 30%);
      `;case`80/20`:return a`
        grid-template-columns:
          minmax(0, 1fr)
          minmax(var(--container-min-col-width), 20%);
      `;case`1/1`:return a`
        grid-template-columns:
          minmax(0, 1fr)
          minmax(0, 1fr);

        ${u.down(`xl`)`
          grid-template-columns: minmax(0, 1fr)
        `}
      `;case`1/1/1`:return a`
        grid-template-columns:
          minmax(0, 1fr)
          minmax(0, 1fr)
          minmax(0, 1fr);

        ${u.down(`xl`)`
          grid-template-columns: minmax(0, 1fr)
        `}
      `;case`1/3/1`:return a`
        grid-template-columns:
          minmax(0, 1fr)
          minmax(0, 3fr)
          minmax(0, 1fr);
      `;case`fixed-fluid`:return a`
        grid-template-columns:
          minmax(var(--container-min-fixed-width), var(--container-fixed-width))
          1fr;
      `;default:return a`
        grid-template-columns:
          minmax(var(--container-min-col-width), 30%)
          minmax(0, 1fr);
      `}}})))()}var b,x,S;function C(){return(C=e((()=>{p(),c(),l(),i(),_(),y(),b=o(m)`
  overflow: auto;
  ${({$stretch:e})=>e&&a`
      height: 100%;
      width: 100%;
    `}
  ${({$roundedInner:e})=>e&&`border-radius: ${s.borderRadiusM};`}
  ${({$css:e})=>e}
`,x=o(m)`
  --container-min-col-width: ${({$minColWidth:e})=>e??g.MIN_COL_WIDTH};
  --container-gap: ${({$gap:e})=>e||g.GAP};
  --container-fixed-width: ${({$fixedWidth:e})=>e??g.FIXED_WIDTH};
  --container-min-fixed-width: ${g.MIN_FIXED_WIDTH};

  display: grid;
  gap: var(--container-gap);
  ${({$view:e})=>v(e)};
  ${({$view:e})=>e===`fixed-fluid`&&a`
      & .${h.right} {
        position: absolute;
        max-width: 840px;
        left: 50%;
        transform: translateX(-50%);

        ${u.up(`xxl`)`
          max-width: 840px;
        `}

        ${u.only(`xl`)`
          position: static;
          left: 0;
          transform: translateX(0);
          max-width: unset;
        `}

        ${u.down(`xl`)`
          position: static;
          left: 0;
          transform: translateX(0);
          max-width: unset;
        `}
      }
    `}
  ${({$stretch:e})=>e&&a`
      height: 100%;
      width: 100%;
    `}

 

  ${({$css:e})=>e}
`,S=o.div`
  height: 100%;
  width: 100%;
  overflow: auto;
  ${({$rounded:e})=>e&&`border-radius: ${s.borderRadiusM};`}
`})))()}var w,T,E;function D(){return(D=e((()=>{d(),w=t(n(),1),_(),C(),T=r(),E=e=>{let{split:t=!1,children:n,stretch:r=!1,className:i=``,roundedInner:a=!0,css:o,...s}=e,c={className:`${h.wrapper} ${i}`.trim(),$stretch:r,$css:f(o),$roundedInner:a};if(!t)return(0,T.jsx)(b,{...c,children:n});let{view:l=`30/70`,fixedWidth:u,minColWidth:d}=s,p=w.Children.toArray(n),m=l===`1/1/1`||l===`1/3/1`,g=m?3:2,_=l===`fixed-fluid`;return p.length<g?null:(0,T.jsxs)(x,{...c,$fixedWidth:u,$minColWidth:d,$view:l,position:_?`relative`:`static`,children:[p[0]&&(0,T.jsx)(S,{$rounded:a,className:h.left,children:p[0]}),m&&p[1]&&(0,T.jsx)(S,{$rounded:a,className:h.middle,children:p[1]}),p[m?2:1]&&(0,T.jsx)(S,{$rounded:a,className:h.right,children:p[m?2:1]})]})}})))()}export{D as n,E as t};