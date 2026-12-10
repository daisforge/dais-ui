import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-COPvLerv.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as c,o as l}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{i as u,n as d,r as f,t as p}from"./chartColors-C2kIPOEj.js";import{c as m,d as h,f as g,h as _,i as v,l as y,m as b,p as x,r as S,s as C,t as w,u as T}from"./chartUtils-C3mC2GFU.js";import{a as E,c as D,i as O,o as k,r as A,t as j}from"./chartCardState-CWK_3dl1.js";import{n as M,t as N}from"./chartPeriodSelect-CryZkMNS.js";import{a as P,c as F,i as I,n as L,o as R,r as ee,s as z,t as te}from"./chartCardText-BUuBc711.js";import{a as ne,d as re,f as ie,h as ae,i as oe,m as se,n as ce,o as le,p as ue,r as B,t as de,u as fe}from"./chartPresentation-D_v0YukO.js";import{A as V,B as pe,C as me,F as he,I as ge,J as _e,N as ve,P as ye,R as be,S as xe,X as Se,Y as Ce,Z as we,g as Te,h as Ee,k as De,m as Oe,n as ke,p as Ae,q as je,t as Me,w as Ne,x as Pe,z as Fe}from"./recharts-Cds3FqSx.js";function Ie(e){return e!==void 0&&Number.isInteger(e)&&e>=1&&e<=Ve}function Le(e,t){let n=new Map;for(let{month:t,value:r}of e)Ie(t)&&n.set(t,Number.isFinite(r)?r:null);let r=Ie(t)?t:Math.max(0,...n.keys());return{rows:Array.from({length:Ve},(e,t)=>{let i=t+1;return{month:i,value:i<=r?n.get(i)??null:null}}),currentIndex:r-1}}function Re(e,t){if(e===null||t===null)return null;let n=e-t;return Number.isFinite(n)?n:null}function ze(e,t){let{rows:n,currentIndex:r}=Le(e,t);return n.slice(0,r+1)}function Be(e,t){let n=Re(e,t);return n===null||t===null?{delta:null,percent:null}:{delta:n,percent:h(n,t)}}var Ve;function He(){return(He=e((()=>{T(),Ve=12})))()}function Ue(e){return typeof e==`number`&&Number.isFinite(e)?e:null}function We(e,t){let n=e[t-1]?.fact??null;if(n===null||t===qe)return;let r=e.slice(Math.max(0,t-Je),t).flatMap(({month:e,fact:t})=>t===null?[]:[{month:e,fact:t}]);if(r.length<2)return;let i=r.reduce((e,{month:t})=>e+t,0)/r.length,a=r.reduce((e,{fact:t})=>e+t,0)/r.length,o=r.reduce((e,{month:t})=>e+(t-i)**2,0),s=r.reduce((e,{month:t,fact:n})=>e+(t-i)*(n-a),0)/o,c=r.every(({fact:e})=>Number.isInteger(e));for(let r of e.slice(t)){let e=n+s*(r.month-t);r.fc=Ue(c?Math.round(e):e)}}function Ge(e){let t=new Map(e.periods.map(e=>[e.month,e])),n=Array.from({length:qe},(n,r)=>{let i=r+1,a=t.get(i),o=i<=e.currentMonth?Ue(a?.actual):null,s=Ue(a?.plan),c=e.forecastMode===`provided`&&i>e.currentMonth?Ue(a?.forecast):null;return{month:i,fact:o,plan:s,fc:i===e.currentMonth?o:c}});return e.forecastMode!==`provided`&&We(n,e.currentMonth),n}function Ke(e,t){let n=e[e.length-1];return n&&n.month>t?n.fc:null}var qe,Je;function Ye(){return(Ye=e((()=>{qe=12,Je=6})))()}function Xe(e,t,n=!1,r){if(n)return e&&y(e,r)===y(0,r)?void 0:_(e,t);if(t&&e&&Number.isFinite(e))return e>0==(t===`up`)?`positive`:`negative`}function Ze(e,t,n=!1,r){let i=Xe(e,t,n,r);if(i!==void 0)return i===`positive`?o.dataGreen:o.dataRed}function Qe(){return(Qe=e((()=>{T(),s()})))()}var $e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt;function H(){return(H=e((()=>{u(),le(),I(),ae(),ue(),l(),s(),r(),$e=a(se).attrs({$cardAccent:`var(--trend-accent)`})`
  --trend-accent: ${({$accent:e,$comparisonColor:t})=>t??(e?f[e]:o.dataBlue)};
  flex: none;
  width: ${({$size:e})=>e===`s`?250:510}px;
  max-width: 100%;
  --chart-card-height: ${({$size:e})=>e===`l`?510:250}px;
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

  ${ie}
`,et=i`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,tt=a.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${c.x4};
`,nt=a.h4`
  ${ee}
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,rt=a(ne)`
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
`,it=a.div`
  flex: 0 1 auto;
  min-height: 0;
  margin-top: ${c.x4};
`,at=a.div`
  flex: 1;
  min-height: ${c.x4};
`,ot=a.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${c.x4};
`,st=a.div`
  min-width: 0;
`,ct=a.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  min-height: 0;
  margin-top: ${c.x4};

  && > * {
    flex: 1 1 0;
    height: auto;
    max-height: none;
    min-height: 0;
  }
`,lt=a.div`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${c.x8};
  padding-top: ${c.x8};
`,ut=a.div`
  display: flex;
  gap: ${c.x8};
  flex: 1;
  min-height: 0;
  margin-top: ${c.x4};
`,dt=a.div`
  flex: 1;
  min-width: 0;
`,ft=a.div`
  position: relative;
  display: flex;
  flex: 0 0 min(150px, 42%);
  flex-direction: column;
  justify-content: center;
  min-width: 0;

  > ${rt} {
    position: absolute;
    inset: auto 0 0 auto;
  }
`,pt=a.div`
  display: flex;
  flex-direction: column;
  gap: ${c.x1};
  min-width: 0;
`,mt=a.div`
  font-size: 14px;
  line-height: 18px;
  color: ${o.textSecondary};
`,ht=a(mt)`
  ${et}
`,gt=a.div`
  font-size: 12px;
  line-height: 16px;
  color: ${o.textSecondary};
`,_t=a(gt)`
  margin-top: ${c.x3};
`,vt=a(gt)`
  position: relative;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
`,yt=a.div`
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
`,bt=a.span`
  ${({$positive:e})=>e!==void 0&&i`
      color: ${e?o.textPositive:o.textNegative};
      font-weight: 600;
    `}
`,xt=a.div`
  width: 100%;
  min-width: 0;
  height: ${({$height:e})=>e}px;
  max-height: 100%;

  .trend-series-hit {
    cursor: pointer;
  }

  .trend-colored-tail .recharts-line-curve {
    clip-path: ${({$clipId:e})=>e?`url(#${e})`:`none`};
  }
`,St=a(xt)`
  display: grid;
  place-items: center;
  color: ${o.textSecondary};
`,Ct=a.g`
  cursor: pointer;
`,wt=a.text`
  cursor: ${({$selectable:e})=>e?`pointer`:`inherit`};
`,Tt=a.span`
  ${et}
  display: block;
  font-size: 12px;
  line-height: 16px;
  font-weight: ${({$bold:e})=>e?600:400};
  text-align: center;
  color: ${({$color:e})=>e};
`,Et=a.g`
  cursor: pointer;
`,Dt=a.div`
  display: flex;
  align-items: flex-start;
  gap: ${c.x2};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;

  /* Точка ряда по центру первой строки, и у названия в две строки тоже */
  > svg {
    flex: none;
    margin-top: 5px;
  }
`,Ot=a.span`
  ${et}
  color: ${({$dim:e})=>e?`inherit`:o.textPrimary};
  font-weight: 600;
`,kt=a.span`
  ${et}
  position: relative;
  flex: 1 1 0;
  color: ${({$dim:e})=>e?`inherit`:o.textSecondary};

  ${({$lines:e=1})=>e>1&&i`
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: ${e};
      white-space: normal;
    `}
`})))()}var At,jt;function Mt(){return(Mt=e((()=>{l(),s(),r(),H(),At=a.span`
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({$color:e})=>e};
`,jt=a($e)`
  .trend-pair-body {
    position: relative;
    display: grid;
    flex: 1;
    min-height: 0;
    grid-template-columns: minmax(0, 1fr) 32px;
    grid-template-rows: minmax(0, auto) minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' '. .' 'readout open';
    column-gap: 8px;
    margin-top: 8px;
  }

  .trend-pair-plot {
    grid-area: chart;
    min-width: 0;
    min-height: 0;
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

  /* В S строка периода и базы идёт и над колонкой кнопки: кнопка внизу,
     а «Май 2027, изменение с января» шире колонки сводки */
  &[data-slot='s'] .trend-pair-readout-head {
    margin-right: calc(-32px - ${c.x4});
  }

  /* В S колонки по содержимому: значение с десятыми помещается целиком,
     второй ряд начинается после первого, а не с середины. */
  &[data-slot='s'] .trend-pair-series-list {
    grid-template-columns: repeat(2, minmax(0, max-content));
  }

  .trend-pair-series-name {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .trend-pair-period,
  .trend-pair-series-name > span:last-child,
  .trend-pair-value > span,
  .trend-pair-value > small,
  .trend-pair-detail {
    position: relative;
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

  /* Колонка шире на 6 px: строка изменения у кнопки помещается вместе с зазором */
  &[data-slot='m'] .trend-pair-body {
    grid-template-columns: minmax(0, 1fr) 156px;
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'chart readout';
    column-gap: 16px;
  }

  &[data-slot='m'] .trend-pair-readout {
    align-self: center;
  }

  /* Строка периода и базы общая для обоих рядов: в узкой колонке M в две
     строки и с отступом больше, чем от названия ряда до числа */
  &[data-slot='m'] .trend-pair-readout-head {
    margin-bottom: ${c.x4};
  }

  &[data-slot='m'] .trend-pair-period {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    white-space: normal;
  }

  &[data-slot='m'] .trend-pair-series-list {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  /* Зазор до круглой кнопки как в остальных карточках */
  &[data-slot='m'] .trend-pair-series:last-child .trend-pair-detail {
    padding-right: calc(32px + ${c.x4});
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

  /* График занимает всё место над сводкой, как у остальных вариантов L.
     Текст сводки на том же расстоянии от оси, без линий-разделителей. */
  &[data-slot='l'] .trend-pair-body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: 'chart' 'readout';
    row-gap: ${c.x8};
    margin-top: 12px;
  }

  &[data-slot='l'] .trend-pair-plot > * {
    height: 100%;
    max-height: none;
  }

  &[data-slot='l'] .trend-pair-readout {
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

  &[data-slot='l'] .trend-pair-series-list {
    gap: 16px;
    padding-right: 44px;
  }

  &[data-slot='l'] .trend-pair-value {
    margin: 2px 0;
    font-size: 36px;
    line-height: 40px;
  }

  &[data-slot='l'] .trend-pair-value > small {
    font-size: 13px;
  }
`})))()}function Nt(e){return typeof e!=`number`||!Number.isFinite(e)?e==null?``:String(e):Math.abs(e)>=1e6?g(Vt.format(e)):m(e)}function U(e,t){return b(e,t??``)}function Pt(e){return Ht[e-1]??``}function Ft(e){let t=String(e??``).trim().toLowerCase().split(/\s+/).pop()??``;return Ht.indexOf(t.replace(/\.$/,``))}function It(e){let t=Ft(e);return t>=0?Ut[t]:String(e??``)}function Lt(e){return e.charAt(0).toUpperCase()+e.slice(1)}function Rt(e,t){let n=/^\d{1,2}\s+(\S+)$/u.exec(e.trim())?.[1];return t!==void 0&&n&&Gt(n)>=0?`${e} ${t}`:void 0}function zt(e,t){let n=Ut[Gt(e)];return n===void 0?Rt(e,t)??Lt(e):t===void 0?n:`${n} ${t}`}function Bt(e,t){return Wt[Gt(e)]??Rt(e,t)??e}var Vt,Ht,Ut,Wt,Gt;function W(){return(W=e((()=>{T(),Vt=new Intl.NumberFormat(`ru-RU`,{notation:`compact`,maximumFractionDigits:1}),Ht=[`янв`,`фев`,`мар`,`апр`,`май`,`июн`,`июл`,`авг`,`сен`,`окт`,`ноя`,`дек`],Ut=[`Январь`,`Февраль`,`Март`,`Апрель`,`Май`,`Июнь`,`Июль`,`Август`,`Сентябрь`,`Октябрь`,`Ноябрь`,`Декабрь`],Wt=[`января`,`февраля`,`марта`,`апреля`,`мая`,`июня`,`июля`,`августа`,`сентября`,`октября`,`ноября`,`декабря`],Gt=e=>Ht.indexOf(e.trim().toLowerCase())})))()}function Kt({value:e,better:t,target:n,valueDigits:r,children:i}){let a=Xe(e,t,n,r);return(0,G.jsx)(bt,{"data-tone":a,$positive:a&&a===`positive`,children:i})}function qt({value:e,unit:t,size:n}){let r=t?.trim()===`%`;return(0,G.jsxs)(yt,{$size:n,children:[e,r&&`%`,t&&!r&&(0,G.jsx)(`span`,{children:t})]})}function Jt({title:e,fullTitle:t,titleLines:n,titleTooltipProps:r,period:i,headerSelect:a,loading:o}){return e===void 0&&!a&&i===void 0&&!o?null:(0,G.jsxs)(tt,{children:[e!==void 0&&(0,G.jsx)(te,{as:nt,text:e,fullText:t,titleLines:n,titleTooltipProps:r}),e===void 0&&o&&(0,G.jsx)(j,{"data-chart-placeholder":`header-title`,width:`55%`,height:c.x10}),e===void 0&&!o&&(0,G.jsx)(`span`,{}),a?(0,G.jsx)(N,{...a}):i!==void 0&&i!==``&&(0,G.jsx)(L,{period:String(i)})]})}function Yt({size:e,action:t,chart:n,num:r,unit:i,cap:a,side:o}){return(0,G.jsx)(Zt,{size:e,chart:n,compactSummary:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(qt,{value:r,unit:i,size:32}),(0,G.jsx)(Xt,{cap:a})]}),side:o,corner:(0,G.jsx)(rt,{action:t})})}function Xt({cap:e}){let t=F(e,{lines:2});return(0,G.jsxs)(vt,{ref:t.ref,onMouseEnter:t.onMouseEnter,onMouseLeave:t.onMouseLeave,children:[e,t.tooltip]})}function Zt({size:e,chart:t,compactSummary:n,side:r,corner:i}){return(0,G.jsxs)(G.Fragment,{children:[e===`s`&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(it,{children:t}),(0,G.jsx)(at,{}),(0,G.jsxs)(ot,{children:[(0,G.jsx)(st,{children:n}),i]})]}),e===`m`&&(0,G.jsxs)(ut,{children:[(0,G.jsx)(dt,{children:t}),(0,G.jsxs)(ft,{children:[(0,G.jsx)(pt,{children:r}),i]})]}),e===`l`&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(ct,{children:t}),(0,G.jsxs)(lt,{children:[(0,G.jsx)(pt,{children:r}),i]})]})]})}function Qt(e,t,n){let[r,i]=(0,$t.useState)({scope:n}),a=e=>e!==void 0&&e>=0&&e<=t?e:void 0,o=r.scope===n?a(r.hovered):void 0,s=r.scope===n?a(r.pinned):void 0;return(r.scope!==n||r.hovered!==o||r.pinned!==s)&&i({scope:n,hovered:o,pinned:s}),{selectedIndex:o??s??e,onHover:e=>i(t=>({...t,hovered:a(e)})),onSelect:e=>i(t=>({...t,pinned:a(e)}))}}var $t,G,en,tn,nn;function rn(){return(rn=e((()=>{k(),M(),I(),z(),l(),$t=t(),Qe(),H(),W(),G=n(),en={s:124,m:190,l:310},tn={s:112,m:190,l:300},nn=e=>`${m(Math.round(e))}%`})))()}function an(e){return Math.max(0,Math.floor(e/fn))}function on(e,t,n){let r=fn/2;e.forEach(e=>{e.top=Math.min(n-_n(e),Math.max(t,e.y-r))});let i=t;for(let t of e)t.top=Math.max(t.top,i),i=t.top+_n(t);let a=n;for(let t of[...e].reverse())t.top=Math.min(t.top,a-_n(t)),a=t.top}function sn(e,t,n,r,i){let a=e.reduce((e,t)=>e+_n(t),0),o=Math.max(0,a-(n-t)),s=t-o/2,c=n+o/2;c>i&&(s-=c-i,c=i),s<r&&(c=Math.min(i,c+r-s),s=r);let l=e.length>1?(c-s-a)/(e.length-1):0,u=s;for(let t of e)t.top=u,u+=_n(t)+Math.max(0,l)}function cn({items:e,mode:t,count:n,valueDigits:r,highlight:i,measure:a=gn,onEnter:s,onClick:c,onLeave:l}){let u=ge(),d=be(),f=Ce();if(!u||!d||!f||n===0||!e.length)return null;let p=u.y+u.height+16,h=e=>u.x+(e+.5)*u.width/n,g=Math.max(...e.map(({at:e})=>h(e)))+pn-mn,_=Math.max(0,f-g-6-4-4),v=e.map(e=>{let n=m(e.value,r),i=r===void 0&&a(n,12,600)>_-12?Nt(e.value):n,o=a(i,12,600)+4+a(x(e.name),12),s=o<=_||t===`even`?1:hn;return{...e,x:h(e.at),y:Number(d(e.value)),top:0,lines:s,overflow:o-_,displayValue:i,title:[e.name,n,e.period].filter(Boolean).join(` · `)}}).sort((e,t)=>e.y-t.y),y=+p,b=v.reduce((e,t)=>e+t.lines,0);for(let e of[...v].filter(({lines:e})=>e>1).sort((e,t)=>e.overflow-t.overflow)){if(b*fn<=y)break;b-=e.lines-1,e.lines=1}let S=_>0?an(y):0,C=v;if(S===0)C=[];else if(v.length>S){let e=Array.from({length:S},(e,t)=>S===1?0:Math.round(t*(v.length-1)/(S-1))),t=v.findIndex(e=>e.key===i);if(t>=0&&!e.includes(t)){let n=e.reduce((n,r,i)=>Math.abs(r-t)<Math.abs((e[n]??0)-t)?i:n,0);e[n]=t}C=e.flatMap(e=>v.slice(e,e+1))}t===`even`&&C.length>1?sn(C,u.y,u.y+u.height,0,p):on(C,0,p);let w=new Set(C.map(e=>e.key)),T=e=>i==null||i===e.key?e.color:o.textTertiary,E=(e,t,n)=>({role:`button`,"aria-label":t,onMouseEnter:n&&s?()=>s(e.key):void 0,onMouseLeave:n?l:void 0,onFocus:s&&(()=>s(e.key)),onBlur:l,onClick:c&&(()=>c(e.key)),onKeyDown:c&&(t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),c(e.key))})});return(0,K.jsxs)(`g`,{children:[c&&v.filter(e=>!w.has(e.key)).map(e=>(0,K.jsx)(Et,{className:`series-end-point`,...E(e,e.title,!0),tabIndex:0,children:(0,K.jsx)(`circle`,{cx:e.x,cy:e.y,r:6,fill:`transparent`})},e.key)),C.map(e=>(0,K.jsx)(ln,{hit:E(e,e.title,!1),tabIndex:c?0:void 0,tooltip:e.title,x:g,top:e.top,width:f-g,lines:e.lines,color:T(e),dim:i!=null&&i!==e.key,value:e.displayValue,name:e.name},e.key))]})}function ln({hit:e,tabIndex:t,tooltip:n,x:r,top:i,width:a,lines:s,color:c,dim:l,value:u,name:d}){let f=F(n,{lines:s}),p=s*fn;return(0,K.jsxs)(Et,{className:`series-end-label`,...e,tabIndex:t,onMouseEnter:f.onMouseEnter,onMouseLeave:f.onMouseLeave,children:[(0,K.jsx)(`rect`,{x:r-mn,y:i,width:a+mn,height:p,fill:`transparent`}),(0,K.jsx)(`foreignObject`,{x:r,y:i,width:a,height:p,color:o.textTertiary,pointerEvents:`none`,children:(0,K.jsxs)(Dt,{children:[(0,K.jsx)(`svg`,{width:6,height:6,"aria-hidden":`true`,children:(0,K.jsx)(`circle`,{cx:mn,cy:mn,r:mn,fill:c})}),(0,K.jsx)(Ot,{$dim:l,children:u}),(0,K.jsx)(kt,{ref:f.ref,$dim:l,$lines:s,children:x(d)})]})}),f.tooltip]})}function un({count:e,selected:t,compare:n,ink:r,paper:i,accent:a,valueDigits:s,baseRing:c}){let l=ge(),u=be();if(!l||!u||e===0)return null;let d=l.width/e,f=e=>l.x+(e+.5)*d,p=e=>Number(u(e)),h=l.x+l.width,g=[];if(n){let c=e-1,l=p(n.forecast),u=p(n.plan),d=l<=u;g.push((0,K.jsx)(`circle`,{cx:f(c),cy:u,r:3,fill:r},`pd`)),t!==c&&g.push((0,K.jsx)(`circle`,{cx:f(c),cy:l,r:4.5,fill:i,stroke:a,strokeWidth:2},`fr`)),g.push((0,K.jsxs)(`text`,{x:h,y:d?l-10:l+18,textAnchor:`end`,fontSize:12,fontWeight:600,fill:o.textAccent,children:[`≈ `,m(n.forecast,s)]},`ft`),(0,K.jsx)(`text`,{x:h,y:d?u+18:u-10,textAnchor:`end`,fontSize:12,fontWeight:600,fill:r,children:m(n.plan,s)},`pt`))}return c&&t!==0&&g.push((0,K.jsx)(`circle`,{cx:f(0),cy:p(c.value),r:3.5,fill:i,stroke:c.color,strokeWidth:2},`br`)),(0,K.jsx)(`g`,{children:g})}var K,dn,fn,pn,mn,hn,gn,_n;function vn(){return(vn=e((()=>{z(),T(),s(),je(),he(),H(),W(),K=n(),dn=(e,t=12)=>e.length*t*.58,fn=16,pn=16,mn=3,hn=2,gn=(e,t=12)=>dn(e,t),_n=({lines:e})=>e*fn})))()}function yn(e,t){return e?o.textTertiaryActive:t?o.textAccent:o.textSecondary}function bn({x:e,y:t,payload:n}){let r=(0,xn.useContext)(Cn),i=ge(),a=Ce();if(!r)return null;let{current:s,selected:c,longest:l,every:u,lastSelectable:d,labels:f,endSeries:p,onTickHover:m,onTickSelect:h,quarters:g,count:_}=r,v=Number(e??0),y=Number(t??0),b=Number(n?.value??0),x=2*Number(n?.offset??0),S=u?l*12*.58+14:Math.max(30,l*12*.58+6),C=x>0?Math.max(1,Math.ceil(S/x)):1;u&&(C=Math.ceil(C/u)*u);let w=i?.x??0,T=(a??w+(i?.width??0))-2,E=e=>v+(e-b)*x,D=c==null?0:dn(f[c]??``,12)*1.08/2+2,O=c==null?0:Math.min(T-D,Math.max(w+D,E(c))),k=s,A=y+13,j=d==null||b<=d,M=(e,t,n,r,i,a)=>a?(0,Sn.jsx)(`foreignObject`,{x:w,y:A-12*.7,width:Math.max(0,T-w),height:12*1.4,children:(0,Sn.jsx)(P,{as:Tt,text:a,$color:r,$bold:i})}):(0,Sn.jsx)(wt,{$selectable:j&&!!h,x:t,y:A,dy:`0.35em`,textAnchor:n,fontSize:12,fill:r,fontWeight:i?600:void 0,pointerEvents:j&&(m||h)?`bounding-box`:void 0,onMouseEnter:j&&m?()=>m?.(b):void 0,onMouseLeave:j&&d!=null&&m?()=>m?.(void 0):void 0,onClick:j&&h?()=>h?.(b):void 0,children:e}),N=f[b]??``,F=p?Math.max(1,Math.floor((T-w)/(12*.67))):1/0,I=Array.from(N),L=I.length>F?`${I.slice(0,F-1).join(``)}…`:N,R=N===L?void 0:N;if(c!=null&&b===c)return M(L,O,`middle`,o.textAccent,!0,R);if(g&&!u&&C>1){let e=Math.floor(b/3);if(b%3!=0||c!=null&&Math.floor(c/3)===e)return(0,Sn.jsx)(`g`,{});let t=-1/0,n;for(let e=0;e<_&&!(c!=null&&Math.floor(c/3)===e/3&&(e+=3,e>=_));e+=3){let r=dn(`${e/3+1} кв.`,12)-6,i=E(e)-x/2+2;c!=null&&O<i+r&&O+D+6>i&&(i=O+D+6);let a=!(c!=null&&i<O+D+5&&i+r>O-D-5)&&i>=t+4&&i+r<=T;a&&(t=i+r),e===b&&(n=a?i:void 0)}if(n==null)return(0,Sn.jsx)(`g`,{});let r=Math.min(b+2,_-1),i=k!=null&&k>=b&&k<=r,a=k!=null&&b>k;return M(`${e+1} кв.`,n,`start`,yn(a,i),i)}let ee=k!=null&&b===k,z=p&&k!=null&&c!==k;if(b%C!==0&&!(z&&ee))return(0,Sn.jsx)(`g`,{});let te=dn(L,12)*(z&&ee?1.08:1)/2,ne=Math.min(T-te,Math.max(w+te,v));if(c!=null&&Math.abs(ne-O)<D+te+4)return(0,Sn.jsx)(`g`,{});if(z&&!ee){let e=Math.min((T-w)/2,dn(f[k]??``,12)*1.08/2),t=Math.min(T-e,Math.max(w+e,E(k)));if(Math.abs(ne-t)<e+te+4)return(0,Sn.jsx)(`g`,{})}return M(L,ne,`middle`,yn(k!=null&&b>k,ee),ee,R)}var xn,Sn,Cn,wn;function Tn(){return(Tn=e((()=>{R(),s(),xn=t(),je(),he(),H(),vn(),Sn=n(),Cn=(0,xn.createContext)(null),wn=e=>(0,Sn.jsx)(bn,{...e})})))()}function En(e,t){let n=1/0,r=-1/0;for(let i of e)for(let e of t){let t=w(i[e.key]);t!==null&&(n=Math.min(n,t),r=Math.max(r,t))}return Number.isFinite(n)?{low:n,high:r}:void 0}function Dn({count:e,onHover:t,onSelect:n,lastSelectable:r}){let i=ge(),a=_e();if(!i||!a||e===0)return null;let o=i.width/e;return(0,q.jsx)(Ct,{onMouseLeave:()=>t?.(),children:Array.from({length:(r??e-1)+1},(e,r)=>(0,q.jsx)(`rect`,{x:i.x+r*o,y:i.y,width:o,height:a-i.y,fill:`transparent`,onMouseEnter:()=>t?.(r),onClick:()=>n?.(r)},r))})}function On({count:e,selected:t,tail:n,uid:r,value:i,color:a,planStart:s,baseline:c,baselineShift:l=0}){let u=ge(),d=be();if(!u||!d||!e)return null;let f=u.width/e,p=t===void 0?u.x+u.width:u.x+(t+.5)*f,m=i===null?u.y:Number(d(i))+6,h=c?Number(d(c.value)):0,g=u.x+f/2,_=s&&v({lines:s.lines.map(e=>e.map((e,t)=>({x:u.x+(t+.5)*f,y:e===null?null:Number(d(e))}))),anchor:s.anchor,left:u.x,width:48*.62+2,top:1,bottom:u.y+u.height});return(0,q.jsxs)(`g`,{pointerEvents:`none`,children:[n&&(0,q.jsx)(`clipPath`,{id:`${r}-past`,children:(0,q.jsx)(`rect`,{x:u.x-40,y:u.y-40,width:p-u.x+40,height:u.height+80})}),t!==void 0&&(0,q.jsx)(`line`,{x1:p,x2:p,y1:n?u.y:m,y2:u.y+u.height+Bn,stroke:n?o.textPrimary:a,strokeDasharray:`2 3`,strokeOpacity:n?.4:.6}),_!==void 0&&(0,q.jsx)(`text`,{x:u.x,y:_,fontSize:Hn,fill:o.textSecondary,children:Vn}),c&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`defs`,{children:[(0,q.jsxs)(`linearGradient`,{id:`${r}-baseline-line`,gradientUnits:`userSpaceOnUse`,x1:0,x2:0,y1:h+l-.5,y2:h+l+.5,children:[(0,q.jsx)(`stop`,{offset:0,stopColor:c.up}),(0,q.jsx)(`stop`,{offset:.5,stopColor:c.up}),(0,q.jsx)(`stop`,{offset:.5,stopColor:c.down}),(0,q.jsx)(`stop`,{offset:1,stopColor:c.down})]}),(0,q.jsx)(`linearGradient`,{id:`${r}-baseline-fill`,href:`#${r}-baseline-line`})]}),(0,q.jsx)(`line`,{x1:g,x2:u.x+u.width,y1:h,y2:h,stroke:o.textTertiary}),(0,q.jsx)(`text`,{x:g-4,y:h+16,fontSize:12,fill:o.textSecondary,children:c.label})]})]})}function kn(e,t,n,r){if(!n||t===void 0)return 0;let i=e.map(e=>w(e[t])).find(e=>e!==null&&e!==n.value);return i==null?0:Math.sign(i-n.value)*r*1.3/2}function An(e,t,n){return t===e.value?n:t>e.value?e.up:e.down}function jn(e,t,n){return({viewBox:r})=>(0,q.jsx)(`text`,{x:r?.x??0,y:(r?.y??0)+t,fontSize:12,fill:o.textSecondary,pointerEvents:`none`,children:m(e,n)})}function Mn(e){return e-Un-Gn-Kn}function Nn(e){return Un+Mn(e)+16}function Pn({count:e,selected:t,points:n}){let r=ge(),i=be();if(!r||!i||!e||t===void 0)return null;let a=r.x+(t+.5)*r.width/e;return(0,q.jsx)(`g`,{children:n.map(({key:e,value:t,color:n})=>(0,q.jsx)(fe,{cx:a,cy:Number(i(t)),color:n},e))})}function Fn(e,t,n){return t.flatMap(({key:t,color:r,label:i})=>{for(let a=e.length-1;a>=0;--a){let o=w(e[a]?.[t]);if(o!==null)return[{at:a,color:r,key:t,name:i,period:n[a],value:o}]}return[]})}function In({data:e,categoryKey:t,series:n,valueDigits:r,title:i,height:a,selectedColor:s,lineWidth:c=2.5,fill:l=.1,selectedIndex:u,selectionText:d,currentIndex:f,tickEvery:p,tail:h=!1,isolatedDots:g=!1,valuePad:_=[.08,.08],planStartLabel:v,endCompare:y,highlight:b,onHighlight:x,seriesLabels:S,baseline:C,rangeLines:T,lastSelectable:E,onHover:D,onSelect:O}){let k=(0,Ln.useId)().replace(/:/g,``),A=(0,Ln.useRef)(null),j=ce(A),M=(0,Ln.useMemo)(()=>e.map((e,t)=>({...e,[Rn]:t})),[e]),N=(0,Ln.useMemo)(()=>e.map(e=>String(e[t]??``)),[e,t]),P=(0,Ln.useMemo)(()=>En(e,n),[e,n]),F=(0,Ln.useMemo)(()=>S?Fn(e,n,N):[],[e,N,n,S]),I=u!==void 0&&u>=0&&u<e.length?u:void 0,L=O?Math.min(E??e.length-1,e.length-1):-1,R=!h&&e.length>6&&(!S||N.length<=12&&N.every((e,t)=>e===Pt(t+1))),ee=(0,Ln.useMemo)(()=>({selected:I,current:f,count:e.length,labels:N,longest:N.reduce((e,t)=>Math.max(e,t.length),1),every:p,quarters:R,endSeries:!!S,lastSelectable:E,onTickHover:R?void 0:D,onTickSelect:R?void 0:O}),[f,e.length,N,E,D,O,R,I,S,p]),z=F.reduce((e,t)=>Math.max(e,j(m(t.value,r),12,600)+4+j(t.name,12)),0),te=z===0?0:Math.min(S===`even`?124:170,Math.max(92,Math.ceil(z)+23+4)),[ne,re]=_,ie=P?.low??0,ae=P?.high??1,oe=ae-ie||Math.abs(ae)||1;if(!Number.isFinite(oe))return(0,q.jsx)(St,{$height:a,children:`Диапазон значений слишком велик для шкалы`});let se=Math.max(-Number.MAX_VALUE,ie-oe*ne),le=Math.min(Number.MAX_VALUE,ae+oe*re),ue=Number.isFinite(le-se)?[se,le]:[ie,ae],B=n[0],de=n.find(e=>e.dash&&!e.forecast),fe=n.find(e=>e.forecast),V=(t,n)=>t===void 0||n===void 0?null:w(e[t]?.[n]),pe=B?.color??o.dataBlue,he=V(I,B?.key),ge=he??V(I,fe?.key),_e=C&&ge!==null?An(C,ge,pe):s??pe,ye=v&&de&&V(0,de.key)!==null?{lines:n.map(t=>e.map(e=>w(e[t.key]))),anchor:n.indexOf(de)}:void 0,be=V(e.length-1,de?.key),xe=V(e.length-1,fe?.key),Ce=y&&be!==null&&xe!==null?{plan:be,forecast:xe}:void 0,we=h?`linear`:`monotone`,Te=C?`${k}-baseline-fill`:`${k}-fill`,Oe={isAnimationActive:`auto`,animationDuration:700,animationEasing:`ease-out`},ke=h?`${k}-past`:void 0,je=Math.max(0,Math.min(L,I??f??0));function Ne(e){switch(e.key){case`ArrowDown`:case`ArrowLeft`:O?.(Math.max(0,je-1));break;case`ArrowUp`:case`ArrowRight`:O?.(Math.min(L,je+1));break;case`Home`:O?.(0);break;case`End`:O?.(L);break;default:return}e.preventDefault(),D?.()}function Ie(e){return e===B||e.forecast?_e:e.color}let Le=I===void 0?[]:n.flatMap(e=>{let t=V(I,e.key);return t===null||e.forecast&&he!==null||e.dash&&!e.forecast?[]:[{key:e.key,value:t,color:Ie(e)}]});function Re(e){return b!==void 0&&b!==e.key?o.textTertiary:e.color}function ze(t,{index:n,cx:r,cy:i}){if(r==null||i==null||n==null)return(0,q.jsx)(`g`,{},n);let a=V(n,t.key);if(a===null)return(0,q.jsx)(`g`,{},n);if(n===I)return t.forecast&&he!==null?(0,q.jsx)(`g`,{},n):t.dash&&!t.forecast?Ce?(0,q.jsx)(`g`,{},n):(0,q.jsx)(`circle`,{cx:r,cy:i,r:3.5,fill:Wn,stroke:t.color,strokeWidth:2},n):(0,q.jsx)(`circle`,{cx:r,cy:i,r:4.5,fill:Ie(t),stroke:Wn,strokeWidth:2,pointerEvents:`none`},n);let o=g&&V(n-1,t.key)===null&&V(n+1,t.key)===null,s=F.some(e=>e.key===t.key&&e.at===n),c=t.forecast&&a===V(n,B?.key),l=Ce&&n===e.length-1&&(t===de||t===fe);if(!o||s||c||l)return(0,q.jsx)(`g`,{},n);let u=Re(t);return t===B&&C&&(u=An(C,a,u)),(0,q.jsx)(`circle`,{cx:r,cy:i,r:3,fill:t.forecast?Wn:u,stroke:t.forecast?t.color:void 0,strokeWidth:t.forecast?1.5:void 0,pointerEvents:x?void 0:`none`,className:x?`trend-series-hit`:void 0,onMouseEnter:x&&(()=>x(t.key)),onMouseLeave:x&&(()=>x()),onClick:x&&(()=>x(t.key,!0))},n)}return(0,q.jsx)(xt,{ref:A,$height:a,$clipId:ke,role:L>=0?`slider`:`group`,"aria-valuemin":L>=0?1:void 0,"aria-valuemax":L>=0?L+1:void 0,"aria-valuenow":L>=0?je+1:void 0,"aria-valuetext":L>=0?d??N[je]:void 0,"aria-label":i,tabIndex:L>=0?0:void 0,onKeyDown:L>=0?Ne:void 0,children:(0,q.jsx)(Cn.Provider,{value:ee,children:(0,q.jsx)(Se,{width:`100%`,height:`100%`,children:(0,q.jsxs)(Me,{data:M,accessibilityLayer:!1,margin:{top:Un,right:te,bottom:Gn,left:0},onMouseLeave:()=>{D?.(),x?.()},children:[(0,q.jsx)(`defs`,{children:(0,q.jsxs)(`linearGradient`,{id:`${k}-fill`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,q.jsx)(`stop`,{offset:`0`,stopColor:pe,stopOpacity:l}),(0,q.jsx)(`stop`,{offset:`1`,stopColor:pe,stopOpacity:0})]})}),(0,q.jsx)(Ee,{height:Kn,axisLine:!1,tickLine:!1,tickMargin:9,dataKey:zn,scale:`band`,tick:wn,interval:0}),(0,q.jsx)(Ae,{type:`number`,domain:ue,hide:!0}),(0,q.jsx)(On,{count:e.length,selected:I,tail:h,uid:k,value:ge,color:_e,planStart:ye,baseline:C,baselineShift:kn(e,B?.key,C,c)}),T&&P&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(De,{y:ae,stroke:o.surfaceTransparentSecondary,strokeWidth:1,label:jn(ae,-5,r)}),ie!==ae&&(0,q.jsx)(De,{y:ie,stroke:o.surfaceTransparentSecondary,strokeWidth:1,label:jn(ie,15,r)})]}),l>0&&B&&(0,q.jsx)(Pe,{dataKey:B.key,type:we,stroke:`none`,baseValue:T&&P?ie:C?.value,fill:`url(#${Te})`,fillOpacity:C?l:1,activeDot:!1,dot:!1,...Oe}),h&&n.map(e=>(0,q.jsx)(me,{dataKey:e.key,type:we,stroke:o.textPrimary,strokeOpacity:.28,strokeWidth:c,activeDot:!1,dot:!1,...Oe},`${e.key}-rest`)),n.map(e=>(0,q.jsx)(me,{dataKey:e.key,type:we,name:e.label,stroke:e===B&&C?`url(#${k}-baseline-line)`:Re(e),strokeWidth:e.dash&&!e.forecast?1.25:c*(b===e.key?1.3:1),strokeDasharray:e.dash,strokeLinecap:e.forecast?`round`:void 0,legendType:`line`,className:h?`trend-colored-tail`:void 0,activeDot:!1,dot:I!==void 0||g?t=>ze(e,t):!1,...Oe},e.key)),x&&n.map(e=>(0,q.jsx)(me,{className:`trend-series-hit`,dataKey:e.key,type:we,stroke:`transparent`,strokeWidth:14,dot:!1,activeDot:!1,isAnimationActive:!1,onMouseEnter:()=>x(e.key),onMouseLeave:()=>x(),onClick:()=>x(e.key,!0)},`${e.key}-hit`)),!!Le.length&&(0,q.jsx)(ve,{zIndex:Fe.scatter-1,children:(0,q.jsx)(Pn,{count:e.length,selected:I,points:Le})}),(Ce||C)&&(0,q.jsx)(ve,{zIndex:1300,children:(0,q.jsx)(un,{count:e.length,selected:I,ink:o.textPrimary,paper:Wn,accent:pe,valueDigits:r,compare:Ce,baseRing:C&&{value:C.value,color:o.textSecondary}})}),S&&!!F.length&&(0,q.jsx)(ve,{zIndex:1300,children:(0,q.jsx)(cn,{items:F,mode:S,count:e.length,valueDigits:r,highlight:b,measure:j,onEnter:x&&(e=>x(e)),onClick:x&&(e=>x(e,!0)),onLeave:x&&(()=>x())})}),L>=0&&(0,q.jsx)(ve,{zIndex:Fe.label+(R?1:-1),children:(0,q.jsx)(Dn,{count:e.length,lastSelectable:L,onHover:D,onSelect:O})})]})})})})}var Ln,q,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn;function qn(){return(qn=e((()=>{re(),de(),S(),s(),Ln=t(),xe(),ke(),pe(),Ne(),V(),we(),je(),he(),Te(),Oe(),ye(),H(),W(),vn(),Tn(),q=n(),Rn=Symbol(`bandIndex`),zn=e=>e[Rn],Bn=16,Vn=`План`,Hn=12,Un=18,Wn=`var(--chart-card-point-ring)`,Gn=10,Kn=30})))()}function Jn(e){let{size:t=`s`,variant:n,data:r}=e,i=n??`pair`;if(i===`pair`)return(0,J.jsxs)(`div`,{className:`trend-pair-body`,children:[(0,J.jsx)(`div`,{className:`trend-pair-plot`,children:(0,J.jsx)(A,{"data-chart-placeholder":`plot`,width:`100%`,height:tn[t]})}),(0,J.jsx)(`div`,{className:`trend-pair-readout`,"data-chart-placeholder":`summary`,children:(0,J.jsx)(`div`,{className:`trend-pair-series-list`,"data-chart-placeholder":`series`,children:[0,1].map(e=>(0,J.jsx)(j,{width:`86%`,height:t===`s`?c.x12:c.x16},e))})})]});let a=en[t],o=n===`ends`?r:void 0,s=o?.series.filter(({values:e})=>e.some((e,t)=>t<o.periods.length&&w(e)!==null)),l=Math.min(s?.length??3,an(Nn(a))),u=i===`ends`&&l>0,d=n===`forecast`?r:void 0,f=i===`forecast`&&t!==`s`&&(!d||d.currentMonth>=1&&Ke(Ge(d),d.currentMonth)!==null),p=u?(0,J.jsxs)(Zn,{children:[(0,J.jsx)(A,{"data-chart-placeholder":`plot`,width:`75%`,height:a}),(0,J.jsx)(Qn,{"data-chart-placeholder":`end-labels`,children:Array.from({length:l},(e,t)=>(0,J.jsx)(j,{width:t%2==0?`100%`:`70%`,height:c.x6},t))})]}):(0,J.jsx)(A,{"data-chart-placeholder":`plot`,width:`100%`,height:a});return(0,J.jsx)(Zt,{size:t,chart:p,compactSummary:(0,J.jsx)(Yn,{"data-chart-placeholder":`summary`,children:(0,J.jsx)(j,{width:`64%`,height:c.x16})}),side:(0,J.jsxs)(Xn,{"data-chart-placeholder":`summary`,children:[(0,J.jsx)(j,{width:`70%`,height:i===`scale`?c.x16:c.x20}),f&&(0,J.jsx)(j,{"data-chart-placeholder":`forecast-detail`,width:`87%`,height:c.x8})]}),corner:null})}var J,Yn,Xn,Zn,Qn;function $n(){return($n=e((()=>{k(),l(),r(),Ye(),rn(),vn(),qn(),J=n(),Yn=a(O)`
  width: 154px;
  max-width: 100%;
`,Xn=a(O)`
  width: 220px;
  max-width: 100%;
`,Zn=a.div`
  display: flex;
  align-items: center;
  gap: ${c.x4};
`,Qn=a(O)`
  flex: 1;
  gap: ${c.x4};
`})))()}function er({data:e,size:t=`s`,action:n,valueDigits:r,rows:i,better:a}){let{year:s,title:c,unit:l,label:u}=e,d=(0,tr.useMemo)(()=>i.map(({month:e,value:t})=>({month:Pt(e),value:t})),[i]),f=(0,tr.useMemo)(()=>[{key:`value`,label:u,color:o.dataBlue}],[u]),p=d.length-1,{selectedIndex:h,onHover:g,onSelect:_}=Qt(p,p,s),v=d[h],b=d[0]?.value??null,x=v?.value??null,S=d.some(e=>e.value!==null),w=S&&v?It(v.month):void 0,T=S&&v?zt(v.month,s):void 0,E=x===null?`—`:m(x,r),D=x===null?void 0:l,{delta:O,percent:k}=Be(x,b),A=l.trim()===`%`,j=C(l),M=`Сравнение недоступно`;S?x===null?M=`Нет значения`:b===null&&(M=`Нет данных за январь`):M=`Нет данных`;let N=(e,t)=>U(y(e,r),t||A?j:``),P=(e,t)=>(0,Y.jsxs)(Kt,{value:e,better:a,children:[N(e,t),` к`,`\xA0`,`январю`]}),F;return O===0?F=`без изменений`:O!==null&&k!==null&&(F=`${O>0?`рост`:`спад`} ${nn(Math.abs(k))}`),(0,Y.jsx)(Yt,{size:t,action:n,chart:S?(0,Y.jsx)(In,{title:c,data:d,categoryKey:`month`,series:f,height:en[t],currentIndex:p,selectedIndex:h,selectionText:[w,x===null?void 0:U(E,l),O===null?M:`${N(O,!0)} к январю`].filter(Boolean).join(`, `),onHover:g,onSelect:_,isolatedDots:!0,valuePad:[t===`l`?.1:.35,.08],baseline:b===null?void 0:{value:b,label:`Уровень января, ${U(m(b,r),A?l:``)}`,up:Ze(1,a)??o.dataBlue,down:Ze(-1,a)??o.dataBlue}}):(0,Y.jsx)(xt,{$height:en[t]}),num:E,unit:D,cap:(0,Y.jsxs)(Y.Fragment,{children:[T&&`${T} · `,O===null?M:P(O,!0)]}),side:(0,Y.jsxs)(Y.Fragment,{children:[T&&(0,Y.jsx)(mt,{children:T}),(0,Y.jsx)(qt,{value:E,unit:D,size:40}),(0,Y.jsx)(mt,{children:O===null?M:P(O,!0)}),O!==null&&b!==null&&(0,Y.jsxs)(gt,{children:[`В`,`\xA0`,`январе`,` `,U(m(b,r),A?l:``),F&&`, ${F}`]})]})})}var tr,Y;function nr(){return(nr=e((()=>{T(),s(),tr=t(),He(),Qe(),H(),rn(),qn(),W(),Y=n()})))()}function rr(e){return`series_${e.replace(/[^A-Za-z0-9]/gu,e=>`_${e.codePointAt(0)?.toString(16)}_`)}`}function ir(e){if(!e.length)return null;let t=0;for(let n of e){if(n===null)return null;t+=n}return w(t)}function ar({data:e,size:t=`s`,action:n,valueDigits:r,better:i,colors:a}){let[s,c]=(0,or.useState)(),[l,u]=(0,or.useState)(),d=(0,or.useMemo)(()=>e.series.map(({id:e,label:t})=>({id:e,key:rr(e),label:t,color:a.get(e)??o.dataBlue})),[a,e.series]),f=(0,or.useMemo)(()=>e.periods.map((t,n)=>({period:t,...Object.fromEntries(d.map(({key:t},r)=>[t,w(e.series[r]?.values[n])]))})),[e.periods,e.series,d]);(0,or.useEffect)(()=>{let e=new Set(d.map(({id:e})=>e));c(t=>t!==void 0&&e.has(t)?t:void 0),u(t=>t!==void 0&&e.has(t)?t:void 0)},[d]);let p=(0,or.useCallback)((e,t)=>{let n=e===void 0?void 0:d.find(t=>t.key===e)?.id;t?n!==void 0&&u(e=>e===n?void 0:n):c(n)},[d]),g=d.find(({id:e})=>e===s)??d.find(({id:e})=>e===l),_=f.length-1,v=f[_],b=d.map(({key:e})=>w(v?.[e])),x=ir(b),S=g?w(v?.[g.key]):x,T=g?w(f[0]?.[g.key]):ir(d.map(({key:e})=>w(f[0]?.[e]))),E=S!==null&&T!==null?w(S-T):null,D=E!==null&&T!==null?h(E,T):null,O=g&&S!==null&&x!==null&&x>0&&b.every(e=>e!==null&&e>=0)?S/x*100:null,k=f.some(e=>d.some(({key:t})=>e[t]!==null)),A=zt(e.periods[_]??``,e.year),j=Lt(g?.label??e.totalLabel??`Итого`),M=S===null?`—`:m(S,r),N=S===null?void 0:e.unit,F=(e.comparisonLabel??`с начала периода`).replace(/^с /,`с\xA0`),I=C(e.unit),L=E!==null&&(D===null||e.unit.trim()===`%`)?U(y(E,r),I):void 0,R=[D===null?void 0:`${y(Math.round(D))}%`,L].filter(Boolean).join(` · `),ee=E===null?void 0:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(Kt,{value:E,better:i,children:R}),F&&` ${F}`]}),z=S===null?k?`Нет значения`:`Нет данных`:ee;return(0,X.jsx)(Yt,{size:t,action:n,chart:k?(0,X.jsx)(In,{title:e.title,data:f,categoryKey:`period`,series:d,valueDigits:r,height:en[t],lineWidth:2.125,fill:0,currentIndex:_,valuePad:[.08,.06],isolatedDots:!0,highlight:g?.key,onHighlight:p,seriesLabels:t===`s`?`even`:`spread`}):(0,X.jsx)(xt,{$height:en[t]}),num:M,unit:N,cap:k?(0,X.jsxs)(X.Fragment,{children:[j,z&&(0,X.jsxs)(X.Fragment,{children:[` · `,z]})]}):z,side:(0,X.jsxs)(X.Fragment,{children:[k&&A&&(0,X.jsx)(P,{as:ht,text:A}),(0,X.jsx)(qt,{value:M,unit:N,size:40}),k?(0,X.jsxs)(mt,{children:[j,z&&(0,X.jsxs)(X.Fragment,{children:[` · `,z]})]}):z&&(0,X.jsx)(mt,{children:z}),O!==null&&(0,X.jsxs)(gt,{children:[nn(O),` `,e.shareLabel??`от суммы`]})]})})}var or,X;function sr(){return(sr=e((()=>{R(),T(),s(),or=t(),H(),rn(),qn(),W(),X=n()})))()}function cr(e,t,n){if(e===null)return n?`Нет прогноза`:`Нет факта`;if(t===null)return`Нет плана`;if(t===0)return`Нулевой план`;let r=e/t*100;return Number.isFinite(r)?`${nn(r)} плана`:`Процент недоступен`}function lr({data:e,size:t=`s`,action:n,valueDigits:r,better:i,rows:a}){let s=(0,ur.useMemo)(()=>a.map(e=>({...e,label:Pt(e.month)})),[a]),c=a.some(({month:t,fc:n})=>t>e.currentMonth&&n!==null),l=(0,ur.useMemo)(()=>{let t=[{key:`fact`,label:e.actualLabel??`Факт`,color:o.dataBlue},{key:`plan`,label:`План`,color:o.textPrimary,dash:`3 4`}];return c&&t.push({key:`fc`,label:`Прогноз`,color:o.dataBlue,dash:`1 6`,forecast:!0}),t},[e.actualLabel,c]),u=a.findIndex(({month:t})=>t===e.currentMonth),{selectedIndex:d,onHover:f,onSelect:p}=Qt(Math.max(0,u),a.length-1,e.year),h=a[d],g=h?.plan??null,_=h!==void 0&&h.month>e.currentMonth,v=(_?h?.fc:h?.fact)??null,b=_&&v!==null,x=It(s[d]?.label),S=zt(s[d]?.label??``,e.year),w=v===null?`—`:`${b?`≈\xA0`:``}${m(v,r)}`,T=v===null?void 0:e.unit,E=Re(v,g),D=cr(v,g,_),O=E===null||g===0?D:(0,Z.jsx)(Kt,{value:E,better:i,target:!0,valueDigits:r,children:D}),k=C(e.unit),A=E===null?void 0:(0,Z.jsxs)(Kt,{value:E,better:i,target:!0,valueDigits:r,children:[U(y(E,r),k),` к`,`\xA0`,`плану`]}),j=e.unit.trim()===`%`?e.unit:``,M=a[a.length-1]?.plan??null,N=Ke(a,e.currentMonth),P=Re(N,M);return(0,Z.jsx)(Yt,{size:t,action:n,chart:(0,Z.jsx)(In,{title:e.title,data:s,categoryKey:`label`,series:l,valueDigits:r,height:en[t],selectedColor:Ze(E,i,!0,r),currentIndex:u,selectedIndex:d,selectionText:[x,v===null?void 0:U(w,T),b?`прогноз`:void 0,D].filter(Boolean).join(`, `),onHover:f,onSelect:p,isolatedDots:!0,valuePad:[.25,.08],planStartLabel:a[0]?.plan!=null,endCompare:N!==null&&M!==null}),num:w,unit:T,cap:(0,Z.jsxs)(Z.Fragment,{children:[S,` · `,O,g===0&&A&&(0,Z.jsxs)(Z.Fragment,{children:[` · `,A]})]}),side:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(mt,{children:b?`${S}, прогноз`:S}),(0,Z.jsx)(qt,{value:w,unit:T,size:40}),(0,Z.jsx)(mt,{children:O}),A&&(0,Z.jsx)(gt,{children:A}),!_&&N!==null&&(0,Z.jsxs)(_t,{children:[`В`,`\xA0`,`декабре прогноз`,` `,U(m(N,r),j),M!==null&&`, план ${U(m(M,r),j)}`,P!==null&&(0,Z.jsxs)(Z.Fragment,{children:[`, `,(0,Z.jsx)(Kt,{value:P,better:i,target:!0,valueDigits:r,children:U(y(P,r),C(j))})]})]})]})})}var ur,Z;function dr(){return(dr=e((()=>{T(),s(),ur=t(),He(),Ye(),Qe(),H(),rn(),qn(),W(),Z=n()})))()}function fr({data:e,size:t=`s`,action:n,valueDigits:r,currentMonth:i}){let{title:a,year:s,label:c,unit:l,months:u}=e,{rows:d,currentIndex:f,hasValues:p}=(0,pr.useMemo)(()=>{let e=Le(u,i);return{currentIndex:e.currentIndex,hasValues:e.rows.some(({value:e})=>e!==null),rows:e.rows.map(({month:e,value:t})=>({month:Pt(e),value:t}))}},[u,i]),h=(0,pr.useMemo)(()=>[{key:`value`,label:c,color:o.dataBlue}],[c]),{selectedIndex:g,onHover:_,onSelect:v}=Qt(f,f,s),b=d[g],x=b?It(b.month):void 0,S=b?zt(b.month,s):void 0,w=b?.value??null,T=d[g-1]?.value??null,E=d[0]?.value??null,D=Re(w,T),O=Re(w,E),k=w===null?`—`:m(w,r),A=w===null?void 0:l,j=l.trim()===`%`?C(l):``,M=`Изменение за месяц недоступно`;p?w===null?M=`Нет значения`:g===0?M=`Нет данных за декабрь`:T===null?M=`Нет данных за прошлый месяц`:D!==null&&(M=`${U(y(D,r),j)} за месяц`):M=`Нет данных`;let N;return w!==null&&(N=E===null?`Нет данных за январь`:`Изменение с января недоступно`,O!==null&&(N=`${U(y(O,r),j)} с января`)),(0,Q.jsx)(Yt,{size:t,action:n,chart:(0,Q.jsx)(In,{title:a,data:d,categoryKey:`month`,series:h,valueDigits:r,height:en[t],currentIndex:f,selectedIndex:g,selectionText:[x,w===null?void 0:U(k,l),M,N].filter(Boolean).join(`, `),lastSelectable:f,onHover:_,onSelect:v,isolatedDots:!0,valuePad:[.45,.1],rangeLines:!0}),num:k,unit:A,cap:(0,Q.jsxs)(Q.Fragment,{children:[S&&`${S} · `,M]}),side:(0,Q.jsxs)(Q.Fragment,{children:[S&&(0,Q.jsx)(mt,{children:S}),(0,Q.jsx)(qt,{value:k,unit:A,size:40}),(0,Q.jsx)(mt,{children:M}),N&&(0,Q.jsx)(gt,{children:N})]})})}var pr,Q;function mr(){return(mr=e((()=>{T(),s(),pr=t(),He(),H(),rn(),qn(),W(),Q=n()})))()}function hr(e){return Math.abs(e)<=Number.MAX_VALUE/10?Math.round(e*10)/10:e}function gr(e,t){if(e===null||t===null)return null;let n=e-t;return Number.isFinite(n)?{delta:n,percent:h(n,t)}:null}function _r(e){let t=[],n=[];for(let[r,i]of e){let e=gr(r,i);e&&n.push(e.delta),e&&e.percent!==null&&t.push(e.percent)}let r=e=>+!!e.some(e=>!Number.isInteger(hr(e)));return{percent:r(t),delta:r(n)}}function vr(e,t,n,r,i,a,o){if(e===null)return{primary:`—`,status:`Нет значения`};let s=m(e,i);if(t===null)return{primary:s,primaryUnit:r,status:`Нет базы`};let c=e-t;if(!Number.isFinite(c))return{primary:s,primaryUnit:r,status:`Разница недоступна`};let l=i===void 0?y(hr(c),o?.delta):y(c,i),u=C(r),d=U(l,u),f=h(c,t),p=f===null?null:`${y(hr(f),o?.percent)}%`,g=Xe(c,a),_=t===0?`Нулевая база`:`Процент недоступен`,v=n?` с\u00a0${n}`:``;return p===null?{primary:l,primaryUnit:u,status:_,title:d+v,primaryTone:g}:{primary:p,status:d,context:v,detailTone:g}}function yr(){return(yr=e((()=>{T(),W(),Qe()})))()}function br({status:e,tone:t}){let n=F(e);return(0,$.jsxs)(`div`,{className:`trend-pair-detail`,ref:n.ref,onMouseEnter:n.onMouseEnter,onMouseLeave:n.onMouseLeave,children:[(0,$.jsx)(`span`,{"data-tone":t,children:e}),n.tooltip]})}function xr({data:e,size:t=`s`,action:n,valueDigits:r,better:i}){let[a,s]=(0,Sr.useState)(),[c,l]=(0,Sr.useState)(),{rows:u,indexById:f}=(0,Sr.useMemo)(()=>{let t=new Map;return{rows:e.points.map((e,n)=>(t.set(e.id,n),{pointId:e.id,dateLabel:e.label,first:w(e.values[0]),second:w(e.values[1])})),indexById:t}},[e.points]);(0,Sr.useEffect)(()=>{s(e=>e!==void 0&&f.has(e)?e:void 0),l(e=>e!==void 0&&f.has(e)?e:void 0)},[f]);let p=(0,Sr.useMemo)(()=>Cr.map(({key:t,at:n})=>({key:t,label:e.series[n].name,color:d[n]??o.dataBlue})),[e.series]),h=a===void 0?void 0:f.get(a),g=c===void 0?void 0:f.get(c),_=h??g??u.length-1,v=u[_],y=u[0],b=v&&[zt(v.dateLabel,e.year),y&&y!==v?`изменение с\u00a0${Bt(y.dateLabel,e.year)}`:``].filter(Boolean).join(`, `),x=_r(Cr.map(({key:e})=>[v?.[e]??null,y?.[e]??null]));return(0,$.jsxs)(`div`,{className:`trend-pair-body`,children:[(0,$.jsx)(`div`,{className:`trend-pair-plot`,children:v?(0,$.jsx)(In,{title:e.title,data:u,categoryKey:`dateLabel`,series:p,height:tn[t],lineWidth:2,fill:0,tickEvery:u.length>5?Math.ceil(u.length/5):void 0,selectedIndex:_,selectionText:[v.dateLabel,...p.map(({key:t,label:n})=>{let i=v[t];return`${n}, ${i===null?`нет значения`:U(m(i,r),e.unit)}`})].join(`, `),onHover:e=>s(e===void 0?void 0:u[e]?.pointId),onSelect:e=>l(u[e]?.pointId),tail:!0}):(0,$.jsx)(St,{$height:tn[t],children:`Нет данных`})}),(0,$.jsxs)(`div`,{className:`trend-pair-readout`,children:[b&&(0,$.jsx)(`div`,{className:`trend-pair-readout-head`,children:(0,$.jsx)(P,{as:`div`,className:`trend-pair-period`,text:b,lines:t===`m`?2:1})}),(0,$.jsx)(`div`,{className:`trend-pair-series-list`,children:p.map(({key:t,label:n,color:a})=>{let{primary:o,primaryUnit:s,primaryTone:c,status:l,title:u,detailTone:d}=vr(v?.[t]??null,y?.[t]??null,y?.dateLabel??``,e.unit,r,i,x);return(0,$.jsxs)(`div`,{className:`trend-pair-series`,children:[(0,$.jsxs)(`div`,{className:`trend-pair-series-name`,children:[(0,$.jsx)(At,{"aria-hidden":`true`,$color:a}),(0,$.jsx)(P,{text:n})]}),(0,$.jsxs)(`div`,{className:`trend-pair-value`,"data-tone":c,children:[(0,$.jsx)(P,{text:o,tooltip:u??U(o,s)}),s&&(0,$.jsx)(P,{as:`small`,text:U(``,s)})]}),(0,$.jsx)(br,{status:l,tone:d})]},t)})})]}),(0,$.jsx)(`div`,{className:`trend-pair-open`,children:(0,$.jsx)(rt,{action:n})})]})}var Sr,$,Cr;function wr(){return(wr=e((()=>{p(),R(),z(),s(),Sr=t(),yr(),Mt(),H(),rn(),qn(),W(),$=n(),Cr=[{key:`first`,at:0},{key:`second`,at:1}]})))()}var Tr,Er,Dr,Or;function kr(){return(kr=e((()=>{k(),B(),Tr=t(),He(),Ye(),Qe(),Mt(),rn(),$n(),nr(),sr(),dr(),mr(),wr(),Er=n(),Dr=[],Or=(0,Tr.forwardRef)((e,t)=>{let{size:n=`s`,variant:r=`pair`,accent:i,className:a,headerSelect:o,periodLabel:s,data:c,stretch:l}=e,u=e.variant===`change`?e.data:void 0,d=e.variant===`forecast`?e.data:void 0,f=e.variant===`ends`?e.data?.series:void 0,p=e.variant===`change`&&`currentMonth`in e?e.currentMonth:void 0,m=(0,Tr.useMemo)(()=>u?ze(u.months,p):[],[u,p]),h=(0,Tr.useMemo)(()=>d?Ge(d):[],[d]),g=(0,Tr.useMemo)(()=>f?.map(({id:e})=>e)??Dr,[f]),_=oe(g),v,y;if(D(e))y=(0,Er.jsx)(E,{loadState:e.loadState,onRetry:e.onRetry,compact:n===`s`,children:(0,Er.jsx)(Jn,{...e})});else switch(e.variant){case`pair`:y=(0,Er.jsx)(xr,{...e});break;case`ends`:y=(0,Er.jsx)(ar,{...e,colors:_});break;case`forecast`:{let t=h[e.data.currentMonth-1];v=Ze(Re(t?.fact??null,t?.plan??null),e.better,!0,e.valueDigits),y=(0,Er.jsx)(lr,{...e,rows:h});break}case`change`:v=Ze(Re(m[m.length-1]?.value??null,m[0]?.value??null),e.better),y=(0,Er.jsx)(er,{...e,rows:m});break;case`scale`:y=(0,Er.jsx)(fr,{...e})}let b=c&&`shortTitle`in c?c.shortTitle:void 0,x=s??(c&&`year`in c?c.year:void 0);return(0,Er.jsxs)(jt,{ref:t,className:a,"aria-label":c?.title,$size:n,$accent:i,$comparisonColor:v,$solid:r!==`pair`,$hasPeriodSelect:o!==void 0,$stretch:l,"data-slot":n,"data-variant":r,children:[(0,Er.jsx)(Jt,{title:n===`s`?b??c?.title:c?.title,fullTitle:c?.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:x,headerSelect:o,loading:e.loadState===`loading`}),y]})}),Or.displayName=`TrendCard`})))()}var Ar;function jr(){return(jr=e((()=>{Ar=[`s`,`m`,`l`]})))()}export{kr as i,Ar as n,Or as r,jr as t};