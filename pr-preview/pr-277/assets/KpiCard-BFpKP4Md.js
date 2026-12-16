import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-BfWV8QfK.js";import{f as o,o as s}from"./constants-hzZtYMlZ.js";import{di as c,ni as l,ri as u,ui as d}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{i as f,r as ee}from"./chartColors-CvliGY_f.js";import{c as p,d as te,h as ne,l as re,m as ie,p as m,s as ae,u as oe}from"./chartUtils-C3mC2GFU.js";import{a as se,c as ce,n as le,o as ue,r as h,t as g}from"./chartCardState-OZ67FYHP.js";import{n as de,t as fe}from"./chartPeriodSelect-rckLPI1Z.js";import{i as pe,n as me,r as _,t as he}from"./chartCardText-d4_w-MeB.js";import{c as ge,d as _e,f as ve,h as ye,l as v,m as y,p as b,s as x}from"./chartPresentation-CXYh6_Vg.js";import{A as S,D as C,O as w,S as be,_ as xe,a as Se,b as Ce,d as T,f as we,g as Te,h as E,i as Ee,k as De,m as D,o as O,p as k,r as A,v as Oe,x as j,y as M}from"./recharts-C2qDk7hx.js";function ke({size:e=`s`,value:t,compare:n,plan:r,series:i,layout:a=`plain`},o=!1){let s=e===`xs`,c=t!=null&&Number.isFinite(t)?t:null,l=c!==null||o&&t===void 0,u=l&&n&&Number.isFinite(n.base)?n:void 0,d=l&&r!=null&&Number.isFinite(r)&&r>0?r:void 0,f=l&&d==null&&i&&i.length>=3?i:void 0;return{compact:s,actual:c,hasMetric:l,compare:u,plan:d,spark:f,bare:s||!l||d!=null||f||a===`plain`?`plain`:u?a:`big`}}var N,P,F,Ae,je,Me,Ne,Pe,Fe,I,Ie,Le,Re,L,ze,Be,Ve,He,Ue,We,Ge,R,Ke,qe,Je,Ye,Xe,Ze,Qe,z,B,V,$e,et,tt;function H(){return(H=e((()=>{pe(),ye(),b(),s(),c(),u(),r(),N=(e,t)=>`color-mix(in oklch, ${e} ${Math.round(t)}%, transparent)`,P=e=>e?120:250,F=28,Ae=a(y).attrs(({$color:e})=>({$cardAccent:e,$glowSpace:`oklch`}))`
  ${ve}
  ${i(l.bodyM)}
  display: flex;
  flex-direction: column;
  width: ${250}px;
  --chart-card-height: ${({$compact:e})=>P(e)}px;
  height: ${({$compact:e})=>P(e)}px;
  padding: ${({$compact:e})=>e?o.x6:o.x8} ${o.x8};
  color: ${d.textPrimary};
  font-variant-numeric: tabular-nums;
  letter-spacing: normal;
  overflow: ${({$hasPeriodSelect:e})=>e?`visible`:`hidden`};

  ${({$compact:e})=>e&&i`
      justify-content: space-between;
      gap: ${o.x3};
    `}
`,je=a.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${o.x4};
  min-height: ${({$compact:e})=>e?`${F}px`:o.x20};
`,Me=a(me)`
  margin-top: ${2}px;
`,Ne=a.div`
  display: flex;
  flex: ${({$grow:e})=>e?`1 1 0`:`none`};
  align-items: center;
  min-width: 0;
  height: ${F}px;
`,Pe=a.h4`
  ${({$compact:e})=>i(e?l.bodySBold:l.bodyMBold)}
  ${_}
  margin-inline-end: auto;
  letter-spacing: normal;
`,Fe=a(Pe).attrs({$compact:!0})`
  margin-top: ${5}px;
`,I=a.p`
  ${i(l.textXS)}
  margin: 0;
  color: ${d.textSecondary};
  letter-spacing: normal;
`,Ie=a(I)`
  margin-top: calc(${o.x4} + ${o.x1});

  &:empty::before {
    content: '\\00a0';
  }
`,Le=a.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${o.x4};
`,Re=a.div`
  flex: 1 1 auto;
  min-width: 0;

  ${I} {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,L=a.div`
  display: flex;
  align-items: baseline;
  gap: ${o.x4};
`,ze=a.span`
  ${({$large:e})=>i(e?l.bodyM:l.bodyS)}
  margin-left: ${({$percent:e})=>e?`1px`:`5px`};
  color: ${d.textSecondary};
  letter-spacing: normal;
`,Be=a.div`
  position: relative;
  white-space: nowrap;
  letter-spacing: -0.02em;
  font-size: ${({$size:e})=>e}px;
  line-height: ${({$lineHeight:e})=>e}px;
`,Ve=a.div`
  ${i(l.bodyM)}
  color: ${d.textSecondary};
  letter-spacing: normal;
  ${({$compact:e})=>e?`line-height: 34px;`:`text-align: center;`}
`,He=a.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
`,Ue=a.footer`
  ${i(l.textXS)}
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${o.x6};
  padding-top: ${o.x4};
  color: ${d.textSecondary};
  letter-spacing: normal;
`,We=i`
  border: 0;
  padding: 0;
  margin: 0;
  flex: none;

  &:is(button) {
    cursor: pointer;
  }
`,Ge=a.button`
  ${We}
  display: grid;
  place-items: center;
  width: ${({$compact:e})=>e?F:32}px;
  height: ${({$compact:e})=>e?F:32}px;
  border-radius: 50%;
  color: ${({$compact:e,$color:t})=>e?t:d.onDarkTextPrimary};
  background: ${({$compact:e,$color:t})=>e?N(t,16):t};
  box-shadow: ${({$compact:e,$color:t,$glow:n})=>!e&&n>0?`0 ${4*n}px ${20*n}px ${N(t,75*n)}`:`none`};
`,R=a.svg`
  flex: none;
  align-self: center;
  transform: ${({$up:e})=>e?`none`:`scaleY(-1)`};
`,Ke=a.span`
  ${({$large:e})=>e&&i(l.bodyS)}
  color: ${({$color:e})=>e};
  display: inline-flex;
  align-items: baseline;
  gap: ${o.x1};
  letter-spacing: normal;
`,qe=a.span`
  ${i(l.bodyMMedium)}
  margin-left: auto;
  color: ${({$color:e})=>e};
  letter-spacing: normal;
`,Je=a.span`
  position: absolute;
  top: ${({$top:e})=>e};
  line-height: 0;
  color: ${({$color:e})=>e};
`,Ye=a.div`
  display: flex;
  align-items: center;
  gap: ${o.x3};
  color: ${({$color:e})=>e};
  white-space: nowrap;
`,Xe=a.span`
  ${i(l.bodyS)}
  align-self: flex-end;
  margin-bottom: 3px;
  letter-spacing: normal;
`,Ze=a(I)`
  margin-top: ${o.x2};
`,Qe=a.b`
  color: ${({$color:e})=>e};
  font-weight: 500;
`,z=a.div`
  flex: none;
  margin: ${({$padding:e=0})=>-e}px;
  height: ${({$height:e})=>e==null?`auto`:`${e}px`};
`,B=a(z)`
  pointer-events: none;
`,V=a.stop`
  stop-color: ${({$color:e})=>e};
`,$e=a.div`
  display: grid;
  gap: calc(${o.x4} + ${o.x1});
`,et=a.div`
  ${i(l.textXS)}
  display: flex;
  justify-content: space-between;
  margin-bottom: ${o.x2};
  color: ${d.textSecondary};
  letter-spacing: normal;
`,tt=a.div`
  margin: -1px 0;
`})))()}function nt(e){let{compact:t,hasMetric:n,plan:r,spark:i,bare:a}=ke(e,!0),{sparkShape:s}=e;return t?(0,U.jsxs)(W,{children:[(0,U.jsxs)(Le,{"data-chart-placeholder":`summary`,children:[(0,U.jsx)(g,{"data-chart-placeholder":`value`,width:n?`54%`:`45%`,height:n?o.x12:o.x8}),i&&(0,U.jsx)(h,{"data-chart-placeholder":`spark`,width:`min(${s===`columns`?66:72}px, 42%)`,height:o.x20})]}),r!=null&&(0,U.jsx)(h,{"data-chart-placeholder":`plan`,width:`100%`,height:o.x6})]}):(0,U.jsxs)(U.Fragment,{children:[n&&a!==`big`&&(0,U.jsx)(G,{children:(0,U.jsx)(g,{"data-chart-placeholder":`value`,width:`52%`,height:o.x20})}),(0,U.jsxs)(He,{children:[!n&&(0,U.jsx)(g,{"data-chart-placeholder":`value`,width:`47%`,height:o.x8}),a===`big`&&(0,U.jsx)(g,{"data-chart-placeholder":`value`,width:`62%`,height:`52px`}),a===`bars`&&(0,U.jsx)(h,{"data-chart-placeholder":`compare-bars`,width:`84%`,height:o.x12}),a===`delta`&&(0,U.jsx)(g,{"data-chart-placeholder":`delta`,width:`52%`,height:o.x12}),i&&(0,U.jsx)(h,{"data-chart-placeholder":`spark`,width:`100%`,height:o.x32}),r!=null&&(0,U.jsx)(h,{"data-chart-placeholder":`plan`,width:`100%`,height:o.x4})]})]})}var U,W,G;function rt(){return(rt=e((()=>{ue(),s(),r(),H(),U=n(),W=a.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: ${o.x3};
`,G=a(L)`
  margin-top: ${o.x4};
`})))()}function it({series:e,color:t,glow:n,extraHeight:r=0}){let i=(0,K.useId)().replace(/:/g,``),a=e.length-1;return(0,q.jsx)(z,{"aria-hidden":`true`,children:(0,q.jsxs)(T,{accessibilityLayer:!1,width:66,height:44+r,data:e,margin:{top:2,right:2,bottom:0,left:2},barCategoryGap:`12%`,children:[(0,q.jsx)(`defs`,{children:(0,q.jsx)(`filter`,{id:`d${i}`,x:`-1`,y:`-1`,width:`3`,height:`3`,children:(0,q.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:`1.5`,floodColor:t,floodOpacity:n*.9})})}),(0,q.jsx)(E,{dataKey:`label`,hide:!0}),(0,q.jsx)(k,{hide:!0,domain:[e=>Math.min(0,e),e=>Math.max(0,e)]}),(0,q.jsx)(M,{dataKey:`value`,isAnimationActive:!1,shape:({x:e,y:r,width:o,height:s,index:c})=>{let l=Math.max(.5,Math.min(o/2,3)-.5),u=l*2+2,d=Math.abs(s),f=Math.max(1,Math.floor(d/u+1e-6)),ee=Math.min(u,d/f),p=r+s,te=s<0?1:-1;return(0,q.jsx)(`g`,{filter:n>0?`url(#d${i})`:void 0,opacity:c===a?1:.92,children:Array.from({length:f},(n,r)=>(0,q.jsx)(`circle`,{cx:e+o/2,cy:p+te*ee*(r+.5),r:l,fill:t},r))},c)}})]})})}function at({series:e,color:t,ring:n,shape:r,extraHeight:i=0}){let a=(0,K.useId)().replace(/:/g,``),o=e.length-1;return(0,q.jsx)(z,{"aria-hidden":`true`,$padding:16,children:(0,q.jsxs)(A,{accessibilityLayer:!1,width:104,height:44+i+32,data:e,margin:{top:20,right:20,bottom:20,left:16},children:[(0,q.jsx)(`defs`,{children:(0,q.jsxs)(`linearGradient`,{id:`m${a}`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,q.jsx)(`stop`,{offset:`0`,stopColor:t,stopOpacity:J}),(0,q.jsx)(`stop`,{offset:`1`,stopColor:t,stopOpacity:0})]})}),(0,q.jsx)(E,{dataKey:`label`,hide:!0}),(0,q.jsx)(k,{hide:!0,domain:[`dataMin`,`dataMax`]}),(0,q.jsx)(j,{type:`monotone`,dataKey:`value`,stroke:r===`line`?t:`none`,strokeWidth:2,fill:r===`line`?`url(#m${a})`:`none`,isAnimationActive:!1,activeDot:!1,dot:e=>e.index===o?(0,q.jsx)(v,{cx:e.cx,cy:e.cy,color:t,ring:n,r:3.5},e.index):r===`line`?(0,q.jsx)(`g`,{},e.index):(0,q.jsx)(`circle`,{cx:e.cx,cy:e.cy,r:2.4,fill:t,opacity:.85},e.index)})]})})}function ot({share:e,color:t,track:n,glow:r,width:i,expected:a,tick:o}){let s=(0,K.useId)().replace(/:/g,``),c=Math.round(Math.max(0,Math.min(e,1))*20),l=Array.from({length:20},(e,t)=>({i:t,y:0}));return(0,q.jsx)(z,{"aria-hidden":`true`,$padding:6,$height:24,children:(0,q.jsxs)(Se,{accessibilityLayer:!1,width:i+12,height:24,margin:{top:6,right:12,bottom:6,left:12},children:[(0,q.jsx)(`defs`,{children:(0,q.jsx)(`filter`,{id:`p${s}`,x:`-1`,y:`-1`,width:`3`,height:`3`,children:(0,q.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:`1.5`,floodColor:t,floodOpacity:r*.9})})}),(0,q.jsx)(E,{type:`number`,dataKey:`i`,domain:[0,19],hide:!0}),(0,q.jsx)(k,{type:`number`,dataKey:`y`,domain:[-1,1],hide:!0}),(0,q.jsx)(xe,{data:l,isAnimationActive:!1,shape:({cx:e,cy:i,index:a})=>{let o=a<c;return(0,q.jsx)(`circle`,{cx:e,cy:i,r:4,fill:o?t:n,filter:o&&r>0?`url(#p${s})`:void 0})}}),a!=null&&(0,q.jsx)(De,{x:a*19,ifOverflow:`visible`,shape:({x1:e=0,y1:t=0,y2:n=0})=>{let r=Math.min(Number(t),Number(n)),i=Math.max(Number(t),Number(n));return(0,q.jsx)(`line`,{x1:e,x2:e,y1:r-3,y2:i+3,stroke:o,strokeWidth:1.5,strokeLinecap:`round`})}})]})})}function st([e,t]){let n=e===t,r=n?Math.abs(e)*.1||1:(t-e)*.1;return[e-r,n?t+r:t]}function ct({series:e,color:t,ring:n,glow:r,width:i,height:a}){let o=(0,K.useId)().replace(/:/g,``),s=e.length-1;return a<=14?null:(0,q.jsx)(B,{"aria-hidden":`true`,$padding:16,children:(0,q.jsxs)(A,{accessibilityLayer:!1,width:i+32,height:a+32,data:e.map((e,t)=>({...e,index:t})),margin:{top:28,right:26,bottom:18,left:16},children:[(0,q.jsxs)(`defs`,{children:[(0,q.jsxs)(`linearGradient`,{id:`f${o}`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,q.jsx)(`stop`,{offset:`0`,stopColor:t,stopOpacity:J}),(0,q.jsx)(`stop`,{offset:`1`,stopColor:t,stopOpacity:0})]}),(0,q.jsx)(`filter`,{id:`g${o}`,x:`-0.2`,y:`-1`,width:`1.4`,height:`3`,children:(0,q.jsx)(`feDropShadow`,{dx:`0`,dy:`3`,stdDeviation:`3`,floodColor:t,floodOpacity:r*.9})})]}),(0,q.jsx)(E,{dataKey:`index`,hide:!0}),(0,q.jsx)(k,{hide:!0,domain:st}),(0,q.jsx)(De,{x:s,stroke:t,strokeWidth:1.5,strokeDasharray:`2 3`}),r>0&&(0,q.jsx)(j,{type:`monotone`,dataKey:`value`,stroke:t,strokeWidth:2,fill:`none`,filter:`url(#g${o})`,isAnimationActive:!1,activeDot:!1,dot:!1}),(0,q.jsx)(j,{type:`monotone`,dataKey:`value`,stroke:t,strokeWidth:2,fill:`url(#f${o})`,isAnimationActive:!1,activeDot:!1,dot:!1}),(0,q.jsx)(C,{x:s,y:e[s]?.value,r:4,ifOverflow:`visible`,shape:e=>(0,q.jsx)(v,{cx:e.cx,cy:e.cy,color:t,ring:n})})]})})}function lt({share:e,color:t,track:n,ring:r,glow:i,expected:a,tick:o,width:s}){let c=(0,K.useId)().replace(/:/g,``),l=Math.max(0,Math.min(e,1))*100;return(0,q.jsx)(z,{"aria-hidden":`true`,$padding:16,$height:42,children:(0,q.jsxs)(T,{accessibilityLayer:!1,layout:`vertical`,width:s+32,height:42,data:[{k:`plan`,value:l}],margin:{top:15,right:16,bottom:15,left:16},barCategoryGap:`0%`,children:[(0,q.jsxs)(`defs`,{children:[(0,q.jsxs)(`linearGradient`,{id:`t${c}`,x1:`0`,y1:`0`,x2:`1`,y2:`0`,children:[(0,q.jsx)(V,{offset:`0`,$color:N(t,18)}),(0,q.jsx)(V,{offset:`1`,$color:t})]}),(0,q.jsx)(`filter`,{id:`h${c}`,x:`-0.5`,y:`-3`,width:`2`,height:`7`,children:(0,q.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:9*i,floodColor:t,floodOpacity:.7*i})}),(0,q.jsx)(`filter`,{id:`k${c}`,x:`-2`,y:`-2`,width:`5`,height:`5`,children:(0,q.jsx)(`feDropShadow`,{dx:`0`,dy:`0`,stdDeviation:7*i,floodColor:t,floodOpacity:.8*i})})]}),(0,q.jsx)(E,{type:`number`,domain:[0,100],hide:!0}),(0,q.jsx)(k,{type:`category`,dataKey:`k`,hide:!0}),(0,q.jsx)(M,{dataKey:`value`,barSize:10,background:{fill:n,radius:5},isAnimationActive:!1,shape:({x:e,y:n,width:a,height:o})=>(0,q.jsxs)(`g`,{children:[(0,q.jsx)(`rect`,{x:e,y:n,width:Math.max(0,a),height:o,rx:o/2,fill:`url(#t${c})`,filter:i>0?`url(#h${c})`:void 0}),(0,q.jsx)(`circle`,{cx:e+Math.max(0,a),cy:n+o/2,r:6,fill:t,stroke:r,strokeWidth:2,filter:i>0?`url(#k${c})`:void 0})]})}),a!=null&&(0,q.jsx)(De,{x:a*100,ifOverflow:`visible`,shape:({x1:e=0,y1:t=0,y2:n=0})=>{let r=Math.min(Number(t),Number(n));return(0,q.jsx)(`rect`,{x:Number(e)-1,y:r-4,width:2,height:Math.abs(Number(n)-Number(t))+8,fill:o,children:(0,q.jsx)(`title`,{children:`Темп на сегодня`})})}})]})})}function ut({rows:e,width:t}){let n=e.map(e=>e.value),r=Math.min(0,...n),i=Math.max(0,...n),a=[r,r===i?1:i];return(0,q.jsx)($e,{children:e.map(e=>(0,q.jsxs)(`div`,{children:[(0,q.jsxs)(et,{children:[(0,q.jsx)(`span`,{children:e.label}),(0,q.jsx)(`span`,{children:e.text})]}),(0,q.jsx)(tt,{"aria-hidden":`true`,children:(0,q.jsxs)(T,{accessibilityLayer:!1,layout:`vertical`,width:t,height:10,data:[{k:e.label,value:e.value}],margin:{top:0,right:0,bottom:0,left:0},barCategoryGap:`0%`,children:[(0,q.jsx)(E,{type:`number`,domain:a,hide:!0}),(0,q.jsx)(k,{type:`category`,dataKey:`k`,hide:!0}),(0,q.jsx)(M,{dataKey:`value`,barSize:8,radius:4,fill:e.color,isAnimationActive:!1})]})})]},e.label))})}var K,q,J;function dt(){return(dt=e((()=>{_e(),K=t(),be(),Ee(),Ce(),we(),w(),S(),Oe(),O(),Te(),D(),H(),q=n(),J=.21})))()}function ft(e,t,n){let r=e-(t??1),i=ne(r,n);return i===`negative`?t==null?n===`down`?`negative`:`neutral`:Math.abs(r)<=.1+2**-52?`warning`:`negative`:i??`neutral`}function Y({up:e,diagonal:t,size:n=14}){return(0,Z.jsx)(R,{width:n,height:n,viewBox:`0 0 16 16`,"aria-hidden":`true`,$up:e,children:(0,Z.jsx)(`path`,{d:t?`M4 12 12 4M6 4h6v6`:`M8 13V3M4 7l4-4 4 4`,fill:`none`,stroke:`currentColor`,strokeWidth:1.6,strokeLinecap:`round`,strokeLinejoin:`round`})})}var X,Z,pt,mt,ht,gt,Q;function $(){return($=e((()=>{f(),ue(),de(),pe(),x(),oe(),s(),c(),X=t(),H(),rt(),dt(),Z=n(),pt={positive:d.textPositive,warning:d.textWarning,negative:d.textNegative,neutral:d.textSecondary},mt={positive:d.dataGreen,warning:d.dataOrange,negative:d.dataRed},ht=.35,gt=`var(--chart-card-point-ring)`,Q=(0,X.forwardRef)((e,t)=>{let{className:n,size:r=`s`,title:i,subtitle:a,value:s,unit:c=``,valueDigits:l,compare:u,better:f,series:ne,sparkShape:oe=`line`,plan:ue,expected:h,note:g,accent:de=`blue`,periodLabel:pe,headerSelect:_,layout:_e=`plain`,action:ve,stretch:ye=!1}=e,v=ce(e),{compact:y,actual:b,compare:x,plan:S,spark:C,bare:w}=ke({size:r,value:s,compare:u,plan:ue,series:ne,layout:_e}),[be,xe,Se]=ge({width:250,height:P(y)},ye,t),Ce=Math.max(0,Se-P(y)),[T,we]=(0,X.useState)(null),[Te,E]=(0,X.useState)(),Ee=64+Ce,De=Math.min(Ee,Te??Ee);(0,X.useEffect)(()=>{if(!T||typeof ResizeObserver>`u`)return;let e=()=>E(T.clientHeight);e();let t=new ResizeObserver(e);return t.observe(T),()=>t.disconnect()},[T]);let D=pe,O=S==null?0:(b??0)/S,k=h!=null&&Number.isFinite(h)?Math.min(1,Math.max(0,h)):void 0,A=ft(O,k,f),Oe=A===`neutral`?d.textPrimary:pt[A],j=x?(b??0)-x.base:0,M=`neutral`;f&&j!==0&&(M=j>0==(f===`up`)?`positive`:`negative`);let N=pt[M],F=S==null?M:A,We=F===`neutral`?ee[de]:mt[F],R=b==null?d.dataGray:We,z=x?te(j,x.base):null,B=z===null?void 0:`${re(z,1)}%`,V=c.trim()===`%`,$e=ae(c),et=x?m(`${ie(re(j,l),$e)} ${x.label}`):``,tt=p(b??0,l),H=S==null?``:ie(p(S,V||!Number.isInteger(S)?l:0),c),U=S!=null&&y?`из ${H}`:c,W=tt.replace(/\D/g,``).length<=4?56:44,G=xe-32,rt=e=>x&&(0,Z.jsx)(Je,{$color:N,$top:e&&W<56?o.x2:o.x3,children:(0,Z.jsx)(Y,{up:j>=0,diagonal:!0,size:e?18:14})}),st=(e,t,n,r)=>(0,Z.jsxs)(Be,{$size:e,$lineHeight:t,children:[tt,(U||r)&&(0,Z.jsxs)(ze,{$large:n,$percent:V&&!(S!=null&&y),children:[r,U]})]}),K=b==null?(0,Z.jsx)(Ve,{$compact:y,children:`Нет данных`}):st(y?28:40,y?34:46),q=ve&&(0,Z.jsx)(Ge,{type:`button`,"aria-label":ve.label,onClick:()=>ve.onClick(),$compact:y,$color:R,$glow:b==null?0:.6,children:y?(0,Z.jsx)(Y,{up:!0,diagonal:!0}):(0,Z.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,Z.jsx)(`path`,{d:`M3 8h10M9 4l4 4-4 4`,fill:`none`,stroke:`currentColor`,strokeWidth:1.6,strokeLinecap:`round`,strokeLinejoin:`round`})})}),J={className:n,$compact:y,$hasPeriodSelect:!!_,$color:v?d.dataGray:R,$glow:v||b==null?0:void 0,$stretch:ye,ref:be},dt={share:O,color:R,track:d.surfaceTransparentSecondary,glow:ht,width:G,expected:k,tick:d.textSecondary},Q=i&&(0,Z.jsx)(he,{as:y?Fe:Pe,text:i,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps}),$=!i&&e.loadState===`loading`&&(0,Z.jsx)(le,{compact:y}),_t=_&&(0,Z.jsx)(fe,{..._}),vt=y?(0,Z.jsxs)(je,{$compact:!0,children:[Q,$&&(0,Z.jsx)(Ne,{$grow:!0,children:$}),!v&&q,_t?(0,Z.jsx)(Ne,{children:_t}):D&&(0,Z.jsx)(Me,{period:D})]}):(0,Z.jsxs)(je,{children:[Q,$,_t||D&&(0,Z.jsx)(me,{period:D})]});if(v)return(0,Z.jsxs)(Ae,{...J,"aria-label":i,children:[vt,(0,Z.jsx)(se,{compact:y,loadState:e.loadState,onRetry:e.onRetry,children:(0,Z.jsx)(nt,{...e})})]});if(y){let e=m(a??g??``);x&&(e=C&&B?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(Ke,{$color:N,children:[(0,Z.jsx)(Y,{up:j>=0,size:13}),B]}),` `,m(x.label)]}):et);let t=S!=null&&!(V&&S===100)&&(0,Z.jsxs)(qe,{$color:Oe,children:[p(O*100,0),`%`]});return(0,Z.jsxs)(Ae,{...J,children:[vt,(0,Z.jsxs)(Le,{children:[(0,Z.jsxs)(Re,{children:[(0,Z.jsxs)(L,{children:[K,B&&!C&&(0,Z.jsxs)(Ke,{$color:N,$large:!0,children:[(0,Z.jsx)(Y,{up:j>=0}),B]}),t]}),S==null&&(0,Z.jsx)(I,{children:e})]}),C&&(oe===`columns`?(0,Z.jsx)(it,{series:C,color:R,glow:ht,extraHeight:Ce}):(0,Z.jsx)(at,{series:C,color:R,ring:gt,shape:oe,extraHeight:Ce}))]}),S!=null&&(0,Z.jsx)(ot,{...dt})]})}let yt=g&&m(g);return x&&w!==`delta`&&(yt=(0,Z.jsxs)(Z.Fragment,{children:[B&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Qe,{$color:N,children:B}),` `]}),et]})),S!=null&&(yt=(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(Qe,{$color:Oe,children:[p(O*100,0),`%`,`\xA0`,`плана`]}),` из\xA0`,H,k!=null&&`, по\u00a0темпу\u00a0${p(k*100,0)}%`]})),b??(yt=null),(0,Z.jsxs)(Ae,{...J,children:[vt,(0,Z.jsx)(Ie,{children:a&&m(a)}),b!=null&&w!==`big`&&(0,Z.jsx)(L,{children:st(40,46,!1,w!==`delta`&&rt(!1))}),(0,Z.jsxs)(He,{ref:C?we:void 0,children:[b==null&&K,w===`big`&&(0,Z.jsx)(L,{children:st(W,W+4,!0,rt(!0))}),w===`bars`&&x&&b!=null&&(0,Z.jsx)(ut,{rows:[{label:`Сейчас`,value:b,text:ie(p(b,l),c),color:R},{label:`База`,value:x.base,text:ie(p(x.base,l),c),color:d.textTertiary}],width:G}),w===`delta`&&x&&(0,Z.jsxs)(`div`,{children:[(0,Z.jsxs)(Ye,{$color:N,children:[(0,Z.jsx)(Y,{up:j>=0,diagonal:!0,size:20}),(0,Z.jsx)(Be,{as:`span`,$size:28,$lineHeight:32,children:re(j,l)}),(0,Z.jsx)(Xe,{children:$e})]}),(0,Z.jsxs)(Ze,{children:[B&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(Qe,{$color:N,children:B}),` `]}),m(x.label)]})]}),C&&(0,Z.jsx)(ct,{series:C,color:R,ring:gt,glow:ht,width:G,height:De}),S!=null&&(0,Z.jsx)(lt,{...dt,ring:gt})]}),(0,Z.jsxs)(Ue,{children:[(0,Z.jsx)(`span`,{children:yt}),q]})]})}),Q.displayName=`KpiCard`})))()}export{$ as n,Q as t};