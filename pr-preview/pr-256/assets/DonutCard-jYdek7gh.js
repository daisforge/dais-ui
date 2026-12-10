import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-Br9Rli64.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as u,o as d,u as f}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{m as p,p as m}from"./utils-37qxFjdf.js";import{c as h,o as g}from"./chartUtils-BIAOtGDp.js";import{a as _,c as v,i as y,o as b,t as x}from"./chartCardState-CPcQ0MhT.js";import{H as S,M as C,V as w,j as T,l as E,u as D}from"./recharts-BkWMQ_gb.js";import{C as O,E as ee,S as k,T as te,_ as ne,b as A,c as j,d as M,f as re,g as N,h as P,l as F,m as ie,p as ae,s as oe,u as se,v as I,w as ce,x as L,y as R}from"./compositionChart-SQeSLlBh.js";var le;function ue(){return(ue=e((()=>{le={root:`donutCard_root`}})))()}function de({size:e=`s`,layout:t=`caps`,maxParts:n}){let r=e===`s`,i=t===`caps`,a=r&&!i,o=ee(n),s=r?z.compactList:z.wideList;return{compact:r,caps:i,smallList:a,max:a?Math.min(5,o):o,chartSize:a?80:186,...i?z.caps:s}}var z;function B(){return(B=e((()=>{k(),R(),z={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}}})))()}var V,H,fe,pe,me,he,ge,U,_e,W,G,ve,ye,be,xe,Se,Ce,we;function K(){return(K=e((()=>{R(),d(),l(),s(),m(),S(),r(),V=a.div`
  position: relative;
  height: 186px;
  font-variant-numeric: tabular-nums;
`,H=a.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,fe=a(w)`
  transition: fill 160ms ease-out;
`,pe=a.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?`transparent`:o.textSecondary};
  cursor: pointer;
  pointer-events: all;
`,me=a.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${o.surfaceSolidDefault};
  }

  text {
    fill: ${o.inverseTextPrimary};
  }
`,he=a.svg`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,ge=a.tspan`
  letter-spacing: ${({$large:e})=>e?`-0.02em`:`normal`};
`,U=a.div`
  ${c.textXS}
  ${I}
  letter-spacing: normal;
  color: ${o.textSecondary};
  font-weight: 400;
`,_e=a.div`
  ${I}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,W=a.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?u.x8:u.x10};
`,G=a.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  justify-content: ${({$top:e})=>e===void 0?`center`:`start`};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,ve=a.div`
  display: flex;
  gap: ${u.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,ye=a.div`
  margin-top: ${u.x3};
  width: calc(100% - ${u.x20});
  max-height: 100px;
  overflow: auto;
`,be=a.button`
  ${A}
  display: flex;
  gap: ${({$compact:e})=>e?u.x3:u.x4};
  align-items: center;
  height: ${({$sums:e})=>e?`22px`:`20px`};
  width: ${({$compact:e})=>e?`max-content`:`100%`};
  max-width: 100%;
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
`,xe=a.span`
  ${I}
  flex: 1;
  color: ${({$active:e,$compact:t})=>t&&!e?o.textSecondary:o.textPrimary};
  font-weight: ${({$active:e,$compact:t})=>e&&!t?600:400};
`,Se=a.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&i`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,Ce=a.span`
  min-width: 30px;
  text-align: right;
  color: ${o.textSecondary};
`,we=a.button`
  ${A}
  ${c.textXS}
  ${I}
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
`})))()}function Te({data:e,size:t,layout:n,maxParts:r}){let{compact:i,caps:a,smallList:o,max:s,chartSize:c,radius:l,thickness:d}=de({size:t,layout:n,maxParts:r}),f=(e?te(e.items,s):s)||s,p=(0,q.jsxs)(Ee,{$size:c,"data-chart-placeholder":`ring`,children:[(0,q.jsx)(De,{$hole:(1-d/l)*100,width:l*2,height:l*2}),!o&&(0,q.jsx)(ke,{"data-chart-placeholder":`ring-total`,children:(0,q.jsx)(x,{width:u.x32,height:u.x12})})]}),m=Array.from({length:f},(e,t)=>(0,q.jsx)(Ae,{$size:a||i?20:22,children:(0,q.jsx)(x,{width:t%2==0?`85%`:`70%`,height:u.x4})},t)),h=p;return o?h=(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(ve,{children:[p,(0,q.jsx)(Oe,{"data-chart-placeholder":`total`,children:(0,q.jsx)(x,{width:`74%`,height:u.x16})})]}),(0,q.jsx)(ye,{"data-chart-placeholder":`legend`,children:m})]}):i||(h=(0,q.jsxs)(W,{$gap:a?16:20,children:[p,(0,q.jsx)(G,{"data-chart-placeholder":`legend`,children:m})]})),(0,q.jsx)(V,{children:h})}var q,Ee,De,Oe,ke,Ae;function je(){return(je=e((()=>{k(),b(),d(),r(),B(),K(),q=n(),Ee=a(H)`
  display: grid;
  place-items: center;
`,De=a(x)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,Oe=a.div`
  flex: 1;
  min-width: 0;
`,ke=a(y)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,Ae=a.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`})))()}function Me({parts:e,size:t,radius:n,thickness:r,spacing:i,selection:a,center:o,label:s}){let[c,l]=(0,Ne.useState)(!1),u=n-r,d=e.length>1?i*180/((n-r/2)*Math.PI):0,f=(0,Ne.useMemo)(()=>{let t=360-e.length*d;return e.map(({key:e,fraction:n})=>({key:e,value:n*t+d}))},[d,e]),p=t=>{let n=e.find(({key:e})=>e===t.payload?.key);if(!n)return(0,J.jsx)(`g`,{});let i=a.active&&a.active.key!==n.key;return(0,J.jsx)(fe,{cx:t.cx,cy:t.cy,innerRadius:t.innerRadius,outerRadius:t.outerRadius,startAngle:t.startAngle,endAngle:t.endAngle,cornerRadius:r/2,fill:i?O(n.color):n.color,stroke:`none`,pointerEvents:`none`})},m={cx:t/2,cy:t/2,innerRadius:u,outerRadius:n};return(0,J.jsxs)(H,{$size:t,children:[(0,J.jsxs)(E,{width:t,height:t,margin:Pe,accessibilityLayer:!1,"aria-hidden":`true`,children:[(0,J.jsx)(T,{...m,data:e,dataKey:`fraction`,startAngle:90-d/2,endAngle:-270-d/2,paddingAngle:d,label:s??!1,labelLine:!1,rootTabIndex:-1,shape:p,isAnimationActive:!c&&`auto`,animationDuration:700,onAnimationEnd:()=>l(!0)}),(0,J.jsx)(T,{...m,innerRadius:u-3,outerRadius:n+3,data:f,dataKey:`value`,startAngle:90,endAngle:-270,fill:`transparent`,stroke:`none`,rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(t,n)=>{let r=e[n];r&&a.hover(r.key)},onMouseLeave:a.leave,onClick:(t,n)=>{let r=e[n];r&&a.toggle(r.key)}})]}),o]})}var Ne,J,Pe;function Fe(){return(Fe=e((()=>{k(),Ne=t(),C(),D(),K(),J=n(),Pe={top:0,right:0,bottom:0,left:0}})))()}function Ie(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<80;e+=1){let e=-r.reduce((e,t)=>e+t.size*X,0)/2,i=r.find(r=>{let i=e+r.size*X,a=Math.max(Math.abs(e),Math.abs(i));e=i;let o=2*Math.sqrt(Math.max(0,t**2-a**2));return n(r.text,r.size,r.weight)>o});if(!i)break;let a=[...r].reverse().find(e=>e.optional);if(i.size>i.minSize)--i.size;else if(a&&a!==i)r.splice(r.indexOf(a),1);else if(i.ellipsis&&i.text.length>3)i.text=`${i.text.slice(0,-2).trimEnd()}…`;else if(i.optional)r.splice(r.indexOf(i),1);else break}return r}function Le({size:e,hole:t,active:n,total:r,unit:i,digits:a,valueDigits:s,measure:c}){let l=i?.trim()===`%`?`%`:``,u=[{key:`caption`,text:n?.name??`Всего`,size:12,minSize:10,color:o.textSecondary,ellipsis:!!n,optional:!n},{key:`total`,text:`${g(n?.value??r,s)}${l}`,size:32,minSize:14,color:o.textPrimary}];n?u.push({key:`share`,text:L(n.share,a),size:12,minSize:10,color:o.textAccent,weight:600,optional:!0}):i&&!l&&u.push({key:`unit`,text:i,size:12,minSize:10,color:o.textSecondary,optional:!0});let d=Ie(u,t-4,c),f=(e-d.reduce((e,t)=>e+t.size*X,0))/2;return(0,Y.jsx)(he,{width:e,height:e,children:(0,Y.jsx)(`text`,{textAnchor:`middle`,children:d.map(t=>(f+=t.size*X,(0,Y.jsx)(ge,{x:e/2,y:f-t.size*.22,fill:t.color,fontSize:t.size,fontWeight:t.weight??400,$large:t.size>=24,children:t.text},t.key)))})})}var Y,X;function Re(){return(Re=e((()=>{k(),h(),l(),K(),Y=n(),X=1.18})))()}function ze(e){let[t,n]=(0,Z.useState)();return(0,Z.useEffect)(()=>{let t=e.current;if(!t||typeof CanvasRenderingContext2D>`u`)return;let r=document.createElement(`canvas`).getContext(`2d`);if(!r)return;let i=getComputedStyle(t).fontFamily;n({context:r,family:i});let a=!0;return document.fonts?.ready.then(()=>{a&&n({context:r,family:i})}),()=>{a=!1}},[e]),(e,n=12,r=400)=>{if(!t)return e.length*n*.6;let{context:i,family:a}=t;return i.font=`${r} ${n}px ${a}`,i.measureText(e).width}}var Z;function Be(){return(Be=e((()=>{Z=t()})))()}function Ve(e){return e>.3?`start`:e<-.3?`end`:`middle`}function He({data:e,action:t,size:n=`s`,shareDigits:r=0,valueDigits:i,parts:a,chartLayout:o}){let{compact:s,caps:c,smallList:l,chartSize:u,radius:d,thickness:f}=o,p=j(a,void 0,90),{active:m,pinnedKey:h}=p,_=a.reduce((e,t)=>e+t.value,0),v=(0,Ue.useRef)(null),y=ze(v),b=({payload:e,midAngle:t,cx:i,cy:o})=>{let c=a.find(({key:t})=>t===e?.key);if(!c)return(0,Q.jsx)(`g`,{});let l=(90-Number(t))*Math.PI/180,h=Math.sin(l),g=Math.cos(l),_=Ve(h),v=Number(i),b=Number(o),x=v+(d+7)*h,S=b-(d+10)*g,C=L(c.share,r),w=y(C),T=w*We[_],E=ne[n]-32,D=s?E:u+12,O={onMouseEnter:()=>p.hover(c.key),onMouseLeave:p.leave,onClick:()=>p.toggle(c.key)},ee=m?.key===c.key,k=c.share>=(s?4:3)&&(0,Q.jsx)(pe,{x:$(x,T-8,D-(w-T)),y:S,textAnchor:_,dominantBaseline:`central`,$hidden:ee,...O,children:C});if(!ee)return(0,Q.jsx)(`g`,{children:k});let te=y(C,12,600),A=D-(s?40:0)-te-22,{name:j}=c;if(y(j)>A){for(;j&&y(`${j}…`)>A;)j=j.slice(0,-1);j=`${j.trimEnd()}…`}let M=y(j)+te+22,re=x-M*We[_]+Ge[_],N=e=>s&&e+24>u-40?D-40:D,P=$(S-12,0,u-24),F=$(re,0,N(P)-M);return Math.hypot($(v,F,F+M)-v,$(b,P,P+24)-b)<d-f+2&&(P=S<b?0:u-24,F=$(re,0,N(P)-M)),(0,Q.jsxs)(`g`,{children:[k,(0,Q.jsxs)(me,{...O,children:[(0,Q.jsx)(`rect`,{x:F,y:P,width:M,height:24,rx:8}),(0,Q.jsxs)(`text`,{x:F+8,y:P+16,children:[j,(0,Q.jsx)(`tspan`,{dx:6,fontWeight:600,children:C})]})]})]})},x=!c&&!s?m:void 0,S=!l&&(0,Q.jsx)(Le,{size:u,hole:d-f,active:x,total:_,unit:e.unit,digits:r,valueDigits:i,measure:y}),C=(0,Q.jsx)(Me,{parts:a,size:u,radius:d,thickness:f,spacing:l?3:4,selection:p,center:S,label:c?b:void 0}),w=l?Math.max(0,...a.map(e=>y(L(e.share,r),14,600)))+2:void 0,T=e.unit?.trim()===`%`?`%`:``,E=()=>a.map(t=>{let n=m?.key===t.key,a=(0,Q.jsx)(xe,{$active:n,$compact:s,children:t.name}),o=(0,Q.jsx)(Se,{$width:w,children:L(t.share,r)});return(0,Q.jsxs)(be,{type:`button`,title:t.members?.join(`, `)??t.name,"aria-label":ce(t,r,e.unit,i),"aria-pressed":h===t.key,$active:n,$sums:!s&&!c,$compact:s,...ae(p,t.key),children:[(0,Q.jsx)(N,{$color:m&&!n?O(t.color):t.color}),s?(0,Q.jsxs)(Q.Fragment,{children:[o,a]}):(0,Q.jsxs)(Q.Fragment,{children:[a,o]}),!s&&!c&&(0,Q.jsxs)(Ce,{children:[g(t.value,i),T]})]},t.key)}),D=a.length>0;return(0,Q.jsxs)(V,{ref:v,children:[!D&&(0,Q.jsx)(P,{role:`status`,children:`Нет данных для отображения`}),D&&!s&&(0,Q.jsxs)(W,{$gap:c?16:20,children:[C,(0,Q.jsx)(G,{$top:c?Math.max(0,Math.min((u-a.length*20)/2,u-36-a.length*20)):void 0,$bottom:c?void 0:Math.max(0,a.length*22+72-u),children:E()})]}),D&&s&&c&&(0,Q.jsxs)(Q.Fragment,{children:[C,a.map(t=>(0,Q.jsx)(we,{type:`button`,"aria-pressed":h===t.key,...ae(p,t.key),children:ce(t,r,e.unit,i)},t.key))]}),D&&l&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(ve,{children:[C,(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(U,{children:`Всего`}),(0,Q.jsxs)(_e,{children:[g(_,i),T]}),e.unit&&!T&&(0,Q.jsx)(U,{children:e.unit})]})]}),(0,Q.jsx)(ye,{children:E()})]}),D&&(0,Q.jsx)(ie,{action:t})]})}var Ue,Q,$,We,Ge,Ke;function qe(){return(qe=e((()=>{k(),b(),re(),R(),F(),oe(),h(),Ue=t(),ue(),B(),K(),je(),Fe(),Re(),Be(),Q=n(),$=(e,t,n)=>Math.max(t,Math.min(n,e)),We={start:0,middle:.5,end:1},Ge={start:-4,middle:0,end:4},Ke=(0,Ue.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,size:s=`s`}=e,c=v(e),l=de(e),u=se(c?void 0:e.data.items,l.max,e.shareDigits??0);return(0,Q.jsx)(M,{ref:t,className:[le.root,n].filter(Boolean).join(` `),size:s,title:s===`s`?r?.shortTitle??r?.title:r?.title,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,ring:!0,children:c?(0,Q.jsx)(_,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Q.jsx)(Te,{data:r,size:s,layout:e.layout,maxParts:e.maxParts})}):(0,Q.jsx)(He,{...e,parts:u,chartLayout:l})})}),Ke.displayName=`DonutCard`})))()}export{qe as n,Ke as t};