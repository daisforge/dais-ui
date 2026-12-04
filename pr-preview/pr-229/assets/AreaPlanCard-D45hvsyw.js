import{r as f,b as a}from"./react-UEdzNlUe.js";import{i as ye,C as we,a as Ve,b as de}from"./chartCardState-D_uhvw8t.js";import{C as De}from"./chartPeriodSelect-DrXciXpz.js";import{w as $,b as z,c as Q,d as pe,g as Ee}from"./chartUtils-DSf3bq4H.js";import{a as je}from"./Typography-Cet-BQdv.js";import{s as Y}from"./constants-Cmpxmn6w.js";import{F as G,cP as Me,dd as $e,E as Z,A as _e,C as Le,y as Ce,dr as te,dl as ie,w as Se,dh as ze}from"./@sddsjs/sdds_finai-InENm507.js";import{c as qe}from"./chartColors-GQhmEMJK.js";import{c as Te,C as Re}from"./chartPresentation-CMx3rqHi.js";import{q as Oe}from"./styled-components-CxzYahXk.js";import{a as Fe,c as Ke,X as Ie,Y as We,C as Be,b as J,d as ce,Z as Ge,D as He,e as O,f as H,g as Ue,h as Xe}from"./recharts-l9JGuUYh.js";import{t as Ye}from"./@salutejs/sdds-finai-C1wcwZ11.js";import{p as Ze}from"./@salutejs/plasma-icons-B7bnhNbY.js";const ee=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,l)=>({month:l+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function M(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function Je(e){const l=new Map(e.periods.map(o=>[o.month,o])),n=M(e.annualPlan);let s=0;return ee.map(o=>{var r;const{month:t}=o,u=t<=e.currentMonth?M((r=l.get(t))==null?void 0:r.actual):null;s=s===null||u===null?null:M(s+u);const i=n===null?null:n*(t/ee.length),d=s===null||i===null?null:M(s-i);return{...o,actual:u,cumulative:s,gap:d}})}function Qe(e){const l=new Map(e.periods.map(n=>[n.month,n]));return ee.map(n=>{const{month:s}=n,o=l.get(s),t=s<=e.currentMonth?M(o==null?void 0:o.actual):null,u=M(o==null?void 0:o.plan),i=t===null||u===null?null:M(t-u),d=t===null||u===null||u===0?null:M(t/u*100);return{...n,actual:t,plan:u,delta:i,percent:d}})}function fe(e,l,n){return l==="0"||l.startsWith("0,")?"accent":e>0===(n==="up")?"positive":"negative"}function ea({actual:e,cumulative:l,gap:n},s,o,t,u){const i=s.unit.trim()==="%"?s.unit:"";if(l===null)return{value:null,status:e===null?"Нет факта":"Нет накопленного факта",compactStatus:e===null?void 0:"Нет накопления",detail:e===null?void 0:"Факт за месяц есть, накопление недоступно"};if(n===null)return{value:null,status:Number.isFinite(s.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${$(z(l,t),s.unit)}`};const d=o?Q(Math.round(n)):Q(n,t),r=fe(n,d,u),m={accent:"идём по плану",positive:u==="down"?"ниже планового темпа":"опережаем план",negative:u==="down"?"выше планового темпа":"отстаём от плана"}[r];return{value:d,status:m,tone:r,detail:`накоплено ${$(z(l,t),i)} из ${$(z(s.annualPlan,t),i)}`}}function aa({actual:e,plan:l,delta:n,percent:s},o,t,u){if(e===null){const c=l===null?void 0:`план ${$(z(l,t),o)}`;return{value:null,status:"Нет факта",compactStatus:c,detail:c}}const i=z(e,t);if(n===null)return{value:i,status:l===null?"Нет плана":"Разница недоступна"};const d=Q(n,t),r=`${$(d,pe(o))} к плану`,m=fe(n,d,u);return s===null?{value:i,status:r,tone:m}:{value:i,status:`${z(Math.round(s)||0)}% плана`,detail:r,tone:m}}const ra=Oe(Re).attrs({$cardAccent:"var(--area-accent)"})`
  & {
    --area-accent: ${({$accent:e="blue"})=>qe[e]};
    flex: none;
    width: 250px;
    max-width: 100%;
    height: 250px;
    padding: 16px;
    color: ${G};
    ${Me}
    font-size: 14px;
    line-height: 1.3;
    letter-spacing: normal;
    font-variant-numeric: tabular-nums;
    overflow: ${({$hasPeriodSelect:e})=>e?"visible":"hidden"};
  }

  &[data-slot='m'],
  &[data-slot='l'] {
    width: 510px;
  }

  &[data-slot='l'] {
    height: 510px;
  }

  & .av-card-head {
    display: flex;
    flex: none;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }

  & .av-title {
    margin: 0;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 16px;
    line-height: 20px;
    font-weight: 600;
  }

  & .av-title [role='heading'] {
    letter-spacing: normal;
  }

  & .av-card-year {
    box-sizing: border-box;
    flex: none;
    max-width: 46%;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 4px 10px;
    border-radius: 999px;
    background: ${$e};
    white-space: nowrap;
    font-size: 12px;
    line-height: 16px;
  }

  & .av-card-body {
    display: grid;
    flex: 1;
    min-height: 0;
    grid-template-columns: minmax(0, 1fr) 32px;
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' '. .' 'readout open';
    column-gap: 8px;
    margin-top: 8px;
  }

  & .av-card-plot {
    grid-area: chart;
    min-width: 0;
    min-height: 0;
  }

  & .av-card-empty {
    display: grid;
    place-items: center;
    height: 132px;
    color: ${Z};
    text-align: center;
  }

  &[data-slot='m'] .av-card-empty {
    height: 186px;
  }

  &[data-slot='l'] .av-card-empty {
    height: 322px;
  }

  & .av-card-readout {
    grid-area: readout;
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 2px;
    color: ${Z};
  }

  & .av-card-period,
  & .av-card-status,
  & .av-card-detail,
  & .av-card-value > span,
  & .av-card-value > small {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .av-card-period,
  & .av-card-status {
    font-size: 14px;
    line-height: 18px;
  }

  & .av-card-detail {
    font-size: 12px;
    line-height: 16px;
  }

  & .av-card-status [data-tone] {
    font-weight: 600;
  }

  & .av-card-status [data-tone='positive'] {
    color: ${_e};
  }
  & .av-card-status [data-tone='negative'] {
    color: ${Le};
  }
  & .av-card-status [data-tone='accent'] {
    color: ${Ce};
  }

  & .av-card-compact-status {
    display: none;
  }

  & .av-card-value {
    display: flex;
    align-items: baseline;
    color: ${G};
    font-size: 40px;
    line-height: 46px;
    letter-spacing: -0.02em;
  }

  & .av-card-value > small {
    flex: 0 1 auto;
    max-width: 42%;
    color: ${Z};
    font-size: 14px;
    line-height: 1;
    letter-spacing: 0;
  }

  & .av-card-open {
    grid-area: open;
    align-self: end;
    justify-self: end;
    display: inline-grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
  }

  & button.av-card-open {
    background: var(--area-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--area-accent) 45%, transparent);
  }

  &[data-slot='s'] .av-card-body {
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' 'readout open';
  }

  &[data-slot='s'] .av-card-plot > * {
    max-height: 100%;
  }

  &[data-slot='s'] .av-card-readout {
    gap: 0;
  }

  &[data-slot='s']
    :is(
      .av-card-period,
      .av-card-detail,
      .av-card-status:not(.av-card-compact-status)
    ) {
    display: none;
  }

  &[data-slot='s'] .av-card-value {
    font-size: 32px;
    line-height: 38px;
  }

  &[data-slot='s'] .av-card-compact-status {
    display: flex;
    flex-wrap: wrap;
    column-gap: 12px;
    white-space: normal;
    overflow-wrap: anywhere;
    font-size: 12px;
    line-height: 16px;
  }

  &[data-slot='m'] .av-card-body {
    grid-template-columns: minmax(0, 1fr) 150px;
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'chart readout';
    column-gap: 16px;
    position: relative;
  }

  &[data-slot='m'] .av-card-readout {
    align-self: center;
  }

  &[data-slot='m'] .av-card-open {
    position: absolute;
    grid-area: auto;
    bottom: 0;
    right: 0;
  }

  ${Te}
`,B="__x",me=2,he=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,xe=f.createContext(null);function ta({payload:e,x:l,y:n}){var x,b;const s=f.useContext(xe),o=O();if(!s||!o)return null;const{labels:t,current:u,selected:i,ink:d}=s,r=Math.floor(Number((e==null?void 0:e.value)??0)),c=Ee(t,o.width/Math.max(1,t.length),(x=t[u??-1])==null?void 0:x.id,(b=t[i??-1])==null?void 0:b.id,void 0).find(p=>p.at===r);if(!c)return a.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:96,columnNumber:22},this);const P=c.text.length*12*.62/2,A=Math.min(o.x+o.width-P,Math.max(o.x+P,Number(l??0))),w=Number(n??0),v=c.mark==="selected"||c.mark==="current",N=c.future?.45:.62,h={fill:v?Ce:d,fontWeight:v?600:400,fillOpacity:v?1:N};return a.jsxDEV("text",{x:A,y:w+13,textAnchor:"middle",fontSize:12,...h,children:c.text},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:111,columnNumber:5},this)}const ia=e=>a.jsxDEV(ta,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:116,columnNumber:47},void 0),ne=(e,l)=>e==="deviation"?l+1:l+.5;function na({positive:e,negative:l,uid:n}){const s=O(),o=H();if(!s||!o)return null;const t=Math.min(1,Math.max(0,(Number(o(0))-s.y)/s.height)),u=(i,d,r)=>a.jsxDEV("linearGradient",{id:i,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:s.y,y2:s.y+s.height,children:[a.jsxDEV("stop",{offset:0,stopColor:e,stopOpacity:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:163,columnNumber:7},this),a.jsxDEV("stop",{offset:t,stopColor:e,stopOpacity:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:164,columnNumber:7},this),a.jsxDEV("stop",{offset:t,stopColor:l,stopOpacity:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:165,columnNumber:7},this),a.jsxDEV("stop",{offset:1,stopColor:l,stopOpacity:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:166,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:155,columnNumber:5},this);return a.jsxDEV("defs",{children:[u(`${n}-fill`,.24,.2),u(`${n}-stroke`,1,1)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:170,columnNumber:5},this)}function sa({uid:e,curve:l,values:n,plans:s}){const o=O(),t=Ue(),u=H();if(!o||!t||!u)return null;const i=d=>a.jsxDEV(Xe,{type:l,layout:"horizontal",points:d.map((r,m)=>({x:t(ne("gap",m))??null,y:r==null?null:u(r)??null})),baseLine:o.y},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:192,columnNumber:5},this);return a.jsxDEV("defs",{children:[a.jsxDEV("clipPath",{id:`${e}-above-fact`,children:i(n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:204,columnNumber:7},this),a.jsxDEV("clipPath",{id:`${e}-above-plan`,children:i(s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:205,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:203,columnNumber:5},this)}function oa({ink:e,mode:l,values:n,label:s,plans:o}){const t=O(),u=H();if(!t||!u)return null;const i={fontSize:12,fill:e,fillOpacity:.62};if(l==="deviation"){const r=Number(u(0)),m=n.slice(0,3).reduce((c,P)=>c+(P??0),0);return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("line",{x1:t.x,x2:t.x+t.width,y1:r,y2:r,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:228,columnNumber:9},this),a.jsxDEV("text",{x:t.x,y:m>=0?r+15:r-6,...i,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:237,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:227,columnNumber:7},this)}const d=o[0];return d==null?null:a.jsxDEV("text",{x:t.x,y:Number(u(d))-10,pointerEvents:"none",...i,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:246,columnNumber:5},this)}function la({labels:e,values:l,selected:n,mode:s,accent:o,positive:t,negative:u,interactive:i,hover:d,selectMissingPeriods:r,select:m}){const c=O(),P=H();if(!c||!P)return null;const A=l.length,w=c.width/A,v=n!=null?l[n]:void 0;let N=null;if(v!=null&&n!=null){const h=c.x+ne(s,n)*w,x=Number(P(v)),b=v>=0?t:u,p=s==="gap"?o:b;N=a.jsxDEV("g",{pointerEvents:"none",children:[s==="deviation"?a.jsxDEV("line",{x1:h,x2:h,y1:x,y2:Number(P(0)),stroke:p,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:301,columnNumber:11},this):a.jsxDEV("line",{x1:h,x2:h,y1:x,y2:c.y+c.height,stroke:p,strokeDasharray:"2 3"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:310,columnNumber:11},this),a.jsxDEV("circle",{cx:h,cy:x,r:8,fill:p,fillOpacity:.22},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:319,columnNumber:9},this),a.jsxDEV("circle",{cx:h,cy:x,r:4,fill:p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:320,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:299,columnNumber:7},this)}return a.jsxDEV(a.Fragment,{children:[N,i&&a.jsxDEV("g",{onMouseLeave:()=>d(void 0),children:l.map((h,x)=>{var b;return h==null&&!r?null:a.jsxDEV("rect",{className:"area-focus-hit",x:c.x+x*w,y:c.y,width:w,height:c.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>d(x),onClick:()=>m(x)},(b=e[x])==null?void 0:b.label,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:331,columnNumber:15},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:328,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:325,columnNumber:5},this)}const ua={top:10,right:0,bottom:0,left:0};function ae({data:e,categoryKey:l,series:n,title:s,height:o,motion:t,grid:u=!1,curve:i="monotone",deviation:d,gap:r,selectedIndex:m,onSelect:c,onHover:P,currentIndex:A,selectMissingPeriods:w=!1}){var se;const v=f.useId().replace(/:/g,""),N=d?"deviation":"gap",h=(r==null?void 0:r.fact)??((se=n[0])==null?void 0:se.key)??"",x=r==null?void 0:r.plan,b=G,p=n.find(C=>C.key===h),F=(p==null?void 0:p.strokeColor)??(p==null?void 0:p.color)??b,{positive:_,negative:D}=d??r??{positive:ie,negative:te},y=e.length,L=f.useMemo(()=>N==="deviation"?[{[B]:0,[h]:0},...e.map((C,k)=>({...C,[B]:k+1}))]:e.map((C,k)=>({...C,[B]:ne("gap",k)})),[e,N,h]),E=f.useMemo(()=>e.map(C=>he(C[h])),[e,h]),q=f.useMemo(()=>e.map(C=>he(C[x??""])),[e,x]),S=f.useMemo(()=>e.map((C,k)=>({id:String(k),label:String(C[l]??""),isFuture:A!==void 0&&k>A})),[e,l,A]),U=f.useMemo(()=>[0,y],[y]),K=f.useMemo(()=>Array.from({length:y},(C,k)=>k+.5),[y]),g=f.useMemo(()=>{const C=(N==="deviation"?E:[...E,...q]).filter(W=>W!=null);if(!C.length)return[0,1];if(N==="deviation"){const W=Math.min(0,...C),le=Math.max(0,...C),ue=(le-W)*.18||1;return[W-ue,le+ue]}const k=Math.min(...C),j=Math.max(...C),oe=(j-k)*.2||Math.abs(k)*.2||1;return[k-oe*1.6,j+oe]},[N,E,q]),V=m!=null&&m>=0&&m<y&&(w||E[m]!=null)?m:void 0,T=A!=null&&A>=0&&A<y?A:void 0,ge=f.useMemo(()=>({labels:S,selected:V,current:T,ink:b}),[S,V,T,b]),X=f.useRef({onSelect:c,onHover:P});X.current={onSelect:c,onHover:P};const Pe=f.useCallback(C=>{var k,j;return(j=(k=X.current).onHover)==null?void 0:j.call(k,C)},[]),Ae=f.useCallback(C=>{var k,j;return(j=(k=X.current).onSelect)==null?void 0:j.call(k,C)},[]),I={labels:S,mode:N,values:E,plans:q,selected:V,positive:_,negative:D,accent:F,ink:b,uid:v,label:d?d.zeroLabel??"По плану":(r==null?void 0:r.planLabel)??"План",hover:Pe,select:Ae,interactive:!!(c||P),selectMissingPeriods:w},R={isAnimationActive:t?"auto":!1,animationDuration:700};return a.jsxDEV(xe.Provider,{value:ge,children:a.jsxDEV("div",{style:{height:o,width:"100%"},children:a.jsxDEV(Fe,{width:"100%",height:"100%",children:a.jsxDEV(Ke,{accessibilityLayer:!1,data:L,margin:ua,"aria-label":s,children:[a.jsxDEV(Ie,{type:"number",dataKey:B,domain:U,ticks:K,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:ia},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:499,columnNumber:13},this),a.jsxDEV(We,{hide:!0,domain:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:511,columnNumber:13},this),u&&a.jsxDEV(Be,{stroke:Se,strokeOpacity:.3,verticalValues:[3,6,9]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:514,columnNumber:15},this),N==="deviation"?a.jsxDEV(na,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:521,columnNumber:15},this):a.jsxDEV(sa,{...I,curve:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:523,columnNumber:15},this),a.jsxDEV(oa,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:525,columnNumber:13},this),N==="deviation"?a.jsxDEV(J,{dataKey:h,name:(p==null?void 0:p.label)??h,type:i,baseValue:0,fill:`url(#${v}-fill)`,fillOpacity:1,stroke:`url(#${v}-stroke)`,strokeWidth:me,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:527,columnNumber:15},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(J,{dataKey:h,type:i,baseValue:g[0],clipPath:`url(#${v}-above-plan)`,fill:_,fillOpacity:.3,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:545,columnNumber:17},this),a.jsxDEV(J,{dataKey:x,type:i,baseValue:g[0],clipPath:`url(#${v}-above-fact)`,fill:D,fillOpacity:.26,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:559,columnNumber:17},this),a.jsxDEV(ce,{dataKey:x,name:"План",type:i,stroke:b,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:573,columnNumber:17},this),a.jsxDEV(ce,{dataKey:h,name:(p==null?void 0:p.label)??h,type:i,stroke:F,strokeWidth:me,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:585,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:544,columnNumber:15},this),a.jsxDEV(Ge,{zIndex:He.label+1,children:a.jsxDEV(la,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:601,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:600,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:493,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:492,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:491,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:490,columnNumber:5},this)}try{ae.displayName="AreaPlot",ae.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:null,description:"",name:"motion",required:!0,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"{ positive: string; negative: string; zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"{ positive: string; negative: string; fact: string; plan: string; planLabel?: string; }"}},curve:{defaultValue:{value:"monotone"},description:"",name:"curve",required:!1,type:{name:"enum",value:[{value:'"linear"'},{value:'"monotone"'}]}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const ke={s:132,m:186,l:322},da=G,Ne={positive:ie,negative:te},ve={positive:te,negative:ie};function be({size:e="s",action:l,headerSelect:n,appearance:s,motion:o=!0,title:t,unit:u,year:i,currentMonth:d,rows:r,plot:m,empty:c,readout:P}){var K;const[A,w]=f.useState(),[v,N]=f.useState(),h=n==null?void 0:n.value,[x,b]=f.useState({year:i,periodId:h});(x.year!==i||x.periodId!==h)&&(b({year:i,periodId:h}),w(void 0),N(void 0));const p=Math.max(0,r.findIndex(g=>g.month===d)),F=v??A??((K=r[p])==null?void 0:K.month),_=r.findIndex(g=>g.month===F),D=r[_];if(!D)return null;const{value:y,status:L,detail:E,compactStatus:q=L,tone:S}=P(D),{curve:U}={curve:"smooth",...s};return a.jsxDEV("div",{className:"av-card-body",children:[m?a.jsxDEV("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":r.length,"aria-valuenow":D.month,"aria-valuetext":[D.fullLabel,y===null?void 0:$(y,u),L,E].filter(Boolean).join(", "),onKeyDown:g=>{var T;const V={ArrowLeft:_-1,ArrowRight:_+1,Home:0,End:r.length-1}[g.key];V===void 0||!m||(g.preventDefault(),N(void 0),w((T=r[Math.max(0,Math.min(r.length-1,V))])==null?void 0:T.month))},children:a.jsxDEV(ae,{...m,title:t,categoryKey:"label",height:ke[e],grid:e==="l",motion:o,curve:U==="smooth"?"monotone":"linear",currentIndex:p,selectedIndex:_,selectMissingPeriods:!0,onSelect:g=>{var V;return w((V=r[g])==null?void 0:V.month)},onHover:g=>{var V;return N(g===void 0||(V=r[g])==null?void 0:V.month)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:126,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:95,columnNumber:9},this):a.jsxDEV("div",{className:"av-card-plot av-card-empty",children:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:146,columnNumber:9},this),a.jsxDEV("div",{className:"av-card-readout",children:[a.jsxDEV("span",{className:"av-card-period",title:`${D.fullLabel} ${i}`,children:[D.fullLabel," ",i]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:149,columnNumber:9},this),a.jsxDEV("div",{className:"av-card-value",title:y===null?void 0:$(y,u),children:[a.jsxDEV("span",{children:y??"—"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:159,columnNumber:11},this),y!==null&&u&&a.jsxDEV("small",{children:$("",u)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:160,columnNumber:38},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:155,columnNumber:9},this),a.jsxDEV("span",{className:"av-card-status",title:L,children:a.jsxDEV("span",{"data-tone":S,children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:163,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:162,columnNumber:9},this),a.jsxDEV("span",{className:"av-card-status av-card-compact-status",title:[D.fullLabel,L,E].filter(Boolean).join(", "),children:[a.jsxDEV("span",{children:D.fullLabel},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:171,columnNumber:11},this)," ",a.jsxDEV("span",{"data-tone":S,children:q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:172,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:165,columnNumber:9},this),E&&a.jsxDEV("span",{className:"av-card-detail",title:E,children:E},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:175,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:148,columnNumber:7},this),l&&a.jsxDEV(Ye,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":l.label,onClick:()=>l.onClick(),contentLeft:a.jsxDEV(Ze,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:190,columnNumber:24},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:181,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:93,columnNumber:5},this)}function ca({data:e,wholeDeviation:l=!1,valueDigits:n,better:s="up",...o}){const t=f.useMemo(()=>Je(e),[e]),u=f.useMemo(()=>t.map(({label:r,gap:m})=>({label:r,gap:m})),[t]),i=s==="down"?ve:Ne,d=t.some(({gap:r})=>r!==null)?{data:u,series:[{key:"gap",label:"Отклонение от темпа",color:i.positive}],deviation:i}:null;return a.jsxDEV(be,{...o,title:e.title,unit:pe(e.unit),year:e.year,currentMonth:e.currentMonth,rows:t,plot:d,empty:"Нет данных для расчёта темпа",readout:r=>ea(r,e,l,n,s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:221,columnNumber:5},this)}function ma({data:e,valueDigits:l,better:n="up",...s}){const o=f.useMemo(()=>Qe(e),[e]),t=f.useMemo(()=>o.map(({label:i,actual:d,plan:r})=>({label:i,actual:d,plan:r})),[o]),u=o.some(({actual:i,plan:d})=>i!==null||d!==null)?{data:t,series:[{key:"actual",label:"Факт",color:ze},{key:"plan",label:"План",color:da,dash:"3 4"}],gap:{fact:"actual",plan:"plan",...n==="down"?ve:Ne}}:null;return a.jsxDEV(be,{...s,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:o,plot:u,empty:"Нет факта и плана",readout:i=>aa(i,e.unit,l,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:266,columnNumber:5},this)}const re=f.forwardRef((e,l)=>{const{size:n="s",className:s,accent:o,headerSelect:t,periodLabel:u,data:i}=e,d=ye(e),r=i==null?void 0:i.title,m=u??(i?String(i.year):void 0);let c;return d?c=a.jsxDEV(we,{loadState:e.loadState,onRetry:e.onRetry,children:a.jsxDEV("div",{className:"av-card-body",children:[a.jsxDEV("div",{className:"av-card-plot",children:a.jsxDEV(Ve,{"data-chart-placeholder":"plot",width:"100%",height:ke[n]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:299,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:298,columnNumber:13},void 0),a.jsxDEV("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:a.jsxDEV(de,{width:n==="s"?"42%":"70%",height:n==="s"?Y.x16:Y.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:306,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:305,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:297,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:296,columnNumber:9},void 0):c=e.variant==="pace"?a.jsxDEV(ca,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:317,columnNumber:11},void 0):a.jsxDEV(ma,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:319,columnNumber:11},void 0),a.jsxDEV(ra,{ref:l,className:s,"aria-label":r,"data-slot":n,$accent:o,$hasPeriodSelect:t!==void 0,children:[a.jsxDEV("header",{className:"av-card-head",children:[r!==void 0&&a.jsxDEV("div",{className:"av-title",children:a.jsxDEV(je,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:r,children:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:334,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:333,columnNumber:13},void 0),r===void 0&&e.loadState==="loading"&&a.jsxDEV(de,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:Y.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:347,columnNumber:13},void 0),t?a.jsxDEV(De,{...t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:355,columnNumber:13},void 0):m&&a.jsxDEV("span",{className:"av-card-year",title:m,children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:358,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:331,columnNumber:9},void 0),c]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:323,columnNumber:7},void 0)});re.displayName="AreaPlanCard";try{re.displayName="AreaPlanCard",re.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}export{re as A};
