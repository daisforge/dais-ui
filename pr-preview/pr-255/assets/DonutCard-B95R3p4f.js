import{b as t,r as j}from"./react-UEdzNlUe.js";import{c as Be,v as Te,p as ve,e as H,a as Fe,m as we,f as F,u as Ie,C as We,b as He,E as Ke,d as ge,g as be,h as Oe,P as Xe,i as Ge}from"./compositionChart-Duo3F2aA.js";import{b as I,d as Ye,i as Je,C as Ue}from"./chartCardState-BneICYqy.js";import{f as U}from"./chartUtils-CRArHKaZ.js";import{s as g,c as Q}from"./constants-l3qHCBZY.js";import{dT as ie,G as Qe,E as S,F as ae,dd as Ze,dY as et,cJ as tt,y as rt}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{v as it}from"./utils-jLvLYJxn.js";import{q as c,A as Ee}from"./styled-components-BPgNlLKU.js";import{l as at,P as nt,m as Ne}from"./recharts-C59ZLSbH.js";const st={root:"donutCard_root"},J={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}};function Ve({size:e="s",layout:d="caps",maxParts:o}){const r=e==="s",n=d==="caps",i=r&&!n,s=Te(o),a=r?J.compactList:J.wideList;return{compact:r,caps:n,smallList:i,max:i?Math.min(5,s):s,chartSize:i?80:Be,...n?J.caps:a}}const $e=c.div`
  position: relative;
  height: 186px;
  max-height: 100%;
  font-variant-numeric: tabular-nums;
`,je=c.div`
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
`,ot=c(at)`
  transition: fill 160ms ease-out;
`,ut=c.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?"transparent":S};
  cursor: pointer;
  pointer-events: all;
`,dt=c.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${et};
  }

  text {
    fill: ${tt};
  }
`,lt=c.svg`
  position: absolute;
  max-height: 100%;
  inset: 0;
  pointer-events: none;
`,ct=c.tspan`
  letter-spacing: ${({$large:e})=>e?"-0.02em":"normal"};
`,De=c.div`
  ${ie}
  ${H}
  letter-spacing: normal;
  color: ${S};
  font-weight: 400;
`,mt=c.div`
  ${H}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,Se=c.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?g.x8:g.x10};
`,Re=c.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  justify-content: ${({$top:e})=>e===void 0?"center":"start"};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,_e=c.div`
  display: flex;
  gap: ${g.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,ze=c.div`
  margin-top: ${g.x3};
  width: calc(100% - ${g.x20});
  max-height: min(100px, calc(100% - 80px - ${g.x3}));
  overflow: auto;
`,ht=c.button`
  ${ve}
  display: flex;
  gap: ${({$compact:e})=>e?g.x3:g.x4};
  align-items: center;
  height: ${({$sums:e})=>e?"22px":"20px"};
  width: ${({$compact:e})=>e?"max-content":"100%"};
  max-width: 100%;
  padding: 0 ${g.x3};
  border-radius: ${Q.xs};
  background: ${({$active:e})=>e?Ze:"transparent"};
  color: ${ae};
  ${ie}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&Ee`
        width: 10px;
        height: 10px;
        border-radius: ${Q.xxs};
      `}
  }
`,Ct=c.span`
  ${H}
  flex: 1;
  color: ${({$active:e,$compact:d})=>d&&!e?S:ae};
  font-weight: ${({$active:e,$compact:d})=>e&&!d?600:400};
`,pt=c.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&Ee`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,ft=c.span`
  min-width: 30px;
  text-align: right;
  color: ${S};
`,xt=c.button`
  ${ve}
  ${ie}
  ${H}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${g.x20});
  padding: 3px ${g.x3};
  border-radius: ${Q.xxs};
  background: ${Qe};

  &:not(:focus-visible) {
    ${it}
  }
`,kt=c(je)`
  display: grid;
  place-items: center;
`,gt=c(I)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,bt=c.div`
  flex: 1;
  min-width: 0;
`,Nt=c(Ye)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,Dt=c.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`;function Z({data:e,size:d,layout:o,maxParts:r}){const{compact:n,caps:i,smallList:s,max:a,chartSize:u,radius:m,thickness:h}=Ve({size:d,layout:o,maxParts:r}),p=(e?Fe(e.items,a):a)||a,x=t.jsxDEV(kt,{$size:u,"data-chart-placeholder":"ring",children:[t.jsxDEV(gt,{$hole:(1-h/m)*100,width:m*2,height:m*2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:64,columnNumber:7},this),!s&&t.jsxDEV(Nt,{"data-chart-placeholder":"ring-total",children:t.jsxDEV(I,{width:g.x32,height:g.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:71,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:70,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:63,columnNumber:5},this),b=Array.from({length:p},(N,k)=>t.jsxDEV(Dt,{$size:i||n?20:22,children:t.jsxDEV(I,{width:k%2===0?"85%":"70%",height:g.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:78,columnNumber:7},this)},k,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:77,columnNumber:5},this));let f=x;return s?f=t.jsxDEV(t.Fragment,{children:[t.jsxDEV(_e,{children:[x,t.jsxDEV(bt,{"data-chart-placeholder":"total",children:t.jsxDEV(I,{width:"74%",height:g.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:92,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:91,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:89,columnNumber:9},this),t.jsxDEV(ze,{"data-chart-placeholder":"legend",children:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:95,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:88,columnNumber:7},this):n||(f=t.jsxDEV(Se,{$gap:i?16:20,children:[x,t.jsxDEV(Re,{"data-chart-placeholder":"legend",children:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:104,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:102,columnNumber:7},this)),t.jsxDEV($e,{children:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:109,columnNumber:10},this)}try{Z.displayName="DonutCardSkeleton",Z.__docgenInfo={description:"",displayName:"DonutCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},layout:{defaultValue:{value:"'caps'"},description:"caps — проценты у дуг. list — список с долями.",name:"layout",required:!1,type:{name:"enum",value:[{value:'"list"'},{value:'"caps"'}]}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const yt={top:0,right:0,bottom:0,left:0};function ee({parts:e,size:d,radius:o,thickness:r,spacing:n,selection:i,center:s,label:a}){const[u,m]=j.useState(!1),h=o-r,C=e.length>1?n*180/((o-r/2)*Math.PI):0,p=j.useMemo(()=>{const f=360-e.length*C;return e.map(({key:N,fraction:k})=>({key:N,value:k*f+C}))},[C,e]),x=f=>{const N=e.find(({key:y})=>{var P;return y===((P=f.payload)==null?void 0:P.key)});if(!N)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:53,columnNumber:23},this);const k=i.active&&i.active.key!==N.key;return t.jsxDEV(ot,{cx:f.cx,cy:f.cy,innerRadius:f.innerRadius,outerRadius:f.outerRadius,startAngle:f.startAngle,endAngle:f.endAngle,cornerRadius:r/2,fill:k?we(N.color):N.color,stroke:"none",pointerEvents:"none"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:56,columnNumber:7},this)},b={cx:d/2,cy:d/2,innerRadius:h,outerRadius:o};return t.jsxDEV(je,{$size:d,children:[t.jsxDEV(nt,{width:d,height:d,margin:yt,accessibilityLayer:!1,"aria-hidden":"true",children:[t.jsxDEV(Ne,{...b,data:e,dataKey:"fraction",startAngle:90-C/2,endAngle:-270-C/2,paddingAngle:C,label:a??!1,labelLine:!1,rootTabIndex:-1,shape:x,isAnimationActive:u?!1:"auto",animationDuration:700,onAnimationEnd:()=>m(!0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:86,columnNumber:9},this),t.jsxDEV(Ne,{...b,innerRadius:h-3,outerRadius:o+3,data:p,dataKey:"value",startAngle:90,endAngle:-270,fill:"transparent",stroke:"none",rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(f,N)=>{const k=e[N];k&&i.hover(k.key)},onMouseLeave:i.leave,onClick:(f,N)=>{const k=e[N];k&&i.toggle(k.key)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:102,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:79,columnNumber:7},this),s]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:78,columnNumber:5},this)}try{ee.displayName="Ring",ee.__docgenInfo={description:"",displayName:"Ring",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},radius:{defaultValue:null,description:"",name:"radius",required:!0,type:{name:"number"}},thickness:{defaultValue:null,description:"",name:"thickness",required:!0,type:{name:"number"}},spacing:{defaultValue:null,description:"",name:"spacing",required:!0,type:{name:"number"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},center:{defaultValue:null,description:"",name:"center",required:!1,type:{name:"ReactNode"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"(props: PieLabelRenderProps) => ReactElement<SVGElement, string | JSXElementConstructor<any>>"}}}}}catch{}const W=1.18;function vt(e,d,o){const r=e.map(n=>({...n}));for(let n=0;n<80;n+=1){let i=-r.reduce((u,m)=>u+m.size*W,0)/2;const s=r.find(u=>{const m=i+u.size*W,h=Math.max(Math.abs(i),Math.abs(m));i=m;const C=2*Math.sqrt(Math.max(0,d**2-h**2));return o(u.text,u.size,u.weight)>C});if(!s)break;const a=[...r].reverse().find(u=>u.optional);if(s.size>s.minSize)s.size-=1;else if(a&&a!==s)r.splice(r.indexOf(a),1);else if(s.ellipsis&&s.text.length>3)s.text=`${s.text.slice(0,-2).trimEnd()}…`;else if(s.optional)r.splice(r.indexOf(s),1);else break}return r}function te({size:e,hole:d,active:o,total:r,unit:n,digits:i,valueDigits:s,measure:a}){const u=(n==null?void 0:n.trim())==="%"?"%":"",m=[{key:"caption",text:(o==null?void 0:o.name)??"Всего",size:12,minSize:10,color:S,ellipsis:!!o,optional:!o},{key:"total",text:`${U((o==null?void 0:o.value)??r,s)}${u}`,size:32,minSize:14,color:ae}];o?m.push({key:"share",text:F(o.share,i),size:12,minSize:10,color:rt,weight:600,optional:!0}):n&&!u&&m.push({key:"unit",text:n,size:12,minSize:10,color:S,optional:!0});const h=vt(m,d-4,a);let C=(e-h.reduce((p,x)=>p+x.size*W,0))/2;return t.jsxDEV(lt,{width:e,height:e,viewBox:`0 0 ${e} ${e}`,children:t.jsxDEV("text",{textAnchor:"middle",children:h.map(p=>(C+=p.size*W,t.jsxDEV(ct,{x:e/2,y:C-p.size*.22,fill:p.color,fontSize:p.size,fontWeight:p.weight??400,$large:p.size>=24,children:p.text},p.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:129,columnNumber:13},this)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:125,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:124,columnNumber:5},this)}try{te.displayName="RingReadout",te.__docgenInfo={description:"",displayName:"RingReadout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},hole:{defaultValue:null,description:"",name:"hole",required:!0,type:{name:"number"}},active:{defaultValue:null,description:"",name:"active",required:!1,type:{name:"CompositionPart"}},total:{defaultValue:null,description:"",name:"total",required:!0,type:{name:"number"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},measure:{defaultValue:null,description:"",name:"measure",required:!0,type:{name:"(text: string, size?: number, weight?: number) => number"}}}}}catch{}function wt(e){const[d,o]=j.useState();return j.useEffect(()=>{var a;const r=e.current;if(!r||typeof CanvasRenderingContext2D>"u")return;const n=document.createElement("canvas").getContext("2d");if(!n)return;const i=getComputedStyle(r).fontFamily;o({context:n,family:i});let s=!0;return(a=document.fonts)==null||a.ready.then(()=>{s&&o({context:n,family:i})}),()=>{s=!1}},[e]),(r,n=12,i=400)=>{if(!d)return r.length*n*.6;const{context:s,family:a}=d;return s.font=`${i} ${n}px ${a}`,s.measureText(r).width}}const $=(e,d,o)=>Math.max(d,Math.min(o,e));function Et(e){return e>.3?"start":e<-.3?"end":"middle"}const ye={start:0,middle:.5,end:1},Vt={start:-4,middle:0,end:4},re=j.forwardRef((e,d)=>{const{className:o,data:r,headerSelect:n,periodLabel:i,accent:s,size:a="s"}=e,u=Je(e),m=Ve(e),h=Ie(u?void 0:e.data.items,m.max,e.shareDigits??0);return t.jsxDEV(We,{ref:d,className:[st.root,o].filter(Boolean).join(" "),size:a,title:a==="s"?(r==null?void 0:r.shortTitle)??(r==null?void 0:r.title):r==null?void 0:r.title,fullTitle:r==null?void 0:r.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:i??(r==null?void 0:r.period),headerSelect:n,accent:s,loadState:e.loadState,ring:!0,children:u?t.jsxDEV(Ue,{loadState:e.loadState,onRetry:e.onRetry,children:t.jsxDEV(Z,{data:r,size:a,layout:e.layout,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:101,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:100,columnNumber:9},void 0):t.jsxDEV($t,{...e,parts:h,chartLayout:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:109,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:85,columnNumber:5},void 0)});re.displayName="DonutCard";function $t({data:e,action:d,size:o="s",shareDigits:r=0,valueDigits:n,parts:i,chartLayout:s}){var se;const{compact:a,caps:u,smallList:m,chartSize:h,radius:C,thickness:p}=s,x=He(i,void 0,90),{active:b,pinnedKey:f}=x,N=i.reduce((l,w)=>l+w.value,0),k=j.useRef(null),y=wt(k),P=({payload:l,midAngle:w,cx:A,cy:L})=>{const D=i.find(({key:Y})=>Y===(l==null?void 0:l.key));if(!D)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:139,columnNumber:23},this);const oe=(90-Number(w))*Math.PI/180,ue=Math.sin(oe),qe=Math.cos(oe),q=Et(ue),X=Number(A),M=Number(L),de=X+(C+7)*ue,G=M-(C+10)*qe,B=F(D.share,r),le=y(B),ce=le*ye[q],Me=Ge[o]-32,T=a?Me:h+12,me={onMouseEnter:()=>x.hover(D.key),onMouseLeave:x.leave,onClick:()=>x.toggle(D.key)},he=(b==null?void 0:b.key)===D.key,Ce=D.share>=(a?4:3)&&t.jsxDEV(ut,{x:$(de,ce-8,T-(le-ce)),y:G,textAnchor:q,dominantBaseline:"central",$hidden:he,...me,children:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:160,columnNumber:7},this);if(!he)return t.jsxDEV("g",{children:Ce},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:171,columnNumber:25},this);const pe=y(B,12,600),fe=T-(a?40:0)-pe-22;let{name:v}=D;if(y(v)>fe){for(;v&&y(`${v}…`)>fe;)v=v.slice(0,-1);v=`${v.trimEnd()}…`}const _=y(v)+pe+22,V=24,xe=de-_*ye[q]+Vt[q],ke=Y=>a&&Y+V>h-40?T-40:T;let E=$(G-V/2,0,h-V),z=$(xe,0,ke(E)-_);return Math.hypot($(X,z,z+_)-X,$(M,E,E+V)-M)<C-p+2&&(E=G<M?0:h-V,z=$(xe,0,ke(E)-_)),t.jsxDEV("g",{children:[Ce,t.jsxDEV(dt,{...me,children:[t.jsxDEV("rect",{x:z,y:E,width:_,height:V,rx:8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:202,columnNumber:11},this),t.jsxDEV("text",{x:z+8,y:E+16,children:[v,t.jsxDEV("tspan",{dx:6,fontWeight:600,children:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:205,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:203,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:201,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:199,columnNumber:7},this)},Pe=!u&&!a?b:void 0,Ae=!m&&t.jsxDEV(te,{size:h,hole:C-p,active:Pe,total:N,unit:e.unit,digits:r,valueDigits:n,measure:y},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:216,columnNumber:5},this),K=t.jsxDEV(ee,{parts:i,size:h,radius:C,thickness:p,spacing:m?3:4,selection:x,center:Ae,label:u?P:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:228,columnNumber:5},this),Le=m?Math.max(0,...i.map(l=>y(F(l.share,r),14,600)))+2:void 0,O=((se=e.unit)==null?void 0:se.trim())==="%"?"%":"",ne=()=>i.map(l=>{var D;const w=(b==null?void 0:b.key)===l.key,A=t.jsxDEV(Ct,{$active:w,$compact:a,children:l.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:252,columnNumber:9},this),L=t.jsxDEV(pt,{$width:Le,children:F(l.share,r)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:257,columnNumber:9},this);return t.jsxDEV(ht,{type:"button",title:((D=l.members)==null?void 0:D.join(", "))??l.name,"aria-label":ge(l,r,e.unit,n),"aria-pressed":f===l.key,$active:w,$sums:!a&&!u,$compact:a,...be(x,l.key),children:[t.jsxDEV(Xe,{$color:b&&!w?we(l.color):l.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:273,columnNumber:11},this),a?t.jsxDEV(t.Fragment,{children:[L,A]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:277,columnNumber:13},this):t.jsxDEV(t.Fragment,{children:[A,L]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:282,columnNumber:13},this),!a&&!u&&t.jsxDEV(ft,{children:[U(l.value,n),O]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:288,columnNumber:13},this)]},l.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:262,columnNumber:9},this)}),R=i.length>0;return t.jsxDEV($e,{ref:k,children:[!R&&t.jsxDEV(Ke,{role:"status",children:"Нет данных для отображения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:300,columnNumber:21},this),R&&!a&&t.jsxDEV(Se,{$gap:u?16:20,children:[K,t.jsxDEV(Re,{$top:u?Math.max(0,Math.min((h-i.length*20)/2,h-36-i.length*20)):void 0,$bottom:u?void 0:Math.max(0,i.length*22+72-h),children:ne()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:304,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:302,columnNumber:9},this),R&&a&&u&&t.jsxDEV(t.Fragment,{children:[K,i.map(l=>t.jsxDEV(xt,{type:"button","aria-pressed":f===l.key,...be(x,l.key),children:ge(l,r,e.unit,n)},l.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:328,columnNumber:13},this))]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:325,columnNumber:9},this),R&&m&&t.jsxDEV(t.Fragment,{children:[t.jsxDEV(_e,{children:[K,t.jsxDEV("div",{children:[t.jsxDEV(De,{children:"Всего"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:344,columnNumber:15},this),t.jsxDEV(mt,{children:[U(N,n),O]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:345,columnNumber:15},this),e.unit&&!O&&t.jsxDEV(De,{children:e.unit},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:349,columnNumber:45},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:343,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:341,columnNumber:11},this),t.jsxDEV(ze,{children:ne()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:352,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:340,columnNumber:9},this),R&&t.jsxDEV(Oe,{action:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:355,columnNumber:20},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:299,columnNumber:5},this)}try{re.displayName="DonutCard",re.__docgenInfo={description:"",displayName:"DonutCard",props:{}}}catch{}export{re as D};
