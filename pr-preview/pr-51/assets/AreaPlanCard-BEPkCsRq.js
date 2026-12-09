import{r as C,b as a}from"./react-UEdzNlUe.js";import{w as L,f as q,a as ae,d as fe,g as xe,b as De}from"./chartUtils-CRArHKaZ.js";import{i as Ee,C as je,a as Me,b as me}from"./chartCardState-BSJJD72B.js";import{C as $e}from"./chartPeriodSelect-DFRltWuk.js";import{a as _e}from"./Typography-Bls7qGb_.js";import{s as J}from"./constants-l3qHCBZY.js";import{F as B,cP as Le,dd as Se,E as Q,A as ze,C as qe,y as ke,dp as T,w as Re,dF as F,dD as ne}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{c as Te}from"./chartColors-CIuw3P3n.js";import{c as Fe,C as Oe,P as Ke}from"./chartPresentation-DQXHyGzI.js";import{q as Ie}from"./styled-components-CRFbvgoA.js";import{R as We,C as Ge,X as Be,Y as He,a as Ue,A as ee,L as he,Z as Xe,D as Ze,u as O,b as H,c as Ye,d as Je}from"./recharts-BJQqbae9.js";import{t as Qe}from"./@salutejs/sdds-finai-yh3ZtLw6.js";import{p as ea}from"./@salutejs/plasma-icons-Ca4eR1WU.js";const re=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,l)=>({month:l+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function _(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function aa(e){const l=new Map(e.periods.map(n=>[n.month,n])),s=_(e.annualPlan);let t=0;return re.map(n=>{var u;const{month:i}=n,d=i<=e.currentMonth?_((u=l.get(i))==null?void 0:u.actual):null;t=t===null||d===null?null:_(t+d);const r=s===null?null:s*(i/re.length),o=t===null||r===null?null:_(t-r);return{...n,actual:d,cumulative:t,gap:o}})}function ra(e){const l=new Map(e.periods.map(s=>[s.month,s]));return re.map(s=>{const{month:t}=s,n=l.get(t),i=t<=e.currentMonth?_(n==null?void 0:n.actual):null,d=_(n==null?void 0:n.plan),r=i===null||d===null?null:_(i-d),o=i===null||d===null||d===0?null:_(i/d*100);return{...s,actual:i,plan:d,delta:r,percent:o}})}function Ne(e){return e==="0"||e.startsWith("0,")}function ve(e,l,s){if(s)return e!==0&&Ne(l)?"accent":xe(e,s)}function ta({actual:e,cumulative:l,gap:s},t,n,i,d){const r=t.unit.trim()==="%"?t.unit:"";if(l===null)return{value:null,status:e===null?"Нет факта":"Нет накопленного факта",compactStatus:e===null?void 0:"Нет накопления",detail:e===null?void 0:"Факт за месяц есть, накопление недоступно"};if(s===null)return{value:null,status:Number.isFinite(t.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${L(q(l,i),t.unit)}`};const o=n?ae(Math.round(s)):ae(s,i),u=ve(s,o,d);let m="идём по плану";return Ne(o)||(s>0?m=d==="up"?"опережаем план":"выше планового темпа":m=d==="up"?"отстаём от плана":"ниже планового темпа"),{value:o,status:m,tone:u,detail:`накоплено ${L(q(l,i),r)} из ${L(q(t.annualPlan,i),r)}`}}function ia({actual:e,plan:l,delta:s,percent:t},n,i,d){if(e===null){const h=l===null?void 0:`план ${L(q(l,i),n)}`;return{value:null,status:"Нет факта",compactStatus:h,detail:h}}const r=q(e,i);if(s===null)return{value:r,status:l===null?"Нет плана":"Разница недоступна"};const o=ae(s,i),u=`${L(o,fe(n))} к плану`,m=ve(s,o,d);return t===null?{value:r,status:u,tone:m}:{value:r,status:`${q(Math.round(t)||0)}% плана`,detail:u,tone:m}}const na=Ie(Oe).attrs({$cardAccent:"var(--area-accent)"})`
  & {
    --area-accent: ${({$accent:e="blue",$comparisonColor:l})=>l??Te[e]};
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
    color: ${ke};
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
`,G="__x",z="monotone",sa="var(--chart-card-point-ring)",pe=2,Ce=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,be=C.createContext(null);function oa({payload:e,x:l,y:s}){var A,c;const t=C.useContext(be),n=O();if(!t||!n)return null;const{labels:i,current:d,selected:r,ink:o}=t,u=Math.floor(Number((e==null?void 0:e.value)??0)),h=De(i,n.width/Math.max(1,i.length),(A=i[d??-1])==null?void 0:A.id,(c=i[r??-1])==null?void 0:c.id,void 0).find(N=>N.at===u);if(!h)return a.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:100,columnNumber:22},this);const f=h.text.length*12*.62/2,P=Math.min(n.x+n.width-f,Math.max(n.x+f,Number(l??0))),w=Number(s??0),x=h.mark==="selected"||h.mark==="current",k=h.future?.45:.62,b={fill:x?ke:o,fontWeight:x?600:400,fillOpacity:x?1:k};return a.jsxDEV("text",{x:P,y:w+13,textAnchor:"middle",fontSize:12,...b,children:h.text},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:115,columnNumber:5},this)}const la=e=>a.jsxDEV(oa,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:120,columnNumber:47},void 0),se=(e,l)=>e==="deviation"?l+1:l+.5;function ua({positive:e,negative:l,uid:s}){const t=O(),n=H();if(!t||!n)return null;const i=Math.min(1,Math.max(0,(Number(n(0))-t.y)/t.height)),d=(r,o,u)=>a.jsxDEV("linearGradient",{id:r,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:t.y,y2:t.y+t.height,children:[a.jsxDEV("stop",{offset:0,stopColor:e,stopOpacity:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:165,columnNumber:7},this),a.jsxDEV("stop",{offset:i,stopColor:e,stopOpacity:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:166,columnNumber:7},this),a.jsxDEV("stop",{offset:i,stopColor:l,stopOpacity:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:167,columnNumber:7},this),a.jsxDEV("stop",{offset:1,stopColor:l,stopOpacity:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:168,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:157,columnNumber:5},this);return a.jsxDEV("defs",{children:[d(`${s}-fill`,.24,.2),d(`${s}-stroke`,1,1)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:172,columnNumber:5},this)}function da({uid:e,values:l,plans:s}){const t=O(),n=Ye(),i=H();if(!t||!n||!i)return null;const d=r=>a.jsxDEV(Je,{type:z,layout:"horizontal",points:r.map((o,u)=>({x:n(se("gap",u))??null,y:o==null?null:i(o)??null})),baseLine:t.y},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:191,columnNumber:5},this);return a.jsxDEV("defs",{children:[a.jsxDEV("clipPath",{id:`${e}-above-fact`,children:d(l)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:203,columnNumber:7},this),a.jsxDEV("clipPath",{id:`${e}-above-plan`,children:d(s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:204,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:202,columnNumber:5},this)}function ca({ink:e,mode:l,values:s,label:t,plans:n}){const i=O(),d=H();if(!i||!d)return null;const r={fontSize:12,fill:e,fillOpacity:.62};if(l==="deviation"){const u=Number(d(0)),m=s.slice(0,3).reduce((h,f)=>h+(f??0),0);return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("line",{x1:i.x,x2:i.x+i.width,y1:u,y2:u,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:227,columnNumber:9},this),a.jsxDEV("text",{x:i.x,y:m>=0?u+15:u-6,...r,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:236,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:226,columnNumber:7},this)}const o=n[0];return o==null?null:a.jsxDEV("text",{x:i.x,y:Number(d(o))-10,pointerEvents:"none",...r,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:245,columnNumber:5},this)}function ma({labels:e,values:l,plans:s,selected:t,mode:n,accent:i,positive:d,negative:r,matched:o,interactive:u,hover:m,selectMissingPeriods:h,select:f}){const P=O(),w=H();if(!P||!w)return null;const x=l.length,k=P.width/x,b=t!=null?l[t]:void 0;let A=null;if(b!=null&&t!=null){const c=P.x+se(n,t)*k,N=Number(w(b)),v=s[t];let g=b;n==="gap"&&(g=v===void 0?null:b-v);let D=i;g!==null&&Number.isFinite(g)&&(g>0?D=d:g<0?D=r:D=o??i),A=a.jsxDEV("g",{pointerEvents:"none",children:[n==="deviation"?a.jsxDEV("line",{x1:c,x2:c,y1:N,y2:Number(w(0)),stroke:D,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:311,columnNumber:11},this):a.jsxDEV("line",{x1:c,x2:c,y1:N,y2:P.y+P.height,stroke:D,strokeDasharray:"2 3"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:320,columnNumber:11},this),a.jsxDEV(Ke,{cx:c,cy:N,color:D,ring:sa},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:329,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:309,columnNumber:7},this)}return a.jsxDEV(a.Fragment,{children:[A,u&&a.jsxDEV("g",{onMouseLeave:()=>m(void 0),children:l.map((c,N)=>{var v;return c==null&&!h?null:a.jsxDEV("rect",{className:"area-focus-hit",x:P.x+N*k,y:P.y,width:k,height:P.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>m(N),onClick:()=>f(N)},(v=e[N])==null?void 0:v.label,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:340,columnNumber:15},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:337,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:334,columnNumber:5},this)}const ha={top:16,right:6,bottom:0,left:6};function te({data:e,categoryKey:l,series:s,title:t,height:n,motion:i=!0,grid:d=!1,deviation:r,gap:o,selectedIndex:u,onSelect:m,onHover:h,currentIndex:f,selectMissingPeriods:P=!1}){var le;const w=C.useId().replace(/:/g,""),x=r?"deviation":"gap",k=(o==null?void 0:o.fact)??((le=s[0])==null?void 0:le.key)??"",b=o==null?void 0:o.plan,A=B,c=s.find(p=>p.key===k),N=(c==null?void 0:c.strokeColor)??(c==null?void 0:c.color)??A,{positive:v,negative:g,matched:D}=r??o??{positive:T,negative:T},E=e.length,U=C.useMemo(()=>x==="deviation"?[{[G]:0,[k]:0},...e.map((p,y)=>({...p,[G]:y+1}))]:e.map((p,y)=>({...p,[G]:se("gap",y)})),[e,x,k]),M=C.useMemo(()=>e.map(p=>Ce(p[k])),[e,k]),S=C.useMemo(()=>e.map(p=>Ce(p[b??""])),[e,b]),V=C.useMemo(()=>e.map((p,y)=>({id:String(y),label:String(p[l]??""),isFuture:f!==void 0&&y>f})),[e,l,f]),j=C.useMemo(()=>[0,E],[E]),K=C.useMemo(()=>Array.from({length:E},(p,y)=>y+.5),[E]),X=C.useMemo(()=>{const p=(x==="deviation"?M:[...M,...S]).filter(W=>W!=null);if(!p.length)return[0,1];if(x==="deviation"){const W=Math.min(0,...p),de=Math.max(0,...p),ce=(de-W)*.18||1;return[W-ce,de+ce]}const y=Math.min(...p),$=Math.max(...p),ue=($-y)*.2||Math.abs(y)*.2||1;return[y-ue*1.6,$+ue]},[x,M,S]),Z=u!=null&&u>=0&&u<E&&(P||M[u]!=null)?u:void 0,oe=f!=null&&f>=0&&f<E?f:void 0,ye=C.useMemo(()=>({labels:V,selected:Z,current:oe,ink:A}),[V,Z,oe,A]),Y=C.useRef({onSelect:m,onHover:h});Y.current={onSelect:m,onHover:h};const we=C.useCallback(p=>{var y,$;return($=(y=Y.current).onHover)==null?void 0:$.call(y,p)},[]),Ve=C.useCallback(p=>{var y,$;return($=(y=Y.current).onSelect)==null?void 0:$.call(y,p)},[]),I={labels:V,mode:x,values:M,plans:S,selected:Z,positive:v,negative:g,matched:D,accent:N,ink:A,uid:w,label:r?r.zeroLabel??"По плану":(o==null?void 0:o.planLabel)??"План",hover:we,select:Ve,interactive:!!(m||h),selectMissingPeriods:P},R={isAnimationActive:i?"auto":!1,animationDuration:700};return a.jsxDEV(be.Provider,{value:ye,children:a.jsxDEV("div",{style:{height:n,width:"100%"},children:a.jsxDEV(We,{width:"100%",height:"100%",children:a.jsxDEV(Ge,{accessibilityLayer:!1,data:U,margin:ha,"aria-label":t,children:[a.jsxDEV(Be,{type:"number",dataKey:G,domain:j,ticks:K,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:la},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:508,columnNumber:13},this),a.jsxDEV(He,{hide:!0,domain:X},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:520,columnNumber:13},this),d&&a.jsxDEV(Ue,{stroke:Re,strokeOpacity:.3,verticalValues:[3,6,9]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:523,columnNumber:15},this),x==="deviation"?a.jsxDEV(ua,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:530,columnNumber:15},this):a.jsxDEV(da,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:532,columnNumber:15},this),a.jsxDEV(ca,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:534,columnNumber:13},this),x==="deviation"?a.jsxDEV(ee,{dataKey:k,name:(c==null?void 0:c.label)??k,type:z,baseValue:0,fill:`url(#${w}-fill)`,fillOpacity:1,stroke:`url(#${w}-stroke)`,strokeWidth:pe,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:536,columnNumber:15},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(ee,{dataKey:k,type:z,baseValue:X[0],clipPath:`url(#${w}-above-plan)`,fill:v,fillOpacity:.3,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:554,columnNumber:17},this),a.jsxDEV(ee,{dataKey:b,type:z,baseValue:X[0],clipPath:`url(#${w}-above-fact)`,fill:g,fillOpacity:.26,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:568,columnNumber:17},this),a.jsxDEV(he,{dataKey:b,name:"План",type:z,stroke:A,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:582,columnNumber:17},this),a.jsxDEV(he,{dataKey:k,name:(c==null?void 0:c.label)??k,type:z,stroke:N,strokeWidth:pe,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:594,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:553,columnNumber:15},this),a.jsxDEV(Xe,{zIndex:Ze.label+1,children:a.jsxDEV(ma,{...I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:610,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:609,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:502,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:501,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:500,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:499,columnNumber:5},this)}try{te.displayName="AreaPlot",te.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:{value:"true"},description:"",name:"motion",required:!1,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"DeviationColors & { zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"DeviationColors & { fact: string; plan: string; planLabel?: string; }"}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const ge={s:132,m:186,l:322},pa=B,Ca={positive:F,negative:ne},fa={positive:ne,negative:F},xa={positive:T,negative:T};function Pe(e){return e?e==="down"?fa:Ca:xa}function Ae({size:e="s",action:l,headerSelect:s,title:t,unit:n,year:i,currentMonth:d,rows:r,plot:o,empty:u,readout:m}){var S;const[h,f]=C.useState(),[P,w]=C.useState(),x=s==null?void 0:s.value,[k,b]=C.useState({year:i,periodId:x});(k.year!==i||k.periodId!==x)&&(b({year:i,periodId:x}),f(void 0),w(void 0));const A=Math.max(0,r.findIndex(V=>V.month===d)),c=P??h??((S=r[A])==null?void 0:S.month),N=r.findIndex(V=>V.month===c),v=r[N];if(!v)return null;const{value:g,status:D,detail:E,compactStatus:U=D,tone:M}=m(v);return a.jsxDEV("div",{className:"av-card-body",children:[o?a.jsxDEV("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":r.length,"aria-valuenow":v.month,"aria-valuetext":[v.fullLabel,g===null?void 0:L(g,n),D,E].filter(Boolean).join(", "),onKeyDown:V=>{var K;const j={ArrowLeft:N-1,ArrowRight:N+1,Home:0,End:r.length-1}[V.key];j===void 0||!o||(V.preventDefault(),w(void 0),f((K=r[Math.max(0,Math.min(r.length-1,j))])==null?void 0:K.month))},children:a.jsxDEV(te,{...o,title:t,categoryKey:"label",height:ge[e],grid:e==="l",currentIndex:A,selectedIndex:N,selectMissingPeriods:!0,onSelect:V=>{var j;return f((j=r[V])==null?void 0:j.month)},onHover:V=>{var j;return w(V===void 0||(j=r[V])==null?void 0:j.month)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:139,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:108,columnNumber:9},this):a.jsxDEV("div",{className:"av-card-plot av-card-empty",children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:157,columnNumber:9},this),a.jsxDEV("div",{className:"av-card-readout",children:[a.jsxDEV("span",{className:"av-card-period",title:`${v.fullLabel} ${i}`,children:[v.fullLabel," ",i]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:160,columnNumber:9},this),a.jsxDEV("div",{className:"av-card-value",title:g===null?void 0:L(g,n),children:[a.jsxDEV("span",{children:g??"—"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:170,columnNumber:11},this),g!==null&&n&&a.jsxDEV("small",{children:L("",n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:171,columnNumber:38},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:166,columnNumber:9},this),a.jsxDEV("span",{className:"av-card-status",title:D,children:a.jsxDEV("span",{"data-tone":M,children:D},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:174,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:173,columnNumber:9},this),a.jsxDEV("span",{className:"av-card-status av-card-compact-status",title:[v.fullLabel,D,E].filter(Boolean).join(", "),children:[a.jsxDEV("span",{children:v.fullLabel},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:182,columnNumber:11},this)," ",a.jsxDEV("span",{"data-tone":M,children:U},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:183,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:176,columnNumber:9},this),E&&a.jsxDEV("span",{className:"av-card-detail",title:E,children:E},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:186,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:159,columnNumber:7},this),l&&a.jsxDEV(Qe,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":l.label,onClick:()=>l.onClick(),contentLeft:a.jsxDEV(ea,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:201,columnNumber:24},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:192,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:106,columnNumber:5},this)}function ka({data:e,wholeDeviation:l=!1,valueDigits:s,better:t,rows:n,...i}){const d=C.useMemo(()=>n.map(({label:u,gap:m})=>({label:u,gap:m})),[n]),r=Pe(t),o=n.some(({gap:u})=>u!==null)?{data:d,series:[{key:"gap",label:"Отклонение от темпа",color:r.positive}],deviation:{...r,...t&&{matched:F}}}:null;return a.jsxDEV(Ae,{...i,title:e.title,unit:fe(e.unit),year:e.year,currentMonth:e.currentMonth,rows:n,plot:o,empty:"Нет данных для расчёта темпа",readout:u=>ta(u,e,l,s,t)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:232,columnNumber:5},this)}function Na({data:e,valueDigits:l,better:s,rows:t,...n}){const i=C.useMemo(()=>t.map(({label:r,actual:o,plan:u})=>({label:r,actual:o,plan:u})),[t]),d=t.some(({actual:r,plan:o})=>r!==null||o!==null)?{data:i,series:[{key:"actual",label:"Факт",color:T},{key:"plan",label:"План",color:pa,dash:"3 4"}],gap:{fact:"actual",plan:"plan",...Pe(s),...s&&{matched:F}}}:null;return a.jsxDEV(Ae,{...n,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:t,plot:d,empty:"Нет факта и плана",readout:r=>ia(r,e.unit,l,s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:278,columnNumber:5},this)}const ie=C.forwardRef((e,l)=>{var N,v;const{size:s="s",className:t,accent:n,headerSelect:i,periodLabel:d,data:r}=e,o=e.variant==="pace"?e.data:void 0,u=e.variant==="gap"?e.data:void 0,m=C.useMemo(()=>o?aa(o):[],[o]),h=C.useMemo(()=>u?ra(u):[],[u]),f=Ee(e),P=r==null?void 0:r.currentMonth,w=e.variant==="pace"?(N=m.find(({month:g})=>g===P))==null?void 0:N.gap:(v=h.find(({month:g})=>g===P))==null?void 0:v.delta,x=f?void 0:xe(w,e.better),k=x&&(x==="positive"?F:ne),b=r==null?void 0:r.title,A=d??(r?String(r.year):void 0);let c;return f?c=a.jsxDEV(je,{loadState:e.loadState,onRetry:e.onRetry,children:a.jsxDEV("div",{className:"av-card-body",children:[a.jsxDEV("div",{className:"av-card-plot",children:a.jsxDEV(Me,{"data-chart-placeholder":"plot",width:"100%",height:ge[s]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:324,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:323,columnNumber:13},void 0),a.jsxDEV("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:a.jsxDEV(me,{width:s==="s"?"42%":"70%",height:s==="s"?J.x16:J.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:331,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:330,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:322,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:321,columnNumber:9},void 0):c=e.variant==="pace"?a.jsxDEV(ka,{...e,rows:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:342,columnNumber:11},void 0):a.jsxDEV(Na,{...e,rows:h},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:344,columnNumber:11},void 0),a.jsxDEV(na,{ref:l,className:t,"aria-label":b,"data-slot":s,$accent:n,$comparisonColor:k,$hasPeriodSelect:i!==void 0,children:[a.jsxDEV("header",{className:"av-card-head",children:[b!==void 0&&a.jsxDEV("div",{className:"av-title",children:a.jsxDEV(_e,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:b,children:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:360,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:359,columnNumber:13},void 0),b===void 0&&e.loadState==="loading"&&a.jsxDEV(me,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:J.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:373,columnNumber:13},void 0),i?a.jsxDEV($e,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:381,columnNumber:13},void 0):A&&a.jsxDEV("span",{className:"av-card-year",title:A,children:A},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:384,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:357,columnNumber:9},void 0),c]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:348,columnNumber:7},void 0)});ie.displayName="AreaPlanCard";try{ie.displayName="AreaPlanCard",ie.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}const _a=["s","m","l"];export{ie as A,_a as a};
