import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-C3wlQf7o.js";import{C as o,E as s,T as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{On as u,_r as d,bn as f,gr as p,hn as m,kn as h,mn as g,xn as ee}from"./@salutejs/sdds-finai-BlpWBlIe.js";import{GQ as te}from"./@salutejs/plasma-icons-D6nxApOR.js";import{n as _}from"./icons-gKnaiuke.js";import{f as v,o as y}from"./constants-D3NXEKFV.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{n as ne,t as b}from"./Typography-nQv8KWHr.js";import{i as x,r as re}from"./chartColors-YVlYWc1m.js";import{a as ie,c as ae,d as S,f as C,o as w,s as T,u as E}from"./chartUtils-BIAOtGDp.js";import{a as D,c as O,o as k,r as A,t as j}from"./chartCardState-CR8OcDgB.js";import{n as M,t as oe}from"./chartPeriodSelect-BzBIXZ0V.js";import{l as N,u as P}from"./chartPresentation-YSP4mhkD.js";import{n as F,t as se}from"./BarChart-DPhtJW0t.js";function I(e){return e?.actual!=null&&Number.isFinite(e.actual)?e.actual:void 0}function L(e,t){let n=e.findIndex(e=>e.id===t);if(n>=0)return n;for(let t=e.length-1;t>=0;--t)if(I(e[t])!=null)return t;return-1}function ce(e,t,n){let r=e.findIndex(({id:e})=>e===n);return r<0?Math.max(0,t):r}var R,z,B,V,H,le,U,ue,de,fe,pe,me,he,ge,_e,ve,ye,be,xe,W,Se,G,K;function q(){return(q=e((()=>{d(),P(),h(),y(),s(),l(),r(),R={positive:c.textPositive,negative:c.textNegative,neutral:c.textSecondary},z=a(p)`
  flex: none;
`,B=a(N).attrs(({$hasAction:e})=>({$cardAccent:`var(--period-plan-accent)`,$glow:e?void 0:0,$glowSpace:`oklch`}))`
  --period-plan-accent: ${({$color:e})=>e};
  width: ${({$size:e})=>e===`s`?250:510}px;
  max-width: 100%;
  height: ${({$size:e})=>e===`l`?510:250}px;
  padding: ${v.x8};
  color: ${c.textPrimary};
  font-variant-numeric: tabular-nums;

  & button${z} {
    background: var(--period-plan-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
  }
`,V=a.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${v.x4};
`,H=a.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,le=a.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,U=a(u)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${v.x2} calc(${v.x4} + ${v.x1});
  border-radius: 999px;
  background-color: ${c.surfaceTransparentSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ue=a.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${v.x3};
  min-height: 17px;
  margin-top: ${v.x1};
  color: ${c.textSecondary};

  &::before {
    content: '';
    width: 16px;
    height: 1px;
    background: repeating-linear-gradient(
      to right,
      ${c.textPrimary} 0 4px,
      transparent 4px 7px
    );
  }
`,de=a(u)`
  color: ${c.textPrimary};
`,fe=a.div`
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
`,pe=a.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${v.x8};
  margin-top: ${v.x4};
`,me=a.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${v.x2};
  padding-top: ${v.x2};
`,he=a.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${v.x3};

  > ${z} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${v.x4};
  }
`,ge=a.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${v.x4};
`,_e=a.div`
  flex: none;
  margin-top: calc(${v.x4} + ${v.x1});
`,ve=a.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${v.x1} ${v.x4};
  color: ${c.textSecondary};
  overflow-wrap: anywhere;
`,ye=a.button`
  ${i(o.textXS)}
  padding: 0;
  border: 0;
  background: none;
  color: ${c.dataBlue};
  cursor: pointer;
`,be=a.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:e})=>e?c.textPrimary:c.textSecondary};
`,xe=a(g)`
  color: ${c.textSecondary};
`,W=a(u)`
  color: ${({$tone:e=`neutral`})=>R[e]};
`,Se=a.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,G=a.table`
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
    color: ${c.textSecondary};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  tbody tr:hover {
    background-color: ${c.surfaceTransparentSecondary};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,K=a(g)`
  color: ${({$tone:e})=>e?R[e]:c.textPrimary};
`})))()}var J,Ce;function we(){return(we=e((()=>{J=[`s`,`m`,`l`],Ce={labels:!1}})))()}function Te({size:e=`s`,data:t,selectedPeriodId:n}){let r=(0,Y.jsx)(fe,{$size:e,children:(0,Y.jsx)(A,{"data-chart-placeholder":`plot`,width:`100%`,height:`100%`})}),i=(0,Y.jsx)(j,{width:e===`s`?`46%`:`72%`,height:e===`l`?v.x24:v.x16}),a=!t||Number.isFinite(t.targetPerPeriod),o=5;if(e===`l`&&t){let e=L(t.periods,t.currentPeriodId),r=ce(t.periods,e,n);I(t.periods[r])===void 0?o=3:t.targetPerPeriod===0&&(o=4)}return(0,Y.jsxs)(Y.Fragment,{children:[e===`s`&&(0,Y.jsxs)(Y.Fragment,{children:[a&&(0,Y.jsx)(j,{"data-chart-placeholder":`plan-legend`,width:`44%`,height:v.x8}),r,(0,Y.jsx)(he,{"data-chart-placeholder":`summary`,children:i})]}),e===`m`&&(0,Y.jsxs)(pe,{children:[r,(0,Y.jsx)(me,{"data-chart-placeholder":`summary`,children:i})]}),e===`l`&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(_e,{"data-chart-placeholder":`summary`,children:(0,Y.jsx)(j,{width:`36%`,height:v.x24})}),r,(0,Y.jsx)(`div`,{"data-chart-placeholder":`details`,children:Array.from({length:o},(e,t)=>(0,Y.jsx)(Ee,{children:(0,Y.jsx)(j,{width:t===0?`54%`:`74%`,height:v.x6})},t))})]})]})}var Y,Ee;function De(){return(De=e((()=>{k(),y(),r(),q(),Y=n(),Ee=a.div`
  display: flex;
  align-items: center;
  height: ${v.x16};
  padding-inline: ${v.x3};
`})))()}function Oe(e,t,n){return e&&T(e,n)===T(0,n)?`neutral`:C(e,t)??`neutral`}function ke(e,t,n){let r=Math.max(0,Math.min(e-Q,t));return Math.max(Math.min(r,n),n-Q+1)}function Ae({label:e,actual:t,target:n,deviation:r,completion:i,tone:a,unit:o,valueDigits:s}){let c=[{name:`Факт`,value:t==null?`ещё нет`:S(w(t,s),o)},{name:`План`,value:S(w(n,s),o)}];return r!=null&&c.push({name:`Отклонение`,value:S(T(r,s),ie(o)),tone:a}),i!=null&&c.push({name:`Исполнение`,value:`${i}%`}),(0,Z.jsxs)(G,{"aria-label":`Исполнение плана`,children:[(0,Z.jsx)(`thead`,{children:(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`col`,children:(0,Z.jsx)(m,{as:`span`,bold:!0,children:e})}),(0,Z.jsx)(`th`,{scope:`col`,children:(0,Z.jsx)(m,{as:`span`,bold:!0,children:`Значение`})})]})}),(0,Z.jsx)(`tbody`,{children:c.map(({name:e,value:t,tone:n})=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:(0,Z.jsx)(g,{as:`span`,children:e})}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(K,{forwardedAs:`span`,$tone:n,children:t})})]},e))})]})}function je({data:e,better:t,currentIndex:n,size:r=`s`,headerSelect:i,action:a,valueDigits:o,appearance:{labels:s=Ce.labels}={},tooltip:l,selectedPeriodId:d,onSelectedPeriodChange:p}){let{title:m,targetPerPeriod:h,periods:g}=e,_=i?.value,v=d!==void 0,[y,ne]=(0,X.useState)(),b=y?.scope===_?y?.id:void 0,x=b!==void 0&&g.some(({id:e})=>e===b);(0,X.useEffect)(()=>{y&&!x&&ne(void 0)},[y,x]);let re=v?d:x?b:void 0,ae=ce(g,n,re),C=g[ae],D=g[n],O=r===`s`,k=r===`l`,A=O?ke(g.length,n,ae):0,j=(0,X.useMemo)(()=>(O?g.slice(A,A+Q):g).map((e,t)=>{let r=I(e),i=n>=0&&A+t>n&&r==null;return{id:e.id,label:e.label,fullLabel:e.fullLabel??e.label,isFuture:i,values:{actual:i?h:r}}}),[O,n,g,A,h]),M=e=>{e!==re&&(v||ne({scope:_,id:e}),p?.(e))},oe=E(C?.fullLabel??C?.label??``),N=E(e.unit),P=e=>w(e,o),F=I(C),L=F==null?void 0:F-h,R=L==null?void 0:E(`${S(T(L,o),ie(N))} к плану`),B=F!=null&&h!==0?Math.round(F/h*100):void 0,V=Oe(L,t,o),H=P(F??h),le=k?f:ee,U=(0,Z.jsxs)(ve,{children:[(0,Z.jsx)(u,{as:`span`,children:oe}),D&&D.id!==C?.id&&(0,Z.jsx)(ye,{type:`button`,onClick:()=>M(D.id),children:E(k?`к текущему периоду`:`к текущему`)})]}),G=(0,Z.jsxs)(be,{$hasActual:F!=null,children:[(0,Z.jsx)(le,{as:`span`,bold:!1,children:H}),(0,Z.jsx)(xe,{forwardedAs:`span`,children:F==null?`${N}, план`:N})]}),K=F==null?(0,Z.jsx)(W,{forwardedAs:`span`,children:`факта ещё нет`}):B!=null&&(0,Z.jsx)(W,{forwardedAs:`span`,medium:!0,$tone:V,children:E(`${B}% плана`)}),q=a&&(0,Z.jsx)(z,{"aria-label":a.label,contentLeft:(0,Z.jsx)(te,{size:`xs`,"aria-hidden":`true`}),onClick:()=>a.onClick(),pin:`circle-circle`,size:`xs`,square:!0,type:`button`,view:`accent`}),J=(0,Z.jsx)(fe,{$size:r,children:(0,Z.jsx)(se,{ariaLabel:m,data:j,series:Me,height:`100%`,currentId:D?.id,selectedId:C?.id??null,onSelect:M,onBoundaryNavigate:O?e=>{let t=g[A+(e<0?-1:j.length)];t&&M(t.id)}:void 0,reference:{value:h,label:O?void 0:`План`},barRadius:8,barWidth:`64%`,maxBarSize:32,minPointSize:4,mutedColor:c.dataGray,selectedGlow:.35,mutedOpacity:.28,showValueLabels:s,showGrid:!1,showYAxis:!1,tooltip:l,formatValue:P,formatTooltipValue:e=>S(P(e),N)})});return(0,Z.jsxs)(Z.Fragment,{children:[O&&(0,Z.jsxs)(Z.Fragment,{children:[Number.isFinite(h)&&(0,Z.jsx)(ue,{children:(0,Z.jsxs)(u,{as:`span`,children:[`План\xA0`,(0,Z.jsx)(de,{forwardedAs:`span`,bold:!0,children:P(h)})]})}),J,(0,Z.jsxs)(he,{children:[G,q,(0,Z.jsxs)(ge,{children:[U,R&&h===0?(0,Z.jsx)(W,{forwardedAs:`span`,medium:!0,$tone:V,children:R}):K]})]})]}),k&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(_e,{children:[U,G]}),J,(0,Z.jsx)(Ae,{label:oe,actual:F,target:h,deviation:L,completion:B,tone:V,unit:N,valueDigits:o}),q&&(0,Z.jsx)(Se,{children:q})]}),r===`m`&&(0,Z.jsxs)(pe,{children:[J,(0,Z.jsxs)(me,{children:[U,G,(0,Z.jsxs)(`div`,{children:[K,R&&(0,Z.jsx)(W,{children:R})]}),q&&(0,Z.jsx)(Se,{children:q})]})]})]})}var X,Z,Q,Me,Ne,$;function Pe(){return(Pe=e((()=>{F(),x(),k(),M(),ae(),h(),ne(),y(),_(),s(),X=t(),q(),we(),De(),Z=n(),Q=6,Me=[{key:`actual`,label:`Факт`,futureLabel:`План`,color:c.dataBlue}],Ne={positive:c.dataGreen,negative:c.dataRed},$=(0,X.forwardRef)((e,t)=>{let{size:n=`s`,className:r,action:i,accent:a=`blue`,data:o,better:s,headerSelect:c,periodLabel:l,valueDigits:u}=e,d=O(e),f=o?.title,p=o?L(o.periods,o.currentPeriodId):-1,m=I(o?.periods[p]),h=Oe(!d&&o&&m!=null?m-o.targetPerPeriod:void 0,s,u),g=h===`neutral`?re[a]:Ne[h];return(0,Z.jsxs)(B,{ref:t,className:r,$size:n,$color:g,$hasAction:!!i,"aria-label":f,children:[(0,Z.jsxs)(V,{children:[f!==void 0&&(0,Z.jsx)(H,{children:(0,Z.jsx)(b,{variant:`BodyM`,bold:!0,lines:2,role:`heading`,"aria-level":4,tooltipText:f,children:E(f)})}),f===void 0&&e.loadState===`loading`&&(0,Z.jsx)(j,{"aria-hidden":`true`,"data-chart-placeholder":`title`,width:`58%`,height:v.x10}),(c||l)&&(0,Z.jsx)(le,{children:c?(0,Z.jsx)(oe,{...c}):(0,Z.jsx)(U,{forwardedAs:`span`,children:l})})]}),d?(0,Z.jsx)(D,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Z.jsx)(Te,{...e,size:n})}):(0,Z.jsx)(je,{...e,currentIndex:p,size:n})]})}),$.displayName=`PeriodPlanCard`})))()}export{J as a,Ce as i,Pe as n,we as r,$ as t};