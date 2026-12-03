import{b as t,r as $}from"./react-UEdzNlUe.js";import{c as Ue,v as Je,p as Re,e as H,a as Qe,m as Me,f as G,C as Ze,b as et,u as tt,d as at,E as rt,g as Ve,h as $e,i as nt,P as it,j as st}from"./compositionChart-n5Y_96Mf.js";import{c as Y,d as ot,i as ut}from"./chartCardState-TgyntpDb.js";import{b as ae}from"./chartUtils-BBp4vsx5.js";import{dy as ue,G as dt,E as P,F as de,dd as lt,dM as ct,cJ as mt,y as ht,dh as Ct,dk as pt,dN as ft,ds as kt,dj as xt,dO as gt,dP as Nt,dQ as bt,di as Dt,du as yt,dp as vt,dm as wt,dt as Et,dq as Vt,dR as $t,dS as _t,dT as jt,dU as St,dV as Rt,dW as Mt,dX as zt,dr as Pt,dY as At,dl as qt}from"./@sddsjs/sdds_finai-CVC5YMFI.js";import{s as g,c as re}from"./constants-BFl4eytV.js";import{v as Lt}from"./utils-C-wN6TVc.js";import{q as l,A as ze}from"./styled-components-CxzYahXk.js";import{S as Bt,P as Ft,j as _e}from"./recharts-vTQzgzgJ.js";const Pe={root:"donutCard_root"},te={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}};function Ae({size:e="s",layout:o="caps",maxParts:s}){const n=e==="s",i=o==="caps",r=n&&!i,a=Je(s),c=n?te.compactList:te.wideList;return{compact:n,caps:i,smallList:r,max:r?Math.min(5,a):a,chartSize:r?80:Ue,...i?te.caps:c}}const qe=l.div`
  position: relative;
  height: 186px;
  font-variant-numeric: tabular-nums;
`,Le=l.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,Wt=l(Bt)`
  transition: fill 160ms ease-out;
`,It=l.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?"transparent":P};
  cursor: pointer;
  pointer-events: all;
`,Tt=l.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${ct};
  }

  text {
    fill: ${mt};
  }
`,Ot=l.svg`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,Gt=l.tspan`
  letter-spacing: ${({$large:e})=>e?"-0.02em":"normal"};
`,je=l.div`
  ${ue}
  ${H}
  letter-spacing: normal;
  color: ${P};
  font-weight: 400;
`,Yt=l.div`
  ${H}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,Be=l.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?g.x8:g.x10};
`,Fe=l.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  justify-content: ${({$top:e})=>e===void 0?"center":"start"};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,We=l.div`
  display: flex;
  gap: ${g.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Ie=l.div`
  margin-top: ${g.x3};
  width: calc(100% - ${g.x20});
  max-height: 100px;
  overflow: auto;
`,Xt=l.button`
  ${Re}
  display: flex;
  gap: ${({$compact:e})=>e?g.x3:g.x4};
  align-items: center;
  height: ${({$sums:e})=>e?"22px":"20px"};
  width: ${({$compact:e})=>e?"max-content":"100%"};
  max-width: 100%;
  padding: 0 ${g.x3};
  border-radius: ${re.xs};
  background: ${({$active:e})=>e?lt:"transparent"};
  color: ${de};
  ${ue}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&ze`
        width: 10px;
        height: 10px;
        border-radius: ${re.xxs};
      `}
  }
`,Ht=l.span`
  ${H}
  flex: 1;
  color: ${({$active:e,$compact:o})=>o&&!e?P:de};
  font-weight: ${({$active:e,$compact:o})=>e&&!o?600:400};
`,Kt=l.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&ze`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,Ut=l.span`
  min-width: 30px;
  text-align: right;
  color: ${P};
`,Jt=l.button`
  ${Re}
  ${ue}
  ${H}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${g.x20});
  padding: 3px ${g.x3};
  border-radius: ${re.xxs};
  background: ${dt};

  &:not(:focus-visible) {
    ${Lt}
  }
`,Qt=l(Le)`
  display: grid;
  place-items: center;
`,Zt=l(Y)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,ea=l.div`
  flex: 1;
  min-width: 0;
`,ta=l(ot)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,aa=l.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`;function ne({data:e,size:o,layout:s,maxParts:n}){const{compact:i,caps:r,smallList:a,max:c,chartSize:m,radius:C,thickness:N}=Ae({size:o,layout:s,maxParts:n}),f=(e?Qe(e.items,c):c)||c,v=t.jsxDEV(Qt,{$size:m,"data-chart-placeholder":"ring",children:[t.jsxDEV(Zt,{$hole:(1-N/C)*100,width:C*2,height:C*2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:64,columnNumber:7},this),!a&&t.jsxDEV(ta,{"data-chart-placeholder":"ring-total",children:t.jsxDEV(Y,{width:g.x32,height:g.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:71,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:70,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:63,columnNumber:5},this),h=Array.from({length:f},(k,x)=>t.jsxDEV(aa,{$size:r||i?20:22,children:t.jsxDEV(Y,{width:x%2===0?"85%":"70%",height:g.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:78,columnNumber:7},this)},x,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:77,columnNumber:5},this));let d=v;return a?d=t.jsxDEV(t.Fragment,{children:[t.jsxDEV(We,{children:[v,t.jsxDEV(ea,{"data-chart-placeholder":"total",children:t.jsxDEV(Y,{width:"74%",height:g.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:92,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:91,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:89,columnNumber:9},this),t.jsxDEV(Ie,{"data-chart-placeholder":"legend",children:h},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:95,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:88,columnNumber:7},this):i||(d=t.jsxDEV(Be,{$gap:r?16:20,children:[v,t.jsxDEV(Fe,{"data-chart-placeholder":"legend",children:h},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:104,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:102,columnNumber:7},this)),t.jsxDEV(qe,{children:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:109,columnNumber:10},this)}try{ne.displayName="DonutCardSkeleton",ne.__docgenInfo={description:"",displayName:"DonutCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},layout:{defaultValue:{value:"'caps'"},description:"caps — проценты у дуг. list — список с долями.",name:"layout",required:!1,type:{name:"enum",value:[{value:'"list"'},{value:'"caps"'}]}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const ra={top:0,right:0,bottom:0,left:0};function ie({parts:e,size:o,radius:s,thickness:n,spacing:i,selection:r,center:a,label:c}){const[m,C]=$.useState(!1),N=s-n,p=e.length>1?i*180/((s-n/2)*Math.PI):0,f=$.useMemo(()=>{const d=360-e.length*p;return e.map(({key:k,fraction:x})=>({key:k,value:x*d+p}))},[p,e]),v=d=>{const k=e.find(({key:b})=>{var E;return b===((E=d.payload)==null?void 0:E.key)});if(!k)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:53,columnNumber:23},this);const x=r.active&&r.active.key!==k.key;return t.jsxDEV(Wt,{cx:d.cx,cy:d.cy,innerRadius:d.innerRadius,outerRadius:d.outerRadius,startAngle:d.startAngle,endAngle:d.endAngle,cornerRadius:n/2,fill:x?Me(k.color):k.color,stroke:"none",pointerEvents:"none"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:56,columnNumber:7},this)},h={cx:o/2,cy:o/2,innerRadius:N,outerRadius:s};return t.jsxDEV(Le,{$size:o,children:[t.jsxDEV(Ft,{width:o,height:o,margin:ra,accessibilityLayer:!1,"aria-hidden":"true",children:[t.jsxDEV(_e,{...h,data:e,dataKey:"fraction",startAngle:90-p/2,endAngle:-270-p/2,paddingAngle:p,label:c??!1,labelLine:!1,rootTabIndex:-1,shape:v,isAnimationActive:m?!1:"auto",animationDuration:700,onAnimationEnd:()=>C(!0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:86,columnNumber:9},this),t.jsxDEV(_e,{...h,innerRadius:N-3,outerRadius:s+3,data:f,dataKey:"value",startAngle:90,endAngle:-270,fill:"transparent",stroke:"none",rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(d,k)=>{const x=e[k];x&&r.hover(x.key)},onMouseLeave:r.leave,onClick:(d,k)=>{const x=e[k];x&&r.toggle(x.key)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:102,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:79,columnNumber:7},this),a]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:78,columnNumber:5},this)}try{ie.displayName="Ring",ie.__docgenInfo={description:"",displayName:"Ring",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},radius:{defaultValue:null,description:"",name:"radius",required:!0,type:{name:"number"}},thickness:{defaultValue:null,description:"",name:"thickness",required:!0,type:{name:"number"}},spacing:{defaultValue:null,description:"",name:"spacing",required:!0,type:{name:"number"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},center:{defaultValue:null,description:"",name:"center",required:!1,type:{name:"ReactNode"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"(props: PieLabelRenderProps) => ReactElement<SVGElement, string | JSXElementConstructor<any>>"}}}}}catch{}const X=1.18;function na(e,o,s){const n=e.map(i=>({...i}));for(let i=0;i<80;i+=1){let r=-n.reduce((m,C)=>m+C.size*X,0)/2;const a=n.find(m=>{const C=r+m.size*X,N=Math.max(Math.abs(r),Math.abs(C));r=C;const p=2*Math.sqrt(Math.max(0,o**2-N**2));return s(m.text,m.size,m.weight)>p});if(!a)break;const c=[...n].reverse().find(m=>m.optional);if(a.size>a.minSize)a.size-=1;else if(c&&c!==a)n.splice(n.indexOf(c),1);else if(a.ellipsis&&a.text.length>3)a.text=`${a.text.slice(0,-2).trimEnd()}…`;else if(a.optional)n.splice(n.indexOf(a),1);else break}return n}function se({size:e,hole:o,active:s,total:n,unit:i,digits:r,valueDigits:a,measure:c}){const m=(i==null?void 0:i.trim())==="%"?"%":"",C=[{key:"caption",text:(s==null?void 0:s.name)??"Всего",size:12,minSize:10,color:P,ellipsis:!!s,optional:!s},{key:"total",text:`${ae((s==null?void 0:s.value)??n,a)}${m}`,size:32,minSize:14,color:de}];s?C.push({key:"share",text:G(s.share,r),size:12,minSize:10,color:ht,weight:600,optional:!0}):i&&!m&&C.push({key:"unit",text:i,size:12,minSize:10,color:P,optional:!0});const N=na(C,o-4,c);let p=(e-N.reduce((f,v)=>f+v.size*X,0))/2;return t.jsxDEV(Ot,{width:e,height:e,children:t.jsxDEV("text",{textAnchor:"middle",children:N.map(f=>(p+=f.size*X,t.jsxDEV(Gt,{x:e/2,y:p-f.size*.22,fill:f.color,fontSize:f.size,fontWeight:f.weight??400,$large:f.size>=24,children:f.text},f.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:129,columnNumber:13},this)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:125,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:124,columnNumber:5},this)}try{se.displayName="RingReadout",se.__docgenInfo={description:"",displayName:"RingReadout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},hole:{defaultValue:null,description:"",name:"hole",required:!0,type:{name:"number"}},active:{defaultValue:null,description:"",name:"active",required:!1,type:{name:"CompositionPart"}},total:{defaultValue:null,description:"",name:"total",required:!0,type:{name:"number"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},measure:{defaultValue:null,description:"",name:"measure",required:!0,type:{name:"(text: string, size?: number, weight?: number) => number"}}}}}catch{}function ia(e){const[o,s]=$.useState();return $.useEffect(()=>{const n=e.current;if(!n||typeof CanvasRenderingContext2D>"u")return;const i=document.createElement("canvas").getContext("2d");if(!i)return;const r=getComputedStyle(n).fontFamily;s({context:i,family:r});let a=!0;return document.fonts.ready.then(()=>{a&&s({context:i,family:r})}),()=>{a=!1}},[e]),(n,i=12,r=400)=>{if(!o)return n.length*i*.6;const{context:a,family:c}=o;return a.font=`${r} ${i}px ${c}`,a.measureText(n).width}}const sa=[Ct,pt,ft,kt,xt,gt,Nt,bt,Dt,yt,vt,wt,Et,Vt,$t,_t,jt,St,Rt,Mt,zt,Pt,At,qt],z=(e,o,s)=>Math.max(o,Math.min(s,e));function oa(e){return e>.3?"start":e<-.3?"end":"middle"}const Se={start:0,middle:.5,end:1},ua={start:-4,middle:0,end:4},oe=$.forwardRef((e,o)=>{if(ut(e)){const{className:s,data:n,headerSelect:i,periodLabel:r,size:a="s",cardRadius:c,accent:m,cardGlow:C,loadState:N,onRetry:p}=e;return t.jsxDEV(Ze,{className:[Pe.root,s].filter(Boolean).join(" "),size:a,cardRadius:c,accent:m,cardGlow:C,ring:!0,hasPeriod:!!(i||(r??(n==null?void 0:n.period))),loadState:N,onRetry:p,ref:o,children:t.jsxDEV(ne,{data:n,size:a,layout:e.layout,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:148,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:136,columnNumber:7},void 0)}return t.jsxDEV(da,{...e,ref:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:158,columnNumber:10},void 0)});oe.displayName="DonutCard";const da=$.forwardRef(({data:e,periodLabel:o,headerSelect:s,action:n,size:i="s",digits:r=0,valueDigits:a,maxParts:c,layout:m,cardRadius:C,accent:N,cardGlow:p,className:f},v)=>{var Ce;const{compact:h,caps:d,smallList:k,max:x,chartSize:b,radius:E,thickness:K}=Ae({size:i,layout:m,maxParts:c}),D=$.useMemo(()=>et(e.items,sa,x,r),[e.items,r,x]),_=tt(D,void 0,90),{active:V,pinnedKey:le}=_,ce=D.reduce((u,S)=>u+S.value,0),Te=h?e.shortTitle??e.title:e.title,me=$.useRef(null),j=ia(me),Oe=({payload:u,midAngle:S,cx:B,cy:F})=>{const y=D.find(({key:ee})=>ee===(u==null?void 0:u.key));if(!y)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:197,columnNumber:25},void 0);const pe=(90-Number(S))*Math.PI/180,fe=Math.sin(pe),He=Math.cos(pe),W=oa(fe),Q=Number(B),I=Number(F),ke=Q+(E+7)*fe,Z=I-(E+10)*He,T=G(y.share,r),xe=j(T),ge=xe*Se[W],Ke=st[i]-32,O=h?Ke:b+12,Ne={onMouseEnter:()=>_.hover(y.key),onMouseLeave:_.leave,onClick:()=>_.toggle(y.key)},be=(V==null?void 0:V.key)===y.key,De=y.share>=(h?4:3)&&t.jsxDEV(It,{x:z(ke,ge-8,O-(xe-ge)),y:Z,textAnchor:W,dominantBaseline:"central",$hidden:be,...Ne,children:T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:218,columnNumber:9},void 0);if(!be)return t.jsxDEV("g",{children:De},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:229,columnNumber:27},void 0);const ye=j(T,12,600),ve=O-(h?40:0)-ye-22;let{name:w}=y;if(j(w)>ve){for(;w&&j(`${w}…`)>ve;)w=w.slice(0,-1);w=`${w.trimEnd()}…`}const q=j(w)+ye+22,M=24,we=ke-q*Se[W]+ua[W],Ee=ee=>h&&ee+M>b-40?O-40:O;let R=z(Z-M/2,0,b-M),L=z(we,0,Ee(R)-q);return Math.hypot(z(Q,L,L+q)-Q,z(I,R,R+M)-I)<E-K+2&&(R=Z<I?0:b-M,L=z(we,0,Ee(R)-q)),t.jsxDEV("g",{children:[De,t.jsxDEV(Tt,{...Ne,children:[t.jsxDEV("rect",{x:L,y:R,width:q,height:M,rx:8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:260,columnNumber:13},void 0),t.jsxDEV("text",{x:L+8,y:R+16,children:[w,t.jsxDEV("tspan",{dx:6,fontWeight:600,children:T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:263,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:261,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:259,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:257,columnNumber:9},void 0)},Ge=!d&&!h?V:void 0,Ye=!k&&t.jsxDEV(se,{size:b,hole:E-K,active:Ge,total:ce,unit:e.unit,digits:r,valueDigits:a,measure:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:274,columnNumber:7},void 0),U=t.jsxDEV(ie,{parts:D,size:b,radius:E,thickness:K,spacing:k?3:4,selection:_,center:Ye,label:d?Oe:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:286,columnNumber:7},void 0),Xe=k?Math.max(0,...D.map(u=>j(G(u.share,r),14,600)))+2:void 0,J=((Ce=e.unit)==null?void 0:Ce.trim())==="%"?"%":"",he=()=>D.map(u=>{var y;const S=(V==null?void 0:V.key)===u.key,B=t.jsxDEV(Ht,{$active:S,$compact:h,children:u.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:310,columnNumber:11},void 0),F=t.jsxDEV(Kt,{$width:Xe,children:G(u.share,r)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:315,columnNumber:11},void 0);return t.jsxDEV(Xt,{type:"button",title:((y=u.members)==null?void 0:y.join(", "))??u.name,"aria-label":Ve(u,r,e.unit,a),"aria-pressed":le===u.key,$active:S,$sums:!h&&!d,$compact:h,...$e(_,u.key),children:[t.jsxDEV(it,{$color:V&&!S?Me(u.color):u.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:331,columnNumber:13},void 0),h?t.jsxDEV(t.Fragment,{children:[F,B]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:337,columnNumber:15},void 0):t.jsxDEV(t.Fragment,{children:[B,F]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:342,columnNumber:15},void 0),!h&&!d&&t.jsxDEV(Ut,{children:[ae(u.value,a),J]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:348,columnNumber:15},void 0)]},u.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:320,columnNumber:11},void 0)}),A=D.length>0;return t.jsxDEV(at,{ref:v,className:[Pe.root,f].filter(Boolean).join(" "),size:i,cardRadius:C,accent:N,cardGlow:p,title:Te,period:o??e.period,headerSelect:s,ring:!0,children:t.jsxDEV(qe,{ref:me,children:[!A&&t.jsxDEV(rt,{role:"status",children:"Нет данных для отображения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:372,columnNumber:25},void 0),A&&!h&&t.jsxDEV(Be,{$gap:d?16:20,children:[U,t.jsxDEV(Fe,{$top:d?Math.max(0,Math.min((b-D.length*20)/2,b-36-D.length*20)):void 0,$bottom:d?void 0:Math.max(0,D.length*22+72-b),children:he()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:376,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:374,columnNumber:13},void 0),A&&h&&d&&t.jsxDEV(t.Fragment,{children:[U,D.map(u=>t.jsxDEV(Jt,{type:"button","aria-pressed":le===u.key,...$e(_,u.key),children:Ve(u,r,e.unit,a)},u.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:402,columnNumber:17},void 0))]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:399,columnNumber:13},void 0),A&&k&&t.jsxDEV(t.Fragment,{children:[t.jsxDEV(We,{children:[U,t.jsxDEV("div",{children:[t.jsxDEV(je,{children:"Всего"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:418,columnNumber:19},void 0),t.jsxDEV(Yt,{children:[ae(ce,a),J]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:419,columnNumber:19},void 0),e.unit&&!J&&t.jsxDEV(je,{children:e.unit},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:423,columnNumber:49},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:417,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:415,columnNumber:15},void 0),t.jsxDEV(Ie,{children:he()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:426,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:414,columnNumber:13},void 0),A&&t.jsxDEV(nt,{action:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:429,columnNumber:24},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:371,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:359,columnNumber:7},void 0)});try{oe.displayName="DonutCard",oe.__docgenInfo={description:"",displayName:"DonutCard",props:{}}}catch{}export{oe as D};
