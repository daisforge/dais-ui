import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-Ld94tcEN.js";import{c as o,f as s,m as c}from"./constants-k-vhEGuj.js";import{di as l,ni as u,ri as d,ui as f}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{_ as p,v as m}from"./utils-_JiChZG3.js";import{c as h,p as g,u as _}from"./chartUtils-C3mC2GFU.js";import{a as v,c as ee,i as y,o as b,t as x}from"./chartCardState-2ot00lQL.js";import{c as te,s as S}from"./chartCardText-BPWrOu4U.js";import{n as ne,t as C}from"./chartPresentation-C0SLjCDX.js";import{H as re,M as w,V as T,j as E,l as ie,u as ae}from"./recharts-BUKfzu_h.js";import{A as oe,C as D,D as se,E as O,O as ce,S as k,T as A,_ as le,b as ue,d as de,f as fe,g as pe,h as me,j as he,k as j,l as ge,m as M,p as N,u as _e,v as ve,w as P,x as ye,y as be}from"./compositionChart-CqIdQCiu.js";var xe;function Se(){return(Se=e((()=>{xe={root:`donutCard_root`}})))()}function Ce({size:e=`s`,layout:t=`caps`,maxParts:n}){let r=e===`s`,i=t===`caps`,a=r&&!i,o=he(n),s=r?F.compactList:F.wideList;return{compact:r,caps:i,smallList:a,max:a?Math.min(5,o):o,chartSize:a?80:186,...i&&r?F.caps:s}}function we(e,t,n=I){let r=e.compact?n-I:1/0;if(e.smallList){let n=Math.floor(Math.max(0,Math.min(t-186,r)));return n<2?e:{...e,chartSize:e.chartSize+n,radius:e.radius+Math.floor(n/2)}}if(t<e.chartSize){let n=t/e.chartSize;return{...e,chartSize:Math.floor(t),radius:Math.floor(e.radius*n)}}if(t<e.chartSize+1)return e;let i=Math.max(0,Math.min(t-e.chartSize,r));return{...e,chartSize:Math.floor(t),radius:e.radius+Math.floor(i/2)}}function Te(e,t,n,r){return e>1?r*180/((t-n/2)*Math.PI):0}function Ee(e,t){let n=e.reduce((e,t)=>e+t,0),r=e.filter(e=>e!==0).length,i=r>1?t:0,a=360-r*i,o=e.findIndex(e=>e!==0),s=90-t/2;return e.map((e,t)=>{let r=t===0?s:s-(e!==0&&t>0&&t!==o?i:0);return s=r-(n>0?e/n*a:0),(r+s)/2})}function De({labels:e,size:t,radius:n,gap:r,bodyWidth:i,textHalfHeight:a}){let o=t/2,s=Ee(e.map(({fraction:e})=>e),r),c=e.map(({key:e,width:t},r)=>{let i=(s[r]??0)*Math.PI/180,c=Math.cos(i),l=-Math.sin(i),u=n+6+t/2*Math.abs(c)+a*Math.abs(l);return{key:e,width:t,dirX:c,x:o+u*c,y:o+u*l}}),l=c.filter(({width:e})=>e>0),u=Math.min(o-n,...l.map(({x:e,width:t})=>e-t/2)),d=Math.max(o+n,...l.map(({x:e,width:t})=>e+t/2)),f=i/2-o,p=-u,m=i-d,h=p>m?(i-(d-u))/2-u:Math.min(Math.max(f,p),m);return{offset:Math.round(h),labels:new Map(c.map(e=>[e.key,e]))}}var F,I;function L(){return(L=e((()=>{O(),D(),F={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}},I=ye.s-32})))()}var R,z,Oe,ke,Ae,je,Me,B,Ne,V,H,U,Pe,Fe,Ie,Le,Re,ze;function W(){return(W=e((()=>{D(),o(),l(),d(),p(),re(),r(),R=a.div`
  position: relative;
  height: 100%;
  font-variant-numeric: tabular-nums;
`,z=a.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;
  margin-left: ${({$offset:e=0})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,Oe=a(T)`
  transition: fill 160ms ease-out;
`,ke=a.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?`transparent`:f.textSecondary};
  cursor: pointer;
  pointer-events: all;
`,Ae=a.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${f.surfaceSolidDefault};
  }

  text {
    fill: ${f.inverseTextPrimary};
  }
`,je=a.svg`
  position: absolute;
  max-height: 100%;
  inset: 0;
  pointer-events: none;
`,Me=a.tspan`
  letter-spacing: ${({$large:e})=>e?`-0.02em`:`normal`};
`,B=a.div`
  ${u.textXS}
  ${k}
  letter-spacing: normal;
  color: ${f.textSecondary};
  font-weight: 400;
`,Ne=a.div`
  ${k}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,V=a.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?c.x8:c.x10};
`,H=a.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  margin-right: calc(-1 * ${c.x3});
  justify-content: ${({$top:e})=>e===void 0?`center`:`start`};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,U=a.div`
  display: flex;
  gap: ${c.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Pe=a.div`
  margin-top: ${c.x3};
  width: calc(100% - ${c.x20});
  max-height: min(100px, calc(100% - 80px - ${c.x3}));
  overflow: auto;
`,Fe=a.button`
  ${P}
  display: flex;
  gap: ${({$compact:e})=>e?c.x3:c.x4};
  align-items: center;
  height: ${({$sums:e})=>e?`22px`:`20px`};
  width: 100%;
  padding: 0 ${c.x3};
  border-radius: ${s.xs};
  background: ${({$active:e})=>e?f.surfaceTransparentSecondary:`transparent`};
  color: ${f.textPrimary};
  ${u.textXS}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&i`
        width: 10px;
        height: 10px;
        border-radius: ${s.xxs};
      `}
  }
`,Ie=a.span`
  ${k}
  position: relative;
  flex: 1;
  color: ${({$active:e,$compact:t})=>t&&!e?f.textSecondary:f.textPrimary};
  font-weight: ${({$active:e,$compact:t})=>e&&!t?600:400};
`,Le=a.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&i`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,Re=a.span`
  min-width: 30px;
  text-align: right;
  color: ${f.textSecondary};
`,ze=a.button`
  ${P}
  ${u.textXS}
  ${k}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${c.x20});
  padding: 3px ${c.x3};
  border-radius: ${s.xxs};
  background: ${f.surfaceSolidCard};

  &:not(:focus-visible) {
    ${m}
  }
`})))()}function Be({data:e,size:t,layout:n,maxParts:r}){let{compact:i,caps:a,smallList:o,max:s,chartSize:l,radius:u,thickness:d}=Ce({size:t,layout:n,maxParts:r}),f=(e?oe(e.items,s):s)||s,p=(0,G.jsxs)(Ve,{$size:l,"data-chart-placeholder":`ring`,children:[(0,G.jsx)(He,{$hole:(1-d/u)*100,width:u*2,height:u*2}),!o&&(0,G.jsx)(We,{"data-chart-placeholder":`ring-total`,children:(0,G.jsx)(x,{width:c.x32,height:c.x12})})]}),m=Array.from({length:f},(e,t)=>(0,G.jsx)(Ge,{$size:a||i?20:22,children:(0,G.jsx)(x,{width:t%2==0?`85%`:`70%`,height:c.x4})},t)),h=p;return o?h=(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(U,{children:[p,(0,G.jsx)(Ue,{"data-chart-placeholder":`total`,children:(0,G.jsx)(x,{width:`74%`,height:c.x16})})]}),(0,G.jsx)(Pe,{"data-chart-placeholder":`legend`,children:m})]}):i||(h=(0,G.jsxs)(V,{$gap:a?16:20,children:[p,(0,G.jsx)(H,{"data-chart-placeholder":`legend`,children:m})]})),(0,G.jsx)(R,{children:h})}var G,Ve,He,Ue,We,Ge;function Ke(){return(Ke=e((()=>{O(),b(),o(),r(),L(),W(),G=n(),Ve=a(z)`
  display: grid;
  place-items: center;
`,He=a(x)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,Ue=a.div`
  flex: 1;
  min-width: 0;
`,We=a(y)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,Ge=a.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`})))()}function qe({parts:e,size:t,radius:n,thickness:r,spacing:i,selection:a,center:o,label:s,offset:c=0}){let[l,u]=(0,Je.useState)(!1),d=n-r,f=Te(e.length,n,r,i),p=(0,Je.useMemo)(()=>{let t=360-e.length*f;return e.map(({key:e,fraction:n})=>({key:e,value:n*t+f}))},[f,e]),m=t=>{let n=e.find(({key:e})=>e===t.payload?.key);if(!n)return(0,K.jsx)(`g`,{});let i=a.active&&a.active.key!==n.key;return(0,K.jsx)(Oe,{cx:t.cx,cy:t.cy,innerRadius:t.innerRadius,outerRadius:t.outerRadius,startAngle:t.startAngle,endAngle:t.endAngle,cornerRadius:r/2,fill:i?se(n.color):n.color,stroke:`none`,pointerEvents:`none`})},h={cx:t/2,cy:t/2,innerRadius:d,outerRadius:n};return(0,K.jsxs)(z,{$size:t,$offset:c,children:[(0,K.jsxs)(ie,{width:t,height:t,margin:Ye,accessibilityLayer:!1,"aria-hidden":`true`,children:[(0,K.jsx)(E,{...h,data:e,dataKey:`fraction`,startAngle:90-f/2,endAngle:-270-f/2,paddingAngle:f,label:s??!1,labelLine:!1,rootTabIndex:-1,shape:m,isAnimationActive:!l&&`auto`,animationDuration:700,onAnimationEnd:()=>u(!0)}),(0,K.jsx)(E,{...h,innerRadius:d-3,outerRadius:n+3,data:p,dataKey:`value`,startAngle:90,endAngle:-270,fill:`transparent`,stroke:`none`,rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(t,n)=>{let r=e[n];r&&a.hover(r.key)},onMouseLeave:a.leave,onClick:(t,n)=>{let r=e[n];r&&a.toggle(r.key)}})]}),o]})}var Je,K,Ye;function Xe(){return(Xe=e((()=>{O(),Je=t(),w(),ae(),L(),W(),K=n(),Ye={top:0,right:0,bottom:0,left:0}})))()}function Ze(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<80;e+=1){let e=-r.reduce((e,t)=>e+J(t),0)/2,i=r.find(r=>{e+=r.spaceBefore??0;let i=e+r.size*$e,a=Math.max(Math.abs(e),Math.abs(i));e=i;let o=2*Math.sqrt(Math.max(0,t**2-a**2));return n(r.text,r.size,r.weight)>o});if(!i)break;let a=[...r].reverse().find(e=>e.optional);if(i.size>i.minSize)--i.size;else if(a&&a!==i)r.splice(r.indexOf(a),1);else if(i.ellipsis&&i.text.length>3)i.text=`${i.text.slice(0,-2).trimEnd()}…`;else if(i.optional)r.splice(r.indexOf(i),1);else break}return r}function Qe({size:e,hole:t,active:n,total:r,unit:i,digits:a,valueDigits:o,measure:s}){let c=i?.trim()===`%`?`%`:``,l=[{key:`caption`,text:n?.name??`Всего`,size:12,minSize:10,color:f.textSecondary,ellipsis:!!n,optional:!n},{key:`total`,text:`${h(n?.value??r,o)}${c}`,size:32,minSize:14,color:f.textPrimary}];n?l.push({key:`share`,text:A(n.share,a),size:12,minSize:10,color:f.textAccent,weight:600,optional:!0,spaceBefore:et}):i&&!c&&l.push({key:`unit`,text:i,size:12,minSize:10,color:f.textSecondary,optional:!0,spaceBefore:et});let u=Ze(l,t-4,s),d=(e-u.reduce((e,t)=>e+J(t),0))/2;return(0,q.jsx)(je,{width:e,height:e,viewBox:`0 0 ${e} ${e}`,children:(0,q.jsx)(`text`,{textAnchor:`middle`,children:u.map(t=>(d+=J(t),(0,q.jsx)(Me,{x:e/2,y:d-t.size*.22,fill:t.color,fontSize:t.size,fontWeight:t.weight??400,$large:t.size>=24,children:t.text},t.key)))})})}var q,$e,et,J;function tt(){return(tt=e((()=>{O(),_(),l(),W(),q=n(),$e=1.18,et=3,J=e=>(e.spaceBefore??0)+e.size*$e})))()}function nt(e){return e>.3?`start`:e<-.3?`end`:`middle`}function rt({data:e,action:t,shareDigits:n=0,valueDigits:r,parts:i,chartLayout:a}){let o=le(),{compact:s,caps:c,smallList:l,chartSize:u,radius:d,thickness:f}=we(a,pe(),o),p=_e(i,void 0,90),{active:m,clearHover:g,pinnedKey:_}=p,v=i.reduce((e,t)=>e+t.value,0),{ref:ee,measure:y}=ne(),b=l?3:4,x=c&&s,te=x?De({labels:i.map(e=>({key:e.key,fraction:e.fraction,width:e.share>=4?y(A(e.share,n),st):0})),size:u,radius:d,gap:Te(i.length,d,f,b),bodyWidth:o,textHalfHeight:Q}):void 0,S=te?.offset??0,C=-S,re=o-S,w=e=>t&&e>u-$?re-$:re,T=(0,Y.useRef)(),E=(0,Y.useCallback)(()=>{T.current?.(),T.current=void 0},[]);(0,Y.useEffect)(()=>E,[E]);let ie=()=>{E(),g()},ae=({currentTarget:e})=>{if(T.current)return;let{ownerDocument:t}=e,n=t=>{t.composedPath().includes(e)||ie()};t.addEventListener(`mouseover`,n,!0),t.addEventListener(`mousemove`,n,!0),T.current=()=>{t.removeEventListener(`mouseover`,n,!0),t.removeEventListener(`mousemove`,n,!0)}},oe=e=>{let t=te?.labels.get(e.key);if(!t)return;let r=t.width/2;return{anchor:nt(t.dirX),half:r,share:A(e.share,n),x:Z(t.x,C+r,w(t.y+Q)-r),y:t.y,interaction:{onMouseEnter:()=>p.hover(e.key),onMouseLeave:p.leave,onClick:()=>p.toggle(e.key)}}},D=x&&m?(e=>{let t=oe(e);if(!t)return;let n=u/2,r=u/2,{anchor:i,half:a,share:s}=t,c=t.x+a*(at[i]*2-1),l=y(s,12,600),p=o-$-l-22,{name:m}=e;if(y(m)>p){for(;m&&y(`${m}…`)>p;)m=m.slice(0,-1);m=`${m.trimEnd()}…`}let h=y(m)+l+22,g=c-h*at[i]+ot[i],_=Z(t.y-12,0,u-24),v=Z(g,C,w(_+24)-h);return Math.hypot(Z(n,v,v+h)-n,Z(r,_,_+24)-r)<d-f+2&&(_=t.y<r?0:u-24,v=Z(g,C,w(_+24)-h)),{x:v,y:_,width:h,height:24,name:m,share:s,label:t}})(m):void 0,O=e=>D!==void 0&&e.x+e.half>D.x&&e.x-e.half<D.x+D.width&&e.y+Q>D.y&&e.y-Q<D.y+D.height,k=()=>{if(!D)return null;let{x:e,y:t,width:n,height:r,name:i,share:a,label:o}=D;return(0,X.jsxs)(Ae,{...o.interaction,children:[(0,X.jsx)(`rect`,{x:e,y:t,width:n,height:r,rx:8}),(0,X.jsxs)(`text`,{x:e+8,y:t+16,children:[i,(0,X.jsx)(`tspan`,{dx:6,fontWeight:600,children:a})]})]})},de=({payload:e})=>{let t=i.find(({key:t})=>t===e?.key),n=t&&oe(t);if(!t||!n)return(0,X.jsx)(`g`,{});let r=n.half>0&&(0,X.jsx)(ke,{x:n.x,y:n.y,textAnchor:`middle`,dominantBaseline:`central`,$hidden:m?.key===t.key||O(n),...n.interaction,children:n.share}),a=t.key===i[i.length-1]?.key;return(0,X.jsxs)(`g`,{children:[r,a&&k()]})},fe=s?void 0:m,he=!l&&(0,X.jsx)(Qe,{size:u,hole:d-f,active:fe,total:v,unit:e.unit,digits:n,valueDigits:r,measure:y}),j=(0,X.jsx)(qe,{parts:i,size:u,radius:d,thickness:f,spacing:b,selection:p,center:he,label:x?de:void 0,offset:S}),ge=l?Math.max(0,...i.map(e=>y(A(e.share,n),14,600)))+2:void 0,M=e.unit?.trim()===`%`?`%`:``,N=()=>i.map(t=>{let i=m?.key===t.key,a=(0,X.jsx)(Le,{$width:ge,children:A(t.share,n)});return(0,X.jsxs)(Fe,{type:`button`,"aria-label":ce(t,n,e.unit,r),"aria-pressed":_===t.key,$active:i,$sums:!s&&!c,$compact:s,...me(p,t.key),children:[(0,X.jsx)(ue,{$color:m&&!i?se(t.color):t.color}),(0,X.jsx)(it,{part:t,active:i,compact:s}),a,!s&&!c&&(0,X.jsxs)(Re,{children:[h(t.value,r),M]})]},t.key)}),P=i.length>0;return(0,X.jsxs)(R,{ref:ee,onMouseOverCapture:ae,onMouseLeave:ie,children:[!P&&(0,X.jsx)(be,{role:`status`,children:`Нет данных`}),P&&!s&&(0,X.jsxs)(V,{$gap:c?16:20,children:[j,(0,X.jsx)(H,{$top:c?Math.max(0,Math.min((u-i.length*20)/2,u-36-i.length*20)):void 0,$bottom:c?void 0:Math.max(0,i.length*22+72-u),children:N()})]}),P&&s&&c&&(0,X.jsxs)(X.Fragment,{children:[j,i.map(t=>(0,X.jsx)(ze,{type:`button`,"aria-pressed":_===t.key,...me(p,t.key),children:ce(t,n,e.unit,r)},t.key))]}),P&&l&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(U,{children:[j,(0,X.jsxs)(`div`,{children:[(0,X.jsx)(B,{children:`Всего`}),(0,X.jsxs)(Ne,{children:[h(v,r),M]}),e.unit&&!M&&(0,X.jsx)(B,{children:e.unit})]})]}),(0,X.jsx)(Pe,{children:N()})]}),P&&(0,X.jsx)(ve,{action:t})]})}function it({part:e,active:t,compact:n}){let r=te(j(e),{always:!!e.members});return(0,X.jsxs)(Ie,{$active:t,$compact:n,ref:r.ref,onMouseEnter:r.onMouseEnter,onMouseLeave:r.onMouseLeave,children:[g(e.name),r.tooltip]})}var Y,X,Z,at,ot,st,Q,$,ct;function lt(){return(lt=e((()=>{O(),b(),S(),M(),D(),de(),ge(),C(),_(),Y=t(),Se(),L(),W(),Ke(),Xe(),tt(),X=n(),Z=(e,t,n)=>Math.max(t,Math.min(n,e)),at={start:0,middle:.5,end:1},ot={start:-4,middle:0,end:4},st=12,Q=st*.36,$=40,ct=(0,Y.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,size:s=`s`,stretch:c}=e,l=ee(e),u=Ce(e),d=fe(l?void 0:e.data.items,u.max,e.shareDigits??0);return(0,X.jsx)(N,{ref:t,className:[xe.root,n].filter(Boolean).join(` `),size:s,title:s===`s`?r?.shortTitle??r?.title:r?.title,fullTitle:r?.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,ring:!0,stretch:c,children:l?(0,X.jsx)(v,{loadState:e.loadState,onRetry:e.onRetry,children:(0,X.jsx)(Be,{data:r,size:s,layout:e.layout,maxParts:e.maxParts})}):(0,X.jsx)(rt,{...e,parts:d,chartLayout:u})})}),ct.displayName=`DonutCard`})))()}export{lt as n,ct as t};