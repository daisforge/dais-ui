import{j as e,r as q}from"./react-DYHuXpTF.js";import{c as nt}from"./chartColors-CIuw3P3n.js";import{r as it,a as se,d as st,w as E,f as A,g as lt}from"./chartUtils-CRArHKaZ.js";import{b as B,a as F,i as ot,c as dt,C as ct}from"./chartCardState-ChIObNNM.js";import{C as pt}from"./chartPeriodSelect-Da40COWo.js";import{dS as ut,F as $e,dd as We,E as N,d8 as ve,cP as we,dT as X,df as ht,d9 as xt,dU as mt,dV as Oe,dD as ft,du as gt,dF as yt,C as jt,B as bt,A as $t,z as vt}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{c as wt,C as _t,P as Ue}from"./chartPresentation-CnnlFK5C.js";import{s as i}from"./constants-l3qHCBZY.js";import{q as d,A as v}from"./styled-components-ESRxc3qb.js";import{B as _e,X as D,Y as K,e as ke,f as Ee,A as pe,S as kt,g as Ct,h as Ce,i as Mt}from"./recharts-72uke3Hx.js";function He({size:t="s",value:a,compare:n,plan:s,series:l,layout:o="plain"},p=!1){const r=t==="xs",c=a!=null&&Number.isFinite(a)?a:null,h=c!==null||p&&a===void 0,g=h&&n&&Number.isFinite(n.base)?n:void 0,u=h&&s!=null&&Number.isFinite(s)&&s>0?s:void 0,x=h&&u==null&&l&&l.length>=3?l:void 0,m=g?o:"big",f=r||!h||u!=null||x||o==="plain"?"plain":m;return{compact:r,actual:c,hasMetric:h,compare:g,plan:u,spark:x,bare:f}}const ue=(t,a)=>`color-mix(in oklch, ${t} ${Math.round(a)}%, transparent)`,Xe=250,le=d(_t).attrs(({$color:t})=>({$cardAccent:t,$glowSpace:"oklch"}))`
  ${wt}
  ${v(ve)}
  display: flex;
  flex-direction: column;
  width: ${Xe}px;
  height: ${({$compact:t})=>t?120:250}px;
  padding: ${({$compact:t})=>t?i.x6:i.x8} ${i.x8};
  color: ${$e};
  font-variant-numeric: tabular-nums;
  letter-spacing: normal;
  overflow: ${({$hasPeriodSelect:t})=>t?"visible":"hidden"};

  ${({$compact:t})=>t&&v`
      justify-content: space-between;
      gap: ${i.x3};
    `}
`,St=d.header`
  display: flex;
  align-items: ${({$compact:t})=>t?"center":"flex-start"};
  justify-content: space-between;
  gap: ${i.x4};
`,At=d.h4`
  ${({$compact:t})=>v(t?ht:xt)}
  display: -webkit-box;
  min-width: 0;
  margin: 0;
  margin-inline-end: auto;
  letter-spacing: normal;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`,Y=d.p`
  ${v(X)}
  margin: 0;
  color: ${N};
  letter-spacing: normal;
`,Nt=d(Y)`
  margin-top: calc(${i.x4} + ${i.x1});
`,Ye=d.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${i.x4};
`,Vt=d.div`
  min-width: 0;

  ${Y} {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,H=d.div`
  display: flex;
  align-items: baseline;
  gap: ${i.x4};
`,Pt=d.span`
  ${({$large:t})=>v(t?ve:we)}
  margin-left: ${({$percent:t})=>t?"1px":"5px"};
  color: ${N};
  letter-spacing: normal;
  line-height: inherit;
`,Ie=d.div`
  white-space: nowrap;
  letter-spacing: -0.02em;
  font-size: ${({$size:t})=>t}px;
  line-height: ${({$lineHeight:t})=>t}px;
`,qt=d.div`
  ${v(ve)}
  color: ${N};
  letter-spacing: normal;
  ${({$compact:t})=>t?"line-height: 34px;":"text-align: center;"}
`,Je=d.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
`,Dt=d.footer`
  ${v(X)}
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${i.x6};
  padding-top: ${i.x4};
  color: ${N};
  letter-spacing: normal;
`,Qe=v`
  border: 0;
  padding: 0;
  margin: 0;
  flex: none;

  &:is(button) {
    cursor: pointer;
  }
`,Kt=d.button`
  ${Qe}
  display: grid;
  place-items: center;
  width: ${({$compact:t})=>t?28:32}px;
  height: ${({$compact:t})=>t?28:32}px;
  border-radius: 50%;
  color: ${({$compact:t,$color:a})=>t?a:ut};
  background: ${({$compact:t,$color:a})=>t?ue(a,16):a};
  box-shadow: ${({$compact:t,$color:a,$glow:n})=>!t&&n>0?`0 ${4*n}px ${20*n}px ${ue(a,75*n)}`:"none"};
`,Lt=d.span`
  ${Qe}
  ${v(X)}
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: ${i.x2};
  max-width: 45%;
  padding: ${i.x2} calc(${i.x4} + ${i.x1});
  border-radius: 999px;
  color: ${$e};
  background: ${We};
  letter-spacing: normal;

  span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  svg {
    flex: none;
  }
`,Bt=d.svg`
  flex: none;
  transform: ${({$up:t})=>t?"none":"scaleY(-1)"};
`,ze=d.span`
  ${({$large:t})=>t&&v(we)}
  color: ${({$color:t})=>t};
  display: inline-flex;
  align-items: center;
  gap: ${i.x1};
  letter-spacing: normal;
`,Ft=d.span`
  ${v(mt)}
  color: ${({$color:t})=>t};
  line-height: 34px;
  letter-spacing: normal;
`,Tt=d.span`
  align-self: flex-start;
  margin-top: ${({$large:t})=>t?"10px":i.x3};
  color: ${({$color:t})=>t};
`,Ot=d.div`
  display: flex;
  align-items: center;
  gap: ${i.x3};
  color: ${({$color:t})=>t};
  white-space: nowrap;
`,It=d.span`
  ${v(we)}
  align-self: flex-end;
  margin-bottom: 3px;
  letter-spacing: normal;
`,zt=d(Y)`
  margin-top: ${i.x2};
`,oe=d.b`
  color: ${({$color:t})=>t};
  font-weight: 500;
`,O=d.div`
  flex: none;
  margin: ${({$padding:t=0})=>-t}px;
  height: ${({$height:t})=>t==null?"auto":`${t}px`};
`,Re=d.stop`
  stop-color: ${({$color:t})=>t};
`,Rt=d.div`
  display: grid;
  gap: calc(${i.x4} + ${i.x1});
`,Gt=d.div`
  ${v(X)}
  display: flex;
  justify-content: space-between;
  margin-bottom: ${i.x2};
  color: ${N};
  letter-spacing: normal;
`,Wt=d.div`
  margin: -1px 0;
`,Ut=d.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: ${i.x3};
`,Et=d(H)`
  margin-top: ${i.x4};
`;function he(t){const{compact:a,hasMetric:n,plan:s,spark:l,bare:o}=He(t,!0),{sparkShape:p}=t;return a?e.jsxs(Ut,{children:[e.jsxs(Ye,{"data-chart-placeholder":"summary",children:[e.jsx(B,{"data-chart-placeholder":"value",width:n?"54%":"45%",height:n?i.x12:i.x8}),l&&e.jsx(F,{"data-chart-placeholder":"spark",width:`min(${p==="columns"?66:72}px, 42%)`,height:i.x20})]}),s!=null&&e.jsx(F,{"data-chart-placeholder":"plan",width:"100%",height:i.x6})]}):e.jsxs(e.Fragment,{children:[n&&o!=="big"&&e.jsx(Et,{children:e.jsx(B,{"data-chart-placeholder":"value",width:"52%",height:i.x20})}),e.jsxs(Je,{children:[!n&&e.jsx(B,{"data-chart-placeholder":"value",width:"47%",height:i.x8}),o==="big"&&e.jsx(B,{"data-chart-placeholder":"value",width:"62%",height:"52px"}),o==="bars"&&e.jsx(F,{"data-chart-placeholder":"compare-bars",width:"84%",height:i.x12}),o==="delta"&&e.jsx(B,{"data-chart-placeholder":"delta",width:"52%",height:i.x12}),l&&e.jsx(F,{"data-chart-placeholder":"spark",width:"100%",height:i.x32}),s!=null&&e.jsx(F,{"data-chart-placeholder":"plan",width:"100%",height:i.x4})]})]})}try{he.displayName="KpiCardSkeleton",he.__docgenInfo={description:"",displayName:"KpiCardSkeleton",props:{}}}catch{}function xe({series:t,color:a,glow:n}){const s=q.useId().replace(/:/g,""),l=t.length-1;return e.jsx(O,{"aria-hidden":"true",children:e.jsxs(_e,{accessibilityLayer:!1,width:66,height:44,data:t,margin:{top:2,right:2,bottom:0,left:2},barCategoryGap:"12%",children:[e.jsx("defs",{children:e.jsx("filter",{id:`d${s}`,x:"-1",y:"-1",width:"3",height:"3",children:e.jsx("feDropShadow",{dx:"0",dy:"0",stdDeviation:"1.5",floodColor:a,floodOpacity:n*.9})})}),e.jsx(D,{dataKey:"label",hide:!0}),e.jsx(K,{hide:!0,domain:[o=>Math.min(0,o),o=>Math.max(0,o)]}),e.jsx(ke,{dataKey:"value",isAnimationActive:!1,shape:({x:o,y:p,width:r,height:c,index:h})=>{const g=Math.min(r/2,3),u=g-.4,x=g*2+.6,m=Math.abs(c),f=Math.max(1,Math.round(m/x)),y=Math.min(x,m/f),L=p+c,J=c<0?1:-1;return e.jsx("g",{filter:n>0?`url(#d${s})`:void 0,opacity:h===l?1:.92,children:Array.from({length:f},(I,z)=>e.jsx("circle",{cx:o+r/2,cy:L+J*y*(z+.5),r:u,fill:a},z))},h)}})]})})}const Ze=.21;function me({series:t,color:a,ring:n,shape:s}){const l=q.useId().replace(/:/g,""),o=t.length-1,p=16;return e.jsx(O,{"aria-hidden":"true",$padding:p,children:e.jsxs(Ee,{accessibilityLayer:!1,width:72+p*2,height:44+p*2,data:t,margin:{top:4+p,right:4+p,bottom:4+p,left:p},children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:`m${l}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0",stopColor:a,stopOpacity:Ze}),e.jsx("stop",{offset:"1",stopColor:a,stopOpacity:0})]})}),e.jsx(D,{dataKey:"label",hide:!0}),e.jsx(K,{hide:!0,domain:["dataMin","dataMax"]}),e.jsx(pe,{type:"monotone",dataKey:"value",stroke:s==="line"?a:"none",strokeWidth:2,fill:s==="line"?`url(#m${l})`:"none",isAnimationActive:!1,activeDot:!1,dot:r=>r.index===o?e.jsx(Ue,{cx:r.cx,cy:r.cy,color:a,ring:n,r:3.5},r.index):s==="line"?e.jsx("g",{},r.index):e.jsx("circle",{cx:r.cx,cy:r.cy,r:2.4,fill:a,opacity:.85},r.index)})]})})}function fe({share:t,color:a,track:n,glow:s,width:l,expected:o,tick:p}){const r=q.useId().replace(/:/g,""),c=20,h=Math.round(Math.max(0,Math.min(t,1))*c),g=Array.from({length:c},(x,m)=>({i:m,y:0})),u=6;return e.jsx(O,{"aria-hidden":"true",$padding:u,$height:12+u*2,children:e.jsxs(kt,{accessibilityLayer:!1,width:l+u*2,height:12+u*2,margin:{top:u,right:6+u,bottom:u,left:6+u},children:[e.jsx("defs",{children:e.jsx("filter",{id:`p${r}`,x:"-1",y:"-1",width:"3",height:"3",children:e.jsx("feDropShadow",{dx:"0",dy:"0",stdDeviation:"1.5",floodColor:a,floodOpacity:s*.9})})}),e.jsx(D,{type:"number",dataKey:"i",domain:[0,c-1],hide:!0}),e.jsx(K,{type:"number",dataKey:"y",domain:[-1,1],hide:!0}),e.jsx(Ct,{data:g,isAnimationActive:!1,shape:({cx:x,cy:m,index:f})=>{const y=f<h;return e.jsx("circle",{cx:x,cy:m,r:4,fill:y?a:n,filter:y&&s>0?`url(#p${r})`:void 0})}}),o!=null&&e.jsx(Ce,{x:o*(c-1),ifOverflow:"visible",shape:({x1:x=0,y1:m=0,y2:f=0})=>{const y=Math.min(Number(m),Number(f)),L=Math.max(Number(m),Number(f));return e.jsx("line",{x1:x,x2:x,y1:y-3,y2:L+3,stroke:p,strokeWidth:1.5,strokeLinecap:"round"})}})]})})}function Ht([t,a]){const n=t===a,s=n?Math.abs(t)*.1||1:(a-t)*.1;return[t-s,n?a+s:a]}function ge({series:t,color:a,ring:n,glow:s,width:l}){var c;const o=q.useId().replace(/:/g,""),p=t.length-1,r=16;return e.jsx(O,{"aria-hidden":"true",$padding:r,children:e.jsxs(Ee,{accessibilityLayer:!1,width:l+r*2,height:64+r*2,data:t.map((h,g)=>({...h,index:g})),margin:{top:12+r,right:10+r,bottom:2+r,left:r},children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:`f${o}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0",stopColor:a,stopOpacity:Ze}),e.jsx("stop",{offset:"1",stopColor:a,stopOpacity:0})]}),e.jsx("filter",{id:`g${o}`,x:"-0.2",y:"-1",width:"1.4",height:"3",children:e.jsx("feDropShadow",{dx:"0",dy:"3",stdDeviation:"3",floodColor:a,floodOpacity:s*.9})})]}),e.jsx(D,{dataKey:"index",hide:!0}),e.jsx(K,{hide:!0,domain:Ht}),e.jsx(Ce,{x:p,stroke:a,strokeDasharray:"2 3",strokeOpacity:.6}),s>0&&e.jsx(pe,{type:"monotone",dataKey:"value",stroke:a,strokeWidth:2,fill:"none",filter:`url(#g${o})`,isAnimationActive:!1,activeDot:!1,dot:!1}),e.jsx(pe,{type:"monotone",dataKey:"value",stroke:a,strokeWidth:2,fill:`url(#f${o})`,isAnimationActive:!1,activeDot:!1,dot:!1}),e.jsx(Mt,{x:p,y:(c=t[p])==null?void 0:c.value,r:4,ifOverflow:"visible",shape:h=>e.jsx(Ue,{cx:h.cx,cy:h.cy,color:a,ring:n})})]})})}function ye({share:t,color:a,track:n,ring:s,glow:l,expected:o,tick:p,width:r}){const c=q.useId().replace(/:/g,""),h=Math.max(0,Math.min(t,1))*100,g=10,u=16;return e.jsx(O,{"aria-hidden":"true",$padding:u,$height:g+u*2,children:e.jsxs(_e,{accessibilityLayer:!1,layout:"vertical",width:r+u*2,height:g+u*2,data:[{k:"plan",value:h}],margin:{top:u-1,right:u,bottom:u-1,left:u},barCategoryGap:"0%",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:`t${c}`,x1:"0",y1:"0",x2:"1",y2:"0",children:[e.jsx(Re,{offset:"0",$color:ue(a,18)}),e.jsx(Re,{offset:"1",$color:a})]}),e.jsx("filter",{id:`h${c}`,x:"-0.5",y:"-3",width:"2",height:"7",children:e.jsx("feDropShadow",{dx:"0",dy:"0",stdDeviation:9*l,floodColor:a,floodOpacity:.7*l})}),e.jsx("filter",{id:`k${c}`,x:"-2",y:"-2",width:"5",height:"5",children:e.jsx("feDropShadow",{dx:"0",dy:"0",stdDeviation:7*l,floodColor:a,floodOpacity:.8*l})})]}),e.jsx(D,{type:"number",domain:[0,100],hide:!0}),e.jsx(K,{type:"category",dataKey:"k",hide:!0}),e.jsx(ke,{dataKey:"value",barSize:g,background:{fill:n,radius:g/2},isAnimationActive:!1,shape:({x,y:m,width:f,height:y})=>e.jsxs("g",{children:[e.jsx("rect",{x,y:m,width:Math.max(0,f),height:y,rx:y/2,fill:`url(#t${c})`,filter:l>0?`url(#h${c})`:void 0}),e.jsx("circle",{cx:x+Math.max(0,f),cy:m+y/2,r:6,fill:a,stroke:s,strokeWidth:2,filter:l>0?`url(#k${c})`:void 0})]})}),o!=null&&e.jsx(Ce,{x:o*100,ifOverflow:"visible",shape:({x1:x=0,y1:m=0,y2:f=0})=>{const y=Math.min(Number(m),Number(f));return e.jsx("rect",{x:Number(x)-1,y:y-4,width:2,height:Math.abs(Number(f)-Number(m))+8,fill:p,children:e.jsx("title",{children:"Темп на сегодня"})})}})]})})}function je({rows:t,width:a}){const n=t.map(r=>r.value),s=Math.min(0,...n),l=Math.max(0,...n),o=[s,s===l?1:l],p=8;return e.jsx(Rt,{children:t.map(r=>e.jsxs("div",{children:[e.jsxs(Gt,{children:[e.jsx("span",{children:r.label}),e.jsx("span",{children:r.text})]}),e.jsx(Wt,{"aria-hidden":"true",children:e.jsxs(_e,{accessibilityLayer:!1,layout:"vertical",width:a,height:p+2,data:[{k:r.label,value:r.value}],margin:{top:0,right:0,bottom:0,left:0},barCategoryGap:"0%",children:[e.jsx(D,{type:"number",domain:o,hide:!0}),e.jsx(K,{type:"category",dataKey:"k",hide:!0}),e.jsx(ke,{dataKey:"value",barSize:p,radius:p/2,fill:r.color,isAnimationActive:!1})]})})]},r.label))})}try{xe.displayName="DotColumns",xe.__docgenInfo={description:"",displayName:"DotColumns",props:{series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"readonly KpiPoint[]"}},color:{defaultValue:null,description:"",name:"color",required:!0,type:{name:"string"}},glow:{defaultValue:null,description:"",name:"glow",required:!0,type:{name:"number"}}}}}catch{}try{me.displayName="MiniSpark",me.__docgenInfo={description:"",displayName:"MiniSpark",props:{series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"readonly KpiPoint[]"}},color:{defaultValue:null,description:"",name:"color",required:!0,type:{name:"string"}},ring:{defaultValue:null,description:"",name:"ring",required:!0,type:{name:"string"}},shape:{defaultValue:null,description:"",name:"shape",required:!0,type:{name:"enum",value:[{value:'"line"'},{value:'"dots"'}]}}}}}catch{}try{fe.displayName="DotProgress",fe.__docgenInfo={description:"",displayName:"DotProgress",props:{share:{defaultValue:null,description:"",name:"share",required:!0,type:{name:"number"}},color:{defaultValue:null,description:"",name:"color",required:!0,type:{name:"string"}},track:{defaultValue:null,description:"",name:"track",required:!0,type:{name:"string"}},glow:{defaultValue:null,description:"",name:"glow",required:!0,type:{name:"number"}},width:{defaultValue:null,description:"",name:"width",required:!0,type:{name:"number"}},expected:{defaultValue:null,description:"",name:"expected",required:!1,type:{name:"number"}},tick:{defaultValue:null,description:"",name:"tick",required:!0,type:{name:"string"}}}}}catch{}try{ge.displayName="TrendArea",ge.__docgenInfo={description:"",displayName:"TrendArea",props:{series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"readonly KpiPoint[]"}},color:{defaultValue:null,description:"",name:"color",required:!0,type:{name:"string"}},ring:{defaultValue:null,description:"",name:"ring",required:!0,type:{name:"string"}},glow:{defaultValue:null,description:"",name:"glow",required:!0,type:{name:"number"}},width:{defaultValue:null,description:"",name:"width",required:!0,type:{name:"number"}}}}}catch{}try{ye.displayName="TrendBar",ye.__docgenInfo={description:"",displayName:"TrendBar",props:{share:{defaultValue:null,description:"",name:"share",required:!0,type:{name:"number"}},color:{defaultValue:null,description:"",name:"color",required:!0,type:{name:"string"}},track:{defaultValue:null,description:"",name:"track",required:!0,type:{name:"string"}},ring:{defaultValue:null,description:"",name:"ring",required:!0,type:{name:"string"}},glow:{defaultValue:null,description:"",name:"glow",required:!0,type:{name:"number"}},expected:{defaultValue:null,description:"",name:"expected",required:!1,type:{name:"number"}},tick:{defaultValue:null,description:"",name:"tick",required:!0,type:{name:"string"}},width:{defaultValue:null,description:"",name:"width",required:!0,type:{name:"number"}}}}}catch{}try{je.displayName="CompareBars",je.__docgenInfo={description:"",displayName:"CompareBars",props:{rows:{defaultValue:null,description:"",name:"rows",required:!0,type:{name:"{ label: string; value: number; text: string; color: string; }[]"}},width:{defaultValue:null,description:"",name:"width",required:!0,type:{name:"number"}}}}}catch{}const Ge={positive:$t,warning:bt,negative:jt,neutral:N},Xt={positive:yt,warning:gt,negative:ft};function Yt(t,a,n){const s=t-(a??1),l=lt(s,n);return l!=="negative"?l??"neutral":a==null?n==="down"?"negative":"neutral":Math.abs(s)<=.1+Number.EPSILON?"warning":"negative"}function T({up:t,diagonal:a,size:n=14}){return e.jsx(Bt,{width:n,height:n,viewBox:"0 0 16 16","aria-hidden":"true",$up:t,children:e.jsx("path",{d:a?"M4 12 12 4M6 4h6v6":"M8 13V3M4 7l4-4 4 4",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round"})})}const de=.35,ce="var(--chart-card-point-ring)",be=q.forwardRef((t,a)=>{const{className:n,size:s="s",title:l,subtitle:o,value:p,unit:r="",valueDigits:c,compare:h,better:g,series:u,sparkShape:x="line",plan:m,expected:f,note:y,accent:L="blue",periodLabel:J,headerSelect:I,layout:z="plain",action:Q}=t,R=ot(t),{compact:b,actual:$,compare:j,plan:w,spark:M,bare:V}=He({size:s,value:p,compare:h,plan:m,series:u,layout:z}),Z=J,G=w==null?0:($??0)/w,W=f!=null&&Number.isFinite(f)?Math.min(1,Math.max(0,f)):void 0,ee=Yt(G,W,g),Me=ee==="neutral"?$e:Ge[ee],_=j?($??0)-j.base:0;let te="neutral";g&&_!==0&&(te=_>0===(g==="up")?"positive":"negative");const P=Ge[te],Se=w==null?te:ee,et=Se==="neutral"?nt[L]:Xt[Se],S=$==null?Oe:et,Ae=j?it(_,j.base):null,k=Ae===null?void 0:`${se(Ae,1)}%`,tt=r.trim()==="%",Ne=st(r),Ve=j?`${E(se(_,c),Ne)} ${j.label}`:"",Pe=A($??0,c),qe=w==null?"":E(A(w,c),r),De=w!=null&&b?`из ${qe}`:r,Ke=Pe.replace(/\D/g,"").length<=4?56:44,ae=Xe-32,Le=(C,at,rt)=>e.jsxs(Ie,{$size:C,$lineHeight:at,children:[Pe,De&&e.jsx(Pt,{$large:rt,$percent:tt&&!(w!=null&&b),children:De})]}),re=$==null?e.jsx(qt,{$compact:b,children:"Нет данных"}):Le(b?28:40,b?34:46),Be=Q&&e.jsx(Kt,{type:"button","aria-label":Q.label,onClick:()=>Q.onClick(),$compact:b,$color:S,$glow:$==null?0:.6,children:b?e.jsx(T,{up:!0,diagonal:!0}):e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3 8h10M9 4l4 4-4 4",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round"})})}),ne={className:n,$compact:b,$hasPeriodSelect:!!I,$color:R?Oe:S,$glow:R||$==null?0:void 0,ref:a},Fe={share:G,color:S,track:We,glow:de,width:ae,expected:W,tick:N},ie=e.jsxs(St,{$compact:b,children:[l&&e.jsx(At,{$compact:b,children:l}),!l&&t.loadState==="loading"&&e.jsx(dt,{compact:b}),b&&!R&&Be,I?e.jsx(pt,{...I}):Z&&e.jsx(Lt,{title:Z,children:e.jsx("span",{children:Z})})]});if(R)return e.jsxs(le,{...ne,"aria-label":l,children:[ie,e.jsx(ct,{compact:b,loadState:t.loadState,onRetry:t.onRetry,children:e.jsx(he,{...t})})]});if(b){let C=o??y;return j&&(C=M&&k?e.jsxs(e.Fragment,{children:[e.jsxs(ze,{$color:P,children:[e.jsx(T,{up:_>=0,size:13}),k]})," ",j.label]}):Ve),e.jsxs(le,{...ne,children:[ie,e.jsxs(Ye,{children:[e.jsxs(Vt,{children:[e.jsxs(H,{children:[re,k&&!M&&e.jsxs(ze,{$color:P,$large:!0,children:[e.jsx(T,{up:_>=0}),k]})]}),w==null&&e.jsx(Y,{children:C})]}),M&&(x==="columns"?e.jsx(xe,{series:M,color:S,glow:de}):e.jsx(me,{series:M,color:S,ring:ce,shape:x})),w!=null&&e.jsxs(Ft,{$color:Me,children:[A(G*100,0),"%"]})]}),w!=null&&e.jsx(fe,{...Fe})]})}const Te=C=>j&&e.jsx(Tt,{$color:P,$large:C,children:e.jsx(T,{up:_>=0,diagonal:!0,size:C?18:14})});let U=y;return j&&V!=="delta"&&(U=e.jsxs(e.Fragment,{children:[k&&e.jsxs(e.Fragment,{children:[e.jsx(oe,{$color:P,children:k})," "]}),Ve]})),w!=null&&(U=e.jsxs(e.Fragment,{children:[e.jsxs(oe,{$color:Me,children:[A(G*100,0),"% плана"]})," из ",qe,W!=null&&e.jsxs(e.Fragment,{children:[", по темпу ",A(W*100,0),"%"]})]})),$==null&&(U=null),e.jsxs(le,{...ne,children:[ie,o&&e.jsx(Nt,{children:o}),$!=null&&V!=="big"&&e.jsxs(H,{children:[re,V!=="delta"&&Te(!1)]}),e.jsxs(Je,{children:[$==null&&re,V==="big"&&e.jsxs(H,{children:[Le(Ke,Ke+4,!0),Te(!0)]}),V==="bars"&&j&&$!=null&&e.jsx(je,{rows:[{label:"Сейчас",value:$,text:E(A($,c),r),color:S},{label:"База",value:j.base,text:E(A(j.base,c),r),color:vt}],width:ae}),V==="delta"&&j&&e.jsxs("div",{children:[e.jsxs(Ot,{$color:P,children:[e.jsx(T,{up:_>=0,diagonal:!0,size:20}),e.jsx(Ie,{as:"span",$size:28,$lineHeight:32,children:se(_,c)}),e.jsx(It,{children:Ne})]}),e.jsxs(zt,{children:[k&&e.jsxs(e.Fragment,{children:[e.jsx(oe,{$color:P,children:k})," "]}),j.label]})]}),M&&e.jsx(ge,{series:M,color:S,ring:ce,glow:de,width:ae}),w!=null&&e.jsx(ye,{...Fe,ring:ce})]}),e.jsxs(Dt,{children:[e.jsx("span",{children:U}),Be]})]})});be.displayName="KpiCard";try{be.displayName="KpiCard",be.__docgenInfo={description:"",displayName:"KpiCard",props:{}}}catch{}export{be as K};
