import{b as n,r as w}from"./react-UEdzNlUe.js";import{dB as se,T as Ke,E as P,F as ue,dr as Ue,dL as Je,cW as Qe,y as Ze,S as en,dx as nn,dM as tn,dN as an,dw as rn,dO as on,dP as sn,dQ as un,dv as dn,dR as ln,dS as cn,dz as mn,dT as pn,dU as hn,dV as fn,dW as kn,dX as xn,dY as gn,dZ as Nn,d_ as bn,d$ as Dn,dF as Cn,e0 as vn,dy as yn}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{c as Y,e as wn,i as En}from"./chartCardState-BLe_Ylj-.js";import{v as Vn,j as ne}from"./utils-DLOB_mnJ.js";import{c as $n,v as _n,p as Se,e as H,a as jn,m as Re,f as G,C as Sn,b as Rn,u as Mn,d as zn,E as Pn,g as Ee,h as Ve,i as An,P as Ln,j as qn}from"./compositionChart-CJCSxpGG.js";import{s as N,c as te}from"./constants-C6GWE--G.js";import{q as l,A as Me}from"./styled-components-IKYyaUSI.js";import{S as Bn,P as Fn,j as $e}from"./recharts-DQPS5PjI.js";const ze={root:"donutCard_root"},ee={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}};function Pe({size:e="s",layout:s="caps",maxParts:o}){const i=e==="s",a=s==="caps",t=i&&!a,r=_n(o),m=i?ee.compactList:ee.wideList;return{compact:i,caps:a,smallList:t,max:t?Math.min(5,r):r,chartSize:t?80:$n,...a?ee.caps:m}}const Ae=l.div`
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
`,Wn=l(Bn)`
  transition: fill 160ms ease-out;
`,Tn=l.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?"transparent":P};
  cursor: pointer;
  pointer-events: all;
`,In=l.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${Je};
  }

  text {
    fill: ${Qe};
  }
`,On=l.svg`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,Yn=l.tspan`
  letter-spacing: ${({$large:e})=>e?"-0.02em":"normal"};
`,_e=l.div`
  ${se}
  ${H}
  letter-spacing: normal;
  color: ${P};
  font-weight: 400;
`,Gn=l.div`
  ${H}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,qe=l.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?N.x8:N.x10};
`,Be=l.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  justify-content: ${({$top:e})=>e===void 0?"center":"start"};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,Fe=l.div`
  display: flex;
  gap: ${N.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,We=l.div`
  margin-top: ${N.x3};
  width: calc(100% - ${N.x20});
  max-height: 100px;
  overflow: auto;
`,Xn=l.button`
  ${Se}
  display: flex;
  gap: ${({$compact:e})=>e?N.x3:N.x4};
  align-items: center;
  height: ${({$sums:e})=>e?"22px":"20px"};
  width: ${({$compact:e})=>e?"max-content":"100%"};
  max-width: 100%;
  padding: 0 ${N.x3};
  border-radius: ${te.xs};
  background: ${({$active:e})=>e?Ue:"transparent"};
  color: ${ue};
  ${se}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&Me`
        width: 10px;
        height: 10px;
        border-radius: ${te.xxs};
      `}
  }
`,Hn=l.span`
  ${H}
  flex: 1;
  color: ${({$active:e,$compact:s})=>s&&!e?P:ue};
  font-weight: ${({$active:e,$compact:s})=>e&&!s?600:400};
`,Kn=l.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&Me`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,Un=l.span`
  min-width: 30px;
  text-align: right;
  color: ${P};
`,Jn=l.button`
  ${Se}
  ${se}
  ${H}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${N.x20});
  padding: 3px ${N.x3};
  border-radius: ${te.xxs};
  background: ${Ke};

  &:not(:focus-visible) {
    ${Vn}
  }
`,Qn=l(Le)`
  display: grid;
  place-items: center;
`,Zn=l(Y)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,et=l.div`
  flex: 1;
  min-width: 0;
`,nt=l(wn)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,tt=l.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`;function ie({data:e,size:s,layout:o,maxParts:i}){const{compact:a,caps:t,smallList:r,max:m,chartSize:p,radius:k,thickness:b}=Pe({size:s,layout:o,maxParts:i}),E=(e?jn(e.items,m):m)||m,f=n.jsxDEV(Qn,{$size:p,"data-chart-placeholder":"ring",children:[n.jsxDEV(Zn,{$hole:(1-b/k)*100,width:k*2,height:k*2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:64,columnNumber:7},this),!r&&n.jsxDEV(nt,{"data-chart-placeholder":"ring-total",children:n.jsxDEV(Y,{width:N.x32,height:N.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:71,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:70,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:63,columnNumber:5},this),x=Array.from({length:E},(g,c)=>n.jsxDEV(tt,{$size:t||a?20:22,children:n.jsxDEV(Y,{width:c%2===0?"85%":"70%",height:N.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:78,columnNumber:7},this)},c,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:77,columnNumber:5},this));let h=f;return r?h=n.jsxDEV(n.Fragment,{children:[n.jsxDEV(Fe,{children:[f,n.jsxDEV(et,{"data-chart-placeholder":"total",children:n.jsxDEV(Y,{width:"74%",height:N.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:92,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:91,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:89,columnNumber:9},this),n.jsxDEV(We,{"data-chart-placeholder":"legend",children:x},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:95,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:88,columnNumber:7},this):a||(h=n.jsxDEV(qe,{$gap:t?16:20,children:[f,n.jsxDEV(Be,{"data-chart-placeholder":"legend",children:x},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:104,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:102,columnNumber:7},this)),n.jsxDEV(Ae,{children:h},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:109,columnNumber:10},this)}try{ie.displayName="DonutCardSkeleton",ie.__docgenInfo={description:"",displayName:"DonutCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},layout:{defaultValue:{value:"'caps'"},description:"caps — проценты у дуг. list — список с долями.",name:"layout",required:!1,type:{name:"enum",value:[{value:'"list"'},{value:'"caps"'}]}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const it={top:0,right:0,bottom:0,left:0};function ae({parts:e,size:s,radius:o,thickness:i,spacing:a,selection:t,center:r,label:m}){const[p,k]=w.useState(!1),b=o-i,d=e.length>1?a*180/((o-i/2)*Math.PI):0,E=w.useMemo(()=>{const h=360-e.length*d;return e.map(({key:g,fraction:c})=>({key:g,value:c*h+d}))},[d,e]),f=h=>{const g=e.find(({key:V})=>{var R;return V===((R=h.payload)==null?void 0:R.key)});if(!g)return n.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:53,columnNumber:23},this);const c=t.active&&t.active.key!==g.key;return n.jsxDEV(Wn,{cx:h.cx,cy:h.cy,innerRadius:h.innerRadius,outerRadius:h.outerRadius,startAngle:h.startAngle,endAngle:h.endAngle,cornerRadius:i/2,fill:c?Re(g.color):g.color,stroke:"none",pointerEvents:"none"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:56,columnNumber:7},this)},x={cx:s/2,cy:s/2,innerRadius:b,outerRadius:o};return n.jsxDEV(Le,{$size:s,children:[n.jsxDEV(Fn,{width:s,height:s,margin:it,accessibilityLayer:!1,"aria-hidden":"true",children:[n.jsxDEV($e,{...x,data:e,dataKey:"fraction",startAngle:90-d/2,endAngle:-270-d/2,paddingAngle:d,label:m??!1,labelLine:!1,rootTabIndex:-1,shape:f,isAnimationActive:p?!1:"auto",animationDuration:700,onAnimationEnd:()=>k(!0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:86,columnNumber:9},this),n.jsxDEV($e,{...x,innerRadius:b-3,outerRadius:o+3,data:E,dataKey:"value",startAngle:90,endAngle:-270,fill:"transparent",stroke:"none",rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(h,g)=>{const c=e[g];c&&t.hover(c.key)},onMouseLeave:t.leave,onClick:(h,g)=>{const c=e[g];c&&t.toggle(c.key)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:102,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:79,columnNumber:7},this),r]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:78,columnNumber:5},this)}try{ae.displayName="Ring",ae.__docgenInfo={description:"",displayName:"Ring",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},radius:{defaultValue:null,description:"",name:"radius",required:!0,type:{name:"number"}},thickness:{defaultValue:null,description:"",name:"thickness",required:!0,type:{name:"number"}},spacing:{defaultValue:null,description:"",name:"spacing",required:!0,type:{name:"number"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},center:{defaultValue:null,description:"",name:"center",required:!1,type:{name:"ReactNode"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"(props: PieLabelRenderProps) => ReactElement<SVGElement, string | JSXElementConstructor<any>>"}}}}}catch{}const X=1.18;function at(e,s,o){const i=e.map(a=>({...a}));for(let a=0;a<80;a+=1){let t=-i.reduce((p,k)=>p+k.size*X,0)/2;const r=i.find(p=>{const k=t+p.size*X,b=Math.max(Math.abs(t),Math.abs(k));t=k;const d=2*Math.sqrt(Math.max(0,s**2-b**2));return o(p.text,p.size,p.weight)>d});if(!r)break;const m=[...i].reverse().find(p=>p.optional);if(r.size>r.minSize)r.size-=1;else if(m&&m!==r)i.splice(i.indexOf(m),1);else if(r.ellipsis&&r.text.length>3)r.text=`${r.text.slice(0,-2).trimEnd()}…`;else if(r.optional)i.splice(i.indexOf(r),1);else break}return i}function re({size:e,hole:s,active:o,total:i,unit:a,digits:t,measure:r}){const m=(a==null?void 0:a.trim())==="%"?"%":"",p=[{key:"caption",text:(o==null?void 0:o.name)??"Всего",size:12,minSize:10,color:P,ellipsis:!!o,optional:!o},{key:"total",text:`${ne((o==null?void 0:o.value)??i)}${m}`,size:32,minSize:14,color:ue}];o?p.push({key:"share",text:G(o.share,t),size:12,minSize:10,color:Ze,weight:600,optional:!0}):a&&!m&&p.push({key:"unit",text:a,size:12,minSize:10,color:P,optional:!0});const k=at(p,s-4,r);let b=(e-k.reduce((d,E)=>d+E.size*X,0))/2;return n.jsxDEV(On,{width:e,height:e,children:n.jsxDEV("text",{textAnchor:"middle",children:k.map(d=>(b+=d.size*X,n.jsxDEV(Yn,{x:e/2,y:b-d.size*.22,fill:d.color,fontSize:d.size,fontWeight:d.weight??400,$large:d.size>=24,children:d.text},d.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/RingReadout.tsx",lineNumber:124,columnNumber:13},this)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/RingReadout.tsx",lineNumber:120,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/RingReadout.tsx",lineNumber:119,columnNumber:5},this)}try{re.displayName="RingReadout",re.__docgenInfo={description:"",displayName:"RingReadout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},hole:{defaultValue:null,description:"",name:"hole",required:!0,type:{name:"number"}},active:{defaultValue:null,description:"",name:"active",required:!1,type:{name:"CompositionPart"}},total:{defaultValue:null,description:"",name:"total",required:!0,type:{name:"number"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},measure:{defaultValue:null,description:"",name:"measure",required:!0,type:{name:"(text: string, size?: number, weight?: number) => number"}}}}}catch{}function rt(e){const[s,o]=w.useState();return w.useEffect(()=>{const i=e.current;if(!i||typeof CanvasRenderingContext2D>"u")return;const a=document.createElement("canvas").getContext("2d");if(!a)return;const t=getComputedStyle(i).fontFamily;o({context:a,family:t});let r=!0;return document.fonts.ready.then(()=>{r&&o({context:a,family:t})}),()=>{r=!1}},[e]),(i,a=12,t=400)=>{if(!s)return i.length*a*.6;const{context:r,family:m}=s;return r.font=`${t} ${a}px ${m}`,r.measureText(i).width}}const ot=[en,nn,tn,an,rn,on,sn,un,dn,ln,cn,mn,pn,hn,fn,kn,xn,gn,Nn,bn,Dn,Cn,vn,yn],z=(e,s,o)=>Math.max(s,Math.min(o,e));function st(e){return e>.3?"start":e<-.3?"end":"middle"}const je={start:0,middle:.5,end:1},ut={start:-4,middle:0,end:4},oe=w.forwardRef((e,s)=>{if(En(e)){const{className:o,data:i,headerSelect:a,periodLabel:t,size:r="s",cardRadius:m,accent:p,cardGlow:k,loadState:b,onRetry:d}=e;return n.jsxDEV(Sn,{className:[ze.root,o].filter(Boolean).join(" "),size:r,cardRadius:m,accent:p,cardGlow:k,ring:!0,hasPeriod:!!(a||(t??(i==null?void 0:i.period))),loadState:b,onRetry:d,ref:s,children:n.jsxDEV(ie,{data:i,size:r,layout:e.layout,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:148,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:136,columnNumber:7},void 0)}return n.jsxDEV(dt,{...e,ref:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:158,columnNumber:10},void 0)});oe.displayName="DonutCard";const dt=w.forwardRef(({data:e,periodLabel:s,headerSelect:o,action:i,size:a="s",digits:t=0,maxParts:r,layout:m,cardRadius:p,accent:k,cardGlow:b,className:d},E)=>{var pe;const{compact:f,caps:x,smallList:h,max:g,chartSize:c,radius:V,thickness:R}=Pe({size:a,layout:m,maxParts:r}),D=w.useMemo(()=>Rn(e.items,ot,g,t),[e.items,t,g]),$=Mn(D,void 0,90),{active:y,pinnedKey:de}=$,le=D.reduce((u,j)=>u+j.value,0),Te=f?e.shortTitle??e.title:e.title,ce=w.useRef(null),_=rt(ce),Ie=({payload:u,midAngle:j,cx:B,cy:F})=>{const C=D.find(({key:Z})=>Z===(u==null?void 0:u.key));if(!C)return n.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:196,columnNumber:25},void 0);const he=(90-Number(j))*Math.PI/180,fe=Math.sin(he),Xe=Math.cos(he),W=st(fe),J=Number(B),T=Number(F),ke=J+(V+7)*fe,Q=T-(V+10)*Xe,I=G(C.share,t),xe=_(I),ge=xe*je[W],He=qn[a]-32,O=f?He:c+12,Ne={onMouseEnter:()=>$.hover(C.key),onMouseLeave:$.leave,onClick:()=>$.toggle(C.key)},be=(y==null?void 0:y.key)===C.key,De=C.share>=(f?4:3)&&n.jsxDEV(Tn,{x:z(ke,ge-8,O-(xe-ge)),y:Q,textAnchor:W,dominantBaseline:"central",$hidden:be,...Ne,children:I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:217,columnNumber:9},void 0);if(!be)return n.jsxDEV("g",{children:De},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:228,columnNumber:27},void 0);const Ce=_(I,12,600),ve=O-(f?40:0)-Ce-22;let{name:v}=C;if(_(v)>ve){for(;v&&_(`${v}…`)>ve;)v=v.slice(0,-1);v=`${v.trimEnd()}…`}const L=_(v)+Ce+22,M=24,ye=ke-L*je[W]+ut[W],we=Z=>f&&Z+M>c-40?O-40:O;let S=z(Q-M/2,0,c-M),q=z(ye,0,we(S)-L);return Math.hypot(z(J,q,q+L)-J,z(T,S,S+M)-T)<V-R+2&&(S=Q<T?0:c-M,q=z(ye,0,we(S)-L)),n.jsxDEV("g",{children:[De,n.jsxDEV(In,{...Ne,children:[n.jsxDEV("rect",{x:q,y:S,width:L,height:M,rx:8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:259,columnNumber:13},void 0),n.jsxDEV("text",{x:q+8,y:S+16,children:[v,n.jsxDEV("tspan",{dx:6,fontWeight:600,children:I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:262,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:260,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:258,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:256,columnNumber:9},void 0)},Oe=!x&&!f?y:void 0,Ye=!h&&n.jsxDEV(re,{size:c,hole:V-R,active:Oe,total:le,unit:e.unit,digits:t,measure:_},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:273,columnNumber:7},void 0),K=n.jsxDEV(ae,{parts:D,size:c,radius:V,thickness:R,spacing:h?3:4,selection:$,center:Ye,label:x?Ie:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:284,columnNumber:7},void 0),Ge=h?Math.max(0,...D.map(u=>_(G(u.share,t),14,600)))+2:void 0,U=((pe=e.unit)==null?void 0:pe.trim())==="%"?"%":"",me=()=>D.map(u=>{var C;const j=(y==null?void 0:y.key)===u.key,B=n.jsxDEV(Hn,{$active:j,$compact:f,children:u.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:308,columnNumber:11},void 0),F=n.jsxDEV(Kn,{$width:Ge,children:G(u.share,t)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:313,columnNumber:11},void 0);return n.jsxDEV(Xn,{type:"button",title:((C=u.members)==null?void 0:C.join(", "))??u.name,"aria-label":Ee(u,t,e.unit),"aria-pressed":de===u.key,$active:j,$sums:!f&&!x,$compact:f,...Ve($,u.key),children:[n.jsxDEV(Ln,{$color:y&&!j?Re(u.color):u.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:329,columnNumber:13},void 0),f?n.jsxDEV(n.Fragment,{children:[F,B]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:335,columnNumber:15},void 0):n.jsxDEV(n.Fragment,{children:[B,F]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:340,columnNumber:15},void 0),!f&&!x&&n.jsxDEV(Un,{children:[ne(u.value),U]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:346,columnNumber:15},void 0)]},u.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:318,columnNumber:11},void 0)}),A=D.length>0;return n.jsxDEV(zn,{ref:E,className:[ze.root,d].filter(Boolean).join(" "),size:a,cardRadius:p,accent:k,cardGlow:b,title:Te,period:s??e.period,headerSelect:o,ring:!0,children:n.jsxDEV(Ae,{ref:ce,children:[!A&&n.jsxDEV(Pn,{role:"status",children:"Нет данных для отображения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:370,columnNumber:25},void 0),A&&!f&&n.jsxDEV(qe,{$gap:x?16:20,children:[K,n.jsxDEV(Be,{$top:x?Math.max(0,Math.min((c-D.length*20)/2,c-36-D.length*20)):void 0,$bottom:x?void 0:Math.max(0,D.length*22+72-c),children:me()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:374,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:372,columnNumber:13},void 0),A&&f&&x&&n.jsxDEV(n.Fragment,{children:[K,D.map(u=>n.jsxDEV(Jn,{type:"button","aria-pressed":de===u.key,...Ve($,u.key),children:Ee(u,t,e.unit)},u.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:400,columnNumber:17},void 0))]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:397,columnNumber:13},void 0),A&&h&&n.jsxDEV(n.Fragment,{children:[n.jsxDEV(Fe,{children:[K,n.jsxDEV("div",{children:[n.jsxDEV(_e,{children:"Всего"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:416,columnNumber:19},void 0),n.jsxDEV(Gn,{children:[ne(le),U]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:417,columnNumber:19},void 0),e.unit&&!U&&n.jsxDEV(_e,{children:e.unit},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:421,columnNumber:49},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:415,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:413,columnNumber:15},void 0),n.jsxDEV(We,{children:me()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:424,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:412,columnNumber:13},void 0),A&&n.jsxDEV(An,{action:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:427,columnNumber:24},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:369,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:357,columnNumber:7},void 0)});try{oe.displayName="DonutCard",oe.__docgenInfo={description:"",displayName:"DonutCard",props:{}}}catch{}export{oe as D};
