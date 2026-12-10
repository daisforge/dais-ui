import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-Br9Rli64.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as u,o as d}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{i as f,r as ee}from"./chartColors-C2kIPOEj.js";import{a as te,c as ne,d as p,f as re,l as ie,o as m,s as ae}from"./chartUtils-BIAOtGDp.js";import{a as oe,c as se,n as ce,o as h,r as g,t as _}from"./chartCardState-CPcQ0MhT.js";import{n as le,t as ue}from"./chartPeriodSelect-DTi41nEN.js";import{a as v,c as de,l as fe,o as y,s as b,u as x}from"./chartPresentation-Cfpqgm3R.js";import{A as S,D as C,O as w,S as T,_ as E,a as D,b as O,d as k,f as pe,g as A,h as j,i as M,k as N,m as me,o as P,p as F,r as I,v as he,x as L,y as R}from"./recharts-BkWMQ_gb.js";function ge({size:e=`s`,value:t,compare:n,plan:r,series:i,layout:a=`plain`},o=!1){let s=e===`xs`,c=t!=null&&Number.isFinite(t)?t:null,l=c!==null||o&&t===void 0,u=l&&n&&Number.isFinite(n.base)?n:void 0,d=l&&r!=null&&Number.isFinite(r)&&r>0?r:void 0,f=l&&d==null&&i&&i.length>=3?i:void 0;return{compact:s,actual:c,hasMetric:l,compare:u,plan:d,spark:f,bare:s||!l||d!=null||f||a===`plain`?`plain`:u?a:`big`}}var z,_e,ve,ye,B,be,xe,Se,V,Ce,we,Te,Ee,De,H,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,U,W,G,Re,K;function q(){return(q=e((()=>{x(),de(),d(),l(),s(),r(),z=(e,t)=>`color-mix(in oklch, ${e} ${Math.round(t)}%, transparent)`,_e=a(fe).attrs(({$color:e})=>({$cardAccent:e,$glowSpace:`oklch`}))`
  ${b}
  ${i(c.bodyM)}
  display: flex;
  flex-direction: column;
  width: ${250}px;
  height: ${({$compact:e})=>e?120:250}px;
  padding: ${({$compact:e})=>e?u.x6:u.x8} ${u.x8};
  color: ${o.textPrimary};
  font-variant-numeric: tabular-nums;
  letter-spacing: normal;
  overflow: ${({$hasPeriodSelect:e})=>e?`visible`:`hidden`};

  ${({$compact:e})=>e&&i`
      justify-content: space-between;
      gap: ${u.x3};
    `}
`,ve=a.header`
  display: flex;
  align-items: ${({$compact:e})=>e?`center`:`flex-start`};
  justify-content: space-between;
  gap: ${u.x4};
`,ye=a.h4`
  ${({$compact:e})=>i(e?c.bodySBold:c.bodyMBold)}
  display: -webkit-box;
  min-width: 0;
  margin: 0;
  margin-inline-end: auto;
  letter-spacing: normal;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`,B=a.p`
  ${i(c.textXS)}
  margin: 0;
  color: ${o.textSecondary};
  letter-spacing: normal;
`,be=a(B)`
  margin-top: calc(${u.x4} + ${u.x1});
`,xe=a.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${u.x4};
`,Se=a.div`
  min-width: 0;

  ${B} {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,V=a.div`
  display: flex;
  align-items: baseline;
  gap: ${u.x4};
`,Ce=a.span`
  ${({$large:e})=>i(e?c.bodyM:c.bodyS)}
  margin-left: ${({$percent:e})=>e?`1px`:`5px`};
  color: ${o.textSecondary};
  letter-spacing: normal;
  line-height: inherit;
`,we=a.div`
  white-space: nowrap;
  letter-spacing: -0.02em;
  font-size: ${({$size:e})=>e}px;
  line-height: ${({$lineHeight:e})=>e}px;
`,Te=a.div`
  ${i(c.bodyM)}
  color: ${o.textSecondary};
  letter-spacing: normal;
  ${({$compact:e})=>e?`line-height: 34px;`:`text-align: center;`}
`,Ee=a.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
`,De=a.footer`
  ${i(c.textXS)}
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${u.x6};
  padding-top: ${u.x4};
  color: ${o.textSecondary};
  letter-spacing: normal;
`,H=i`
  border: 0;
  padding: 0;
  margin: 0;
  flex: none;

  &:is(button) {
    cursor: pointer;
  }
`,Oe=a.button`
  ${H}
  display: grid;
  place-items: center;
  width: ${({$compact:e})=>e?28:32}px;
  height: ${({$compact:e})=>e?28:32}px;
  border-radius: 50%;
  color: ${({$compact:e,$color:t})=>e?t:o.onDarkTextPrimary};
  background: ${({$compact:e,$color:t})=>e?z(t,16):t};
  box-shadow: ${({$compact:e,$color:t,$glow:n})=>!e&&n>0?`0 ${4*n}px ${20*n}px ${z(t,75*n)}`:`none`};
`,ke=a.span`
  ${H}
  ${i(c.textXS)}
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: ${u.x2};
  max-width: 45%;
  padding: ${u.x2} calc(${u.x4} + ${u.x1});
  border-radius: 999px;
  color: ${o.textPrimary};
  background: ${o.surfaceTransparentSecondary};
  letter-spacing: normal;

  span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  svg {
    flex: none;
  }
`,Ae=a.svg`
  flex: none;
  transform: ${({$up:e})=>e?`none`:`scaleY(-1)`};
`,je=a.span`
  ${({$large:e})=>e&&i(c.bodyS)}
  color: ${({$color:e})=>e};
  display: inline-flex;
  align-items: center;
  gap: ${u.x1};
  letter-spacing: normal;
`,Me=a.span`
  ${i(c.bodyMMedium)}
  color: ${({$color:e})=>e};
  line-height: 34px;
  letter-spacing: normal;
`,Ne=a.span`
  align-self: flex-start;
  margin-top: ${({$large:e})=>e?`10px`:u.x3};
  color: ${({$color:e})=>e};
`,Pe=a.div`
  display: flex;
  align-items: center;
  gap: ${u.x3};
  color: ${({$color:e})=>e};
  white-space: nowrap;
`,Fe=a.span`
  ${i(c.bodyS)}
  align-self: flex-end;
  margin-bottom: 3px;
  letter-spacing: normal;
`,Ie=a(B)`
  margin-top: ${u.x2};
`,Le=a.b`
  color: ${({$color:e})=>e};
  font-weight: 500;
`,U=a.div`
  flex: none;
  margin: ${({$padding:e=0})=>-e}px;
  height: ${({$height:e})=>e==null?`auto`:`${e}px`};
`,W=a.stop`
  stop-color: ${({$color:e})=>e};
`,G=a.div`
  display: grid;
  gap: calc(${u.x4} + ${u.x1});
`,Re=a.div`
  ${i(c.textXS)}
  display: flex;
  justify-content: space-between;
  margin-bottom: ${u.x2};
  color: ${o.textSecondary};
  letter-spacing: normal;
`,K=a.div`
  margin: -1px 0;
`})))()}function ze(e){let{compact:t,hasMetric:n,plan:r,spark:i,bare:a}=ge(e,!0),{sparkShape:o}=e;return t?(0,J.jsxs)(Be,{children:[(0,J.jsxs)(xe,{"data-chart-placeholder":`summary`,children:[(0,J.jsx)(_,{"data-chart-placeholder":`value`,width:n?`54%`:`45%`,height:n?u.x12:u.x8}),i&&(0,J.jsx)(g,{"data-chart-placeholder":`spark`,width:`min(${o===`columns`?66:72}px, 42%)`,height:u.x20})]}),r!=null&&(0,J.jsx)(g,{"data-chart-placeholder":`plan`,width:`100%`,height:u.x6})]}):(0,J.jsxs)(J.Fragment,{children:[n&&a!==`big`&&(0,J.jsx)(Y,{children:(0,J.jsx)(_,{"data-chart-placeholder":`value`,width:`52%`,height:u.x20})}),(0,J.jsxs)(Ee,{children:[!n&&(0,J.jsx)(_,{"data-chart-placeholder":`value`,width:`47%`,height:u.x8}),a===`big`&&(0,J.jsx)(_,{"data-chart-placeholder":`value`,width:`62%`,height:`52px`}),a===`bars`&&(0,J.jsx)(g,{"data-chart-placeholder":`compare-bars`,width:`84%`,height:u.x12}),a===`delta`&&(0,J.jsx)(_,{"data-chart-placeholder":`delta`,width:`52%`,height:u.x12}),i&&(0,J.jsx)(g,{"data-chart-placeholder":`spark`,width:`100%`,height:u.x32}),r!=null&&(0,J.jsx)(g,{"data-chart-placeholder":`plan`,width:`100%`,height:u.x4})]})]})}var J,Be,Y;function Ve(){return(Ve=e((()=>{h(),d(),r(),q(),J=n(),Be=a.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: ${u.x3};
`,Y=a(V)`
  margin-top: ${u.x4};
`})))()}function He({series:e,color:t,glow:n}){let r=(0,X.useId)().replace(/:/g,``),i=e.length-1;return(0,Z.jsx)(U,{"aria-hidden":`true`,children:(0,Z.jsxs)(k,{accessibilityLayer:!1,width:66,height:44,data:e,margin:{top:2,right:2,bottom:0,left:2},barCategoryGap:`12%`,children:[(0,Z.jsx)(`defs`,{children:(0,Z.jsx)(`filter`,{id:`d${r}`,x:`-1`,y:`-1`,width:`3`,height:`3`,children:(0,Z.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:`1.5`,floodColor:t,floodOpacity:n*.9})})}),(0,Z.jsx)(j,{dataKey:`label`,hide:!0}),(0,Z.jsx)(F,{hide:!0,domain:[e=>Math.min(0,e),e=>Math.max(0,e)]}),(0,Z.jsx)(R,{dataKey:`value`,isAnimationActive:!1,shape:({x:e,y:a,width:o,height:s,index:c})=>{let l=Math.min(o/2,3),u=l-.4,d=l*2+.6,f=Math.abs(s),ee=Math.max(1,Math.round(f/d)),te=Math.min(d,f/ee),ne=a+s,p=s<0?1:-1;return(0,Z.jsx)(`g`,{filter:n>0?`url(#d${r})`:void 0,opacity:c===i?1:.92,children:Array.from({length:ee},(n,r)=>(0,Z.jsx)(`circle`,{cx:e+o/2,cy:ne+p*te*(r+.5),r:u,fill:t},r))},c)}})]})})}function Ue({series:e,color:t,ring:n,shape:r}){let i=(0,X.useId)().replace(/:/g,``),a=e.length-1;return(0,Z.jsx)(U,{"aria-hidden":`true`,$padding:16,children:(0,Z.jsxs)(I,{accessibilityLayer:!1,width:104,height:76,data:e,margin:{top:20,right:20,bottom:20,left:16},children:[(0,Z.jsx)(`defs`,{children:(0,Z.jsxs)(`linearGradient`,{id:`m${i}`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,Z.jsx)(`stop`,{offset:`0`,stopColor:t,stopOpacity:Ye}),(0,Z.jsx)(`stop`,{offset:`1`,stopColor:t,stopOpacity:0})]})}),(0,Z.jsx)(j,{dataKey:`label`,hide:!0}),(0,Z.jsx)(F,{hide:!0,domain:[`dataMin`,`dataMax`]}),(0,Z.jsx)(L,{type:`monotone`,dataKey:`value`,stroke:r===`line`?t:`none`,strokeWidth:2,fill:r===`line`?`url(#m${i})`:`none`,isAnimationActive:!1,activeDot:!1,dot:e=>e.index===a?(0,Z.jsx)(v,{cx:e.cx,cy:e.cy,color:t,ring:n,r:3.5},e.index):r===`line`?(0,Z.jsx)(`g`,{},e.index):(0,Z.jsx)(`circle`,{cx:e.cx,cy:e.cy,r:2.4,fill:t,opacity:.85},e.index)})]})})}function We({share:e,color:t,track:n,glow:r,width:i,expected:a,tick:o}){let s=(0,X.useId)().replace(/:/g,``),c=Math.round(Math.max(0,Math.min(e,1))*20),l=Array.from({length:20},(e,t)=>({i:t,y:0}));return(0,Z.jsx)(U,{"aria-hidden":`true`,$padding:6,$height:24,children:(0,Z.jsxs)(D,{accessibilityLayer:!1,width:i+12,height:24,margin:{top:6,right:12,bottom:6,left:12},children:[(0,Z.jsx)(`defs`,{children:(0,Z.jsx)(`filter`,{id:`p${s}`,x:`-1`,y:`-1`,width:`3`,height:`3`,children:(0,Z.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:`1.5`,floodColor:t,floodOpacity:r*.9})})}),(0,Z.jsx)(j,{type:`number`,dataKey:`i`,domain:[0,19],hide:!0}),(0,Z.jsx)(F,{type:`number`,dataKey:`y`,domain:[-1,1],hide:!0}),(0,Z.jsx)(E,{data:l,isAnimationActive:!1,shape:({cx:e,cy:i,index:a})=>{let o=a<c;return(0,Z.jsx)(`circle`,{cx:e,cy:i,r:4,fill:o?t:n,filter:o&&r>0?`url(#p${s})`:void 0})}}),a!=null&&(0,Z.jsx)(N,{x:a*19,ifOverflow:`visible`,shape:({x1:e=0,y1:t=0,y2:n=0})=>{let r=Math.min(Number(t),Number(n)),i=Math.max(Number(t),Number(n));return(0,Z.jsx)(`line`,{x1:e,x2:e,y1:r-3,y2:i+3,stroke:o,strokeWidth:1.5,strokeLinecap:`round`})}})]})})}function Ge([e,t]){let n=e===t,r=n?Math.abs(e)*.1||1:(t-e)*.1;return[e-r,n?t+r:t]}function Ke({series:e,color:t,ring:n,glow:r,width:i}){let a=(0,X.useId)().replace(/:/g,``),o=e.length-1;return(0,Z.jsx)(U,{"aria-hidden":`true`,$padding:16,children:(0,Z.jsxs)(I,{accessibilityLayer:!1,width:i+32,height:96,data:e.map((e,t)=>({...e,index:t})),margin:{top:28,right:26,bottom:18,left:16},children:[(0,Z.jsxs)(`defs`,{children:[(0,Z.jsxs)(`linearGradient`,{id:`f${a}`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,Z.jsx)(`stop`,{offset:`0`,stopColor:t,stopOpacity:Ye}),(0,Z.jsx)(`stop`,{offset:`1`,stopColor:t,stopOpacity:0})]}),(0,Z.jsx)(`filter`,{id:`g${a}`,x:`-0.2`,y:`-1`,width:`1.4`,height:`3`,children:(0,Z.jsx)(`feDropShadow`,{dx:`0`,dy:`3`,stdDeviation:`3`,floodColor:t,floodOpacity:r*.9})})]}),(0,Z.jsx)(j,{dataKey:`index`,hide:!0}),(0,Z.jsx)(F,{hide:!0,domain:Ge}),(0,Z.jsx)(N,{x:o,stroke:t,strokeDasharray:`2 3`,strokeOpacity:.6}),r>0&&(0,Z.jsx)(L,{type:`monotone`,dataKey:`value`,stroke:t,strokeWidth:2,fill:`none`,filter:`url(#g${a})`,isAnimationActive:!1,activeDot:!1,dot:!1}),(0,Z.jsx)(L,{type:`monotone`,dataKey:`value`,stroke:t,strokeWidth:2,fill:`url(#f${a})`,isAnimationActive:!1,activeDot:!1,dot:!1}),(0,Z.jsx)(C,{x:o,y:e[o]?.value,r:4,ifOverflow:`visible`,shape:e=>(0,Z.jsx)(v,{cx:e.cx,cy:e.cy,color:t,ring:n})})]})})}function qe({share:e,color:t,track:n,ring:r,glow:i,expected:a,tick:o,width:s}){let c=(0,X.useId)().replace(/:/g,``),l=Math.max(0,Math.min(e,1))*100;return(0,Z.jsx)(U,{"aria-hidden":`true`,$padding:16,$height:42,children:(0,Z.jsxs)(k,{accessibilityLayer:!1,layout:`vertical`,width:s+32,height:42,data:[{k:`plan`,value:l}],margin:{top:15,right:16,bottom:15,left:16},barCategoryGap:`0%`,children:[(0,Z.jsxs)(`defs`,{children:[(0,Z.jsxs)(`linearGradient`,{id:`t${c}`,x1:`0`,y1:`0`,x2:`1`,y2:`0`,children:[(0,Z.jsx)(W,{offset:`0`,$color:z(t,18)}),(0,Z.jsx)(W,{offset:`1`,$color:t})]}),(0,Z.jsx)(`filter`,{id:`h${c}`,x:`-0.5`,y:`-3`,width:`2`,height:`7`,children:(0,Z.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:9*i,floodColor:t,floodOpacity:.7*i})}),(0,Z.jsx)(`filter`,{id:`k${c}`,x:`-2`,y:`-2`,width:`5`,height:`5`,children:(0,Z.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:7*i,floodColor:t,floodOpacity:.8*i})})]}),(0,Z.jsx)(j,{type:`number`,domain:[0,100],hide:!0}),(0,Z.jsx)(F,{type:`category`,dataKey:`k`,hide:!0}),(0,Z.jsx)(R,{dataKey:`value`,barSize:10,background:{fill:n,radius:5},isAnimationActive:!1,shape:({x:e,y:n,width:a,height:o})=>(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`rect`,{x:e,y:n,width:Math.max(0,a),height:o,rx:o/2,fill:`url(#t${c})`,filter:i>0?`url(#h${c})`:void 0}),(0,Z.jsx)(`circle`,{cx:e+Math.max(0,a),cy:n+o/2,r:6,fill:t,stroke:r,strokeWidth:2,filter:i>0?`url(#k${c})`:void 0})]})}),a!=null&&(0,Z.jsx)(N,{x:a*100,ifOverflow:`visible`,shape:({x1:e=0,y1:t=0,y2:n=0})=>{let r=Math.min(Number(t),Number(n));return(0,Z.jsx)(`rect`,{x:Number(e)-1,y:r-4,width:2,height:Math.abs(Number(n)-Number(t))+8,fill:o,children:(0,Z.jsx)(`title`,{children:`Темп на сегодня`})})}})]})})}function Je({rows:e,width:t}){let n=e.map(e=>e.value),r=Math.min(0,...n),i=Math.max(0,...n),a=[r,r===i?1:i];return(0,Z.jsx)(G,{children:e.map(e=>(0,Z.jsxs)(`div`,{children:[(0,Z.jsxs)(Re,{children:[(0,Z.jsx)(`span`,{children:e.label}),(0,Z.jsx)(`span`,{children:e.text})]}),(0,Z.jsx)(K,{"aria-hidden":`true`,children:(0,Z.jsxs)(k,{accessibilityLayer:!1,layout:`vertical`,width:t,height:10,data:[{k:e.label,value:e.value}],margin:{top:0,right:0,bottom:0,left:0},barCategoryGap:`0%`,children:[(0,Z.jsx)(j,{type:`number`,domain:a,hide:!0}),(0,Z.jsx)(F,{type:`category`,dataKey:`k`,hide:!0}),(0,Z.jsx)(R,{dataKey:`value`,barSize:8,radius:4,fill:e.color,isAnimationActive:!1})]})})]},e.label))})}var X,Z,Ye;function Xe(){return(Xe=e((()=>{y(),X=t(),T(),M(),O(),pe(),w(),S(),he(),P(),A(),me(),q(),Z=n(),Ye=.21})))()}function Ze(e,t,n){let r=e-(t??1),i=re(r,n);return i===`negative`?t==null?n===`down`?`negative`:`neutral`:Math.abs(r)<=.1+2**-52?`warning`:`negative`:i??`neutral`}function Q({up:e,diagonal:t,size:n=14}){return(0,$.jsx)(Ae,{width:n,height:n,viewBox:`0 0 16 16`,"aria-hidden":`true`,$up:e,children:(0,$.jsx)(`path`,{d:t?`M4 12 12 4M6 4h6v6`:`M8 13V3M4 7l4-4 4 4`,fill:`none`,stroke:`currentColor`,strokeWidth:1.6,strokeLinecap:`round`,strokeLinejoin:`round`})})}var Qe,$,$e,et,tt,nt,rt;function it(){return(it=e((()=>{f(),h(),le(),ne(),l(),Qe=t(),q(),Ve(),Xe(),$=n(),$e={positive:o.textPositive,warning:o.textWarning,negative:o.textNegative,neutral:o.textSecondary},et={positive:o.dataGreen,warning:o.dataOrange,negative:o.dataRed},tt=.35,nt=`var(--chart-card-point-ring)`,rt=(0,Qe.forwardRef)((e,t)=>{let{className:n,size:r=`s`,title:i,subtitle:a,value:s,unit:c=``,valueDigits:l,compare:u,better:d,series:f,sparkShape:ne=`line`,plan:re,expected:h,note:g,accent:_=`blue`,periodLabel:le,headerSelect:v,layout:de=`plain`,action:fe}=e,y=se(e),{compact:b,actual:x,compare:S,plan:C,spark:w,bare:T}=ge({size:r,value:s,compare:u,plan:re,series:f,layout:de}),E=le,D=C==null?0:(x??0)/C,O=h!=null&&Number.isFinite(h)?Math.min(1,Math.max(0,h)):void 0,k=Ze(D,O,d),pe=k===`neutral`?o.textPrimary:$e[k],A=S?(x??0)-S.base:0,j=`neutral`;d&&A!==0&&(j=A>0==(d===`up`)?`positive`:`negative`);let M=$e[j],N=C==null?j:k,me=N===`neutral`?ee[_]:et[N],P=x==null?o.dataGray:me,F=S?ie(A,S.base):null,I=F===null?void 0:`${ae(F,1)}%`,he=c.trim()===`%`,L=te(c),R=S?`${p(ae(A,l),L)} ${S.label}`:``,z=m(x??0,l),H=C==null?``:p(m(C,l),c),Ae=C!=null&&b?`из ${H}`:c,U=z.replace(/\D/g,``).length<=4?56:44,W=(e,t,n)=>(0,$.jsxs)(we,{$size:e,$lineHeight:t,children:[z,Ae&&(0,$.jsx)(Ce,{$large:n,$percent:he&&!(C!=null&&b),children:Ae})]}),G=x==null?(0,$.jsx)(Te,{$compact:b,children:`Нет данных`}):W(b?28:40,b?34:46),Re=fe&&(0,$.jsx)(Oe,{type:`button`,"aria-label":fe.label,onClick:()=>fe.onClick(),$compact:b,$color:P,$glow:x==null?0:.6,children:b?(0,$.jsx)(Q,{up:!0,diagonal:!0}):(0,$.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,$.jsx)(`path`,{d:`M3 8h10M9 4l4 4-4 4`,fill:`none`,stroke:`currentColor`,strokeWidth:1.6,strokeLinecap:`round`,strokeLinejoin:`round`})})}),K={className:n,$compact:b,$hasPeriodSelect:!!v,$color:y?o.dataGray:P,$glow:y||x==null?0:void 0,ref:t},q={share:D,color:P,track:o.surfaceTransparentSecondary,glow:tt,width:218,expected:O,tick:o.textSecondary},J=(0,$.jsxs)(ve,{$compact:b,children:[i&&(0,$.jsx)(ye,{$compact:b,children:i}),!i&&e.loadState===`loading`&&(0,$.jsx)(ce,{compact:b}),b&&!y&&Re,v?(0,$.jsx)(ue,{...v}):E&&(0,$.jsx)(ke,{title:E,children:(0,$.jsx)(`span`,{children:E})})]});if(y)return(0,$.jsxs)(_e,{...K,"aria-label":i,children:[J,(0,$.jsx)(oe,{compact:b,loadState:e.loadState,onRetry:e.onRetry,children:(0,$.jsx)(ze,{...e})})]});if(b){let e=a??g;return S&&(e=w&&I?(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(je,{$color:M,children:[(0,$.jsx)(Q,{up:A>=0,size:13}),I]}),` `,S.label]}):R),(0,$.jsxs)(_e,{...K,children:[J,(0,$.jsxs)(xe,{children:[(0,$.jsxs)(Se,{children:[(0,$.jsxs)(V,{children:[G,I&&!w&&(0,$.jsxs)(je,{$color:M,$large:!0,children:[(0,$.jsx)(Q,{up:A>=0}),I]})]}),C==null&&(0,$.jsx)(B,{children:e})]}),w&&(ne===`columns`?(0,$.jsx)(He,{series:w,color:P,glow:tt}):(0,$.jsx)(Ue,{series:w,color:P,ring:nt,shape:ne})),C!=null&&(0,$.jsxs)(Me,{$color:pe,children:[m(D*100,0),`%`]})]}),C!=null&&(0,$.jsx)(We,{...q})]})}let Be=e=>S&&(0,$.jsx)(Ne,{$color:M,$large:e,children:(0,$.jsx)(Q,{up:A>=0,diagonal:!0,size:e?18:14})}),Y=g;return S&&T!==`delta`&&(Y=(0,$.jsxs)($.Fragment,{children:[I&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Le,{$color:M,children:I}),` `]}),R]})),C!=null&&(Y=(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(Le,{$color:pe,children:[m(D*100,0),`% плана`]}),` из `,H,O!=null&&(0,$.jsxs)($.Fragment,{children:[`, по темпу `,m(O*100,0),`%`]})]})),x??(Y=null),(0,$.jsxs)(_e,{...K,children:[J,a&&(0,$.jsx)(be,{children:a}),x!=null&&T!==`big`&&(0,$.jsxs)(V,{children:[G,T!==`delta`&&Be(!1)]}),(0,$.jsxs)(Ee,{children:[x==null&&G,T===`big`&&(0,$.jsxs)(V,{children:[W(U,U+4,!0),Be(!0)]}),T===`bars`&&S&&x!=null&&(0,$.jsx)(Je,{rows:[{label:`Сейчас`,value:x,text:p(m(x,l),c),color:P},{label:`База`,value:S.base,text:p(m(S.base,l),c),color:o.textTertiary}],width:218}),T===`delta`&&S&&(0,$.jsxs)(`div`,{children:[(0,$.jsxs)(Pe,{$color:M,children:[(0,$.jsx)(Q,{up:A>=0,diagonal:!0,size:20}),(0,$.jsx)(we,{as:`span`,$size:28,$lineHeight:32,children:ae(A,l)}),(0,$.jsx)(Fe,{children:L})]}),(0,$.jsxs)(Ie,{children:[I&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Le,{$color:M,children:I}),` `]}),S.label]})]}),w&&(0,$.jsx)(Ke,{series:w,color:P,ring:nt,glow:tt,width:218}),C!=null&&(0,$.jsx)(qe,{...q,ring:nt})]}),(0,$.jsxs)(De,{children:[(0,$.jsx)(`span`,{children:Y}),Re]})]})}),rt.displayName=`KpiCard`})))()}export{it as n,rt as t};