import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-COPvLerv.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as u,o as d}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{i as f,r as ee}from"./chartColors-C2kIPOEj.js";import{c as p,d as te,h as ne,l as re,m as ie,p as m,s as ae,u as oe}from"./chartUtils-C3mC2GFU.js";import{a as se,c as ce,n as le,o as ue,r as h,t as g}from"./chartCardState-D-Lo09W-.js";import{n as de,t as fe}from"./chartPeriodSelect-CryZkMNS.js";import{i as pe,n as me,r as he,t as ge}from"./chartCardText-CnmQDpqU.js";import{c as _e,d as ve,f as ye,h as be,l as _,m as v,p as y,s as b}from"./chartPresentation-CvS_5G2v.js";import{A as x,D as S,O as C,S as xe,_ as Se,a as Ce,b as w,d as T,f as E,g as D,h as O,i as we,k,m as A,o as j,p as M,r as Te,v as N,x as P,y as F}from"./recharts-Cds3FqSx.js";function Ee({size:e=`s`,value:t,compare:n,plan:r,series:i,layout:a=`plain`},o=!1){let s=e===`xs`,c=t!=null&&Number.isFinite(t)?t:null,l=c!==null||o&&t===void 0,u=l&&n&&Number.isFinite(n.base)?n:void 0,d=l&&r!=null&&Number.isFinite(r)&&r>0?r:void 0,f=l&&d==null&&i&&i.length>=3?i:void 0;return{compact:s,actual:c,hasMetric:l,compare:u,plan:d,spark:f,bare:s||!l||d!=null||f||a===`plain`?`plain`:u?a:`big`}}var I,L,R,De,Oe,ke,Ae,je,Me,z,Ne,Pe,Fe,B,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,V,H,U,W,Ze;function G(){return(G=e((()=>{pe(),be(),y(),d(),l(),s(),r(),I=(e,t)=>`color-mix(in oklch, ${e} ${Math.round(t)}%, transparent)`,L=e=>e?120:250,R=28,De=a(v).attrs(({$color:e})=>({$cardAccent:e,$glowSpace:`oklch`}))`
  ${ye}
  ${i(c.bodyM)}
  display: flex;
  flex-direction: column;
  width: ${250}px;
  --chart-card-height: ${({$compact:e})=>L(e)}px;
  height: ${({$compact:e})=>L(e)}px;
  padding: ${({$compact:e})=>e?u.x6:u.x8} ${u.x8};
  color: ${o.textPrimary};
  font-variant-numeric: tabular-nums;
  letter-spacing: normal;
  overflow: ${({$hasPeriodSelect:e})=>e?`visible`:`hidden`};

  ${({$compact:e})=>e&&i`
      justify-content: space-between;
      gap: ${u.x3};
    `}
`,Oe=a.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${u.x4};
  min-height: ${({$compact:e})=>e?`${R}px`:u.x20};
`,ke=a(me)`
  margin-top: ${2}px;
`,Ae=a.div`
  display: flex;
  flex: ${({$grow:e})=>e?`1 1 0`:`none`};
  align-items: center;
  min-width: 0;
  height: ${R}px;
`,je=a.h4`
  ${({$compact:e})=>i(e?c.bodySBold:c.bodyMBold)}
  ${he}
  margin-inline-end: auto;
  letter-spacing: normal;
`,Me=a(je).attrs({$compact:!0})`
  margin-top: ${5}px;
`,z=a.p`
  ${i(c.textXS)}
  margin: 0;
  color: ${o.textSecondary};
  letter-spacing: normal;
`,Ne=a(z)`
  margin-top: calc(${u.x4} + ${u.x1});

  &:empty::before {
    content: '\\00a0';
  }
`,Pe=a.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${u.x4};
`,Fe=a.div`
  flex: 1 1 auto;
  min-width: 0;

  ${z} {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,B=a.div`
  display: flex;
  align-items: baseline;
  gap: ${u.x4};
`,Ie=a.span`
  ${({$large:e})=>i(e?c.bodyM:c.bodyS)}
  margin-left: ${({$percent:e})=>e?`1px`:`5px`};
  color: ${o.textSecondary};
  letter-spacing: normal;
`,Le=a.div`
  position: relative;
  white-space: nowrap;
  letter-spacing: -0.02em;
  font-size: ${({$size:e})=>e}px;
  line-height: ${({$lineHeight:e})=>e}px;
`,Re=a.div`
  ${i(c.bodyM)}
  color: ${o.textSecondary};
  letter-spacing: normal;
  ${({$compact:e})=>e?`line-height: 34px;`:`text-align: center;`}
`,ze=a.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
`,Be=a.footer`
  ${i(c.textXS)}
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${u.x6};
  padding-top: ${u.x4};
  color: ${o.textSecondary};
  letter-spacing: normal;
`,Ve=i`
  border: 0;
  padding: 0;
  margin: 0;
  flex: none;

  &:is(button) {
    cursor: pointer;
  }
`,He=a.button`
  ${Ve}
  display: grid;
  place-items: center;
  width: ${({$compact:e})=>e?R:32}px;
  height: ${({$compact:e})=>e?R:32}px;
  border-radius: 50%;
  color: ${({$compact:e,$color:t})=>e?t:o.onDarkTextPrimary};
  background: ${({$compact:e,$color:t})=>e?I(t,16):t};
  box-shadow: ${({$compact:e,$color:t,$glow:n})=>!e&&n>0?`0 ${4*n}px ${20*n}px ${I(t,75*n)}`:`none`};
`,Ue=a.svg`
  flex: none;
  align-self: center;
  transform: ${({$up:e})=>e?`none`:`scaleY(-1)`};
`,We=a.span`
  ${({$large:e})=>e&&i(c.bodyS)}
  color: ${({$color:e})=>e};
  display: inline-flex;
  align-items: baseline;
  gap: ${u.x1};
  letter-spacing: normal;
`,Ge=a.span`
  ${i(c.bodyMMedium)}
  margin-left: auto;
  color: ${({$color:e})=>e};
  letter-spacing: normal;
`,Ke=a.span`
  position: absolute;
  top: ${({$top:e})=>e};
  line-height: 0;
  color: ${({$color:e})=>e};
`,qe=a.div`
  display: flex;
  align-items: center;
  gap: ${u.x3};
  color: ${({$color:e})=>e};
  white-space: nowrap;
`,Je=a.span`
  ${i(c.bodyS)}
  align-self: flex-end;
  margin-bottom: 3px;
  letter-spacing: normal;
`,Ye=a(z)`
  margin-top: ${u.x2};
`,Xe=a.b`
  color: ${({$color:e})=>e};
  font-weight: 500;
`,V=a.div`
  flex: none;
  margin: ${({$padding:e=0})=>-e}px;
  height: ${({$height:e})=>e==null?`auto`:`${e}px`};
`,H=a.stop`
  stop-color: ${({$color:e})=>e};
`,U=a.div`
  display: grid;
  gap: calc(${u.x4} + ${u.x1});
`,W=a.div`
  ${i(c.textXS)}
  display: flex;
  justify-content: space-between;
  margin-bottom: ${u.x2};
  color: ${o.textSecondary};
  letter-spacing: normal;
`,Ze=a.div`
  margin: -1px 0;
`})))()}function Qe(e){let{compact:t,hasMetric:n,plan:r,spark:i,bare:a}=Ee(e,!0),{sparkShape:o}=e;return t?(0,K.jsxs)($e,{children:[(0,K.jsxs)(Pe,{"data-chart-placeholder":`summary`,children:[(0,K.jsx)(g,{"data-chart-placeholder":`value`,width:n?`54%`:`45%`,height:n?u.x12:u.x8}),i&&(0,K.jsx)(h,{"data-chart-placeholder":`spark`,width:`min(${o===`columns`?66:72}px, 42%)`,height:u.x20})]}),r!=null&&(0,K.jsx)(h,{"data-chart-placeholder":`plan`,width:`100%`,height:u.x6})]}):(0,K.jsxs)(K.Fragment,{children:[n&&a!==`big`&&(0,K.jsx)(q,{children:(0,K.jsx)(g,{"data-chart-placeholder":`value`,width:`52%`,height:u.x20})}),(0,K.jsxs)(ze,{children:[!n&&(0,K.jsx)(g,{"data-chart-placeholder":`value`,width:`47%`,height:u.x8}),a===`big`&&(0,K.jsx)(g,{"data-chart-placeholder":`value`,width:`62%`,height:`52px`}),a===`bars`&&(0,K.jsx)(h,{"data-chart-placeholder":`compare-bars`,width:`84%`,height:u.x12}),a===`delta`&&(0,K.jsx)(g,{"data-chart-placeholder":`delta`,width:`52%`,height:u.x12}),i&&(0,K.jsx)(h,{"data-chart-placeholder":`spark`,width:`100%`,height:u.x32}),r!=null&&(0,K.jsx)(h,{"data-chart-placeholder":`plan`,width:`100%`,height:u.x4})]})]})}var K,$e,q;function et(){return(et=e((()=>{ue(),d(),r(),G(),K=n(),$e=a.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: ${u.x3};
`,q=a(B)`
  margin-top: ${u.x4};
`})))()}function tt({series:e,color:t,glow:n,extraHeight:r=0}){let i=(0,J.useId)().replace(/:/g,``),a=e.length-1;return(0,Y.jsx)(V,{"aria-hidden":`true`,children:(0,Y.jsxs)(T,{accessibilityLayer:!1,width:66,height:44+r,data:e,margin:{top:2,right:2,bottom:0,left:2},barCategoryGap:`12%`,children:[(0,Y.jsx)(`defs`,{children:(0,Y.jsx)(`filter`,{id:`d${i}`,x:`-1`,y:`-1`,width:`3`,height:`3`,children:(0,Y.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:`1.5`,floodColor:t,floodOpacity:n*.9})})}),(0,Y.jsx)(O,{dataKey:`label`,hide:!0}),(0,Y.jsx)(M,{hide:!0,domain:[e=>Math.min(0,e),e=>Math.max(0,e)]}),(0,Y.jsx)(F,{dataKey:`value`,isAnimationActive:!1,shape:({x:e,y:r,width:o,height:s,index:c})=>{let l=Math.min(o/2,3)-.5,u=l*2+2,d=Math.abs(s),f=Math.max(1,Math.floor(d/u+1e-6)),ee=Math.min(u,d/f),p=r+s,te=s<0?1:-1;return(0,Y.jsx)(`g`,{filter:n>0?`url(#d${i})`:void 0,opacity:c===a?1:.92,children:Array.from({length:f},(n,r)=>(0,Y.jsx)(`circle`,{cx:e+o/2,cy:p+te*ee*(r+.5),r:l,fill:t},r))},c)}})]})})}function nt({series:e,color:t,ring:n,shape:r,extraHeight:i=0}){let a=(0,J.useId)().replace(/:/g,``),o=e.length-1;return(0,Y.jsx)(V,{"aria-hidden":`true`,$padding:16,children:(0,Y.jsxs)(Te,{accessibilityLayer:!1,width:104,height:44+i+32,data:e,margin:{top:20,right:20,bottom:20,left:16},children:[(0,Y.jsx)(`defs`,{children:(0,Y.jsxs)(`linearGradient`,{id:`m${a}`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,Y.jsx)(`stop`,{offset:`0`,stopColor:t,stopOpacity:X}),(0,Y.jsx)(`stop`,{offset:`1`,stopColor:t,stopOpacity:0})]})}),(0,Y.jsx)(O,{dataKey:`label`,hide:!0}),(0,Y.jsx)(M,{hide:!0,domain:[`dataMin`,`dataMax`]}),(0,Y.jsx)(P,{type:`monotone`,dataKey:`value`,stroke:r===`line`?t:`none`,strokeWidth:2,fill:r===`line`?`url(#m${a})`:`none`,isAnimationActive:!1,activeDot:!1,dot:e=>e.index===o?(0,Y.jsx)(_,{cx:e.cx,cy:e.cy,color:t,ring:n,r:3.5},e.index):r===`line`?(0,Y.jsx)(`g`,{},e.index):(0,Y.jsx)(`circle`,{cx:e.cx,cy:e.cy,r:2.4,fill:t,opacity:.85},e.index)})]})})}function rt({share:e,color:t,track:n,glow:r,width:i,expected:a,tick:o}){let s=(0,J.useId)().replace(/:/g,``),c=Math.round(Math.max(0,Math.min(e,1))*20),l=Array.from({length:20},(e,t)=>({i:t,y:0}));return(0,Y.jsx)(V,{"aria-hidden":`true`,$padding:6,$height:24,children:(0,Y.jsxs)(Ce,{accessibilityLayer:!1,width:i+12,height:24,margin:{top:6,right:12,bottom:6,left:12},children:[(0,Y.jsx)(`defs`,{children:(0,Y.jsx)(`filter`,{id:`p${s}`,x:`-1`,y:`-1`,width:`3`,height:`3`,children:(0,Y.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:`1.5`,floodColor:t,floodOpacity:r*.9})})}),(0,Y.jsx)(O,{type:`number`,dataKey:`i`,domain:[0,19],hide:!0}),(0,Y.jsx)(M,{type:`number`,dataKey:`y`,domain:[-1,1],hide:!0}),(0,Y.jsx)(Se,{data:l,isAnimationActive:!1,shape:({cx:e,cy:i,index:a})=>{let o=a<c;return(0,Y.jsx)(`circle`,{cx:e,cy:i,r:4,fill:o?t:n,filter:o&&r>0?`url(#p${s})`:void 0})}}),a!=null&&(0,Y.jsx)(k,{x:a*19,ifOverflow:`visible`,shape:({x1:e=0,y1:t=0,y2:n=0})=>{let r=Math.min(Number(t),Number(n)),i=Math.max(Number(t),Number(n));return(0,Y.jsx)(`line`,{x1:e,x2:e,y1:r-3,y2:i+3,stroke:o,strokeWidth:1.5,strokeLinecap:`round`})}})]})})}function it([e,t]){let n=e===t,r=n?Math.abs(e)*.1||1:(t-e)*.1;return[e-r,n?t+r:t]}function at({series:e,color:t,ring:n,glow:r,width:i,extraHeight:a=0}){let o=(0,J.useId)().replace(/:/g,``),s=e.length-1;return(0,Y.jsx)(V,{"aria-hidden":`true`,$padding:16,children:(0,Y.jsxs)(Te,{accessibilityLayer:!1,width:i+32,height:64+a+32,data:e.map((e,t)=>({...e,index:t})),margin:{top:28,right:26,bottom:18,left:16},children:[(0,Y.jsxs)(`defs`,{children:[(0,Y.jsxs)(`linearGradient`,{id:`f${o}`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,Y.jsx)(`stop`,{offset:`0`,stopColor:t,stopOpacity:X}),(0,Y.jsx)(`stop`,{offset:`1`,stopColor:t,stopOpacity:0})]}),(0,Y.jsx)(`filter`,{id:`g${o}`,x:`-0.2`,y:`-1`,width:`1.4`,height:`3`,children:(0,Y.jsx)(`feDropShadow`,{dx:`0`,dy:`3`,stdDeviation:`3`,floodColor:t,floodOpacity:r*.9})})]}),(0,Y.jsx)(O,{dataKey:`index`,hide:!0}),(0,Y.jsx)(M,{hide:!0,domain:it}),(0,Y.jsx)(k,{x:s,stroke:t,strokeWidth:1.5,strokeDasharray:`2 3`}),r>0&&(0,Y.jsx)(P,{type:`monotone`,dataKey:`value`,stroke:t,strokeWidth:2,fill:`none`,filter:`url(#g${o})`,isAnimationActive:!1,activeDot:!1,dot:!1}),(0,Y.jsx)(P,{type:`monotone`,dataKey:`value`,stroke:t,strokeWidth:2,fill:`url(#f${o})`,isAnimationActive:!1,activeDot:!1,dot:!1}),(0,Y.jsx)(S,{x:s,y:e[s]?.value,r:4,ifOverflow:`visible`,shape:e=>(0,Y.jsx)(_,{cx:e.cx,cy:e.cy,color:t,ring:n})})]})})}function ot({share:e,color:t,track:n,ring:r,glow:i,expected:a,tick:o,width:s}){let c=(0,J.useId)().replace(/:/g,``),l=Math.max(0,Math.min(e,1))*100;return(0,Y.jsx)(V,{"aria-hidden":`true`,$padding:16,$height:42,children:(0,Y.jsxs)(T,{accessibilityLayer:!1,layout:`vertical`,width:s+32,height:42,data:[{k:`plan`,value:l}],margin:{top:15,right:16,bottom:15,left:16},barCategoryGap:`0%`,children:[(0,Y.jsxs)(`defs`,{children:[(0,Y.jsxs)(`linearGradient`,{id:`t${c}`,x1:`0`,y1:`0`,x2:`1`,y2:`0`,children:[(0,Y.jsx)(H,{offset:`0`,$color:I(t,18)}),(0,Y.jsx)(H,{offset:`1`,$color:t})]}),(0,Y.jsx)(`filter`,{id:`h${c}`,x:`-0.5`,y:`-3`,width:`2`,height:`7`,children:(0,Y.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:9*i,floodColor:t,floodOpacity:.7*i})}),(0,Y.jsx)(`filter`,{id:`k${c}`,x:`-2`,y:`-2`,width:`5`,height:`5`,children:(0,Y.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:7*i,floodColor:t,floodOpacity:.8*i})})]}),(0,Y.jsx)(O,{type:`number`,domain:[0,100],hide:!0}),(0,Y.jsx)(M,{type:`category`,dataKey:`k`,hide:!0}),(0,Y.jsx)(F,{dataKey:`value`,barSize:10,background:{fill:n,radius:5},isAnimationActive:!1,shape:({x:e,y:n,width:a,height:o})=>(0,Y.jsxs)(`g`,{children:[(0,Y.jsx)(`rect`,{x:e,y:n,width:Math.max(0,a),height:o,rx:o/2,fill:`url(#t${c})`,filter:i>0?`url(#h${c})`:void 0}),(0,Y.jsx)(`circle`,{cx:e+Math.max(0,a),cy:n+o/2,r:6,fill:t,stroke:r,strokeWidth:2,filter:i>0?`url(#k${c})`:void 0})]})}),a!=null&&(0,Y.jsx)(k,{x:a*100,ifOverflow:`visible`,shape:({x1:e=0,y1:t=0,y2:n=0})=>{let r=Math.min(Number(t),Number(n));return(0,Y.jsx)(`rect`,{x:Number(e)-1,y:r-4,width:2,height:Math.abs(Number(n)-Number(t))+8,fill:o,children:(0,Y.jsx)(`title`,{children:`Темп на сегодня`})})}})]})})}function st({rows:e,width:t}){let n=e.map(e=>e.value),r=Math.min(0,...n),i=Math.max(0,...n),a=[r,r===i?1:i];return(0,Y.jsx)(U,{children:e.map(e=>(0,Y.jsxs)(`div`,{children:[(0,Y.jsxs)(W,{children:[(0,Y.jsx)(`span`,{children:e.label}),(0,Y.jsx)(`span`,{children:e.text})]}),(0,Y.jsx)(Ze,{"aria-hidden":`true`,children:(0,Y.jsxs)(T,{accessibilityLayer:!1,layout:`vertical`,width:t,height:10,data:[{k:e.label,value:e.value}],margin:{top:0,right:0,bottom:0,left:0},barCategoryGap:`0%`,children:[(0,Y.jsx)(O,{type:`number`,domain:a,hide:!0}),(0,Y.jsx)(M,{type:`category`,dataKey:`k`,hide:!0}),(0,Y.jsx)(F,{dataKey:`value`,barSize:8,radius:4,fill:e.color,isAnimationActive:!1})]})})]},e.label))})}var J,Y,X;function Z(){return(Z=e((()=>{ve(),J=t(),xe(),we(),w(),E(),C(),x(),N(),j(),D(),A(),G(),Y=n(),X=.21})))()}function ct(e,t,n){let r=e-(t??1),i=ne(r,n);return i===`negative`?t==null?n===`down`?`negative`:`neutral`:Math.abs(r)<=.1+2**-52?`warning`:`negative`:i??`neutral`}function Q({up:e,diagonal:t,size:n=14}){return(0,$.jsx)(Ue,{width:n,height:n,viewBox:`0 0 16 16`,"aria-hidden":`true`,$up:e,children:(0,$.jsx)(`path`,{d:t?`M4 12 12 4M6 4h6v6`:`M8 13V3M4 7l4-4 4 4`,fill:`none`,stroke:`currentColor`,strokeWidth:1.6,strokeLinecap:`round`,strokeLinejoin:`round`})})}var lt,$,ut,dt,ft,pt,mt;function ht(){return(ht=e((()=>{f(),ue(),de(),pe(),b(),oe(),d(),l(),lt=t(),G(),et(),Z(),$=n(),ut={positive:o.textPositive,warning:o.textWarning,negative:o.textNegative,neutral:o.textSecondary},dt={positive:o.dataGreen,warning:o.dataOrange,negative:o.dataRed},ft=.35,pt=`var(--chart-card-point-ring)`,mt=(0,lt.forwardRef)((e,t)=>{let{className:n,size:r=`s`,title:i,subtitle:a,value:s,unit:c=``,valueDigits:l,compare:d,better:f,series:ne,sparkShape:oe=`line`,plan:ue,expected:h,note:g,accent:de=`blue`,periodLabel:pe,headerSelect:he,layout:ve=`plain`,action:ye,stretch:be=!1}=e,_=ce(e),{compact:v,actual:y,compare:b,plan:x,spark:S,bare:C}=Ee({size:r,value:s,compare:d,plan:ue,series:ne,layout:ve}),[xe,Se,Ce]=_e({width:250,height:L(v)},be,t),w=Math.max(0,Ce-L(v)),T=pe,E=x==null?0:(y??0)/x,D=h!=null&&Number.isFinite(h)?Math.min(1,Math.max(0,h)):void 0,O=ct(E,D,f),we=O===`neutral`?o.textPrimary:ut[O],k=b?(y??0)-b.base:0,A=`neutral`;f&&k!==0&&(A=k>0==(f===`up`)?`positive`:`negative`);let j=ut[A],M=x==null?A:O,Te=M===`neutral`?ee[de]:dt[M],N=y==null?o.dataGray:Te,P=b?te(k,b.base):null,F=P===null?void 0:`${re(P,1)}%`,I=c.trim()===`%`,R=ae(c),Ve=b?m(`${ie(re(k,l),R)} ${b.label}`):``,Ue=p(y??0,l),V=x==null?``:ie(p(x,I||!Number.isInteger(x)?l:0),c),H=x!=null&&v?`из ${V}`:c,U=Ue.replace(/\D/g,``).length<=4?56:44,W=Se-32,Ze=e=>b&&(0,$.jsx)(Ke,{$color:j,$top:e&&U<56?u.x2:u.x3,children:(0,$.jsx)(Q,{up:k>=0,diagonal:!0,size:e?18:14})}),G=(e,t,n,r)=>(0,$.jsxs)(Le,{$size:e,$lineHeight:t,children:[Ue,(H||r)&&(0,$.jsxs)(Ie,{$large:n,$percent:I&&!(x!=null&&v),children:[r,H]})]}),K=y==null?(0,$.jsx)(Re,{$compact:v,children:`Нет данных`}):G(v?28:40,v?34:46),$e=ye&&(0,$.jsx)(He,{type:`button`,"aria-label":ye.label,onClick:()=>ye.onClick(),$compact:v,$color:N,$glow:y==null?0:.6,children:v?(0,$.jsx)(Q,{up:!0,diagonal:!0}):(0,$.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,$.jsx)(`path`,{d:`M3 8h10M9 4l4 4-4 4`,fill:`none`,stroke:`currentColor`,strokeWidth:1.6,strokeLinecap:`round`,strokeLinejoin:`round`})})}),q={className:n,$compact:v,$hasPeriodSelect:!!he,$color:_?o.dataGray:N,$glow:_||y==null?0:void 0,$stretch:be,ref:xe},et={share:E,color:N,track:o.surfaceTransparentSecondary,glow:ft,width:W,expected:D,tick:o.textSecondary},it=i&&(0,$.jsx)(ge,{as:v?Me:je,text:i,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps}),J=!i&&e.loadState===`loading`&&(0,$.jsx)(le,{compact:v}),Y=he&&(0,$.jsx)(fe,{...he}),X=v?(0,$.jsxs)(Oe,{$compact:!0,children:[it,J&&(0,$.jsx)(Ae,{$grow:!0,children:J}),!_&&$e,Y?(0,$.jsx)(Ae,{children:Y}):T&&(0,$.jsx)(ke,{period:T})]}):(0,$.jsxs)(Oe,{children:[it,J,Y||T&&(0,$.jsx)(me,{period:T})]});if(_)return(0,$.jsxs)(De,{...q,"aria-label":i,children:[X,(0,$.jsx)(se,{compact:v,loadState:e.loadState,onRetry:e.onRetry,children:(0,$.jsx)(Qe,{...e})})]});if(v){let e=m(a??g??``);b&&(e=S&&F?(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(We,{$color:j,children:[(0,$.jsx)(Q,{up:k>=0,size:13}),F]}),` `,m(b.label)]}):Ve);let t=x!=null&&!(I&&x===100)&&(0,$.jsxs)(Ge,{$color:we,children:[p(E*100,0),`%`]});return(0,$.jsxs)(De,{...q,children:[X,(0,$.jsxs)(Pe,{children:[(0,$.jsxs)(Fe,{children:[(0,$.jsxs)(B,{children:[K,F&&!S&&(0,$.jsxs)(We,{$color:j,$large:!0,children:[(0,$.jsx)(Q,{up:k>=0}),F]}),t]}),x==null&&(0,$.jsx)(z,{children:e})]}),S&&(oe===`columns`?(0,$.jsx)(tt,{series:S,color:N,glow:ft,extraHeight:w}):(0,$.jsx)(nt,{series:S,color:N,ring:pt,shape:oe,extraHeight:w}))]}),x!=null&&(0,$.jsx)(rt,{...et})]})}let Z=g&&m(g);return b&&C!==`delta`&&(Z=(0,$.jsxs)($.Fragment,{children:[F&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Xe,{$color:j,children:F}),` `]}),Ve]})),x!=null&&(Z=(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Xe,{$color:we,children:[p(E*100,0),`%`,`\xA0`,`плана`]}),` из\xA0`,V,D!=null&&`, по\u00a0темпу\u00a0${p(D*100,0)}%`]})),y??(Z=null),(0,$.jsxs)(De,{...q,children:[X,(0,$.jsx)(Ne,{children:a&&m(a)}),y!=null&&C!==`big`&&(0,$.jsx)(B,{children:G(40,46,!1,C!==`delta`&&Ze(!1))}),(0,$.jsxs)(ze,{children:[y==null&&K,C===`big`&&(0,$.jsx)(B,{children:G(U,U+4,!0,Ze(!0))}),C===`bars`&&b&&y!=null&&(0,$.jsx)(st,{rows:[{label:`Сейчас`,value:y,text:ie(p(y,l),c),color:N},{label:`База`,value:b.base,text:ie(p(b.base,l),c),color:o.textTertiary}],width:W}),C===`delta`&&b&&(0,$.jsxs)(`div`,{children:[(0,$.jsxs)(qe,{$color:j,children:[(0,$.jsx)(Q,{up:k>=0,diagonal:!0,size:20}),(0,$.jsx)(Le,{as:`span`,$size:28,$lineHeight:32,children:re(k,l)}),(0,$.jsx)(Je,{children:R})]}),(0,$.jsxs)(Ye,{children:[F&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Xe,{$color:j,children:F}),` `]}),m(b.label)]})]}),S&&(0,$.jsx)(at,{series:S,color:N,ring:pt,glow:ft,width:W,extraHeight:w}),x!=null&&(0,$.jsx)(ot,{...et,ring:pt})]}),(0,$.jsxs)(Be,{children:[(0,$.jsx)(`span`,{children:Z}),$e]})]})}),mt.displayName=`KpiCard`})))()}export{ht as n,mt as t};