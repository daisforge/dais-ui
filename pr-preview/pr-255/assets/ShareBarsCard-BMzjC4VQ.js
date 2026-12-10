import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-COPvLerv.js";import{C as a,g as o,h as s,w as c}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as l,o as u,u as d}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{c as f,l as ee,m as te,p,s as ne,u as m}from"./chartUtils-C3mC2GFU.js";import{a as h,c as g,o as _,t as v}from"./chartCardState-CWK_3dl1.js";import{a as re,c as y,o as ie,s as b}from"./chartCardText-BUuBc711.js";import{U as x,W as S,b as ae,d as C,f as oe,g as se,h as ce,m as le,p as ue,y as w}from"./recharts-Cds3FqSx.js";import{A as de,C as fe,D as pe,E as me,O as he,S as ge,T,_ as _e,a as ve,c as ye,d as be,f as xe,g as E,h as Se,i as Ce,k as we,l as Te,m as D,n as O,o as k,p as A,r as Ee,s as j,t as De,u as Oe,v as ke,w as M,x as Ae,y as je}from"./compositionChart-DI0zvW0B.js";var Me;function Ne(){return(Ne=e((()=>{Me={root:`shareBarsCard_root`}})))()}function Pe(e,t){let n=z(e,t),r=Math.ceil(e/n);if(r<2)return L;let i=r*18-L,a=n===2?32:0,o=t-R-a-i,s=Math.min(t-186,o);return L+Math.max(0,Math.floor(s/r))}var N,P,F,I,Fe,L,R,z,B,Ie,V,Le,Re,H,ze,Be,Ve;function U(){return(U=e((()=>{ge(),k(),u(),c(),o(),S(),r(),N=i.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`,P=i.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${l.x6};
  overflow-wrap: break-word;

  b {
    color: ${a.textAccent};
    font-weight: 600;
  }
`,F=i.div`
  flex-shrink: 0;
  margin-top: ${l.x0};
`,I=i(x)`
  transition: fill 160ms ease-out;
`,Fe=16,L=2,R=80,z=(e,t)=>e*18-L<=t-R?1:2,B=i.div`
  display: grid;
  grid-template-columns: repeat(
    ${({$columns:e=2})=>e},
    minmax(0, 1fr)
  );
  align-content: start;
  min-height: 0;
  gap: ${({$rowGap:e=L})=>e}px ${l.x6};
  /* Легенда чуть дальше от полосы, чем полоса от числа: это подписи, а не график. */
  margin-top: ${l.x2};
  margin-right: ${({$arrow:e=!0,$columns:t=2})=>e&&t===1?l.x20:0};
  margin-bottom: ${({$arrow:e=!0,$columns:t=2})=>e&&t===2?l.x16:0};
  overflow: auto;
`,Ie=i.button`
  ${fe}
  display: flex;
  align-items: center;
  gap: ${l.x3};
  min-width: 0;
  border-radius: ${d.xxs};
  font-size: 12px;
  line-height: ${Fe}px;
  color: ${({$active:e})=>e?a.textPrimary:a.textSecondary};
  font-weight: ${({$active:e})=>e?600:400};

  b {
    flex: none;
    margin-left: auto;
    color: ${({$active:e})=>e?a.textAccent:a.textPrimary};
    font-weight: 600;
  }
`,V=i.span`
  ${Ae}
`,Le=(e,t)=>28+Math.floor(Math.max(0,t-186)/Math.max(1,e)),Re=i(Ce)`
  padding-top: ${({$offset:e})=>e}px;
`,H=i.div`
  display: flex;
  flex: 0 0 ${({$width:e=298})=>e}px;
  flex-direction: column;
  justify-content: center;
`,ze=i.div`
  position: relative;
  overflow: auto;
`,Be=i.div`
  position: absolute;
  inset: 0;
`,Ve=i.button`
  ${fe}
  ${s.textXS}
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
  border-radius: ${d.xxs};

  > span:first-child {
    padding-right: ${l.x2};
    color: ${({$active:e})=>e?a.textPrimary:a.textSecondary};
    font-weight: ${({$active:e})=>e?600:400};
  }

  b {
    grid-column: 3;
    color: ${({$active:e})=>e?a.textAccent:a.textPrimary};
    font-weight: 600;
    text-align: right;
  }

  /* last-of-type: подсказка ДС кладёт в строку свой слой последним потомком. */
  > span:last-of-type {
    grid-column: 4;
    color: ${a.textSecondary};
    text-align: right;
  }
`})))()}function He({data:e,size:t,maxParts:n}){let r=de(n),i=(e?we(e.items,r):r)||r,a=j(E()),o=Se();return t===`m`?(0,W.jsxs)(O,{children:[(0,W.jsx)(H,{"data-chart-placeholder":`share-bars`,$width:a,children:Array.from({length:i},(e,t)=>(0,W.jsx)(Ue,{children:(0,W.jsx)(v,{width:t%2==0?`92%`:`72%`,height:l.x6})},t))}),(0,W.jsx)(Ce,{"data-chart-placeholder":`total`,children:(0,W.jsx)(v,{width:`72%`,height:l.x20})})]}):(0,W.jsxs)(N,{children:[(0,W.jsx)(v,{"data-chart-placeholder":`total`,width:`48%`,height:l.x16}),(0,W.jsx)(F,{children:(0,W.jsx)(v,{"data-chart-placeholder":`share-strip`,width:`100%`,height:l.x6})}),(0,W.jsx)(B,{"data-chart-placeholder":`legend`,$columns:z(i,o),children:Array.from({length:i},(e,t)=>(0,W.jsx)(We,{children:(0,W.jsx)(v,{width:t%2==0?l.x24:l.x20,height:l.x4})},t))})]})}var W,Ue,We;function Ge(){return(Ge=e((()=>{T(),_(),A(),k(),u(),r(),U(),W=n(),Ue=i.div`
  display: flex;
  align-items: center;
  height: ${28}px;
`,We=i.div`
  display: flex;
  align-items: center;
  height: ${l.x8};
`})))()}function Ke(e,t){return t&&e.key!==t.key?me(e.color):e.color}function qe(e,t){let n=t-q*(e.length-1),r=e.reduce((e,t)=>e+t.fraction,0),i=Array(e.length).fill(0),a=e.map(({fraction:e},t)=>({fraction:e,index:t})).sort((e,t)=>e.fraction-t.fraction);for(let{fraction:e,index:t}of a){if(e/r*n>=J)break;i[t]=J,n-=J,r-=e}return e.map(({fraction:e},t)=>i[t]||e/r*n)}function Je({part:e,selection:t,x:n,y:r=0,width:i=0,height:a=0}){return!(i>0)||!(a>0)?null:(0,G.jsxs)(`g`,{onMouseEnter:()=>t.hover(e.key),onClick:()=>t.toggle(e.key),cursor:`pointer`,children:[(0,G.jsx)(`rect`,{x:n,y:r,width:i,height:a,fill:`transparent`}),(0,G.jsx)(I,{x:n,y:r+6,width:i,height:K,radius:Math.min(i/2,K/2),fill:Ke(e,t.active)})]})}function Ye({parts:e,selection:t}){let n=E(),r=(0,Qe.useMemo)(()=>{let t={row:`share`};return qe(e,n).forEach((n,r)=>{t[Y(r)]=n,r<e.length-1&&(t[X(r)]=q)}),[t]},[e,n]);return(0,G.jsx)(F,{onMouseLeave:t.leave,"aria-hidden":`true`,children:(0,G.jsxs)(C,{width:n,height:et,data:r,layout:`vertical`,stackOffset:`expand`,margin:$e,barCategoryGap:0,accessibilityLayer:!1,children:[(0,G.jsx)(ce,{type:`number`,domain:[0,1],hide:!0}),(0,G.jsx)(ue,{type:`category`,dataKey:`row`,hide:!0}),e.flatMap((n,r)=>{let i=(0,G.jsx)(w,{dataKey:Y(r),stackId:`shares`,shape:(0,G.jsx)(Je,{part:n,selection:t}),animationDuration:700},Y(r));return r===e.length-1?[i]:[i,(0,G.jsx)(w,{dataKey:X(r),stackId:`shares`,shape:tt,animationDuration:700},X(r))]})]})})}function Xe({parts:e,selection:t,unit:n,digits:r,valueDigits:i,pitch:a}){let o=j(E()),s=r?44:36,c=Math.max(1,...e.map(({share:e})=>e));return(0,G.jsxs)(ze,{children:[(0,G.jsxs)(C,{width:o,height:a*e.length,data:e,layout:`vertical`,margin:{top:0,bottom:0,left:104,right:s+34+8},barSize:K,accessibilityLayer:!1,"aria-hidden":`true`,children:[(0,G.jsx)(ce,{type:`number`,domain:[0,c],hide:!0}),(0,G.jsx)(ue,{type:`category`,dataKey:`key`,hide:!0}),(0,G.jsx)(w,{dataKey:`share`,shape:({x:n,y:r,width:i,height:a,index:o})=>{let s=e[o];return s?(0,G.jsx)(I,{x:n,y:r,width:i,height:a,radius:K/2,fill:Ke(s,t.active)}):null},minPointSize:K,animationDuration:700})]}),(0,G.jsx)(Be,{children:e.map(e=>(0,G.jsx)(Ze,{part:e,selection:t,shareWidth:s,height:a,unit:n,digits:r,valueDigits:i},e.key))})]})}function Ze({part:e,selection:t,shareWidth:n,height:r,unit:i,digits:a,valueDigits:o}){let s=i?.trim()===`%`?`%`:``,c=M(e.share,a),l=y([he(e),c,te(f(e.value,o),i??``)].join(` · `),{always:!0});return(0,G.jsxs)(Ve,{ref:l.ref,type:`button`,$active:t.active?.key===e.key,$shareWidth:n,$height:r,"aria-label":pe(e,a,i,o),"aria-pressed":t.pinnedKey===e.key,onMouseEnter:l.onMouseEnter,onMouseLeave:l.onMouseLeave,...D(t,e.key),children:[(0,G.jsx)(V,{children:p(e.name)}),(0,G.jsx)(`b`,{children:c}),(0,G.jsxs)(`span`,{children:[f(e.value,o),s]}),l.tooltip]})}var Qe,G,$e,K,et,q,J,tt,Y,X;function nt(){return(nt=e((()=>{T(),b(),A(),k(),m(),Qe=t(),ae(),oe(),se(),le(),U(),G=n(),$e={top:0,right:0,bottom:0,left:0},K=10,et=22,q=3,J=4,tt=()=>(0,G.jsx)(`g`,{}),Y=e=>`part${e}`,X=e=>`gap${e}`})))()}function rt({data:e,action:t,size:n=`s`,shareDigits:r=0,valueDigits:i,initialSelection:a,parts:o}){let s=Te(o,a),{active:c,pinnedKey:l}=s,u=o.reduce((e,t)=>e+t.value,0),d=n===`m`,m=j(E()),h=Se(),g=Le(o.length,h),_=Math.max(0,(h-o.length*g)/2+(g-18)/2),{unit:v,previousTotal:y,comparisonLabel:ie}=e,b=y===void 0?NaN:u-y,x=Number.isFinite(b)&&o.length>0?p([te(ee(b,i),ne(v)),ie].filter(Boolean).join(` `)):null,S=(0,Z.jsxs)(ve,{$wide:d,$percent:!!v?.startsWith(`%`),children:[f(d?u:c?.value??u,i),v&&(0,Z.jsx)(`small`,{children:v})]});return o.length===0?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(ke,{role:`status`,children:`Нет данных`}),(0,Z.jsx)(_e,{action:t})]}):(0,Z.jsxs)(Z.Fragment,{children:[d?(0,Z.jsxs)(O,{children:[(0,Z.jsx)(H,{$width:m,children:(0,Z.jsx)(Xe,{parts:o,selection:s,digits:r,valueDigits:i,unit:v,pitch:g})}),(0,Z.jsxs)(Re,{$offset:_,children:[(0,Z.jsx)(De,{children:`Всего`}),S,x&&(0,Z.jsx)(De,{children:x})]})]}):(0,Z.jsxs)(N,{children:[S,c&&(0,Z.jsx)(Ee,{children:(0,Z.jsxs)(P,{children:[(0,Z.jsx)(`span`,{children:p(c.name)}),(0,Z.jsx)(`b`,{children:M(c.share,r)})]})}),!c&&x&&(0,Z.jsx)(Ee,{children:x}),(0,Z.jsx)(Ye,{parts:o,selection:s}),(0,Z.jsx)(B,{$arrow:!!t,$columns:z(o.length,h),$rowGap:Pe(o.length,h),children:o.map(e=>{let t=c?.key===e.key;return(0,Z.jsxs)(Ie,{type:`button`,"aria-label":pe(e,r,v,i),"aria-pressed":l===e.key,$active:t,...D(s,e.key),children:[(0,Z.jsx)(je,{$color:c&&!t?me(e.color):e.color}),(0,Z.jsx)(re,{as:V,text:e.name,tooltip:he(e),alwaysTooltip:!!e.members}),(0,Z.jsx)(`b`,{children:M(e.share,r)})]},e.key)})})]}),(0,Z.jsx)(_e,{action:t})]})}var it,Z,Q;function $(){return($=e((()=>{T(),_(),ie(),A(),ge(),k(),Oe(),ye(),m(),it=t(),Ne(),U(),Ge(),nt(),Z=n(),Q=(0,it.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,size:s=`s`,stretch:c}=e,l=g(e),u=be(l?void 0:e.data.items,de(e.maxParts),e.shareDigits??0);return(0,Z.jsx)(xe,{ref:t,className:[Me.root,n].filter(Boolean).join(` `),size:s,title:s===`s`?r?.shortTitle??r?.title:r?.title,fullTitle:r?.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,stretch:c,children:l?(0,Z.jsx)(h,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Z.jsx)(He,{data:r,size:s,maxParts:e.maxParts})}):(0,Z.jsx)(rt,{...e,parts:u})})}),Q.displayName=`ShareBarsCard`})))()}export{$ as n,Q as t};