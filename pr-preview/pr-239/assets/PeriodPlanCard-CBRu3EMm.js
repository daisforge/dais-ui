import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-uUe68VuH.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{On as u,_r as d,bn as f,gr as p,hn as m,kn as h,mn as g,xn as ee}from"./@salutejs/sdds-finai-0tUfE5bA.js";import{GQ as te}from"./@salutejs/plasma-icons-CcDEUkZn.js";import{n as _}from"./icons-IoJWRzAw.js";import{f as v,o as y}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{n as b,t as x}from"./Typography-Cmmj53Bi.js";import{i as S,r as ne}from"./chartColors-C2kIPOEj.js";import{a as re,c as ie,d as C,f as w,o as T,s as E,u as D}from"./chartUtils-BIAOtGDp.js";import{a as O,c as k,o as A,r as j,t as M}from"./chartCardState-BMJncBMP.js";import{n as N,t as ae}from"./chartPeriodSelect-BYnAQCx0.js";import{l as P,u as F}from"./chartPresentation-DLtEu7qP.js";import{n as I,t as oe}from"./BarChart-C7JlMXIK.js";function L(e){return e?.actual!=null&&Number.isFinite(e.actual)?e.actual:void 0}function R(e,t){let n=e.findIndex(e=>e.id===t);if(n>=0)return n;for(let t=e.length-1;t>=0;--t)if(L(e[t])!=null)return t;return-1}function se(e,t,n){let r=e.findIndex(({id:e})=>e===n);return r<0?Math.max(0,t):r}var z,B,V,H,U,ce,W,le,ue,de,fe,pe,me,he,ge,_e,ve,ye,be,G,xe,K,q;function J(){return(J=e((()=>{d(),F(),h(),y(),l(),s(),r(),z={positive:o.textPositive,negative:o.textNegative,neutral:o.textSecondary},B=a(p)`
  flex: none;
`,V=a(P).attrs(({$hasAction:e})=>({$cardAccent:`var(--period-plan-accent)`,$glow:e?void 0:0,$glowSpace:`oklch`}))`
  --period-plan-accent: ${({$color:e})=>e};
  width: ${({$size:e})=>e===`s`?250:510}px;
  max-width: 100%;
  height: ${({$size:e})=>e===`l`?510:250}px;
  padding: ${v.x8};
  color: ${o.textPrimary};
  font-variant-numeric: tabular-nums;

  & button${B} {
    background: var(--period-plan-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
  }
`,H=a.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${v.x4};
`,U=a.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,ce=a.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,W=a(u)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${v.x2} calc(${v.x4} + ${v.x1});
  border-radius: 999px;
  background-color: ${o.surfaceTransparentSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,le=a.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${v.x3};
  min-height: 17px;
  margin-top: ${v.x1};
  color: ${o.textSecondary};

  &::before {
    content: '';
    width: 16px;
    height: 1px;
    background: repeating-linear-gradient(
      to right,
      ${o.textPrimary} 0 4px,
      transparent 4px 7px
    );
  }
`,ue=a(u)`
  color: ${o.textPrimary};
`,de=a.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:e})=>e===`l`?i`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${v.x2};
        `:i`
          flex: 1;
        `}
`,fe=a.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${v.x8};
  margin-top: ${v.x4};
`,pe=a.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${v.x2};
  padding-top: ${v.x2};
`,me=a.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${v.x3};

  > ${B} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${v.x4};
  }
`,he=a.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${v.x4};
`,ge=a.div`
  flex: none;
  margin-top: calc(${v.x4} + ${v.x1});
`,_e=a.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${v.x1} ${v.x4};
  color: ${o.textSecondary};
  overflow-wrap: anywhere;
`,ve=a.button`
  ${i(c.textXS)}
  padding: 0;
  border: 0;
  background: none;
  color: ${o.dataBlue};
  cursor: pointer;
`,ye=a.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:e})=>e?o.textPrimary:o.textSecondary};
`,be=a(g)`
  color: ${o.textSecondary};
`,G=a(u)`
  color: ${({$tone:e=`neutral`})=>z[e]};
`,xe=a.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,K=a.table`
  flex: none;
  width: 100%;
  border-collapse: collapse;
  margin-top: ${v.x2};

  th,
  td {
    padding: 0 ${v.x3};
    text-align: left;
  }

  thead th {
    height: 33px;
    color: ${o.textSecondary};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  tbody tr:hover {
    background-color: ${o.surfaceTransparentSecondary};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,q=a(g)`
  color: ${({$tone:e})=>e?z[e]:o.textPrimary};
`})))()}var Y,Se;function Ce(){return(Ce=e((()=>{Y=[`s`,`m`,`l`],Se={labels:!1}})))()}function we({size:e=`s`,data:t,selectedPeriodId:n}){let r=(0,X.jsx)(de,{$size:e,children:(0,X.jsx)(j,{"data-chart-placeholder":`plot`,width:`100%`,height:`100%`})}),i=(0,X.jsx)(M,{width:e===`s`?`46%`:`72%`,height:e===`l`?v.x24:v.x16}),a=!t||Number.isFinite(t.targetPerPeriod),o=5;if(e===`l`&&t){let e=R(t.periods,t.currentPeriodId),r=se(t.periods,e,n);L(t.periods[r])===void 0?o=3:t.targetPerPeriod===0&&(o=4)}return(0,X.jsxs)(X.Fragment,{children:[e===`s`&&(0,X.jsxs)(X.Fragment,{children:[a&&(0,X.jsx)(M,{"data-chart-placeholder":`plan-legend`,width:`44%`,height:v.x8}),r,(0,X.jsx)(me,{"data-chart-placeholder":`summary`,children:i})]}),e===`m`&&(0,X.jsxs)(fe,{children:[r,(0,X.jsx)(pe,{"data-chart-placeholder":`summary`,children:i})]}),e===`l`&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ge,{"data-chart-placeholder":`summary`,children:(0,X.jsx)(M,{width:`36%`,height:v.x24})}),r,(0,X.jsx)(`div`,{"data-chart-placeholder":`details`,children:Array.from({length:o},(e,t)=>(0,X.jsx)(Te,{children:(0,X.jsx)(M,{width:t===0?`54%`:`74%`,height:v.x6})},t))})]})]})}var X,Te;function Ee(){return(Ee=e((()=>{A(),y(),r(),J(),X=n(),Te=a.div`
  display: flex;
  align-items: center;
  height: ${v.x16};
  padding-inline: ${v.x3};
`})))()}function De(e,t,n){return e&&E(e,n)===E(0,n)?`neutral`:w(e,t)??`neutral`}function Oe(e,t,n){let r=Math.max(0,Math.min(e-$,t));return Math.max(Math.min(r,n),n-$+1)}function ke({label:e,actual:t,target:n,deviation:r,completion:i,tone:a,unit:o,valueDigits:s}){let c=[{name:`Факт`,value:t==null?`ещё нет`:C(T(t,s),o)},{name:`План`,value:C(T(n,s),o)}];return r!=null&&c.push({name:`Отклонение`,value:C(E(r,s),re(o)),tone:a}),i!=null&&c.push({name:`Исполнение`,value:`${i}%`}),(0,Q.jsxs)(K,{"aria-label":`Исполнение плана`,children:[(0,Q.jsx)(`thead`,{children:(0,Q.jsxs)(`tr`,{children:[(0,Q.jsx)(`th`,{scope:`col`,children:(0,Q.jsx)(m,{as:`span`,bold:!0,children:e})}),(0,Q.jsx)(`th`,{scope:`col`,children:(0,Q.jsx)(m,{as:`span`,bold:!0,children:`Значение`})})]})}),(0,Q.jsx)(`tbody`,{children:c.map(({name:e,value:t,tone:n})=>(0,Q.jsxs)(`tr`,{children:[(0,Q.jsx)(`th`,{scope:`row`,children:(0,Q.jsx)(g,{as:`span`,children:e})}),(0,Q.jsx)(`td`,{children:(0,Q.jsx)(q,{forwardedAs:`span`,$tone:n,children:t})})]},e))})]})}function Ae({data:e,better:t,currentIndex:n,size:r=`s`,headerSelect:i,action:a,valueDigits:s,appearance:{labels:c=Se.labels}={},tooltip:l,selectedPeriodId:d,onSelectedPeriodChange:p}){let{title:m,targetPerPeriod:h,periods:g}=e,_=i?.value,v=d!==void 0,[y,b]=(0,Z.useState)(),x=y?.scope===_?y?.id:void 0,S=x!==void 0&&g.some(({id:e})=>e===x);(0,Z.useEffect)(()=>{y&&!S&&b(void 0)},[y,S]);let ne=v?d:S?x:void 0,ie=se(g,n,ne),w=g[ie],O=g[n],k=r===`s`,A=r===`l`,j=k?Oe(g.length,n,ie):0,M=(0,Z.useMemo)(()=>(k?g.slice(j,j+$):g).map((e,t)=>{let r=L(e),i=n>=0&&j+t>n&&r==null;return{id:e.id,label:e.label,fullLabel:e.fullLabel??e.label,isFuture:i,values:{actual:i?h:r}}}),[k,n,g,j,h]),N=e=>{e!==ne&&(v||b({scope:_,id:e}),p?.(e))},ae=D(w?.fullLabel??w?.label??``),P=D(e.unit),F=e=>T(e,s),I=L(w),R=I==null?void 0:I-h,z=R==null?void 0:D(`${C(E(R,s),re(P))} к плану`),V=I!=null&&h!==0?Math.round(I/h*100):void 0,H=De(R,t,s),U=F(I??h),ce=A?f:ee,W=(0,Q.jsxs)(_e,{children:[(0,Q.jsx)(u,{as:`span`,children:ae}),O&&O.id!==w?.id&&(0,Q.jsx)(ve,{type:`button`,onClick:()=>N(O.id),children:D(A?`к текущему периоду`:`к текущему`)})]}),K=(0,Q.jsxs)(ye,{$hasActual:I!=null,children:[(0,Q.jsx)(ce,{as:`span`,bold:!1,children:U}),(0,Q.jsx)(be,{forwardedAs:`span`,children:I==null?`${P}, план`:P})]}),q=I==null?(0,Q.jsx)(G,{forwardedAs:`span`,children:`факта ещё нет`}):V!=null&&(0,Q.jsx)(G,{forwardedAs:`span`,medium:!0,$tone:H,children:D(`${V}% плана`)}),J=a&&(0,Q.jsx)(B,{"aria-label":a.label,contentLeft:(0,Q.jsx)(te,{size:`xs`,"aria-hidden":`true`}),onClick:()=>a.onClick(),pin:`circle-circle`,size:`xs`,square:!0,type:`button`,view:`accent`}),Y=(0,Q.jsx)(de,{$size:r,children:(0,Q.jsx)(oe,{ariaLabel:m,data:M,series:je,height:`100%`,currentId:O?.id,selectedId:w?.id??null,onSelect:N,onBoundaryNavigate:k?e=>{let t=g[j+(e<0?-1:M.length)];t&&N(t.id)}:void 0,reference:{value:h,label:k?void 0:`План`},barRadius:8,barWidth:`64%`,maxBarSize:32,minPointSize:4,mutedColor:o.dataGray,selectedGlow:.35,mutedOpacity:.28,showValueLabels:c,showGrid:!1,showYAxis:!1,tooltip:l,formatValue:F,formatTooltipValue:e=>C(F(e),P)})});return(0,Q.jsxs)(Q.Fragment,{children:[k&&(0,Q.jsxs)(Q.Fragment,{children:[Number.isFinite(h)&&(0,Q.jsx)(le,{children:(0,Q.jsxs)(u,{as:`span`,children:[`План\xA0`,(0,Q.jsx)(ue,{forwardedAs:`span`,bold:!0,children:F(h)})]})}),Y,(0,Q.jsxs)(me,{children:[K,J,(0,Q.jsxs)(he,{children:[W,z&&h===0?(0,Q.jsx)(G,{forwardedAs:`span`,medium:!0,$tone:H,children:z}):q]})]})]}),A&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(ge,{children:[W,K]}),Y,(0,Q.jsx)(ke,{label:ae,actual:I,target:h,deviation:R,completion:V,tone:H,unit:P,valueDigits:s}),J&&(0,Q.jsx)(xe,{children:J})]}),r===`m`&&(0,Q.jsxs)(fe,{children:[Y,(0,Q.jsxs)(pe,{children:[W,K,(0,Q.jsxs)(`div`,{children:[q,z&&(0,Q.jsx)(G,{children:z})]}),J&&(0,Q.jsx)(xe,{children:J})]})]})]})}var Z,Q,$,je,Me,Ne;function Pe(){return(Pe=e((()=>{I(),S(),A(),N(),ie(),h(),b(),y(),_(),l(),Z=t(),J(),Ce(),Ee(),Q=n(),$=6,je=[{key:`actual`,label:`Факт`,futureLabel:`План`,color:o.dataBlue}],Me={positive:o.dataGreen,negative:o.dataRed},Ne=(0,Z.forwardRef)((e,t)=>{let{size:n=`s`,className:r,action:i,accent:a=`blue`,data:o,better:s,headerSelect:c,periodLabel:l,valueDigits:u}=e,d=k(e),f=o?.title,p=o?R(o.periods,o.currentPeriodId):-1,m=L(o?.periods[p]),h=De(!d&&o&&m!=null?m-o.targetPerPeriod:void 0,s,u),g=h===`neutral`?ne[a]:Me[h];return(0,Q.jsxs)(V,{ref:t,className:r,$size:n,$color:g,$hasAction:!!i,"aria-label":f,children:[(0,Q.jsxs)(H,{children:[f!==void 0&&(0,Q.jsx)(U,{children:(0,Q.jsx)(x,{variant:`BodyM`,bold:!0,lines:2,role:`heading`,"aria-level":4,tooltipText:f,children:D(f)})}),f===void 0&&e.loadState===`loading`&&(0,Q.jsx)(M,{"aria-hidden":`true`,"data-chart-placeholder":`title`,width:`58%`,height:v.x10}),(c||l)&&(0,Q.jsx)(ce,{children:c?(0,Q.jsx)(ae,{...c}):(0,Q.jsx)(W,{forwardedAs:`span`,children:l})})]}),d?(0,Q.jsx)(O,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Q.jsx)(we,{...e,size:n})}):(0,Q.jsx)(Ae,{...e,currentIndex:p,size:n})]})}),Ne.displayName=`PeriodPlanCard`})))()}export{Y as a,Se as i,Pe as n,Ce as r,Ne as t};