import{b as r,r as y}from"./react-UEdzNlUe.js";import{y as I,F as V,E as R,dB as Ce,S as we,dx as ve,dw as ye,dv as Ve,dR as je,dS as De,dz as Ee}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{c as B,i as _e}from"./chartCardState-BLe_Ylj-.js";import{j as X,w as Pe,o as $e,n as qe}from"./utils-DLOB_mnJ.js";import{w as Y,p as G,e as Re,a as Le,k as J,T as Q,v as Z,f as L,h as ee,g as re,m as ae,C as Ae,b as Ke,u as We,V as ze,d as Me,l as E,N as _,P as Ie,i as Fe}from"./compositionChart-CJCSxpGG.js";import{s as d,c as ie}from"./constants-C6GWE--G.js";import{q as m}from"./styled-components-IKYyaUSI.js";import{g as He,B as se,X as ne,Y as oe,h as A}from"./recharts-DQPS5PjI.js";const te={root:"shareBarsCard_root"},ue=m.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`,Oe=m.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${d.x6};
  overflow-wrap: anywhere;

  b {
    color: ${I};
    font-weight: 600;
  }
`,de=m.div`
  flex-shrink: 0;
  margin-top: ${d.x1};
`,le=m(He)`
  transition: fill 160ms ease-out;
`,me=m.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  min-height: 0;
  gap: ${d.x2} 14px;
  margin-top: ${d.x2};
  margin-bottom: ${d.x16};
  overflow: auto;
`,Te=m.button`
  ${G}
  display: inline-flex;
  align-items: center;
  gap: ${d.x3};
  min-width: 0;
  max-width: 100%;
  border-radius: ${ie.xxs};
  font-size: 12px;
  line-height: 18px;
  color: ${({$active:e})=>e?V:R};
  font-weight: ${({$active:e})=>e?600:400};

  b {
    flex: none;
    color: ${({$active:e})=>e?I:V};
    font-weight: 600;
  }
`,ce=m.span`
  ${Re}
`,he=104,pe=34,F=28,fe=m.div`
  display: flex;
  flex: 0 0 ${Y}px;
  flex-direction: column;
  justify-content: center;
`,Ue=m.div`
  position: relative;
`,Xe=m.div`
  position: absolute;
  inset: 0;
`,Ye=m.button`
  ${G}
  ${Ce}
  letter-spacing: normal;
  line-height: 1.3;
  display: grid;
  width: 100%;
  height: ${F}px;
  grid-template-columns:
    ${he}px minmax(0, 1fr)
    ${({$shareWidth:e})=>e+8}px ${pe}px;
  align-items: center;
  border-radius: ${ie.xxs};

  > span:first-child {
    padding-right: ${d.x2};
    color: ${({$active:e})=>e?V:R};
    font-weight: ${({$active:e})=>e?600:400};
  }

  b {
    grid-column: 3;
    color: ${({$active:e})=>e?I:V};
    font-weight: 600;
    text-align: right;
  }

  > span:last-child {
    grid-column: 4;
    color: ${R};
    text-align: right;
  }
`,Ge=m.div`
  display: flex;
  align-items: center;
  height: ${F}px;
`,Je=m.div`
  display: flex;
  align-items: center;
  height: ${d.x8};
`;function K({data:e,size:s,maxParts:o}){const i=Z(o),a=(e?Le(e.items,i):i)||i;return s==="m"?r.jsxDEV(J,{children:[r.jsxDEV(fe,{"data-chart-placeholder":"share-bars",children:Array.from({length:a},(t,c)=>r.jsxDEV(Ge,{children:r.jsxDEV(B,{width:c%2===0?"92%":"72%",height:d.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:40,columnNumber:15},this)},c,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:39,columnNumber:13},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:37,columnNumber:9},this),r.jsxDEV(Q,{"data-chart-placeholder":"total",children:r.jsxDEV(B,{width:"72%",height:d.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:48,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:47,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:36,columnNumber:7},this):r.jsxDEV(ue,{children:[r.jsxDEV(B,{"data-chart-placeholder":"total",width:"48%",height:d.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:56,columnNumber:7},this),r.jsxDEV(de,{children:r.jsxDEV(B,{"data-chart-placeholder":"share-strip",width:"100%",height:d.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:62,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:61,columnNumber:7},this),r.jsxDEV(me,{"data-chart-placeholder":"legend",children:Array.from({length:a},(t,c)=>r.jsxDEV(Je,{children:r.jsxDEV(B,{width:c%2===0?d.x24:d.x20,height:d.x4},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:71,columnNumber:13},this)},c,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:70,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:68,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCardSkeleton.tsx",lineNumber:55,columnNumber:5},this)}try{K.displayName="ShareBarsCardSkeleton",K.__docgenInfo={description:"",displayName:"ShareBarsCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const Qe={top:0,right:0,bottom:0,left:0},x=10,ke=22,Ne=218,xe=3,P=4;function Se(e,s){return s&&e.key!==s.key?ae(e.color):e.color}function Ze(e){let s=Ne-xe*(e.length-1),o=e.reduce((a,t)=>a+t.fraction,0);const i=Array(e.length).fill(0),n=e.map(({fraction:a},t)=>({fraction:a,index:t})).sort((a,t)=>a.fraction-t.fraction);for(const{fraction:a,index:t}of n){if(a/o*s>=P)break;i[t]=P,s-=P,o-=a}return e.map(({fraction:a},t)=>i[t]||a/o*s)}const er=()=>r.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:58,columnNumber:25},void 0),$=e=>`part${e}`,q=e=>`gap${e}`;function rr({part:e,selection:s,x:o,y:i=0,width:n=0,height:a=0}){return!(n>0)||!(a>0)?null:r.jsxDEV("g",{onMouseEnter:()=>s.hover(e.key),onClick:()=>s.toggle(e.key),cursor:"pointer",children:[r.jsxDEV("rect",{x:o,y:i,width:n,height:a,fill:"transparent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:85,columnNumber:7},this),r.jsxDEV(le,{x:o,y:i+(ke-x)/2,width:n,height:x,radius:Math.min(n/2,x/2),fill:Se(e,s.active)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:86,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:80,columnNumber:5},this)}function W({parts:e,selection:s}){const o=y.useMemo(()=>{const i={row:"share"};return Ze(e).forEach((n,a)=>{i[$(a)]=n,a<e.length-1&&(i[q(a)]=xe)}),[i]},[e]);return r.jsxDEV(de,{onMouseLeave:s.leave,"aria-hidden":"true",children:r.jsxDEV(se,{width:Ne,height:ke,data:o,layout:"vertical",stackOffset:"expand",margin:Qe,barCategoryGap:0,accessibilityLayer:!1,children:[r.jsxDEV(ne,{type:"number",domain:[0,1],hide:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:119,columnNumber:9},this),r.jsxDEV(oe,{type:"category",dataKey:"row",hide:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:120,columnNumber:9},this),e.flatMap((i,n)=>{const a=r.jsxDEV(A,{dataKey:$(n),stackId:"shares",shape:r.jsxDEV(rr,{part:i,selection:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:127,columnNumber:22},this),animationDuration:700},$(n),!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:123,columnNumber:13},this);return n===e.length-1?[a]:[a,r.jsxDEV(A,{dataKey:q(n),stackId:"shares",shape:er,animationDuration:700},q(n),!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:134,columnNumber:13},this)]})]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:109,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:108,columnNumber:5},this)}function z({parts:e,selection:s,unit:o,digits:i}){const n=i?44:36,a=(o==null?void 0:o.trim())==="%"?"%":"",t=Math.max(1,...e.map(({share:u})=>u)),c=({x:u,y:f,width:k,height:S,index:j})=>{const b=e[j];return b?r.jsxDEV(le,{x:u,y:f,width:k,height:S,radius:x/2,fill:Se(b,s.active)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:164,columnNumber:7},this):null};return r.jsxDEV(Ue,{children:[r.jsxDEV(se,{width:Y,height:F*e.length,data:e,layout:"vertical",margin:{top:0,bottom:0,left:he,right:n+pe+8},barSize:x,accessibilityLayer:!1,"aria-hidden":"true",children:[r.jsxDEV(ne,{type:"number",domain:[0,t],hide:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:191,columnNumber:9},this),r.jsxDEV(oe,{type:"category",dataKey:"key",hide:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:192,columnNumber:9},this),r.jsxDEV(A,{dataKey:"share",shape:c,minPointSize:x,animationDuration:700},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:193,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:176,columnNumber:7},this),r.jsxDEV(Xe,{children:e.map(u=>{var f,k;return r.jsxDEV(Ye,{type:"button",title:((f=u.members)==null?void 0:f.join(", "))??u.name,$active:((k=s.active)==null?void 0:k.key)===u.key,$shareWidth:n,"aria-label":re(u,i,o),"aria-pressed":s.pinnedKey===u.key,...ee(s,u.key),children:[r.jsxDEV(ce,{children:u.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:212,columnNumber:13},this),r.jsxDEV("b",{children:L(u.share,i)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:213,columnNumber:13},this),r.jsxDEV("span",{children:[X(u.value),a]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:214,columnNumber:13},this)]},u.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:202,columnNumber:11},this)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:200,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsPlots.tsx",lineNumber:175,columnNumber:5},this)}try{W.displayName="ShareStrip",W.__docgenInfo={description:"",displayName:"ShareStrip",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}}}}}catch{}try{z.displayName="ShareList",z.__docgenInfo={description:"",displayName:"ShareList",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}}}}}catch{}const ar=[we,ve,ye,Ve,je,De,Ee],M=y.forwardRef((e,s)=>{if(_e(e)){const{className:o,data:i,headerSelect:n,periodLabel:a,size:t="s",cardRadius:c,accent:u,cardGlow:f,loadState:k,onRetry:S}=e;return r.jsxDEV(Ae,{className:[te.root,o].filter(Boolean).join(" "),size:t,cardRadius:c,accent:u,cardGlow:f,hasPeriod:!!(n||(a??(i==null?void 0:i.period))),loadState:k,onRetry:S,ref:s,children:r.jsxDEV(K,{data:i,size:t,maxParts:e.maxParts},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:92,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:81,columnNumber:7},void 0)}return r.jsxDEV(ir,{...e,ref:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:101,columnNumber:10},void 0)});M.displayName="ShareBarsCard";const ir=y.forwardRef(({data:e,periodLabel:s,headerSelect:o,action:i,size:n="s",digits:a=0,maxParts:t,initialSelection:c,cardRadius:u,accent:f,cardGlow:k,className:S},j)=>{const b=Z(t),p=y.useMemo(()=>Ke(e.items,ar,b,a),[e.items,a,b]),g=We(p,c),{active:h,pinnedKey:be}=g,D=p.reduce((l,v)=>l+v.value,0),C=n==="m",Be=C?e.title:e.shortTitle??e.title,{unit:N,previousTotal:H,comparisonLabel:ge}=e,O=H===void 0?NaN:D-H,w=Number.isFinite(O)&&p.length>0?[Pe(qe(O),$e(N)),ge].filter(Boolean).join(" "):null,T=r.jsxDEV(ze,{$wide:C,$percent:!!(N!=null&&N.startsWith("%")),children:[X(C?D:(h==null?void 0:h.value)??D),N&&r.jsxDEV("small",{children:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:145,columnNumber:18},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:143,columnNumber:7},void 0);return r.jsxDEV(Me,{ref:j,className:[te.root,S].filter(Boolean).join(" "),size:n,cardRadius:u,accent:f,cardGlow:k,title:Be,period:s??e.period,headerSelect:o,children:[C?r.jsxDEV(J,{children:[r.jsxDEV(fe,{children:p.length>0?r.jsxDEV(z,{parts:p,selection:g,digits:a,unit:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:164,columnNumber:17},void 0):r.jsxDEV(E,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:171,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:162,columnNumber:13},void 0),r.jsxDEV(Q,{children:[r.jsxDEV(E,{children:["Всего",e.period&&` ${e.period}`]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:175,columnNumber:15},void 0),T,w&&r.jsxDEV(E,{children:w},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:177,columnNumber:30},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:174,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:161,columnNumber:11},void 0):r.jsxDEV(ue,{children:[T,h&&r.jsxDEV(_,{children:r.jsxDEV(Oe,{children:[r.jsxDEV("span",{children:h.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:186,columnNumber:19},void 0),r.jsxDEV("b",{children:L(h.share,a)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:187,columnNumber:19},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:185,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:184,columnNumber:15},void 0),!h&&w&&r.jsxDEV(_,{children:w},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:191,columnNumber:39},void 0),p.length===0&&r.jsxDEV(_,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:192,columnNumber:36},void 0),p.length>0&&r.jsxDEV(r.Fragment,{children:[r.jsxDEV(W,{parts:p,selection:g},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:195,columnNumber:17},void 0),r.jsxDEV(me,{children:p.map(l=>{var U;const v=(h==null?void 0:h.key)===l.key;return r.jsxDEV(Te,{type:"button",title:((U=l.members)==null?void 0:U.join(", "))??l.name,"aria-label":re(l,a,N),"aria-pressed":be===l.key,$active:v,...ee(g,l.key),children:[r.jsxDEV(Ie,{$color:h&&!v?ae(l.color):l.color},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:209,columnNumber:25},void 0),r.jsxDEV(ce,{children:l.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:216,columnNumber:25},void 0),r.jsxDEV("b",{children:L(l.share,a)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:217,columnNumber:25},void 0)]},l.key,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:200,columnNumber:23},void 0)})},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:196,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:194,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:181,columnNumber:11},void 0),r.jsxDEV(Fe,{action:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:226,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/ShareBarsCard/ShareBarsCard.tsx",lineNumber:149,columnNumber:7},void 0)});try{M.displayName="ShareBarsCard",M.__docgenInfo={description:"",displayName:"ShareBarsCard",props:{}}}catch{}export{M as S};
