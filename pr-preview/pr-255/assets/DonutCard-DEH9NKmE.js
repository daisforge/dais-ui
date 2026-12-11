import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-COPvLerv.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as u,o as d,u as f}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{m as p,p as m}from"./utils-BhDQgY6B.js";import{c as h,p as g,u as _}from"./chartUtils-C3mC2GFU.js";import{a as v,c as y,i as b,o as x,t as S}from"./chartCardState-D-Lo09W-.js";import{c as C,s as w}from"./chartCardText-CnmQDpqU.js";import{n as ee,t as T}from"./chartPresentation-CvS_5G2v.js";import{H as te,M as E,V as D,j as O,l as ne,u as re}from"./recharts-Cds3FqSx.js";import{A as ie,C as k,D as ae,E as A,O as oe,S as j,T as M,_ as se,b as ce,d as le,f as ue,g as de,h as fe,j as pe,k as N,l as me,m as P,p as F,u as he,v as ge,w as I,x as _e,y as ve}from"./compositionChart-BJ9UzHzn.js";var ye;function be(){return(be=e((()=>{ye={root:`donutCard_root`}})))()}function xe({size:e=`s`,layout:t=`caps`,maxParts:n}){let r=e===`s`,i=t===`caps`,a=r&&!i,o=pe(n),s=r?L.compactList:L.wideList;return{compact:r,caps:i,smallList:a,max:a?Math.min(5,o):o,chartSize:a?80:186,...i&&r?L.caps:s}}function Se(e,t,n=Ee){let r=e.compact?n-Ee:1/0;if(e.smallList){let n=Math.floor(Math.max(0,Math.min(t-186,r)));return n<2?e:{...e,chartSize:e.chartSize+n,radius:e.radius+Math.floor(n/2)}}if(t<e.chartSize){let n=t/e.chartSize;return{...e,chartSize:Math.floor(t),radius:Math.floor(e.radius*n)}}if(t<e.chartSize+1)return e;let i=Math.max(0,Math.min(t-e.chartSize,r));return{...e,chartSize:Math.floor(t),radius:e.radius+Math.floor(i/2)}}function Ce(e,t,n,r){return e>1?r*180/((t-n/2)*Math.PI):0}function we(e,t){let n=e.reduce((e,t)=>e+t,0),r=e.filter(e=>e!==0).length,i=r>1?t:0,a=360-r*i,o=e.findIndex(e=>e!==0),s=90-t/2;return e.map((e,t)=>{let r=t===0?s:s-(e!==0&&t>0&&t!==o?i:0);return s=r-(n>0?e/n*a:0),(r+s)/2})}function Te({labels:e,size:t,radius:n,gap:r,bodyWidth:i,textHalfHeight:a}){let o=t/2,s=we(e.map(({fraction:e})=>e),r),c=e.map(({key:e,width:t},r)=>{let i=(s[r]??0)*Math.PI/180,c=Math.cos(i),l=-Math.sin(i),u=n+6+t/2*Math.abs(c)+a*Math.abs(l);return{key:e,width:t,dirX:c,x:o+u*c,y:o+u*l}}),l=c.filter(({width:e})=>e>0),u=Math.min(o-n,...l.map(({x:e,width:t})=>e-t/2)),d=Math.max(o+n,...l.map(({x:e,width:t})=>e+t/2)),f=i/2-o,p=-u,m=i-d,h=p>m?(i-(d-u))/2-u:Math.min(Math.max(f,p),m);return{offset:Math.round(h),labels:new Map(c.map(e=>[e.key,e]))}}var L,Ee;function R(){return(R=e((()=>{A(),k(),L={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}},Ee=_e.s-32})))()}var De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,z,B,V,Le,Re,ze,Be,Ve;function H(){return(H=e((()=>{k(),d(),l(),s(),m(),te(),r(),De=a.div`
  position: relative;
  height: 100%;
  font-variant-numeric: tabular-nums;
`,Oe=a.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;
  margin-left: ${({$offset:e=0})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,ke=a(D)`
  transition: fill 160ms ease-out;
`,Ae=a.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?`transparent`:o.textSecondary};
  cursor: pointer;
  pointer-events: all;
`,je=a.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${o.surfaceSolidDefault};
  }

  text {
    fill: ${o.inverseTextPrimary};
  }
`,Me=a.svg`
  position: absolute;
  max-height: 100%;
  inset: 0;
  pointer-events: none;
`,Ne=a.tspan`
  letter-spacing: ${({$large:e})=>e?`-0.02em`:`normal`};
`,Pe=a.div`
  ${c.textXS}
  ${j}
  letter-spacing: normal;
  color: ${o.textSecondary};
  font-weight: 400;
`,Fe=a.div`
  ${j}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,Ie=a.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?u.x8:u.x10};
`,z=a.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  margin-right: calc(-1 * ${u.x3});
  justify-content: ${({$top:e})=>e===void 0?`center`:`start`};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,B=a.div`
  display: flex;
  gap: ${u.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,V=a.div`
  margin-top: ${u.x3};
  width: calc(100% - ${u.x20});
  max-height: min(100px, calc(100% - 80px - ${u.x3}));
  overflow: auto;
`,Le=a.button`
  ${I}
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
`,Re=a.span`
  ${j}
  position: relative;
  flex: 1;
  color: ${({$active:e,$compact:t})=>t&&!e?o.textSecondary:o.textPrimary};
  font-weight: ${({$active:e,$compact:t})=>e&&!t?600:400};
`,ze=a.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&i`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,Be=a.span`
  min-width: 30px;
  text-align: right;
  color: ${o.textSecondary};
`,Ve=a.button`
  ${I}
  ${c.textXS}
  ${j}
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
`})))()}function He({data:e,size:t,layout:n,maxParts:r}){let{compact:i,caps:a,smallList:o,max:s,chartSize:c,radius:l,thickness:d}=xe({size:t,layout:n,maxParts:r}),f=(e?ie(e.items,s):s)||s,p=(0,U.jsxs)(Ue,{$size:c,"data-chart-placeholder":`ring`,children:[(0,U.jsx)(We,{$hole:(1-d/l)*100,width:l*2,height:l*2}),!o&&(0,U.jsx)(Ke,{"data-chart-placeholder":`ring-total`,children:(0,U.jsx)(S,{width:u.x32,height:u.x12})})]}),m=Array.from({length:f},(e,t)=>(0,U.jsx)(qe,{$size:a||i?20:22,children:(0,U.jsx)(S,{width:t%2==0?`85%`:`70%`,height:u.x4})},t)),h=p;return o?h=(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(B,{children:[p,(0,U.jsx)(Ge,{"data-chart-placeholder":`total`,children:(0,U.jsx)(S,{width:`74%`,height:u.x16})})]}),(0,U.jsx)(V,{"data-chart-placeholder":`legend`,children:m})]}):i||(h=(0,U.jsxs)(Ie,{$gap:a?16:20,children:[p,(0,U.jsx)(z,{"data-chart-placeholder":`legend`,children:m})]})),(0,U.jsx)(De,{children:h})}var U,Ue,We,Ge,Ke,qe;function Je(){return(Je=e((()=>{A(),x(),d(),r(),R(),H(),U=n(),Ue=a(Oe)`
  display: grid;
  place-items: center;
`,We=a(S)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,Ge=a.div`
  flex: 1;
  min-width: 0;
`,Ke=a(b)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,qe=a.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`})))()}function Ye({parts:e,size:t,radius:n,thickness:r,spacing:i,selection:a,center:o,label:s,offset:c=0}){let[l,u]=(0,W.useState)(!1),d=n-r,f=Ce(e.length,n,r,i),p=(0,W.useMemo)(()=>{let t=360-e.length*f;return e.map(({key:e,fraction:n})=>({key:e,value:n*t+f}))},[f,e]),m=t=>{let n=e.find(({key:e})=>e===t.payload?.key);if(!n)return(0,G.jsx)(`g`,{});let i=a.active&&a.active.key!==n.key;return(0,G.jsx)(ke,{cx:t.cx,cy:t.cy,innerRadius:t.innerRadius,outerRadius:t.outerRadius,startAngle:t.startAngle,endAngle:t.endAngle,cornerRadius:r/2,fill:i?ae(n.color):n.color,stroke:`none`,pointerEvents:`none`})},h={cx:t/2,cy:t/2,innerRadius:d,outerRadius:n};return(0,G.jsxs)(Oe,{$size:t,$offset:c,children:[(0,G.jsxs)(ne,{width:t,height:t,margin:Xe,accessibilityLayer:!1,"aria-hidden":`true`,children:[(0,G.jsx)(O,{...h,data:e,dataKey:`fraction`,startAngle:90-f/2,endAngle:-270-f/2,paddingAngle:f,label:s??!1,labelLine:!1,rootTabIndex:-1,shape:m,isAnimationActive:!l&&`auto`,animationDuration:700,onAnimationEnd:()=>u(!0)}),(0,G.jsx)(O,{...h,innerRadius:d-3,outerRadius:n+3,data:p,dataKey:`value`,startAngle:90,endAngle:-270,fill:`transparent`,stroke:`none`,rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(t,n)=>{let r=e[n];r&&a.hover(r.key)},onMouseLeave:a.leave,onClick:(t,n)=>{let r=e[n];r&&a.toggle(r.key)}})]}),o]})}var W,G,Xe;function Ze(){return(Ze=e((()=>{A(),W=t(),E(),re(),R(),H(),G=n(),Xe={top:0,right:0,bottom:0,left:0}})))()}function Qe(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<80;e+=1){let e=-r.reduce((e,t)=>e+J(t),0)/2,i=r.find(r=>{e+=r.spaceBefore??0;let i=e+r.size*q,a=Math.max(Math.abs(e),Math.abs(i));e=i;let o=2*Math.sqrt(Math.max(0,t**2-a**2));return n(r.text,r.size,r.weight)>o});if(!i)break;let a=[...r].reverse().find(e=>e.optional);if(i.size>i.minSize)--i.size;else if(a&&a!==i)r.splice(r.indexOf(a),1);else if(i.ellipsis&&i.text.length>3)i.text=`${i.text.slice(0,-2).trimEnd()}…`;else if(i.optional)r.splice(r.indexOf(i),1);else break}return r}function $e({size:e,hole:t,active:n,total:r,unit:i,digits:a,valueDigits:s,measure:c}){let l=i?.trim()===`%`?`%`:``,u=[{key:`caption`,text:n?.name??`Всего`,size:12,minSize:10,color:o.textSecondary,ellipsis:!!n,optional:!n},{key:`total`,text:`${h(n?.value??r,s)}${l}`,size:32,minSize:14,color:o.textPrimary}];n?u.push({key:`share`,text:M(n.share,a),size:12,minSize:10,color:o.textAccent,weight:600,optional:!0,spaceBefore:et}):i&&!l&&u.push({key:`unit`,text:i,size:12,minSize:10,color:o.textSecondary,optional:!0,spaceBefore:et});let d=Qe(u,t-4,c),f=(e-d.reduce((e,t)=>e+J(t),0))/2;return(0,K.jsx)(Me,{width:e,height:e,viewBox:`0 0 ${e} ${e}`,children:(0,K.jsx)(`text`,{textAnchor:`middle`,children:d.map(t=>(f+=J(t),(0,K.jsx)(Ne,{x:e/2,y:f-t.size*.22,fill:t.color,fontSize:t.size,fontWeight:t.weight??400,$large:t.size>=24,children:t.text},t.key)))})})}var K,q,et,J;function tt(){return(tt=e((()=>{A(),_(),l(),H(),K=n(),q=1.18,et=3,J=e=>(e.spaceBefore??0)+e.size*q})))()}function nt(e){return e>.3?`start`:e<-.3?`end`:`middle`}function rt({data:e,action:t,shareDigits:n=0,valueDigits:r,parts:i,chartLayout:a}){let o=se(),{compact:s,caps:c,smallList:l,chartSize:u,radius:d,thickness:f}=Se(a,de(),o),p=he(i,void 0,90),{active:m,clearHover:g,pinnedKey:_}=p,v=i.reduce((e,t)=>e+t.value,0),y=(0,Y.useRef)(null),b=ee(y),x=l?3:4,S=c&&s,C=S?Te({labels:i.map(e=>({key:e.key,fraction:e.fraction,width:e.share>=4?b(M(e.share,n),st):0})),size:u,radius:d,gap:Ce(i.length,d,f,x),bodyWidth:o,textHalfHeight:Q}):void 0,w=C?.offset??0,T=-w,te=o-w,E=e=>t&&e>u-$?te-$:te,D=(0,Y.useRef)(),O=(0,Y.useCallback)(()=>{D.current?.(),D.current=void 0},[]);(0,Y.useEffect)(()=>O,[O]);let ne=()=>{O(),g()},re=({currentTarget:e})=>{if(D.current)return;let{ownerDocument:t}=e,n=t=>{t.composedPath().includes(e)||ne()};t.addEventListener(`mouseover`,n,!0),t.addEventListener(`mousemove`,n,!0),D.current=()=>{t.removeEventListener(`mouseover`,n,!0),t.removeEventListener(`mousemove`,n,!0)}},ie=e=>{let t=C?.labels.get(e.key);if(!t)return;let r=t.width/2;return{anchor:nt(t.dirX),half:r,share:M(e.share,n),x:Z(t.x,T+r,E(t.y+Q)-r),y:t.y,interaction:{onMouseEnter:()=>p.hover(e.key),onMouseLeave:p.leave,onClick:()=>p.toggle(e.key)}}},k=S&&m?(e=>{let t=ie(e);if(!t)return;let n=u/2,r=u/2,{anchor:i,half:a,share:s}=t,c=t.x+a*(at[i]*2-1),l=b(s,12,600),p=o-$-l-22,{name:m}=e;if(b(m)>p){for(;m&&b(`${m}…`)>p;)m=m.slice(0,-1);m=`${m.trimEnd()}…`}let h=b(m)+l+22,g=c-h*at[i]+ot[i],_=Z(t.y-12,0,u-24),v=Z(g,T,E(_+24)-h);return Math.hypot(Z(n,v,v+h)-n,Z(r,_,_+24)-r)<d-f+2&&(_=t.y<r?0:u-24,v=Z(g,T,E(_+24)-h)),{x:v,y:_,width:h,height:24,name:m,share:s,label:t}})(m):void 0,A=e=>k!==void 0&&e.x+e.half>k.x&&e.x-e.half<k.x+k.width&&e.y+Q>k.y&&e.y-Q<k.y+k.height,j=()=>{if(!k)return null;let{x:e,y:t,width:n,height:r,name:i,share:a,label:o}=k;return(0,X.jsxs)(je,{...o.interaction,children:[(0,X.jsx)(`rect`,{x:e,y:t,width:n,height:r,rx:8}),(0,X.jsxs)(`text`,{x:e+8,y:t+16,children:[i,(0,X.jsx)(`tspan`,{dx:6,fontWeight:600,children:a})]})]})},le=({payload:e})=>{let t=i.find(({key:t})=>t===e?.key),n=t&&ie(t);if(!t||!n)return(0,X.jsx)(`g`,{});let r=n.half>0&&(0,X.jsx)(Ae,{x:n.x,y:n.y,textAnchor:`middle`,dominantBaseline:`central`,$hidden:m?.key===t.key||A(n),...n.interaction,children:n.share}),a=t.key===i[i.length-1]?.key;return(0,X.jsxs)(`g`,{children:[r,a&&j()]})},ue=s?void 0:m,pe=!l&&(0,X.jsx)($e,{size:u,hole:d-f,active:ue,total:v,unit:e.unit,digits:n,valueDigits:r,measure:b}),N=(0,X.jsx)(Ye,{parts:i,size:u,radius:d,thickness:f,spacing:x,selection:p,center:pe,label:S?le:void 0,offset:w}),me=l?Math.max(0,...i.map(e=>b(M(e.share,n),14,600)))+2:void 0,P=e.unit?.trim()===`%`?`%`:``,F=()=>i.map(t=>{let i=m?.key===t.key,a=(0,X.jsx)(ze,{$width:me,children:M(t.share,n)});return(0,X.jsxs)(Le,{type:`button`,"aria-label":oe(t,n,e.unit,r),"aria-pressed":_===t.key,$active:i,$sums:!s&&!c,$compact:s,...fe(p,t.key),children:[(0,X.jsx)(ce,{$color:m&&!i?ae(t.color):t.color}),(0,X.jsx)(it,{part:t,active:i,compact:s}),a,!s&&!c&&(0,X.jsxs)(Be,{children:[h(t.value,r),P]})]},t.key)}),I=i.length>0;return(0,X.jsxs)(De,{ref:y,onMouseOverCapture:re,onMouseLeave:ne,children:[!I&&(0,X.jsx)(ve,{role:`status`,children:`Нет данных`}),I&&!s&&(0,X.jsxs)(Ie,{$gap:c?16:20,children:[N,(0,X.jsx)(z,{$top:c?Math.max(0,Math.min((u-i.length*20)/2,u-36-i.length*20)):void 0,$bottom:c?void 0:Math.max(0,i.length*22+72-u),children:F()})]}),I&&s&&c&&(0,X.jsxs)(X.Fragment,{children:[N,i.map(t=>(0,X.jsx)(Ve,{type:`button`,"aria-pressed":_===t.key,...fe(p,t.key),children:oe(t,n,e.unit,r)},t.key))]}),I&&l&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(B,{children:[N,(0,X.jsxs)(`div`,{children:[(0,X.jsx)(Pe,{children:`Всего`}),(0,X.jsxs)(Fe,{children:[h(v,r),P]}),e.unit&&!P&&(0,X.jsx)(Pe,{children:e.unit})]})]}),(0,X.jsx)(V,{children:F()})]}),I&&(0,X.jsx)(ge,{action:t})]})}function it({part:e,active:t,compact:n}){let r=C(N(e),{always:!!e.members});return(0,X.jsxs)(Re,{$active:t,$compact:n,ref:r.ref,onMouseEnter:r.onMouseEnter,onMouseLeave:r.onMouseLeave,children:[g(e.name),r.tooltip]})}var Y,X,Z,at,ot,st,Q,$,ct;function lt(){return(lt=e((()=>{A(),x(),w(),P(),k(),le(),me(),T(),_(),Y=t(),be(),R(),H(),Je(),Ze(),tt(),X=n(),Z=(e,t,n)=>Math.max(t,Math.min(n,e)),at={start:0,middle:.5,end:1},ot={start:-4,middle:0,end:4},st=12,Q=st*.36,$=40,ct=(0,Y.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,size:s=`s`,stretch:c}=e,l=y(e),u=xe(e),d=ue(l?void 0:e.data.items,u.max,e.shareDigits??0);return(0,X.jsx)(F,{ref:t,className:[ye.root,n].filter(Boolean).join(` `),size:s,title:s===`s`?r?.shortTitle??r?.title:r?.title,fullTitle:r?.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,ring:!0,stretch:c,children:l?(0,X.jsx)(v,{loadState:e.loadState,onRetry:e.onRetry,children:(0,X.jsx)(He,{data:r,size:s,layout:e.layout,maxParts:e.maxParts})}):(0,X.jsx)(rt,{...e,parts:d,chartLayout:u})})}),ct.displayName=`DonutCard`})))()}export{lt as n,ct as t};