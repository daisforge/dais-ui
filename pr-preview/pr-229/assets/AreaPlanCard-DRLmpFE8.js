import{r as C,b as a}from"./react-UEdzNlUe.js";import{i as De,C as Ee,a as je,b as me}from"./chartCardState-BbPcaZHU.js";import{C as Me}from"./chartPeriodSelect-Dz2LKgvx.js";import{w as L,b as q,c as ae,d as fe,g as $e}from"./chartUtils-DSf3bq4H.js";import{a as _e}from"./Typography-DrlNCYPs.js";import{s as J}from"./constants-Cn9HIX1x.js";import{F as B,cP as Le,dd as Se,E as Q,A as ze,C as qe,y as xe,dh as R,w as Te,dl as F,dE as ne}from"./@sddsjs/sdds_finai-Dje_i9XU.js";import{c as Re}from"./chartColors-CXVb3iud.js";import{c as Fe,C as Oe,P as Ke}from"./chartPresentation-DXf7JrGu.js";import{q as Ie}from"./styled-components-CxzYahXk.js";import{a as We,c as Ge,X as Be,Y as He,C as Ue,b as ee,d as he,Z as Xe,D as Ze,e as O,f as H,g as Ye,h as Je}from"./recharts-l9JGuUYh.js";import{t as Qe}from"./@salutejs/sdds-finai-D9V7Q0dR.js";import{p as ea}from"./@salutejs/plasma-icons-B7bnhNbY.js";const re=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,o)=>({month:o+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function _(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function aa(e){const o=new Map(e.periods.map(s=>[s.month,s])),n=_(e.annualPlan);let t=0;return re.map(s=>{var u;const{month:i}=s,d=i<=e.currentMonth?_((u=o.get(i))==null?void 0:u.actual):null;t=t===null||d===null?null:_(t+d);const r=n===null?null:n*(i/re.length),l=t===null||r===null?null:_(t-r);return{...s,actual:d,cumulative:t,gap:l}})}function ra(e){const o=new Map(e.periods.map(n=>[n.month,n]));return re.map(n=>{const{month:t}=n,s=o.get(t),i=t<=e.currentMonth?_(s==null?void 0:s.actual):null,d=_(s==null?void 0:s.plan),r=i===null||d===null?null:_(i-d),l=i===null||d===null||d===0?null:_(i/d*100);return{...n,actual:i,plan:d,delta:r,percent:l}})}function ke(e,o){return e===null||!o?void 0:e===0||e>0===(o==="up")?"positive":"negative"}function ve(e){return e==="0"||e.startsWith("0,")}function Ne(e,o,n){if(n)return e!==0&&ve(o)?"accent":ke(e,n)}function ta({actual:e,cumulative:o,gap:n},t,s,i,d){const r=t.unit.trim()==="%"?t.unit:"";if(o===null)return{value:null,status:e===null?"Нет факта":"Нет накопленного факта",compactStatus:e===null?void 0:"Нет накопления",detail:e===null?void 0:"Факт за месяц есть, накопление недоступно"};if(n===null)return{value:null,status:Number.isFinite(t.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${L(q(o,i),t.unit)}`};const l=s?ae(Math.round(n)):ae(n,i),u=Ne(n,l,d);let m="идём по плану";return ve(l)||(n>0?m=d==="up"?"опережаем план":"выше планового темпа":m=d==="up"?"отстаём от плана":"ниже планового темпа"),{value:l,status:m,tone:u,detail:`накоплено ${L(q(o,i),r)} из ${L(q(t.annualPlan,i),r)}`}}function ia({actual:e,plan:o,delta:n,percent:t},s,i,d){if(e===null){const h=o===null?void 0:`план ${L(q(o,i),s)}`;return{value:null,status:"Нет факта",compactStatus:h,detail:h}}const r=q(e,i);if(n===null)return{value:r,status:o===null?"Нет плана":"Разница недоступна"};const l=ae(n,i),u=`${L(l,fe(s))} к плану`,m=Ne(n,l,d);return t===null?{value:r,status:u,tone:m}:{value:r,status:`${q(Math.round(t)||0)}% плана`,detail:u,tone:m}}const na=Ie(Oe).attrs({$cardAccent:"var(--area-accent)"})`
  & {
    --area-accent: ${({$accent:e="blue",$comparisonColor:o})=>o??Re[e]};
    flex: none;
    width: 250px;
    max-width: 100%;
    height: 250px;
    padding: 16px;
    color: ${B};
    ${Le}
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
    background: ${Se};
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
    color: ${ze};
  }
  & .av-card-status [data-tone='negative'] {
    color: ${qe};
  }
  & .av-card-status [data-tone='accent'] {
    color: ${xe};
  }

  & .av-card-compact-status {
    display: none;
  }

  & .av-card-value {
    display: flex;
    align-items: baseline;
    color: ${B};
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

  ${Fe}
`,G="__x",z="monotone",sa="var(--chart-card-point-ring)",pe=2,Ce=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,be=C.createContext(null);function oa({payload:e,x:o,y:n}){var A,c;const t=C.useContext(be),s=O();if(!t||!s)return null;const{labels:i,current:d,selected:r,ink:l}=t,u=Math.floor(Number((e==null?void 0:e.value)??0)),h=$e(i,s.width/Math.max(1,i.length),(A=i[d??-1])==null?void 0:A.id,(c=i[r??-1])==null?void 0:c.id,void 0).find(v=>v.at===u);if(!h)return a.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:100,columnNumber:22},this);const f=h.text.length*12*.62/2,P=Math.min(s.x+s.width-f,Math.max(s.x+f,Number(o??0))),w=Number(n??0),x=h.mark==="selected"||h.mark==="current",k=h.future?.45:.62,b={fill:x?xe:l,fontWeight:x?600:400,fillOpacity:x?1:k};return a.jsxDEV("text",{x:P,y:w+13,textAnchor:"middle",fontSize:12,...b,children:h.text},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:115,columnNumber:5},this)}const la=e=>a.jsxDEV(oa,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:120,columnNumber:47},void 0),se=(e,o)=>e==="deviation"?o+1:o+.5;function ua({positive:e,negative:o,uid:n}){const t=O(),s=H();if(!t||!s)return null;const i=Math.min(1,Math.max(0,(Number(s(0))-t.y)/t.height)),d=(r,l,u)=>a.jsxDEV("linearGradient",{id:r,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:t.y,y2:t.y+t.height,children:[a.jsxDEV("stop",{offset:0,stopColor:e,stopOpacity:l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:165,columnNumber:7},this),a.jsxDEV("stop",{offset:i,stopColor:e,stopOpacity:l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:166,columnNumber:7},this),a.jsxDEV("stop",{offset:i,stopColor:o,stopOpacity:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:167,columnNumber:7},this),a.jsxDEV("stop",{offset:1,stopColor:o,stopOpacity:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:168,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:157,columnNumber:5},this);return a.jsxDEV("defs",{children:[d(`${n}-fill`,.24,.2),d(`${n}-stroke`,1,1)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:172,columnNumber:5},this)}function da({uid:e,values:o,plans:n}){const t=O(),s=Ye(),i=H();if(!t||!s||!i)return null;const d=r=>a.jsxDEV(Je,{type:z,layout:"horizontal",points:r.map((l,u)=>({x:s(se("gap",u))??null,y:l==null?null:i(l)??null})),baseLine:t.y},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:191,columnNumber:5},this);return a.jsxDEV("defs",{children:[a.jsxDEV("clipPath",{id:`${e}-above-fact`,children:d(o)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:203,columnNumber:7},this),a.jsxDEV("clipPath",{id:`${e}-above-plan`,children:d(n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:204,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:202,columnNumber:5},this)}function ca({ink:e,mode:o,values:n,label:t,plans:s}){const i=O(),d=H();if(!i||!d)return null;const r={fontSize:12,fill:e,fillOpacity:.62};if(o==="deviation"){const u=Number(d(0)),m=n.slice(0,3).reduce((h,f)=>h+(f??0),0);return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("line",{x1:i.x,x2:i.x+i.width,y1:u,y2:u,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:227,columnNumber:9},this),a.jsxDEV("text",{x:i.x,y:m>=0?u+15:u-6,...r,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:236,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:226,columnNumber:7},this)}const l=s[0];return l==null?null:a.jsxDEV("text",{x:i.x,y:Number(d(l))-10,pointerEvents:"none",...r,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:245,columnNumber:5},this)}function ma({labels:e,values:o,plans:n,selected:t,mode:s,accent:i,positive:d,negative:r,matched:l,interactive:u,hover:m,selectMissingPeriods:h,select:f}){const P=O(),w=H();if(!P||!w)return null;const x=o.length,k=P.width/x,b=t!=null?o[t]:void 0;let A=null;if(b!=null&&t!=null){const c=P.x+se(s,t)*k,v=Number(w(b)),N=n[t];let g=b;s==="gap"&&(g=N===void 0?null:b-N);let D=i;g!==null&&Number.isFinite(g)&&(g>0?D=d:g<0?D=r:D=l??i),A=a.jsxDEV("g",{pointerEvents:"none",children:[s==="deviation"?a.jsxDEV("line",{x1:c,x2:c,y1:v,y2:Number(w(0)),stroke:D,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:311,columnNumber:11},this):a.jsxDEV("line",{x1:c,x2:c,y1:v,y2:P.y+P.height,stroke:D,strokeDasharray:"2 3"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:320,columnNumber:11},this),a.jsxDEV(Ke,{cx:c,cy:v,color:D,ring:sa},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:329,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:309,columnNumber:7},this)}return a.jsxDEV(a.Fragment,{children:[A,u&&a.jsxDEV("g",{onMouseLeave:()=>m(void 0),children:o.map((c,v)=>{var N;return c==null&&!h?null:a.jsxDEV("rect",{className:"area-focus-hit",x:P.x+v*k,y:P.y,width:k,height:P.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>m(v),onClick:()=>f(v)},(N=e[v])==null?void 0:N.label,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:340,columnNumber:15},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:337,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:334,columnNumber:5},this)}const ha={top:16,right:6,bottom:0,left:6};function te({data:e,categoryKey:o,series:n,title:t,height:s,motion:i=!0,grid:d=!1,deviation:r,gap:l,selectedIndex:u,onSelect:m,onHover:h,currentIndex:f,selectMissingPeriods:P=!1}){var le;const w=C.useId().replace(/:/g,""),x=r?"deviation":"gap",k=(l==null?void 0:l.fact)??((le=n[0])==null?void 0:le.key)??"",b=l==null?void 0:l.plan,A=B,c=n.find(p=>p.key===k),v=(c==null?void 0:c.strokeColor)??(c==null?void 0:c.color)??A,{positive:N,negative:g,matched:D}=r??l??{positive:R,negative:R},E=e.length,U=C.useMemo(()=>x==="deviation"?[{[G]:0,[k]:0},...e.map((p,y)=>({...p,[G]:y+1}))]:e.map((p,y)=>({...p,[G]:se("gap",y)})),[e,x,k]),M=C.useMemo(()=>e.map(p=>Ce(p[k])),[e,k]),S=C.useMemo(()=>e.map(p=>Ce(p[b??""])),[e,b]),V=C.useMemo(()=>e.map((p,y)=>({id:String(y),label:String(p[o]??""),isFuture:f!==void 0&&y>f})),[e,o,f]),j=C.useMemo(()=>[0,E],[E]),K=C.useMemo(()=>Array.from({length:E},(p,y)=>y+.5),[E]),X=C.useMemo(()=>{const p=(x==="deviation"?M:[...M,...S]).filter(W=>W!=null);if(!p.length)return[0,1];if(x==="deviation"){const W=Math.min(0,...p),de=Math.max(0,...p),ce=(de-W)*.18||1;return[W-ce,de+ce]}const y=Math.min(...p),$=Math.max(...p),ue=($-y)*.2||Math.abs(y)*.2||1;return[y-ue*1.6,$+ue]},[x,M,S]),Z=u!=null&&u>=0&&u<E&&(P||M[u]!=null)?u:void 0,oe=f!=null&&f>=0&&f<E?f:void 0,ye=C.useMemo(()=>({labels:V,selected:Z,current:oe,ink:A}),[V,Z,oe,A]),Y=C.useRef({onSelect:m,onHover:h});Y.current={onSelect:m,onHover:h};const we=C.useCallback(p=>{var y,$;return($=(y=Y.current).onHover)==null?void 0:$.call(y,p)},[]),Ve=C.useCallback(p=>{var y,$;return($=(y=Y.current).onSelect)==null?void 0:$.call(y,p)},[]),I={labels:V,mode:x,values:M,plans:S,selected:Z,positive:N,negative:g,matched:D,accent:v,ink:A,uid:w,label:r?r.zeroLabel??"По плану":(l==null?void 0:l.planLabel)??"План",hover:we,select:Ve,interactive:!!(m||h),selectMissingPeriods:P},T={isAnimationActive:i?"auto":!1,animationDuration:700};return a.jsxDEV(be.Provider,{value:ye,children:a.jsxDEV("div",{style:{height:s,width:"100%"},children:a.jsxDEV(We,{width:"100%",height:"100%",children:a.jsxDEV(Ge,{accessibilityLayer:!1,data:U,margin:ha,"aria-label":t,children:[a.jsxDEV(Be,{type:"number",dataKey:G,domain:j,ticks:K,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:la},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:508,columnNumber:13},this),a.jsxDEV(He,{hide:!0,domain:X},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:520,columnNumber:13},this),d&&a.jsxDEV(Ue,{stroke:Te,strokeOpacity:.3,verticalValues:[3,6,9]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:523,columnNumber:15},this),x==="deviation"?a.jsxDEV(ua,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:530,columnNumber:15},this):a.jsxDEV(da,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:532,columnNumber:15},this),a.jsxDEV(ca,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:534,columnNumber:13},this),x==="deviation"?a.jsxDEV(ee,{dataKey:k,name:(c==null?void 0:c.label)??k,type:z,baseValue:0,fill:`url(#${w}-fill)`,fillOpacity:1,stroke:`url(#${w}-stroke)`,strokeWidth:pe,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:536,columnNumber:15},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(ee,{dataKey:k,type:z,baseValue:X[0],clipPath:`url(#${w}-above-plan)`,fill:N,fillOpacity:.3,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:554,columnNumber:17},this),a.jsxDEV(ee,{dataKey:b,type:z,baseValue:X[0],clipPath:`url(#${w}-above-fact)`,fill:g,fillOpacity:.26,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:568,columnNumber:17},this),a.jsxDEV(he,{dataKey:b,name:"План",type:z,stroke:A,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:582,columnNumber:17},this),a.jsxDEV(he,{dataKey:k,name:(c==null?void 0:c.label)??k,type:z,stroke:v,strokeWidth:pe,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:594,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:553,columnNumber:15},this),a.jsxDEV(Xe,{zIndex:Ze.label+1,children:a.jsxDEV(ma,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:610,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:609,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:502,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:501,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:500,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:499,columnNumber:5},this)}try{te.displayName="AreaPlot",te.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:{value:"true"},description:"",name:"motion",required:!1,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"DeviationColors & { zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"DeviationColors & { fact: string; plan: string; planLabel?: string; }"}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const ge={s:132,m:186,l:322},pa=B,Ca={positive:F,negative:ne},fa={positive:ne,negative:F},xa={positive:R,negative:R};function Pe(e){return e?e==="down"?fa:Ca:xa}function Ae({size:e="s",action:o,headerSelect:n,title:t,unit:s,year:i,currentMonth:d,rows:r,plot:l,empty:u,readout:m}){var S;const[h,f]=C.useState(),[P,w]=C.useState(),x=n==null?void 0:n.value,[k,b]=C.useState({year:i,periodId:x});(k.year!==i||k.periodId!==x)&&(b({year:i,periodId:x}),f(void 0),w(void 0));const A=Math.max(0,r.findIndex(V=>V.month===d)),c=P??h??((S=r[A])==null?void 0:S.month),v=r.findIndex(V=>V.month===c),N=r[v];if(!N)return null;const{value:g,status:D,detail:E,compactStatus:U=D,tone:M}=m(N);return a.jsxDEV("div",{className:"av-card-body",children:[l?a.jsxDEV("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":r.length,"aria-valuenow":N.month,"aria-valuetext":[N.fullLabel,g===null?void 0:L(g,s),D,E].filter(Boolean).join(", "),onKeyDown:V=>{var K;const j={ArrowLeft:v-1,ArrowRight:v+1,Home:0,End:r.length-1}[V.key];j===void 0||!l||(V.preventDefault(),w(void 0),f((K=r[Math.max(0,Math.min(r.length-1,j))])==null?void 0:K.month))},children:a.jsxDEV(te,{...l,title:t,categoryKey:"label",height:ge[e],grid:e==="l",currentIndex:A,selectedIndex:v,selectMissingPeriods:!0,onSelect:V=>{var j;return f((j=r[V])==null?void 0:j.month)},onHover:V=>{var j;return w(V===void 0||(j=r[V])==null?void 0:j.month)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:135,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:104,columnNumber:9},this):a.jsxDEV("div",{className:"av-card-plot av-card-empty",children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:153,columnNumber:9},this),a.jsxDEV("div",{className:"av-card-readout",children:[a.jsxDEV("span",{className:"av-card-period",title:`${N.fullLabel} ${i}`,children:[N.fullLabel," ",i]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:156,columnNumber:9},this),a.jsxDEV("div",{className:"av-card-value",title:g===null?void 0:L(g,s),children:[a.jsxDEV("span",{children:g??"—"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:166,columnNumber:11},this),g!==null&&s&&a.jsxDEV("small",{children:L("",s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:167,columnNumber:38},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:162,columnNumber:9},this),a.jsxDEV("span",{className:"av-card-status",title:D,children:a.jsxDEV("span",{"data-tone":M,children:D},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:170,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:169,columnNumber:9},this),a.jsxDEV("span",{className:"av-card-status av-card-compact-status",title:[N.fullLabel,D,E].filter(Boolean).join(", "),children:[a.jsxDEV("span",{children:N.fullLabel},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:178,columnNumber:11},this)," ",a.jsxDEV("span",{"data-tone":M,children:U},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:179,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:172,columnNumber:9},this),E&&a.jsxDEV("span",{className:"av-card-detail",title:E,children:E},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:182,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:155,columnNumber:7},this),o&&a.jsxDEV(Qe,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":o.label,onClick:()=>o.onClick(),contentLeft:a.jsxDEV(ea,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:197,columnNumber:24},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:188,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:102,columnNumber:5},this)}function ka({data:e,wholeDeviation:o=!1,valueDigits:n,better:t,rows:s,...i}){const d=C.useMemo(()=>s.map(({label:u,gap:m})=>({label:u,gap:m})),[s]),r=Pe(t),l=s.some(({gap:u})=>u!==null)?{data:d,series:[{key:"gap",label:"Отклонение от темпа",color:r.positive}],deviation:{...r,...t&&{matched:F}}}:null;return a.jsxDEV(Ae,{...i,title:e.title,unit:fe(e.unit),year:e.year,currentMonth:e.currentMonth,rows:s,plot:l,empty:"Нет данных для расчёта темпа",readout:u=>ta(u,e,o,n,t)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:228,columnNumber:5},this)}function va({data:e,valueDigits:o,better:n,rows:t,...s}){const i=C.useMemo(()=>t.map(({label:r,actual:l,plan:u})=>({label:r,actual:l,plan:u})),[t]),d=t.some(({actual:r,plan:l})=>r!==null||l!==null)?{data:i,series:[{key:"actual",label:"Факт",color:R},{key:"plan",label:"План",color:pa,dash:"3 4"}],gap:{fact:"actual",plan:"plan",...Pe(n),...n&&{matched:F}}}:null;return a.jsxDEV(Ae,{...s,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:t,plot:d,empty:"Нет факта и плана",readout:r=>ia(r,e.unit,o,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:274,columnNumber:5},this)}const ie=C.forwardRef((e,o)=>{var v,N;const{size:n="s",className:t,accent:s,headerSelect:i,periodLabel:d,data:r}=e,l=e.variant==="pace"?e.data:void 0,u=e.variant==="gap"?e.data:void 0,m=C.useMemo(()=>l?aa(l):[],[l]),h=C.useMemo(()=>u?ra(u):[],[u]),f=De(e),P=r==null?void 0:r.currentMonth,w=e.variant==="pace"?(v=m.find(({month:g})=>g===P))==null?void 0:v.gap:(N=h.find(({month:g})=>g===P))==null?void 0:N.delta,x=f?void 0:ke(w??null,e.better),k=x&&(x==="positive"?F:ne),b=r==null?void 0:r.title,A=d??(r?String(r.year):void 0);let c;return f?c=a.jsxDEV(Ee,{loadState:e.loadState,onRetry:e.onRetry,children:a.jsxDEV("div",{className:"av-card-body",children:[a.jsxDEV("div",{className:"av-card-plot",children:a.jsxDEV(je,{"data-chart-placeholder":"plot",width:"100%",height:ge[n]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:320,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:319,columnNumber:13},void 0),a.jsxDEV("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:a.jsxDEV(me,{width:n==="s"?"42%":"70%",height:n==="s"?J.x16:J.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:327,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:326,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:318,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:317,columnNumber:9},void 0):c=e.variant==="pace"?a.jsxDEV(ka,{...e,rows:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:338,columnNumber:11},void 0):a.jsxDEV(va,{...e,rows:h},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:340,columnNumber:11},void 0),a.jsxDEV(na,{ref:o,className:t,"aria-label":b,"data-slot":n,$accent:s,$comparisonColor:k,$hasPeriodSelect:i!==void 0,children:[a.jsxDEV("header",{className:"av-card-head",children:[b!==void 0&&a.jsxDEV("div",{className:"av-title",children:a.jsxDEV(_e,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:b,children:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:356,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:355,columnNumber:13},void 0),b===void 0&&e.loadState==="loading"&&a.jsxDEV(me,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:J.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:369,columnNumber:13},void 0),i?a.jsxDEV(Me,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:377,columnNumber:13},void 0):A&&a.jsxDEV("span",{className:"av-card-year",title:A,children:A},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:380,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:353,columnNumber:9},void 0),c]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:344,columnNumber:7},void 0)});ie.displayName="AreaPlanCard";try{ie.displayName="AreaPlanCard",ie.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}export{ie as A};
