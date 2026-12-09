import{j as t,r as R}from"./react-DYHuXpTF.js";import{c as Be,v as Fe,p as Ce,e as H,a as Ie,m as _e,f as I,u as Te,C as We,b as He,E as Ke,d as be,g as $e,h as Oe,P as Xe,i as Ge}from"./compositionChart-BSCgIvmE.js";import{b as T,d as Ye,i as Je,C as Ue}from"./chartCardState-CqowChjz.js";import{f as U}from"./chartUtils-CRArHKaZ.js";import{s as j,c as Q}from"./constants-l3qHCBZY.js";import{dT as ie,G as Qe,E as P,F as ae,dd as Ze,dY as et,cJ as tt,y as nt}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{v as it}from"./utils-0axC0rt4.js";import{q as u,A as we}from"./styled-components-ESRxc3qb.js";import{l as at,P as st,m as je}from"./recharts-72uke3Hx.js";const rt={root:"donutCard_root"},J={caps:{radius:69,thickness:16},compactList:{radius:36,thickness:12},wideList:{radius:89,thickness:20}};function Se({size:e="s",layout:c="caps",maxParts:o}){const n=e==="s",s=c==="caps",i=n&&!s,r=Fe(o),a=n?J.compactList:J.wideList;return{compact:n,caps:s,smallList:i,max:i?Math.min(5,r):r,chartSize:i?80:Be,...s?J.caps:a}}const ze=u.div`
  position: relative;
  height: 186px;
  font-variant-numeric: tabular-nums;
`,Re=u.div`
  position: relative;
  flex: none;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;

  .recharts-surface {
    overflow: visible;
  }
`,ot=u(at)`
  transition: fill 160ms ease-out;
`,lt=u.text`
  font-size: 12px;
  fill: ${({$hidden:e})=>e?"transparent":P};
  cursor: pointer;
  pointer-events: all;
`,ct=u.g`
  cursor: pointer;
  font-size: 12px;

  rect {
    fill: ${et};
  }

  text {
    fill: ${tt};
  }
`,dt=u.svg`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,ut=u.tspan`
  letter-spacing: ${({$large:e})=>e?"-0.02em":"normal"};
`,ve=u.div`
  ${ie}
  ${H}
  letter-spacing: normal;
  color: ${P};
  font-weight: 400;
`,mt=u.div`
  ${H}
  font-weight: 400;
  font-size: 32px;
  line-height: 36px;
  letter-spacing: -0.02em;
`,Pe=u.div`
  display: flex;
  height: 100%;
  gap: ${({$gap:e})=>e===16?j.x8:j.x10};
`,Ae=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  justify-content: ${({$top:e})=>e===void 0?"center":"start"};
  padding-top: ${({$top:e=0})=>e}px;
  padding-bottom: ${({$bottom:e=0})=>e}px;
`,qe=u.div`
  display: flex;
  gap: ${j.x8};
  align-items: center;

  > div:last-child {
    min-width: 0;
  }
`,Le=u.div`
  margin-top: ${j.x3};
  width: calc(100% - ${j.x20});
  max-height: 100px;
  overflow: auto;
`,ht=u.button`
  ${Ce}
  display: flex;
  gap: ${({$compact:e})=>e?j.x3:j.x4};
  align-items: center;
  height: ${({$sums:e})=>e?"22px":"20px"};
  width: ${({$compact:e})=>e?"max-content":"100%"};
  max-width: 100%;
  padding: 0 ${j.x3};
  border-radius: ${Q.xs};
  background: ${({$active:e})=>e?Ze:"transparent"};
  color: ${ae};
  ${ie}
  letter-spacing: normal;
  line-height: 1.3;

  i {
    ${({$compact:e})=>!e&&we`
        width: 10px;
        height: 10px;
        border-radius: ${Q.xxs};
      `}
  }
`,xt=u.span`
  ${H}
  flex: 1;
  color: ${({$active:e,$compact:c})=>c&&!e?P:ae};
  font-weight: ${({$active:e,$compact:c})=>e&&!c?600:400};
`,pt=u.b`
  flex: none;
  font-weight: 600;
  ${({$width:e})=>e!=null&&we`
      width: ${e}px;
      font-size: 14px;
      text-align: right;
    `}
`,ft=u.span`
  min-width: 30px;
  text-align: right;
  color: ${P};
`,gt=u.button`
  ${Ce}
  ${ie}
  ${H}
  position: absolute;
  z-index: 1;
  bottom: 0;
  left: 0;
  max-width: calc(100% - ${j.x20});
  padding: 3px ${j.x3};
  border-radius: ${Q.xxs};
  background: ${Qe};

  &:not(:focus-visible) {
    ${it}
  }
`,yt=u(Re)`
  display: grid;
  place-items: center;
`,bt=u(T)`
  border-radius: 50%;
  mask-image: radial-gradient(
    circle closest-side,
    transparent ${({$hole:e})=>e}%,
    currentColor ${({$hole:e})=>e+1}%
  );
`,$t=u.div`
  flex: 1;
  min-width: 0;
`,jt=u(Ye)`
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
`,vt=u.div`
  display: flex;
  align-items: center;
  height: ${({$size:e})=>e}px;
`;function Z({data:e,size:c,layout:o,maxParts:n}){const{compact:s,caps:i,smallList:r,max:a,chartSize:l,radius:m,thickness:h}=Se({size:c,layout:o,maxParts:n}),p=(e?Ie(e.items,a):a)||a,g=t.jsxs(yt,{$size:l,"data-chart-placeholder":"ring",children:[t.jsx(bt,{$hole:(1-h/m)*100,width:m*2,height:m*2}),!r&&t.jsx(jt,{"data-chart-placeholder":"ring-total",children:t.jsx(T,{width:j.x32,height:j.x12})})]}),b=Array.from({length:p},($,y)=>t.jsx(vt,{$size:i||s?20:22,children:t.jsx(T,{width:y%2===0?"85%":"70%",height:j.x4})},y));let f=g;return r?f=t.jsxs(t.Fragment,{children:[t.jsxs(qe,{children:[g,t.jsx($t,{"data-chart-placeholder":"total",children:t.jsx(T,{width:"74%",height:j.x16})})]}),t.jsx(Le,{"data-chart-placeholder":"legend",children:b})]}):s||(f=t.jsxs(Pe,{$gap:i?16:20,children:[g,t.jsx(Ae,{"data-chart-placeholder":"legend",children:b})]})),t.jsx(ze,{children:f})}try{Z.displayName="DonutCardSkeleton",Z.__docgenInfo={description:"",displayName:"DonutCardSkeleton",props:{layout:{defaultValue:{value:"'caps'"},description:"caps — проценты у дуг. list — список с долями.",name:"layout",required:!1,type:{name:"enum",value:[{value:'"list"'},{value:'"caps"'}]}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const kt={top:0,right:0,bottom:0,left:0};function ee({parts:e,size:c,radius:o,thickness:n,spacing:s,selection:i,center:r,label:a}){const[l,m]=R.useState(!1),h=o-n,x=e.length>1?s*180/((o-n/2)*Math.PI):0,p=R.useMemo(()=>{const f=360-e.length*x;return e.map(({key:$,fraction:y})=>({key:$,value:y*f+x}))},[x,e]),g=f=>{const $=e.find(({key:k})=>{var M;return k===((M=f.payload)==null?void 0:M.key)});if(!$)return t.jsx("g",{});const y=i.active&&i.active.key!==$.key;return t.jsx(ot,{cx:f.cx,cy:f.cy,innerRadius:f.innerRadius,outerRadius:f.outerRadius,startAngle:f.startAngle,endAngle:f.endAngle,cornerRadius:n/2,fill:y?_e($.color):$.color,stroke:"none",pointerEvents:"none"})},b={cx:c/2,cy:c/2,innerRadius:h,outerRadius:o};return t.jsxs(Re,{$size:c,children:[t.jsxs(st,{width:c,height:c,margin:kt,accessibilityLayer:!1,"aria-hidden":"true",children:[t.jsx(je,{...b,data:e,dataKey:"fraction",startAngle:90-x/2,endAngle:-270-x/2,paddingAngle:x,label:a??!1,labelLine:!1,rootTabIndex:-1,shape:g,isAnimationActive:l?!1:"auto",animationDuration:700,onAnimationEnd:()=>m(!0)}),t.jsx(je,{...b,innerRadius:h-3,outerRadius:o+3,data:p,dataKey:"value",startAngle:90,endAngle:-270,fill:"transparent",stroke:"none",rootTabIndex:-1,isAnimationActive:!1,onMouseEnter:(f,$)=>{const y=e[$];y&&i.hover(y.key)},onMouseLeave:i.leave,onClick:(f,$)=>{const y=e[$];y&&i.toggle(y.key)}})]}),r]})}try{ee.displayName="Ring",ee.__docgenInfo={description:"",displayName:"Ring",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},radius:{defaultValue:null,description:"",name:"radius",required:!0,type:{name:"number"}},thickness:{defaultValue:null,description:"",name:"thickness",required:!0,type:{name:"number"}},spacing:{defaultValue:null,description:"",name:"spacing",required:!0,type:{name:"number"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},center:{defaultValue:null,description:"",name:"center",required:!1,type:{name:"ReactNode"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"(props: PieLabelRenderProps) => ReactElement<SVGElement, string | JSXElementConstructor<any>>"}}}}}catch{}const W=1.18;function Ct(e,c,o){const n=e.map(s=>({...s}));for(let s=0;s<80;s+=1){let i=-n.reduce((l,m)=>l+m.size*W,0)/2;const r=n.find(l=>{const m=i+l.size*W,h=Math.max(Math.abs(i),Math.abs(m));i=m;const x=2*Math.sqrt(Math.max(0,c**2-h**2));return o(l.text,l.size,l.weight)>x});if(!r)break;const a=[...n].reverse().find(l=>l.optional);if(r.size>r.minSize)r.size-=1;else if(a&&a!==r)n.splice(n.indexOf(a),1);else if(r.ellipsis&&r.text.length>3)r.text=`${r.text.slice(0,-2).trimEnd()}…`;else if(r.optional)n.splice(n.indexOf(r),1);else break}return n}function te({size:e,hole:c,active:o,total:n,unit:s,digits:i,valueDigits:r,measure:a}){const l=(s==null?void 0:s.trim())==="%"?"%":"",m=[{key:"caption",text:(o==null?void 0:o.name)??"Всего",size:12,minSize:10,color:P,ellipsis:!!o,optional:!o},{key:"total",text:`${U((o==null?void 0:o.value)??n,r)}${l}`,size:32,minSize:14,color:ae}];o?m.push({key:"share",text:I(o.share,i),size:12,minSize:10,color:nt,weight:600,optional:!0}):s&&!l&&m.push({key:"unit",text:s,size:12,minSize:10,color:P,optional:!0});const h=Ct(m,c-4,a);let x=(e-h.reduce((p,g)=>p+g.size*W,0))/2;return t.jsx(dt,{width:e,height:e,children:t.jsx("text",{textAnchor:"middle",children:h.map(p=>(x+=p.size*W,t.jsx(ut,{x:e/2,y:x-p.size*.22,fill:p.color,fontSize:p.size,fontWeight:p.weight??400,$large:p.size>=24,children:p.text},p.key)))})})}try{te.displayName="RingReadout",te.__docgenInfo={description:"",displayName:"RingReadout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}},hole:{defaultValue:null,description:"",name:"hole",required:!0,type:{name:"number"}},active:{defaultValue:null,description:"",name:"active",required:!1,type:{name:"CompositionPart"}},total:{defaultValue:null,description:"",name:"total",required:!0,type:{name:"number"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},measure:{defaultValue:null,description:"",name:"measure",required:!0,type:{name:"(text: string, size?: number, weight?: number) => number"}}}}}catch{}function _t(e){const[c,o]=R.useState();return R.useEffect(()=>{var a;const n=e.current;if(!n||typeof CanvasRenderingContext2D>"u")return;const s=document.createElement("canvas").getContext("2d");if(!s)return;const i=getComputedStyle(n).fontFamily;o({context:s,family:i});let r=!0;return(a=document.fonts)==null||a.ready.then(()=>{r&&o({context:s,family:i})}),()=>{r=!1}},[e]),(n,s=12,i=400)=>{if(!c)return n.length*s*.6;const{context:r,family:a}=c;return r.font=`${i} ${s}px ${a}`,r.measureText(n).width}}const z=(e,c,o)=>Math.max(c,Math.min(o,e));function wt(e){return e>.3?"start":e<-.3?"end":"middle"}const ke={start:0,middle:.5,end:1},St={start:-4,middle:0,end:4},ne=R.forwardRef((e,c)=>{const{className:o,data:n,headerSelect:s,periodLabel:i,accent:r,size:a="s"}=e,l=Je(e),m=Se(e),h=Te(l?void 0:e.data.items,m.max,e.shareDigits??0);return t.jsx(We,{ref:c,className:[rt.root,o].filter(Boolean).join(" "),size:a,title:a==="s"?(n==null?void 0:n.shortTitle)??(n==null?void 0:n.title):n==null?void 0:n.title,period:i??(n==null?void 0:n.period),headerSelect:s,accent:r,loadState:e.loadState,ring:!0,children:l?t.jsx(Ue,{loadState:e.loadState,onRetry:e.onRetry,children:t.jsx(Z,{data:n,size:a,layout:e.layout,maxParts:e.maxParts})}):t.jsx(zt,{...e,parts:h,chartLayout:m})})});ne.displayName="DonutCard";function zt({data:e,action:c,size:o="s",shareDigits:n=0,valueDigits:s,parts:i,chartLayout:r}){var re;const{compact:a,caps:l,smallList:m,chartSize:h,radius:x,thickness:p}=r,g=He(i,void 0,90),{active:b,pinnedKey:f}=g,$=i.reduce((d,_)=>d+_.value,0),y=R.useRef(null),k=_t(y),M=({payload:d,midAngle:_,cx:E,cy:V})=>{const v=i.find(({key:Y})=>Y===(d==null?void 0:d.key));if(!v)return t.jsx("g",{});const oe=(90-Number(_))*Math.PI/180,le=Math.sin(oe),Ne=Math.cos(oe),N=wt(le),X=Number(E),D=Number(V),ce=X+(x+7)*le,G=D-(x+10)*Ne,B=I(v.share,n),de=k(B),ue=de*ke[N],De=Ge[o]-32,F=a?De:h+12,me={onMouseEnter:()=>g.hover(v.key),onMouseLeave:g.leave,onClick:()=>g.toggle(v.key)},he=(b==null?void 0:b.key)===v.key,xe=v.share>=(a?4:3)&&t.jsx(lt,{x:z(ce,ue-8,F-(de-ue)),y:G,textAnchor:N,dominantBaseline:"central",$hidden:he,...me,children:B});if(!he)return t.jsx("g",{children:xe});const pe=k(B,12,600),fe=F-(a?40:0)-pe-22;let{name:C}=v;if(k(C)>fe){for(;C&&k(`${C}…`)>fe;)C=C.slice(0,-1);C=`${C.trimEnd()}…`}const q=k(C)+pe+22,S=24,ge=ce-q*ke[N]+St[N],ye=Y=>a&&Y+S>h-40?F-40:F;let w=z(G-S/2,0,h-S),L=z(ge,0,ye(w)-q);return Math.hypot(z(X,L,L+q)-X,z(D,w,w+S)-D)<x-p+2&&(w=G<D?0:h-S,L=z(ge,0,ye(w)-q)),t.jsxs("g",{children:[xe,t.jsxs(ct,{...me,children:[t.jsx("rect",{x:L,y:w,width:q,height:S,rx:8}),t.jsxs("text",{x:L+8,y:w+16,children:[C,t.jsx("tspan",{dx:6,fontWeight:600,children:B})]})]})]})},Me=!l&&!a?b:void 0,Ee=!m&&t.jsx(te,{size:h,hole:x-p,active:Me,total:$,unit:e.unit,digits:n,valueDigits:s,measure:k}),K=t.jsx(ee,{parts:i,size:h,radius:x,thickness:p,spacing:m?3:4,selection:g,center:Ee,label:l?M:void 0}),Ve=m?Math.max(0,...i.map(d=>k(I(d.share,n),14,600)))+2:void 0,O=((re=e.unit)==null?void 0:re.trim())==="%"?"%":"",se=()=>i.map(d=>{var v;const _=(b==null?void 0:b.key)===d.key,E=t.jsx(xt,{$active:_,$compact:a,children:d.name}),V=t.jsx(pt,{$width:Ve,children:I(d.share,n)});return t.jsxs(ht,{type:"button",title:((v=d.members)==null?void 0:v.join(", "))??d.name,"aria-label":be(d,n,e.unit,s),"aria-pressed":f===d.key,$active:_,$sums:!a&&!l,$compact:a,...$e(g,d.key),children:[t.jsx(Xe,{$color:b&&!_?_e(d.color):d.color}),a?t.jsxs(t.Fragment,{children:[V,E]}):t.jsxs(t.Fragment,{children:[E,V]}),!a&&!l&&t.jsxs(ft,{children:[U(d.value,s),O]})]},d.key)}),A=i.length>0;return t.jsxs(ze,{ref:y,children:[!A&&t.jsx(Ke,{role:"status",children:"Нет данных для отображения"}),A&&!a&&t.jsxs(Pe,{$gap:l?16:20,children:[K,t.jsx(Ae,{$top:l?Math.max(0,Math.min((h-i.length*20)/2,h-36-i.length*20)):void 0,$bottom:l?void 0:Math.max(0,i.length*22+72-h),children:se()})]}),A&&a&&l&&t.jsxs(t.Fragment,{children:[K,i.map(d=>t.jsx(gt,{type:"button","aria-pressed":f===d.key,...$e(g,d.key),children:be(d,n,e.unit,s)},d.key))]}),A&&m&&t.jsxs(t.Fragment,{children:[t.jsxs(qe,{children:[K,t.jsxs("div",{children:[t.jsx(ve,{children:"Всего"}),t.jsxs(mt,{children:[U($,s),O]}),e.unit&&!O&&t.jsx(ve,{children:e.unit})]})]}),t.jsx(Le,{children:se()})]}),A&&t.jsx(Oe,{action:c})]})}try{ne.displayName="DonutCard",ne.__docgenInfo={description:"",displayName:"DonutCard",props:{}}}catch{}export{ne as D};
