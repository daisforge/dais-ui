import{b as t,r as V}from"./react-UEdzNlUe.js";import{c as Ie,v as We,p as we,e as H,a as Te,m as Ee,f as W,C as Ge,b as He,u as Ke,E as Oe,d as be,g as Ne,h as Xe,P as Je,i as Ue}from"./compositionChart-Bi7iGc-e.js";import{b as T,d as Ye,i as Qe,C as Ze}from"./chartCardState-CHtmOade.js";import{b as Q}from"./chartUtils-DSf3bq4H.js";import{s as g,c as Z}from"./constants-21JrdrBx.js";import{dy as ie,G as et,E as S,F as ne,dd as tt,dM as rt,cJ as at,y as it}from"./@sddsjs/sdds_finai-DP4jjeRt.js";import{v as nt}from"./utils-4p6Ab23D.js";import{q as h,A as Ve}from"./styled-components-CxzYahXk.js";import{S as st,P as ot,l as De}from"./recharts-BNRtcEw3.js";const ut={root:"donutCard_root"},Y={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}};function $e({size:e="s",layout:u="caps",maxParts:i}){const r=e==="s",a=u==="caps",o=r&&!a,n=We(i),s=r?Y.compactList:Y.wideList;return{compact:r,caps:a,smallList:o,max:o?Math.min(5,n):n,chartSize:o?80:Ie,...a?Y.caps:s}}const je=h.div`
  position: relative;
  height: 186px;
  font-variant-numeric: tabular-nums;
`,Se=h.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,dt=h(st)`
  transition: fill 160ms ease-out;
`,lt=h.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?"transparent":S};
  cursor: pointer;
  pointer-events: all;
`,ct=h.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${rt};
  }

  text {
    fill: ${at};
  }
`,mt=h.svg`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,ht=h.tspan`
  letter-spacing: ${({$large:e})=>e?"-0.02em":"normal"};
`,ye=h.div`
  ${ie}
  ${H}
  letter-spacing: normal;
  color: ${S};
  font-weight: 400;
`,Ct=h.div`
  ${H}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,Re=h.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?g.x8:g.x10};
`,_e=h.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  justify-content: ${({$top:e})=>e===void 0?"center":"start"};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,ze=h.div`
  display: flex;
  gap: ${g.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Pe=h.div`
  margin-top: ${g.x3};
  width: calc(100% - ${g.x20});
  max-height: 100px;
  overflow: auto;
`,pt=h.button`
  ${we}
  display: flex;
  gap: ${({$compact:e})=>e?g.x3:g.x4};
  align-items: center;
  height: ${({$sums:e})=>e?"22px":"20px"};
  width: ${({$compact:e})=>e?"max-content":"100%"};
  max-width: 100%;
  padding: 0 ${g.x3};
  border-radius: ${Z.xs};
  background: ${({$active:e})=>e?tt:"transparent"};
  color: ${ne};
  ${ie}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&Ve`
        width: 10px;
        height: 10px;
        border-radius: ${Z.xxs};
      `}
  }
`,ft=h.span`
  ${H}
  flex: 1;
  color: ${({$active:e,$compact:u})=>u&&!e?S:ne};
  font-weight: ${({$active:e,$compact:u})=>e&&!u?600:400};
`,kt=h.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&Ve`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,xt=h.span`
  min-width: 30px;
  text-align: right;
  color: ${S};
`,gt=h.button`
  ${we}
  ${ie}
  ${H}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${g.x20});
  padding: 3px ${g.x3};
  border-radius: ${Z.xxs};
  background: ${et};

  &:not(:focus-visible) {
    ${nt}
  }
`,bt=h(Se)`
  display: grid;
  place-items: center;
`,Nt=h(T)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,Dt=h.div`
  flex: 1;
  min-width: 0;
`,yt=h(Ye)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,vt=h.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`;function ee({data:e,size:u,layout:i,maxParts:r}){const{compact:a,caps:o,smallList:n,max:s,chartSize:d,radius:c,thickness:b}=$e({size:u,layout:i,maxParts:r}),p=(e?Te(e.items,s):s)||s,N=t.jsxDEV(bt,{$size:d,"data-chart-placeholder":"ring",children:[t.jsxDEV(Nt,{$hole:(1-b/c)*100,width:c*2,height:c*2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:64,columnNumber:7},this),!n&&t.jsxDEV(yt,{"data-chart-placeholder":"ring-total",children:t.jsxDEV(T,{width:g.x32,height:g.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:71,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:70,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:63,columnNumber:5},this),k=Array.from({length:p},(f,x)=>t.jsxDEV(vt,{$size:o||a?20:22,children:t.jsxDEV(T,{width:x%2===0?"85%":"70%",height:g.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:78,columnNumber:7},this)},x,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:77,columnNumber:5},this));let m=N;return n?m=t.jsxDEV(t.Fragment,{children:[t.jsxDEV(ze,{children:[N,t.jsxDEV(Dt,{"data-chart-placeholder":"total",children:t.jsxDEV(T,{width:"74%",height:g.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:92,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:91,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:89,columnNumber:9},this),t.jsxDEV(Pe,{"data-chart-placeholder":"legend",children:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:95,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:88,columnNumber:7},this):a||(m=t.jsxDEV(Re,{$gap:o?16:20,children:[N,t.jsxDEV(_e,{"data-chart-placeholder":"legend",children:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:104,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:102,columnNumber:7},this)),t.jsxDEV(je,{children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:109,columnNumber:10},this)}try{ee.displayName="DonutCardSkeleton",ee.__docgenInfo={description:"",displayName:"DonutCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},layout:{defaultValue:{value:"'caps'"},description:"caps — проценты у дуг. list — список с долями.",name:"layout",required:!1,type:{name:"enum",value:[{value:'"list"'},{value:'"caps"'}]}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const wt={top:0,right:0,bottom:0,left:0};function te({parts:e,size:u,radius:i,thickness:r,spacing:a,selection:o,center:n,label:s}){const[d,c]=V.useState(!1),b=i-r,C=e.length>1?a*180/((i-r/2)*Math.PI):0,p=V.useMemo(()=>{const m=360-e.length*C;return e.map(({key:f,fraction:x})=>({key:f,value:x*m+C}))},[C,e]),N=m=>{const f=e.find(({key:A})=>{var R;return A===((R=m.payload)==null?void 0:R.key)});if(!f)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:53,columnNumber:23},this);const x=o.active&&o.active.key!==f.key;return t.jsxDEV(dt,{cx:m.cx,cy:m.cy,innerRadius:m.innerRadius,outerRadius:m.outerRadius,startAngle:m.startAngle,endAngle:m.endAngle,cornerRadius:r/2,fill:x?Ee(f.color):f.color,stroke:"none",pointerEvents:"none"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:56,columnNumber:7},this)},k={cx:u/2,cy:u/2,innerRadius:b,outerRadius:i};return t.jsxDEV(Se,{$size:u,children:[t.jsxDEV(ot,{width:u,height:u,margin:wt,accessibilityLayer:!1,"aria-hidden":"true",children:[t.jsxDEV(De,{...k,data:e,dataKey:"fraction",startAngle:90-C/2,endAngle:-270-C/2,paddingAngle:C,label:s??!1,labelLine:!1,rootTabIndex:-1,shape:N,isAnimationActive:d?!1:"auto",animationDuration:700,onAnimationEnd:()=>c(!0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:86,columnNumber:9},this),t.jsxDEV(De,{...k,innerRadius:b-3,outerRadius:i+3,data:p,dataKey:"value",startAngle:90,endAngle:-270,fill:"transparent",stroke:"none",rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(m,f)=>{const x=e[f];x&&o.hover(x.key)},onMouseLeave:o.leave,onClick:(m,f)=>{const x=e[f];x&&o.toggle(x.key)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:102,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:79,columnNumber:7},this),n]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:78,columnNumber:5},this)}try{te.displayName="Ring",te.__docgenInfo={description:"",displayName:"Ring",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},radius:{defaultValue:null,description:"",name:"radius",required:!0,type:{name:"number"}},thickness:{defaultValue:null,description:"",name:"thickness",required:!0,type:{name:"number"}},spacing:{defaultValue:null,description:"",name:"spacing",required:!0,type:{name:"number"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},center:{defaultValue:null,description:"",name:"center",required:!1,type:{name:"ReactNode"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"(props: PieLabelRenderProps) => ReactElement<SVGElement, string | JSXElementConstructor<any>>"}}}}}catch{}const G=1.18;function Et(e,u,i){const r=e.map(a=>({...a}));for(let a=0;a<80;a+=1){let o=-r.reduce((d,c)=>d+c.size*G,0)/2;const n=r.find(d=>{const c=o+d.size*G,b=Math.max(Math.abs(o),Math.abs(c));o=c;const C=2*Math.sqrt(Math.max(0,u**2-b**2));return i(d.text,d.size,d.weight)>C});if(!n)break;const s=[...r].reverse().find(d=>d.optional);if(n.size>n.minSize)n.size-=1;else if(s&&s!==n)r.splice(r.indexOf(s),1);else if(n.ellipsis&&n.text.length>3)n.text=`${n.text.slice(0,-2).trimEnd()}…`;else if(n.optional)r.splice(r.indexOf(n),1);else break}return r}function re({size:e,hole:u,active:i,total:r,unit:a,digits:o,valueDigits:n,measure:s}){const d=(a==null?void 0:a.trim())==="%"?"%":"",c=[{key:"caption",text:(i==null?void 0:i.name)??"Всего",size:12,minSize:10,color:S,ellipsis:!!i,optional:!i},{key:"total",text:`${Q((i==null?void 0:i.value)??r,n)}${d}`,size:32,minSize:14,color:ne}];i?c.push({key:"share",text:W(i.share,o),size:12,minSize:10,color:it,weight:600,optional:!0}):a&&!d&&c.push({key:"unit",text:a,size:12,minSize:10,color:S,optional:!0});const b=Et(c,u-4,s);let C=(e-b.reduce((p,N)=>p+N.size*G,0))/2;return t.jsxDEV(mt,{width:e,height:e,children:t.jsxDEV("text",{textAnchor:"middle",children:b.map(p=>(C+=p.size*G,t.jsxDEV(ht,{x:e/2,y:C-p.size*.22,fill:p.color,fontSize:p.size,fontWeight:p.weight??400,$large:p.size>=24,children:p.text},p.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:129,columnNumber:13},this)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:125,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:124,columnNumber:5},this)}try{re.displayName="RingReadout",re.__docgenInfo={description:"",displayName:"RingReadout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},hole:{defaultValue:null,description:"",name:"hole",required:!0,type:{name:"number"}},active:{defaultValue:null,description:"",name:"active",required:!1,type:{name:"CompositionPart"}},total:{defaultValue:null,description:"",name:"total",required:!0,type:{name:"number"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},measure:{defaultValue:null,description:"",name:"measure",required:!0,type:{name:"(text: string, size?: number, weight?: number) => number"}}}}}catch{}function Vt(e){const[u,i]=V.useState();return V.useEffect(()=>{const r=e.current;if(!r||typeof CanvasRenderingContext2D>"u")return;const a=document.createElement("canvas").getContext("2d");if(!a)return;const o=getComputedStyle(r).fontFamily;i({context:a,family:o});let n=!0;return document.fonts.ready.then(()=>{n&&i({context:a,family:o})}),()=>{n=!1}},[e]),(r,a=12,o=400)=>{if(!u)return r.length*a*.6;const{context:n,family:s}=u;return n.font=`${o} ${a}px ${s}`,n.measureText(r).width}}const j=(e,u,i)=>Math.max(u,Math.min(i,e));function $t(e){return e>.3?"start":e<-.3?"end":"middle"}const ve={start:0,middle:.5,end:1},jt={start:-4,middle:0,end:4},ae=V.forwardRef((e,u)=>{const{className:i,data:r,headerSelect:a,periodLabel:o,cardRadius:n,accent:s,cardGlow:d,size:c="s"}=e;return t.jsxDEV(Ge,{ref:u,className:[ut.root,i].filter(Boolean).join(" "),size:c,title:c==="s"?(r==null?void 0:r.shortTitle)??(r==null?void 0:r.title):r==null?void 0:r.title,period:o??(r==null?void 0:r.period),headerSelect:a,cardRadius:n,accent:s,cardGlow:d,loadState:e.loadState,ring:!0,children:Qe(e)?t.jsxDEV(Ze,{loadState:e.loadState,onRetry:e.onRetry,children:t.jsxDEV(ee,{data:r,size:c,layout:e.layout,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:95,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:94,columnNumber:9},void 0):t.jsxDEV(St,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:103,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:80,columnNumber:5},void 0)});ae.displayName="DonutCard";function St({data:e,action:u,size:i="s",shareDigits:r=0,valueDigits:a,maxParts:o,layout:n}){var oe;const{compact:s,caps:d,smallList:c,max:b,chartSize:C,radius:p,thickness:N}=$e({size:i,layout:n,maxParts:o}),k=V.useMemo(()=>He(e.items,b,r),[e.items,r,b]),m=Ke(k,void 0,90),{active:f,pinnedKey:x}=m,A=k.reduce((l,w)=>l+w.value,0),R=V.useRef(null),v=Vt(R),Ae=({payload:l,midAngle:w,cx:M,cy:q})=>{const D=k.find(({key:U})=>U===(l==null?void 0:l.key));if(!D)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:134,columnNumber:23},this);const ue=(90-Number(w))*Math.PI/180,de=Math.sin(ue),Be=Math.cos(ue),L=$t(de),X=Number(M),B=Number(q),le=X+(p+7)*de,J=B-(p+10)*Be,F=W(D.share,r),ce=v(F),me=ce*ve[L],Fe=Ue[i]-32,I=s?Fe:C+12,he={onMouseEnter:()=>m.hover(D.key),onMouseLeave:m.leave,onClick:()=>m.toggle(D.key)},Ce=(f==null?void 0:f.key)===D.key,pe=D.share>=(s?4:3)&&t.jsxDEV(lt,{x:j(le,me-8,I-(ce-me)),y:J,textAnchor:L,dominantBaseline:"central",$hidden:Ce,...he,children:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:155,columnNumber:7},this);if(!Ce)return t.jsxDEV("g",{children:pe},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:166,columnNumber:25},this);const fe=v(F,12,600),ke=I-(s?40:0)-fe-22;let{name:y}=D;if(v(y)>ke){for(;y&&v(`${y}…`)>ke;)y=y.slice(0,-1);y=`${y.trimEnd()}…`}const z=v(y)+fe+22,$=24,xe=le-z*ve[L]+jt[L],ge=U=>s&&U+$>C-40?I-40:I;let E=j(J-$/2,0,C-$),P=j(xe,0,ge(E)-z);return Math.hypot(j(X,P,P+z)-X,j(B,E,E+$)-B)<p-N+2&&(E=J<B?0:C-$,P=j(xe,0,ge(E)-z)),t.jsxDEV("g",{children:[pe,t.jsxDEV(ct,{...he,children:[t.jsxDEV("rect",{x:P,y:E,width:z,height:$,rx:8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:197,columnNumber:11},this),t.jsxDEV("text",{x:P+8,y:E+16,children:[y,t.jsxDEV("tspan",{dx:6,fontWeight:600,children:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:200,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:198,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:196,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:194,columnNumber:7},this)},Me=!d&&!s?f:void 0,qe=!c&&t.jsxDEV(re,{size:C,hole:p-N,active:Me,total:A,unit:e.unit,digits:r,valueDigits:a,measure:v},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:211,columnNumber:5},this),K=t.jsxDEV(te,{parts:k,size:C,radius:p,thickness:N,spacing:c?3:4,selection:m,center:qe,label:d?Ae:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:223,columnNumber:5},this),Le=c?Math.max(0,...k.map(l=>v(W(l.share,r),14,600)))+2:void 0,O=((oe=e.unit)==null?void 0:oe.trim())==="%"?"%":"",se=()=>k.map(l=>{var D;const w=(f==null?void 0:f.key)===l.key,M=t.jsxDEV(ft,{$active:w,$compact:s,children:l.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:247,columnNumber:9},this),q=t.jsxDEV(kt,{$width:Le,children:W(l.share,r)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:252,columnNumber:9},this);return t.jsxDEV(pt,{type:"button",title:((D=l.members)==null?void 0:D.join(", "))??l.name,"aria-label":be(l,r,e.unit,a),"aria-pressed":x===l.key,$active:w,$sums:!s&&!d,$compact:s,...Ne(m,l.key),children:[t.jsxDEV(Je,{$color:f&&!w?Ee(l.color):l.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:268,columnNumber:11},this),s?t.jsxDEV(t.Fragment,{children:[q,M]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:272,columnNumber:13},this):t.jsxDEV(t.Fragment,{children:[M,q]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:277,columnNumber:13},this),!s&&!d&&t.jsxDEV(xt,{children:[Q(l.value,a),O]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:283,columnNumber:13},this)]},l.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:257,columnNumber:9},this)}),_=k.length>0;return t.jsxDEV(je,{ref:R,children:[!_&&t.jsxDEV(Oe,{role:"status",children:"Нет данных для отображения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:295,columnNumber:21},this),_&&!s&&t.jsxDEV(Re,{$gap:d?16:20,children:[K,t.jsxDEV(_e,{$top:d?Math.max(0,Math.min((C-k.length*20)/2,C-36-k.length*20)):void 0,$bottom:d?void 0:Math.max(0,k.length*22+72-C),children:se()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:299,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:297,columnNumber:9},this),_&&s&&d&&t.jsxDEV(t.Fragment,{children:[K,k.map(l=>t.jsxDEV(gt,{type:"button","aria-pressed":x===l.key,...Ne(m,l.key),children:be(l,r,e.unit,a)},l.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:323,columnNumber:13},this))]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:320,columnNumber:9},this),_&&c&&t.jsxDEV(t.Fragment,{children:[t.jsxDEV(ze,{children:[K,t.jsxDEV("div",{children:[t.jsxDEV(ye,{children:"Всего"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:339,columnNumber:15},this),t.jsxDEV(Ct,{children:[Q(A,a),O]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:340,columnNumber:15},this),e.unit&&!O&&t.jsxDEV(ye,{children:e.unit},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:344,columnNumber:45},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:338,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:336,columnNumber:11},this),t.jsxDEV(Pe,{children:se()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:347,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:335,columnNumber:9},this),_&&t.jsxDEV(Xe,{action:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:350,columnNumber:20},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:294,columnNumber:5},this)}try{ae.displayName="DonutCard",ae.__docgenInfo={description:"",displayName:"DonutCard",props:{}}}catch{}export{ae as D};
