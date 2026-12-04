import{b as t,r as V}from"./react-UEdzNlUe.js";import{c as Ie,v as We,p as we,e as K,a as Te,m as Ee,f as W,C as He,b as Ke,u as Oe,E as Xe,d as be,g as Ne,h as Ge,P as Je,i as Ue}from"./compositionChart-CUm8AJbE.js";import{b as T,d as Ye,i as Qe,C as Ze}from"./chartCardState-D_uhvw8t.js";import{b as Q}from"./chartUtils-DSf3bq4H.js";import{s as g,c as Z}from"./constants-Cmpxmn6w.js";import{dy as ie,G as et,E as S,F as ne,dd as tt,dN as rt,cJ as at,y as it}from"./@sddsjs/sdds_finai-InENm507.js";import{v as nt}from"./utils-CB21QyCd.js";import{q as m,A as Ve}from"./styled-components-CxzYahXk.js";import{n as st,P as ot,o as De}from"./recharts-l9JGuUYh.js";const ut={root:"donutCard_root"},Y={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}};function $e({size:e="s",layout:u="caps",maxParts:n}){const r=e==="s",a=u==="caps",o=r&&!a,s=We(n),i=r?Y.compactList:Y.wideList;return{compact:r,caps:a,smallList:o,max:o?Math.min(5,s):s,chartSize:o?80:Ie,...a?Y.caps:i}}const je=m.div`
  position: relative;
  height: 186px;
  font-variant-numeric: tabular-nums;
`,Se=m.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,dt=m(st)`
  transition: fill 160ms ease-out;
`,lt=m.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?"transparent":S};
  cursor: pointer;
  pointer-events: all;
`,ct=m.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${rt};
  }

  text {
    fill: ${at};
  }
`,mt=m.svg`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,ht=m.tspan`
  letter-spacing: ${({$large:e})=>e?"-0.02em":"normal"};
`,ye=m.div`
  ${ie}
  ${K}
  letter-spacing: normal;
  color: ${S};
  font-weight: 400;
`,Ct=m.div`
  ${K}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,Re=m.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?g.x8:g.x10};
`,_e=m.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  justify-content: ${({$top:e})=>e===void 0?"center":"start"};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,ze=m.div`
  display: flex;
  gap: ${g.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Pe=m.div`
  margin-top: ${g.x3};
  width: calc(100% - ${g.x20});
  max-height: 100px;
  overflow: auto;
`,pt=m.button`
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
`,ft=m.span`
  ${K}
  flex: 1;
  color: ${({$active:e,$compact:u})=>u&&!e?S:ne};
  font-weight: ${({$active:e,$compact:u})=>e&&!u?600:400};
`,kt=m.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&Ve`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,xt=m.span`
  min-width: 30px;
  text-align: right;
  color: ${S};
`,gt=m.button`
  ${we}
  ${ie}
  ${K}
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
`,bt=m(Se)`
  display: grid;
  place-items: center;
`,Nt=m(T)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,Dt=m.div`
  flex: 1;
  min-width: 0;
`,yt=m(Ye)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,vt=m.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`;function ee({data:e,size:u,layout:n,maxParts:r}){const{compact:a,caps:o,smallList:s,max:i,chartSize:l,radius:f,thickness:b}=$e({size:u,layout:n,maxParts:r}),C=(e?Te(e.items,i):i)||i,N=t.jsxDEV(bt,{$size:l,"data-chart-placeholder":"ring",children:[t.jsxDEV(Nt,{$hole:(1-b/f)*100,width:f*2,height:f*2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:64,columnNumber:7},this),!s&&t.jsxDEV(yt,{"data-chart-placeholder":"ring-total",children:t.jsxDEV(T,{width:g.x32,height:g.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:71,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:70,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:63,columnNumber:5},this),k=Array.from({length:C},(p,x)=>t.jsxDEV(vt,{$size:o||a?20:22,children:t.jsxDEV(T,{width:x%2===0?"85%":"70%",height:g.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:78,columnNumber:7},this)},x,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:77,columnNumber:5},this));let c=N;return s?c=t.jsxDEV(t.Fragment,{children:[t.jsxDEV(ze,{children:[N,t.jsxDEV(Dt,{"data-chart-placeholder":"total",children:t.jsxDEV(T,{width:"74%",height:g.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:92,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:91,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:89,columnNumber:9},this),t.jsxDEV(Pe,{"data-chart-placeholder":"legend",children:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:95,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:88,columnNumber:7},this):a||(c=t.jsxDEV(Re,{$gap:o?16:20,children:[N,t.jsxDEV(_e,{"data-chart-placeholder":"legend",children:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:104,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:102,columnNumber:7},this)),t.jsxDEV(je,{children:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/DonutCardSkeleton.tsx",lineNumber:109,columnNumber:10},this)}try{ee.displayName="DonutCardSkeleton",ee.__docgenInfo={description:"",displayName:"DonutCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},layout:{defaultValue:{value:"'caps'"},description:"caps — проценты у дуг. list — список с долями.",name:"layout",required:!1,type:{name:"enum",value:[{value:'"list"'},{value:'"caps"'}]}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const wt={top:0,right:0,bottom:0,left:0};function te({parts:e,size:u,radius:n,thickness:r,spacing:a,selection:o,center:s,label:i}){const[l,f]=V.useState(!1),b=n-r,h=e.length>1?a*180/((n-r/2)*Math.PI):0,C=V.useMemo(()=>{const c=360-e.length*h;return e.map(({key:p,fraction:x})=>({key:p,value:x*c+h}))},[h,e]),N=c=>{const p=e.find(({key:A})=>{var R;return A===((R=c.payload)==null?void 0:R.key)});if(!p)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:53,columnNumber:23},this);const x=o.active&&o.active.key!==p.key;return t.jsxDEV(dt,{cx:c.cx,cy:c.cy,innerRadius:c.innerRadius,outerRadius:c.outerRadius,startAngle:c.startAngle,endAngle:c.endAngle,cornerRadius:r/2,fill:x?Ee(p.color):p.color,stroke:"none",pointerEvents:"none"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:56,columnNumber:7},this)},k={cx:u/2,cy:u/2,innerRadius:b,outerRadius:n};return t.jsxDEV(Se,{$size:u,children:[t.jsxDEV(ot,{width:u,height:u,margin:wt,accessibilityLayer:!1,"aria-hidden":"true",children:[t.jsxDEV(De,{...k,data:e,dataKey:"fraction",startAngle:90-h/2,endAngle:-270-h/2,paddingAngle:h,label:i??!1,labelLine:!1,rootTabIndex:-1,shape:N,isAnimationActive:l?!1:"auto",animationDuration:700,onAnimationEnd:()=>f(!0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:86,columnNumber:9},this),t.jsxDEV(De,{...k,innerRadius:b-3,outerRadius:n+3,data:C,dataKey:"value",startAngle:90,endAngle:-270,fill:"transparent",stroke:"none",rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(c,p)=>{const x=e[p];x&&o.hover(x.key)},onMouseLeave:o.leave,onClick:(c,p)=>{const x=e[p];x&&o.toggle(x.key)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:102,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:79,columnNumber:7},this),s]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/Ring.tsx",lineNumber:78,columnNumber:5},this)}try{te.displayName="Ring",te.__docgenInfo={description:"",displayName:"Ring",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},radius:{defaultValue:null,description:"",name:"radius",required:!0,type:{name:"number"}},thickness:{defaultValue:null,description:"",name:"thickness",required:!0,type:{name:"number"}},spacing:{defaultValue:null,description:"",name:"spacing",required:!0,type:{name:"number"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},center:{defaultValue:null,description:"",name:"center",required:!1,type:{name:"ReactNode"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"(props: PieLabelRenderProps) => ReactElement<SVGElement, string | JSXElementConstructor<any>>"}}}}}catch{}const H=1.18;function Et(e,u,n){const r=e.map(a=>({...a}));for(let a=0;a<80;a+=1){let o=-r.reduce((l,f)=>l+f.size*H,0)/2;const s=r.find(l=>{const f=o+l.size*H,b=Math.max(Math.abs(o),Math.abs(f));o=f;const h=2*Math.sqrt(Math.max(0,u**2-b**2));return n(l.text,l.size,l.weight)>h});if(!s)break;const i=[...r].reverse().find(l=>l.optional);if(s.size>s.minSize)s.size-=1;else if(i&&i!==s)r.splice(r.indexOf(i),1);else if(s.ellipsis&&s.text.length>3)s.text=`${s.text.slice(0,-2).trimEnd()}…`;else if(s.optional)r.splice(r.indexOf(s),1);else break}return r}function re({size:e,hole:u,active:n,total:r,unit:a,digits:o,valueDigits:s,measure:i}){const l=(a==null?void 0:a.trim())==="%"?"%":"",f=[{key:"caption",text:(n==null?void 0:n.name)??"Всего",size:12,minSize:10,color:S,ellipsis:!!n,optional:!n},{key:"total",text:`${Q((n==null?void 0:n.value)??r,s)}${l}`,size:32,minSize:14,color:ne}];n?f.push({key:"share",text:W(n.share,o),size:12,minSize:10,color:it,weight:600,optional:!0}):a&&!l&&f.push({key:"unit",text:a,size:12,minSize:10,color:S,optional:!0});const b=Et(f,u-4,i);let h=(e-b.reduce((C,N)=>C+N.size*H,0))/2;return t.jsxDEV(mt,{width:e,height:e,children:t.jsxDEV("text",{textAnchor:"middle",children:b.map(C=>(h+=C.size*H,t.jsxDEV(ht,{x:e/2,y:h-C.size*.22,fill:C.color,fontSize:C.size,fontWeight:C.weight??400,$large:C.size>=24,children:C.text},C.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:129,columnNumber:13},this)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:125,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/ui/RingReadout.tsx",lineNumber:124,columnNumber:5},this)}try{re.displayName="RingReadout",re.__docgenInfo={description:"",displayName:"RingReadout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},hole:{defaultValue:null,description:"",name:"hole",required:!0,type:{name:"number"}},active:{defaultValue:null,description:"",name:"active",required:!1,type:{name:"CompositionPart"}},total:{defaultValue:null,description:"",name:"total",required:!0,type:{name:"number"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},measure:{defaultValue:null,description:"",name:"measure",required:!0,type:{name:"(text: string, size?: number, weight?: number) => number"}}}}}catch{}function Vt(e){const[u,n]=V.useState();return V.useEffect(()=>{const r=e.current;if(!r||typeof CanvasRenderingContext2D>"u")return;const a=document.createElement("canvas").getContext("2d");if(!a)return;const o=getComputedStyle(r).fontFamily;n({context:a,family:o});let s=!0;return document.fonts.ready.then(()=>{s&&n({context:a,family:o})}),()=>{s=!1}},[e]),(r,a=12,o=400)=>{if(!u)return r.length*a*.6;const{context:s,family:i}=u;return s.font=`${o} ${a}px ${i}`,s.measureText(r).width}}const j=(e,u,n)=>Math.max(u,Math.min(n,e));function $t(e){return e>.3?"start":e<-.3?"end":"middle"}const ve={start:0,middle:.5,end:1},jt={start:-4,middle:0,end:4},ae=V.forwardRef((e,u)=>{const{className:n,data:r,headerSelect:a,periodLabel:o,accent:s,size:i="s"}=e;return t.jsxDEV(He,{ref:u,className:[ut.root,n].filter(Boolean).join(" "),size:i,title:i==="s"?(r==null?void 0:r.shortTitle)??(r==null?void 0:r.title):r==null?void 0:r.title,period:o??(r==null?void 0:r.period),headerSelect:a,accent:s,loadState:e.loadState,ring:!0,children:Qe(e)?t.jsxDEV(Ze,{loadState:e.loadState,onRetry:e.onRetry,children:t.jsxDEV(ee,{data:r,size:i,layout:e.layout,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:91,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:90,columnNumber:9},void 0):t.jsxDEV(St,{...e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:99,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:78,columnNumber:5},void 0)});ae.displayName="DonutCard";function St({data:e,action:u,size:n="s",shareDigits:r=0,valueDigits:a,maxParts:o,layout:s}){var oe;const{compact:i,caps:l,smallList:f,max:b,chartSize:h,radius:C,thickness:N}=$e({size:n,layout:s,maxParts:o}),k=V.useMemo(()=>Ke(e.items,b,r),[e.items,r,b]),c=Oe(k,void 0,90),{active:p,pinnedKey:x}=c,A=k.reduce((d,w)=>d+w.value,0),R=V.useRef(null),v=Vt(R),Ae=({payload:d,midAngle:w,cx:M,cy:q})=>{const D=k.find(({key:U})=>U===(d==null?void 0:d.key));if(!D)return t.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:130,columnNumber:23},this);const ue=(90-Number(w))*Math.PI/180,de=Math.sin(ue),Be=Math.cos(ue),L=$t(de),G=Number(M),B=Number(q),le=G+(C+7)*de,J=B-(C+10)*Be,F=W(D.share,r),ce=v(F),me=ce*ve[L],Fe=Ue[n]-32,I=i?Fe:h+12,he={onMouseEnter:()=>c.hover(D.key),onMouseLeave:c.leave,onClick:()=>c.toggle(D.key)},Ce=(p==null?void 0:p.key)===D.key,pe=D.share>=(i?4:3)&&t.jsxDEV(lt,{x:j(le,me-8,I-(ce-me)),y:J,textAnchor:L,dominantBaseline:"central",$hidden:Ce,...he,children:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:151,columnNumber:7},this);if(!Ce)return t.jsxDEV("g",{children:pe},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:162,columnNumber:25},this);const fe=v(F,12,600),ke=I-(i?40:0)-fe-22;let{name:y}=D;if(v(y)>ke){for(;y&&v(`${y}…`)>ke;)y=y.slice(0,-1);y=`${y.trimEnd()}…`}const z=v(y)+fe+22,$=24,xe=le-z*ve[L]+jt[L],ge=U=>i&&U+$>h-40?I-40:I;let E=j(J-$/2,0,h-$),P=j(xe,0,ge(E)-z);return Math.hypot(j(G,P,P+z)-G,j(B,E,E+$)-B)<C-N+2&&(E=J<B?0:h-$,P=j(xe,0,ge(E)-z)),t.jsxDEV("g",{children:[pe,t.jsxDEV(ct,{...he,children:[t.jsxDEV("rect",{x:P,y:E,width:z,height:$,rx:8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:193,columnNumber:11},this),t.jsxDEV("text",{x:P+8,y:E+16,children:[y,t.jsxDEV("tspan",{dx:6,fontWeight:600,children:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:196,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:194,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:192,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:190,columnNumber:7},this)},Me=!l&&!i?p:void 0,qe=!f&&t.jsxDEV(re,{size:h,hole:C-N,active:Me,total:A,unit:e.unit,digits:r,valueDigits:a,measure:v},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:207,columnNumber:5},this),O=t.jsxDEV(te,{parts:k,size:h,radius:C,thickness:N,spacing:f?3:4,selection:c,center:qe,label:l?Ae:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:219,columnNumber:5},this),Le=f?Math.max(0,...k.map(d=>v(W(d.share,r),14,600)))+2:void 0,X=((oe=e.unit)==null?void 0:oe.trim())==="%"?"%":"",se=()=>k.map(d=>{var D;const w=(p==null?void 0:p.key)===d.key,M=t.jsxDEV(ft,{$active:w,$compact:i,children:d.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:243,columnNumber:9},this),q=t.jsxDEV(kt,{$width:Le,children:W(d.share,r)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:248,columnNumber:9},this);return t.jsxDEV(pt,{type:"button",title:((D=d.members)==null?void 0:D.join(", "))??d.name,"aria-label":be(d,r,e.unit,a),"aria-pressed":x===d.key,$active:w,$sums:!i&&!l,$compact:i,...Ne(c,d.key),children:[t.jsxDEV(Je,{$color:p&&!w?Ee(d.color):d.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:264,columnNumber:11},this),i?t.jsxDEV(t.Fragment,{children:[q,M]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:268,columnNumber:13},this):t.jsxDEV(t.Fragment,{children:[M,q]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:273,columnNumber:13},this),!i&&!l&&t.jsxDEV(xt,{children:[Q(d.value,a),X]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:279,columnNumber:13},this)]},d.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:253,columnNumber:9},this)}),_=k.length>0;return t.jsxDEV(je,{ref:R,children:[!_&&t.jsxDEV(Xe,{role:"status",children:"Нет данных для отображения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:291,columnNumber:21},this),_&&!i&&t.jsxDEV(Re,{$gap:l?16:20,children:[O,t.jsxDEV(_e,{$top:l?Math.max(0,Math.min((h-k.length*20)/2,h-36-k.length*20)):void 0,$bottom:l?void 0:Math.max(0,k.length*22+72-h),children:se()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:295,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:293,columnNumber:9},this),_&&i&&l&&t.jsxDEV(t.Fragment,{children:[O,k.map(d=>t.jsxDEV(gt,{type:"button","aria-pressed":x===d.key,...Ne(c,d.key),children:be(d,r,e.unit,a)},d.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:319,columnNumber:13},this))]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:316,columnNumber:9},this),_&&f&&t.jsxDEV(t.Fragment,{children:[t.jsxDEV(ze,{children:[O,t.jsxDEV("div",{children:[t.jsxDEV(ye,{children:"Всего"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:335,columnNumber:15},this),t.jsxDEV(Ct,{children:[Q(A,a),X]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:336,columnNumber:15},this),e.unit&&!X&&t.jsxDEV(ye,{children:e.unit},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:340,columnNumber:45},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:334,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:332,columnNumber:11},this),t.jsxDEV(Pe,{children:se()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:343,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:331,columnNumber:9},this),_&&t.jsxDEV(Ge,{action:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:346,columnNumber:20},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/DonutCard/DonutCard.tsx",lineNumber:290,columnNumber:5},this)}try{ae.displayName="DonutCard",ae.__docgenInfo={description:"",displayName:"DonutCard",props:{}}}catch{}export{ae as D};
