import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-Ld94tcEN.js";import{c as a,f as o,m as s}from"./constants-k-vhEGuj.js";import{di as c,ni as l,ri as u,ui as d}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{c as f,l as ee,m as te,p,s as ne,u as m}from"./chartUtils-C3mC2GFU.js";import{a as h,c as g,o as _,t as v}from"./chartCardState-2ot00lQL.js";import{a as re,c as y,o as ie,s as b}from"./chartCardText-BPWrOu4U.js";import{U as x,W as S,b as ae,d as oe,f as se,g as ce,h as le,m as ue,p as de,y as C}from"./recharts-BUKfzu_h.js";import{A as fe,C as pe,D as me,E as w,O as he,S as ge,T,_ as E,a as _e,b as ve,d as ye,f as be,g as xe,h as Se,i as Ce,j as D,k as O,l as we,m as k,n as A,o as j,p as Te,r as M,s as N,t as Ee,u as De,v as Oe,w as ke,y as Ae}from"./compositionChart-CqIdQCiu.js";var je;function Me(){return(Me=e((()=>{je={root:`shareBarsCard_root`}})))()}function Ne(e,t){let n=B(e,t),r=Math.ceil(e/n);if(r<2)return R;let i=r*18-R,a=n===2?32:0,o=t-z-a-i,s=Math.min(t-186,o);return R+Math.max(0,Math.floor(s/r))}var P,F,I,L,Pe,R,z,B,V,Fe,H,Ie,Le,U,Re,ze,Be;function W(){return(W=e((()=>{pe(),j(),a(),c(),u(),S(),r(),P=i.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`,F=i.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${s.x6};
  overflow-wrap: anywhere;

  b {
    color: ${d.textAccent};
    font-weight: 600;
  }
`,I=i.div`
  flex-shrink: 0;
  margin-top: ${s.x0};
`,L=i(x)`
  transition: fill 160ms ease-out;
`,Pe=16,R=2,z=80,B=(e,t)=>e*18-R<=t-z?1:2,V=i.div`
  display: grid;
  grid-template-columns: repeat(
    ${({$columns:e=2})=>e},
    minmax(0, 1fr)
  );
  align-content: start;
  min-height: 0;
  gap: ${({$rowGap:e=R})=>e}px ${s.x6};
  /* Легенда чуть дальше от полосы, чем полоса от числа: это подписи, а не график. */
  margin-top: ${s.x2};
  margin-right: ${({$arrow:e=!0,$columns:t=2})=>e&&t===1?s.x20:0};
  margin-bottom: ${({$arrow:e=!0,$columns:t=2})=>e&&t===2?s.x16:0};
  overflow: auto;
`,Fe=i.button`
  ${ke}
  display: flex;
  align-items: center;
  gap: ${s.x3};
  min-width: 0;
  border-radius: ${o.xxs};
  font-size: 12px;
  line-height: ${Pe}px;
  color: ${({$active:e})=>e?d.textPrimary:d.textSecondary};
  font-weight: ${({$active:e})=>e?600:400};

  b {
    flex: none;
    margin-left: auto;
    color: ${({$active:e})=>e?d.textAccent:d.textPrimary};
    font-weight: 600;
  }
`,H=i.span`
  ${ge}
`,Ie=(e,t)=>28+Math.floor(Math.max(0,t-186)/Math.max(1,e)),Le=i(Ce)`
  padding-top: ${({$offset:e})=>e}px;
`,U=i.div`
  display: flex;
  flex: 0 0 ${({$width:e=298})=>e}px;
  flex-direction: column;
  justify-content: center;
`,Re=i.div`
  position: relative;
  overflow: auto;
`,ze=i.div`
  position: absolute;
  inset: 0;
`,Be=i.button`
  ${ke}
  ${l.textXS}
  letter-spacing: normal;
  line-height: 1.3;
  position: relative;
  display: grid;
  width: 100%;
  height: ${({$height:e})=>e}px;
  grid-template-columns:
    ${104}px minmax(0, 1fr)
    ${({$shareWidth:e})=>e+8}px ${34}px;
  align-items: center;
  border-radius: ${o.xxs};

  > span:first-child {
    padding-right: ${s.x2};
    color: ${({$active:e})=>e?d.textPrimary:d.textSecondary};
    font-weight: ${({$active:e})=>e?600:400};
  }

  b {
    grid-column: 3;
    color: ${({$active:e})=>e?d.textAccent:d.textPrimary};
    font-weight: 600;
    text-align: right;
  }

  /* last-of-type: подсказка ДС кладёт в строку свой слой последним потомком. */
  > span:last-of-type {
    grid-column: 4;
    color: ${d.textSecondary};
    text-align: right;
  }
`})))()}function Ve({data:e,size:t,maxParts:n}){let r=D(n),i=(e?fe(e.items,r):r)||r,a=N(E()),o=xe();return t===`m`?(0,G.jsxs)(A,{children:[(0,G.jsx)(U,{"data-chart-placeholder":`share-bars`,$width:a,children:Array.from({length:i},(e,t)=>(0,G.jsx)(He,{children:(0,G.jsx)(v,{width:t%2==0?`92%`:`72%`,height:s.x6})},t))}),(0,G.jsx)(Ce,{"data-chart-placeholder":`total`,children:(0,G.jsx)(v,{width:`72%`,height:s.x20})})]}):(0,G.jsxs)(P,{children:[(0,G.jsx)(v,{"data-chart-placeholder":`total`,width:`48%`,height:s.x16}),(0,G.jsx)(I,{children:(0,G.jsx)(v,{"data-chart-placeholder":`share-strip`,width:`100%`,height:s.x6})}),(0,G.jsx)(V,{"data-chart-placeholder":`legend`,$columns:B(i,o),children:Array.from({length:i},(e,t)=>(0,G.jsx)(Ue,{children:(0,G.jsx)(v,{width:t%2==0?s.x24:s.x20,height:s.x4})},t))})]})}var G,He,Ue;function We(){return(We=e((()=>{w(),_(),k(),j(),a(),r(),W(),G=n(),He=i.div`
  display: flex;
  align-items: center;
  height: ${28}px;
`,Ue=i.div`
  display: flex;
  align-items: center;
  height: ${s.x8};
`})))()}function Ge(e,t){return t&&e.key!==t.key?me(e.color):e.color}function Ke(e,t){let n=t-J*(e.length-1),r=e.reduce((e,t)=>e+t.fraction,0),i=Array(e.length).fill(0),a=e.map(({fraction:e},t)=>({fraction:e,index:t})).sort((e,t)=>e.fraction-t.fraction);for(let{fraction:e,index:t}of a){if(e/r*n>=Y)break;i[t]=Y,n-=Y,r-=e}return e.map(({fraction:e},t)=>i[t]||e/r*n)}function qe({part:e,selection:t,x:n,y:r=0,width:i=0,height:a=0}){return!(i>0)||!(a>0)?null:(0,K.jsxs)(`g`,{onMouseEnter:()=>t.hover(e.key),onClick:()=>t.toggle(e.key),cursor:`pointer`,children:[(0,K.jsx)(`rect`,{x:n,y:r,width:i,height:a,fill:`transparent`}),(0,K.jsx)(L,{x:n,y:r+6,width:i,height:q,radius:Math.min(i/2,q/2),fill:Ge(e,t.active)})]})}function Je({parts:e,selection:t}){let n=E(),r=(0,Ze.useMemo)(()=>{let t={row:`share`};return Ke(e,n).forEach((n,r)=>{t[X(r)]=n,r<e.length-1&&(t[Z(r)]=J)}),[t]},[e,n]);return(0,K.jsx)(I,{onMouseLeave:t.leave,"aria-hidden":`true`,children:(0,K.jsxs)(oe,{width:n,height:$e,data:r,layout:`vertical`,stackOffset:`expand`,margin:Qe,barCategoryGap:0,accessibilityLayer:!1,children:[(0,K.jsx)(le,{type:`number`,domain:[0,1],hide:!0}),(0,K.jsx)(de,{type:`category`,dataKey:`row`,hide:!0}),e.flatMap((n,r)=>{let i=(0,K.jsx)(C,{dataKey:X(r),stackId:`shares`,shape:(0,K.jsx)(qe,{part:n,selection:t}),animationDuration:700},X(r));return r===e.length-1?[i]:[i,(0,K.jsx)(C,{dataKey:Z(r),stackId:`shares`,shape:et,animationDuration:700},Z(r))]})]})})}function Ye({parts:e,selection:t,unit:n,digits:r,valueDigits:i,pitch:a}){let o=N(E()),s=r?44:36,c=Math.max(1,...e.map(({share:e})=>e));return(0,K.jsxs)(Re,{children:[(0,K.jsxs)(oe,{width:o,height:a*e.length,data:e,layout:`vertical`,margin:{top:0,bottom:0,left:104,right:s+34+8},barSize:q,accessibilityLayer:!1,"aria-hidden":`true`,children:[(0,K.jsx)(le,{type:`number`,domain:[0,c],hide:!0}),(0,K.jsx)(de,{type:`category`,dataKey:`key`,hide:!0}),(0,K.jsx)(C,{dataKey:`share`,shape:({x:n,y:r,width:i,height:a,index:o})=>{let s=e[o];return s?(0,K.jsx)(L,{x:n,y:r,width:i,height:a,radius:q/2,fill:Ge(s,t.active)}):null},minPointSize:q,animationDuration:700})]}),(0,K.jsx)(ze,{children:e.map(e=>(0,K.jsx)(Xe,{part:e,selection:t,shareWidth:s,height:a,unit:n,digits:r,valueDigits:i},e.key))})]})}function Xe({part:e,selection:t,shareWidth:n,height:r,unit:i,digits:a,valueDigits:o}){let s=i?.trim()===`%`?`%`:``,c=T(e.share,a),l=y([O(e),c,te(f(e.value,o),i??``)].join(` · `),{always:!0});return(0,K.jsxs)(Be,{ref:l.ref,type:`button`,$active:t.active?.key===e.key,$shareWidth:n,$height:r,"aria-label":he(e,a,i,o),"aria-pressed":t.pinnedKey===e.key,onMouseEnter:l.onMouseEnter,onMouseLeave:l.onMouseLeave,...Se(t,e.key),children:[(0,K.jsx)(H,{children:p(e.name)}),(0,K.jsx)(`b`,{children:c}),(0,K.jsxs)(`span`,{children:[f(e.value,o),s]}),l.tooltip]})}var Ze,K,Qe,q,$e,J,Y,et,X,Z;function tt(){return(tt=e((()=>{w(),b(),k(),j(),m(),Ze=t(),ae(),se(),ce(),ue(),W(),K=n(),Qe={top:0,right:0,bottom:0,left:0},q=10,$e=22,J=3,Y=4,et=()=>(0,K.jsx)(`g`,{}),X=e=>`part${e}`,Z=e=>`gap${e}`})))()}function nt({data:e,action:t,size:n=`s`,shareDigits:r=0,valueDigits:i,initialSelection:a,parts:o}){let s=De(o,a),{active:c,pinnedKey:l}=s,u=o.reduce((e,t)=>e+t.value,0),d=n===`m`,m=N(E()),h=xe(),g=Ie(o.length,h),_=Math.max(0,(h-o.length*g)/2+(g-18)/2),{unit:v,previousTotal:y,comparisonLabel:ie}=e,b=y===void 0?NaN:u-y,x=Number.isFinite(b)&&o.length>0?p([te(ee(b,i),ne(v)),ie].filter(Boolean).join(` `)):null,S=(0,Q.jsxs)(_e,{$wide:d,$percent:!!v?.startsWith(`%`),children:[f(d?u:c?.value??u,i),v&&(0,Q.jsx)(`small`,{children:v})]});return o.length===0?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Ae,{role:`status`,children:`Нет данных`}),(0,Q.jsx)(Oe,{action:t})]}):(0,Q.jsxs)(Q.Fragment,{children:[d?(0,Q.jsxs)(A,{children:[(0,Q.jsx)(U,{$width:m,children:(0,Q.jsx)(Ye,{parts:o,selection:s,digits:r,valueDigits:i,unit:v,pitch:g})}),(0,Q.jsxs)(Le,{$offset:_,children:[(0,Q.jsx)(Ee,{children:`Всего`}),S,x&&(0,Q.jsx)(Ee,{children:x})]})]}):(0,Q.jsxs)(P,{children:[S,c&&(0,Q.jsx)(M,{children:(0,Q.jsxs)(F,{children:[(0,Q.jsx)(`span`,{children:p(c.name)}),(0,Q.jsx)(`b`,{children:T(c.share,r)})]})}),!c&&x&&(0,Q.jsx)(M,{children:x}),(0,Q.jsx)(Je,{parts:o,selection:s}),(0,Q.jsx)(V,{$arrow:!!t,$columns:B(o.length,h),$rowGap:Ne(o.length,h),children:o.map(e=>{let t=c?.key===e.key;return(0,Q.jsxs)(Fe,{type:`button`,"aria-label":he(e,r,v,i),"aria-pressed":l===e.key,$active:t,...Se(s,e.key),children:[(0,Q.jsx)(ve,{$color:c&&!t?me(e.color):e.color}),(0,Q.jsx)(re,{as:H,text:e.name,tooltip:O(e),alwaysTooltip:!!e.members}),(0,Q.jsx)(`b`,{children:T(e.share,r)})]},e.key)})})]}),(0,Q.jsx)(Oe,{action:t})]})}var rt,Q,$;function it(){return(it=e((()=>{w(),_(),ie(),k(),pe(),j(),ye(),we(),m(),rt=t(),Me(),W(),We(),tt(),Q=n(),$=(0,rt.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,size:s=`s`,stretch:c}=e,l=g(e),u=be(l?void 0:e.data.items,D(e.maxParts),e.shareDigits??0);return(0,Q.jsx)(Te,{ref:t,className:[je.root,n].filter(Boolean).join(` `),size:s,title:s===`s`?r?.shortTitle??r?.title:r?.title,fullTitle:r?.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,stretch:c,children:l?(0,Q.jsx)(h,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Q.jsx)(Ve,{data:r,size:s,maxParts:e.maxParts})}):(0,Q.jsx)(nt,{...e,parts:u})})}),$.displayName=`ShareBarsCard`})))()}export{it as n,$ as t};