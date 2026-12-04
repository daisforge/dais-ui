import{r as C,b as a}from"./react-UEdzNlUe.js";import{i as we,C as Ve,a as De,b as me}from"./chartCardState-D4Aui0jh.js";import{C as Ee}from"./chartPeriodSelect-DrXciXpz.js";import{w as S,b as z,c as ae,d as Ce,g as je}from"./chartUtils-DSf3bq4H.js";import{a as Me}from"./Typography-DhKEMuEZ.js";import{s as J}from"./constants-Cmpxmn6w.js";import{F as H,cP as $e,dd as _e,E as Q,A as Le,C as Se,y as fe,dr as ne,dl as se,w as qe,dh as ze}from"./@sddsjs/sdds_finai-InENm507.js";import{c as Te}from"./chartColors-GQhmEMJK.js";import{c as Re,C as Oe}from"./chartPresentation-BNzRo4ib.js";import{q as Fe}from"./styled-components-CxzYahXk.js";import{a as Ke,c as Ie,X as Ge,Y as We,C as Be,b as ee,d as he,Z as He,D as Ue,e as K,f as U,g as Xe,h as Ye}from"./recharts-l9JGuUYh.js";import{t as Ze}from"./@salutejs/sdds-finai-C1wcwZ11.js";import{p as Je}from"./@salutejs/plasma-icons-B7bnhNbY.js";const re=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,o)=>({month:o+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function L(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function Qe(e){const o=new Map(e.periods.map(n=>[n.month,n])),i=L(e.annualPlan);let l=0;return re.map(n=>{var r;const{month:t}=n,u=t<=e.currentMonth?L((r=o.get(t))==null?void 0:r.actual):null;l=l===null||u===null?null:L(l+u);const s=i===null?null:i*(t/re.length),c=l===null||s===null?null:L(l-s);return{...n,actual:u,cumulative:l,gap:c}})}function ea(e){const o=new Map(e.periods.map(i=>[i.month,i]));return re.map(i=>{const{month:l}=i,n=o.get(l),t=l<=e.currentMonth?L(n==null?void 0:n.actual):null,u=L(n==null?void 0:n.plan),s=t===null||u===null?null:L(t-u),c=t===null||u===null||u===0?null:L(t/u*100);return{...i,actual:t,plan:u,delta:s,percent:c}})}function xe(e,o,i){return o==="0"||o.startsWith("0,")?"accent":e>0===(i==="up")?"positive":"negative"}function aa({actual:e,cumulative:o,gap:i},l,n,t,u){const s=l.unit.trim()==="%"?l.unit:"";if(o===null)return{value:null,status:e===null?"Нет факта":"Нет накопленного факта",compactStatus:e===null?void 0:"Нет накопления",detail:e===null?void 0:"Факт за месяц есть, накопление недоступно"};if(i===null)return{value:null,status:Number.isFinite(l.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${S(z(o,t),l.unit)}`};const c=n?ae(Math.round(i)):ae(i,t),r=xe(i,c,u),m={accent:"идём по плану",positive:u==="down"?"ниже планового темпа":"опережаем план",negative:u==="down"?"выше планового темпа":"отстаём от плана"}[r];return{value:c,status:m,tone:r,detail:`накоплено ${S(z(o,t),s)} из ${S(z(l.annualPlan,t),s)}`}}function ra({actual:e,plan:o,delta:i,percent:l},n,t,u){if(e===null){const d=o===null?void 0:`план ${S(z(o,t),n)}`;return{value:null,status:"Нет факта",compactStatus:d,detail:d}}const s=z(e,t);if(i===null)return{value:s,status:o===null?"Нет плана":"Разница недоступна"};const c=ae(i,t),r=`${S(c,Ce(n))} к плану`,m=xe(i,c,u);return l===null?{value:s,status:r,tone:m}:{value:s,status:`${z(Math.round(l)||0)}% плана`,detail:r,tone:m}}const ta=Fe(Oe).attrs({$cardAccent:"var(--area-accent)"})`
  & {
    --area-accent: ${({$accent:e="blue"})=>Te[e]};
    flex: none;
    width: 250px;
    max-width: 100%;
    height: 250px;
    padding: 16px;
    color: ${H};
    ${$e}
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
    background: ${_e};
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
    color: ${Q};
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
    color: ${Q};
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
    color: ${Le};
  }
  & .av-card-status [data-tone='negative'] {
    color: ${Se};
  }
  & .av-card-status [data-tone='accent'] {
    color: ${fe};
  }

  & .av-card-compact-status {
    display: none;
  }

  & .av-card-value {
    display: flex;
    align-items: baseline;
    color: ${H};
    font-size: 40px;
    line-height: 46px;
    letter-spacing: -0.02em;
  }

  & .av-card-value > small {
    flex: 0 1 auto;
    max-width: 42%;
    color: ${Q};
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

  ${Re}
`,ia={curve:"smooth",stroke:2,fill:.5},B="__x",pe=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,ke=C.createContext(null);function na({payload:e,x:o,y:i}){var h,k;const l=C.useContext(ke),n=K();if(!l||!n)return null;const{labels:t,current:u,selected:s,ink:c}=l,r=Math.floor(Number((e==null?void 0:e.value)??0)),d=je(t,n.width/Math.max(1,t.length),(h=t[u??-1])==null?void 0:h.id,(k=t[s??-1])==null?void 0:k.id,void 0).find(P=>P.at===r);if(!d)return a.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:97,columnNumber:22},this);const f=d.text.length*12*.62/2,A=Math.min(n.x+n.width-f,Math.max(n.x+f,Number(o??0))),y=Number(i??0),v=d.mark==="selected"||d.mark==="current",D=d.future?.45:.62,x={fill:v?fe:c,fontWeight:v?600:400,fillOpacity:v?1:D};return a.jsxDEV("text",{x:A,y:y+13,textAnchor:"middle",fontSize:12,...x,children:d.text},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:112,columnNumber:5},this)}const sa=e=>a.jsxDEV(na,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:117,columnNumber:47},void 0),oe=(e,o)=>e==="deviation"?o+1:o+.5;function oa({positive:e,negative:o,uid:i,fill:l}){const n=K(),t=U();if(!n||!t)return null;const u=Math.min(1,Math.max(0,(Number(t(0))-n.y)/n.height)),s=(c,r,m)=>a.jsxDEV("linearGradient",{id:c,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:n.y,y2:n.y+n.height,children:[a.jsxDEV("stop",{offset:0,stopColor:e,stopOpacity:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:166,columnNumber:7},this),a.jsxDEV("stop",{offset:u,stopColor:e,stopOpacity:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:167,columnNumber:7},this),a.jsxDEV("stop",{offset:u,stopColor:o,stopOpacity:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:168,columnNumber:7},this),a.jsxDEV("stop",{offset:1,stopColor:o,stopOpacity:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:169,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:158,columnNumber:5},this);return a.jsxDEV("defs",{children:[s(`${i}-fill`,Math.min(1,.48*l),Math.min(1,.4*l)),s(`${i}-stroke`,1,1)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:173,columnNumber:5},this)}function la({uid:e,curve:o,values:i,plans:l}){const n=K(),t=Xe(),u=U();if(!n||!t||!u)return null;const s=c=>a.jsxDEV(Ye,{type:o,layout:"horizontal",points:c.map((r,m)=>({x:t(oe("gap",m))??null,y:r==null?null:u(r)??null})),baseLine:n.y},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:199,columnNumber:5},this);return a.jsxDEV("defs",{children:[a.jsxDEV("clipPath",{id:`${e}-above-fact`,children:s(i)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:211,columnNumber:7},this),a.jsxDEV("clipPath",{id:`${e}-above-plan`,children:s(l)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:212,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:210,columnNumber:5},this)}function ua({ink:e,mode:o,values:i,label:l,plans:n}){const t=K(),u=U();if(!t||!u)return null;const s={fontSize:12,fill:e,fillOpacity:.62};if(o==="deviation"){const r=Number(u(0)),m=i.slice(0,3).reduce((d,f)=>d+(f??0),0);return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("line",{x1:t.x,x2:t.x+t.width,y1:r,y2:r,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:235,columnNumber:9},this),a.jsxDEV("text",{x:t.x,y:m>=0?r+15:r-6,...s,children:l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:244,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:234,columnNumber:7},this)}const c=n[0];return c==null?null:a.jsxDEV("text",{x:t.x,y:Number(u(c))-10,pointerEvents:"none",...s,children:l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:253,columnNumber:5},this)}function da({labels:e,values:o,selected:i,mode:l,accent:n,positive:t,negative:u,interactive:s,hover:c,selectMissingPeriods:r,select:m}){const d=K(),f=U();if(!d||!f)return null;const A=o.length,y=d.width/A,v=i!=null?o[i]:void 0;let D=null;if(v!=null&&i!=null){const x=d.x+oe(l,i)*y,h=Number(f(v)),k=v>=0?t:u,P=l==="gap"?n:k;D=a.jsxDEV("g",{pointerEvents:"none",children:[l==="deviation"?a.jsxDEV("line",{x1:x,x2:x,y1:h,y2:Number(f(0)),stroke:P,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:308,columnNumber:11},this):a.jsxDEV("line",{x1:x,x2:x,y1:h,y2:d.y+d.height,stroke:P,strokeDasharray:"2 3"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:317,columnNumber:11},this),a.jsxDEV("circle",{cx:x,cy:h,r:8,fill:P,fillOpacity:.22},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:326,columnNumber:9},this),a.jsxDEV("circle",{cx:x,cy:h,r:4,fill:P},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:327,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:306,columnNumber:7},this)}return a.jsxDEV(a.Fragment,{children:[D,s&&a.jsxDEV("g",{onMouseLeave:()=>c(void 0),children:o.map((x,h)=>{var k;return x==null&&!r?null:a.jsxDEV("rect",{className:"area-focus-hit",x:d.x+h*y,y:d.y,width:y,height:d.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>c(h),onClick:()=>m(h)},(k=e[h])==null?void 0:k.label,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:338,columnNumber:15},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:335,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:332,columnNumber:5},this)}const ca={top:10,right:0,bottom:0,left:0};function te({data:e,categoryKey:o,series:i,title:l,height:n,motion:t,grid:u=!1,strokeWidth:s=2,curve:c="monotone",opacity:r=.5,deviation:m,gap:d,selectedIndex:f,onSelect:A,onHover:y,currentIndex:v,selectMissingPeriods:D=!1}){var le;const x=C.useId().replace(/:/g,""),h=m?"deviation":"gap",k=(d==null?void 0:d.fact)??((le=i[0])==null?void 0:le.key)??"",P=d==null?void 0:d.plan,q=H,b=i.find(p=>p.key===k),E=(b==null?void 0:b.strokeColor)??(b==null?void 0:b.color)??q,{positive:j,negative:M}=m??d??{positive:se,negative:ne},w=e.length,X=C.useMemo(()=>h==="deviation"?[{[B]:0,[k]:0},...e.map((p,N)=>({...p,[B]:N+1}))]:e.map((p,N)=>({...p,[B]:oe("gap",N)})),[e,h,k]),$=C.useMemo(()=>e.map(p=>pe(p[k])),[e,k]),T=C.useMemo(()=>e.map(p=>pe(p[P??""])),[e,P]),R=C.useMemo(()=>e.map((p,N)=>({id:String(N),label:String(p[o]??""),isFuture:v!==void 0&&N>v})),[e,o,v]),Y=C.useMemo(()=>[0,w],[w]),I=C.useMemo(()=>Array.from({length:w},(p,N)=>N+.5),[w]),g=C.useMemo(()=>{const p=(h==="deviation"?$:[...$,...T]).filter(W=>W!=null);if(!p.length)return[0,1];if(h==="deviation"){const W=Math.min(0,...p),de=Math.max(0,...p),ce=(de-W)*.18||1;return[W-ce,de+ce]}const N=Math.min(...p),_=Math.max(...p),ue=(_-N)*.2||Math.abs(N)*.2||1;return[N-ue*1.6,_+ue]},[h,$,T]),V=f!=null&&f>=0&&f<w&&(D||$[f]!=null)?f:void 0,O=v!=null&&v>=0&&v<w?v:void 0,Pe=C.useMemo(()=>({labels:R,selected:V,current:O,ink:q}),[R,V,O,q]),Z=C.useRef({onSelect:A,onHover:y});Z.current={onSelect:A,onHover:y};const Ae=C.useCallback(p=>{var N,_;return(_=(N=Z.current).onHover)==null?void 0:_.call(N,p)},[]),ye=C.useCallback(p=>{var N,_;return(_=(N=Z.current).onSelect)==null?void 0:_.call(N,p)},[]),G={labels:R,mode:h,values:$,plans:T,selected:V,positive:j,negative:M,accent:E,ink:q,fill:r,uid:x,label:m?m.zeroLabel??"По плану":(d==null?void 0:d.planLabel)??"План",hover:Ae,select:ye,interactive:!!(A||y),selectMissingPeriods:D},F={isAnimationActive:t?"auto":!1,animationDuration:700};return a.jsxDEV(ke.Provider,{value:Pe,children:a.jsxDEV("div",{style:{height:n,width:"100%"},children:a.jsxDEV(Ke,{width:"100%",height:"100%",children:a.jsxDEV(Ie,{accessibilityLayer:!1,data:X,margin:ca,"aria-label":l,children:[a.jsxDEV(Ge,{type:"number",dataKey:B,domain:Y,ticks:I,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:sa},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:509,columnNumber:13},this),a.jsxDEV(We,{hide:!0,domain:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:521,columnNumber:13},this),u&&a.jsxDEV(Be,{stroke:qe,strokeOpacity:.3,verticalValues:[3,6,9]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:524,columnNumber:15},this),h==="deviation"?a.jsxDEV(oa,{...G},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:531,columnNumber:15},this):a.jsxDEV(la,{...G,curve:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:533,columnNumber:15},this),a.jsxDEV(ua,{...G},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:535,columnNumber:13},this),h==="deviation"?a.jsxDEV(ee,{dataKey:k,name:(b==null?void 0:b.label)??k,type:c,baseValue:0,fill:`url(#${x}-fill)`,fillOpacity:1,stroke:`url(#${x}-stroke)`,strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:537,columnNumber:15},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(ee,{dataKey:k,type:c,baseValue:g[0],clipPath:`url(#${x}-above-plan)`,fill:j,fillOpacity:Math.min(1,.6*r),stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:555,columnNumber:17},this),a.jsxDEV(ee,{dataKey:P,type:c,baseValue:g[0],clipPath:`url(#${x}-above-fact)`,fill:M,fillOpacity:Math.min(1,.52*r),stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:569,columnNumber:17},this),a.jsxDEV(he,{dataKey:P,name:"План",type:c,stroke:q,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:583,columnNumber:17},this),a.jsxDEV(he,{dataKey:k,name:(b==null?void 0:b.label)??k,type:c,stroke:E,strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:595,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:554,columnNumber:15},this),a.jsxDEV(He,{zIndex:Ue.label+1,children:a.jsxDEV(da,{...G},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:611,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:610,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:503,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:502,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:501,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:500,columnNumber:5},this)}try{te.displayName="AreaPlot",te.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:null,description:"",name:"motion",required:!0,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"{ positive: string; negative: string; zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"{ positive: string; negative: string; fact: string; plan: string; planLabel?: string; }"}},strokeWidth:{defaultValue:{value:"2"},description:"",name:"strokeWidth",required:!1,type:{name:"number"}},curve:{defaultValue:{value:"monotone"},description:"",name:"curve",required:!1,type:{name:"enum",value:[{value:'"linear"'},{value:'"monotone"'}]}},opacity:{defaultValue:{value:"0.5"},description:"",name:"opacity",required:!1,type:{name:"number"}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const Ne={s:132,m:186,l:322},ma=H,ve={positive:se,negative:ne},be={positive:ne,negative:se};function ge({size:e="s",action:o,headerSelect:i,appearance:l,motion:n=!0,title:t,unit:u,year:s,currentMonth:c,rows:r,plot:m,empty:d,readout:f}){var I;const[A,y]=C.useState(),[v,D]=C.useState(),x=i==null?void 0:i.value,[h,k]=C.useState({year:s,periodId:x});(h.year!==s||h.periodId!==x)&&(k({year:s,periodId:x}),y(void 0),D(void 0));const P=Math.max(0,r.findIndex(g=>g.month===c)),q=v??A??((I=r[P])==null?void 0:I.month),b=r.findIndex(g=>g.month===q),E=r[b];if(!E)return null;const{value:j,status:M,detail:w,compactStatus:X=M,tone:$}=f(E),{curve:T,stroke:R,fill:Y}={...ia,...l};return a.jsxDEV("div",{className:"av-card-body",children:[m?a.jsxDEV("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":r.length,"aria-valuenow":E.month,"aria-valuetext":[E.fullLabel,j===null?void 0:S(j,u),M,w].filter(Boolean).join(", "),onKeyDown:g=>{var O;const V={ArrowLeft:b-1,ArrowRight:b+1,Home:0,End:r.length-1}[g.key];V===void 0||!m||(g.preventDefault(),D(void 0),y((O=r[Math.max(0,Math.min(r.length-1,V))])==null?void 0:O.month))},children:a.jsxDEV(te,{...m,title:t,categoryKey:"label",height:Ne[e],grid:e==="l",motion:n,curve:T==="smooth"?"monotone":"linear",strokeWidth:R,opacity:Y,currentIndex:P,selectedIndex:b,selectMissingPeriods:!0,onSelect:g=>{var V;return y((V=r[g])==null?void 0:V.month)},onHover:g=>{var V;return D(g===void 0||(V=r[g])==null?void 0:V.month)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:130,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:99,columnNumber:9},this):a.jsxDEV("div",{className:"av-card-plot av-card-empty",children:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:152,columnNumber:9},this),a.jsxDEV("div",{className:"av-card-readout",children:[a.jsxDEV("span",{className:"av-card-period",title:`${E.fullLabel} ${s}`,children:[E.fullLabel," ",s]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:155,columnNumber:9},this),a.jsxDEV("div",{className:"av-card-value",title:j===null?void 0:S(j,u),children:[a.jsxDEV("span",{children:j??"—"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:165,columnNumber:11},this),j!==null&&u&&a.jsxDEV("small",{children:S("",u)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:166,columnNumber:38},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:161,columnNumber:9},this),a.jsxDEV("span",{className:"av-card-status",title:M,children:a.jsxDEV("span",{"data-tone":$,children:M},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:169,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:168,columnNumber:9},this),a.jsxDEV("span",{className:"av-card-status av-card-compact-status",title:[E.fullLabel,M,w].filter(Boolean).join(", "),children:[a.jsxDEV("span",{children:E.fullLabel},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:177,columnNumber:11},this)," ",a.jsxDEV("span",{"data-tone":$,children:X},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:178,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:171,columnNumber:9},this),w&&a.jsxDEV("span",{className:"av-card-detail",title:w,children:w},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:181,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:154,columnNumber:7},this),o&&a.jsxDEV(Ze,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":o.label,onClick:()=>o.onClick(),contentLeft:a.jsxDEV(Je,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:196,columnNumber:24},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:187,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:97,columnNumber:5},this)}function ha({data:e,wholeDeviation:o=!1,valueDigits:i,better:l="up",...n}){const t=C.useMemo(()=>Qe(e),[e]),u=C.useMemo(()=>t.map(({label:r,gap:m})=>({label:r,gap:m})),[t]),s=l==="down"?be:ve,c=t.some(({gap:r})=>r!==null)?{data:u,series:[{key:"gap",label:"Отклонение от темпа",color:s.positive}],deviation:s}:null;return a.jsxDEV(ge,{...n,title:e.title,unit:Ce(e.unit),year:e.year,currentMonth:e.currentMonth,rows:t,plot:c,empty:"Нет данных для расчёта темпа",readout:r=>aa(r,e,o,i,l)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:227,columnNumber:5},this)}function pa({data:e,valueDigits:o,better:i="up",...l}){const n=C.useMemo(()=>ea(e),[e]),t=C.useMemo(()=>n.map(({label:s,actual:c,plan:r})=>({label:s,actual:c,plan:r})),[n]),u=n.some(({actual:s,plan:c})=>s!==null||c!==null)?{data:t,series:[{key:"actual",label:"Факт",color:ze},{key:"plan",label:"План",color:ma,dash:"3 4"}],gap:{fact:"actual",plan:"plan",...i==="down"?be:ve}}:null;return a.jsxDEV(ge,{...l,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:n,plot:u,empty:"Нет факта и плана",readout:s=>ra(s,e.unit,o,i)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:272,columnNumber:5},this)}const ie=C.forwardRef((e,o)=>{const{size:i="s",className:l,cardRadius:n,accent:t,cardGlow:u,headerSelect:s,periodLabel:c,data:r}=e,m=we(e),d=r==null?void 0:r.title,f=c??(r?String(r.year):void 0);let A;return m?A=a.jsxDEV(Ve,{loadState:e.loadState,onRetry:e.onRetry,children:a.jsxDEV("div",{className:"av-card-body",children:[a.jsxDEV("div",{className:"av-card-plot",children:a.jsxDEV(De,{"data-chart-placeholder":"plot",width:"100%",height:Ne[i]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:307,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:306,columnNumber:13},void 0),a.jsxDEV("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:a.jsxDEV(me,{width:i==="s"?"42%":"70%",height:i==="s"?J.x16:J.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:314,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:313,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:305,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:304,columnNumber:9},void 0):A=e.variant==="pace"?a.jsxDEV(ha,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:325,columnNumber:11},void 0):a.jsxDEV(pa,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:327,columnNumber:11},void 0),a.jsxDEV(ta,{ref:o,className:l,"aria-label":d,"data-slot":i,$radius:n,$accent:t,$glow:u,$hasPeriodSelect:s!==void 0,children:[a.jsxDEV("header",{className:"av-card-head",children:[d!==void 0&&a.jsxDEV("div",{className:"av-title",children:a.jsxDEV(Me,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:d,children:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:344,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:343,columnNumber:13},void 0),d===void 0&&e.loadState==="loading"&&a.jsxDEV(me,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:J.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:357,columnNumber:13},void 0),s?a.jsxDEV(Ee,{...s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:365,columnNumber:13},void 0):f&&a.jsxDEV("span",{className:"av-card-year",title:f,children:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:368,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:341,columnNumber:9},void 0),A]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:331,columnNumber:7},void 0)});ie.displayName="AreaPlanCard";try{ie.displayName="AreaPlanCard",ie.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}export{ie as A};
