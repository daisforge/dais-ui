import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-BfWV8QfK.js";import{Aa as o,Ca as s,Sa as c,_a as l,da as u,ga as d,ja as f,ua as p}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{GQ as ee}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as m}from"./icons-Wyrb_c0k.js";import{f as h,o as g}from"./constants-hzZtYMlZ.js";import{di as _,ni as v,ri as y,ui as b}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{i as x,r as te}from"./chartColors-CvliGY_f.js";import{c as ne,h as S,l as C,m as w,p as T,s as re,u as E}from"./chartUtils-C3mC2GFU.js";import{a as ie,c as ae,o as D,r as O,t as k}from"./chartCardState-OZ67FYHP.js";import{n as A,t as j}from"./chartPeriodSelect-rckLPI1Z.js";import{i as M,n as N,r as oe,t as P}from"./chartCardText-d4_w-MeB.js";import{h as F,m as I}from"./chartPresentation-CXYh6_Vg.js";import{n as L,t as se}from"./BarChart-D8mGBhC6.js";function R(e){return e?.actual!=null&&Number.isFinite(e.actual)?e.actual:void 0}function z(e,t){let n=e.findIndex(e=>e.id===t);if(n>=0)return n;for(let t=e.length-1;t>=0;--t)if(R(e[t])!=null)return t;return-1}function ce(e,t,n){let r=e.findIndex(({id:e})=>e===n);return r<0?Math.max(0,t):r}function le(e){let t=e?.fullLabel??e?.label??``;return t.charAt(0).toLocaleUpperCase(`ru-RU`)+t.slice(1)}var B,V,H,ue,de,U,fe,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce,W,we,G,K,q;function J(){return(J=e((()=>{u(),M(),F(),f(),g(),_(),y(),r(),B={positive:b.textPositive,negative:b.textNegative,neutral:b.textSecondary},V=a(p)`
  flex: none;
`,H=a(I).attrs(({$hasAction:e})=>({$cardAccent:`var(--period-plan-accent)`,$glow:e?void 0:0,$glowSpace:`oklch`}))`
  --period-plan-accent: ${({$color:e})=>e};
  width: ${({$size:e})=>e===`s`?250:510}px;
  max-width: 100%;
  --chart-card-height: ${({$size:e})=>e===`l`?510:250}px;
  height: ${({$size:e})=>e===`l`?510:250}px;
  padding: ${h.x8};
  color: ${b.textPrimary};
  font-variant-numeric: tabular-nums;

  & button${V} {
    background: var(--period-plan-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
  }
`,ue=a.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${h.x4};
`,de=a.h4`
  ${i(v.bodyMBold)}
  ${oe}
  letter-spacing: normal;
`,U=a.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,fe=a.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${h.x3};
  min-height: 17px;
  margin-top: ${h.x1};
  color: ${b.textSecondary};

  &::before {
    content: '';
    width: 16px;
    height: 1px;
    background: repeating-linear-gradient(
      to right,
      ${b.textPrimary} 0 4px,
      transparent 4px 7px
    );
  }
`,pe=a(o)`
  color: ${b.textPrimary};
`,me=a.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:e,$stretch:t})=>e===`l`?i`
          /* При двух строках заголовка график уступает место подвалу,
             а в растянутой карточке забирает добавку высоты. */
          flex: ${+!!t} 1 auto;
          height: 172px;
          margin-top: ${h.x2};
        `:i`
          flex: 1;
        `}
`,he=a.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${h.x8};
  margin-top: ${h.x4};
`,ge=a.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${h.x2};
  padding-top: ${h.x2};
`,_e=a.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto minmax(calc(2 * ${v.textXS.lineHeight}), auto);
  align-items: center;
  margin-top: ${h.x3};

  > ${V} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${h.x4};
  }
`,ve=a.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${h.x4};
`,ye=a.div`
  flex: none;
  margin-top: calc(${h.x4} + ${h.x1});
`,be=a.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${h.x1} ${h.x4};
  color: ${b.textSecondary};
  overflow-wrap: break-word;
`,xe=a.button`
  ${i(v.textXS)}
  padding: 0;
  border: 0;
  background: none;
  color: ${b.dataBlue};
  cursor: pointer;
`,Se=a.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:e})=>e?b.textPrimary:b.textSecondary};
`,Ce=a(d)`
  color: ${b.textSecondary};
`,W=a(o)`
  color: ${({$tone:e=`neutral`})=>B[e]};
`,we=a.div`
  ${i(v.bodyM)}
  display: grid;
  flex: 1 1 auto;
  place-items: center;
  color: ${b.textSecondary};
  letter-spacing: normal;
`,G=a.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,K=a.table`
  flex: none;
  /* Текст ячеек стоит по полям карточки, вровень с заголовком и бейджем,
     а фон строк заходит в поле карточки на отступ ячейки. */
  width: calc(100% + 2 * ${h.x3});
  border-collapse: collapse;
  margin: ${h.x2} calc(-1 * ${h.x3}) 0;

  th,
  td {
    padding: 0 ${h.x3};
    text-align: left;
  }

  thead th {
    height: 33px;
    color: ${b.textSecondary};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  /* Зебра как у таблиц ДС: строки через одну с фоном, чтобы название
     и значение на разных краях читались одной строкой. */
  tbody tr:nth-child(odd) {
    background-color: ${b.surfaceTransparentPrimary};
  }

  tbody tr:hover {
    background-color: ${b.surfaceTransparentSecondary};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,q=a(d)`
  color: ${({$tone:e})=>e?B[e]:b.textPrimary};
`})))()}var Y,Te;function Ee(){return(Ee=e((()=>{Y=[`s`,`m`,`l`],Te={labels:!1}})))()}function De({size:e=`s`,data:t,selectedPeriodId:n}){let r=(0,X.jsx)(me,{$size:e,children:(0,X.jsx)(O,{"data-chart-placeholder":`plot`,width:`100%`,height:`100%`})}),i=(0,X.jsx)(k,{width:e===`s`?`46%`:`72%`,height:e===`l`?h.x24:h.x16}),a=!t||Number.isFinite(t.targetPerPeriod),o=5;if(e===`l`&&t){let e=z(t.periods,t.currentPeriodId),r=ce(t.periods,e,n);R(t.periods[r])===void 0?o=3:t.targetPerPeriod===0&&(o=4)}return(0,X.jsxs)(X.Fragment,{children:[e===`s`&&(0,X.jsxs)(X.Fragment,{children:[a&&(0,X.jsx)(k,{"data-chart-placeholder":`plan-legend`,width:`44%`,height:h.x8}),r,(0,X.jsx)(_e,{"data-chart-placeholder":`summary`,children:i})]}),e===`m`&&(0,X.jsxs)(he,{children:[r,(0,X.jsx)(ge,{"data-chart-placeholder":`summary`,children:i})]}),e===`l`&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ye,{"data-chart-placeholder":`summary`,children:(0,X.jsx)(k,{width:`36%`,height:h.x24})}),r,(0,X.jsx)(`div`,{"data-chart-placeholder":`details`,children:Array.from({length:o},(e,t)=>(0,X.jsx)(Oe,{children:(0,X.jsx)(k,{width:t===0?`54%`:`74%`,height:h.x6})},t))})]})]})}var X,Oe;function ke(){return(ke=e((()=>{D(),g(),r(),J(),X=n(),Oe=a.div`
  display: flex;
  align-items: center;
  height: ${h.x16};
  padding-inline: ${h.x3};
`})))()}function Ae(e,t,n){return e&&C(e,n)===C(0,n)?`neutral`:S(e,t)??`neutral`}function je(e,t,n){let r=Math.max(0,Math.min(e-$,t));return Math.max(Math.min(r,n),n-$+1)}function Me({label:e,actual:t,target:n,deviation:r,completion:i,tone:a,unit:o,valueDigits:s}){let c=[{name:`Факт`,value:t==null?`ещё нет`:w(ne(t,s),o)},{name:`План`,value:w(ne(n,s),o)}];return r!=null&&c.push({name:`Отклонение`,value:w(C(r,s),re(o)),tone:a}),i!=null&&c.push({name:`Исполнение`,value:`${i}%`,tone:a}),(0,Q.jsxs)(K,{"aria-label":`Исполнение плана`,children:[(0,Q.jsx)(`thead`,{children:(0,Q.jsxs)(`tr`,{children:[(0,Q.jsx)(`th`,{scope:`col`,children:(0,Q.jsx)(l,{as:`span`,bold:!0,children:e})}),(0,Q.jsx)(`th`,{scope:`col`,children:(0,Q.jsx)(l,{as:`span`,bold:!0,children:`Значение`})})]})}),(0,Q.jsx)(`tbody`,{children:c.map(({name:e,value:t,tone:n})=>(0,Q.jsxs)(`tr`,{children:[(0,Q.jsx)(`th`,{scope:`row`,children:(0,Q.jsx)(d,{as:`span`,children:e})}),(0,Q.jsx)(`td`,{children:(0,Q.jsx)(q,{forwardedAs:`span`,$tone:n,children:t})})]},e))})]})}function Ne({data:e,better:t,currentIndex:n,size:r=`s`,headerSelect:i,action:a,valueDigits:l,appearance:{labels:u=Te.labels}={},tooltip:d,selectedPeriodId:f,onSelectedPeriodChange:p,stretch:m}){let{title:h,targetPerPeriod:g,periods:_}=e,v=i?.value,y=f!==void 0,[x,te]=(0,Z.useState)(),S=x?.scope===v?x?.id:void 0,E=S!==void 0&&_.some(({id:e})=>e===S);(0,Z.useEffect)(()=>{x&&!E&&te(void 0)},[x,E]);let ie=y?f:E?S:void 0,ae=ce(_,n,ie),D=_[ae],O=_[n],k=r===`s`,A=r===`l`,j=k?je(_.length,n,ae):0,M=(0,Z.useMemo)(()=>(k?_.slice(j,j+$):_).map((e,t)=>{let r=R(e),i=n>=0&&j+t>n&&r==null;return{id:e.id,label:e.label,fullLabel:le(e),isFuture:i,values:{actual:i?g:r}}}),[k,n,_,j,g]),N=e=>{e!==ie&&(y||te({scope:v,id:e}),p?.(e))},oe=T(le(D)),P=T(e.unit),F=e=>ne(e,l),I=R(D),L=I==null?void 0:I-g,z=L==null?void 0:T(`${w(C(L,l),re(P))} к плану`),B=I!=null&&g!==0?Math.round(I/g*100):void 0,H=Ae(L,t,l),ue=F(I??g),de=A?c:s,U=(0,Q.jsxs)(be,{children:[(0,Q.jsx)(o,{as:`span`,children:oe}),O&&O.id!==D?.id&&(0,Q.jsx)(xe,{type:`button`,onClick:()=>N(O.id),children:T(A?`к текущему периоду`:`к текущему`)})]}),K=(0,Q.jsxs)(Se,{$hasActual:I!=null,children:[(0,Q.jsx)(de,{as:`span`,bold:!1,children:ue}),(0,Q.jsx)(Ce,{forwardedAs:`span`,children:I==null?`${P}, план`:P})]}),q=I==null?(0,Q.jsx)(W,{forwardedAs:`span`,children:`факта ещё нет`}):B!=null&&(0,Q.jsx)(W,{forwardedAs:`span`,medium:!0,$tone:H,children:T(`${B}% плана`)}),J=a&&(0,Q.jsx)(V,{"aria-label":a.label,contentLeft:(0,Q.jsx)(ee,{size:`xs`,"aria-hidden":`true`}),onClick:()=>a.onClick(),pin:`circle-circle`,size:`xs`,square:!0,type:`button`,view:`accent`});if(_.length===0)return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(we,{role:`status`,children:`Нет данных`}),J&&(0,Q.jsx)(G,{children:J})]});let Y=(0,Q.jsx)(me,{$size:r,$stretch:m,children:(0,Q.jsx)(se,{ariaLabel:h,data:M,series:Pe,height:`100%`,currentId:O?.id,selectedId:D?.id??null,onSelect:N,onBoundaryNavigate:k?e=>{let t=_[j+(e<0?-1:M.length)];t&&N(t.id)}:void 0,reference:{value:g,label:k?void 0:`План`},barRadius:8,barWidth:`64%`,maxBarSize:32,minPointSize:4,mutedColor:b.dataGray,selectedGlow:.35,mutedOpacity:.28,showValueLabels:u,showGrid:!1,showYAxis:!1,tooltip:d,formatValue:F,formatTooltipValue:e=>w(F(e),P)})});return(0,Q.jsxs)(Q.Fragment,{children:[k&&(0,Q.jsxs)(Q.Fragment,{children:[Number.isFinite(g)&&(0,Q.jsx)(fe,{children:(0,Q.jsxs)(o,{as:`span`,children:[`План\xA0`,(0,Q.jsx)(pe,{forwardedAs:`span`,bold:!0,children:F(g)})]})}),Y,(0,Q.jsxs)(_e,{children:[K,J,(0,Q.jsxs)(ve,{children:[U,z&&g===0?(0,Q.jsx)(W,{forwardedAs:`span`,medium:!0,$tone:H,children:z}):q]})]})]}),A&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(ye,{children:[U,K]}),Y,(0,Q.jsx)(Me,{label:oe,actual:I,target:g,deviation:L,completion:B,tone:H,unit:P,valueDigits:l}),J&&(0,Q.jsx)(G,{children:J})]}),r===`m`&&(0,Q.jsxs)(he,{children:[Y,(0,Q.jsxs)(ge,{children:[U,K,(0,Q.jsxs)(`div`,{children:[q,z&&(0,Q.jsx)(W,{children:z})]}),J&&(0,Q.jsx)(G,{children:J})]})]})]})}var Z,Q,$,Pe,Fe,Ie;function Le(){return(Le=e((()=>{L(),x(),D(),A(),M(),E(),f(),g(),m(),_(),Z=t(),J(),Ee(),ke(),Q=n(),$=6,Pe=[{key:`actual`,label:`Факт`,futureLabel:`План`,color:b.dataBlue}],Fe={positive:b.dataGreen,negative:b.dataRed},Ie=(0,Z.forwardRef)((e,t)=>{let{size:n=`s`,className:r,action:i,accent:a=`blue`,data:o,better:s,headerSelect:c,periodLabel:l,valueDigits:u,stretch:d}=e,f=ae(e),p=o?.title,ee=o?z(o.periods,o.currentPeriodId):-1,m=R(o?.periods[ee]),g=Ae(!f&&o&&m!=null?m-o.targetPerPeriod:void 0,s,u),_=g===`neutral`?te[a]:Fe[g];return(0,Q.jsxs)(H,{ref:t,className:r,$size:n,$color:_,$hasAction:!!i,$stretch:d,"aria-label":p,children:[(0,Q.jsxs)(ue,{children:[p!==void 0&&(0,Q.jsx)(P,{as:de,text:n===`s`?o?.shortTitle??p:p,fullText:p,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps}),p===void 0&&e.loadState===`loading`&&(0,Q.jsx)(k,{"aria-hidden":`true`,"data-chart-placeholder":`title`,width:`58%`,height:h.x10}),c?(0,Q.jsx)(U,{children:(0,Q.jsx)(j,{...c})}):l&&(0,Q.jsx)(N,{period:l})]}),f?(0,Q.jsx)(ie,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Q.jsx)(De,{...e,size:n})}):(0,Q.jsx)(Ne,{...e,currentIndex:ee,size:n})]})}),Ie.displayName=`PeriodPlanCard`})))()}export{Y as a,Te as i,Le as n,Ee as r,Ie as t};