import{r as g,b as a}from"./react-UEdzNlUe.js";import{a as Ee}from"./Typography-DOglaxqa.js";import{s as me}from"./constants-D5C7AFMA.js";import{C as je}from"./chartPeriodSelect-P05wBTQ5.js";import{dv as ne,dl as oe,F as Y,w as Me,y as xe,dA as $e,cP as _e,dd as Le,E as re,A as qe,C as ze,dh as Se}from"./@sddsjs/sdds_finai-Cbyj5MhD.js";import{i as Oe,C as Te,a as Fe,b as Re,c as Ke,d as ke}from"./chartCardState-C6b9zRV0.js";import{k as Ie,l as Be,w as O,j as R,n as te,o as Ne}from"./utils-tG4u-YB2.js";import{a as Ge,c as We,X as Ue,Y as He,C as Xe,b as he,d as pe,Z as Ye,D as Ze,e as Z,f as le}from"./recharts-vTQzgzgJ.js";import{c as Je}from"./chartCardAccents-Dm5vb_0D.js";import{q as Qe}from"./styled-components-CxzYahXk.js";import{t as ea}from"./@salutejs/sdds-finai-BGp5xmb7.js";import{p as aa}from"./@salutejs/plasma-icons-B7bnhNbY.js";const Ce="__gap",H="__x",X=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,ve=g.createContext(null);function ra({payload:e,x:u,y:s}){var x,i;const t=g.useContext(ve),n=Z();if(!t||!n)return null;const{labels:o,current:d,selected:l,ink:m}=t,c=Math.floor(Number((e==null?void 0:e.value)??0)),r=Ie(o,n.width/Math.max(1,o.length),(x=o[d??-1])==null?void 0:x.id,(i=o[l??-1])==null?void 0:i.id,void 0).find(k=>k.at===c);if(!r)return a.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:98,columnNumber:22},this);const C=r.text.length*12*.62/2,f=Math.min(n.x+n.width-C,Math.max(n.x+C,Number(u??0))),v=Number(s??0),p=r.mark==="selected"||r.mark==="current",V=r.future?.45:.62,P={fill:p?xe:m,fontWeight:p?600:400,fillOpacity:p?1:V};return a.jsxDEV("text",{x:f,y:v+13,textAnchor:"middle",fontSize:12,...P,children:r.text},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:113,columnNumber:5},this)}const ta=e=>a.jsxDEV(ra,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:118,columnNumber:47},void 0),be=(e,u)=>e==="deviation"?u+1:u+.5;function sa({positive:e,negative:u,mode:s,uid:t,fill:n,values:o,plans:d}){const l=Z(),m=le();if(!l||!m)return null;const c=e,h=u;if(s==="deviation"){const i=Math.min(1,Math.max(0,(Number(m(0))-l.y)/l.height)),k=(A,b,_)=>a.jsxDEV("linearGradient",{id:A,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:l.y,y2:l.y+l.height,children:[a.jsxDEV("stop",{offset:0,stopColor:c,stopOpacity:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:177,columnNumber:9},this),a.jsxDEV("stop",{offset:i,stopColor:c,stopOpacity:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:178,columnNumber:9},this),a.jsxDEV("stop",{offset:i,stopColor:h,stopOpacity:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:179,columnNumber:9},this),a.jsxDEV("stop",{offset:1,stopColor:h,stopOpacity:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:180,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:169,columnNumber:7},this);return a.jsxDEV("defs",{children:[k(`${t}-fill`,Math.min(1,.48*n),Math.min(1,.4*n)),k(`${t}-stroke`,1,1)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:184,columnNumber:7},this)}const r=o.length,C=o.map((i,k)=>{const A=d[k];return i!=null&&A!=null?i-A:void 0}),f=i=>Math.min(1,(i===c?.6:.52)*n),v=[];let p;C.forEach((i,k)=>{if(i==null)return;const A=i>=0?1:-1;if(p!=null&&A!==p){const b=C[k-1],_=b==null?1:b/(b-i),S=be("gap",k-1+_)/r;v.push({at:S,color:p>0?c:h},{at:S,color:A>0?c:h})}p=A});const V=C.find(i=>i!=null),P=V!=null&&V>=0?c:h,x=p!=null&&p>0?c:h;return a.jsxDEV("defs",{children:a.jsxDEV("linearGradient",{id:`${t}-fill`,gradientUnits:"userSpaceOnUse",x1:l.x,x2:l.x+l.width,y1:0,y2:0,children:[a.jsxDEV("stop",{offset:0,stopColor:P,stopOpacity:f(P)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:232,columnNumber:9},this),v.map(i=>a.jsxDEV("stop",{offset:i.at,stopColor:i.color,stopOpacity:f(i.color)},`${i.at}-${i.color}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:234,columnNumber:11},this)),a.jsxDEV("stop",{offset:1,stopColor:x,stopOpacity:f(x)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:241,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:224,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:223,columnNumber:5},this)}function ia({ink:e,mode:u,values:s,label:t,plans:n}){const o=Z(),d=le();if(!o||!d)return null;const l={fontSize:12,fill:e,fillOpacity:.62};if(u==="deviation"){const c=Number(d(0)),h=s.slice(0,3).reduce((r,C)=>r+(C??0),0);return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("line",{x1:o.x,x2:o.x+o.width,y1:c,y2:c,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:265,columnNumber:9},this),a.jsxDEV("text",{x:o.x,y:h>=0?c+15:c-6,...l,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:274,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:264,columnNumber:7},this)}const m=n[0];return m==null?null:a.jsxDEV("text",{x:o.x,y:Number(d(m))-10,pointerEvents:"none",...l,children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:283,columnNumber:5},this)}function na({labels:e,values:u,selected:s,mode:t,accent:n,positive:o,negative:d,interactive:l,hover:m,selectMissingPeriods:c,select:h}){const r=Z(),C=le();if(!r||!C)return null;const f=u.length,v=r.width/f,p=s!=null?u[s]:void 0;let V=null;if(p!=null&&s!=null){const P=r.x+be(t,s)*v,x=Number(C(p)),i=p>=0?o:d,k=t==="gap"?n:i;V=a.jsxDEV("g",{pointerEvents:"none",children:[t==="deviation"?a.jsxDEV("line",{x1:P,x2:P,y1:x,y2:Number(C(0)),stroke:k,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:338,columnNumber:11},this):a.jsxDEV("line",{x1:P,x2:P,y1:x,y2:r.y+r.height,stroke:k,strokeDasharray:"2 3"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:347,columnNumber:11},this),a.jsxDEV("circle",{cx:P,cy:x,r:8,fill:k,fillOpacity:.22},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:356,columnNumber:9},this),a.jsxDEV("circle",{cx:P,cy:x,r:4,fill:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:357,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:336,columnNumber:7},this)}return a.jsxDEV(a.Fragment,{children:[V,l&&a.jsxDEV("g",{onMouseLeave:()=>m(void 0),children:u.map((P,x)=>{var i;return P==null&&!c?null:a.jsxDEV("rect",{className:"area-focus-hit",x:r.x+x*v,y:r.y,width:v,height:r.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>m(x),onClick:()=>h(x)},(i=e[x])==null?void 0:i.label,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:368,columnNumber:15},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:365,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:362,columnNumber:5},this)}const oa={top:10,right:0,bottom:0,left:0};function se({data:e,categoryKey:u,series:s,title:t,height:n,motion:o,grid:d=!1,strokeWidth:l=2,curve:m="monotone",opacity:c=.5,deviation:h,gap:r,selectedIndex:C,onSelect:f,onHover:v,currentIndex:p,selectMissingPeriods:V=!1}){var ue;const P=g.useId().replace(/:/g,""),x=h?"deviation":"gap",i=(r==null?void 0:r.fact)??((ue=s[0])==null?void 0:ue.key)??"",k=r==null?void 0:r.plan,A=Y,b=s.find(N=>N.key===i),_=(b==null?void 0:b.strokeColor)??(b==null?void 0:b.color)??A,{positive:S,negative:J}=h??r??{positive:oe,negative:ne},D=e.length,j=g.useMemo(()=>x==="deviation"?[{[H]:0,[i]:0},...e.map((N,w)=>({...N,[H]:w+1}))]:e.map((N,w)=>{const E=X(N[i]),I=X(N[k??""]);return{...N,[H]:w+.5,[Ce]:E!=null&&I!=null?[I,E]:null}}),[e,x,i,k]),M=g.useMemo(()=>e.map(N=>X(N[i])),[e,i]),L=g.useMemo(()=>e.map(N=>X(N[k??""])),[e,k]),q=g.useMemo(()=>e.map((N,w)=>({id:String(w),label:String(N[u]??""),isFuture:p!==void 0&&w>p})),[e,u,p]),Q=g.useMemo(()=>[0,D],[D]),B=g.useMemo(()=>Array.from({length:D},(N,w)=>w+.5),[D]),ee=g.useMemo(()=>{const N=(x==="deviation"?M:[...M,...L]).filter(U=>U!=null);if(!N.length)return[0,1];if(x==="deviation"){const U=Math.min(0,...N),de=Math.max(0,...N),ce=(de-U)*.18+2;return[U-ce,de+ce]}const w=Math.min(...N),E=Math.max(...N),I=(E-w)*.2||1;return[w-I*1.6,E+I]},[x,M,L]),K=C!=null&&C>=0&&C<D&&(V||M[C]!=null)?C:void 0,G=p!=null&&p>=0&&p<D?p:void 0,ae=g.useMemo(()=>({labels:q,selected:K,current:G,ink:A}),[q,K,G,A]),T=g.useRef({onSelect:f,onHover:v});T.current={onSelect:f,onHover:v};const y=g.useCallback(N=>{var w,E;return(E=(w=T.current).onHover)==null?void 0:E.call(w,N)},[]),$=g.useCallback(N=>{var w,E;return(E=(w=T.current).onSelect)==null?void 0:E.call(w,N)},[]),F={labels:q,mode:x,values:M,plans:L,selected:K,positive:S,negative:J,accent:_,ink:A,fill:c,uid:P,label:h?h.zeroLabel??"По плану":(r==null?void 0:r.planLabel)??"План",hover:y,select:$,interactive:!!(f||v),selectMissingPeriods:V},W={isAnimationActive:o?"auto":!1,animationDuration:700};return a.jsxDEV(ve.Provider,{value:ae,children:a.jsxDEV("div",{style:{height:n,width:"100%"},children:a.jsxDEV(Ge,{width:"100%",height:"100%",children:a.jsxDEV(We,{accessibilityLayer:!1,data:j,margin:oa,"aria-label":t,children:[a.jsxDEV(Ue,{type:"number",dataKey:H,domain:Q,ticks:B,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:ta},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:547,columnNumber:13},this),a.jsxDEV(He,{hide:!0,domain:ee},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:559,columnNumber:13},this),d&&a.jsxDEV(Xe,{stroke:Me,strokeOpacity:.3,verticalValues:[3,6,9]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:562,columnNumber:15},this),a.jsxDEV(sa,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:568,columnNumber:13},this),a.jsxDEV(ia,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:569,columnNumber:13},this),x==="deviation"?a.jsxDEV(he,{dataKey:i,name:(b==null?void 0:b.label)??i,type:m,baseValue:0,fill:`url(#${P}-fill)`,fillOpacity:1,stroke:`url(#${P}-stroke)`,strokeWidth:l,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:571,columnNumber:15},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(he,{dataKey:Ce,type:m,fill:`url(#${P}-fill)`,fillOpacity:1,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:589,columnNumber:17},this),a.jsxDEV(pe,{dataKey:k,name:"План",type:m,stroke:A,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:601,columnNumber:17},this),a.jsxDEV(pe,{dataKey:i,name:(b==null?void 0:b.label)??i,type:m,stroke:_,strokeWidth:l,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...W},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:613,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:588,columnNumber:15},this),a.jsxDEV(Ye,{zIndex:Ze.label+1,children:a.jsxDEV(na,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:629,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:628,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:541,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:540,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:539,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlot.tsx",lineNumber:538,columnNumber:5},this)}try{se.displayName="AreaPlot",se.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:null,description:"",name:"motion",required:!0,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"{ positive: string; negative: string; zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"{ positive: string; negative: string; fact: string; plan: string; planLabel?: string; }"}},strokeWidth:{defaultValue:{value:"2"},description:"",name:"strokeWidth",required:!1,type:{name:"number"}},curve:{defaultValue:{value:"monotone"},description:"",name:"curve",required:!1,type:{name:"enum",value:[{value:'"linear"'},{value:'"monotone"'}]}},opacity:{defaultValue:{value:"0.5"},description:"",name:"opacity",required:!1,type:{name:"number"}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const ie=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,u)=>({month:u+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function z(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function la(e){const u=new Map(e.periods.map(n=>[n.month,n])),s=z(e.annualPlan);let t=0;return ie.map(n=>{var c;const{month:o}=n,d=o<=e.currentMonth?z((c=u.get(o))==null?void 0:c.actual):null;t=t===null||d===null?null:z(t+d);const l=s===null?null:s*(o/ie.length),m=t===null||l===null?null:z(t-l);return{...n,actual:d,cumulative:t,gap:m}})}function ua(e){const u=new Map(e.periods.map(s=>[s.month,s]));return ie.map(s=>{const{month:t}=s,n=u.get(t),o=t<=e.currentMonth?z(n==null?void 0:n.actual):null,d=z(n==null?void 0:n.plan),l=o===null||d===null?null:z(o-d),m=o===null||d===null||d===0?null:z(o/d*100);return{...s,actual:o,plan:d,delta:l,percent:m}})}const ge=Qe.article`
  & {
    --area-accent: ${({$accent:e="blue"})=>Je[e]};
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
      ${$e};
    color: ${Y};
    ${_e}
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
    background: ${Le};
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
    color: ${qe};
  }
  & .av-card-status [data-tone='negative'] {
    color: ${ze};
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
`,Pe={curve:"smooth",stroke:2,fill:.5,glow:.35},Ae={s:132,m:186,l:322},da=Y,we={positive:oe,negative:ne},ye={positive:ne,negative:oe};function Ve(e,u,s){return u==="0"||u.startsWith("0,")?"accent":e>0===(s==="up")?"positive":"negative"}function De({size:e,action:u,periodLabel:s,headerSelect:t,cardRadius:n,accent:o,cardGlow:d,appearance:l,motion:m=!0,title:c,unit:h,year:r,currentMonth:C,rows:f,plot:v,empty:p,readout:V}){var T;const[P,x]=g.useState(),[i,k]=g.useState(),A=t==null?void 0:t.value,[b,_]=g.useState({year:r,periodId:A});(b.year!==r||b.periodId!==A)&&(_({year:r,periodId:A}),x(void 0),k(void 0));const S=Math.max(0,f.findIndex(y=>y.month===C)),J=i??P??((T=f[S])==null?void 0:T.month),D=f.findIndex(y=>y.month===J),j=f[D];if(!j)return null;const{value:M,status:L,detail:q,compactStatus:Q=L,tone:B}=V(j),{glow:ee,curve:K,stroke:G,fill:ae}={...Pe,...l};return a.jsxDEV(ge,{"aria-label":c,"data-slot":e,$radius:n,$accent:o,$glow:d===void 0?Math.round(ee*26):ke(d),$hasPeriodSelect:!!t,children:[a.jsxDEV("header",{className:"av-card-head",children:[a.jsxDEV("div",{className:"av-title",children:a.jsxDEV(Ee,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:c,children:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:132,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:131,columnNumber:9},this),t?a.jsxDEV(je,{...t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:144,columnNumber:11},this):s!==""&&a.jsxDEV("span",{className:"av-card-year",title:s,children:s??r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:147,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:130,columnNumber:7},this),a.jsxDEV("div",{className:"av-card-body",children:[v?a.jsxDEV("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":f.length,"aria-valuenow":j.month,"aria-valuetext":j.fullLabel,onKeyDown:y=>{var F;const $={ArrowLeft:D-1,ArrowRight:D+1,Home:0,End:f.length-1}[y.key];$===void 0||!v||(y.preventDefault(),k(void 0),x((F=f[Math.max(0,Math.min(f.length-1,$))])==null?void 0:F.month))},children:a.jsxDEV(se,{...v,title:c,categoryKey:"label",height:Ae[e],grid:e==="l",motion:m,curve:K==="smooth"?"monotone":"linear",strokeWidth:G,opacity:ae,currentIndex:S,selectedIndex:D,selectMissingPeriods:!0,onSelect:y=>{var $;return x(($=f[y])==null?void 0:$.month)},onHover:y=>{var $;return k(y===void 0||($=f[y])==null?void 0:$.month)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:179,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:155,columnNumber:11},this):a.jsxDEV("div",{className:"av-card-plot av-card-empty",children:p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:201,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-readout",children:[a.jsxDEV("span",{className:"av-card-period",title:`${j.fullLabel} ${r}`,children:[j.fullLabel," ",r]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:204,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-value",title:M===null?void 0:O(M,h),children:[a.jsxDEV("span",{children:M??"—"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:214,columnNumber:13},this),M!==null&&h&&a.jsxDEV("small",{children:O("",h)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:215,columnNumber:40},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:210,columnNumber:11},this),a.jsxDEV("span",{className:"av-card-status",title:L,children:a.jsxDEV("span",{"data-tone":B,children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:218,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:217,columnNumber:11},this),a.jsxDEV("span",{className:"av-card-status av-card-compact-status",title:[j.fullLabel,L,q].filter(Boolean).join(", "),children:[a.jsxDEV("span",{children:j.fullLabel},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:226,columnNumber:13},this)," ",a.jsxDEV("span",{"data-tone":B,children:Q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:227,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:220,columnNumber:11},this),q&&a.jsxDEV("span",{className:"av-card-detail",title:q,children:q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:230,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:203,columnNumber:9},this),u&&a.jsxDEV(ea,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":u.label,onClick:()=>u.onClick(),contentLeft:a.jsxDEV(aa,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:245,columnNumber:26},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:236,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:153,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:118,columnNumber:5},this)}function ca({data:e,wholeDeviation:u=!1,valueDigits:s,better:t="up",...n}){const o=e.unit.trim()==="%"?e.unit:"",d=g.useMemo(()=>la(e),[e]),l=g.useMemo(()=>d.map(({label:h,gap:r})=>({label:h,gap:r})),[d]),m=t==="down"?ye:we,c=d.some(({gap:h})=>h!==null)?{data:l,series:[{key:"gap",label:"Отклонение от темпа",color:m.positive}],deviation:m}:null;return a.jsxDEV(De,{...n,title:e.title,unit:Ne(e.unit),year:e.year,currentMonth:e.currentMonth,rows:d,plot:c,empty:"Нет данных для расчёта темпа",readout:({actual:h,cumulative:r,gap:C})=>{if(r===null)return{value:null,status:h===null?"Нет факта":"Нет накопленного факта",compactStatus:h===null?void 0:"Нет накопления",detail:h===null?void 0:"Факт за месяц есть, накопление недоступно"};if(C===null)return{value:null,status:Number.isFinite(e.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${O(R(r,s),e.unit)}`};const f=u?te(Math.round(C)):te(C,s),v=Ve(C,f,t),p={accent:"идём по плану",positive:t==="down"?"ниже планового темпа":"опережаем план",negative:t==="down"?"выше планового темпа":"отстаём от плана"}[v];return{value:f,status:p,tone:v,detail:`накоплено ${O(R(r,s),o)} из ${O(R(e.annualPlan,s),o)}`}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:278,columnNumber:5},this)}function ma({data:e,valueDigits:u,better:s="up",...t}){const n=g.useMemo(()=>ua(e),[e]),o=g.useMemo(()=>n.map(({label:l,actual:m,plan:c})=>({label:l,actual:m,plan:c})),[n]),d=n.some(({actual:l,plan:m})=>l!==null||m!==null)?{data:o,series:[{key:"actual",label:"Факт",color:Se},{key:"plan",label:"План",color:da,dash:"3 4"}],gap:{fact:"actual",plan:"plan",...s==="down"?ye:we}}:null;return a.jsxDEV(De,{...t,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:n,plot:d,empty:"Нет факта и плана",readout:({actual:l,plan:m,delta:c,percent:h})=>{if(l===null){const p=m===null?void 0:`план ${O(R(m,u),e.unit)}`;return{value:null,status:"Нет факта",compactStatus:p,detail:p}}const r=R(l,u);if(c===null)return{value:r,status:m===null?"Нет плана":"Разница недоступна"};const C=te(c,u),f=`${O(C,Ne(e.unit))} к плану`,v=Ve(c,C,s);return h===null?{value:r,status:f,tone:v}:{value:r,status:`${R(Math.round(h)||0)}% плана`,detail:f,tone:v}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:370,columnNumber:5},this)}function fe(e){if(Oe(e)){const{size:s,cardRadius:t,accent:n,cardGlow:o,appearance:d,headerSelect:l,periodLabel:m,loadState:c,onRetry:h}=e,r=s==="s";return a.jsxDEV(ge,{"data-slot":s,$radius:t,$accent:n,$glow:o===void 0?Math.round(((d==null?void 0:d.glow)??Pe.glow)*26):ke(o),$hasPeriodSelect:!1,children:a.jsxDEV(Te,{loadState:c,onRetry:h,children:[a.jsxDEV("header",{className:"av-card-head",children:a.jsxDEV(Fe,{period:!!l||m!==""},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:447,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:446,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-body",children:[a.jsxDEV("div",{className:"av-card-plot",children:a.jsxDEV(Re,{"data-chart-placeholder":"plot",width:"100%",height:Ae[s]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:453,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:452,columnNumber:13},this),a.jsxDEV("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:a.jsxDEV(Ke,{width:r?"42%":"70%",height:r?me.x16:me.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:460,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:459,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:451,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:445,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:434,columnNumber:7},this)}const{variant:u}=e;return u==="pace"?a.jsxDEV(ca,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:472,columnNumber:5},this):a.jsxDEV(ma,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.tsx",lineNumber:474,columnNumber:5},this)}try{fe.displayName="AreaPlanCard",fe.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}export{fe as A};
