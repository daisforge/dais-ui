import{b as r,r as y}from"./react-UEdzNlUe.js";import{y as F,F as V,E as L,dB as we,S as ve,dx as ye,dw as Ve,dv as je,dR as Ee,dS as De,dz as _e}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{c as B,i as Pe}from"./chartCardState-Ce8HIWUh.js";import{j as Y,w as $e,o as qe,n as Re}from"./utils-DxN9DEGO.js";import{w as G,p as J,e as Le,a as Ae,k as Q,T as Z,v as ee,f as A,h as re,g as ae,m as ie,C as Ke,b as We,u as ze,V as Me,d as Ie,l as _,N as P,P as Fe,i as He}from"./compositionChart-DyA819CL.js";import{s as d,c as se}from"./constants-C6GWE--G.js";import{q as m}from"./styled-components-IKYyaUSI.js";import{g as Oe,B as ne,X as oe,Y as te,h as K}from"./recharts-DQPS5PjI.js";const ue={root:"shareBarsCard_root"},de=m.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`,Te=m.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${d.x6};
  overflow-wrap: anywhere;

  b {
    color: ${F};
    font-weight: 600;
  }
`,le=m.div`
  flex-shrink: 0;
  margin-top: ${d.x1};
`,me=m(Oe)`
  transition: fill 160ms ease-out;
`,ce=m.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  min-height: 0;
  gap: ${d.x2} 14px;
  margin-top: ${d.x2};
  margin-bottom: ${d.x16};
  overflow: auto;
`,Ue=m.button`
  ${J}
  display: inline-flex;
  align-items: center;
  gap: ${d.x3};
  min-width: 0;
  max-width: 100%;
  border-radius: ${se.xxs};
  font-size: 12px;
  line-height: 18px;
  color: ${({$active:e})=>e?V:L};
  font-weight: ${({$active:e})=>e?600:400};

  b {
    flex: none;
    color: ${({$active:e})=>e?F:V};
    font-weight: 600;
  }
`,he=m.span`
  ${Le}
`,pe=104,fe=34,H=28,ke=m.div`
  display: flex;
  flex: 0 0 ${G}px;
  flex-direction: column;
  justify-content: center;
`,Xe=m.div`
  position: relative;
`,Ye=m.div`
  position: absolute;
  inset: 0;
`,Ge=m.button`
  ${J}
  ${we}
  letter-spacing: normal;
  line-height: 1.3;
  display: grid;
  width: 100%;
  height: ${H}px;
  grid-template-columns:
    ${pe}px minmax(0, 1fr)
    ${({$shareWidth:e})=>e+8}px ${fe}px;
  align-items: center;
  border-radius: ${se.xxs};

  > span:first-child {
    padding-right: ${d.x2};
    color: ${({$active:e})=>e?V:L};
    font-weight: ${({$active:e})=>e?600:400};
  }

  b {
    grid-column: 3;
    color: ${({$active:e})=>e?F:V};
    font-weight: 600;
    text-align: right;
  }

  > span:last-child {
    grid-column: 4;
    color: ${L};
    text-align: right;
  }
`,Je=m.div`
  display: flex;
  align-items: center;
  height: ${H}px;
`,Qe=m.div`
  display: flex;
  align-items: center;
  height: ${d.x8};
`;function W({data:e,size:s,maxParts:t}){const i=ee(t),a=(e?Ae(e.items,i):i)||i;return s==="m"?r.jsxDEV(Q,{children:[r.jsxDEV(ke,{"data-chart-placeholder":"share-bars",children:Array.from({length:a},(o,c)=>r.jsxDEV(Je,{children:r.jsxDEV(B,{width:c%2===0?"92%":"72%",height:d.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:40,columnNumber:15},this)},c,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:39,columnNumber:13},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:37,columnNumber:9},this),r.jsxDEV(Z,{"data-chart-placeholder":"total",children:r.jsxDEV(B,{width:"72%",height:d.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:48,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:47,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:36,columnNumber:7},this):r.jsxDEV(de,{children:[r.jsxDEV(B,{"data-chart-placeholder":"total",width:"48%",height:d.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:56,columnNumber:7},this),r.jsxDEV(le,{children:r.jsxDEV(B,{"data-chart-placeholder":"share-strip",width:"100%",height:d.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:62,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:61,columnNumber:7},this),r.jsxDEV(ce,{"data-chart-placeholder":"legend",children:Array.from({length:a},(o,c)=>r.jsxDEV(Qe,{children:r.jsxDEV(B,{width:c%2===0?d.x24:d.x20,height:d.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:71,columnNumber:13},this)},c,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:70,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:68,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:55,columnNumber:5},this)}try{W.displayName="ShareBarsCardSkeleton",W.__docgenInfo={description:"",displayName:"ShareBarsCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const Ze={top:0,right:0,bottom:0,left:0},x=10,Ne=22,xe=218,Se=3,$=4;function be(e,s){return s&&e.key!==s.key?ie(e.color):e.color}function er(e){let s=xe-Se*(e.length-1),t=e.reduce((a,o)=>a+o.fraction,0);const i=Array(e.length).fill(0),n=e.map(({fraction:a},o)=>({fraction:a,index:o})).sort((a,o)=>a.fraction-o.fraction);for(const{fraction:a,index:o}of n){if(a/t*s>=$)break;i[o]=$,s-=$,t-=a}return e.map(({fraction:a},o)=>i[o]||a/t*s)}const rr=()=>r.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:58,columnNumber:25},void 0),q=e=>`part${e}`,R=e=>`gap${e}`;function ar({part:e,selection:s,x:t,y:i=0,width:n=0,height:a=0}){return!(n>0)||!(a>0)?null:r.jsxDEV("g",{onMouseEnter:()=>s.hover(e.key),onClick:()=>s.toggle(e.key),cursor:"pointer",children:[r.jsxDEV("rect",{x:t,y:i,width:n,height:a,fill:"transparent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:85,columnNumber:7},this),r.jsxDEV(me,{x:t,y:i+(Ne-x)/2,width:n,height:x,radius:Math.min(n/2,x/2),fill:be(e,s.active)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:86,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:80,columnNumber:5},this)}function z({parts:e,selection:s}){const t=y.useMemo(()=>{const i={row:"share"};return er(e).forEach((n,a)=>{i[q(a)]=n,a<e.length-1&&(i[R(a)]=Se)}),[i]},[e]);return r.jsxDEV(le,{onMouseLeave:s.leave,"aria-hidden":"true",children:r.jsxDEV(ne,{width:xe,height:Ne,data:t,layout:"vertical",stackOffset:"expand",margin:Ze,barCategoryGap:0,accessibilityLayer:!1,children:[r.jsxDEV(oe,{type:"number",domain:[0,1],hide:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:119,columnNumber:9},this),r.jsxDEV(te,{type:"category",dataKey:"row",hide:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:120,columnNumber:9},this),e.flatMap((i,n)=>{const a=r.jsxDEV(K,{dataKey:q(n),stackId:"shares",shape:r.jsxDEV(ar,{part:i,selection:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:127,columnNumber:22},this),animationDuration:700},q(n),!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:123,columnNumber:13},this);return n===e.length-1?[a]:[a,r.jsxDEV(K,{dataKey:R(n),stackId:"shares",shape:rr,animationDuration:700},R(n),!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:134,columnNumber:13},this)]})]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:109,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:108,columnNumber:5},this)}function M({parts:e,selection:s,unit:t,digits:i,valueDigits:n}){const a=i?44:36,o=(t==null?void 0:t.trim())==="%"?"%":"",c=Math.max(1,...e.map(({share:u})=>u)),S=({x:u,y:f,width:k,height:j,index:E})=>{const b=e[E];return b?r.jsxDEV(me,{x:u,y:f,width:k,height:j,radius:x/2,fill:be(b,s.active)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:166,columnNumber:7},this):null};return r.jsxDEV(Xe,{children:[r.jsxDEV(ne,{width:G,height:H*e.length,data:e,layout:"vertical",margin:{top:0,bottom:0,left:pe,right:a+fe+8},barSize:x,accessibilityLayer:!1,"aria-hidden":"true",children:[r.jsxDEV(oe,{type:"number",domain:[0,c],hide:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:193,columnNumber:9},this),r.jsxDEV(te,{type:"category",dataKey:"key",hide:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:194,columnNumber:9},this),r.jsxDEV(K,{dataKey:"share",shape:S,minPointSize:x,animationDuration:700},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:195,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:178,columnNumber:7},this),r.jsxDEV(Ye,{children:e.map(u=>{var f,k;return r.jsxDEV(Ge,{type:"button",title:((f=u.members)==null?void 0:f.join(", "))??u.name,$active:((k=s.active)==null?void 0:k.key)===u.key,$shareWidth:a,"aria-label":ae(u,i,t,n),"aria-pressed":s.pinnedKey===u.key,...re(s,u.key),children:[r.jsxDEV(he,{children:u.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:214,columnNumber:13},this),r.jsxDEV("b",{children:A(u.share,i)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:215,columnNumber:13},this),r.jsxDEV("span",{children:[Y(u.value,n),o]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:216,columnNumber:13},this)]},u.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:204,columnNumber:11},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:202,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:177,columnNumber:5},this)}try{z.displayName="ShareStrip",z.__docgenInfo={description:"",displayName:"ShareStrip",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}}}}}catch{}try{M.displayName="ShareList",M.__docgenInfo={description:"",displayName:"ShareList",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}}}}}catch{}const ir=[ve,ye,Ve,je,Ee,De,_e],I=y.forwardRef((e,s)=>{if(Pe(e)){const{className:t,data:i,headerSelect:n,periodLabel:a,size:o="s",cardRadius:c,accent:S,cardGlow:u,loadState:f,onRetry:k}=e;return r.jsxDEV(Ke,{className:[ue.root,t].filter(Boolean).join(" "),size:o,cardRadius:c,accent:S,cardGlow:u,hasPeriod:!!(n||(a??(i==null?void 0:i.period))),loadState:f,onRetry:k,ref:s,children:r.jsxDEV(W,{data:i,size:o,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:92,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:81,columnNumber:7},void 0)}return r.jsxDEV(sr,{...e,ref:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:101,columnNumber:10},void 0)});I.displayName="ShareBarsCard";const sr=y.forwardRef(({data:e,periodLabel:s,headerSelect:t,action:i,size:n="s",digits:a=0,valueDigits:o,maxParts:c,initialSelection:S,cardRadius:u,accent:f,cardGlow:k,className:j},E)=>{const b=ee(c),p=y.useMemo(()=>We(e.items,ir,b,a),[e.items,a,b]),g=ze(p,S),{active:h,pinnedKey:Be}=g,D=p.reduce((l,v)=>l+v.value,0),C=n==="m",ge=C?e.title:e.shortTitle??e.title,{unit:N,previousTotal:O,comparisonLabel:Ce}=e,T=O===void 0?NaN:D-O,w=Number.isFinite(T)&&p.length>0?[$e(Re(T,o),qe(N)),Ce].filter(Boolean).join(" "):null,U=r.jsxDEV(Me,{$wide:C,$percent:!!(N!=null&&N.startsWith("%")),children:[Y(C?D:(h==null?void 0:h.value)??D,o),N&&r.jsxDEV("small",{children:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:149,columnNumber:18},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:147,columnNumber:7},void 0);return r.jsxDEV(Ie,{ref:E,className:[ue.root,j].filter(Boolean).join(" "),size:n,cardRadius:u,accent:f,cardGlow:k,title:ge,period:s??e.period,headerSelect:t,children:[C?r.jsxDEV(Q,{children:[r.jsxDEV(ke,{children:p.length>0?r.jsxDEV(M,{parts:p,selection:g,digits:a,valueDigits:o,unit:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:168,columnNumber:17},void 0):r.jsxDEV(_,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:176,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:166,columnNumber:13},void 0),r.jsxDEV(Z,{children:[r.jsxDEV(_,{children:["Всего",e.period&&` ${e.period}`]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:180,columnNumber:15},void 0),U,w&&r.jsxDEV(_,{children:w},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:182,columnNumber:30},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:179,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:165,columnNumber:11},void 0):r.jsxDEV(de,{children:[U,h&&r.jsxDEV(P,{children:r.jsxDEV(Te,{children:[r.jsxDEV("span",{children:h.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:191,columnNumber:19},void 0),r.jsxDEV("b",{children:A(h.share,a)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:192,columnNumber:19},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:190,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:189,columnNumber:15},void 0),!h&&w&&r.jsxDEV(P,{children:w},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:196,columnNumber:39},void 0),p.length===0&&r.jsxDEV(P,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:197,columnNumber:36},void 0),p.length>0&&r.jsxDEV(r.Fragment,{children:[r.jsxDEV(z,{parts:p,selection:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:200,columnNumber:17},void 0),r.jsxDEV(ce,{children:p.map(l=>{var X;const v=(h==null?void 0:h.key)===l.key;return r.jsxDEV(Ue,{type:"button",title:((X=l.members)==null?void 0:X.join(", "))??l.name,"aria-label":ae(l,a,N,o),"aria-pressed":Be===l.key,$active:v,...re(g,l.key),children:[r.jsxDEV(Fe,{$color:h&&!v?ie(l.color):l.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:214,columnNumber:25},void 0),r.jsxDEV(he,{children:l.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:221,columnNumber:25},void 0),r.jsxDEV("b",{children:A(l.share,a)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:222,columnNumber:25},void 0)]},l.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:205,columnNumber:23},void 0)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:201,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:199,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:186,columnNumber:11},void 0),r.jsxDEV(He,{action:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:231,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:153,columnNumber:7},void 0)});try{I.displayName="ShareBarsCard",I.__docgenInfo={description:"",displayName:"ShareBarsCard",props:{}}}catch{}export{I as S};
