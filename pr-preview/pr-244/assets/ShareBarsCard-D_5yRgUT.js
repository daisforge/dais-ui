import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-CKLGds2-.js";import{C as a,g as o,h as s,w as c}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as l,o as u,u as d}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{a as ee,c as f,d as te,o as p,s as ne}from"./chartUtils-BIAOtGDp.js";import{a as m,c as re,o as h,t as g}from"./chartCardState-C93C4WqK.js";import{U as _,W as ie,b as ae,d as oe,f as se,g as ce,h as v,m as le,p as y,y as b}from"./recharts-DLJGwReV.js";import{C as x,E as S,S as C,T as ue,a as de,b as fe,c as pe,d as me,f as he,g as ge,i as _e,l as ve,m as ye,n as w,o as T,p as E,r as D,s as be,t as O,u as xe,v as Se,w as k,x as A,y as j}from"./compositionChart-tQSTzrgT.js";var M;function N(){return(N=e((()=>{M={root:`shareBarsCard_root`}})))()}var P,F,I,L,R,Ce,z,B,we,Te,Ee;function V(){return(V=e((()=>{j(),T(),u(),c(),o(),ie(),r(),P=i.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`,F=i.span`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${l.x6};
  overflow-wrap: anywhere;

  b {
    color: ${a.textAccent};
    font-weight: 600;
  }
`,I=i.div`
  flex-shrink: 0;
  margin-top: ${l.x1};
`,L=i(_)`
  transition: fill 160ms ease-out;
`,R=i.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  min-height: 0;
  gap: ${l.x2} 14px;
  margin-top: ${l.x2};
  margin-bottom: ${l.x16};
  overflow: auto;
`,Ce=i.button`
  ${fe}
  display: inline-flex;
  align-items: center;
  gap: ${l.x3};
  min-width: 0;
  max-width: 100%;
  border-radius: ${d.xxs};
  font-size: 12px;
  line-height: 18px;
  color: ${({$active:e})=>e?a.textPrimary:a.textSecondary};
  font-weight: ${({$active:e})=>e?600:400};

  b {
    flex: none;
    color: ${({$active:e})=>e?a.textAccent:a.textPrimary};
    font-weight: 600;
  }
`,z=i.span`
  ${Se}
`,B=i.div`
  display: flex;
  flex: 0 0 ${298}px;
  flex-direction: column;
  justify-content: center;
`,we=i.div`
  position: relative;
`,Te=i.div`
  position: absolute;
  inset: 0;
`,Ee=i.button`
  ${fe}
  ${s.textXS}
  letter-spacing: normal;
  line-height: 1.3;
  display: grid;
  width: 100%;
  height: ${28}px;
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

  > span:last-child {
    grid-column: 4;
    color: ${a.textSecondary};
    text-align: right;
  }
`})))()}function De({data:e,size:t,maxParts:n}){let r=S(n),i=(e?ue(e.items,r):r)||r;return t===`m`?(0,H.jsxs)(w,{children:[(0,H.jsx)(B,{"data-chart-placeholder":`share-bars`,children:Array.from({length:i},(e,t)=>(0,H.jsx)(Oe,{children:(0,H.jsx)(g,{width:t%2==0?`92%`:`72%`,height:l.x6})},t))}),(0,H.jsx)(_e,{"data-chart-placeholder":`total`,children:(0,H.jsx)(g,{width:`72%`,height:l.x20})})]}):(0,H.jsxs)(P,{children:[(0,H.jsx)(g,{"data-chart-placeholder":`total`,width:`48%`,height:l.x16}),(0,H.jsx)(I,{children:(0,H.jsx)(g,{"data-chart-placeholder":`share-strip`,width:`100%`,height:l.x6})}),(0,H.jsx)(R,{"data-chart-placeholder":`legend`,children:Array.from({length:i},(e,t)=>(0,H.jsx)(ke,{children:(0,H.jsx)(g,{width:t%2==0?l.x24:l.x20,height:l.x4})},t))})]})}var H,Oe,ke;function Ae(){return(Ae=e((()=>{C(),h(),T(),u(),r(),V(),H=n(),Oe=i.div`
  display: flex;
  align-items: center;
  height: ${28}px;
`,ke=i.div`
  display: flex;
  align-items: center;
  height: ${l.x8};
`})))()}function je(e,t){return t&&e.key!==t.key?x(e.color):e.color}function Me(e){let t=K-q*(e.length-1),n=e.reduce((e,t)=>e+t.fraction,0),r=Array(e.length).fill(0),i=e.map(({fraction:e},t)=>({fraction:e,index:t})).sort((e,t)=>e.fraction-t.fraction);for(let{fraction:e,index:a}of i){if(e/n*t>=J)break;r[a]=J,t-=J,n-=e}return e.map(({fraction:e},i)=>r[i]||e/n*t)}function Ne({part:e,selection:t,x:n,y:r=0,width:i=0,height:a=0}){return!(i>0)||!(a>0)?null:(0,U.jsxs)(`g`,{onMouseEnter:()=>t.hover(e.key),onClick:()=>t.toggle(e.key),cursor:`pointer`,children:[(0,U.jsx)(`rect`,{x:n,y:r,width:i,height:a,fill:`transparent`}),(0,U.jsx)(L,{x:n,y:r+6,width:i,height:G,radius:Math.min(i/2,G/2),fill:je(e,t.active)})]})}function Pe({parts:e,selection:t}){let n=(0,Ie.useMemo)(()=>{let t={row:`share`};return Me(e).forEach((n,r)=>{t[Y(r)]=n,r<e.length-1&&(t[X(r)]=q)}),[t]},[e]);return(0,U.jsx)(I,{onMouseLeave:t.leave,"aria-hidden":`true`,children:(0,U.jsxs)(oe,{width:K,height:Le,data:n,layout:`vertical`,stackOffset:`expand`,margin:W,barCategoryGap:0,accessibilityLayer:!1,children:[(0,U.jsx)(v,{type:`number`,domain:[0,1],hide:!0}),(0,U.jsx)(y,{type:`category`,dataKey:`row`,hide:!0}),e.flatMap((n,r)=>{let i=(0,U.jsx)(b,{dataKey:Y(r),stackId:`shares`,shape:(0,U.jsx)(Ne,{part:n,selection:t}),animationDuration:700},Y(r));return r===e.length-1?[i]:[i,(0,U.jsx)(b,{dataKey:X(r),stackId:`shares`,shape:Re,animationDuration:700},X(r))]})]})})}function Fe({parts:e,selection:t,unit:n,digits:r,valueDigits:i}){let a=r?44:36,o=n?.trim()===`%`?`%`:``,s=Math.max(1,...e.map(({share:e})=>e));return(0,U.jsxs)(we,{children:[(0,U.jsxs)(oe,{width:298,height:28*e.length,data:e,layout:`vertical`,margin:{top:0,bottom:0,left:104,right:a+34+8},barSize:G,accessibilityLayer:!1,"aria-hidden":`true`,children:[(0,U.jsx)(v,{type:`number`,domain:[0,s],hide:!0}),(0,U.jsx)(y,{type:`category`,dataKey:`key`,hide:!0}),(0,U.jsx)(b,{dataKey:`share`,shape:({x:n,y:r,width:i,height:a,index:o})=>{let s=e[o];return s?(0,U.jsx)(L,{x:n,y:r,width:i,height:a,radius:G/2,fill:je(s,t.active)}):null},minPointSize:G,animationDuration:700})]}),(0,U.jsx)(Te,{children:e.map(e=>(0,U.jsxs)(Ee,{type:`button`,title:e.members?.join(`, `)??e.name,$active:t.active?.key===e.key,$shareWidth:a,"aria-label":k(e,r,n,i),"aria-pressed":t.pinnedKey===e.key,...E(t,e.key),children:[(0,U.jsx)(z,{children:e.name}),(0,U.jsx)(`b`,{children:A(e.share,r)}),(0,U.jsxs)(`span`,{children:[p(e.value,i),o]})]},e.key))})]})}var Ie,U,W,G,Le,K,q,J,Re,Y,X;function ze(){return(ze=e((()=>{C(),he(),T(),f(),Ie=t(),ae(),se(),ce(),le(),V(),U=n(),W={top:0,right:0,bottom:0,left:0},G=10,Le=22,K=218,q=3,J=4,Re=()=>(0,U.jsx)(`g`,{}),Y=e=>`part${e}`,X=e=>`gap${e}`})))()}function Be({data:e,action:t,size:n=`s`,shareDigits:r=0,valueDigits:i,initialSelection:a,parts:o}){let s=pe(o,a),{active:c,pinnedKey:l}=s,u=o.reduce((e,t)=>e+t.value,0),d=n===`m`,{unit:f,previousTotal:m,comparisonLabel:re}=e,h=m===void 0?NaN:u-m,g=Number.isFinite(h)&&o.length>0?[te(ne(h,i),ee(f)),re].filter(Boolean).join(` `):null,_=(0,Z.jsxs)(de,{$wide:d,$percent:!!f?.startsWith(`%`),children:[p(d?u:c?.value??u,i),f&&(0,Z.jsx)(`small`,{children:f})]});return(0,Z.jsxs)(Z.Fragment,{children:[d?(0,Z.jsxs)(w,{children:[(0,Z.jsx)(B,{children:o.length>0?(0,Z.jsx)(Fe,{parts:o,selection:s,digits:r,valueDigits:i,unit:f}):(0,Z.jsx)(O,{role:`status`,children:`Нет данных`})}),(0,Z.jsxs)(_e,{children:[(0,Z.jsxs)(O,{children:[`Всего`,e.period&&` ${e.period}`]}),_,g&&(0,Z.jsx)(O,{children:g})]})]}):(0,Z.jsxs)(P,{children:[_,c&&(0,Z.jsx)(D,{children:(0,Z.jsxs)(F,{children:[(0,Z.jsx)(`span`,{children:c.name}),(0,Z.jsx)(`b`,{children:A(c.share,r)})]})}),!c&&g&&(0,Z.jsx)(D,{children:g}),o.length===0&&(0,Z.jsx)(D,{role:`status`,children:`Нет данных`}),o.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Pe,{parts:o,selection:s}),(0,Z.jsx)(R,{children:o.map(e=>{let t=c?.key===e.key;return(0,Z.jsxs)(Ce,{type:`button`,title:e.members?.join(`, `)??e.name,"aria-label":k(e,r,f,i),"aria-pressed":l===e.key,$active:t,...E(s,e.key),children:[(0,Z.jsx)(ge,{$color:c&&!t?x(e.color):e.color}),(0,Z.jsx)(z,{children:e.name}),(0,Z.jsx)(`b`,{children:A(e.share,r)})]},e.key)})})]})]}),(0,Z.jsx)(ye,{action:t})]})}var Ve,Z,Q;function $(){return($=e((()=>{C(),h(),he(),j(),T(),ve(),be(),f(),Ve=t(),N(),V(),Ae(),ze(),Z=n(),Q=(0,Ve.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,size:s=`s`}=e,c=re(e),l=xe(c?void 0:e.data.items,S(e.maxParts),e.shareDigits??0);return(0,Z.jsx)(me,{ref:t,className:[M.root,n].filter(Boolean).join(` `),size:s,title:s===`s`?r?.shortTitle??r?.title:r?.title,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,children:c?(0,Z.jsx)(m,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Z.jsx)(De,{data:r,size:s,maxParts:e.maxParts})}):(0,Z.jsx)(Be,{...e,parts:l})})}),Q.displayName=`ShareBarsCard`})))()}export{$ as n,Q as t};