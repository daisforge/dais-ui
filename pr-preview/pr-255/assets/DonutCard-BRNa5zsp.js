import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-COPvLerv.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as u,o as d,u as f}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{m as p,p as m}from"./utils-CXUo-ZhG.js";import{c as h,u as g}from"./chartUtils-C3mC2GFU.js";import{a as _,c as v,i as ee,o as y,t as b}from"./chartCardState-CWK_3dl1.js";import{a as te,o as x}from"./chartCardText-BUuBc711.js";import{n as ne,t as S}from"./chartPresentation-D_v0YukO.js";import{H as C,M as w,V as re,j as T,l as E,u as D}from"./recharts-Cds3FqSx.js";import{A as O,C as k,D as ie,E as ae,O as oe,S as A,T as j,_ as se,b as ce,c as le,d as ue,f as de,g as fe,h as pe,k as me,l as he,m as ge,p as M,u as _e,v as ve,w as N,x as P,y as ye}from"./compositionChart-DI0zvW0B.js";var F;function I(){return(I=e((()=>{F={root:`donutCard_root`}})))()}function be({size:e=`s`,layout:t=`caps`,maxParts:n}){let r=e===`s`,i=t===`caps`,a=r&&!i,o=O(n),s=r?L.compactList:L.wideList;return{compact:r,caps:i,smallList:a,max:a?Math.min(5,o):o,chartSize:a?80:186,...i&&r?L.caps:s}}function xe(e,t,n=R){let r=e.compact?n-R:1/0;if(e.smallList){let n=Math.floor(Math.max(0,Math.min(t-186,r)));return n<2?e:{...e,chartSize:e.chartSize+n,radius:e.radius+Math.floor(n/2)}}if(t<e.chartSize){let n=t/e.chartSize;return{...e,chartSize:Math.floor(t),radius:Math.floor(e.radius*n)}}if(t<e.chartSize+1)return e;let i=Math.max(0,Math.min(t-e.chartSize,r));return{...e,chartSize:Math.floor(t),radius:e.radius+Math.floor(i/2)}}function Se(e,t,n,r){return e>1?r*180/((t-n/2)*Math.PI):0}function Ce(e,t){let n=e.reduce((e,t)=>e+t,0),r=e.filter(e=>e!==0).length,i=r>1?t:0,a=360-r*i,o=e.findIndex(e=>e!==0),s=90-t/2;return e.map((e,t)=>{let r=t===0?s:s-(e!==0&&t>0&&t!==o?i:0);return s=r-(n>0?e/n*a:0),(r+s)/2})}function we({labels:e,size:t,radius:n,gap:r,bodyWidth:i,textHalfHeight:a}){let o=t/2,s=Ce(e.map(({fraction:e})=>e),r),c=e.map(({key:e,width:t},r)=>{let i=(s[r]??0)*Math.PI/180,c=Math.cos(i),l=-Math.sin(i),u=n+6+t/2*Math.abs(c)+a*Math.abs(l);return{key:e,width:t,dirX:c,x:o+u*c,y:o+u*l}}),l=c.filter(({width:e})=>e>0),u=Math.min(o-n,...l.map(({x:e,width:t})=>e-t/2)),d=Math.max(o+n,...l.map(({x:e,width:t})=>e+t/2)),f=i/2-o,p=-u,m=i-d,h=p>m?(i-(d-u))/2-u:Math.min(Math.max(f,p),m);return{offset:Math.round(h),labels:new Map(c.map(e=>[e.key,e]))}}var L,R;function z(){return(z=e((()=>{j(),A(),L={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}},R=ce.s-32})))()}var B,V,Te,Ee,De,Oe,ke,H,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze;function U(){return(U=e((()=>{A(),d(),l(),s(),m(),C(),r(),B=a.div`
  position: relative;
  height: 100%;
  font-variant-numeric: tabular-nums;
`,V=a.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;
  margin-left: ${({$offset:e=0})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,Te=a(re)`
  transition: fill 160ms ease-out;
`,Ee=a.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?`transparent`:o.textSecondary};
  cursor: pointer;
  pointer-events: all;
`,De=a.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${o.surfaceSolidDefault};
  }

  text {
    fill: ${o.inverseTextPrimary};
  }
`,Oe=a.svg`
  position: absolute;
  max-height: 100%;
  inset: 0;
  pointer-events: none;
`,ke=a.tspan`
  letter-spacing: ${({$large:e})=>e?`-0.02em`:`normal`};
`,H=a.div`
  ${c.textXS}
  ${P}
  letter-spacing: normal;
  color: ${o.textSecondary};
  font-weight: 400;
`,Ae=a.div`
  ${P}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,je=a.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?u.x8:u.x10};
`,Me=a.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  margin-right: calc(-1 * ${u.x3});
  justify-content: ${({$top:e})=>e===void 0?`center`:`start`};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,Ne=a.div`
  display: flex;
  gap: ${u.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Pe=a.div`
  margin-top: ${u.x3};
  width: calc(100% - ${u.x20});
  max-height: min(100px, calc(100% - 80px - ${u.x3}));
  overflow: auto;
`,Fe=a.button`
  ${k}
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
`,Ie=a.span`
  ${P}
  flex: 1;
  color: ${({$active:e,$compact:t})=>t&&!e?o.textSecondary:o.textPrimary};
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
  color: ${o.textSecondary};
`,ze=a.button`
  ${k}
  ${c.textXS}
  ${P}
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
`})))()}function Be({data:e,size:t,layout:n,maxParts:r}){let{compact:i,caps:a,smallList:o,max:s,chartSize:c,radius:l,thickness:d}=be({size:t,layout:n,maxParts:r}),f=(e?me(e.items,s):s)||s,p=(0,W.jsxs)(Ve,{$size:c,"data-chart-placeholder":`ring`,children:[(0,W.jsx)(He,{$hole:(1-d/l)*100,width:l*2,height:l*2}),!o&&(0,W.jsx)(We,{"data-chart-placeholder":`ring-total`,children:(0,W.jsx)(b,{width:u.x32,height:u.x12})})]}),m=Array.from({length:f},(e,t)=>(0,W.jsx)(Ge,{$size:a||i?20:22,children:(0,W.jsx)(b,{width:t%2==0?`85%`:`70%`,height:u.x4})},t)),h=p;return o?h=(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Ne,{children:[p,(0,W.jsx)(Ue,{"data-chart-placeholder":`total`,children:(0,W.jsx)(b,{width:`74%`,height:u.x16})})]}),(0,W.jsx)(Pe,{"data-chart-placeholder":`legend`,children:m})]}):i||(h=(0,W.jsxs)(je,{$gap:a?16:20,children:[p,(0,W.jsx)(Me,{"data-chart-placeholder":`legend`,children:m})]})),(0,W.jsx)(B,{children:h})}var W,Ve,He,Ue,We,Ge;function Ke(){return(Ke=e((()=>{j(),y(),d(),r(),z(),U(),W=n(),Ve=a(V)`
  display: grid;
  place-items: center;
`,He=a(b)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,Ue=a.div`
  flex: 1;
  min-width: 0;
`,We=a(ee)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,Ge=a.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`})))()}function qe({parts:e,size:t,radius:n,thickness:r,spacing:i,selection:a,center:o,label:s,offset:c=0}){let[l,u]=(0,Je.useState)(!1),d=n-r,f=Se(e.length,n,r,i),p=(0,Je.useMemo)(()=>{let t=360-e.length*f;return e.map(({key:e,fraction:n})=>({key:e,value:n*t+f}))},[f,e]),m=t=>{let n=e.find(({key:e})=>e===t.payload?.key);if(!n)return(0,G.jsx)(`g`,{});let i=a.active&&a.active.key!==n.key;return(0,G.jsx)(Te,{cx:t.cx,cy:t.cy,innerRadius:t.innerRadius,outerRadius:t.outerRadius,startAngle:t.startAngle,endAngle:t.endAngle,cornerRadius:r/2,fill:i?ae(n.color):n.color,stroke:`none`,pointerEvents:`none`})},h={cx:t/2,cy:t/2,innerRadius:d,outerRadius:n};return(0,G.jsxs)(V,{$size:t,$offset:c,children:[(0,G.jsxs)(E,{width:t,height:t,margin:Ye,accessibilityLayer:!1,"aria-hidden":`true`,children:[(0,G.jsx)(T,{...h,data:e,dataKey:`fraction`,startAngle:90-f/2,endAngle:-270-f/2,paddingAngle:f,label:s??!1,labelLine:!1,rootTabIndex:-1,shape:m,isAnimationActive:!l&&`auto`,animationDuration:700,onAnimationEnd:()=>u(!0)}),(0,G.jsx)(T,{...h,innerRadius:d-3,outerRadius:n+3,data:p,dataKey:`value`,startAngle:90,endAngle:-270,fill:`transparent`,stroke:`none`,rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(t,n)=>{let r=e[n];r&&a.hover(r.key)},onMouseLeave:a.leave,onClick:(t,n)=>{let r=e[n];r&&a.toggle(r.key)}})]}),o]})}var Je,G,Ye;function Xe(){return(Xe=e((()=>{j(),Je=t(),w(),D(),z(),U(),G=n(),Ye={top:0,right:0,bottom:0,left:0}})))()}function Ze(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<80;e+=1){let e=-r.reduce((e,t)=>e+q(t),0)/2,i=r.find(r=>{e+=r.spaceBefore??0;let i=e+r.size*$e,a=Math.max(Math.abs(e),Math.abs(i));e=i;let o=2*Math.sqrt(Math.max(0,t**2-a**2));return n(r.text,r.size,r.weight)>o});if(!i)break;let a=[...r].reverse().find(e=>e.optional);if(i.size>i.minSize)--i.size;else if(a&&a!==i)r.splice(r.indexOf(a),1);else if(i.ellipsis&&i.text.length>3)i.text=`${i.text.slice(0,-2).trimEnd()}…`;else if(i.optional)r.splice(r.indexOf(i),1);else break}return r}function Qe({size:e,hole:t,active:n,total:r,unit:i,digits:a,valueDigits:s,measure:c}){let l=i?.trim()===`%`?`%`:``,u=[{key:`caption`,text:n?.name??`Всего`,size:12,minSize:10,color:o.textSecondary,ellipsis:!!n,optional:!n},{key:`total`,text:`${h(n?.value??r,s)}${l}`,size:32,minSize:14,color:o.textPrimary}];n?u.push({key:`share`,text:N(n.share,a),size:12,minSize:10,color:o.textAccent,weight:600,optional:!0,spaceBefore:et}):i&&!l&&u.push({key:`unit`,text:i,size:12,minSize:10,color:o.textSecondary,optional:!0,spaceBefore:et});let d=Ze(u,t-4,c),f=(e-d.reduce((e,t)=>e+q(t),0))/2;return(0,K.jsx)(Oe,{width:e,height:e,viewBox:`0 0 ${e} ${e}`,children:(0,K.jsx)(`text`,{textAnchor:`middle`,children:d.map(t=>(f+=q(t),(0,K.jsx)(ke,{x:e/2,y:f-t.size*.22,fill:t.color,fontSize:t.size,fontWeight:t.weight??400,$large:t.size>=24,children:t.text},t.key)))})})}var K,$e,et,q;function tt(){return(tt=e((()=>{j(),g(),l(),U(),K=n(),$e=1.18,et=3,q=e=>(e.spaceBefore??0)+e.size*$e})))()}function nt(e){return e>.3?`start`:e<-.3?`end`:`middle`}function rt({data:e,action:t,shareDigits:n=0,valueDigits:r,parts:i,chartLayout:a}){let o=fe(),{compact:s,caps:c,smallList:l,chartSize:u,radius:d,thickness:f}=xe(a,pe(),o),p=he(i,void 0,90),{active:m,clearHover:g,pinnedKey:_}=p,v=i.reduce((e,t)=>e+t.value,0),ee=(0,J.useRef)(null),y=ne(ee),b=l?3:4,x=c&&s,S=x?we({labels:i.map(e=>({key:e.key,fraction:e.fraction,width:e.share>=4?y(N(e.share,n),ot):0})),size:u,radius:d,gap:Se(i.length,d,f,b),bodyWidth:o,textHalfHeight:Z}):void 0,C=S?.offset??0,w=-C,re=o-C,T=e=>t&&e>u-Q?re-Q:re,E=(0,J.useRef)(),D=(0,J.useCallback)(()=>{E.current?.(),E.current=void 0},[]);(0,J.useEffect)(()=>c?D:void 0,[c,D]);let O=()=>{D(),g()},k=({currentTarget:e})=>{if(E.current)return;let{ownerDocument:t}=e,n=t=>{t.composedPath().includes(e)||O()};t.addEventListener(`mouseover`,n,!0),t.addEventListener(`mousemove`,n,!0),E.current=()=>{t.removeEventListener(`mouseover`,n,!0),t.removeEventListener(`mousemove`,n,!0)}},A=e=>{let t=S?.labels.get(e.key);if(!t)return;let r=t.width/2;return{anchor:nt(t.dirX),half:r,share:N(e.share,n),x:X(t.x,w+r,T(t.y+Z)-r),y:t.y,interaction:{onMouseEnter:()=>p.hover(e.key),onMouseLeave:p.leave,onClick:()=>p.toggle(e.key)}}},j=x&&m?(e=>{let t=A(e);if(!t)return;let n=u/2,r=u/2,{anchor:i,half:a,share:s}=t,c=t.x+a*(it[i]*2-1),l=y(s,12,600),p=o-Q-l-22,{name:m}=e;if(y(m)>p){for(;m&&y(`${m}…`)>p;)m=m.slice(0,-1);m=`${m.trimEnd()}…`}let h=y(m)+l+22,g=c-h*it[i]+at[i],_=X(t.y-12,0,u-24),v=X(g,w,T(_+24)-h);return Math.hypot(X(n,v,v+h)-n,X(r,_,_+24)-r)<d-f+2&&(_=t.y<r?0:u-24,v=X(g,w,T(_+24)-h)),{x:v,y:_,width:h,height:24,name:m,share:s,label:t}})(m):void 0,ce=e=>j!==void 0&&e.x+e.half>j.x&&e.x-e.half<j.x+j.width&&e.y+Z>j.y&&e.y-Z<j.y+j.height,le=()=>{if(!j)return null;let{x:e,y:t,width:n,height:r,name:i,share:a,label:o}=j;return(0,Y.jsxs)(De,{...o.interaction,children:[(0,Y.jsx)(`rect`,{x:e,y:t,width:n,height:r,rx:8}),(0,Y.jsxs)(`text`,{x:e+8,y:t+16,children:[i,(0,Y.jsx)(`tspan`,{dx:6,fontWeight:600,children:a})]})]})},ue=({payload:e})=>{let t=i.find(({key:t})=>t===e?.key),n=t&&A(t);if(!t||!n)return(0,Y.jsx)(`g`,{});let r=n.half>0&&(0,Y.jsx)(Ee,{x:n.x,y:n.y,textAnchor:`middle`,dominantBaseline:`central`,$hidden:m?.key===t.key||ce(n),...n.interaction,children:n.share}),a=t.key===i[i.length-1]?.key;return(0,Y.jsxs)(`g`,{children:[r,a&&le()]})},de=s?void 0:m,me=!l&&(0,Y.jsx)(Qe,{size:u,hole:d-f,active:de,total:v,unit:e.unit,digits:n,valueDigits:r,measure:y}),M=(0,Y.jsx)(qe,{parts:i,size:u,radius:d,thickness:f,spacing:b,selection:p,center:me,label:x?ue:void 0,offset:C}),_e=l?Math.max(0,...i.map(e=>y(N(e.share,n),14,600)))+2:void 0,P=e.unit?.trim()===`%`?`%`:``,F=()=>i.map(t=>{let i=m?.key===t.key,a=(0,Y.jsx)(te,{as:Ie,$active:i,$compact:s,text:t.name,tooltip:oe(t),alwaysTooltip:!!t.members}),o=(0,Y.jsx)(Le,{$width:_e,children:N(t.share,n)});return(0,Y.jsxs)(Fe,{type:`button`,"aria-label":ie(t,n,e.unit,r),"aria-pressed":_===t.key,$active:i,$sums:!s&&!c,$compact:s,...ge(p,t.key),children:[(0,Y.jsx)(ye,{$color:m&&!i?ae(t.color):t.color}),a,o,!s&&!c&&(0,Y.jsxs)(Re,{children:[h(t.value,r),P]})]},t.key)}),I=i.length>0;return(0,Y.jsxs)(B,{ref:ee,onMouseOverCapture:c?k:void 0,onMouseLeave:c?O:void 0,children:[!I&&(0,Y.jsx)(ve,{role:`status`,children:`Нет данных`}),I&&!s&&(0,Y.jsxs)(je,{$gap:c?16:20,children:[M,(0,Y.jsx)(Me,{$top:c?Math.max(0,Math.min((u-i.length*20)/2,u-36-i.length*20)):void 0,$bottom:c?void 0:Math.max(0,i.length*22+72-u),children:F()})]}),I&&s&&c&&(0,Y.jsxs)(Y.Fragment,{children:[M,i.map(t=>(0,Y.jsx)(ze,{type:`button`,"aria-pressed":_===t.key,...ge(p,t.key),children:ie(t,n,e.unit,r)},t.key))]}),I&&l&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Ne,{children:[M,(0,Y.jsxs)(`div`,{children:[(0,Y.jsx)(H,{children:`Всего`}),(0,Y.jsxs)(Ae,{children:[h(v,r),P]}),e.unit&&!P&&(0,Y.jsx)(H,{children:e.unit})]})]}),(0,Y.jsx)(Pe,{children:F()})]}),I&&(0,Y.jsx)(se,{action:t})]})}var J,Y,X,it,at,ot,Z,Q,$;function st(){return(st=e((()=>{j(),y(),x(),M(),A(),_e(),le(),S(),g(),J=t(),I(),z(),U(),Ke(),Xe(),tt(),Y=n(),X=(e,t,n)=>Math.max(t,Math.min(n,e)),it={start:0,middle:.5,end:1},at={start:-4,middle:0,end:4},ot=12,Z=ot*.36,Q=40,$=(0,J.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,size:s=`s`,stretch:c}=e,l=v(e),u=be(e),d=ue(l?void 0:e.data.items,u.max,e.shareDigits??0);return(0,Y.jsx)(de,{ref:t,className:[F.root,n].filter(Boolean).join(` `),size:s,title:s===`s`?r?.shortTitle??r?.title:r?.title,fullTitle:r?.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,ring:!0,stretch:c,children:l?(0,Y.jsx)(_,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Y.jsx)(Be,{data:r,size:s,layout:e.layout,maxParts:e.maxParts})}):(0,Y.jsx)(rt,{...e,parts:d,chartLayout:u})})}),$.displayName=`DonutCard`})))()}export{st as n,$ as t};