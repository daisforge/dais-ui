import{r as x,j as t}from"./react-DYHuXpTF.js";import{w as V,f as T,a as te,d as fe,g as ve,b as $e}from"./chartUtils-CRArHKaZ.js";import{i as Ae,C as _e,a as Le,b as pe}from"./chartCardState-CqowChjz.js";import{C as Se}from"./chartPeriodSelect-Da40COWo.js";import{a as ze}from"./Typography-DvckFX_L.js";import{s as J}from"./constants-l3qHCBZY.js";import{F as B,cP as Ve,dd as qe,E as Q,A as Re,C as Te,y as ye,dp as F,w as De,dF as O,dD as le}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{c as Fe}from"./chartColors-CIuw3P3n.js";import{c as Oe,C as Ke,P as Ie}from"./chartPresentation-CnnlFK5C.js";import{q as We}from"./styled-components-ESRxc3qb.js";import{R as Ee,C as Ge,X as Be,Y as He,a as Ue,A as ee,L as me,Z as Xe,D as Ze,u as K,b as H,c as Ye,d as Je}from"./recharts-72uke3Hx.js";import{t as Qe}from"./@salutejs/sdds-finai-Iq9PsQYe.js";import{p as et}from"./@salutejs/plasma-icons-C_P_v-eY.js";const ae=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"].map((e,s)=>({month:s+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}));function z(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function tt(e){const s=new Map(e.periods.map(l=>[l.month,l])),r=z(e.annualPlan);let n=0;return ae.map(l=>{var c;const{month:o}=l,d=o<=e.currentMonth?z((c=s.get(o))==null?void 0:c.actual):null;n=n===null||d===null?null:z(n+d);const a=r===null?null:r*(o/ae.length),i=n===null||a===null?null:z(n-a);return{...l,actual:d,cumulative:n,gap:i}})}function at(e){const s=new Map(e.periods.map(r=>[r.month,r]));return ae.map(r=>{const{month:n}=r,l=s.get(n),o=n<=e.currentMonth?z(l==null?void 0:l.actual):null,d=z(l==null?void 0:l.plan),a=o===null||d===null?null:z(o-d),i=o===null||d===null||d===0?null:z(o/d*100);return{...r,actual:o,plan:d,delta:a,percent:i}})}function ge(e){return e==="0"||e.startsWith("0,")}function be(e,s,r){if(r)return e!==0&&ge(s)?"accent":ve(e,r)}function nt({actual:e,cumulative:s,gap:r},n,l,o,d){const a=n.unit.trim()==="%"?n.unit:"";if(s===null)return{value:null,status:e===null?"Нет факта":"Нет накопленного факта",compactStatus:e===null?void 0:"Нет накопления",detail:e===null?void 0:"Факт за месяц есть, накопление недоступно"};if(r===null)return{value:null,status:Number.isFinite(n.annualPlan)?"Отклонение недоступно":"Нет годового плана",detail:`накоплено ${V(T(s,o),n.unit)}`};const i=l?te(Math.round(r)):te(r,o),c=be(r,i,d);let p="идём по плану";return ge(i)||(r>0?p=d==="up"?"опережаем план":"выше планового темпа":p=d==="up"?"отстаём от плана":"ниже планового темпа"),{value:i,status:p,tone:c,detail:`накоплено ${V(T(s,o),a)} из ${V(T(n.annualPlan,o),a)}`}}function ot({actual:e,plan:s,delta:r,percent:n},l,o,d){if(e===null){const m=s===null?void 0:`план ${V(T(s,o),l)}`;return{value:null,status:"Нет факта",compactStatus:m,detail:m}}const a=T(e,o);if(r===null)return{value:a,status:s===null?"Нет плана":"Разница недоступна"};const i=te(r,o),c=`${V(i,fe(l))} к плану`,p=be(r,i,d);return n===null?{value:a,status:c,tone:p}:{value:a,status:`${T(Math.round(n)||0)}% плана`,detail:c,tone:p}}const lt=We(Ke).attrs({$cardAccent:"var(--area-accent)"})`
  & {
    --area-accent: ${({$accent:e="blue",$comparisonColor:s})=>s??Fe[e]};
    flex: none;
    width: 250px;
    max-width: 100%;
    height: 250px;
    padding: 16px;
    color: ${B};
    ${Ve}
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
    color: ${Re};
  }
  & .av-card-status [data-tone='negative'] {
    color: ${Te};
  }
  & .av-card-status [data-tone='accent'] {
    color: ${ye};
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

  ${Oe}
`,G="__x",R="monotone",rt="var(--chart-card-point-ring)",he=2,xe=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,je=x.createContext(null);function it({payload:e,x:s,y:r}){var C,u;const n=x.useContext(je),l=K();if(!n||!l)return null;const{labels:o,current:d,selected:a,ink:i}=n,c=Math.floor(Number((e==null?void 0:e.value)??0)),m=$e(o,l.width/Math.max(1,o.length),(C=o[d??-1])==null?void 0:C.id,(u=o[a??-1])==null?void 0:u.id,void 0).find(g=>g.at===c);if(!m)return t.jsx("g",{});const f=m.text.length*12*.62/2,w=Math.min(l.x+l.width-f,Math.max(l.x+f,Number(s??0))),P=Number(r??0),v=m.mark==="selected"||m.mark==="current",y=m.future?.45:.62,j={fill:v?ye:i,fontWeight:v?600:400,fillOpacity:v?1:y};return t.jsx("text",{x:w,y:P+13,textAnchor:"middle",fontSize:12,...j,children:m.text})}const st=e=>t.jsx(it,{...e}),re=(e,s)=>e==="deviation"?s+1:s+.5;function ct({positive:e,negative:s,uid:r}){const n=K(),l=H();if(!n||!l)return null;const o=Math.min(1,Math.max(0,(Number(l(0))-n.y)/n.height)),d=(a,i,c)=>t.jsxs("linearGradient",{id:a,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:n.y,y2:n.y+n.height,children:[t.jsx("stop",{offset:0,stopColor:e,stopOpacity:i}),t.jsx("stop",{offset:o,stopColor:e,stopOpacity:i}),t.jsx("stop",{offset:o,stopColor:s,stopOpacity:c}),t.jsx("stop",{offset:1,stopColor:s,stopOpacity:c})]});return t.jsxs("defs",{children:[d(`${r}-fill`,.24,.2),d(`${r}-stroke`,1,1)]})}function dt({uid:e,values:s,plans:r}){const n=K(),l=Ye(),o=H();if(!n||!l||!o)return null;const d=a=>t.jsx(Je,{type:R,layout:"horizontal",points:a.map((i,c)=>({x:l(re("gap",c))??null,y:i==null?null:o(i)??null})),baseLine:n.y});return t.jsxs("defs",{children:[t.jsx("clipPath",{id:`${e}-above-fact`,children:d(s)}),t.jsx("clipPath",{id:`${e}-above-plan`,children:d(r)})]})}function ut({ink:e,mode:s,values:r,label:n,plans:l}){const o=K(),d=H();if(!o||!d)return null;const a={fontSize:12,fill:e,fillOpacity:.62};if(s==="deviation"){const c=Number(d(0)),p=r.slice(0,3).reduce((m,f)=>m+(f??0),0);return t.jsxs("g",{pointerEvents:"none",children:[t.jsx("line",{x1:o.x,x2:o.x+o.width,y1:c,y2:c,stroke:e,strokeWidth:1.4,strokeDasharray:"3 4"}),t.jsx("text",{x:o.x,y:p>=0?c+15:c-6,...a,children:n})]})}const i=l[0];return i==null?null:t.jsx("text",{x:o.x,y:Number(d(i))-10,pointerEvents:"none",...a,children:n})}function pt({labels:e,values:s,plans:r,selected:n,mode:l,accent:o,positive:d,negative:a,matched:i,interactive:c,hover:p,selectMissingPeriods:m,select:f}){const w=K(),P=H();if(!w||!P)return null;const v=s.length,y=w.width/v,j=n!=null?s[n]:void 0;let C=null;if(j!=null&&n!=null){const u=w.x+re(l,n)*y,g=Number(P(j)),b=r[n];let k=j;l==="gap"&&(k=b===void 0?null:j-b);let $=o;k!==null&&Number.isFinite(k)&&(k>0?$=d:k<0?$=a:$=i??o),C=t.jsxs("g",{pointerEvents:"none",children:[l==="deviation"?t.jsx("line",{x1:u,x2:u,y1:g,y2:Number(P(0)),stroke:$,strokeWidth:2}):t.jsx("line",{x1:u,x2:u,y1:g,y2:w.y+w.height,stroke:$,strokeDasharray:"2 3"}),t.jsx(Ie,{cx:u,cy:g,color:$,ring:rt})]})}return t.jsxs(t.Fragment,{children:[C,c&&t.jsx("g",{onMouseLeave:()=>p(void 0),children:s.map((u,g)=>{var b;return u==null&&!m?null:t.jsx("rect",{className:"area-focus-hit",x:w.x+g*y,y:w.y,width:y,height:w.height+24,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>p(g),onClick:()=>f(g)},(b=e[g])==null?void 0:b.label)})})]})}const mt={top:16,right:6,bottom:0,left:6};function ne({data:e,categoryKey:s,series:r,title:n,height:l,motion:o=!0,grid:d=!1,deviation:a,gap:i,selectedIndex:c,onSelect:p,onHover:m,currentIndex:f,selectMissingPeriods:w=!1}){var se;const P=x.useId().replace(/:/g,""),v=a?"deviation":"gap",y=(i==null?void 0:i.fact)??((se=r[0])==null?void 0:se.key)??"",j=i==null?void 0:i.plan,C=B,u=r.find(h=>h.key===y),g=(u==null?void 0:u.strokeColor)??(u==null?void 0:u.color)??C,{positive:b,negative:k,matched:$}=a??i??{positive:F,negative:F},A=e.length,U=x.useMemo(()=>v==="deviation"?[{[G]:0,[y]:0},...e.map((h,M)=>({...h,[G]:M+1}))]:e.map((h,M)=>({...h,[G]:re("gap",M)})),[e,v,y]),L=x.useMemo(()=>e.map(h=>xe(h[y])),[e,y]),q=x.useMemo(()=>e.map(h=>xe(h[j??""])),[e,j]),N=x.useMemo(()=>e.map((h,M)=>({id:String(M),label:String(h[s]??""),isFuture:f!==void 0&&M>f})),[e,s,f]),_=x.useMemo(()=>[0,A],[A]),I=x.useMemo(()=>Array.from({length:A},(h,M)=>M+.5),[A]),X=x.useMemo(()=>{const h=(v==="deviation"?L:[...L,...q]).filter(E=>E!=null);if(!h.length)return[0,1];if(v==="deviation"){const E=Math.min(0,...h),de=Math.max(0,...h),ue=(de-E)*.18||1;return[E-ue,de+ue]}const M=Math.min(...h),S=Math.max(...h),ce=(S-M)*.2||Math.abs(M)*.2||1;return[M-ce*1.6,S+ce]},[v,L,q]),Z=c!=null&&c>=0&&c<A&&(w||L[c]!=null)?c:void 0,ie=f!=null&&f>=0&&f<A?f:void 0,Me=x.useMemo(()=>({labels:N,selected:Z,current:ie,ink:C}),[N,Z,ie,C]),Y=x.useRef({onSelect:p,onHover:m});Y.current={onSelect:p,onHover:m};const Pe=x.useCallback(h=>{var M,S;return(S=(M=Y.current).onHover)==null?void 0:S.call(M,h)},[]),Ne=x.useCallback(h=>{var M,S;return(S=(M=Y.current).onSelect)==null?void 0:S.call(M,h)},[]),W={labels:N,mode:v,values:L,plans:q,selected:Z,positive:b,negative:k,matched:$,accent:g,ink:C,uid:P,label:a?a.zeroLabel??"По плану":(i==null?void 0:i.planLabel)??"План",hover:Pe,select:Ne,interactive:!!(p||m),selectMissingPeriods:w},D={isAnimationActive:o?"auto":!1,animationDuration:700};return t.jsx(je.Provider,{value:Me,children:t.jsx("div",{style:{height:l,width:"100%"},children:t.jsx(Ee,{width:"100%",height:"100%",children:t.jsxs(Ge,{accessibilityLayer:!1,data:U,margin:mt,"aria-label":n,children:[t.jsx(Be,{type:"number",dataKey:G,domain:_,ticks:I,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:st}),t.jsx(He,{hide:!0,domain:X}),d&&t.jsx(Ue,{stroke:De,strokeOpacity:.3,verticalValues:[3,6,9]}),v==="deviation"?t.jsx(ct,{...W}):t.jsx(dt,{...W}),t.jsx(ut,{...W}),v==="deviation"?t.jsx(ee,{dataKey:y,name:(u==null?void 0:u.label)??y,type:R,baseValue:0,fill:`url(#${P}-fill)`,fillOpacity:1,stroke:`url(#${P}-stroke)`,strokeWidth:he,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...D}):t.jsxs(t.Fragment,{children:[t.jsx(ee,{dataKey:y,type:R,baseValue:X[0],clipPath:`url(#${P}-above-plan)`,fill:b,fillOpacity:.3,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...D}),t.jsx(ee,{dataKey:j,type:R,baseValue:X[0],clipPath:`url(#${P}-above-fact)`,fill:k,fillOpacity:.26,stroke:"none",dot:!1,activeDot:!1,legendType:"none",tooltipType:"none",...D}),t.jsx(me,{dataKey:j,name:"План",type:R,stroke:C,strokeWidth:1.4,strokeDasharray:"3 4",dot:!1,activeDot:!1,legendType:"none",...D}),t.jsx(me,{dataKey:y,name:(u==null?void 0:u.label)??y,type:R,stroke:g,strokeWidth:he,strokeLinecap:"round",strokeLinejoin:"round",dot:!1,activeDot:!1,legendType:"none",...D})]}),t.jsx(Xe,{zIndex:Ze.label+1,children:t.jsx(pt,{...W})})]})})})})}try{ne.displayName="AreaPlot",ne.__docgenInfo={description:"",displayName:"AreaPlot",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},motion:{defaultValue:{value:"true"},description:"",name:"motion",required:!1,type:{name:"boolean"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"{ key: string; label: string; color: string; dash?: string; strokeColor?: string; }[]"}},deviation:{defaultValue:null,description:"",name:"deviation",required:!1,type:{name:"DeviationColors & { zeroLabel?: string; }"}},gap:{defaultValue:null,description:"",name:"gap",required:!1,type:{name:"DeviationColors & { fact: string; plan: string; planLabel?: string; }"}},grid:{defaultValue:{value:"false"},description:"",name:"grid",required:!1,type:{name:"boolean"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!0,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!0,type:{name:"number"}},selectMissingPeriods:{defaultValue:{value:"false"},description:"",name:"selectMissingPeriods",required:!1,type:{name:"boolean"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!0,type:{name:"(index: number) => void"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!0,type:{name:"(index: number) => void"}}}}}catch{}const ke={s:132,m:186,l:322},ht=B,xt={positive:O,negative:le},ft={positive:le,negative:O},vt={positive:F,negative:F};function we(e){return e?e==="down"?ft:xt:vt}function Ce({size:e="s",action:s,headerSelect:r,title:n,unit:l,year:o,currentMonth:d,rows:a,plot:i,empty:c,readout:p}){var q;const[m,f]=x.useState(),[w,P]=x.useState(),v=r==null?void 0:r.value,[y,j]=x.useState({year:o,periodId:v});(y.year!==o||y.periodId!==v)&&(j({year:o,periodId:v}),f(void 0),P(void 0));const C=Math.max(0,a.findIndex(N=>N.month===d)),u=w??m??((q=a[C])==null?void 0:q.month),g=a.findIndex(N=>N.month===u),b=a[g];if(!b)return null;const{value:k,status:$,detail:A,compactStatus:U=$,tone:L}=p(b);return t.jsxs("div",{className:"av-card-body",children:[i?t.jsx("div",{className:"av-card-plot",role:"slider",tabIndex:0,"aria-label":"Месяц графика","aria-valuemin":1,"aria-valuemax":a.length,"aria-valuenow":b.month,"aria-valuetext":[b.fullLabel,k===null?void 0:V(k,l),$,A].filter(Boolean).join(", "),onKeyDown:N=>{var I;const _={ArrowLeft:g-1,ArrowRight:g+1,Home:0,End:a.length-1}[N.key];_===void 0||!i||(N.preventDefault(),P(void 0),f((I=a[Math.max(0,Math.min(a.length-1,_))])==null?void 0:I.month))},children:t.jsx(ne,{...i,title:n,categoryKey:"label",height:ke[e],grid:e==="l",currentIndex:C,selectedIndex:g,selectMissingPeriods:!0,onSelect:N=>{var _;return f((_=a[N])==null?void 0:_.month)},onHover:N=>{var _;return P(N===void 0||(_=a[N])==null?void 0:_.month)}})}):t.jsx("div",{className:"av-card-plot av-card-empty",children:c}),t.jsxs("div",{className:"av-card-readout",children:[t.jsxs("span",{className:"av-card-period",title:`${b.fullLabel} ${o}`,children:[b.fullLabel," ",o]}),t.jsxs("div",{className:"av-card-value",title:k===null?void 0:V(k,l),children:[t.jsx("span",{children:k??"—"}),k!==null&&l&&t.jsx("small",{children:V("",l)})]}),t.jsx("span",{className:"av-card-status",title:$,children:t.jsx("span",{"data-tone":L,children:$})}),t.jsxs("span",{className:"av-card-status av-card-compact-status",title:[b.fullLabel,$,A].filter(Boolean).join(", "),children:[t.jsx("span",{children:b.fullLabel})," ",t.jsx("span",{"data-tone":L,children:U})]}),A&&t.jsx("span",{className:"av-card-detail",title:A,children:A})]}),s&&t.jsx(Qe,{className:"av-card-open",type:"button",size:"xs",view:"accent",square:!0,pin:"circle-circle","aria-label":s.label,onClick:()=>s.onClick(),contentLeft:t.jsx(et,{size:"xs","aria-hidden":"true"})})]})}function yt({data:e,wholeDeviation:s=!1,valueDigits:r,better:n,rows:l,...o}){const d=x.useMemo(()=>l.map(({label:c,gap:p})=>({label:c,gap:p})),[l]),a=we(n),i=l.some(({gap:c})=>c!==null)?{data:d,series:[{key:"gap",label:"Отклонение от темпа",color:a.positive}],deviation:{...a,...n&&{matched:O}}}:null;return t.jsx(Ce,{...o,title:e.title,unit:fe(e.unit),year:e.year,currentMonth:e.currentMonth,rows:l,plot:i,empty:"Нет данных для расчёта темпа",readout:c=>nt(c,e,s,r,n)})}function gt({data:e,valueDigits:s,better:r,rows:n,...l}){const o=x.useMemo(()=>n.map(({label:a,actual:i,plan:c})=>({label:a,actual:i,plan:c})),[n]),d=n.some(({actual:a,plan:i})=>a!==null||i!==null)?{data:o,series:[{key:"actual",label:"Факт",color:F},{key:"plan",label:"План",color:ht,dash:"3 4"}],gap:{fact:"actual",plan:"plan",...we(r),...r&&{matched:O}}}:null;return t.jsx(Ce,{...l,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:n,plot:d,empty:"Нет факта и плана",readout:a=>ot(a,e.unit,s,r)})}const oe=x.forwardRef((e,s)=>{var g,b;const{size:r="s",className:n,accent:l,headerSelect:o,periodLabel:d,data:a}=e,i=e.variant==="pace"?e.data:void 0,c=e.variant==="gap"?e.data:void 0,p=x.useMemo(()=>i?tt(i):[],[i]),m=x.useMemo(()=>c?at(c):[],[c]),f=Ae(e),w=a==null?void 0:a.currentMonth,P=e.variant==="pace"?(g=p.find(({month:k})=>k===w))==null?void 0:g.gap:(b=m.find(({month:k})=>k===w))==null?void 0:b.delta,v=f?void 0:ve(P,e.better),y=v&&(v==="positive"?O:le),j=a==null?void 0:a.title,C=d??(a?String(a.year):void 0);let u;return f?u=t.jsx(_e,{loadState:e.loadState,onRetry:e.onRetry,children:t.jsxs("div",{className:"av-card-body",children:[t.jsx("div",{className:"av-card-plot",children:t.jsx(Le,{"data-chart-placeholder":"plot",width:"100%",height:ke[r]})}),t.jsx("div",{className:"av-card-readout","data-chart-placeholder":"summary",children:t.jsx(pe,{width:r==="s"?"42%":"70%",height:r==="s"?J.x16:J.x20})})]})}):u=e.variant==="pace"?t.jsx(yt,{...e,rows:p}):t.jsx(gt,{...e,rows:m}),t.jsxs(lt,{ref:s,className:n,"aria-label":j,"data-slot":r,$accent:l,$comparisonColor:y,$hasPeriodSelect:o!==void 0,children:[t.jsxs("header",{className:"av-card-head",children:[j!==void 0&&t.jsx("div",{className:"av-title",children:t.jsx(ze,{variant:"BodyM",bold:!0,lines:1,role:"heading","aria-level":4,tooltipText:j,children:j})}),j===void 0&&e.loadState==="loading"&&t.jsx(pe,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:J.x10}),o?t.jsx(Se,{...o}):C&&t.jsx("span",{className:"av-card-year",title:C,children:C})]}),u]})});oe.displayName="AreaPlanCard";try{oe.displayName="AreaPlanCard",oe.__docgenInfo={description:"",displayName:"AreaPlanCard",props:{}}}catch{}const zt=["s","m","l"];export{oe as A,zt as a};
