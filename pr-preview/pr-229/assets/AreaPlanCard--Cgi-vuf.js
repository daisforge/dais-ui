import{r as g,b as a}from"./react-UEdzNlUe.js";import{a as Ee}from"./Typography-qFCSOSfm.js";import{e as je,s as ce}from"./constants-C6GWE--G.js";import{C as Me}from"./chartPeriodSelect-BgqUS2Eh.js";import{dF as fe,dy as xe,F as Y,w as $e,y as ke,dG as _e,d0 as Le,dr as qe,E as re,A as Se,C as ze,S as Oe}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{i as Te,C as Fe,a as Re,b as Ke,c as Ge,d as Ne}from"./chartCardState-BLe_Ylj-.js";import{k as Ie,l as Be,w as O,j as R,n as ve,o as be}from"./utils-DLOB_mnJ.js";import{a as Ue,c as We,X as He,Y as Xe,C as Ye,b as de,d as me,Z as Ze,D as Je,e as Z,f as se}from"./recharts-DQPS5PjI.js";import{q as Qe}from"./styled-components-IKYyaUSI.js";import{t as ea}from"./@salutejs/sdds-finai-0eFQVzMO.js";import{p as aa}from"./@salutejs/plasma-icons-C-jbBKBg.js";const pe="__gap",H="__x",X=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,ge=g.createContext(null);function ra({payload:e,x:d,y:u}){var h,t;const s=g.useContext(ge),o=Z();if(!s||!o)return null;const{labels:i,current:l,selected:n,ink:m}=s,c=Math.floor(Number((e==null?void 0:e.value)??0)),r=Ie(i,o.width/Math.max(1,i.length),(h=i[l??-1])==null?void 0:h.id,(t=i[n??-1])==null?void 0:t.id,void 0).find(N=>N.at===c);if(!r)return a.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:98,columnNumber:22},this);const f=r.text.length*12*.62/2,x=Math.min(o.x+o.width-f,Math.max(o.x+f,Number(d??0))),y=Number(u??0),k=r.mark==="selected"||r.mark==="current",V=r.future?.45:.62,P={fill:k?ke:m,fontWeight:k?600:400,fillOpacity:k?1:V};return a.jsxDEV("text",{x,y:y+13,textAnchor:"middle",fontSize:12,...P,children:r.text},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:113,columnNumber:5},this)}const ia=e=>a.jsxDEV(ra,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:118,columnNumber:47},void 0),Pe=(e,d)=>e==="deviation"?d+1:d+.5;function na({positive:e,negative:d,mode:u,uid:s,fill:o,values:i,plans:l}){const n=Z(),m=se();if(!n||!m)return null;const c=e,p=d;if(u==="deviation"){const t=Math.min(1,Math.max(0,(Number(m(0))-n.y)/n.height)),N=(A,b,_)=>a.jsxDEV("linearGradient",{id:A,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:n.y,y2:n.y+n.height,children:[a.jsxDEV("stop",{offset:0,stopColor:c,stopOpacity:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:177,columnNumber:9},this),a.jsxDEV("stop",{offset:t,stopColor:c,stopOpacity:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:178,columnNumber:9},this),a.jsxDEV("stop",{offset:t,stopColor:p,stopOpacity:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:179,columnNumber:9},this),a.jsxDEV("stop",{offset:1,stopColor:p,stopOpacity:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:180,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:169,columnNumber:7},this);return a.jsxDEV("defs",{children:[N(`${s}-fill`,Math.min(1,.48*o),Math.min(1,.4*o)),N(`${s}-stroke`,1,1)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:184,columnNumber:7},this)}const r=i.length,f=i.map((t,N)=>{const A=l[N];return t!=null&&A!=null?t-A:void 0}),x=t=>Math.min(1,(t===c?.6:.52)*o),y=[];let k;f.forEach((t,N)=>{if(t==null)return;const A=t>=0?1:-1;if(k!=null&&A!==k){const b=f[N-1],_=b==null?1:b/(b-t),z=Pe("gap",N-1+_)/r;y.push({at:z,color:k>0?c:p},{at:z,color:A>0?c:p})}k=A});const V=f.find(t=>t!=null),P=V!=null&&V>=0?c:p,h=k!=null&&k>0?c:p;return a.jsxDEV("defs",{children:a.jsxDEV("linearGradient",{id:`${s}-fill`,gradientUnits:"userSpaceOnUse",x1:n.x,x2:n.x+n.width,y1:0,y2:0,children:[a.jsxDEV("stop",{offset:0,stopColor:P,stopOpacity:x(P)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:232,columnNumber:9},this),y.map(t=>a.jsxDEV("stop",{offset:t.at,stopColor:t.color,stopOpacity:x(t.color)},`${t.at}-${t.color}`,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:234,columnNumber:11},this)),a.jsxDEV("stop",{offset:1,stopColor:h,stopOpacity:x(h)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:241,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:224,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:223,columnNumber:5},this)}function ta({ink:e,mode:d,values:u,label:s,plans:o}){const i=Z(),l=se();if(!i||!l)return null;const n={fontSize:12,fill:e,fillOpacity:.62};if(d==="deviation"){const c=Number(l(0)),p=u.slice(0,3).reduce((r,f)=>r+(f??0),0);return a.jsxDEV("g",{pointerEvents:"none",children:[a.jsxDEV("line",{x1:i.x,x2:i.x+i.width,y1:c,y2:c,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:265,columnNumber:9},this),a.jsxDEV("text",{x:i.x,y:p>=0?c+15:c-6,...n,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:274,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:264,columnNumber:7},this)}const m=o[0];return m==null?null:a.jsxDEV("text",{x:i.x,y:Number(l(m))-10,pointerEvents:"none",...n,children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:283,columnNumber:5},this)}function sa({labels:e,values:d,selected:u,mode:s,accent:o,positive:i,negative:l,interactive:n,hover:m,selectMissingPeriods:c,select:p}){const r=Z(),f=se();if(!r||!f)return null;const x=d.length,y=r.width/x,k=u!=null?d[u]:void 0;let V=null;if(k!=null&&u!=null){const P=r.x+Pe(s,u)*y,h=Number(f(k)),t=k>=0?i:l,N=s==="gap"?o:t;V=a.jsxDEV("g",{pointerEvents:"none",children:[s==="deviation"?a.jsxDEV("line",{x1:P,x2:P,y1:h,y2:Number(f(0)),stroke:N,strokeWidth:2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:338,columnNumber:11},this):a.jsxDEV("line",{x1:P,x2:P,y1:h,y2:r.y+r.height,stroke:N,strokeDasharray:"2 3"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:347,columnNumber:11},this),a.jsxDEV("circle",{cx:P,cy:h,r:8,fill:N,fillOpacity:.22},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:356,columnNumber:9},this),a.jsxDEV("circle",{cx:P,cy:h,r:4,fill:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:357,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:336,columnNumber:7},this)}return a.jsxDEV(a.Fragment,{children:[V,n&&a.jsxDEV("g",{onMouseLeave:()=>m(void 0),children:d.map((P,h)=>{var t;return P==null&&!c?null:a.jsxDEV("rect",{className:"area-focus-hit",x:r.x+h*y,y:r.y,width:y,height:r.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>m(h),onClick:()=>p(h)},(t=e[h])==null?void 0:t.label,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:368,columnNumber:15},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:365,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:362,columnNumber:5},this)}const oa={top:10,right:0,bottom:0,left:0};function ie({data:e,categoryKey:d,series:u,title:s,height:o,motion:i,grid:l=!1,strokeWidth:n=2,curve:m="monotone",opacity:c=.5,deviation:p,gap:r,selectedIndex:f,onSelect:x,onHover:y,currentIndex:k,selectMissingPeriods:V=!1}){var oe;const P=g.useId().replace(/:/g,""),h=p?"deviation":"gap",t=(r==null?void 0:r.fact)??((oe=u[0])==null?void 0:oe.key)??"",N=r==null?void 0:r.plan,A=Y,b=u.find(v=>v.key===t),_=(b==null?void 0:b.strokeColor)??(b==null?void 0:b.color)??A,{positive:z,negative:J}=p??r??{positive:xe,negative:fe},D=e.length,j=g.useMemo(()=>h==="deviation"?[{[H]:0,[t]:0},...e.map((v,C)=>({...v,[H]:C+1}))]:e.map((v,C)=>{const E=X(v[t]),G=X(v[N??""]);return{...v,[H]:C+.5,[pe]:E!=null&&G!=null?[G,E]:null}}),[e,h,t,N]),M=g.useMemo(()=>e.map(v=>X(v[t])),[e,t]),L=g.useMemo(()=>e.map(v=>X(v[N??""])),[e,N]),q=g.useMemo(()=>e.map((v,C)=>({id:String(C),label:String(v[d]??""),isFuture:k!==void 0&&C>k})),[e,d,k]),Q=g.useMemo(()=>[0,D],[D]),I=g.useMemo(()=>Array.from({length:D},(v,C)=>C+.5),[D]),ee=g.useMemo(()=>{const v=(h==="deviation"?M:[...M,...L]).filter(W=>W!=null);if(!v.length)return[0,1];if(h==="deviation"){const W=Math.min(0,...v),le=Math.max(0,...v),ue=(le-W)*.18+2;return[W-ue,le+ue]}const C=Math.min(...v),E=Math.max(...v),G=(E-C)*.2||1;return[C-G*1.6,E+G]},[h,M,L]),K=f!=null&&f>=0&&f<D&&(V||M[f]!=null)?f:void 0,B=k!=null&&k>=0&&k<D?k:void 0,ae=g.useMemo(()=>({labels:q,selected:K,current:B,ink:A}),[q,K,B,A]),T=g.useRef({onSelect:x,onHover:y});T.current={onSelect:x,onHover:y};const w=g.useCallback(v=>{var C,E;return(E=(C=T.current).onHover)==null?void 0:E.call(C,v)},[]),$=g.useCallback(v=>{var C,E;return(E=(C=T.current).onSelect)==null?void 0:E.call(C,v)},[]),F={labels:q,mode:h,values:M,plans:L,selected:K,positive:z,negative:J,accent:_,ink:A,fill:c,uid:P,label:p?p.zeroLabel??"По плану":(r==null?void 0:r.planLabel)??"План",hover:w,select:$,interactive:!!(x||y),selectMissingPeriods:V},U={isAnimationActive:i?"auto":!1,animationDuration:700};return a.jsxDEV(ge.Provider,{value:ae,children:a.jsxDEV("div",{style:{height:o,width:"100%"},children:a.jsxDEV(Ue,{width:"100%",height:"100%",children:a.jsxDEV(We,{accessibilityLayer:!1,data:j,margin:oa,"aria-label":s,children:[a.jsxDEV(He,{type:"number",dataKey:H,domain:Q,ticks:I,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:ia},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:547,columnNumber:13},this),a.jsxDEV(Xe,{hide:!0,domain:ee},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:559,columnNumber:13},this),l&&a.jsxDEV(Ye,{stroke:$e,strokeOpacity:.3,verticalValues:[3,6,9]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:562,columnNumber:15},this),a.jsxDEV(na,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:568,columnNumber:13},this),a.jsxDEV(ta,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:569,columnNumber:13},this),h==="deviation"?a.jsxDEV(de,{dataKey:t,name:(b==null?void 0:b.label)??t,type:m,baseValue:0,fill:`url(#${P}-fill)`,fillOpacity:1,stroke:`url(#${P}-stroke)`,strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...U},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:571,columnNumber:15},this):a.jsxDEV(a.Fragment,{children:[a.jsxDEV(de,{dataKey:pe,type:m,fill:`url(#${P}-fill)`,fillOpacity:1,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...U},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:589,columnNumber:17},this),a.jsxDEV(me,{dataKey:N,name:"План",type:m,stroke:A,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...U},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:601,columnNumber:17},this),a.jsxDEV(me,{dataKey:t,name:(b==null?void 0:b.label)??t,type:m,stroke:_,strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...U},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:613,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:588,columnNumber:15},this),a.jsxDEV(Ze,{zIndex:Je.label+1,children:a.jsxDEV(sa,{...F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:629,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:628,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:541,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:540,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:539,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlot.tsx",lineNumber:538,columnNumber:5},this)}try{ie.displayName="AreaPlot",ie.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:null,description:"",name:"motion",required:!0,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"{ positive: string; negative: string; zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"{ positive: string; negative: string; fact: string; plan: string; planLabel?: string; }"}},strokeWidth:{defaultValue:{value:"2"},description:"",name:"strokeWidth",required:!1,type:{name:"number"}},curve:{defaultValue:{value:"monotone"},description:"",name:"curve",required:!1,type:{name:"enum",value:[{value:'"linear"'},{value:'"monotone"'}]}},opacity:{defaultValue:{value:"0.5"},description:"",name:"opacity",required:!1,type:{name:"number"}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const ne=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,d)=>({month:d+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function S(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function la(e){const d=new Map(e.periods.map(o=>[o.month,o])),u=S(e.annualPlan);let s=0;return ne.map(o=>{var c;const{month:i}=o,l=i<=e.currentMonth?S((c=d.get(i))==null?void 0:c.actual):null;s=s===null||l===null?null:S(s+l);const n=u===null?null:u*(i/ne.length),m=s===null||n===null?null:S(s-n);return{...o,actual:l,cumulative:s,gap:m}})}function ua(e){const d=new Map(e.periods.map(u=>[u.month,u]));return ne.map(u=>{const{month:s}=u,o=d.get(s),i=s<=e.currentMonth?S(o==null?void 0:o.actual):null,l=S(o==null?void 0:o.plan),n=i===null||l===null?null:S(i-l),m=i===null||l===null||l===0?null:S(i/l*100);return{...u,actual:i,plan:l,delta:n,percent:m}})}const Ae=Qe.article`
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
`,Ce={curve:"smooth",stroke:2,fill:.5,glow:.35},ye={s:132,m:186,l:322},ca=Y,te=xe,we=fe;function Ve(e,d){return d==="0"?"accent":e>0?"positive":"negative"}function De({size:e,action:d,periodLabel:u,headerSelect:s,cardRadius:o,accent:i,cardGlow:l,appearance:n,motion:m=!0,title:c,unit:p,year:r,currentMonth:f,rows:x,plot:y,empty:k,readout:V}){var T;const[P,h]=g.useState(),[t,N]=g.useState(),A=s==null?void 0:s.value,[b,_]=g.useState({year:r,periodId:A});(b.year!==r||b.periodId!==A)&&(_({year:r,periodId:A}),h(void 0),N(void 0));const z=Math.max(0,x.findIndex(w=>w.month===f)),J=t??P??((T=x[z])==null?void 0:T.month),D=x.findIndex(w=>w.month===J),j=x[D];if(!j)return null;const{value:M,status:L,detail:q,compactStatus:Q=L,tone:I}=V(j),{glow:ee,curve:K,stroke:B,fill:ae}={...Ce,...n};return a.jsxDEV(Ae,{"aria-label":c,"data-slot":e,$radius:o,$accent:i,$glow:l===void 0?Math.round(ee*26):Ne(l),$hasPeriodSelect:!!s,children:[a.jsxDEV("header",{className:"av-card-head",children:[a.jsxDEV("div",{className:"av-title",children:a.jsxDEV(Ee,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:c,children:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:127,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:126,columnNumber:9},this),s?a.jsxDEV(Me,{...s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:139,columnNumber:11},this):u!==""&&a.jsxDEV("span",{className:"av-card-year",title:u,children:u??r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:142,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:125,columnNumber:7},this),a.jsxDEV("div",{className:"av-card-body",children:[y?a.jsxDEV("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":x.length,"aria-valuenow":j.month,"aria-valuetext":j.fullLabel,onKeyDown:w=>{var F;const $={ArrowLeft:D-1,ArrowRight:D+1,Home:0,End:x.length-1}[w.key];$===void 0||!y||(w.preventDefault(),N(void 0),h((F=x[Math.max(0,Math.min(x.length-1,$))])==null?void 0:F.month))},children:a.jsxDEV(ie,{...y,title:c,categoryKey:"label",height:ye[e],grid:e==="l",motion:m,curve:K==="smooth"?"monotone":"linear",strokeWidth:B,opacity:ae,currentIndex:z,selectedIndex:D,selectMissingPeriods:!0,onSelect:w=>{var $;return h(($=x[w])==null?void 0:$.month)},onHover:w=>{var $;return N(w===void 0||($=x[w])==null?void 0:$.month)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:174,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:150,columnNumber:11},this):a.jsxDEV("div",{className:"av-card-plot av-card-empty",children:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:196,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-readout",children:[a.jsxDEV("span",{className:"av-card-period",title:`${j.fullLabel} ${r}`,children:[j.fullLabel," ",r]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:199,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-value",title:M===null?void 0:O(M,p),children:[a.jsxDEV("span",{children:M??"—"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:209,columnNumber:13},this),M!==null&&p&&a.jsxDEV("small",{children:O("",p)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:210,columnNumber:40},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:205,columnNumber:11},this),a.jsxDEV("span",{className:"av-card-status",title:L,children:a.jsxDEV("span",{"data-tone":I,children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:213,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:212,columnNumber:11},this),a.jsxDEV("span",{className:"av-card-status av-card-compact-status",title:[j.fullLabel,L,q].filter(Boolean).join(", "),children:[a.jsxDEV("span",{children:j.fullLabel},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:221,columnNumber:13},this)," ",a.jsxDEV("span",{"data-tone":I,children:Q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:222,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:215,columnNumber:11},this),q&&a.jsxDEV("span",{className:"av-card-detail",title:q,children:q},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:225,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:198,columnNumber:9},this),d&&a.jsxDEV(ea,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":d.label,onClick:()=>d.onClick(),contentLeft:a.jsxDEV(aa,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:240,columnNumber:26},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:231,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:148,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:113,columnNumber:5},this)}function da({data:e,wholeDeviation:d=!1,...u}){const s=e.unit.trim()==="%"?e.unit:"",o=g.useMemo(()=>la(e),[e]),i=g.useMemo(()=>o.map(({label:n,gap:m})=>({label:n,gap:m})),[o]),l=o.some(({gap:n})=>n!==null)?{data:i,series:[{key:"gap",label:"Отклонение от темпа",color:te}],deviation:{positive:te,negative:we}}:null;return a.jsxDEV(De,{...u,title:e.title,unit:be(e.unit),year:e.year,currentMonth:e.currentMonth,rows:o,plot:l,empty:"Нет данных для расчёта темпа",readout:({actual:n,cumulative:m,gap:c})=>{if(m===null)return{value:null,status:n===null?"Нет факта":"Нет накопленного факта",compactStatus:n===null?void 0:"Нет накопления",detail:n===null?void 0:"Факт за месяц есть, накопление недоступно"};if(c===null)return{value:null,status:Number.isFinite(e.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${O(R(m),e.unit)}`};const p=ve(d?Math.round(c):c),r=Ve(c,p),f={accent:"идём по плану",positive:"опережаем план",negative:"отстаём от плана"}[r];return{value:p,status:f,tone:r,detail:`накоплено ${O(R(m),s)} из ${O(R(e.annualPlan),s)}`}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:268,columnNumber:5},this)}function ma({data:e,...d}){const u=g.useMemo(()=>ua(e),[e]),s=g.useMemo(()=>u.map(({label:i,actual:l,plan:n})=>({label:i,actual:l,plan:n})),[u]),o=u.some(({actual:i,plan:l})=>i!==null||l!==null)?{data:s,series:[{key:"actual",label:"Факт",color:Oe},{key:"plan",label:"План",color:ca,dash:"3 4"}],gap:{fact:"actual",plan:"plan",positive:te,negative:we}}:null;return a.jsxDEV(De,{...d,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:u,plot:o,empty:"Нет факта и плана",readout:({actual:i,plan:l,delta:n,percent:m})=>{if(i===null){const x=l===null?void 0:`план ${O(R(l),e.unit)}`;return{value:null,status:"Нет факта",compactStatus:x,detail:x}}const c=R(i);if(n===null)return{value:c,status:l===null?"Нет плана":"Разница недоступна"};const p=ve(n),r=`${O(p,be(e.unit))} к плану`,f=Ve(n,p);return m===null?{value:c,status:r,tone:f}:{value:c,status:`${R(Math.round(m)||0)}% плана`,detail:r,tone:f}}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:345,columnNumber:5},this)}function he(e){if(Te(e)){const{size:u,cardRadius:s,accent:o,cardGlow:i,appearance:l,headerSelect:n,periodLabel:m,loadState:c,onRetry:p}=e,r=u==="s";return a.jsxDEV(Ae,{"data-slot":u,$radius:s,$accent:o,$glow:i===void 0?Math.round(((l==null?void 0:l.glow)??Ce.glow)*26):Ne(i),$hasPeriodSelect:!1,children:a.jsxDEV(Fe,{loadState:c,onRetry:p,children:[a.jsxDEV("header",{className:"av-card-head",children:a.jsxDEV(Re,{period:!!n||m!==""},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:419,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:418,columnNumber:11},this),a.jsxDEV("div",{className:"av-card-body",children:[a.jsxDEV("div",{className:"av-card-plot",children:a.jsxDEV(Ke,{"data-chart-placeholder":"plot",width:"100%",height:ye[u]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:425,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:424,columnNumber:13},this),a.jsxDEV("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:a.jsxDEV(Ge,{width:r?"42%":"70%",height:r?ce.x16:ce.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:432,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:431,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:423,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:417,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:406,columnNumber:7},this)}const{variant:d}=e;return d==="pace"?a.jsxDEV(da,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:444,columnNumber:5},this):a.jsxDEV(ma,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/AreaPlanCard/AreaPlanCard.tsx",lineNumber:446,columnNumber:5},this)}try{he.displayName="AreaPlanCard",he.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}export{he as A};
