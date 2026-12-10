import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-5YGsWgMB.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as c,o as l}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{i as u,n as d,r as f,t as p}from"./chartColors-C2kIPOEj.js";import{a as m,c as h,d as g,f as _,l as v,o as y,s as b,t as x}from"./chartUtils-BIAOtGDp.js";import{a as S,c as C,i as w,o as T,r as E,t as D}from"./chartCardState-DOhbPzjs.js";import{n as O,t as k}from"./chartPeriodSelect-7vbMKqxs.js";import{a as A,c as j,i as M,l as N,n as P,o as F,r as I,s as ee,t as te,u as ne}from"./chartPresentation-C_6_1Bat.js";import{A as L,B as re,C as ie,F as ae,I as R,J as oe,N as se,P as ce,R as le,S as ue,X as de,Y as fe,Z as pe,g as me,h as he,k as ge,m as _e,n as z,p as ve,q as ye,t as be,w as xe,x as Se,z as Ce}from"./recharts-usbDJntr.js";function we(e){return e!==void 0&&Number.isInteger(e)&&e>=1&&e<=ke}function Te(e,t){let n=new Map;for(let{month:t,value:r}of e)we(t)&&n.set(t,Number.isFinite(r)?r:null);let r=we(t)?t:Math.max(0,...n.keys());return{rows:Array.from({length:ke},(e,t)=>{let i=t+1;return{month:i,value:i<=r?n.get(i)??null:null}}),currentIndex:r-1}}function Ee(e,t){if(e===null||t===null)return null;let n=e-t;return Number.isFinite(n)?n:null}function De(e,t){let{rows:n,currentIndex:r}=Te(e,t);return n.slice(0,r+1)}function Oe(e,t){let n=Ee(e,t);return n===null||t===null?{delta:null,percent:null}:{delta:n,percent:v(n,t)}}var ke;function B(){return(B=e((()=>{h(),ke=12})))()}function Ae(e){return typeof e==`number`&&Number.isFinite(e)?e:null}function je(e,t){let n=e[t-1]?.fact??null;if(n===null||t===Pe)return;let r=e.slice(Math.max(0,t-Fe),t).flatMap(({month:e,fact:t})=>t===null?[]:[{month:e,fact:t}]);if(r.length<2)return;let i=r.reduce((e,{month:t})=>e+t,0)/r.length,a=r.reduce((e,{fact:t})=>e+t,0)/r.length,o=r.reduce((e,{month:t})=>e+(t-i)**2,0),s=r.reduce((e,{month:t,fact:n})=>e+(t-i)*(n-a),0)/o,c=r.every(({fact:e})=>Number.isInteger(e));for(let r of e.slice(t)){let e=n+s*(r.month-t);r.fc=Ae(c?Math.round(e):e)}}function Me(e){let t=new Map(e.periods.map(e=>[e.month,e])),n=Array.from({length:Pe},(n,r)=>{let i=r+1,a=t.get(i),o=i<=e.currentMonth?Ae(a?.actual):null,s=Ae(a?.plan),c=e.forecastMode===`provided`&&i>e.currentMonth?Ae(a?.forecast):null;return{month:i,fact:o,plan:s,fc:i===e.currentMonth?o:c}});return e.forecastMode!==`provided`&&je(n,e.currentMonth),n}function Ne(e,t){let n=e[e.length-1];return n&&n.month>t?n.fc:null}var Pe,Fe;function Ie(){return(Ie=e((()=>{Pe=12,Fe=6})))()}function Le(e,t,n=!1,r){if(n)return e&&b(e,r)===b(0,r)?void 0:_(e,t);if(t&&e&&Number.isFinite(e))return e>0==(t===`up`)?`positive`:`negative`}function Re(e,t,n=!1,r){let i=Le(e,t,n,r);if(i!==void 0)return i===`positive`?o.dataGreen:o.dataRed}function ze(){return(ze=e((()=>{h(),s()})))()}var Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;function V(){return(V=e((()=>{u(),M(),ne(),j(),l(),s(),r(),Be=a(N).attrs({$cardAccent:`var(--trend-accent)`})`
  --trend-accent: ${({$accent:e,$comparisonColor:t})=>t??(e?f[e]:o.dataBlue)};
  flex: none;
  width: ${({$size:e})=>e===`s`?250:510}px;
  max-width: 100%;
  height: ${({$size:e})=>e===`l`?510:250}px;
  padding: ${c.x8};
  color: ${o.textPrimary};
  font-family: var(
    --plasma-typo-body-font-family,
    'SB Sans Text',
    -apple-system,
    system-ui,
    sans-serif
  );
  font-size: 14px;
  font-weight: 400;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
  overflow: ${({$hasPeriodSelect:e})=>e?`visible`:`hidden`};

  .recharts-wrapper,
  .recharts-surface {
    overflow: visible;
  }

  ${ee}
`,Ve=i`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,He=a.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${c.x4};
`,Ue=a.h4`
  ${Ve}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,We=a.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  max-width: 46%;
  padding: ${c.x2} calc(${c.x4} + ${c.x1});
  border-radius: 999px;
  background: ${o.surfaceTransparentSecondary};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;

  > span {
    ${Ve}
  }
`,Ge=a(I)`
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: ${o.onDarkTextPrimary};
  background: var(--trend-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklab, var(--trend-accent) 45%, transparent);
`,Ke=a.div`
  margin-top: ${c.x4};
`,qe=a.div`
  flex: 1;
  min-height: ${c.x4};
`,Je=a.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${c.x4};
`,Ye=a.div`
  min-width: 0;
`,Xe=a.div`
  flex: none;
  margin-top: ${c.x4};
`,Ze=a.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${c.x8};
  margin-top: auto;
  padding-top: ${c.x8};
`,Qe=a.div`
  display: flex;
  gap: ${c.x8};
  flex: 1;
  min-height: 0;
  margin-top: ${c.x4};
`,$e=a.div`
  flex: 1;
  min-width: 0;
`,et=a.div`
  position: relative;
  display: flex;
  flex: 0 0 min(150px, 42%);
  flex-direction: column;
  justify-content: center;
  min-width: 0;

  > ${Ge} {
    position: absolute;
    inset: auto 0 0 auto;
  }
`,tt=a.div`
  display: flex;
  flex-direction: column;
  gap: ${c.x1};
  min-width: 0;
`,nt=a.div`
  font-size: 14px;
  line-height: 18px;
  color: ${o.textSecondary};
`,rt=a(nt)`
  ${Ve}
`,it=a.div`
  font-size: 12px;
  line-height: 16px;
  color: ${o.textSecondary};
`,at=a(it)`
  margin-top: ${c.x3};
`,ot=a(it)`
  ${Ve}
`,st=a.div`
  font-size: ${({$size:e})=>e}px;
  line-height: ${({$size:e})=>e+2}px;
  letter-spacing: -0.02em;
  white-space: nowrap;

  > span {
    margin-left: calc(${c.x2} + 1px);
    font-size: 14px;
    line-height: 1;
    letter-spacing: 0;
    color: ${o.textSecondary};
  }
`,ct=a.span`
  ${({$positive:e})=>e!==void 0&&i`
      color: ${e?o.textPositive:o.textNegative};
      font-weight: 600;
    `}
`,lt=a.div`
  width: 100%;
  min-width: 0;
  height: ${({$height:e})=>e}px;

  .trend-series-hit {
    cursor: pointer;
  }

  .trend-colored-tail .recharts-line-curve {
    clip-path: ${({$clipId:e})=>e?`url(#${e})`:`none`};
  }
`,ut=a(lt)`
  display: grid;
  place-items: center;
  color: ${o.textSecondary};
`,dt=a.g`
  cursor: pointer;
`,ft=a.text`
  cursor: ${({$selectable:e})=>e?`pointer`:`inherit`};
`,pt=a.g`
  cursor: pointer;
`,mt=a.div`
  display: flex;
  gap: ${c.x2};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
`,ht=a.span`
  ${Ve}
  color: ${({$dim:e})=>e?`inherit`:o.textPrimary};
  font-weight: 600;
`,gt=a.span`
  ${Ve}
  flex: 1 1 0;
  color: ${({$dim:e})=>e?`inherit`:o.textSecondary};
`})))()}var _t,vt;function yt(){return(yt=e((()=>{l(),s(),r(),V(),_t=a.span`
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({$color:e})=>e};
`,vt=a(Be)`
  &[data-variant='pair'][data-slot='l'] {
    padding: ${c.x10};
  }

  .trend-pair-body {
    position: relative;
    display: grid;
    flex: 1;
    min-height: 0;
    grid-template-columns: minmax(0, 1fr) 32px;
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' '. .' 'readout open';
    column-gap: 8px;
    margin-top: 8px;
  }

  .trend-pair-plot {
    grid-area: chart;
    min-width: 0;
  }

  .trend-pair-readout {
    grid-area: readout;
    min-width: 0;
    color: ${o.textSecondary};
    font-size: 12px;
    line-height: 16px;
  }

  .trend-pair-series-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .trend-pair-series-name {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .trend-pair-period,
  .trend-pair-baseline,
  .trend-pair-series-name > span:last-child,
  .trend-pair-value > span,
  .trend-pair-value > small,
  .trend-pair-detail {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .trend-pair-value {
    display: flex;
    align-items: baseline;
    color: ${o.textPrimary};
    font-size: 24px;
    line-height: 26px;
    letter-spacing: -0.02em;
  }

  .trend-pair-value > small {
    max-width: 46%;
    color: ${o.textSecondary};
    font-size: 12px;
    line-height: 1;
    letter-spacing: 0;
  }

  .trend-pair-readout [data-tone='positive'] {
    color: ${o.textPositive};
  }

  .trend-pair-readout [data-tone='negative'] {
    color: ${o.textNegative};
  }

  .trend-pair-detail [data-tone] {
    font-weight: 600;
  }

  .trend-pair-open {
    grid-area: open;
    align-self: end;
  }

  &[data-slot='m'] .trend-pair-body {
    grid-template-columns: minmax(0, 1fr) 150px;
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'chart readout';
    column-gap: 16px;
  }

  &[data-slot='m'] .trend-pair-readout {
    align-self: center;
  }

  &[data-slot='m'] .trend-pair-series-list {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  &[data-slot='m'] .trend-pair-series:last-child .trend-pair-detail {
    padding-right: 36px;
  }

  &[data-slot='m'] .trend-pair-value {
    font-size: 32px;
    line-height: 34px;
  }

  &:is([data-slot='m'], [data-slot='l']) .trend-pair-open {
    position: absolute;
    grid-area: auto;
    bottom: 0;
    right: 0;
  }

  &[data-slot='l'] h4 {
    font-size: 18px;
    line-height: 24px;
  }

  &[data-slot='l'] .trend-pair-body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto;
    grid-template-areas: 'chart' 'readout';
    align-content: space-between;
    row-gap: 12px;
    margin-top: 12px;
  }

  &[data-slot='l'] .trend-pair-readout {
    padding-top: 12px;
    border-top: 1px solid ${o.surfaceTransparentSecondary};
    font-size: 13px;
    line-height: 18px;
  }

  &[data-slot='l'] .trend-pair-readout-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
  }

  &[data-slot='l'] .trend-pair-period {
    color: ${o.textPrimary};
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
  }

  &[data-slot='l'] .trend-pair-series-list {
    gap: 16px;
    padding-right: 44px;
  }

  &[data-slot='l'] .trend-pair-series + .trend-pair-series {
    padding-left: 16px;
    border-left: 1px solid ${o.surfaceTransparentSecondary};
  }

  &[data-slot='l'] .trend-pair-value {
    margin: 2px 0;
    font-size: 36px;
    line-height: 40px;
  }

  &[data-slot='l'] .trend-pair-value > small {
    font-size: 13px;
  }
`})))()}function bt(e){return typeof e!=`number`||!Number.isFinite(e)?e==null?``:String(e):Math.abs(e)>=1e6?Tt.format(e):y(e)}function H(e,t){return g(e,t??``)}function xt(e){return Et[e-1]??``}function St(e){let t=String(e??``).trim().toLowerCase().split(/\s+/).pop()??``;return Et.indexOf(t.replace(/\.$/,``))}function Ct(e){let t=St(e);return t>=0?Dt[t]:String(e??``)}function wt(e){let t=Et.indexOf(e);return t>=0?Dt[t]:e}var Tt,Et,Dt;function U(){return(U=e((()=>{h(),Tt=new Intl.NumberFormat(`ru-RU`,{notation:`compact`,maximumFractionDigits:1}),Et=[`янв`,`фев`,`мар`,`апр`,`май`,`июн`,`июл`,`авг`,`сен`,`окт`,`ноя`,`дек`],Dt=[`Январь`,`Февраль`,`Март`,`Апрель`,`Май`,`Июнь`,`Июль`,`Август`,`Сентябрь`,`Октябрь`,`Ноябрь`,`Декабрь`]})))()}function Ot({value:e,better:t,target:n,valueDigits:r,children:i}){let a=Le(e,t,n,r);return(0,W.jsx)(ct,{"data-tone":a,$positive:a&&a===`positive`,children:i})}function kt({value:e,unit:t,size:n}){return(0,W.jsxs)(st,{$size:n,children:[e,t&&(0,W.jsx)(`span`,{children:t})]})}function At({title:e,fullTitle:t=e,period:n,headerSelect:r,loading:i}){return e===void 0&&!r&&n===void 0&&!i?null:(0,W.jsxs)(He,{children:[e!==void 0&&(0,W.jsx)(Ue,{title:t,children:e}),e===void 0&&i&&(0,W.jsx)(D,{"data-chart-placeholder":`header-title`,width:`55%`,height:c.x10}),e===void 0&&!i&&(0,W.jsx)(`span`,{}),r?(0,W.jsx)(k,{...r}):n!==void 0&&n!==``&&(0,W.jsx)(We,{title:String(n),children:(0,W.jsx)(`span`,{children:n})})]})}function jt({size:e,action:t,chart:n,num:r,unit:i,cap:a,side:o}){return(0,W.jsx)(Mt,{size:e,chart:n,compactSummary:(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(kt,{value:r,unit:i,size:32}),(0,W.jsx)(ot,{children:a})]}),side:o,corner:(0,W.jsx)(Ge,{action:t})})}function Mt({size:e,chart:t,compactSummary:n,side:r,corner:i}){return(0,W.jsxs)(W.Fragment,{children:[e===`s`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Ke,{children:t}),(0,W.jsx)(qe,{}),(0,W.jsxs)(Je,{children:[(0,W.jsx)(Ye,{children:n}),i]})]}),e===`m`&&(0,W.jsxs)(Qe,{children:[(0,W.jsx)($e,{children:t}),(0,W.jsxs)(et,{children:[(0,W.jsx)(tt,{children:r}),i]})]}),e===`l`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Xe,{children:t}),(0,W.jsxs)(Ze,{children:[(0,W.jsx)(tt,{children:r}),i]})]})]})}function Nt(e,t,n){let[r,i]=(0,Pt.useState)({scope:n}),a=e=>e!==void 0&&e>=0&&e<=t?e:void 0,o=r.scope===n?a(r.hovered):void 0,s=r.scope===n?a(r.pinned):void 0;return(r.scope!==n||r.hovered!==o||r.pinned!==s)&&i({scope:n,hovered:o,pinned:s}),{selectedIndex:o??s??e,onHover:e=>i(t=>({...t,hovered:a(e)})),onSelect:e=>i(t=>({...t,pinned:a(e)}))}}var Pt,W,Ft,It,Lt;function Rt(){return(Rt=e((()=>{T(),O(),l(),Pt=t(),ze(),V(),U(),W=n(),Ft={s:124,m:190,l:310},It={s:112,m:190,l:300},Lt=e=>`${y(Math.round(e))}%`})))()}function zt(e){return Math.max(0,Math.floor(e/Wt))}function Bt(e,t,n,r){let i=e.map(e=>({...e,labelY:Math.min(n,Math.max(t,e.y))})),a=t-r;for(let e of i)e.labelY=Math.max(e.labelY,a+r),a=e.labelY;let o=n+r;for(let e of[...i].reverse())e.labelY=Math.min(e.labelY,o-r),o=e.labelY;return i}function Vt({items:e,mode:t,count:n,valueDigits:r,highlight:i,onEnter:a,onClick:s,onLeave:c}){let l=R(),u=le(),d=fe();if(!l||!u||!d||n===0||!e.length)return null;let f=Wt/2,p=l.y+f,m=l.y+l.height-f,h=l.x+l.width,g=Math.max(0,d-h-21-4),_=e.map(e=>{let t=y(e.value,r);return{...e,x:l.x+(e.at+.5)*l.width/n,y:Number(u(e.value)),formattedValue:t,title:[e.name,t,e.period].filter(Boolean).join(` · `)}}).sort((e,t)=>e.y-t.y),v=g>0?zt(l.height):0,b=_;if(v===0)b=[];else if(_.length>v){let e=Array.from({length:v},(e,t)=>v===1?0:Math.round(t*(_.length-1)/(v-1))),t=_.findIndex(e=>e.key===i);if(t>=0&&!e.includes(t)){let n=e.reduce((n,r,i)=>Math.abs(r-t)<Math.abs((e[n]??0)-t)?i:n,0);e[n]=t}b=e.flatMap(e=>_.slice(e,e+1))}let x=Bt(b,p,m,Wt);t===`even`&&x.length>1&&x.forEach((e,t)=>{e.labelY=p+t*(m-p)/(x.length-1)});let S=new Set(x.map(e=>e.key)),C=e=>i==null||i===e.key?e.color:o.textTertiary,w=(e,t)=>({role:`button`,"aria-label":t,onMouseEnter:a&&(()=>a(e.key)),onMouseLeave:c,onFocus:a&&(()=>a(e.key)),onBlur:c,onClick:s&&(()=>s(e.key)),onKeyDown:s&&(t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),s(e.key))})});return(0,G.jsxs)(`g`,{children:[_.map(e=>(0,G.jsxs)(pt,{className:`series-end-point`,...w(e,e.title),"aria-hidden":S.has(e.key)||void 0,tabIndex:s&&!S.has(e.key)?0:void 0,children:[(0,G.jsx)(`title`,{children:e.title}),s&&(0,G.jsx)(`circle`,{cx:e.x,cy:e.y,r:6,fill:`transparent`}),(0,G.jsx)(`circle`,{cx:e.x,cy:e.y,r:3.5,fill:C(e)})]},e.key)),x.map(e=>{let t=i!=null&&i!==e.key,n=r===void 0&&Ut(e.formattedValue)>g-12?bt(e.value):e.formattedValue;return(0,G.jsxs)(pt,{className:`series-end-label`,...w(e,e.title),tabIndex:s?0:void 0,children:[(0,G.jsx)(`title`,{children:e.title}),(0,G.jsx)(`rect`,{x:h+6,y:e.labelY-f,width:d-h-6,height:Wt,fill:`transparent`}),(0,G.jsx)(`circle`,{cx:h+13,cy:e.labelY,r:3,fill:C(e)}),(0,G.jsx)(`foreignObject`,{x:h+21,y:e.labelY-f,width:g,height:Wt,color:o.textTertiary,pointerEvents:`none`,children:(0,G.jsxs)(mt,{children:[(0,G.jsx)(ht,{$dim:t,children:n}),(0,G.jsx)(gt,{$dim:t,children:e.name})]})})]},e.key)})]})}function Ht({count:e,selected:t,compare:n,ink:r,paper:i,accent:a,valueDigits:s,baseRing:c}){let l=R(),u=le();if(!l||!u||e===0)return null;let d=l.width/e,f=e=>l.x+(e+.5)*d,p=e=>Number(u(e)),m=l.x+l.width,h=[];if(n){let c=e-1,l=p(n.forecast),u=p(n.plan),d=l<=u;h.push((0,G.jsx)(`circle`,{cx:f(c),cy:u,r:3,fill:r},`pd`)),t!==c&&h.push((0,G.jsx)(`circle`,{cx:f(c),cy:l,r:4.5,fill:i,stroke:a,strokeWidth:2},`fr`)),h.push((0,G.jsxs)(`text`,{x:m,y:d?l-10:l+18,textAnchor:`end`,fontSize:12,fontWeight:600,fill:o.textAccent,children:[`≈ `,y(n.forecast,s)]},`ft`),(0,G.jsx)(`text`,{x:m,y:d?u+18:u-10,textAnchor:`end`,fontSize:12,fontWeight:600,fill:r,children:y(n.plan,s)},`pt`))}return c&&t!==0&&h.push((0,G.jsx)(`circle`,{cx:f(0),cy:p(c.value),r:3.5,fill:i,stroke:c.color,strokeWidth:2},`br`)),(0,G.jsx)(`g`,{children:h})}var G,Ut,Wt;function Gt(){return(Gt=e((()=>{s(),ye(),ae(),V(),U(),G=n(),Ut=(e,t=12)=>e.length*t*.58,Wt=16})))()}function Kt(e,t){return e?o.textTertiary:t?o.textAccent:o.textSecondary}function qt({x:e,y:t,payload:n}){let r=(0,Jt.useContext)(Xt),i=R(),a=fe();if(!r)return null;let{current:s,selected:c,longest:l,every:u,lastSelectable:d,labels:f,endSeries:p,onTickHover:m,onTickSelect:h,quarters:g,count:_}=r,v=Number(e??0),y=Number(t??0),b=Number(n?.value??0),x=2*Number(n?.offset??0),S=u?l*12*.58+14:Math.max(30,l*12*.58+6),C=x>0?Math.max(1,Math.ceil(S/x)):1;u&&(C=Math.ceil(C/u)*u);let w=i?.x??0,T=(a??w+(i?.width??0))-2,E=e=>v+(e-b)*x,D=c==null?0:Ut(f[c]??``,12)*1.08/2+2,O=c==null?0:Math.min(T-D,Math.max(w+D,E(c))),k=s,A=y+13,j=d==null||b<=d,M=(e,t,n,r,i,a)=>(0,Yt.jsxs)(ft,{$selectable:j&&!!h,x:t,y:A,dy:`0.35em`,textAnchor:n,fontSize:12,fill:r,fontWeight:i?600:void 0,pointerEvents:j&&(m||h)?`bounding-box`:void 0,onMouseEnter:j&&m?()=>m?.(b):void 0,onMouseLeave:j&&d!=null&&m?()=>m?.(void 0):void 0,onClick:j&&h?()=>h?.(b):void 0,children:[a&&(0,Yt.jsx)(`title`,{children:a}),e]}),N=f[b]??``,P=p?Math.max(1,Math.floor((T-w)/(12*.67))):1/0,F=Array.from(N),I=F.length>P?`${F.slice(0,P-1).join(``)}…`:N,ee=N===I?void 0:N;if(c!=null&&b===c)return M(I,O,`middle`,o.textAccent,!0,ee);if(g&&!u&&C>1){let e=Math.floor(b/3);if(b%3!=0||c!=null&&Math.floor(c/3)===e)return(0,Yt.jsx)(`g`,{});let t=-1/0,n;for(let e=0;e<_&&!(c!=null&&Math.floor(c/3)===e/3&&(e+=3,e>=_));e+=3){let r=Ut(`${e/3+1} кв.`,12)-6,i=E(e)-x/2+2;c!=null&&O<i+r&&O+D+6>i&&(i=O+D+6);let a=!(c!=null&&i<O+D+5&&i+r>O-D-5)&&i>=t+4&&i+r<=T;a&&(t=i+r),e===b&&(n=a?i:void 0)}if(n==null)return(0,Yt.jsx)(`g`,{});let r=Math.min(b+2,_-1),i=k!=null&&k>=b&&k<=r,a=k!=null&&b>k;return M(`${e+1} кв.`,n,`start`,Kt(a,i),i)}let te=k!=null&&b===k,ne=p&&k!=null&&c!==k;if(b%C!==0&&!(ne&&te))return(0,Yt.jsx)(`g`,{});let L=Ut(I,12)*(ne&&te?1.08:1)/2,re=Math.min(T-L,Math.max(w+L,v));if(c!=null&&Math.abs(re-O)<D+L+4)return(0,Yt.jsx)(`g`,{});if(ne&&!te){let e=Math.min((T-w)/2,Ut(f[k]??``,12)*1.08/2),t=Math.min(T-e,Math.max(w+e,E(k)));if(Math.abs(re-t)<e+L+4)return(0,Yt.jsx)(`g`,{})}return M(I,re,`middle`,Kt(k!=null&&b>k,te),te,ee)}var Jt,Yt,Xt,Zt;function Qt(){return(Qt=e((()=>{s(),Jt=t(),ye(),ae(),V(),Gt(),Yt=n(),Xt=(0,Jt.createContext)(null),Zt=e=>(0,Yt.jsx)(qt,{...e})})))()}function $t(e,t){let n=1/0,r=-1/0;for(let i of e)for(let e of t){let t=x(i[e.key]);t!==null&&(n=Math.min(n,t),r=Math.max(r,t))}return Number.isFinite(n)?{low:n,high:r}:void 0}function en({count:e,onHover:t,onSelect:n,lastSelectable:r}){let i=R(),a=oe();if(!i||!a||e===0)return null;let o=i.width/e;return(0,K.jsx)(dt,{onMouseLeave:()=>t?.(),children:Array.from({length:(r??e-1)+1},(e,r)=>(0,K.jsx)(`rect`,{x:i.x+r*o,y:i.y,width:o,height:a-i.y,fill:`transparent`,onMouseEnter:()=>t?.(r),onClick:()=>n?.(r)},r))})}function tn({count:e,selected:t,tail:n,uid:r,value:i,color:a,planStart:s,baseline:c}){let l=R(),u=le();if(!l||!u||!e)return null;let d=l.width/e,f=t===void 0?l.x+l.width:l.x+(t+.5)*d,p=i===null?l.y:Number(u(i))+6,m=c?Number(u(c.value)):0,h=l.x+d/2;return(0,K.jsxs)(`g`,{pointerEvents:`none`,children:[n&&(0,K.jsx)(`clipPath`,{id:`${r}-past`,children:(0,K.jsx)(`rect`,{x:l.x-40,y:l.y-40,width:f-l.x+40,height:l.height+80})}),t!==void 0&&(0,K.jsx)(`line`,{x1:f,x2:f,y1:n?l.y:p,y2:l.y+l.height,stroke:n?o.textPrimary:a,strokeDasharray:`2 3`,strokeOpacity:n?.4:.6}),s!==null&&(0,K.jsx)(`text`,{x:l.x,y:Number(u(s))-9,fontSize:12,fill:o.textSecondary,children:`План`}),c&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(`defs`,{children:[(0,K.jsxs)(`linearGradient`,{id:`${r}-baseline-line`,gradientUnits:`userSpaceOnUse`,x1:0,x2:0,y1:m-.5,y2:m+.5,children:[(0,K.jsx)(`stop`,{offset:0,stopColor:c.up}),(0,K.jsx)(`stop`,{offset:.5,stopColor:c.up}),(0,K.jsx)(`stop`,{offset:.5,stopColor:c.down}),(0,K.jsx)(`stop`,{offset:1,stopColor:c.down})]}),(0,K.jsx)(`linearGradient`,{id:`${r}-baseline-fill`,href:`#${r}-baseline-line`})]}),(0,K.jsx)(`line`,{x1:h,x2:l.x+l.width,y1:m,y2:m,stroke:o.textTertiary}),(0,K.jsx)(`text`,{x:h-4,y:m+16,fontSize:12,fill:o.textSecondary,children:c.label})]})]})}function nn(e,t,n){return t===e.value?n:t>e.value?e.up:e.down}function rn(e,t,n){return({viewBox:r})=>(0,K.jsx)(`text`,{x:r?.x??0,y:(r?.y??0)+t,fontSize:12,fill:o.textSecondary,pointerEvents:`none`,children:y(e,n)})}function an(e){return e-dn-pn-mn}function on(e,t,n){return t.flatMap(({key:t,color:r,label:i})=>{for(let a=e.length-1;a>=0;--a){let o=x(e[a]?.[t]);if(o!==null)return[{at:a,color:r,key:t,name:i,period:n[a],value:o}]}return[]})}function sn({data:e,categoryKey:t,series:n,valueDigits:r,title:i,height:a,selectedColor:s,lineWidth:c=2.5,fill:l=.1,selectedIndex:u,selectionText:d,currentIndex:f,tickEvery:p,tail:m=!1,isolatedDots:h=!1,valuePad:g=[.08,.08],planStartLabel:_,endCompare:v,highlight:b,onHighlight:S,seriesLabels:C,baseline:w,rangeLines:T,lastSelectable:E,onHover:D,onSelect:O}){let k=(0,cn.useId)().replace(/:/g,``),j=(0,cn.useMemo)(()=>e.map((e,t)=>({...e,[ln]:t})),[e]),M=(0,cn.useMemo)(()=>e.map(e=>String(e[t]??``)),[e,t]),N=(0,cn.useMemo)(()=>$t(e,n),[e,n]),P=(0,cn.useMemo)(()=>C?on(e,n,M):[],[e,M,n,C]),F=u!==void 0&&u>=0&&u<e.length?u:void 0,I=O?Math.min(E??e.length-1,e.length-1):-1,ee=!m&&(!C||M.length<=12&&M.every((e,t)=>e===xt(t+1))),te=(0,cn.useMemo)(()=>({selected:F,current:f,count:e.length,labels:M,longest:M.reduce((e,t)=>Math.max(e,t.length),1),every:p,quarters:ee,endSeries:!!C,lastSelectable:E,onTickHover:ee?void 0:D,onTickSelect:ee?void 0:O}),[f,e.length,M,E,D,O,ee,F,C,p]),ne=P.reduce((e,t)=>Math.max(e,Ut(`${y(t.value,r)} ${t.name}`,12)),0),L=ne===0?0:Math.min(C===`even`?124:170,Math.max(92,Math.ceil(ne)+21+4)),[re,ae]=g,R=N?.low??0,oe=N?.high??1,ce=oe-R||Math.abs(oe)||1;if(!Number.isFinite(ce))return(0,K.jsx)(ut,{$height:a,children:`Диапазон значений слишком велик для шкалы`});let le=Math.max(-Number.MAX_VALUE,R-ce*re),ue=Math.min(Number.MAX_VALUE,oe+ce*ae),fe=Number.isFinite(ue-le)?[le,ue]:[R,oe],pe=n[0],me=n.find(e=>e.dash&&!e.forecast),_e=n.find(e=>e.forecast),z=(t,n)=>t===void 0||n===void 0?null:x(e[t]?.[n]),ye=pe?.color??o.dataBlue,xe=z(F,pe?.key),we=xe??z(F,_e?.key),Te=w&&we!==null?nn(w,we,ye):s??ye,Ee=_?z(0,me?.key):null,De=z(e.length-1,me?.key),Oe=z(e.length-1,_e?.key),ke=v&&De!==null&&Oe!==null?{plan:De,forecast:Oe}:void 0,B=m?`linear`:`monotone`,Ae=w?`${k}-baseline-fill`:`${k}-fill`,je={isAnimationActive:`auto`,animationDuration:700,animationEasing:`ease-out`},Me=m?`${k}-past`:void 0,Ne=Math.max(0,Math.min(I,F??f??0));function Pe(e){switch(e.key){case`ArrowDown`:case`ArrowLeft`:O?.(Math.max(0,Ne-1));break;case`ArrowUp`:case`ArrowRight`:O?.(Math.min(I,Ne+1));break;case`Home`:O?.(0);break;case`End`:O?.(I);break;default:return}e.preventDefault(),D?.()}function Fe(e){return b!==void 0&&b!==e.key?o.textTertiary:e.color}function Ie(t,{index:n,cx:r,cy:i}){if(r==null||i==null||n==null)return(0,K.jsx)(`g`,{},n);let a=z(n,t.key);if(a===null)return(0,K.jsx)(`g`,{},n);if(n===F){if(t.forecast&&xe!==null)return(0,K.jsx)(`g`,{},n);if(t.dash&&!t.forecast)return ke?(0,K.jsx)(`g`,{},n):(0,K.jsx)(`circle`,{cx:r,cy:i,r:3.5,fill:fn,stroke:t.color,strokeWidth:2},n);let e=t===pe||t.forecast?Te:t.color;return(0,K.jsx)(A,{cx:r,cy:i,color:e,ring:fn},n)}let o=h&&z(n-1,t.key)===null&&z(n+1,t.key)===null,s=P.some(e=>e.key===t.key&&e.at===n),c=t.forecast&&a===z(n,pe?.key),l=ke&&n===e.length-1&&(t===me||t===_e);if(!o||s||c||l)return(0,K.jsx)(`g`,{},n);let u=Fe(t);return t===pe&&w&&(u=nn(w,a,u)),(0,K.jsx)(`circle`,{cx:r,cy:i,r:3,fill:t.forecast?fn:u,stroke:t.forecast?t.color:void 0,strokeWidth:t.forecast?1.5:void 0,pointerEvents:S?void 0:`none`,className:S?`trend-series-hit`:void 0,onMouseEnter:S&&(()=>S(t.key)),onMouseLeave:S&&(()=>S()),onClick:S&&(()=>S(t.key,!0))},n)}return(0,K.jsx)(lt,{$height:a,$clipId:Me,role:I>=0?`slider`:`group`,"aria-valuemin":I>=0?1:void 0,"aria-valuemax":I>=0?I+1:void 0,"aria-valuenow":I>=0?Ne+1:void 0,"aria-valuetext":I>=0?d??M[Ne]:void 0,"aria-label":i,tabIndex:I>=0?0:void 0,onKeyDown:I>=0?Pe:void 0,children:(0,K.jsx)(Xt.Provider,{value:te,children:(0,K.jsx)(de,{width:`100%`,height:`100%`,children:(0,K.jsxs)(be,{data:j,accessibilityLayer:!1,margin:{top:dn,right:L,bottom:pn,left:0},onMouseLeave:()=>{D?.(),S?.()},children:[(0,K.jsx)(`defs`,{children:(0,K.jsxs)(`linearGradient`,{id:`${k}-fill`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,K.jsx)(`stop`,{offset:`0`,stopColor:ye,stopOpacity:l}),(0,K.jsx)(`stop`,{offset:`1`,stopColor:ye,stopOpacity:0})]})}),(0,K.jsx)(he,{height:mn,axisLine:!1,tickLine:!1,tickMargin:9,dataKey:un,scale:`band`,tick:Zt,interval:0}),(0,K.jsx)(ve,{type:`number`,domain:fe,hide:!0}),(0,K.jsx)(tn,{count:e.length,selected:F,tail:m,uid:k,value:we,color:Te,planStart:Ee,baseline:w}),T&&N&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(ge,{y:oe,stroke:o.surfaceTransparentSecondary,strokeWidth:1,label:rn(oe,-5,r)}),R!==oe&&(0,K.jsx)(ge,{y:R,stroke:o.surfaceTransparentSecondary,strokeWidth:1,label:rn(R,15,r)})]}),l>0&&pe&&(0,K.jsx)(Se,{dataKey:pe.key,type:B,stroke:`none`,baseValue:w?.value,fill:`url(#${Ae})`,fillOpacity:w?l:1,activeDot:!1,dot:!1,...je}),m&&n.map(e=>(0,K.jsx)(ie,{dataKey:e.key,type:B,stroke:o.textPrimary,strokeOpacity:.28,strokeWidth:c,activeDot:!1,dot:!1,...je},`${e.key}-rest`)),n.map(e=>(0,K.jsx)(ie,{dataKey:e.key,type:B,name:e.label,stroke:e===pe&&w?`url(#${k}-baseline-line)`:Fe(e),strokeWidth:e.dash&&!e.forecast?1.25:c*(b===e.key?1.3:1),strokeDasharray:e.dash,strokeLinecap:e.forecast?`round`:void 0,legendType:`line`,className:m?`trend-colored-tail`:void 0,activeDot:!1,dot:F!==void 0||h?t=>Ie(e,t):!1,...je},e.key)),S&&n.map(e=>(0,K.jsx)(ie,{className:`trend-series-hit`,dataKey:e.key,type:B,stroke:`transparent`,strokeWidth:14,dot:!1,activeDot:!1,isAnimationActive:!1,onMouseEnter:()=>S(e.key),onMouseLeave:()=>S(),onClick:()=>S(e.key,!0)},`${e.key}-hit`)),(ke||w)&&(0,K.jsx)(se,{zIndex:1300,children:(0,K.jsx)(Ht,{count:e.length,selected:F,ink:o.textPrimary,paper:fn,accent:ye,valueDigits:r,compare:ke,baseRing:w&&{value:w.value,color:o.textSecondary}})}),C&&!!P.length&&(0,K.jsx)(se,{zIndex:1300,children:(0,K.jsx)(Vt,{items:P,mode:C,count:e.length,valueDigits:r,highlight:b,onEnter:S&&(e=>S(e)),onClick:S&&(e=>S(e,!0)),onLeave:S&&(()=>S())})}),I>=0&&(0,K.jsx)(se,{zIndex:Ce.label+(ee?1:-1),children:(0,K.jsx)(en,{count:e.length,lastSelectable:I,onHover:D,onSelect:O})})]})})})})}var cn,K,ln,un,dn,fn,pn,mn;function hn(){return(hn=e((()=>{F(),s(),cn=t(),ue(),z(),re(),xe(),L(),pe(),ye(),ae(),me(),_e(),ce(),V(),U(),Gt(),Qt(),K=n(),ln=Symbol(`bandIndex`),un=e=>e[ln],dn=18,fn=`var(--chart-card-point-ring)`,pn=10,mn=30})))()}function gn(e){let{size:t=`s`,variant:n,data:r}=e,i=n??`pair`;if(i===`pair`)return(0,q.jsxs)(`div`,{className:`trend-pair-body`,children:[(0,q.jsx)(`div`,{className:`trend-pair-plot`,children:(0,q.jsx)(E,{"data-chart-placeholder":`plot`,width:`100%`,height:It[t]})}),(0,q.jsx)(`div`,{className:`trend-pair-readout`,"data-chart-placeholder":`summary`,children:(0,q.jsx)(`div`,{className:`trend-pair-series-list`,"data-chart-placeholder":`series`,children:[0,1].map(e=>(0,q.jsx)(D,{width:`86%`,height:t===`s`?c.x12:c.x16},e))})})]});let a=Ft[t],o=n===`ends`?r:void 0,s=o?.series.filter(({values:e})=>e.some((e,t)=>t<o.periods.length&&x(e)!==null)),l=Math.min(s?.length??3,zt(an(a))),u=i===`ends`&&l>0,d=n===`forecast`?r:void 0,f=i===`forecast`&&t!==`s`&&(!d||d.currentMonth>=1&&Ne(Me(d),d.currentMonth)!==null),p=u?(0,q.jsxs)(yn,{children:[(0,q.jsx)(E,{"data-chart-placeholder":`plot`,width:`75%`,height:a}),(0,q.jsx)(bn,{"data-chart-placeholder":`end-labels`,children:Array.from({length:l},(e,t)=>(0,q.jsx)(D,{width:t%2==0?`100%`:`70%`,height:c.x6},t))})]}):(0,q.jsx)(E,{"data-chart-placeholder":`plot`,width:`100%`,height:a});return(0,q.jsx)(Mt,{size:t,chart:p,compactSummary:(0,q.jsx)(_n,{"data-chart-placeholder":`summary`,children:(0,q.jsx)(D,{width:`64%`,height:c.x16})}),side:(0,q.jsxs)(vn,{"data-chart-placeholder":`summary`,children:[(0,q.jsx)(D,{width:`70%`,height:i===`scale`?c.x16:c.x20}),f&&(0,q.jsx)(D,{"data-chart-placeholder":`forecast-detail`,width:`87%`,height:c.x8})]}),corner:null})}var q,_n,vn,yn,bn;function xn(){return(xn=e((()=>{T(),l(),r(),Ie(),Rt(),Gt(),hn(),q=n(),_n=a(w)`
  width: 154px;
  max-width: 100%;
`,vn=a(w)`
  width: 220px;
  max-width: 100%;
`,yn=a.div`
  display: flex;
  align-items: center;
  gap: ${c.x4};
`,bn=a(w)`
  flex: 1;
  gap: ${c.x4};
`})))()}function Sn({data:e,size:t=`s`,action:n,valueDigits:r,rows:i,better:a}){let{year:s,title:c,unit:l,label:u}=e,d=(0,Cn.useMemo)(()=>i.map(({month:e,value:t})=>({month:xt(e),value:t})),[i]),f=(0,Cn.useMemo)(()=>[{key:`value`,label:u,color:o.dataBlue}],[u]),p=d.length-1,{selectedIndex:h,onHover:g,onSelect:_}=Nt(p,p,s),v=d[h],x=d[0]?.value??null,S=v?.value??null,C=d.some(e=>e.value!==null),w=C&&v?Ct(v.month):void 0,T=S===null?`—`:y(S,r),E=S===null?void 0:l,{delta:D,percent:O}=Oe(S,x),k=l.trim()===`%`,A=m(l),j=`Сравнение недоступно`;C?S===null?j=`Нет значения`:x===null&&(j=`Нет данных за январь`):j=`Нет данных`;let M=(e,t)=>H(b(e,r),t||k?A:``),N=(e,t)=>(0,J.jsxs)(Ot,{value:e,better:a,children:[M(e,t),` к`,`\xA0`,`январю`]}),P;return D===0?P=`без изменений`:D!==null&&O!==null&&(P=`${D>0?`рост`:`спад`} ${Lt(Math.abs(O))}`),(0,J.jsx)(jt,{size:t,action:n,chart:C?(0,J.jsx)(sn,{title:c,data:d,categoryKey:`month`,series:f,height:Ft[t],currentIndex:p,selectedIndex:h,selectionText:[w,S===null?void 0:H(T,l),D===null?j:`${M(D,!0)} к январю`].filter(Boolean).join(`, `),onHover:g,onSelect:_,isolatedDots:!0,valuePad:[.35,.08],baseline:x===null?void 0:{value:x,label:`Уровень января, ${H(y(x,r),k?l:``)}`,up:Re(1,a)??o.dataBlue,down:Re(-1,a)??o.dataBlue}}):(0,J.jsx)(lt,{$height:Ft[t]}),num:T,unit:E,cap:(0,J.jsxs)(J.Fragment,{children:[w&&`${w} · `,D===null?j:N(D,!1)]}),side:(0,J.jsxs)(J.Fragment,{children:[w&&(0,J.jsxs)(nt,{children:[w,` `,s]}),(0,J.jsx)(kt,{value:T,unit:E,size:40}),(0,J.jsx)(nt,{children:D===null?j:N(D,!0)}),D!==null&&x!==null&&(0,J.jsxs)(it,{children:[`в`,`\xA0`,`январе`,` `,H(y(x,r),k?l:``),P&&`, ${P}`]})]})})}var Cn,J;function wn(){return(wn=e((()=>{h(),s(),Cn=t(),B(),ze(),V(),Rt(),hn(),U(),J=n()})))()}function Tn(e){return`series_${e.replace(/[^A-Za-z0-9]/gu,e=>`_${e.codePointAt(0)?.toString(16)}_`)}`}function En(e){if(!e.length)return null;let t=0;for(let n of e){if(n===null)return null;t+=n}return x(t)}function Dn({data:e,size:t=`s`,action:n,valueDigits:r,better:i,colors:a}){let[s,c]=(0,On.useState)(),[l,u]=(0,On.useState)(),d=(0,On.useMemo)(()=>e.series.map(({id:e,label:t})=>({id:e,key:Tn(e),label:t,color:a.get(e)??o.dataBlue})),[a,e.series]),f=(0,On.useMemo)(()=>e.periods.map((t,n)=>({period:t,...Object.fromEntries(d.map(({key:t},r)=>[t,x(e.series[r]?.values[n])]))})),[e.periods,e.series,d]);(0,On.useEffect)(()=>{let e=new Set(d.map(({id:e})=>e));c(t=>t!==void 0&&e.has(t)?t:void 0),u(t=>t!==void 0&&e.has(t)?t:void 0)},[d]);let p=(0,On.useCallback)((e,t)=>{let n=e===void 0?void 0:d.find(t=>t.key===e)?.id;t?n!==void 0&&u(e=>e===n?void 0:n):c(n)},[d]),h=d.find(({id:e})=>e===s)??d.find(({id:e})=>e===l),g=f.length-1,_=f[g],S=d.map(({key:e})=>x(_?.[e])),C=En(S),w=h?x(_?.[h.key]):C,T=h?x(f[0]?.[h.key]):En(d.map(({key:e})=>x(f[0]?.[e]))),E=w!==null&&T!==null?x(w-T):null,D=E!==null&&T!==null?v(E,T):null,O=h&&w!==null&&C!==null&&C>0&&S.every(e=>e!==null&&e>=0)?w/C*100:null,k=f.some(e=>d.some(({key:t})=>e[t]!==null)),A=wt(e.periods[g]??``),j=h?.label??e.totalLabel??`Итого`,M=A?`${A}, ${j}`:j,N=w===null?`—`:y(w,r),P=w===null?void 0:e.unit,F=(e.comparisonLabel??`с начала периода`).replace(/^с /,`с\xA0`),I=m(e.unit),ee=E!==null&&(D===null||e.unit.trim()===`%`)?H(b(E,r),I):void 0,te=[D===null?void 0:`${b(Math.round(D))}%`,ee].filter(Boolean).join(` · `),ne=E===null?void 0:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ot,{value:E,better:i,children:te}),F&&` ${F}`]}),L=w===null?k?`Нет значения`:`Нет данных`:ne;return(0,Y.jsx)(jt,{size:t,action:n,chart:k?(0,Y.jsx)(sn,{title:e.title,data:f,categoryKey:`period`,series:d,valueDigits:r,height:Ft[t],lineWidth:2.125,fill:0,currentIndex:g,valuePad:[.08,.06],isolatedDots:!0,highlight:h?.key,onHighlight:p,seriesLabels:t===`s`?`even`:`spread`}):(0,Y.jsx)(lt,{$height:Ft[t]}),num:N,unit:P,cap:k?(0,Y.jsxs)(Y.Fragment,{children:[j,L&&(0,Y.jsxs)(Y.Fragment,{children:[` · `,L]})]}):L,side:(0,Y.jsxs)(Y.Fragment,{children:[k&&(0,Y.jsx)(rt,{title:M,children:M}),(0,Y.jsx)(kt,{value:N,unit:P,size:40}),L&&(0,Y.jsx)(nt,{children:L}),O!==null&&(0,Y.jsxs)(it,{children:[Lt(O),` `,e.shareLabel??`от суммы`]})]})})}var On,Y;function kn(){return(kn=e((()=>{h(),s(),On=t(),V(),Rt(),hn(),U(),Y=n()})))()}function An(e,t,n){if(e===null)return n?`Нет прогноза`:`Нет факта`;if(t===null)return`Нет плана`;if(t===0)return`Нулевой план`;let r=e/t*100;return Number.isFinite(r)?`${Lt(r)} плана`:`Процент недоступен`}function jn({data:e,size:t=`s`,action:n,valueDigits:r,better:i,rows:a}){let s=(0,Mn.useMemo)(()=>a.map(e=>({...e,label:xt(e.month)})),[a]),c=a.some(({month:t,fc:n})=>t>e.currentMonth&&n!==null),l=(0,Mn.useMemo)(()=>{let t=[{key:`fact`,label:e.actualLabel??`Факт`,color:o.dataBlue},{key:`plan`,label:`План`,color:o.textPrimary,dash:`3 4`}];return c&&t.push({key:`fc`,label:`Прогноз`,color:o.dataBlue,dash:`1 6`,forecast:!0}),t},[e.actualLabel,c]),u=a.findIndex(({month:t})=>t===e.currentMonth),{selectedIndex:d,onHover:f,onSelect:p}=Nt(Math.max(0,u),a.length-1,e.year),h=a[d],g=h?.plan??null,_=h!==void 0&&h.month>e.currentMonth,v=(_?h?.fc:h?.fact)??null,x=_&&v!==null,S=Ct(s[d]?.label),C=v===null?`—`:`${x?`≈\xA0`:``}${y(v,r)}`,w=v===null?void 0:e.unit,T=Ee(v,g),E=An(v,g,_),D=T===null||g===0?E:(0,X.jsx)(Ot,{value:T,better:i,target:!0,valueDigits:r,children:E}),O=m(e.unit),k=T===null?void 0:(0,X.jsxs)(Ot,{value:T,better:i,target:!0,valueDigits:r,children:[H(b(T,r),O),` к`,`\xA0`,`плану`]}),A=e.unit.trim()===`%`?e.unit:``,j=a[a.length-1]?.plan??null,M=Ne(a,e.currentMonth),N=Ee(M,j);return(0,X.jsx)(jt,{size:t,action:n,chart:(0,X.jsx)(sn,{title:e.title,data:s,categoryKey:`label`,series:l,valueDigits:r,height:Ft[t],selectedColor:Re(T,i,!0,r),currentIndex:u,selectedIndex:d,selectionText:[S,v===null?void 0:H(C,w),x?`прогноз`:void 0,E].filter(Boolean).join(`, `),onHover:f,onSelect:p,isolatedDots:!0,valuePad:[.25,.08],planStartLabel:a[0]?.plan!=null,endCompare:M!==null&&j!==null}),num:C,unit:w,cap:(0,X.jsxs)(X.Fragment,{children:[x?`прогноз`:S,` · `,D,g===0&&k&&(0,X.jsxs)(X.Fragment,{children:[` · `,k]})]}),side:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(nt,{children:x?`${S}, прогноз`:`${S} ${e.year}`}),(0,X.jsx)(kt,{value:C,unit:w,size:40}),(0,X.jsx)(nt,{children:D}),k&&(0,X.jsx)(it,{children:k}),!_&&M!==null&&(0,X.jsxs)(at,{children:[`В`,`\xA0`,`декабре прогноз`,` `,H(y(M,r),A),j!==null&&`, план ${H(y(j,r),A)}`,N!==null&&(0,X.jsxs)(X.Fragment,{children:[`, `,(0,X.jsx)(Ot,{value:N,better:i,target:!0,valueDigits:r,children:H(b(N,r),m(A))})]})]})]})})}var Mn,X;function Nn(){return(Nn=e((()=>{h(),s(),Mn=t(),B(),Ie(),ze(),V(),Rt(),hn(),U(),X=n()})))()}function Pn({data:e,size:t=`s`,action:n,valueDigits:r,currentMonth:i}){let{title:a,year:s,label:c,unit:l,months:u}=e,{rows:d,currentIndex:f,hasValues:p}=(0,Fn.useMemo)(()=>{let e=Te(u,i);return{currentIndex:e.currentIndex,hasValues:e.rows.some(({value:e})=>e!==null),rows:e.rows.map(({month:e,value:t})=>({month:xt(e),value:t}))}},[u,i]),h=(0,Fn.useMemo)(()=>[{key:`value`,label:c,color:o.dataBlue}],[c]),{selectedIndex:g,onHover:_,onSelect:v}=Nt(f,f,s),x=d[g],S=x?Ct(x.month):void 0,C=x?.value??null,w=d[g-1]?.value??null,T=d[0]?.value??null,E=Ee(C,w),D=Ee(C,T),O=C===null?`—`:y(C,r),k=C===null?void 0:l,A=l.trim()===`%`?m(l):``,j=`Изменение за месяц недоступно`;p?C===null?j=`Нет значения`:g===0?j=`Нет данных за декабрь`:w===null?j=`Нет данных за прошлый месяц`:E!==null&&(j=`${H(b(E,r),A)} за месяц`):j=`Нет данных`;let M;return C!==null&&(M=T===null?`Нет данных за январь`:`Изменение с января недоступно`,D!==null&&(M=`${H(b(D,r),A)} с января`)),(0,Z.jsx)(jt,{size:t,action:n,chart:(0,Z.jsx)(sn,{title:a,data:d,categoryKey:`month`,series:h,valueDigits:r,height:Ft[t],currentIndex:f,selectedIndex:g,selectionText:[S,C===null?void 0:H(O,l),j,M].filter(Boolean).join(`, `),lastSelectable:f,onHover:_,onSelect:v,isolatedDots:!0,valuePad:[.45,.1],rangeLines:!0}),num:O,unit:k,cap:(0,Z.jsxs)(Z.Fragment,{children:[S&&`${S} · `,j]}),side:(0,Z.jsxs)(Z.Fragment,{children:[S&&(0,Z.jsxs)(nt,{children:[S,` `,s]}),(0,Z.jsx)(kt,{value:O,unit:k,size:32}),(0,Z.jsx)(nt,{children:j}),M&&(0,Z.jsx)(it,{children:M})]})})}var Fn,Z;function In(){return(In=e((()=>{h(),s(),Fn=t(),B(),V(),Rt(),hn(),U(),Z=n()})))()}function Ln(e){return Math.abs(e)<=Number.MAX_VALUE/10?Math.round(e*10)/10:e}function Rn(e,t,n,r,i,a,o){if(e===null)return{primary:`—`,status:`Нет значения`};let s=y(e,a);if(t===null)return{primary:s,primaryUnit:r,status:`Нет базы`};let c=e-t;if(!Number.isFinite(c))return{primary:s,primaryUnit:r,status:`Разница недоступна`};let l=b(a===void 0?Ln(c):c,a),u=m(r),d=H(l,u),f=v(c,t),p=f===null?null:`${b(Ln(f))}%`,h=Le(c,o),g=t===0?`Нулевая база`:`Процент недоступен`;if(i===`l`)return{primary:s,primaryUnit:r,status:p===null?d:`${p} · ${d}`,context:p===null?` · ${g}`:``,detailTone:h};let _=n?` с\u00a0${n}`:``;return p===null?{primary:l,primaryUnit:u,status:g,title:d+_,primaryTone:h}:{primary:p,status:d,context:_,detailTone:h}}function zn(){return(zn=e((()=>{h(),U(),ze()})))()}function Bn({data:e,size:t=`s`,action:n,valueDigits:r,better:i}){let[a,s]=(0,Vn.useState)(),[c,l]=(0,Vn.useState)(),{rows:u,indexById:f}=(0,Vn.useMemo)(()=>{let t=new Map;return{rows:e.points.map((e,n)=>(t.set(e.id,n),{pointId:e.id,dateLabel:e.label,first:x(e.values[0]),second:x(e.values[1])})),indexById:t}},[e.points]);(0,Vn.useEffect)(()=>{s(e=>e!==void 0&&f.has(e)?e:void 0),l(e=>e!==void 0&&f.has(e)?e:void 0)},[f]);let p=(0,Vn.useMemo)(()=>Hn.map(({key:t,at:n})=>({key:t,label:e.series[n].name,color:d[n]??o.dataBlue})),[e.series]),m=a===void 0?void 0:f.get(a),h=c===void 0?void 0:f.get(c),g=m??h??u.length-1,_=u[g],v=u[0];return(0,Q.jsxs)(`div`,{className:`trend-pair-body`,children:[(0,Q.jsx)(`div`,{className:`trend-pair-plot`,children:_?(0,Q.jsx)(sn,{title:e.title,data:u,categoryKey:`dateLabel`,series:p,height:It[t],lineWidth:2,fill:0,tickEvery:u.length>5?Math.ceil(u.length/5):void 0,selectedIndex:g,selectionText:[_.dateLabel,...p.map(({key:t,label:n})=>{let i=_[t];return`${n}, ${i===null?`нет значения`:H(y(i,r),e.unit)}`})].join(`, `),onHover:e=>s(e===void 0?void 0:u[e]?.pointId),onSelect:e=>l(u[e]?.pointId),tail:!0}):(0,Q.jsx)(ut,{$height:It[t],children:`Нет данных`})}),(0,Q.jsxs)(`div`,{className:`trend-pair-readout`,children:[_&&(0,Q.jsxs)(`div`,{className:`trend-pair-readout-head`,children:[(0,Q.jsx)(`div`,{className:`trend-pair-period`,title:_.dateLabel,children:_.dateLabel}),t===`l`&&v?.dateLabel&&(0,Q.jsxs)(`div`,{className:`trend-pair-baseline`,title:`Изменение с ${v.dateLabel}`,children:[`Изменение с\xA0`,v.dateLabel]})]}),(0,Q.jsx)(`div`,{className:`trend-pair-series-list`,children:p.map(({key:n,label:a,color:o})=>{let{primary:s,primaryUnit:c,primaryTone:l,status:u,title:d,context:f=``,detailTone:p}=Rn(_?.[n]??null,v?.[n]??null,v?.dateLabel??``,e.unit,t,r,i);return(0,Q.jsxs)(`div`,{className:`trend-pair-series`,children:[(0,Q.jsxs)(`div`,{className:`trend-pair-series-name`,title:a,children:[(0,Q.jsx)(_t,{"aria-hidden":`true`,$color:o}),(0,Q.jsx)(`span`,{children:a})]}),(0,Q.jsxs)(`div`,{className:`trend-pair-value`,"data-tone":l,title:d??H(s,c),children:[(0,Q.jsx)(`span`,{children:s}),c&&(0,Q.jsx)(`small`,{children:H(``,c)})]}),(0,Q.jsxs)(`div`,{className:`trend-pair-detail`,title:u+f,children:[(0,Q.jsx)(`span`,{"data-tone":p,children:u}),t!==`s`&&f]})]},n)})})]}),(0,Q.jsx)(`div`,{className:`trend-pair-open`,children:(0,Q.jsx)(Ge,{action:n})})]})}var Vn,Q,Hn;function Un(){return(Un=e((()=>{p(),s(),Vn=t(),zn(),yt(),V(),Rt(),hn(),U(),Q=n(),Hn=[{key:`first`,at:0},{key:`second`,at:1}]})))()}var Wn,$,Gn,Kn;function qn(){return(qn=e((()=>{T(),te(),Wn=t(),B(),Ie(),ze(),yt(),Rt(),xn(),wn(),kn(),Nn(),In(),Un(),$=n(),Gn=[],Kn=(0,Wn.forwardRef)((e,t)=>{let{size:n=`s`,variant:r=`pair`,accent:i,className:a,headerSelect:o,periodLabel:s,data:c}=e,l=e.variant===`change`?e.data:void 0,u=e.variant===`forecast`?e.data:void 0,d=e.variant===`ends`?e.data?.series:void 0,f=e.variant===`change`&&`currentMonth`in e?e.currentMonth:void 0,p=(0,Wn.useMemo)(()=>l?De(l.months,f):[],[l,f]),m=(0,Wn.useMemo)(()=>u?Me(u):[],[u]),h=(0,Wn.useMemo)(()=>d?.map(({id:e})=>e)??Gn,[d]),g=P(h),_,v;if(C(e))v=(0,$.jsx)(S,{loadState:e.loadState,onRetry:e.onRetry,compact:n===`s`,children:(0,$.jsx)(gn,{...e})});else switch(e.variant){case`pair`:v=(0,$.jsx)(Bn,{...e});break;case`ends`:v=(0,$.jsx)(Dn,{...e,colors:g});break;case`forecast`:{let t=m[e.data.currentMonth-1];_=Re(Ee(t?.fact??null,t?.plan??null),e.better,!0,e.valueDigits),v=(0,$.jsx)(jn,{...e,rows:m});break}case`change`:_=Re(Ee(p[p.length-1]?.value??null,p[0]?.value??null),e.better),v=(0,$.jsx)(Sn,{...e,rows:p});break;case`scale`:v=(0,$.jsx)(Pn,{...e})}let y=c&&`shortTitle`in c?c.shortTitle:void 0,b=s??(c&&`year`in c?c.year:void 0);return(0,$.jsxs)(vt,{ref:t,className:a,"aria-label":c?.title,$size:n,$accent:i,$comparisonColor:_,$solid:r!==`pair`,$hasPeriodSelect:o!==void 0,"data-slot":n,"data-variant":r,children:[(0,$.jsx)(At,{title:n===`s`?y??c?.title:c?.title,fullTitle:c?.title,period:b,headerSelect:o,loading:e.loadState===`loading`}),v]})}),Kn.displayName=`TrendCard`})))()}var Jn;function Yn(){return(Yn=e((()=>{Jn=[`s`,`m`,`l`]})))()}export{qn as i,Jn as n,Kn as r,Yn as t};