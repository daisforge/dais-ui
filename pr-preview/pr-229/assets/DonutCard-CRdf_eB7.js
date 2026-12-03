import{b as n,r as $}from"./react-UEdzNlUe.js";import{dB as ue,T as Ue,E as P,F as de,dr as Je,dL as Qe,cW as Ze,y as en,S as nn,dx as tn,dM as an,dN as rn,dw as on,dO as sn,dP as un,dQ as dn,dv as ln,dR as cn,dS as mn,dz as pn,dT as hn,dU as fn,dV as kn,dW as xn,dX as gn,dY as Nn,dZ as bn,d_ as Dn,d$ as Cn,dF as yn,e0 as vn,dy as wn}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{c as Y,e as En,i as Vn}from"./chartCardState-CqQE0H5C.js";import{v as $n,j as te}from"./utils-DxN9DEGO.js";import{c as _n,v as jn,p as Re,e as H,a as Sn,m as Me,f as G,C as Rn,b as Mn,u as zn,d as Pn,E as An,g as Ve,h as $e,i as qn,P as Ln,j as Bn}from"./compositionChart-DJ4KlL9Y.js";import{s as N,c as ie}from"./constants-C6GWE--G.js";import{q as l,A as ze}from"./styled-components-IKYyaUSI.js";import{S as Fn,P as Wn,j as _e}from"./recharts-DQPS5PjI.js";const Pe={root:"donutCard_root"},ne={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}};function Ae({size:e="s",layout:s="caps",maxParts:o}){const a=e==="s",r=s==="caps",i=a&&!r,t=jn(o),c=a?ne.compactList:ne.wideList;return{compact:a,caps:r,smallList:i,max:i?Math.min(5,t):t,chartSize:i?80:_n,...r?ne.caps:c}}const qe=l.div`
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
`,Tn=l(Fn)`
  transition: fill 160ms ease-out;
`,In=l.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?"transparent":P};
  cursor: pointer;
  pointer-events: all;
`,On=l.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${Qe};
  }

  text {
    fill: ${Ze};
  }
`,Yn=l.svg`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,Gn=l.tspan`
  letter-spacing: ${({$large:e})=>e?"-0.02em":"normal"};
`,je=l.div`
  ${ue}
  ${H}
  letter-spacing: normal;
  color: ${P};
  font-weight: 400;
`,Xn=l.div`
  ${H}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,Be=l.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?N.x8:N.x10};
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
  gap: ${N.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Te=l.div`
  margin-top: ${N.x3};
  width: calc(100% - ${N.x20});
  max-height: 100px;
  overflow: auto;
`,Hn=l.button`
  ${Re}
  display: flex;
  gap: ${({$compact:e})=>e?N.x3:N.x4};
  align-items: center;
  height: ${({$sums:e})=>e?"22px":"20px"};
  width: ${({$compact:e})=>e?"max-content":"100%"};
  max-width: 100%;
  padding: 0 ${N.x3};
  border-radius: ${ie.xs};
  background: ${({$active:e})=>e?Je:"transparent"};
  color: ${de};
  ${ue}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&ze`
        width: 10px;
        height: 10px;
        border-radius: ${ie.xxs};
      `}
  }
`,Kn=l.span`
  ${H}
  flex: 1;
  color: ${({$active:e,$compact:s})=>s&&!e?P:de};
  font-weight: ${({$active:e,$compact:s})=>e&&!s?600:400};
`,Un=l.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&ze`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,Jn=l.span`
  min-width: 30px;
  text-align: right;
  color: ${P};
`,Qn=l.button`
  ${Re}
  ${ue}
  ${H}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${N.x20});
  padding: 3px ${N.x3};
  border-radius: ${ie.xxs};
  background: ${Ue};

  &:not(:focus-visible) {
    ${$n}
  }
`,Zn=l(Le)`
  display: grid;
  place-items: center;
`,et=l(Y)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,nt=l.div`
  flex: 1;
  min-width: 0;
`,tt=l(En)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,it=l.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`;function ae({data:e,size:s,layout:o,maxParts:a}){const{compact:r,caps:i,smallList:t,max:c,chartSize:m,radius:h,thickness:b}=Ae({size:s,layout:o,maxParts:a}),k=(e?Sn(e.items,c):c)||c,v=n.jsxDEV(Zn,{$size:m,"data-chart-placeholder":"ring",children:[n.jsxDEV(et,{$hole:(1-b/h)*100,width:h*2,height:h*2},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:64,columnNumber:7},this),!t&&n.jsxDEV(tt,{"data-chart-placeholder":"ring-total",children:n.jsxDEV(Y,{width:N.x32,height:N.x12},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:71,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:70,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:63,columnNumber:5},this),p=Array.from({length:k},(x,g)=>n.jsxDEV(it,{$size:i||r?20:22,children:n.jsxDEV(Y,{width:g%2===0?"85%":"70%",height:N.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:78,columnNumber:7},this)},g,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:77,columnNumber:5},this));let d=v;return t?d=n.jsxDEV(n.Fragment,{children:[n.jsxDEV(We,{children:[v,n.jsxDEV(nt,{"data-chart-placeholder":"total",children:n.jsxDEV(Y,{width:"74%",height:N.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:92,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:91,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:89,columnNumber:9},this),n.jsxDEV(Te,{"data-chart-placeholder":"legend",children:p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:95,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:88,columnNumber:7},this):r||(d=n.jsxDEV(Be,{$gap:i?16:20,children:[v,n.jsxDEV(Fe,{"data-chart-placeholder":"legend",children:p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:104,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:102,columnNumber:7},this)),n.jsxDEV(qe,{children:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCardSkeleton.tsx",lineNumber:109,columnNumber:10},this)}try{ae.displayName="DonutCardSkeleton",ae.__docgenInfo={description:"",displayName:"DonutCardSkeleton",props:{layout:{defaultValue:{value:"'caps'"},description:"caps — проценты у дуг. list — список с долями.",name:"layout",required:!1,type:{name:"enum",value:[{value:'"list"'},{value:'"caps"'}]}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const at={top:0,right:0,bottom:0,left:0};function re({parts:e,size:s,radius:o,thickness:a,spacing:r,selection:i,center:t,label:c}){const[m,h]=$.useState(!1),b=o-a,f=e.length>1?r*180/((o-a/2)*Math.PI):0,k=$.useMemo(()=>{const d=360-e.length*f;return e.map(({key:x,fraction:g})=>({key:x,value:g*d+f}))},[f,e]),v=d=>{const x=e.find(({key:D})=>{var E;return D===((E=d.payload)==null?void 0:E.key)});if(!x)return n.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:53,columnNumber:23},this);const g=i.active&&i.active.key!==x.key;return n.jsxDEV(Tn,{cx:d.cx,cy:d.cy,innerRadius:d.innerRadius,outerRadius:d.outerRadius,startAngle:d.startAngle,endAngle:d.endAngle,cornerRadius:a/2,fill:g?Me(x.color):x.color,stroke:"none",pointerEvents:"none"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:56,columnNumber:7},this)},p={cx:s/2,cy:s/2,innerRadius:b,outerRadius:o};return n.jsxDEV(Le,{$size:s,children:[n.jsxDEV(Wn,{width:s,height:s,margin:at,accessibilityLayer:!1,"aria-hidden":"true",children:[n.jsxDEV(_e,{...p,data:e,dataKey:"fraction",startAngle:90-f/2,endAngle:-270-f/2,paddingAngle:f,label:c??!1,labelLine:!1,rootTabIndex:-1,shape:v,isAnimationActive:m?!1:"auto",animationDuration:700,onAnimationEnd:()=>h(!0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:86,columnNumber:9},this),n.jsxDEV(_e,{...p,innerRadius:b-3,outerRadius:o+3,data:k,dataKey:"value",startAngle:90,endAngle:-270,fill:"transparent",stroke:"none",rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(d,x)=>{const g=e[x];g&&i.hover(g.key)},onMouseLeave:i.leave,onClick:(d,x)=>{const g=e[x];g&&i.toggle(g.key)}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:102,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:79,columnNumber:7},this),t]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/Ring.tsx",lineNumber:78,columnNumber:5},this)}try{re.displayName="Ring",re.__docgenInfo={description:"",displayName:"Ring",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},radius:{defaultValue:null,description:"",name:"radius",required:!0,type:{name:"number"}},thickness:{defaultValue:null,description:"",name:"thickness",required:!0,type:{name:"number"}},spacing:{defaultValue:null,description:"",name:"spacing",required:!0,type:{name:"number"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},center:{defaultValue:null,description:"",name:"center",required:!1,type:{name:"ReactNode"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"(props: PieLabelRenderProps) => ReactElement<SVGElement, string | JSXElementConstructor<any>>"}}}}}catch{}const X=1.18;function rt(e,s,o){const a=e.map(r=>({...r}));for(let r=0;r<80;r+=1){let i=-a.reduce((m,h)=>m+h.size*X,0)/2;const t=a.find(m=>{const h=i+m.size*X,b=Math.max(Math.abs(i),Math.abs(h));i=h;const f=2*Math.sqrt(Math.max(0,s**2-b**2));return o(m.text,m.size,m.weight)>f});if(!t)break;const c=[...a].reverse().find(m=>m.optional);if(t.size>t.minSize)t.size-=1;else if(c&&c!==t)a.splice(a.indexOf(c),1);else if(t.ellipsis&&t.text.length>3)t.text=`${t.text.slice(0,-2).trimEnd()}…`;else if(t.optional)a.splice(a.indexOf(t),1);else break}return a}function oe({size:e,hole:s,active:o,total:a,unit:r,digits:i,valueDigits:t,measure:c}){const m=(r==null?void 0:r.trim())==="%"?"%":"",h=[{key:"caption",text:(o==null?void 0:o.name)??"Всего",size:12,minSize:10,color:P,ellipsis:!!o,optional:!o},{key:"total",text:`${te((o==null?void 0:o.value)??a,t)}${m}`,size:32,minSize:14,color:de}];o?h.push({key:"share",text:G(o.share,i),size:12,minSize:10,color:en,weight:600,optional:!0}):r&&!m&&h.push({key:"unit",text:r,size:12,minSize:10,color:P,optional:!0});const b=rt(h,s-4,c);let f=(e-b.reduce((k,v)=>k+v.size*X,0))/2;return n.jsxDEV(Yn,{width:e,height:e,children:n.jsxDEV("text",{textAnchor:"middle",children:b.map(k=>(f+=k.size*X,n.jsxDEV(Gn,{x:e/2,y:f-k.size*.22,fill:k.color,fontSize:k.size,fontWeight:k.weight??400,$large:k.size>=24,children:k.text},k.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/RingReadout.tsx",lineNumber:129,columnNumber:13},this)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/RingReadout.tsx",lineNumber:125,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/RingReadout.tsx",lineNumber:124,columnNumber:5},this)}try{oe.displayName="RingReadout",oe.__docgenInfo={description:"",displayName:"RingReadout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},hole:{defaultValue:null,description:"",name:"hole",required:!0,type:{name:"number"}},active:{defaultValue:null,description:"",name:"active",required:!1,type:{name:"CompositionPart"}},total:{defaultValue:null,description:"",name:"total",required:!0,type:{name:"number"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},measure:{defaultValue:null,description:"",name:"measure",required:!0,type:{name:"(text: string, size?: number, weight?: number) => number"}}}}}catch{}function ot(e){const[s,o]=$.useState();return $.useEffect(()=>{const a=e.current;if(!a||typeof CanvasRenderingContext2D>"u")return;const r=document.createElement("canvas").getContext("2d");if(!r)return;const i=getComputedStyle(a).fontFamily;o({context:r,family:i});let t=!0;return document.fonts.ready.then(()=>{t&&o({context:r,family:i})}),()=>{t=!1}},[e]),(a,r=12,i=400)=>{if(!s)return a.length*r*.6;const{context:t,family:c}=s;return t.font=`${i} ${r}px ${c}`,t.measureText(a).width}}const st=[nn,tn,an,rn,on,sn,un,dn,ln,cn,mn,pn,hn,fn,kn,xn,gn,Nn,bn,Dn,Cn,yn,vn,wn],z=(e,s,o)=>Math.max(s,Math.min(o,e));function ut(e){return e>.3?"start":e<-.3?"end":"middle"}const Se={start:0,middle:.5,end:1},dt={start:-4,middle:0,end:4},se=$.forwardRef((e,s)=>{if(Vn(e)){const{className:o,data:a,headerSelect:r,periodLabel:i,size:t="s",cardRadius:c,accent:m,cardGlow:h,loadState:b,onRetry:f}=e;return n.jsxDEV(Rn,{className:[Pe.root,o].filter(Boolean).join(" "),size:t,cardRadius:c,accent:m,cardGlow:h,ring:!0,hasPeriod:!!(r||(i??(a==null?void 0:a.period))),loadState:b,onRetry:f,ref:s,children:n.jsxDEV(ae,{data:a,size:t,layout:e.layout,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:148,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:136,columnNumber:7},void 0)}return n.jsxDEV(lt,{...e,ref:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:158,columnNumber:10},void 0)});se.displayName="DonutCard";const lt=$.forwardRef(({data:e,periodLabel:s,headerSelect:o,action:a,size:r="s",digits:i=0,valueDigits:t,maxParts:c,layout:m,cardRadius:h,accent:b,cardGlow:f,className:k},v)=>{var he;const{compact:p,caps:d,smallList:x,max:g,chartSize:D,radius:E,thickness:K}=Ae({size:r,layout:m,maxParts:c}),C=$.useMemo(()=>Mn(e.items,st,g,i),[e.items,i,g]),_=zn(C,void 0,90),{active:V,pinnedKey:le}=_,ce=C.reduce((u,S)=>u+S.value,0),Ie=p?e.shortTitle??e.title:e.title,me=$.useRef(null),j=ot(me),Oe=({payload:u,midAngle:S,cx:B,cy:F})=>{const y=C.find(({key:ee})=>ee===(u==null?void 0:u.key));if(!y)return n.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:197,columnNumber:25},void 0);const fe=(90-Number(S))*Math.PI/180,ke=Math.sin(fe),He=Math.cos(fe),W=ut(ke),Q=Number(B),T=Number(F),xe=Q+(E+7)*ke,Z=T-(E+10)*He,I=G(y.share,i),ge=j(I),Ne=ge*Se[W],Ke=Bn[r]-32,O=p?Ke:D+12,be={onMouseEnter:()=>_.hover(y.key),onMouseLeave:_.leave,onClick:()=>_.toggle(y.key)},De=(V==null?void 0:V.key)===y.key,Ce=y.share>=(p?4:3)&&n.jsxDEV(In,{x:z(xe,Ne-8,O-(ge-Ne)),y:Z,textAnchor:W,dominantBaseline:"central",$hidden:De,...be,children:I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:218,columnNumber:9},void 0);if(!De)return n.jsxDEV("g",{children:Ce},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:229,columnNumber:27},void 0);const ye=j(I,12,600),ve=O-(p?40:0)-ye-22;let{name:w}=y;if(j(w)>ve){for(;w&&j(`${w}…`)>ve;)w=w.slice(0,-1);w=`${w.trimEnd()}…`}const q=j(w)+ye+22,M=24,we=xe-q*Se[W]+dt[W],Ee=ee=>p&&ee+M>D-40?O-40:O;let R=z(Z-M/2,0,D-M),L=z(we,0,Ee(R)-q);return Math.hypot(z(Q,L,L+q)-Q,z(T,R,R+M)-T)<E-K+2&&(R=Z<T?0:D-M,L=z(we,0,Ee(R)-q)),n.jsxDEV("g",{children:[Ce,n.jsxDEV(On,{...be,children:[n.jsxDEV("rect",{x:L,y:R,width:q,height:M,rx:8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:260,columnNumber:13},void 0),n.jsxDEV("text",{x:L+8,y:R+16,children:[w,n.jsxDEV("tspan",{dx:6,fontWeight:600,children:I},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:263,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:261,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:259,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:257,columnNumber:9},void 0)},Ye=!d&&!p?V:void 0,Ge=!x&&n.jsxDEV(oe,{size:D,hole:E-K,active:Ye,total:ce,unit:e.unit,digits:i,valueDigits:t,measure:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:274,columnNumber:7},void 0),U=n.jsxDEV(re,{parts:C,size:D,radius:E,thickness:K,spacing:x?3:4,selection:_,center:Ge,label:d?Oe:void 0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:286,columnNumber:7},void 0),Xe=x?Math.max(0,...C.map(u=>j(G(u.share,i),14,600)))+2:void 0,J=((he=e.unit)==null?void 0:he.trim())==="%"?"%":"",pe=()=>C.map(u=>{var y;const S=(V==null?void 0:V.key)===u.key,B=n.jsxDEV(Kn,{$active:S,$compact:p,children:u.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:310,columnNumber:11},void 0),F=n.jsxDEV(Un,{$width:Xe,children:G(u.share,i)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:315,columnNumber:11},void 0);return n.jsxDEV(Hn,{type:"button",title:((y=u.members)==null?void 0:y.join(", "))??u.name,"aria-label":Ve(u,i,e.unit,t),"aria-pressed":le===u.key,$active:S,$sums:!p&&!d,$compact:p,...$e(_,u.key),children:[n.jsxDEV(Ln,{$color:V&&!S?Me(u.color):u.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:331,columnNumber:13},void 0),p?n.jsxDEV(n.Fragment,{children:[F,B]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:337,columnNumber:15},void 0):n.jsxDEV(n.Fragment,{children:[B,F]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:342,columnNumber:15},void 0),!p&&!d&&n.jsxDEV(Jn,{children:[te(u.value,t),J]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:348,columnNumber:15},void 0)]},u.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:320,columnNumber:11},void 0)}),A=C.length>0;return n.jsxDEV(Pn,{ref:v,className:[Pe.root,k].filter(Boolean).join(" "),size:r,cardRadius:h,accent:b,cardGlow:f,title:Ie,period:s??e.period,headerSelect:o,ring:!0,children:n.jsxDEV(qe,{ref:me,children:[!A&&n.jsxDEV(An,{role:"status",children:"Нет данных для отображения"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:372,columnNumber:25},void 0),A&&!p&&n.jsxDEV(Be,{$gap:d?16:20,children:[U,n.jsxDEV(Fe,{$top:d?Math.max(0,Math.min((D-C.length*20)/2,D-36-C.length*20)):void 0,$bottom:d?void 0:Math.max(0,C.length*22+72-D),children:pe()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:376,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:374,columnNumber:13},void 0),A&&p&&d&&n.jsxDEV(n.Fragment,{children:[U,C.map(u=>n.jsxDEV(Qn,{type:"button","aria-pressed":le===u.key,...$e(_,u.key),children:Ve(u,i,e.unit,t)},u.key,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:402,columnNumber:17},void 0))]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:399,columnNumber:13},void 0),A&&x&&n.jsxDEV(n.Fragment,{children:[n.jsxDEV(We,{children:[U,n.jsxDEV("div",{children:[n.jsxDEV(je,{children:"Всего"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:418,columnNumber:19},void 0),n.jsxDEV(Xn,{children:[te(ce,t),J]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:419,columnNumber:19},void 0),e.unit&&!J&&n.jsxDEV(je,{children:e.unit},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:423,columnNumber:49},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:417,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:415,columnNumber:15},void 0),n.jsxDEV(Te,{children:pe()},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:426,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:414,columnNumber:13},void 0),A&&n.jsxDEV(qn,{action:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:429,columnNumber:24},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:371,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/DonutCard/DonutCard.tsx",lineNumber:359,columnNumber:7},void 0)});try{se.displayName="DonutCard",se.__docgenInfo={description:"",displayName:"DonutCard",props:{}}}catch{}export{se as D};
