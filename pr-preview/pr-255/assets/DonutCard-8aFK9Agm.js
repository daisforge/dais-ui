import{b as t,r as V}from"./react-UEdzNlUe.js";import{c as He,v as Oe,p as Ve,e as O,a as Ke,m as $e,f as I,u as Xe,C as Ge,b as Ye,E as Je,d as De,g as ve,h as Ue,P as Qe,i as Ze}from"./compositionChart-DsAhVsWb.js";import{b as W,d as et,i as tt,C as rt}from"./chartCardState-BneICYqy.js";import{f as Z}from"./chartUtils-CRArHKaZ.js";import{s as g,c as ee}from"./constants-l3qHCBZY.js";import{dT as ae,G as it,E as z,F as se,dd as nt,dY as at,cJ as st,y as ot}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{v as ut}from"./utils-jLvLYJxn.js";import{q as c,A as je}from"./styled-components-BPgNlLKU.js";import{l as dt,P as lt,m as ye}from"./recharts-C59ZLSbH.js";const ct={root:"donutCard_root"},Q={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}};function Se({size:e="s",layout:l="caps",maxParts:d}){const r=e==="s",a=l==="caps",i=r&&!a,s=Oe(d),n=r?Q.compactList:Q.wideList;return{compact:r,caps:a,smallList:i,max:i?Math.min(5,s):s,chartSize:i?80:He,...a?Q.caps:n}}const Re=c.div`
  position: relative;
  height: 186px;
  max-height: 100%;
  font-variant-numeric: tabular-nums;
`,_e=c.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;
  max-height: 100%;

  .recharts-wrapper {
    max-height: 100%;
  }

  .recharts-surface {
    overflow: visible;
  }
`,mt=c(dt)`
  transition: fill 160ms ease-out;
`,ht=c.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?"transparent":z};
  cursor: pointer;
  pointer-events: all;
`,Ct=c.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${at};
  }

  text {
    fill: ${st};
  }
`,pt=c.svg`
  position: absolute;
  max-height: 100%;
  inset: 0;
  pointer-events: none;
`,ft=c.tspan`
  letter-spacing: ${({$large:e})=>e?"-0.02em":"normal"};
`,we=c.div`
  ${ae}
  ${O}
  letter-spacing: normal;
  color: ${z};
  font-weight: 400;
`,xt=c.div`
  ${O}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,ze=c.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?g.x8:g.x10};
`,Pe=c.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  justify-content: ${({$top:e})=>e===void 0?"center":"start"};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,Le=c.div`
  display: flex;
  gap: ${g.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Me=c.div`
  margin-top: ${g.x3};
  width: calc(100% - ${g.x20});
  max-height: min(100px, calc(100% - 80px - ${g.x3}));
  overflow: auto;
`,kt=c.button`
  ${Ve}
  display: flex;
  gap: ${({$compact:e})=>e?g.x3:g.x4};
  align-items: center;
  height: ${({$sums:e})=>e?"22px":"20px"};
  width: ${({$compact:e})=>e?"max-content":"100%"};
  max-width: 100%;
  padding: 0 ${g.x3};
  border-radius: ${ee.xs};
  background: ${({$active:e})=>e?nt:"transparent"};
  color: ${se};
  ${ae}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&je`
        width: 10px;
        height: 10px;
        border-radius: ${ee.xxs};
      `}
  }
`,gt=c.span`
  ${O}
  flex: 1;
  color: ${({$active:e,$compact:l})=>l&&!e?z:se};
  font-weight: ${({$active:e,$compact:l})=>e&&!l?600:400};
`,bt=c.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&je`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,Nt=c.span`
  min-width: 30px;
  text-align: right;
  color: ${z};
`,Dt=c.button`
  ${Ve}
  ${ae}
  ${O}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${g.x20});
  padding: 3px ${g.x3};
  border-radius: ${ee.xxs};
  background: ${it};

  &:not(:focus-visible) {
    ${ut}
  }
`,vt=c(_e)`
  display: grid;
  place-items: center;
`,yt=c(W)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,wt=c.div`
  flex: 1;
  min-width: 0;
`,Et=c(et)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,Vt=c.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`;function te({data:e,size:l,layout:d,maxParts:r}){const{compact:a,caps:i,smallList:s,max:n,chartSize:o,radius:m,thickness:h}=Se({size:l,layout:d,maxParts:r}),p=(e?Ke(e.items,n):n)||n,x=t.jsxDEV(vt,{$size:o,"data-chart-placeholder":"ring",children:[t.jsxDEV(yt,{$hole:(1-h/m)*100,width:m*2,height:m*2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:64,columnNumber:7},this),!s&&t.jsxDEV(Et,{"data-chart-placeholder":"ring-total",children:t.jsxDEV(W,{width:g.x32,height:g.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:71,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:70,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:63,columnNumber:5},this),b=Array.from({length:p},(N,k)=>t.jsxDEV(Vt,{$size:i||a?20:22,children:t.jsxDEV(W,{width:k%2===0?"85%":"70%",height:g.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:78,columnNumber:7},this)},k,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:77,columnNumber:5},this));let f=x;return s?f=t.jsxDEV(t.Fragment,{children:[t.jsxDEV(Le,{children:[x,t.jsxDEV(wt,{"data-chart-placeholder":"total",children:t.jsxDEV(W,{width:"74%",height:g.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:92,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:91,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:89,columnNumber:9},this),t.jsxDEV(Me,{"data-chart-placeholder":"legend",children:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:95,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:88,columnNumber:7},this):a||(f=t.jsxDEV(ze,{$gap:i?16:20,children:[x,t.jsxDEV(Pe,{"data-chart-placeholder":"legend",children:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:104,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:102,columnNumber:7},this)),t.jsxDEV(Re,{children:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:109,columnNumber:10},this)}try{te.displayName="DonutCardSkeleton",te.__docgenInfo={description:"",displayName:"DonutCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},layout:{defaultValue:{value:"'caps'"},description:"caps — проценты у дуг. list — список с долями.",name:"layout",required:!1,type:{name:"enum",value:[{value:'"list"'},{value:'"caps"'}]}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const $t={top:0,right:0,bottom:0,left:0};function re({parts:e,size:l,radius:d,thickness:r,spacing:a,selection:i,center:s,label:n}){const[o,m]=V.useState(!1),h=d-r,C=e.length>1?a*180/((d-r/2)*Math.PI):0,p=V.useMemo(()=>{const f=360-e.length*C;return e.map(({key:N,fraction:k})=>({key:N,value:k*f+C}))},[C,e]),x=f=>{const N=e.find(({key:A})=>{var v;return A===((v=f.payload)==null?void 0:v.key)});if(!N)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:53,columnNumber:23},this);const k=i.active&&i.active.key!==N.key;return t.jsxDEV(mt,{cx:f.cx,cy:f.cy,innerRadius:f.innerRadius,outerRadius:f.outerRadius,startAngle:f.startAngle,endAngle:f.endAngle,cornerRadius:r/2,fill:k?$e(N.color):N.color,stroke:"none",pointerEvents:"none"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:56,columnNumber:7},this)},b={cx:l/2,cy:l/2,innerRadius:h,outerRadius:d};return t.jsxDEV(_e,{$size:l,children:[t.jsxDEV(lt,{width:l,height:l,margin:$t,accessibilityLayer:!1,"aria-hidden":"true",children:[t.jsxDEV(ye,{...b,data:e,dataKey:"fraction",startAngle:90-C/2,endAngle:-270-C/2,paddingAngle:C,label:n??!1,labelLine:!1,rootTabIndex:-1,shape:x,isAnimationActive:o?!1:"auto",animationDuration:700,onAnimationEnd:()=>m(!0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:86,columnNumber:9},this),t.jsxDEV(ye,{...b,innerRadius:h-3,outerRadius:d+3,data:p,dataKey:"value",startAngle:90,endAngle:-270,fill:"transparent",stroke:"none",rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(f,N)=>{const k=e[N];k&&i.hover(k.key)},onMouseLeave:i.leave,onClick:(f,N)=>{const k=e[N];k&&i.toggle(k.key)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:102,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:79,columnNumber:7},this),s]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:78,columnNumber:5},this)}try{re.displayName="Ring",re.__docgenInfo={description:"",displayName:"Ring",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},radius:{defaultValue:null,description:"",name:"radius",required:!0,type:{name:"number"}},thickness:{defaultValue:null,description:"",name:"thickness",required:!0,type:{name:"number"}},spacing:{defaultValue:null,description:"",name:"spacing",required:!0,type:{name:"number"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},center:{defaultValue:null,description:"",name:"center",required:!1,type:{name:"ReactNode"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"(props: PieLabelRenderProps) => ReactElement<SVGElement, string | JSXElementConstructor<any>>"}}}}}catch{}const H=1.18;function jt(e,l,d){const r=e.map(a=>({...a}));for(let a=0;a<80;a+=1){let i=-r.reduce((o,m)=>o+m.size*H,0)/2;const s=r.find(o=>{const m=i+o.size*H,h=Math.max(Math.abs(i),Math.abs(m));i=m;const C=2*Math.sqrt(Math.max(0,l**2-h**2));return d(o.text,o.size,o.weight)>C});if(!s)break;const n=[...r].reverse().find(o=>o.optional);if(s.size>s.minSize)s.size-=1;else if(n&&n!==s)r.splice(r.indexOf(n),1);else if(s.ellipsis&&s.text.length>3)s.text=`${s.text.slice(0,-2).trimEnd()}…`;else if(s.optional)r.splice(r.indexOf(s),1);else break}return r}function ie({size:e,hole:l,active:d,total:r,unit:a,digits:i,valueDigits:s,measure:n}){const o=(a==null?void 0:a.trim())==="%"?"%":"",m=[{key:"caption",text:(d==null?void 0:d.name)??"Всего",size:12,minSize:10,color:z,ellipsis:!!d,optional:!d},{key:"total",text:`${Z((d==null?void 0:d.value)??r,s)}${o}`,size:32,minSize:14,color:se}];d?m.push({key:"share",text:I(d.share,i),size:12,minSize:10,color:ot,weight:600,optional:!0}):a&&!o&&m.push({key:"unit",text:a,size:12,minSize:10,color:z,optional:!0});const h=jt(m,l-4,n);let C=(e-h.reduce((p,x)=>p+x.size*H,0))/2;return t.jsxDEV(pt,{width:e,height:e,viewBox:`0 0 ${e} ${e}`,children:t.jsxDEV("text",{textAnchor:"middle",children:h.map(p=>(C+=p.size*H,t.jsxDEV(ft,{x:e/2,y:C-p.size*.22,fill:p.color,fontSize:p.size,fontWeight:p.weight??400,$large:p.size>=24,children:p.text},p.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:129,columnNumber:13},this)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:125,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:124,columnNumber:5},this)}try{ie.displayName="RingReadout",ie.__docgenInfo={description:"",displayName:"RingReadout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},hole:{defaultValue:null,description:"",name:"hole",required:!0,type:{name:"number"}},active:{defaultValue:null,description:"",name:"active",required:!1,type:{name:"CompositionPart"}},total:{defaultValue:null,description:"",name:"total",required:!0,type:{name:"number"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},measure:{defaultValue:null,description:"",name:"measure",required:!0,type:{name:"(text: string, size?: number, weight?: number) => number"}}}}}catch{}function St(e){const[l,d]=V.useState();return V.useEffect(()=>{var n;const r=e.current;if(!r||typeof CanvasRenderingContext2D>"u")return;const a=document.createElement("canvas").getContext("2d");if(!a)return;const i=getComputedStyle(r).fontFamily;d({context:a,family:i});let s=!0;return(n=document.fonts)==null||n.ready.then(()=>{s&&d({context:a,family:i})}),()=>{s=!1}},[e]),(r,a=12,i=400)=>{if(!l)return r.length*a*.6;const{context:s,family:n}=l;return s.font=`${i} ${a}px ${n}`,s.measureText(r).width}}const _=(e,l,d)=>Math.max(l,Math.min(d,e));function Rt(e){return e>.3?"start":e<-.3?"end":"middle"}const Ee={start:0,middle:.5,end:1},_t={start:-4,middle:0,end:4},ne=V.forwardRef((e,l)=>{const{className:d,data:r,headerSelect:a,periodLabel:i,accent:s,size:n="s"}=e,o=tt(e),m=Se(e),h=Xe(o?void 0:e.data.items,m.max,e.shareDigits??0);return t.jsxDEV(Ge,{ref:l,className:[ct.root,d].filter(Boolean).join(" "),size:n,title:n==="s"?(r==null?void 0:r.shortTitle)??(r==null?void 0:r.title):r==null?void 0:r.title,fullTitle:r==null?void 0:r.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:i??(r==null?void 0:r.period),headerSelect:a,accent:s,loadState:e.loadState,ring:!0,children:o?t.jsxDEV(rt,{loadState:e.loadState,onRetry:e.onRetry,children:t.jsxDEV(te,{data:r,size:n,layout:e.layout,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:104,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:103,columnNumber:9},void 0):t.jsxDEV(zt,{...e,parts:h,chartLayout:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:112,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:88,columnNumber:5},void 0)});ne.displayName="DonutCard";function zt({data:e,action:l,size:d="s",shareDigits:r=0,valueDigits:a,parts:i,chartLayout:s}){var de;const{compact:n,caps:o,smallList:m,chartSize:h,radius:C,thickness:p}=s,x=Ye(i,void 0,90),{active:b,clearHover:f,pinnedKey:N}=x,k=i.reduce((u,D)=>u+D.value,0),A=V.useRef(null),v=St(A),j=V.useRef(),K=V.useCallback(()=>{var u;(u=j.current)==null||u.call(j),j.current=void 0},[]);V.useEffect(()=>o?K:void 0,[o,K]);const oe=()=>{K(),f()},Ae=({currentTarget:u})=>{if(j.current)return;const{ownerDocument:D}=u,w=S=>{S.composedPath().includes(u)||oe()};D.addEventListener("mouseover",w,!0),D.addEventListener("mousemove",w,!0),j.current=()=>{D.removeEventListener("mouseover",w,!0),D.removeEventListener("mousemove",w,!0)}},qe=({payload:u,midAngle:D,cx:w,cy:S})=>{const y=i.find(({key:U})=>U===(u==null?void 0:u.key));if(!y)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:170,columnNumber:23},this);const le=(90-Number(D))*Math.PI/180,ce=Math.sin(le),Ie=Math.cos(le),q=Rt(ce),Y=Number(w),B=Number(S),me=Y+(C+7)*ce,J=B-(C+10)*Ie,T=I(y.share,r),he=v(T),Ce=he*Ee[q],We=Ze[d]-32,F=n?We:h+12,pe={onMouseEnter:()=>x.hover(y.key),onMouseLeave:x.leave,onClick:()=>x.toggle(y.key)},fe=(b==null?void 0:b.key)===y.key,xe=y.share>=(n?4:3)&&t.jsxDEV(ht,{x:_(me,Ce-8,F-(he-Ce)),y:J,textAnchor:q,dominantBaseline:"central",$hidden:fe,...pe,children:T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:191,columnNumber:7},this);if(!fe)return t.jsxDEV("g",{children:xe},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:202,columnNumber:25},this);const ke=v(T,12,600),ge=F-(n?40:0)-ke-22;let{name:E}=y;if(v(E)>ge){for(;E&&v(`${E}…`)>ge;)E=E.slice(0,-1);E=`${E.trimEnd()}…`}const L=v(E)+ke+22,R=24,be=me-L*Ee[q]+_t[q],Ne=U=>n&&U+R>h-40?F-40:F;let $=_(J-R/2,0,h-R),M=_(be,0,Ne($)-L);return Math.hypot(_(Y,M,M+L)-Y,_(B,$,$+R)-B)<C-p+2&&($=J<B?0:h-R,M=_(be,0,Ne($)-L)),t.jsxDEV("g",{children:[xe,t.jsxDEV(Ct,{...pe,children:[t.jsxDEV("rect",{x:M,y:$,width:L,height:R,rx:8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:233,columnNumber:11},this),t.jsxDEV("text",{x:M+8,y:$+16,children:[E,t.jsxDEV("tspan",{dx:6,fontWeight:600,children:T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:236,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:234,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:232,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:230,columnNumber:7},this)},Be=!o&&!n?b:void 0,Te=!m&&t.jsxDEV(ie,{size:h,hole:C-p,active:Be,total:k,unit:e.unit,digits:r,valueDigits:a,measure:v},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:247,columnNumber:5},this),X=t.jsxDEV(re,{parts:i,size:h,radius:C,thickness:p,spacing:m?3:4,selection:x,center:Te,label:o?qe:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:259,columnNumber:5},this),Fe=m?Math.max(0,...i.map(u=>v(I(u.share,r),14,600)))+2:void 0,G=((de=e.unit)==null?void 0:de.trim())==="%"?"%":"",ue=()=>i.map(u=>{var y;const D=(b==null?void 0:b.key)===u.key,w=t.jsxDEV(gt,{$active:D,$compact:n,children:u.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:283,columnNumber:9},this),S=t.jsxDEV(bt,{$width:Fe,children:I(u.share,r)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:288,columnNumber:9},this);return t.jsxDEV(kt,{type:"button",title:((y=u.members)==null?void 0:y.join(", "))??u.name,"aria-label":De(u,r,e.unit,a),"aria-pressed":N===u.key,$active:D,$sums:!n&&!o,$compact:n,...ve(x,u.key),children:[t.jsxDEV(Qe,{$color:b&&!D?$e(u.color):u.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:304,columnNumber:11},this),n?t.jsxDEV(t.Fragment,{children:[S,w]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:308,columnNumber:13},this):t.jsxDEV(t.Fragment,{children:[w,S]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:313,columnNumber:13},this),!n&&!o&&t.jsxDEV(Nt,{children:[Z(u.value,a),G]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:319,columnNumber:13},this)]},u.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:293,columnNumber:9},this)}),P=i.length>0;return t.jsxDEV(Re,{ref:A,onMouseOverCapture:o?Ae:void 0,onMouseLeave:o?oe:void 0,children:[!P&&t.jsxDEV(Je,{role:"status",children:"Нет данных для отображения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:335,columnNumber:21},this),P&&!n&&t.jsxDEV(ze,{$gap:o?16:20,children:[X,t.jsxDEV(Pe,{$top:o?Math.max(0,Math.min((h-i.length*20)/2,h-36-i.length*20)):void 0,$bottom:o?void 0:Math.max(0,i.length*22+72-h),children:ue()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:339,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:337,columnNumber:9},this),P&&n&&o&&t.jsxDEV(t.Fragment,{children:[X,i.map(u=>t.jsxDEV(Dt,{type:"button","aria-pressed":N===u.key,...ve(x,u.key),children:De(u,r,e.unit,a)},u.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:363,columnNumber:13},this))]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:360,columnNumber:9},this),P&&m&&t.jsxDEV(t.Fragment,{children:[t.jsxDEV(Le,{children:[X,t.jsxDEV("div",{children:[t.jsxDEV(we,{children:"Всего"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:379,columnNumber:15},this),t.jsxDEV(xt,{children:[Z(k,a),G]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:380,columnNumber:15},this),e.unit&&!G&&t.jsxDEV(we,{children:e.unit},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:384,columnNumber:45},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:378,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:376,columnNumber:11},this),t.jsxDEV(Me,{children:ue()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:387,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:375,columnNumber:9},this),P&&t.jsxDEV(Ue,{action:l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:390,columnNumber:20},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:330,columnNumber:5},this)}try{ne.displayName="DonutCard",ne.__docgenInfo={description:"",displayName:"DonutCard",props:{}}}catch{}export{ne as D};
