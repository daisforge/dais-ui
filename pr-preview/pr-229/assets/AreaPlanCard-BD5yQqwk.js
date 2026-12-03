import{r as v,b as a}from"./react-UEdzNlUe.js";import{i as Ee,C as je,a as Me,b as $e,c as _e}from"./chartCardState-TgyntpDb.js";import{C as Le}from"./chartPeriodSelect-BkbemqD_.js";import{c as qe,a as xe}from"./chartPresentation-UIPhQMNq.js";import{w as O,b as F,c as te,d as ke,g as ze}from"./chartUtils-BBp4vsx5.js";import{a as Se}from"./Typography-DqkXzZ7t.js";import{s as me}from"./constants-BFl4eytV.js";import{dA as Oe,F as Y,cP as Te,dd as Re,E as re,A as Fe,C as Ke,y as Ne,dr as ne,dl as oe,w as Ge,dh as Ie}from"./@sddsjs/sdds_finai-CVC5YMFI.js";import{c as Be}from"./chartCardAccents-CuZ1Mz6r.js";import{q as We}from"./styled-components-CxzYahXk.js";import{a as Ue,c as He,X as Xe,Y as Ye,C as Ze,b as he,d as pe,Z as Je,D as Qe,e as Z,f as le}from"./recharts-vTQzgzgJ.js";import{t as ea}from"./@salutejs/sdds-finai-HKFhQZBE.js";import{p as aa}from"./@salutejs/plasma-icons-B7bnhNbY.js";const ie=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,l)=>({month:l+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function z(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function ra(e){const l=new Map(e.periods.map(s=>[s.month,s])),i=z(e.annualPlan);let r=0;return ie.map(s=>{var u;const{month:t}=s,c=t<=e.currentMonth?z((u=l.get(t))==null?void 0:u.actual):null;r=r===null||c===null?null:z(r+c);const n=i===null?null:i*(t/ie.length),m=r===null||n===null?null:z(r-n);return{...s,actual:c,cumulative:r,gap:m}})}function ta(e){const l=new Map(e.periods.map(i=>[i.month,i]));return ie.map(i=>{const{month:r}=i,s=l.get(r),t=r<=e.currentMonth?z(s==null?void 0:s.actual):null,c=z(s==null?void 0:s.plan),n=t===null||c===null?null:z(t-c),m=t===null||c===null||c===0?null:z(t/c*100);return{...i,actual:t,plan:c,delta:n,percent:m}})}function ve(e,l,i){return l==="0"||l.startsWith("0,")?"accent":e>0===(i==="up")?"positive":"negative"}function ia({actual:e,cumulative:l,gap:i},r,s,t,c){const n=r.unit.trim()==="%"?r.unit:"";if(l===null)return{value:null,status:e===null?"Нет факта":"Нет накопленного факта",compactStatus:e===null?void 0:"Нет накопления",detail:e===null?void 0:"Факт за месяц есть, накопление недоступно"};if(i===null)return{value:null,status:Number.isFinite(r.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${O(F(l,t),r.unit)}`};const m=s?te(Math.round(i)):te(i,t),u=ve(i,m,c),h={accent:"идём по плану",positive:c==="down"?"ниже планового темпа":"опережаем план",negative:c==="down"?"выше планового темпа":"отстаём от плана"}[u];return{value:m,status:h,tone:u,detail:`накоплено ${O(F(l,t),n)} из ${O(F(r.annualPlan,t),n)}`}}function sa({actual:e,plan:l,delta:i,percent:r},s,t,c){if(e===null){const o=l===null?void 0:`план ${O(F(l,t),s)}`;return{value:null,status:"Нет факта",compactStatus:o,detail:o}}const n=F(e,t);if(i===null)return{value:n,status:l===null?"Нет плана":"Разница недоступна"};const m=te(i,t),u=`${O(m,ke(s))} к плану`,h=ve(i,m,c);return r===null?{value:n,status:u,tone:h}:{value:n,status:`${F(Math.round(r)||0)}% плана`,detail:u,tone:h}}const be=We.article`
  & {
    --area-accent: ${({$accent:e="blue"})=>Be[e]};
    --chart-card-glow: ${({$glow:e})=>e}%;
    box-sizing: border-box;
    display: flex;
    flex: none;
    flex-direction: column;
    width: 250px;
    max-width: 100%;
    height: 250px;
    padding: 16px;
    border-radius: ${({$radius:e=20})=>e}px;
    background: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
            in oklab,
            var(--area-accent) var(--chart-card-glow),
            transparent
          )
          0%,
        transparent 62%
      ),
      ${Oe};
    color: ${Y};
    ${Te}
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
    background: ${Re};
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
    color: ${re};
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
    color: ${re};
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
    color: ${Fe};
  }
  & .av-card-status [data-tone='negative'] {
    color: ${Ke};
  }
  & .av-card-status [data-tone='accent'] {
    color: ${Ne};
  }

  & .av-card-compact-status {
    display: none;
  }

  & .av-card-value {
    display: flex;
    align-items: baseline;
    color: ${Y};
    font-size: 40px;
    line-height: 46px;
    letter-spacing: -0.02em;
  }

  & .av-card-value > small {
    flex: 0 1 auto;
    max-width: 42%;
    color: ${re};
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

  ${qe}
`,ge={curve:"smooth",stroke:2,fill:.5,glow:.35},Ce="__gap",H="__x",X=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,Pe=v.createContext(null);function na({payload:e,x:l,y:i}){var p,d;const r=v.useContext(Pe),s=Z();if(!r||!s)return null;const{labels:t,current:c,selected:n,ink:m}=r,u=Math.floor(Number((e==null?void 0:e.value)??0)),o=ze(t,s.width/Math.max(1,t.length),(p=t[c??-1])==null?void 0:p.id,(d=t[n??-1])==null?void 0:d.id,void 0).find(f=>f.at===u);if(!o)return a.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:98,columnNumber:22},this);const b=o.text.length*12*.62/2,k=Math.min(s.x+s.width-b,Math.max(s.x+b,Number(l??0))),w=Number(i??0),C=o.mark==="selected"||o.mark==="current",V=o.future?.45:.62,g={fill:C?Ne:m,fontWeight:C?600:400,fillOpacity:C?1:V};return a.jsxDEV("text",{x:k,y:w+13,textAnchor:"middle",fontSize:12,...g,children:o.text},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:113,columnNumber:5},this)}const oa=e=>a.jsxDEV(na,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:118,columnNumber:47},void 0),Ae=(e,l)=>e==="deviation"?l+1:l+.5;function la({positive:e,negative:l,mode:i,uid:r,fill:s,values:t,plans:c}){const n=Z(),m=le();if(!n||!m)return null;const u=e,h=l;if(i==="deviation"){const d=Math.min(1,Math.max(0,(Number(m(0))-n.y)/n.height)),f=(P,N,_)=>a.jsxDEV("linearGradient",{id:P,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:n.y,y2:n.y+n.height,children:[a.jsxDEV("stop",{offset:0,stopColor:u,stopOpacity:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:177,columnNumber:9},this),a.jsxDEV("stop",{offset:d,stopColor:u,stopOpacity:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:178,columnNumber:9},this),a.jsxDEV("stop",{offset:d,stopColor:h,stopOpacity:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:179,columnNumber:9},this),a.jsxDEV("stop",{offset:1,stopColor:h,stopOpacity:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:180,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:169,columnNumber:7},this);return a.jsxDEV("defs",{children:[f(`${r}-fill`,Math.min(1,.48*s),Math.min(1,.4*s)),f(`${r}-stroke`,1,1)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:184,columnNumber:7},this)}const o=t.length,b=t.map((d,f)=>{const P=c[f];return d!=null&&P!=null?d-P:void 0}),k=d=>Math.min(1,(d===u?.6:.52)*s),w=[];let C;b.forEach((d,f)=>{if(d==null)return;const P=d>=0?1:-1;if(C!=null&&P!==C){const N=b[f-1],_=N==null?1:N/(N-d),S=Ae("gap",f-1+_)/o;w.push({at:S,color:C>0?u:h},{at:S,color:P>0?u:h})}C=P});const V=b.find(d=>d!=null),g=V!=null&&V>=0?u:h,p=C!=null&&C>0?u:h;return a.jsxDEV("defs",{children:a.jsxDEV("linearGradient",{id:`${r}-fill`,gradientUnits:"userSpaceOnUse",x1:n.x,x2:n.x+n.width,y1:0,y2:0,children:[a.jsxDEV("stop",{offset:0,stopColor:g,stopOpacity:k(g)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:232,columnNumber:9},this),w.map(d=>a.jsxDEV("stop",{offset:d.at,stopColor:d.color,stopOpacity:k(d.color)},`${d.at}-${d.color}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:234,columnNumber:11},this)),a.jsxDEV("stop",{offset:1,stopColor:p,stopOpacity:k(p)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:241,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:224,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:223,columnNumber:5},this)}function ua({ink:e,mode:l,values:i,label:r,plans:s}){const t=Z(),c=le();if(!t||!c)return null;const n={fontSize:12,fill:e,fillOpacity:.62};if(l==="deviation"){const u=Number(c(0)),h=i.slice(0,3).reduce((o,b)=>o+(b??0),0);return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("line",{x1:t.x,x2:t.x+t.width,y1:u,y2:u,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:265,columnNumber:9},this),a.jsxDEV("text",{x:t.x,y:h>=0?u+15:u-6,...n,children:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:274,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:264,columnNumber:7},this)}const m=s[0];return m==null?null:a.jsxDEV("text",{x:t.x,y:Number(c(m))-10,pointerEvents:"none",...n,children:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:283,columnNumber:5},this)}function da({labels:e,values:l,selected:i,mode:r,accent:s,positive:t,negative:c,interactive:n,hover:m,selectMissingPeriods:u,select:h}){const o=Z(),b=le();if(!o||!b)return null;const k=l.length,w=o.width/k,C=i!=null?l[i]:void 0;let V=null;if(C!=null&&i!=null){const g=o.x+Ae(r,i)*w,p=Number(b(C)),d=C>=0?t:c,f=r==="gap"?s:d;V=a.jsxDEV("g",{pointerEvents:"none",children:[r==="deviation"?a.jsxDEV("line",{x1:g,x2:g,y1:p,y2:Number(b(0)),stroke:f,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:338,columnNumber:11},this):a.jsxDEV("line",{x1:g,x2:g,y1:p,y2:o.y+o.height,stroke:f,strokeDasharray:"2 3"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:347,columnNumber:11},this),a.jsxDEV("circle",{cx:g,cy:p,r:8,fill:f,fillOpacity:.22},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:356,columnNumber:9},this),a.jsxDEV("circle",{cx:g,cy:p,r:4,fill:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:357,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:336,columnNumber:7},this)}return a.jsxDEV(a.Fragment,{children:[V,n&&a.jsxDEV("g",{onMouseLeave:()=>m(void 0),children:l.map((g,p)=>{var d;return g==null&&!u?null:a.jsxDEV("rect",{className:"area-focus-hit",x:o.x+p*w,y:o.y,width:w,height:o.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>m(p),onClick:()=>h(p)},(d=e[p])==null?void 0:d.label,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:368,columnNumber:15},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:365,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:362,columnNumber:5},this)}const ca={top:10,right:0,bottom:0,left:0};function se({data:e,categoryKey:l,series:i,title:r,height:s,motion:t,grid:c=!1,strokeWidth:n=2,curve:m="monotone",opacity:u=.5,deviation:h,gap:o,selectedIndex:b,onSelect:k,onHover:w,currentIndex:C,selectMissingPeriods:V=!1}){var ue;const g=v.useId().replace(/:/g,""),p=h?"deviation":"gap",d=(o==null?void 0:o.fact)??((ue=i[0])==null?void 0:ue.key)??"",f=o==null?void 0:o.plan,P=Y,N=i.find(x=>x.key===d),_=(N==null?void 0:N.strokeColor)??(N==null?void 0:N.color)??P,{positive:S,negative:J}=h??o??{positive:oe,negative:ne},D=e.length,j=v.useMemo(()=>p==="deviation"?[{[H]:0,[d]:0},...e.map((x,A)=>({...x,[H]:A+1}))]:e.map((x,A)=>{const E=X(x[d]),G=X(x[f??""]);return{...x,[H]:A+.5,[Ce]:E!=null&&G!=null?[G,E]:null}}),[e,p,d,f]),M=v.useMemo(()=>e.map(x=>X(x[d])),[e,d]),L=v.useMemo(()=>e.map(x=>X(x[f??""])),[e,f]),q=v.useMemo(()=>e.map((x,A)=>({id:String(A),label:String(x[l]??""),isFuture:C!==void 0&&A>C})),[e,l,C]),Q=v.useMemo(()=>[0,D],[D]),I=v.useMemo(()=>Array.from({length:D},(x,A)=>A+.5),[D]),ee=v.useMemo(()=>{const x=(p==="deviation"?M:[...M,...L]).filter(U=>U!=null);if(!x.length)return[0,1];if(p==="deviation"){const U=Math.min(0,...x),de=Math.max(0,...x),ce=(de-U)*.18+2;return[U-ce,de+ce]}const A=Math.min(...x),E=Math.max(...x),G=(E-A)*.2||1;return[A-G*1.6,E+G]},[p,M,L]),K=b!=null&&b>=0&&b<D&&(V||M[b]!=null)?b:void 0,B=C!=null&&C>=0&&C<D?C:void 0,ae=v.useMemo(()=>({labels:q,selected:K,current:B,ink:P}),[q,K,B,P]),T=v.useRef({onSelect:k,onHover:w});T.current={onSelect:k,onHover:w};const y=v.useCallback(x=>{var A,E;return(E=(A=T.current).onHover)==null?void 0:E.call(A,x)},[]),$=v.useCallback(x=>{var A,E;return(E=(A=T.current).onSelect)==null?void 0:E.call(A,x)},[]),R={labels:q,mode:p,values:M,plans:L,selected:K,positive:S,negative:J,accent:_,ink:P,fill:u,uid:g,label:h?h.zeroLabel??"По плану":(o==null?void 0:o.planLabel)??"План",hover:y,select:$,interactive:!!(k||w),selectMissingPeriods:V},W={isAnimationActive:t?"auto":!1,animationDuration:700};return a.jsxDEV(Pe.Provider,{value:ae,children:a.jsxDEV("div",{style:{height:s,width:"100%"},children:a.jsxDEV(Ue,{width:"100%",height:"100%",children:a.jsxDEV(He,{accessibilityLayer:!1,data:j,margin:ca,"aria-label":r,children:[a.jsxDEV(Xe,{type:"number",dataKey:H,domain:Q,ticks:I,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:oa},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:547,columnNumber:13},this),a.jsxDEV(Ye,{hide:!0,domain:ee},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:559,columnNumber:13},this),c&&a.jsxDEV(Ze,{stroke:Ge,strokeOpacity:.3,verticalValues:[3,6,9]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:562,columnNumber:15},this),a.jsxDEV(la,{...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:568,columnNumber:13},this),a.jsxDEV(ua,{...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:569,columnNumber:13},this),p==="deviation"?a.jsxDEV(he,{dataKey:d,name:(N==null?void 0:N.label)??d,type:m,baseValue:0,fill:`url(#${g}-fill)`,fillOpacity:1,stroke:`url(#${g}-stroke)`,strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:571,columnNumber:15},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(he,{dataKey:Ce,type:m,fill:`url(#${g}-fill)`,fillOpacity:1,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:589,columnNumber:17},this),a.jsxDEV(pe,{dataKey:f,name:"План",type:m,stroke:P,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:601,columnNumber:17},this),a.jsxDEV(pe,{dataKey:d,name:(N==null?void 0:N.label)??d,type:m,stroke:_,strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:613,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:588,columnNumber:15},this),a.jsxDEV(Je,{zIndex:Qe.label+1,children:a.jsxDEV(da,{...R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:629,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:628,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:541,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:540,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:539,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/ui/AreaPlot.tsx",lineNumber:538,columnNumber:5},this)}try{se.displayName="AreaPlot",se.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:null,description:"",name:"motion",required:!0,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"{ positive: string; negative: string; zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"{ positive: string; negative: string; fact: string; plan: string; planLabel?: string; }"}},strokeWidth:{defaultValue:{value:"2"},description:"",name:"strokeWidth",required:!1,type:{name:"number"}},curve:{defaultValue:{value:"monotone"},description:"",name:"curve",required:!1,type:{name:"enum",value:[{value:'"linear"'},{value:'"monotone"'}]}},opacity:{defaultValue:{value:"0.5"},description:"",name:"opacity",required:!1,type:{name:"number"}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const we={s:132,m:186,l:322},ma=Y,ye={positive:oe,negative:ne},Ve={positive:ne,negative:oe};function De({size:e,action:l,periodLabel:i,headerSelect:r,cardRadius:s,accent:t,cardGlow:c,appearance:n,motion:m=!0,title:u,unit:h,year:o,currentMonth:b,rows:k,plot:w,empty:C,readout:V}){var T;const[g,p]=v.useState(),[d,f]=v.useState(),P=r==null?void 0:r.value,[N,_]=v.useState({year:o,periodId:P});(N.year!==o||N.periodId!==P)&&(_({year:o,periodId:P}),p(void 0),f(void 0));const S=Math.max(0,k.findIndex(y=>y.month===b)),J=d??g??((T=k[S])==null?void 0:T.month),D=k.findIndex(y=>y.month===J),j=k[D];if(!j)return null;const{value:M,status:L,detail:q,compactStatus:Q=L,tone:I}=V(j),{glow:ee,curve:K,stroke:B,fill:ae}={...ge,...n};return a.jsxDEV(be,{"aria-label":u,"data-slot":e,$radius:s,$accent:t,$glow:c===void 0?Math.round(ee*26):xe(c),$hasPeriodSelect:!!r,children:[a.jsxDEV("header",{className:"av-card-head",children:[a.jsxDEV("div",{className:"av-title",children:a.jsxDEV(Se,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:u,children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:117,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:116,columnNumber:9},this),r?a.jsxDEV(Le,{...r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:129,columnNumber:11},this):i!==""&&a.jsxDEV("span",{className:"av-card-year",title:i,children:i??o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:132,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:115,columnNumber:7},this),a.jsxDEV("div",{className:"av-card-body",children:[w?a.jsxDEV("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":k.length,"aria-valuenow":j.month,"aria-valuetext":j.fullLabel,onKeyDown:y=>{var R;const $={ArrowLeft:D-1,ArrowRight:D+1,Home:0,End:k.length-1}[y.key];$===void 0||!w||(y.preventDefault(),f(void 0),p((R=k[Math.max(0,Math.min(k.length-1,$))])==null?void 0:R.month))},children:a.jsxDEV(se,{...w,title:u,categoryKey:"label",height:we[e],grid:e==="l",motion:m,curve:K==="smooth"?"monotone":"linear",strokeWidth:B,opacity:ae,currentIndex:S,selectedIndex:D,selectMissingPeriods:!0,onSelect:y=>{var $;return p(($=k[y])==null?void 0:$.month)},onHover:y=>{var $;return f(y===void 0||($=k[y])==null?void 0:$.month)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:164,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:140,columnNumber:11},this):a.jsxDEV("div",{className:"av-card-plot av-card-empty",children:C},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:186,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-readout",children:[a.jsxDEV("span",{className:"av-card-period",title:`${j.fullLabel} ${o}`,children:[j.fullLabel," ",o]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:189,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-value",title:M===null?void 0:O(M,h),children:[a.jsxDEV("span",{children:M??"—"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:199,columnNumber:13},this),M!==null&&h&&a.jsxDEV("small",{children:O("",h)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:200,columnNumber:40},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:195,columnNumber:11},this),a.jsxDEV("span",{className:"av-card-status",title:L,children:a.jsxDEV("span",{"data-tone":I,children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:203,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:202,columnNumber:11},this),a.jsxDEV("span",{className:"av-card-status av-card-compact-status",title:[j.fullLabel,L,q].filter(Boolean).join(", "),children:[a.jsxDEV("span",{children:j.fullLabel},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:211,columnNumber:13},this)," ",a.jsxDEV("span",{"data-tone":I,children:Q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:212,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:205,columnNumber:11},this),q&&a.jsxDEV("span",{className:"av-card-detail",title:q,children:q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:215,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:188,columnNumber:9},this),l&&a.jsxDEV(ea,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":l.label,onClick:()=>l.onClick(),contentLeft:a.jsxDEV(aa,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:230,columnNumber:26},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:221,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:138,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:103,columnNumber:5},this)}function ha({data:e,wholeDeviation:l=!1,valueDigits:i,better:r="up",...s}){const t=v.useMemo(()=>ra(e),[e]),c=v.useMemo(()=>t.map(({label:u,gap:h})=>({label:u,gap:h})),[t]),n=r==="down"?Ve:ye,m=t.some(({gap:u})=>u!==null)?{data:c,series:[{key:"gap",label:"Отклонение от темпа",color:n.positive}],deviation:n}:null;return a.jsxDEV(De,{...s,title:e.title,unit:ke(e.unit),year:e.year,currentMonth:e.currentMonth,rows:t,plot:m,empty:"Нет данных для расчёта темпа",readout:u=>ia(u,e,l,i,r)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:262,columnNumber:5},this)}function pa({data:e,valueDigits:l,better:i="up",...r}){const s=v.useMemo(()=>ta(e),[e]),t=v.useMemo(()=>s.map(({label:n,actual:m,plan:u})=>({label:n,actual:m,plan:u})),[s]),c=s.some(({actual:n,plan:m})=>n!==null||m!==null)?{data:t,series:[{key:"actual",label:"Факт",color:Ie},{key:"plan",label:"План",color:ma,dash:"3 4"}],gap:{fact:"actual",plan:"plan",...i==="down"?Ve:ye}}:null;return a.jsxDEV(De,{...r,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:s,plot:c,empty:"Нет факта и плана",readout:n=>sa(n,e.unit,l,i)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:307,columnNumber:5},this)}function fe(e){if(Ee(e)){const{size:i,cardRadius:r,accent:s,cardGlow:t,appearance:c,headerSelect:n,periodLabel:m,loadState:u,onRetry:h}=e,o=i==="s";return a.jsxDEV(be,{"data-slot":i,$radius:r,$accent:s,$glow:t===void 0?Math.round(((c==null?void 0:c.glow)??ge.glow)*26):xe(t),$hasPeriodSelect:!1,children:a.jsxDEV(je,{loadState:u,onRetry:h,children:[a.jsxDEV("header",{className:"av-card-head",children:a.jsxDEV(Me,{period:!!n||m!==""},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:349,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:348,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-body",children:[a.jsxDEV("div",{className:"av-card-plot",children:a.jsxDEV($e,{"data-chart-placeholder":"plot",width:"100%",height:we[i]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:355,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:354,columnNumber:13},this),a.jsxDEV("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:a.jsxDEV(_e,{width:o?"42%":"70%",height:o?me.x16:me.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:362,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:361,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:353,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:347,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:336,columnNumber:7},this)}const{variant:l}=e;return l==="pace"?a.jsxDEV(ha,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:374,columnNumber:5},this):a.jsxDEV(pa,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:376,columnNumber:5},this)}try{fe.displayName="AreaPlanCard",fe.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}export{fe as A};
