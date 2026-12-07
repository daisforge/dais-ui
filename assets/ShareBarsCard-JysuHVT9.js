import{j as e,r as D}from"./react-DYHuXpTF.js";import{w as E,p as F,e as ue,a as xe,j as T,T as H,v as U,f as B,g as X,d as O,m as Y,u as pe,C as fe,b as ye,V as ge,k as $,N as C,P as je,h as be}from"./compositionChart-BSCgIvmE.js";import{b as g,i as Se,C as we}from"./chartCardState-CqowChjz.js";import{f as G,w as _e,d as $e,a as Ce}from"./chartUtils-CRArHKaZ.js";import{s as h,c as J}from"./constants-l3qHCBZY.js";import{y as W,F as _,E as N,dT as ve}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as u}from"./styled-components-ESRxc3qb.js";import{j as ke,B as Q,X as Z,Y as ee,e as q}from"./recharts-72uke3Hx.js";const Pe={root:"shareBarsCard_root"},te=u.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`,Be=u.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${h.x6};
  overflow-wrap: anywhere;

  b {
    color: ${W};
    font-weight: 600;
  }
`,re=u.div`
  flex-shrink: 0;
  margin-top: ${h.x1};
`,ae=u(ke)`
  transition: fill 160ms ease-out;
`,ne=u.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  min-height: 0;
  gap: ${h.x2} 14px;
  margin-top: ${h.x2};
  margin-bottom: ${h.x16};
  overflow: auto;
`,Ne=u.button`
  ${F}
  display: inline-flex;
  align-items: center;
  gap: ${h.x3};
  min-width: 0;
  max-width: 100%;
  border-radius: ${J.xxs};
  font-size: 12px;
  line-height: 18px;
  color: ${({$active:t})=>t?_:N};
  font-weight: ${({$active:t})=>t?600:400};

  b {
    flex: none;
    color: ${({$active:t})=>t?W:_};
    font-weight: 600;
  }
`,ie=u.span`
  ${ue}
`,se=104,oe=34,z=28,le=u.div`
  display: flex;
  flex: 0 0 ${E}px;
  flex-direction: column;
  justify-content: center;
`,qe=u.div`
  position: relative;
`,Ve=u.div`
  position: absolute;
  inset: 0;
`,Le=u.button`
  ${F}
  ${ve}
  letter-spacing: normal;
  line-height: 1.3;
  display: grid;
  width: 100%;
  height: ${z}px;
  grid-template-columns:
    ${se}px minmax(0, 1fr)
    ${({$shareWidth:t})=>t+8}px ${oe}px;
  align-items: center;
  border-radius: ${J.xxs};

  > span:first-child {
    padding-right: ${h.x2};
    color: ${({$active:t})=>t?_:N};
    font-weight: ${({$active:t})=>t?600:400};
  }

  b {
    grid-column: 3;
    color: ${({$active:t})=>t?W:_};
    font-weight: 600;
    text-align: right;
  }

  > span:last-child {
    grid-column: 4;
    color: ${N};
    text-align: right;
  }
`,Ke=u.div`
  display: flex;
  align-items: center;
  height: ${z}px;
`,Re=u.div`
  display: flex;
  align-items: center;
  height: ${h.x8};
`;function V({data:t,size:s,maxParts:o}){const r=U(o),a=(t?xe(t.items,r):r)||r;return s==="m"?e.jsxs(T,{children:[e.jsx(le,{"data-chart-placeholder":"share-bars",children:Array.from({length:a},(i,c)=>e.jsx(Ke,{children:e.jsx(g,{width:c%2===0?"92%":"72%",height:h.x6})},c))}),e.jsx(H,{"data-chart-placeholder":"total",children:e.jsx(g,{width:"72%",height:h.x20})})]}):e.jsxs(te,{children:[e.jsx(g,{"data-chart-placeholder":"total",width:"48%",height:h.x16}),e.jsx(re,{children:e.jsx(g,{"data-chart-placeholder":"share-strip",width:"100%",height:h.x6})}),e.jsx(ne,{"data-chart-placeholder":"legend",children:Array.from({length:a},(i,c)=>e.jsx(Re,{children:e.jsx(g,{width:c%2===0?h.x24:h.x20,height:h.x4})},c))})]})}try{V.displayName="ShareBarsCardSkeleton",V.__docgenInfo={description:"",displayName:"ShareBarsCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"unknown"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"unknown"}},maxParts:{defaultValue:null,description:"",name:"maxParts",required:!0,type:{name:"unknown"}}}}}catch{}const We={top:0,right:0,bottom:0,left:0},y=10,ce=22,de=218,he=3,v=4;function me(t,s){return s&&t.key!==s.key?Y(t.color):t.color}function ze(t){let s=de-he*(t.length-1),o=t.reduce((a,i)=>a+i.fraction,0);const r=Array(t.length).fill(0),n=t.map(({fraction:a},i)=>({fraction:a,index:i})).sort((a,i)=>a.fraction-i.fraction);for(const{fraction:a,index:i}of n){if(a/o*s>=v)break;r[i]=v,s-=v,o-=a}return t.map(({fraction:a},i)=>r[i]||a/o*s)}const Ae=()=>e.jsx("g",{}),k=t=>`part${t}`,P=t=>`gap${t}`;function Ie({part:t,selection:s,x:o,y:r=0,width:n=0,height:a=0}){return!(n>0)||!(a>0)?null:e.jsxs("g",{onMouseEnter:()=>s.hover(t.key),onClick:()=>s.toggle(t.key),cursor:"pointer",children:[e.jsx("rect",{x:o,y:r,width:n,height:a,fill:"transparent"}),e.jsx(ae,{x:o,y:r+(ce-y)/2,width:n,height:y,radius:Math.min(n/2,y/2),fill:me(t,s.active)})]})}function L({parts:t,selection:s}){const o=D.useMemo(()=>{const r={row:"share"};return ze(t).forEach((n,a)=>{r[k(a)]=n,a<t.length-1&&(r[P(a)]=he)}),[r]},[t]);return e.jsx(re,{onMouseLeave:s.leave,"aria-hidden":"true",children:e.jsxs(Q,{width:de,height:ce,data:o,layout:"vertical",stackOffset:"expand",margin:We,barCategoryGap:0,accessibilityLayer:!1,children:[e.jsx(Z,{type:"number",domain:[0,1],hide:!0}),e.jsx(ee,{type:"category",dataKey:"row",hide:!0}),t.flatMap((r,n)=>{const a=e.jsx(q,{dataKey:k(n),stackId:"shares",shape:e.jsx(Ie,{part:r,selection:s}),animationDuration:700},k(n));return n===t.length-1?[a]:[a,e.jsx(q,{dataKey:P(n),stackId:"shares",shape:Ae,animationDuration:700},P(n))]})]})})}function K({parts:t,selection:s,unit:o,digits:r,valueDigits:n}){const a=r?44:36,i=(o==null?void 0:o.trim())==="%"?"%":"",c=Math.max(1,...t.map(({share:l})=>l)),d=({x:l,y:p,width:f,height:x,index:j})=>{const b=t[j];return b?e.jsx(ae,{x:l,y:p,width:f,height:x,radius:y/2,fill:me(b,s.active)}):null};return e.jsxs(qe,{children:[e.jsxs(Q,{width:E,height:z*t.length,data:t,layout:"vertical",margin:{top:0,bottom:0,left:se,right:a+oe+8},barSize:y,accessibilityLayer:!1,"aria-hidden":"true",children:[e.jsx(Z,{type:"number",domain:[0,c],hide:!0}),e.jsx(ee,{type:"category",dataKey:"key",hide:!0}),e.jsx(q,{dataKey:"share",shape:d,minPointSize:y,animationDuration:700})]}),e.jsx(Ve,{children:t.map(l=>{var p,f;return e.jsxs(Le,{type:"button",title:((p=l.members)==null?void 0:p.join(", "))??l.name,$active:((f=s.active)==null?void 0:f.key)===l.key,$shareWidth:a,"aria-label":O(l,r,o,n),"aria-pressed":s.pinnedKey===l.key,...X(s,l.key),children:[e.jsx(ie,{children:l.name}),e.jsx("b",{children:B(l.share,r)}),e.jsxs("span",{children:[G(l.value,n),i]})]},l.key)})})]})}try{L.displayName="ShareStrip",L.__docgenInfo={description:"",displayName:"ShareStrip",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}}}}}catch{}try{K.displayName="ShareList",K.__docgenInfo={description:"",displayName:"ShareList",props:{parts:{defaultValue:null,description:"",name:"parts",required:!0,type:{name:"CompositionPart[]"}},selection:{defaultValue:null,description:"",name:"selection",required:!0,type:{name:"CompositionSelection"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},digits:{defaultValue:null,description:"",name:"digits",required:!0,type:{name:"enum",value:[{value:"0"},{value:"1"}]}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}}}}}catch{}const R=D.forwardRef((t,s)=>{const{className:o,data:r,headerSelect:n,periodLabel:a,accent:i,size:c="s"}=t,d=Se(t),l=pe(d?void 0:t.data.items,U(t.maxParts),t.shareDigits??0);return e.jsx(fe,{ref:s,className:[Pe.root,o].filter(Boolean).join(" "),size:c,title:c==="s"?(r==null?void 0:r.shortTitle)??(r==null?void 0:r.title):r==null?void 0:r.title,period:a??(r==null?void 0:r.period),headerSelect:n,accent:i,loadState:t.loadState,children:d?e.jsx(we,{loadState:t.loadState,onRetry:t.onRetry,children:e.jsx(V,{data:r,size:c,maxParts:t.maxParts})}):e.jsx(Me,{...t,parts:l})})});R.displayName="ShareBarsCard";function Me({data:t,action:s,size:o="s",shareDigits:r=0,valueDigits:n,initialSelection:a,parts:i}){const c=ye(i,a),{active:d,pinnedKey:l}=c,p=i.reduce((m,w)=>m+w.value,0),f=o==="m",{unit:x,previousTotal:j,comparisonLabel:b}=t,A=j===void 0?NaN:p-j,S=Number.isFinite(A)&&i.length>0?[_e(Ce(A,n),$e(x)),b].filter(Boolean).join(" "):null,I=e.jsxs(ge,{$wide:f,$percent:!!(x!=null&&x.startsWith("%")),children:[G(f?p:(d==null?void 0:d.value)??p,n),x&&e.jsx("small",{children:x})]});return e.jsxs(e.Fragment,{children:[f?e.jsxs(T,{children:[e.jsx(le,{children:i.length>0?e.jsx(K,{parts:i,selection:c,digits:r,valueDigits:n,unit:x}):e.jsx($,{role:"status",children:"Нет данных"})}),e.jsxs(H,{children:[e.jsxs($,{children:["Всего",t.period&&` ${t.period}`]}),I,S&&e.jsx($,{children:S})]})]}):e.jsxs(te,{children:[I,d&&e.jsx(C,{children:e.jsxs(Be,{children:[e.jsx("span",{children:d.name}),e.jsx("b",{children:B(d.share,r)})]})}),!d&&S&&e.jsx(C,{children:S}),i.length===0&&e.jsx(C,{role:"status",children:"Нет данных"}),i.length>0&&e.jsxs(e.Fragment,{children:[e.jsx(L,{parts:i,selection:c}),e.jsx(ne,{children:i.map(m=>{var M;const w=(d==null?void 0:d.key)===m.key;return e.jsxs(Ne,{type:"button",title:((M=m.members)==null?void 0:M.join(", "))??m.name,"aria-label":O(m,r,x,n),"aria-pressed":l===m.key,$active:w,...X(c,m.key),children:[e.jsx(je,{$color:d&&!w?Y(m.color):m.color}),e.jsx(ie,{children:m.name}),e.jsx("b",{children:B(m.share,r)})]},m.key)})})]})]}),e.jsx(be,{action:s})]})}try{R.displayName="ShareBarsCard",R.__docgenInfo={description:"",displayName:"ShareBarsCard",props:{}}}catch{}export{R as S};
