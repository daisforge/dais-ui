import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-cZG7fygt.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as u,o as d,u as f}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{m as p,p as m}from"./utils-uwg02ka8.js";import{c as h,u as g}from"./chartUtils-C3mC2GFU.js";import{a as _,c as v,i as y,o as b,t as x}from"./chartCardState-D1mpHUWV.js";import{a as ee,o as te}from"./chartCardText-CdLHLSoO.js";import{n as ne,t as S}from"./chartPresentation-CL2paz7H.js";import{H as C,M as w,V as T,j as E,l as D,u as re}from"./recharts-y5hJVsqX.js";import{A as ie,C as ae,D as oe,E as se,O as ce,S as O,T as k,_ as le,b as A,c as ue,d as j,f as M,g as de,h as fe,k as N,l as pe,m as me,p as he,u as ge,v as _e,w as P,x as F,y as ve}from"./compositionChart-G98gzCnd.js";var ye;function be(){return(be=e((()=>{ye={root:`donutCard_root`}})))()}function xe({size:e=`s`,layout:t=`caps`,maxParts:n}){let r=e===`s`,i=t===`caps`,a=r&&!i,o=ie(n),s=r?I.compactList:I.wideList;return{compact:r,caps:i,smallList:a,max:a?Math.min(5,o):o,chartSize:a?80:186,...i&&r?I.caps:s}}function Se(e,t,n=L){let r=e.compact?n-L:1/0;if(e.smallList){let n=Math.floor(Math.max(0,Math.min(t-186,r)));return n<2?e:{...e,chartSize:e.chartSize+n,radius:e.radius+Math.floor(n/2)}}if(t<e.chartSize){let n=t/e.chartSize;return{...e,chartSize:Math.floor(t),radius:Math.floor(e.radius*n)}}if(t<e.chartSize+1)return e;let i=Math.max(0,Math.min(t-e.chartSize,r));return{...e,chartSize:Math.floor(t),radius:e.radius+Math.floor(i/2)}}function Ce(e,t,n,r){return e>1?r*180/((t-n/2)*Math.PI):0}function we(e,t){let n=e.reduce((e,t)=>e+t,0),r=e.filter(e=>e!==0).length,i=r>1?t:0,a=360-r*i,o=e.findIndex(e=>e!==0),s=90-t/2;return e.map((e,t)=>{let r=t===0?s:s-(e!==0&&t>0&&t!==o?i:0);return s=r-(n>0?e/n*a:0),(r+s)/2})}function Te({labels:e,size:t,radius:n,gap:r,bodyWidth:i,textHalfHeight:a}){let o=t/2,s=we(e.map(({fraction:e})=>e),r),c=e.map(({key:e,width:t},r)=>{let i=(s[r]??0)*Math.PI/180,c=Math.cos(i),l=-Math.sin(i),u=n+6+t/2*Math.abs(c)+a*Math.abs(l);return{key:e,width:t,dirX:c,x:o+u*c,y:o+u*l}}),l=c.filter(({width:e})=>e>0),u=Math.min(o-n,...l.map(({x:e,width:t})=>e-t/2)),d=Math.max(o+n,...l.map(({x:e,width:t})=>e+t/2)),f=i/2-o,p=-u,m=i-d,h=p>m?(i-(d-u))/2-u:Math.min(Math.max(f,p),m);return{offset:Math.round(h),labels:new Map(c.map(e=>[e.key,e]))}}var I,L;function R(){return(R=e((()=>{k(),O(),I={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}},L=A.s-32})))()}var z,B,Ee,De,Oe,ke,Ae,V,je,H,U,W,Me,Ne,Pe,Fe,Ie,Le;function G(){return(G=e((()=>{O(),d(),l(),s(),m(),C(),r(),z=a.div`
  position: relative;
  height: 100%;
  font-variant-numeric: tabular-nums;
`,B=a.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;
  margin-left: ${({$offset:e=0})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,Ee=a(T)`
  transition: fill 160ms ease-out;
`,De=a.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?`transparent`:o.textSecondary};
  cursor: pointer;
  pointer-events: all;
`,Oe=a.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${o.surfaceSolidDefault};
  }

  text {
    fill: ${o.inverseTextPrimary};
  }
`,ke=a.svg`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,Ae=a.tspan`
  letter-spacing: ${({$large:e})=>e?`-0.02em`:`normal`};
`,V=a.div`
  ${c.textXS}
  ${F}
  letter-spacing: normal;
  color: ${o.textSecondary};
  font-weight: 400;
`,je=a.div`
  ${F}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,H=a.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?u.x8:u.x10};
`,U=a.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  margin-right: calc(-1 * ${u.x3});
  justify-content: ${({$top:e})=>e===void 0?`center`:`start`};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,W=a.div`
  display: flex;
  gap: ${u.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Me=a.div`
  margin-top: ${u.x3};
  width: calc(100% - ${u.x20});
  max-height: 100px;
  overflow: auto;
`,Ne=a.button`
  ${ae}
  display: flex;
  gap: ${({$compact:e})=>e?u.x3:u.x4};
  align-items: center;
  height: ${({$sums:e})=>e?`22px`:`20px`};
  width: 100%;
  padding: 0 ${u.x3};
  border-radius: ${f.xs};
  background: ${({$active:e})=>e?o.surfaceTransparentSecondary:`transparent`};
  color: ${o.textPrimary};
  ${c.textXS}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&i`
        width: 10px;
        height: 10px;
        border-radius: ${f.xxs};
      `}
  }
`,Pe=a.span`
  ${F}
  flex: 1;
  color: ${({$active:e,$compact:t})=>t&&!e?o.textSecondary:o.textPrimary};
  font-weight: ${({$active:e,$compact:t})=>e&&!t?600:400};
`,Fe=a.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&i`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,Ie=a.span`
  min-width: 30px;
  text-align: right;
  color: ${o.textSecondary};
`,Le=a.button`
  ${ae}
  ${c.textXS}
  ${F}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${u.x20});
  padding: 3px ${u.x3};
  border-radius: ${f.xxs};
  background: ${o.surfaceSolidCard};

  &:not(:focus-visible) {
    ${p}
  }
`})))()}function Re({data:e,size:t,layout:n,maxParts:r}){let{compact:i,caps:a,smallList:o,max:s,chartSize:c,radius:l,thickness:d}=xe({size:t,layout:n,maxParts:r}),f=(e?N(e.items,s):s)||s,p=(0,K.jsxs)(ze,{$size:c,"data-chart-placeholder":`ring`,children:[(0,K.jsx)(Be,{$hole:(1-d/l)*100,width:l*2,height:l*2}),!o&&(0,K.jsx)(He,{"data-chart-placeholder":`ring-total`,children:(0,K.jsx)(x,{width:u.x32,height:u.x12})})]}),m=Array.from({length:f},(e,t)=>(0,K.jsx)(Ue,{$size:a||i?20:22,children:(0,K.jsx)(x,{width:t%2==0?`85%`:`70%`,height:u.x4})},t)),h=p;return o?h=(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(W,{children:[p,(0,K.jsx)(Ve,{"data-chart-placeholder":`total`,children:(0,K.jsx)(x,{width:`74%`,height:u.x16})})]}),(0,K.jsx)(Me,{"data-chart-placeholder":`legend`,children:m})]}):i||(h=(0,K.jsxs)(H,{$gap:a?16:20,children:[p,(0,K.jsx)(U,{"data-chart-placeholder":`legend`,children:m})]})),(0,K.jsx)(z,{children:h})}var K,ze,Be,Ve,He,Ue;function We(){return(We=e((()=>{k(),b(),d(),r(),R(),G(),K=n(),ze=a(B)`
  display: grid;
  place-items: center;
`,Be=a(x)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,Ve=a.div`
  flex: 1;
  min-width: 0;
`,He=a(y)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,Ue=a.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`})))()}function Ge({parts:e,size:t,radius:n,thickness:r,spacing:i,selection:a,center:o,label:s,offset:c=0}){let[l,u]=(0,Ke.useState)(!1),d=n-r,f=Ce(e.length,n,r,i),p=(0,Ke.useMemo)(()=>{let t=360-e.length*f;return e.map(({key:e,fraction:n})=>({key:e,value:n*t+f}))},[f,e]),m=t=>{let n=e.find(({key:e})=>e===t.payload?.key);if(!n)return(0,q.jsx)(`g`,{});let i=a.active&&a.active.key!==n.key;return(0,q.jsx)(Ee,{cx:t.cx,cy:t.cy,innerRadius:t.innerRadius,outerRadius:t.outerRadius,startAngle:t.startAngle,endAngle:t.endAngle,cornerRadius:r/2,fill:i?se(n.color):n.color,stroke:`none`,pointerEvents:`none`})},h={cx:t/2,cy:t/2,innerRadius:d,outerRadius:n};return(0,q.jsxs)(B,{$size:t,$offset:c,children:[(0,q.jsxs)(D,{width:t,height:t,margin:qe,accessibilityLayer:!1,"aria-hidden":`true`,children:[(0,q.jsx)(E,{...h,data:e,dataKey:`fraction`,startAngle:90-f/2,endAngle:-270-f/2,paddingAngle:f,label:s??!1,labelLine:!1,rootTabIndex:-1,shape:m,isAnimationActive:!l&&`auto`,animationDuration:700,onAnimationEnd:()=>u(!0)}),(0,q.jsx)(E,{...h,innerRadius:d-3,outerRadius:n+3,data:p,dataKey:`value`,startAngle:90,endAngle:-270,fill:`transparent`,stroke:`none`,rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(t,n)=>{let r=e[n];r&&a.hover(r.key)},onMouseLeave:a.leave,onClick:(t,n)=>{let r=e[n];r&&a.toggle(r.key)}})]}),o]})}var Ke,q,qe;function Je(){return(Je=e((()=>{k(),Ke=t(),w(),re(),R(),G(),q=n(),qe={top:0,right:0,bottom:0,left:0}})))()}function Ye(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<80;e+=1){let e=-r.reduce((e,t)=>e+Y(t),0)/2,i=r.find(r=>{e+=r.spaceBefore??0;let i=e+r.size*Ze,a=Math.max(Math.abs(e),Math.abs(i));e=i;let o=2*Math.sqrt(Math.max(0,t**2-a**2));return n(r.text,r.size,r.weight)>o});if(!i)break;let a=[...r].reverse().find(e=>e.optional);if(i.size>i.minSize)--i.size;else if(a&&a!==i)r.splice(r.indexOf(a),1);else if(i.ellipsis&&i.text.length>3)i.text=`${i.text.slice(0,-2).trimEnd()}…`;else if(i.optional)r.splice(r.indexOf(i),1);else break}return r}function Xe({size:e,hole:t,active:n,total:r,unit:i,digits:a,valueDigits:s,measure:c}){let l=i?.trim()===`%`?`%`:``,u=[{key:`caption`,text:n?.name??`Всего`,size:12,minSize:10,color:o.textSecondary,ellipsis:!!n,optional:!n},{key:`total`,text:`${h(n?.value??r,s)}${l}`,size:32,minSize:14,color:o.textPrimary}];n?u.push({key:`share`,text:P(n.share,a),size:12,minSize:10,color:o.textAccent,weight:600,optional:!0,spaceBefore:Qe}):i&&!l&&u.push({key:`unit`,text:i,size:12,minSize:10,color:o.textSecondary,optional:!0,spaceBefore:Qe});let d=Ye(u,t-4,c),f=(e-d.reduce((e,t)=>e+Y(t),0))/2;return(0,J.jsx)(ke,{width:e,height:e,children:(0,J.jsx)(`text`,{textAnchor:`middle`,children:d.map(t=>(f+=Y(t),(0,J.jsx)(Ae,{x:e/2,y:f-t.size*.22,fill:t.color,fontSize:t.size,fontWeight:t.weight??400,$large:t.size>=24,children:t.text},t.key)))})})}var J,Ze,Qe,Y;function $e(){return($e=e((()=>{k(),g(),l(),G(),J=n(),Ze=1.18,Qe=3,Y=e=>(e.spaceBefore??0)+e.size*Ze})))()}function et(e){return e>.3?`start`:e<-.3?`end`:`middle`}function tt({data:e,action:t,shareDigits:n=0,valueDigits:r,parts:i,chartLayout:a}){let o=de(),{compact:s,caps:c,smallList:l,chartSize:u,radius:d,thickness:f}=Se(a,fe(),o),p=pe(i,void 0,90),{active:m,pinnedKey:g}=p,_=i.reduce((e,t)=>e+t.value,0),v=(0,nt.useRef)(null),y=ne(v),b=l?3:4,x=c&&s,te=x?Te({labels:i.map(e=>({key:e.key,fraction:e.fraction,width:e.share>=4?y(P(e.share,n),at):0})),size:u,radius:d,gap:Ce(i.length,d,f,b),bodyWidth:o,textHalfHeight:Q}):void 0,S=te?.offset??0,C=-S,w=o-S,T=e=>t&&e>u-$?w-$:w,E=e=>{let t=te?.labels.get(e.key);if(!t)return;let r=t.width/2;return{anchor:et(t.dirX),half:r,share:P(e.share,n),x:Z(t.x,C+r,T(t.y+Q)-r),y:t.y,interaction:{onMouseEnter:()=>p.hover(e.key),onMouseLeave:p.leave,onClick:()=>p.toggle(e.key)}}},D=x&&m?(e=>{let t=E(e);if(!t)return;let n=u/2,r=u/2,{anchor:i,half:a,share:s}=t,c=t.x+a*(rt[i]*2-1),l=y(s,12,600),p=o-$-l-22,{name:m}=e;if(y(m)>p){for(;m&&y(`${m}…`)>p;)m=m.slice(0,-1);m=`${m.trimEnd()}…`}let h=y(m)+l+22,g=c-h*rt[i]+it[i],_=Z(t.y-12,0,u-24),v=Z(g,C,T(_+24)-h);return Math.hypot(Z(n,v,v+h)-n,Z(r,_,_+24)-r)<d-f+2&&(_=t.y<r?0:u-24,v=Z(g,C,T(_+24)-h)),{x:v,y:_,width:h,height:24,name:m,share:s,label:t}})(m):void 0,re=e=>D!==void 0&&e.x+e.half>D.x&&e.x-e.half<D.x+D.width&&e.y+Q>D.y&&e.y-Q<D.y+D.height,ie=()=>{if(!D)return null;let{x:e,y:t,width:n,height:r,name:i,share:a,label:o}=D;return(0,X.jsxs)(Oe,{...o.interaction,children:[(0,X.jsx)(`rect`,{x:e,y:t,width:n,height:r,rx:8}),(0,X.jsxs)(`text`,{x:e+8,y:t+16,children:[i,(0,X.jsx)(`tspan`,{dx:6,fontWeight:600,children:a})]})]})},ae=({payload:e})=>{let t=i.find(({key:t})=>t===e?.key),n=t&&E(t);if(!t||!n)return(0,X.jsx)(`g`,{});let r=n.half>0&&(0,X.jsx)(De,{x:n.x,y:n.y,textAnchor:`middle`,dominantBaseline:`central`,$hidden:m?.key===t.key||re(n),...n.interaction,children:n.share}),a=t.key===i[i.length-1]?.key;return(0,X.jsxs)(`g`,{children:[r,a&&ie()]})},O=s?void 0:m,k=!l&&(0,X.jsx)(Xe,{size:u,hole:d-f,active:O,total:_,unit:e.unit,digits:n,valueDigits:r,measure:y}),A=(0,X.jsx)(Ge,{parts:i,size:u,radius:d,thickness:f,spacing:b,selection:p,center:k,label:x?ae:void 0,offset:S}),ue=l?Math.max(0,...i.map(e=>y(P(e.share,n),14,600)))+2:void 0,j=e.unit?.trim()===`%`?`%`:``,M=()=>i.map(t=>{let i=m?.key===t.key,a=(0,X.jsx)(ee,{as:Pe,$active:i,$compact:s,text:t.name,tooltip:ce(t),alwaysTooltip:!!t.members}),o=(0,X.jsx)(Fe,{$width:ue,children:P(t.share,n)});return(0,X.jsxs)(Ne,{type:`button`,"aria-label":oe(t,n,e.unit,r),"aria-pressed":g===t.key,$active:i,$sums:!s&&!c,$compact:s,...me(p,t.key),children:[(0,X.jsx)(ve,{$color:m&&!i?se(t.color):t.color}),a,o,!s&&!c&&(0,X.jsxs)(Ie,{children:[h(t.value,r),j]})]},t.key)}),N=i.length>0;return(0,X.jsxs)(z,{ref:v,children:[!N&&(0,X.jsx)(_e,{role:`status`,children:`Нет данных`}),N&&!s&&(0,X.jsxs)(H,{$gap:c?16:20,children:[A,(0,X.jsx)(U,{$top:c?Math.max(0,Math.min((u-i.length*20)/2,u-36-i.length*20)):void 0,$bottom:c?void 0:Math.max(0,i.length*22+72-u),children:M()})]}),N&&s&&c&&(0,X.jsxs)(X.Fragment,{children:[A,i.map(t=>(0,X.jsx)(Le,{type:`button`,"aria-pressed":g===t.key,...me(p,t.key),children:oe(t,n,e.unit,r)},t.key))]}),N&&l&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(W,{children:[A,(0,X.jsxs)(`div`,{children:[(0,X.jsx)(V,{children:`Всего`}),(0,X.jsxs)(je,{children:[h(_,r),j]}),e.unit&&!j&&(0,X.jsx)(V,{children:e.unit})]})]}),(0,X.jsx)(Me,{children:M()})]}),N&&(0,X.jsx)(le,{action:t})]})}var nt,X,Z,rt,it,at,Q,$,ot;function st(){return(st=e((()=>{k(),b(),te(),he(),O(),ge(),ue(),S(),g(),nt=t(),be(),R(),G(),We(),Je(),$e(),X=n(),Z=(e,t,n)=>Math.max(t,Math.min(n,e)),rt={start:0,middle:.5,end:1},it={start:-4,middle:0,end:4},at=12,Q=at*.36,$=40,ot=(0,nt.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,size:s=`s`,stretch:c}=e,l=v(e),u=xe(e),d=j(l?void 0:e.data.items,u.max,e.shareDigits??0);return(0,X.jsx)(M,{ref:t,className:[ye.root,n].filter(Boolean).join(` `),size:s,title:s===`s`?r?.shortTitle??r?.title:r?.title,fullTitle:r?.title,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,ring:!0,stretch:c,children:l?(0,X.jsx)(_,{loadState:e.loadState,onRetry:e.onRetry,children:(0,X.jsx)(Re,{data:r,size:s,layout:e.layout,maxParts:e.maxParts})}):(0,X.jsx)(tt,{...e,parts:d,chartLayout:u})})}),ot.displayName=`DonutCard`})))()}export{st as n,ot as t};