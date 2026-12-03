import{r as P,b as a}from"./react-UEdzNlUe.js";import{a as Ee}from"./Typography-CfJuOHGD.js";import{e as je,s as me}from"./constants-C6GWE--G.js";import{C as Me}from"./chartPeriodSelect-BgqUS2Eh.js";import{dF as se,dy as oe,F as Y,w as $e,y as ke,dG as _e,d0 as Le,dr as qe,E as re,A as Se,C as ze,S as Oe}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{i as Te,C as Fe,a as Re,b as Ke,c as Ge,d as Ne}from"./chartCardState-bTpF9b6K.js";import{k as Ie,l as Be,w as O,j as R,n as ie,o as ve}from"./utils-MTCRjxJY.js";import{a as We,c as Ue,X as He,Y as Xe,C as Ye,b as pe,d as he,Z as Ze,D as Je,e as Z,f as le}from"./recharts-DQPS5PjI.js";import{q as Qe}from"./styled-components-IKYyaUSI.js";import{t as ea}from"./@salutejs/sdds-finai-0eFQVzMO.js";import{p as aa}from"./@salutejs/plasma-icons-C-jbBKBg.js";const fe="__gap",H="__x",X=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,be=P.createContext(null);function ra({payload:e,x:u,y:n}){var k,t;const i=P.useContext(be),s=Z();if(!i||!s)return null;const{labels:o,current:c,selected:l,ink:m}=i,d=Math.floor(Number((e==null?void 0:e.value)??0)),r=Ie(o,s.width/Math.max(1,o.length),(k=o[c??-1])==null?void 0:k.id,(t=o[l??-1])==null?void 0:t.id,void 0).find(N=>N.at===d);if(!r)return a.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:98,columnNumber:22},this);const f=r.text.length*12*.62/2,x=Math.min(s.x+s.width-f,Math.max(s.x+f,Number(u??0))),b=Number(n??0),h=r.mark==="selected"||r.mark==="current",V=r.future?.45:.62,A={fill:h?ke:m,fontWeight:h?600:400,fillOpacity:h?1:V};return a.jsxDEV("text",{x,y:b+13,textAnchor:"middle",fontSize:12,...A,children:r.text},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:113,columnNumber:5},this)}const ia=e=>a.jsxDEV(ra,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:118,columnNumber:47},void 0),ge=(e,u)=>e==="deviation"?u+1:u+.5;function na({positive:e,negative:u,mode:n,uid:i,fill:s,values:o,plans:c}){const l=Z(),m=le();if(!l||!m)return null;const d=e,p=u;if(n==="deviation"){const t=Math.min(1,Math.max(0,(Number(m(0))-l.y)/l.height)),N=(C,g,_)=>a.jsxDEV("linearGradient",{id:C,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:l.y,y2:l.y+l.height,children:[a.jsxDEV("stop",{offset:0,stopColor:d,stopOpacity:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:177,columnNumber:9},this),a.jsxDEV("stop",{offset:t,stopColor:d,stopOpacity:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:178,columnNumber:9},this),a.jsxDEV("stop",{offset:t,stopColor:p,stopOpacity:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:179,columnNumber:9},this),a.jsxDEV("stop",{offset:1,stopColor:p,stopOpacity:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:180,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:169,columnNumber:7},this);return a.jsxDEV("defs",{children:[N(`${i}-fill`,Math.min(1,.48*s),Math.min(1,.4*s)),N(`${i}-stroke`,1,1)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:184,columnNumber:7},this)}const r=o.length,f=o.map((t,N)=>{const C=c[N];return t!=null&&C!=null?t-C:void 0}),x=t=>Math.min(1,(t===d?.6:.52)*s),b=[];let h;f.forEach((t,N)=>{if(t==null)return;const C=t>=0?1:-1;if(h!=null&&C!==h){const g=f[N-1],_=g==null?1:g/(g-t),z=ge("gap",N-1+_)/r;b.push({at:z,color:h>0?d:p},{at:z,color:C>0?d:p})}h=C});const V=f.find(t=>t!=null),A=V!=null&&V>=0?d:p,k=h!=null&&h>0?d:p;return a.jsxDEV("defs",{children:a.jsxDEV("linearGradient",{id:`${i}-fill`,gradientUnits:"userSpaceOnUse",x1:l.x,x2:l.x+l.width,y1:0,y2:0,children:[a.jsxDEV("stop",{offset:0,stopColor:A,stopOpacity:x(A)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:232,columnNumber:9},this),b.map(t=>a.jsxDEV("stop",{offset:t.at,stopColor:t.color,stopOpacity:x(t.color)},`${t.at}-${t.color}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:234,columnNumber:11},this)),a.jsxDEV("stop",{offset:1,stopColor:k,stopOpacity:x(k)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:241,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:224,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:223,columnNumber:5},this)}function ta({ink:e,mode:u,values:n,label:i,plans:s}){const o=Z(),c=le();if(!o||!c)return null;const l={fontSize:12,fill:e,fillOpacity:.62};if(u==="deviation"){const d=Number(c(0)),p=n.slice(0,3).reduce((r,f)=>r+(f??0),0);return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("line",{x1:o.x,x2:o.x+o.width,y1:d,y2:d,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:265,columnNumber:9},this),a.jsxDEV("text",{x:o.x,y:p>=0?d+15:d-6,...l,children:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:274,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:264,columnNumber:7},this)}const m=s[0];return m==null?null:a.jsxDEV("text",{x:o.x,y:Number(c(m))-10,pointerEvents:"none",...l,children:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:283,columnNumber:5},this)}function sa({labels:e,values:u,selected:n,mode:i,accent:s,positive:o,negative:c,interactive:l,hover:m,selectMissingPeriods:d,select:p}){const r=Z(),f=le();if(!r||!f)return null;const x=u.length,b=r.width/x,h=n!=null?u[n]:void 0;let V=null;if(h!=null&&n!=null){const A=r.x+ge(i,n)*b,k=Number(f(h)),t=h>=0?o:c,N=i==="gap"?s:t;V=a.jsxDEV("g",{pointerEvents:"none",children:[i==="deviation"?a.jsxDEV("line",{x1:A,x2:A,y1:k,y2:Number(f(0)),stroke:N,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:338,columnNumber:11},this):a.jsxDEV("line",{x1:A,x2:A,y1:k,y2:r.y+r.height,stroke:N,strokeDasharray:"2 3"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:347,columnNumber:11},this),a.jsxDEV("circle",{cx:A,cy:k,r:8,fill:N,fillOpacity:.22},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:356,columnNumber:9},this),a.jsxDEV("circle",{cx:A,cy:k,r:4,fill:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:357,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:336,columnNumber:7},this)}return a.jsxDEV(a.Fragment,{children:[V,l&&a.jsxDEV("g",{onMouseLeave:()=>m(void 0),children:u.map((A,k)=>{var t;return A==null&&!d?null:a.jsxDEV("rect",{className:"area-focus-hit",x:r.x+k*b,y:r.y,width:b,height:r.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>m(k),onClick:()=>p(k)},(t=e[k])==null?void 0:t.label,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:368,columnNumber:15},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:365,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:362,columnNumber:5},this)}const oa={top:10,right:0,bottom:0,left:0};function ne({data:e,categoryKey:u,series:n,title:i,height:s,motion:o,grid:c=!1,strokeWidth:l=2,curve:m="monotone",opacity:d=.5,deviation:p,gap:r,selectedIndex:f,onSelect:x,onHover:b,currentIndex:h,selectMissingPeriods:V=!1}){var ue;const A=P.useId().replace(/:/g,""),k=p?"deviation":"gap",t=(r==null?void 0:r.fact)??((ue=n[0])==null?void 0:ue.key)??"",N=r==null?void 0:r.plan,C=Y,g=n.find(v=>v.key===t),_=(g==null?void 0:g.strokeColor)??(g==null?void 0:g.color)??C,{positive:z,negative:J}=p??r??{positive:oe,negative:se},D=e.length,j=P.useMemo(()=>k==="deviation"?[{[H]:0,[t]:0},...e.map((v,y)=>({...v,[H]:y+1}))]:e.map((v,y)=>{const E=X(v[t]),G=X(v[N??""]);return{...v,[H]:y+.5,[fe]:E!=null&&G!=null?[G,E]:null}}),[e,k,t,N]),M=P.useMemo(()=>e.map(v=>X(v[t])),[e,t]),L=P.useMemo(()=>e.map(v=>X(v[N??""])),[e,N]),q=P.useMemo(()=>e.map((v,y)=>({id:String(y),label:String(v[u]??""),isFuture:h!==void 0&&y>h})),[e,u,h]),Q=P.useMemo(()=>[0,D],[D]),I=P.useMemo(()=>Array.from({length:D},(v,y)=>y+.5),[D]),ee=P.useMemo(()=>{const v=(k==="deviation"?M:[...M,...L]).filter(U=>U!=null);if(!v.length)return[0,1];if(k==="deviation"){const U=Math.min(0,...v),ce=Math.max(0,...v),de=(ce-U)*.18+2;return[U-de,ce+de]}const y=Math.min(...v),E=Math.max(...v),G=(E-y)*.2||1;return[y-G*1.6,E+G]},[k,M,L]),K=f!=null&&f>=0&&f<D&&(V||M[f]!=null)?f:void 0,B=h!=null&&h>=0&&h<D?h:void 0,ae=P.useMemo(()=>({labels:q,selected:K,current:B,ink:C}),[q,K,B,C]),T=P.useRef({onSelect:x,onHover:b});T.current={onSelect:x,onHover:b};const w=P.useCallback(v=>{var y,E;return(E=(y=T.current).onHover)==null?void 0:E.call(y,v)},[]),$=P.useCallback(v=>{var y,E;return(E=(y=T.current).onSelect)==null?void 0:E.call(y,v)},[]),F={labels:q,mode:k,values:M,plans:L,selected:K,positive:z,negative:J,accent:_,ink:C,fill:d,uid:A,label:p?p.zeroLabel??"По плану":(r==null?void 0:r.planLabel)??"План",hover:w,select:$,interactive:!!(x||b),selectMissingPeriods:V},W={isAnimationActive:o?"auto":!1,animationDuration:700};return a.jsxDEV(be.Provider,{value:ae,children:a.jsxDEV("div",{style:{height:s,width:"100%"},children:a.jsxDEV(We,{width:"100%",height:"100%",children:a.jsxDEV(Ue,{accessibilityLayer:!1,data:j,margin:oa,"aria-label":i,children:[a.jsxDEV(He,{type:"number",dataKey:H,domain:Q,ticks:I,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:ia},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:547,columnNumber:13},this),a.jsxDEV(Xe,{hide:!0,domain:ee},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:559,columnNumber:13},this),c&&a.jsxDEV(Ye,{stroke:$e,strokeOpacity:.3,verticalValues:[3,6,9]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:562,columnNumber:15},this),a.jsxDEV(na,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:568,columnNumber:13},this),a.jsxDEV(ta,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:569,columnNumber:13},this),k==="deviation"?a.jsxDEV(pe,{dataKey:t,name:(g==null?void 0:g.label)??t,type:m,baseValue:0,fill:`url(#${A}-fill)`,fillOpacity:1,stroke:`url(#${A}-stroke)`,strokeWidth:l,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:571,columnNumber:15},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(pe,{dataKey:fe,type:m,fill:`url(#${A}-fill)`,fillOpacity:1,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:589,columnNumber:17},this),a.jsxDEV(he,{dataKey:N,name:"План",type:m,stroke:C,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:601,columnNumber:17},this),a.jsxDEV(he,{dataKey:t,name:(g==null?void 0:g.label)??t,type:m,stroke:_,strokeWidth:l,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:613,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:588,columnNumber:15},this),a.jsxDEV(Ze,{zIndex:Je.label+1,children:a.jsxDEV(sa,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:629,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:628,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:541,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:540,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:539,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:538,columnNumber:5},this)}try{ne.displayName="AreaPlot",ne.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:null,description:"",name:"motion",required:!0,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"{ positive: string; negative: string; zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"{ positive: string; negative: string; fact: string; plan: string; planLabel?: string; }"}},strokeWidth:{defaultValue:{value:"2"},description:"",name:"strokeWidth",required:!1,type:{name:"number"}},curve:{defaultValue:{value:"monotone"},description:"",name:"curve",required:!1,type:{name:"enum",value:[{value:'"linear"'},{value:'"monotone"'}]}},opacity:{defaultValue:{value:"0.5"},description:"",name:"opacity",required:!1,type:{name:"number"}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const te=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,u)=>({month:u+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function S(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function la(e){const u=new Map(e.periods.map(s=>[s.month,s])),n=S(e.annualPlan);let i=0;return te.map(s=>{var d;const{month:o}=s,c=o<=e.currentMonth?S((d=u.get(o))==null?void 0:d.actual):null;i=i===null||c===null?null:S(i+c);const l=n===null?null:n*(o/te.length),m=i===null||l===null?null:S(i-l);return{...s,actual:c,cumulative:i,gap:m}})}function ua(e){const u=new Map(e.periods.map(n=>[n.month,n]));return te.map(n=>{const{month:i}=n,s=u.get(i),o=i<=e.currentMonth?S(s==null?void 0:s.actual):null,c=S(s==null?void 0:s.plan),l=o===null||c===null?null:S(o-c),m=o===null||c===null||c===0?null:S(o/c*100);return{...n,actual:o,plan:c,delta:l,percent:m}})}const Pe=Qe.article`
  & {
    --area-accent: ${({$accent:e="blue"})=>je[e]};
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
      ${_e};
    color: ${Y};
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
    background: ${qe};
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
    color: ${Se};
  }
  & .av-card-status [data-tone='negative'] {
    color: ${ze};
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

  ${Be}
`,Ae={curve:"smooth",stroke:2,fill:.5,glow:.35},Ce={s:132,m:186,l:322},ca=Y,ye={positive:oe,negative:se},we={positive:se,negative:oe};function Ve(e,u,n){return u==="0"||u.startsWith("0,")?"accent":e>0===(n==="up")?"positive":"negative"}function De({size:e,action:u,periodLabel:n,headerSelect:i,cardRadius:s,accent:o,cardGlow:c,appearance:l,motion:m=!0,title:d,unit:p,year:r,currentMonth:f,rows:x,plot:b,empty:h,readout:V}){var T;const[A,k]=P.useState(),[t,N]=P.useState(),C=i==null?void 0:i.value,[g,_]=P.useState({year:r,periodId:C});(g.year!==r||g.periodId!==C)&&(_({year:r,periodId:C}),k(void 0),N(void 0));const z=Math.max(0,x.findIndex(w=>w.month===f)),J=t??A??((T=x[z])==null?void 0:T.month),D=x.findIndex(w=>w.month===J),j=x[D];if(!j)return null;const{value:M,status:L,detail:q,compactStatus:Q=L,tone:I}=V(j),{glow:ee,curve:K,stroke:B,fill:ae}={...Ae,...l};return a.jsxDEV(Pe,{"aria-label":d,"data-slot":e,$radius:s,$accent:o,$glow:c===void 0?Math.round(ee*26):Ne(c),$hasPeriodSelect:!!i,children:[a.jsxDEV("header",{className:"av-card-head",children:[a.jsxDEV("div",{className:"av-title",children:a.jsxDEV(Ee,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:d,children:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:132,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:131,columnNumber:9},this),i?a.jsxDEV(Me,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:144,columnNumber:11},this):n!==""&&a.jsxDEV("span",{className:"av-card-year",title:n,children:n??r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:147,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:130,columnNumber:7},this),a.jsxDEV("div",{className:"av-card-body",children:[b?a.jsxDEV("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":x.length,"aria-valuenow":j.month,"aria-valuetext":j.fullLabel,onKeyDown:w=>{var F;const $={ArrowLeft:D-1,ArrowRight:D+1,Home:0,End:x.length-1}[w.key];$===void 0||!b||(w.preventDefault(),N(void 0),k((F=x[Math.max(0,Math.min(x.length-1,$))])==null?void 0:F.month))},children:a.jsxDEV(ne,{...b,title:d,categoryKey:"label",height:Ce[e],grid:e==="l",motion:m,curve:K==="smooth"?"monotone":"linear",strokeWidth:B,opacity:ae,currentIndex:z,selectedIndex:D,selectMissingPeriods:!0,onSelect:w=>{var $;return k(($=x[w])==null?void 0:$.month)},onHover:w=>{var $;return N(w===void 0||($=x[w])==null?void 0:$.month)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:179,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:155,columnNumber:11},this):a.jsxDEV("div",{className:"av-card-plot av-card-empty",children:h},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:201,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-readout",children:[a.jsxDEV("span",{className:"av-card-period",title:`${j.fullLabel} ${r}`,children:[j.fullLabel," ",r]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:204,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-value",title:M===null?void 0:O(M,p),children:[a.jsxDEV("span",{children:M??"—"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:214,columnNumber:13},this),M!==null&&p&&a.jsxDEV("small",{children:O("",p)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:215,columnNumber:40},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:210,columnNumber:11},this),a.jsxDEV("span",{className:"av-card-status",title:L,children:a.jsxDEV("span",{"data-tone":I,children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:218,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:217,columnNumber:11},this),a.jsxDEV("span",{className:"av-card-status av-card-compact-status",title:[j.fullLabel,L,q].filter(Boolean).join(", "),children:[a.jsxDEV("span",{children:j.fullLabel},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:226,columnNumber:13},this)," ",a.jsxDEV("span",{"data-tone":I,children:Q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:227,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:220,columnNumber:11},this),q&&a.jsxDEV("span",{className:"av-card-detail",title:q,children:q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:230,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:203,columnNumber:9},this),u&&a.jsxDEV(ea,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":u.label,onClick:()=>u.onClick(),contentLeft:a.jsxDEV(aa,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:245,columnNumber:26},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:236,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:153,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:118,columnNumber:5},this)}function da({data:e,wholeDeviation:u=!1,valueDigits:n,better:i="up",...s}){const o=e.unit.trim()==="%"?e.unit:"",c=P.useMemo(()=>la(e),[e]),l=P.useMemo(()=>c.map(({label:p,gap:r})=>({label:p,gap:r})),[c]),m=i==="down"?we:ye,d=c.some(({gap:p})=>p!==null)?{data:l,series:[{key:"gap",label:"Отклонение от темпа",color:m.positive}],deviation:m}:null;return a.jsxDEV(De,{...s,title:e.title,unit:ve(e.unit),year:e.year,currentMonth:e.currentMonth,rows:c,plot:d,empty:"Нет данных для расчёта темпа",readout:({actual:p,cumulative:r,gap:f})=>{if(r===null)return{value:null,status:p===null?"Нет факта":"Нет накопленного факта",compactStatus:p===null?void 0:"Нет накопления",detail:p===null?void 0:"Факт за месяц есть, накопление недоступно"};if(f===null)return{value:null,status:Number.isFinite(e.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${O(R(r,n),e.unit)}`};const x=u?ie(Math.round(f)):ie(f,n),b=Ve(f,x,i),h={accent:"идём по плану",positive:i==="down"?"ниже планового темпа":"опережаем план",negative:i==="down"?"выше планового темпа":"отстаём от плана"}[b];return{value:x,status:h,tone:b,detail:`накоплено ${O(R(r,n),o)} из ${O(R(e.annualPlan,n),o)}`}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:278,columnNumber:5},this)}function ma({data:e,valueDigits:u,better:n="up",...i}){const s=P.useMemo(()=>ua(e),[e]),o=P.useMemo(()=>s.map(({label:l,actual:m,plan:d})=>({label:l,actual:m,plan:d})),[s]),c=s.some(({actual:l,plan:m})=>l!==null||m!==null)?{data:o,series:[{key:"actual",label:"Факт",color:Oe},{key:"plan",label:"План",color:ca,dash:"3 4"}],gap:{fact:"actual",plan:"plan",...n==="down"?we:ye}}:null;return a.jsxDEV(De,{...i,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:s,plot:c,empty:"Нет факта и плана",readout:({actual:l,plan:m,delta:d,percent:p})=>{if(l===null){const h=m===null?void 0:`план ${O(R(m,u),e.unit)}`;return{value:null,status:"Нет факта",compactStatus:h,detail:h}}const r=R(l,u);if(d===null)return{value:r,status:m===null?"Нет плана":"Разница недоступна"};const f=ie(d,u),x=`${O(f,ve(e.unit))} к плану`,b=Ve(d,f,n);return p===null?{value:r,status:x,tone:b}:{value:r,status:`${R(Math.round(p)||0)}% плана`,detail:x,tone:b}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:370,columnNumber:5},this)}function xe(e){if(Te(e)){const{size:n,cardRadius:i,accent:s,cardGlow:o,appearance:c,headerSelect:l,periodLabel:m,loadState:d,onRetry:p}=e,r=n==="s";return a.jsxDEV(Pe,{"data-slot":n,$radius:i,$accent:s,$glow:o===void 0?Math.round(((c==null?void 0:c.glow)??Ae.glow)*26):Ne(o),$hasPeriodSelect:!1,children:a.jsxDEV(Fe,{loadState:d,onRetry:p,children:[a.jsxDEV("header",{className:"av-card-head",children:a.jsxDEV(Re,{period:!!l||m!==""},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:447,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:446,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-body",children:[a.jsxDEV("div",{className:"av-card-plot",children:a.jsxDEV(Ke,{"data-chart-placeholder":"plot",width:"100%",height:Ce[n]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:453,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:452,columnNumber:13},this),a.jsxDEV("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:a.jsxDEV(Ge,{width:r?"42%":"70%",height:r?me.x16:me.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:460,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:459,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:451,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:445,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:434,columnNumber:7},this)}const{variant:u}=e;return u==="pace"?a.jsxDEV(da,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:472,columnNumber:5},this):a.jsxDEV(ma,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:474,columnNumber:5},this)}try{xe.displayName="AreaPlanCard",xe.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}export{xe as A};
