import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,o as i}from"./styled-components-C3wlQf7o.js";import{C as a,g as o,h as s,w as c}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{_r as l,gr as u}from"./@salutejs/sdds-finai-BlpWBlIe.js";import{GQ as d}from"./@salutejs/plasma-icons-D6nxApOR.js";import{n as f}from"./icons-gKnaiuke.js";import{f as p,o as m}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{n as h,t as g}from"./Typography-D4QLjIJE.js";import{i as _,r as v}from"./chartColors-C2kIPOEj.js";import{a as y,c as b,d as x,f as S,i as C,o as w,r as T,s as E}from"./chartUtils-BIAOtGDp.js";import{a as D,c as O,o as k,r as ee,t as A}from"./chartCardState-1P9dQ9Hj.js";import{n as j,t as M}from"./chartPeriodSelect-CxVmiaDf.js";import{a as N,c as te,l as P,o as ne,s as re,u as F}from"./chartPresentation-x1qOL1mi.js";import{B as I,C as ie,E as ae,F as oe,G as se,I as L,K as ce,L as le,N as ue,P as de,R,S as fe,T as pe,X as me,Z as he,g as ge,h as _e,m as ve,n as ye,p as be,t as xe,w as Se,x as z,z as Ce}from"./recharts-BvVbd3k_.js";function B(e){return typeof e==`number`&&Number.isFinite(e)?e:null}function we(e){let t=new Map(e.periods.map(e=>[e.month,e])),n=B(e.annualPlan),r=0;return V.map(i=>{let{month:a}=i,o=a<=e.currentMonth?B(t.get(a)?.actual):null;r=r===null||o===null?null:B(r+o);let s=n===null?null:n*(a/V.length),c=r===null||s===null?null:B(r-s);return{...i,actual:o,cumulative:r,gap:c}})}function Te(e){let t=new Map(e.periods.map(e=>[e.month,e]));return V.map(n=>{let{month:r}=n,i=t.get(r),a=r<=e.currentMonth?B(i?.actual):null,o=B(i?.plan),s=a===null||o===null?null:B(a-o),c=a===null||o===null||o===0?null:B(a/o*100);return{...n,actual:a,plan:o,delta:s,percent:c}})}var V;function Ee(){return(Ee=e((()=>{V=[`Январь`,`Февраль`,`Март`,`Апрель`,`Май`,`Июнь`,`Июль`,`Август`,`Сентябрь`,`Октябрь`,`Ноябрь`,`Декабрь`].map((e,t)=>({month:t+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}))})))()}function De(e){return e===`0`||e.startsWith(`0,`)}function Oe(e,t,n){if(n)return e!==0&&De(t)?`accent`:S(e,n)}function ke({actual:e,cumulative:t,gap:n},r,i,a,o){let s=r.unit.trim()===`%`?r.unit:``;if(t===null)return{value:null,status:e===null?`Нет факта`:`Нет накопленного факта`,compactStatus:e===null?void 0:`Нет накопления`,detail:e===null?void 0:`Факт за месяц есть, накопление недоступно`};if(n===null)return{value:null,status:Number.isFinite(r.annualPlan)?`Отклонение недоступно`:`Нет годового плана`,detail:`накоплено ${x(w(t,a),r.unit)}`};let c=i?E(Math.round(n)):E(n,a),l=Oe(n,c,o),u=`идём по\xA0плану`;return De(c)||(u=n>0?o===`up`?`опережаем план`:`выше планового темпа`:o===`up`?`отстаём от\xA0плана`:`ниже планового темпа`),{value:c,status:u,tone:l,detail:`накоплено ${x(w(t,a),s)} из\u00a0${x(w(r.annualPlan,a),s)}`}}function Ae({actual:e,plan:t,delta:n,percent:r},i,a,o){if(e===null){let e=t===null?void 0:`план ${x(w(t,a),i)}`;return{value:null,status:`Нет факта`,compactStatus:e,detail:e}}let s=w(e,a);if(n===null)return{value:s,status:t===null?`Нет плана`:`Разница недоступна`};let c=E(n,a),l=`${x(c,y(i))} к\u00a0плану`,u=Oe(n,c,o);return r===null?{value:s,status:l,tone:u}:{value:s,status:`${w(Math.round(r)||0)}% плана`,detail:l,tone:u}}function je(){return(je=e((()=>{b()})))()}var Me;function Ne(){return(Ne=e((()=>{_(),F(),te(),c(),o(),r(),Me=i(P).attrs({$cardAccent:`var(--area-accent)`})`
  & {
    --area-accent: ${({$accent:e=`blue`,$comparisonColor:t})=>t??v[e]};
    flex: none;
    width: 250px;
    max-width: 100%;
    height: 250px;
    padding: 16px;
    color: ${a.textPrimary};
    ${s.bodyS}
    font-size: 14px;
    line-height: 1.3;
    letter-spacing: normal;
    font-variant-numeric: tabular-nums;
    overflow: ${({$hasPeriodSelect:e})=>e?`visible`:`hidden`};
  }

  &[data-slot='m'],
  &[data-slot='l'] {
    width: 510px;
  }

  &[data-slot='l'] {
    height: 510px;
  }

  & .av-card-head {
    display: flex;
    flex: none;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }

  & .av-title {
    margin: 0;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 16px;
    line-height: 20px;
    font-weight: 600;
  }

  & .av-title [role='heading'] {
    letter-spacing: normal;
  }

  & .av-card-year {
    box-sizing: border-box;
    flex: none;
    max-width: 46%;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 4px 10px;
    border-radius: 999px;
    background: ${a.surfaceTransparentSecondary};
    white-space: nowrap;
    font-size: 12px;
    line-height: 16px;
  }

  & .av-card-body {
    display: grid;
    flex: 1;
    min-height: 0;
    grid-template-columns: minmax(0, 1fr) 32px;
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' '. .' 'readout open';
    column-gap: 8px;
    margin-top: 8px;
  }

  & .av-card-plot {
    grid-area: chart;
    min-width: 0;
    min-height: 0;
  }

  & .av-card-empty {
    display: grid;
    place-items: center;
    height: 132px;
    color: ${a.textSecondary};
    text-align: center;
  }

  &[data-slot='m'] .av-card-empty {
    height: 186px;
  }

  &[data-slot='l'] .av-card-empty {
    height: 322px;
  }

  & .av-card-readout {
    grid-area: readout;
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 2px;
    color: ${a.textSecondary};
  }

  & .av-card-period,
  & .av-card-status,
  & .av-card-detail,
  & .av-card-value > span,
  & .av-card-value > small {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & .av-card-period,
  & .av-card-status {
    font-size: 14px;
    line-height: 18px;
  }

  & .av-card-detail {
    font-size: 12px;
    line-height: 16px;
  }

  & .av-card-status [data-tone] {
    font-weight: 600;
  }

  & .av-card-status [data-tone='positive'] {
    color: ${a.textPositive};
  }
  & .av-card-status [data-tone='negative'] {
    color: ${a.textNegative};
  }
  & .av-card-status [data-tone='accent'] {
    color: ${a.textAccent};
  }

  & .av-card-compact-status {
    display: none;
  }

  & .av-card-value {
    display: flex;
    align-items: baseline;
    color: ${a.textPrimary};
    font-size: 40px;
    line-height: 46px;
    letter-spacing: -0.02em;
  }

  & .av-card-value > small {
    flex: 0 1 auto;
    max-width: 42%;
    color: ${a.textSecondary};
    font-size: 14px;
    line-height: 1;
    letter-spacing: 0;
  }

  & .av-card-open {
    grid-area: open;
    align-self: end;
    justify-self: end;
    display: inline-grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
  }

  & button.av-card-open {
    background: var(--area-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--area-accent) 45%, transparent);
  }

  &[data-slot='s'] .av-card-body {
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: 'chart chart' 'readout open';
  }

  &[data-slot='s'] .av-card-plot > * {
    max-height: 100%;
  }

  &[data-slot='s'] .av-card-readout {
    gap: 0;
  }

  &[data-slot='s']
    :is(
      .av-card-period,
      .av-card-detail,
      .av-card-status:not(.av-card-compact-status)
    ) {
    display: none;
  }

  &[data-slot='s'] .av-card-value {
    font-size: 32px;
    line-height: 38px;
  }

  &[data-slot='s'] .av-card-compact-status {
    display: flex;
    flex-wrap: wrap;
    column-gap: 12px;
    white-space: normal;
    overflow-wrap: anywhere;
    font-size: 12px;
    line-height: 16px;
  }

  &[data-slot='m'] .av-card-body {
    grid-template-columns: minmax(0, 1fr) 150px;
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'chart readout';
    column-gap: 16px;
    position: relative;
  }

  &[data-slot='m'] .av-card-readout {
    align-self: center;
  }

  &[data-slot='m'] .av-card-open {
    position: absolute;
    grid-area: auto;
    bottom: 0;
    right: 0;
  }

  ${re}
`})))()}function Pe({payload:e,x:t,y:n}){let r=(0,H.useContext)(J),i=L();if(!r||!i)return null;let{labels:o,current:s,selected:c,ink:l}=r,u=Math.floor(Number(e?.value??0)),d=T(o,i.width/Math.max(1,o.length),o[s??-1]?.id,o[c??-1]?.id,void 0).find(e=>e.at===u);if(!d)return(0,U.jsx)(`g`,{});let f=d.text.length*12*.62/2,p=Math.min(i.x+i.width-f,Math.max(i.x+f,Number(t??0))),m=Number(n??0),h=d.mark===`selected`||d.mark===`current`,g=d.future?.45:.62,_={fill:h?a.textAccent:l,fontWeight:h?600:400,fillOpacity:h?1:g};return(0,U.jsx)(`text`,{x:p,y:m+13,textAnchor:`middle`,fontSize:12,..._,children:d.text})}function Fe({positive:e,negative:t,uid:n}){let r=L(),i=R();if(!r||!i)return null;let a=Math.min(1,Math.max(0,(Number(i(0))-r.y)/r.height)),o=(n,i,o)=>(0,U.jsxs)(`linearGradient`,{id:n,gradientUnits:`userSpaceOnUse`,x1:0,x2:0,y1:r.y,y2:r.y+r.height,children:[(0,U.jsx)(`stop`,{offset:0,stopColor:e,stopOpacity:i}),(0,U.jsx)(`stop`,{offset:a,stopColor:e,stopOpacity:i}),(0,U.jsx)(`stop`,{offset:a,stopColor:t,stopOpacity:o}),(0,U.jsx)(`stop`,{offset:1,stopColor:t,stopOpacity:o})]});return(0,U.jsxs)(`defs`,{children:[o(`${n}-fill`,.24,.2),o(`${n}-stroke`,1,1)]})}function Ie({uid:e,values:t,plans:n}){let r=L(),i=le(),a=R();if(!r||!i||!a)return null;let o=e=>(0,U.jsx)(se,{type:G,layout:`horizontal`,points:e.map((e,t)=>({x:i(Y(`gap`,t))??null,y:e==null?null:a(e)??null})),baseLine:r.y});return(0,U.jsxs)(`defs`,{children:[(0,U.jsx)(`clipPath`,{id:`${e}-above-fact`,children:o(t)}),(0,U.jsx)(`clipPath`,{id:`${e}-above-plan`,children:o(n)})]})}function Le({ink:e,mode:t,values:n,label:r,plans:i}){let a=L(),o=R();if(!a||!o)return null;let s={fontSize:12,fill:e,fillOpacity:.62};if(t===`deviation`){let t=Number(o(0)),i=n.slice(0,3).reduce((e,t)=>e+(t??0),0);return(0,U.jsxs)(`g`,{pointerEvents:`none`,children:[(0,U.jsx)(`line`,{x1:a.x,x2:a.x+a.width,y1:t,y2:t,stroke:e,strokeWidth:1.4,strokeDasharray:`3 4`}),(0,U.jsx)(`text`,{x:a.x,y:i>=0?t+15:t-6,...s,children:r})]})}let c=i[0];return c==null?null:(0,U.jsx)(`text`,{x:a.x,y:Number(o(c))-10,pointerEvents:`none`,...s,children:r})}function Re({labels:e,values:t,plans:n,selected:r,mode:i,accent:a,positive:o,negative:s,matched:c,interactive:l,hover:u,selectMissingPeriods:d,select:f}){let p=L(),m=R();if(!p||!m)return null;let h=t.length,g=p.width/h,_=r==null?void 0:t[r],v=null;if(_!=null&&r!=null){let e=p.x+Y(i,r)*g,t=Number(m(_)),l=n[r],u=_;i===`gap`&&(u=l===void 0?null:_-l);let d=a;u!==null&&Number.isFinite(u)&&(d=u>0?o:u<0?s:c??a),v=(0,U.jsxs)(`g`,{pointerEvents:`none`,children:[i===`deviation`?(0,U.jsx)(`line`,{x1:e,x2:e,y1:t,y2:Number(m(0)),stroke:d,strokeWidth:2}):(0,U.jsx)(`line`,{x1:e,x2:e,y1:t,y2:p.y+p.height,stroke:d,strokeDasharray:`2 3`}),(0,U.jsx)(N,{cx:e,cy:t,color:d,ring:Be})]})}return(0,U.jsxs)(U.Fragment,{children:[v,l&&(0,U.jsx)(`g`,{onMouseLeave:()=>u(void 0),children:t.map((t,n)=>t==null&&!d?null:(0,U.jsx)(`rect`,{className:`area-focus-hit`,x:p.x+n*g,y:p.y,width:g,height:p.height+24,fill:`transparent`,style:{cursor:`pointer`},onMouseEnter:()=>u(n),onClick:()=>f(n)},e[n]?.label))})]})}function ze({data:e,categoryKey:t,series:n,title:r,height:i,motion:o=!0,grid:s=!1,deviation:c,gap:l,selectedIndex:u,onSelect:d,onHover:f,currentIndex:p,selectMissingPeriods:m=!1}){let h=(0,H.useId)().replace(/:/g,``),g=c?`deviation`:`gap`,_=l?.fact??n[0]?.key??``,v=l?.plan,y=a.textPrimary,b=n.find(e=>e.key===_),x=b?.strokeColor??b?.color??y,{positive:S,negative:C,matched:w}=c??l??{positive:a.dataBlue,negative:a.dataBlue},T=e.length,E=(0,H.useMemo)(()=>g===`deviation`?[{[W]:0,[_]:0},...e.map((e,t)=>({...e,[W]:t+1}))]:e.map((e,t)=>({...e,[W]:Y(`gap`,t)})),[e,g,_]),D=(0,H.useMemo)(()=>e.map(e=>q(e[_])),[e,_]),O=(0,H.useMemo)(()=>e.map(e=>q(e[v??``])),[e,v]),k=(0,H.useMemo)(()=>e.map((e,n)=>({id:String(n),label:String(e[t]??``),isFuture:p!==void 0&&n>p})),[e,t,p]),ee=(0,H.useMemo)(()=>[0,T],[T]),A=(0,H.useMemo)(()=>Array.from({length:T},(e,t)=>t+.5),[T]),j=(0,H.useMemo)(()=>{let e=(g===`deviation`?D:[...D,...O]).filter(e=>e!=null);if(!e.length)return[0,1];if(g===`deviation`){let t=Math.min(0,...e),n=Math.max(0,...e),r=(n-t)*.18||1;return[t-r,n+r]}let t=Math.min(...e),n=Math.max(...e),r=(n-t)*.2||Math.abs(t)*.2||1;return[t-r*1.6,n+r]},[g,D,O]),M=u!=null&&u>=0&&u<T&&(m||D[u]!=null)?u:void 0,N=p!=null&&p>=0&&p<T?p:void 0,te=(0,H.useMemo)(()=>({labels:k,selected:M,current:N,ink:y}),[k,M,N,y]),P=(0,H.useRef)({onSelect:d,onHover:f});P.current={onSelect:d,onHover:f};let ne=(0,H.useCallback)(e=>P.current.onHover?.(e),[]),re=(0,H.useCallback)(e=>P.current.onSelect?.(e),[]),F={labels:k,mode:g,values:D,plans:O,selected:M,positive:S,negative:C,matched:w,accent:x,ink:y,uid:h,label:c?c.zeroLabel??`По плану`:l?.planLabel??`План`,hover:ne,select:re,interactive:!!(d||f),selectMissingPeriods:m},I={isAnimationActive:o?`auto`:!1,animationDuration:700};return(0,U.jsx)(J.Provider,{value:te,children:(0,U.jsx)(`div`,{style:{height:i,width:`100%`},children:(0,U.jsx)(me,{width:`100%`,height:`100%`,children:(0,U.jsxs)(xe,{accessibilityLayer:!1,data:E,margin:He,"aria-label":r,children:[(0,U.jsx)(_e,{type:`number`,dataKey:W,domain:ee,ticks:A,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:Ve}),(0,U.jsx)(be,{hide:!0,domain:j}),s&&(0,U.jsx)(pe,{stroke:a.outlineSolidPrimary,strokeOpacity:.3,verticalValues:[3,6,9]}),g===`deviation`?(0,U.jsx)(Fe,{...F}):(0,U.jsx)(Ie,{...F}),(0,U.jsx)(Le,{...F}),g===`deviation`?(0,U.jsx)(z,{dataKey:_,name:b?.label??_,type:G,baseValue:0,fill:`url(#${h}-fill)`,fillOpacity:1,stroke:`url(#${h}-stroke)`,strokeWidth:K,strokeLinecap:`round`,strokeLinejoin:`round`,dot:!1,activeDot:!1,legendType:`none`,...I}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(z,{dataKey:_,type:G,baseValue:j[0],clipPath:`url(#${h}-above-plan)`,fill:S,fillOpacity:.3,stroke:`none`,dot:!1,activeDot:!1,legendType:`none`,tooltipType:`none`,...I}),(0,U.jsx)(z,{dataKey:v,type:G,baseValue:j[0],clipPath:`url(#${h}-above-fact)`,fill:C,fillOpacity:.26,stroke:`none`,dot:!1,activeDot:!1,legendType:`none`,tooltipType:`none`,...I}),(0,U.jsx)(ie,{dataKey:v,name:`План`,type:G,stroke:y,strokeWidth:1.4,strokeDasharray:`3 4`,dot:!1,activeDot:!1,legendType:`none`,...I}),(0,U.jsx)(ie,{dataKey:_,name:b?.label??_,type:G,stroke:x,strokeWidth:K,strokeLinecap:`round`,strokeLinejoin:`round`,dot:!1,activeDot:!1,legendType:`none`,...I})]}),(0,U.jsx)(ue,{zIndex:Ce.label+1,children:(0,U.jsx)(Re,{...F})})]})})})})}var H,U,W,G,Be,K,q,J,Ve,Y,He;function Ue(){return(Ue=e((()=>{ne(),C(),c(),H=t(),fe(),ae(),ye(),ce(),I(),Se(),he(),oe(),ge(),ve(),de(),U=n(),W=`__x`,G=`monotone`,Be=`var(--chart-card-point-ring)`,K=2,q=e=>typeof e==`number`&&Number.isFinite(e)?e:void 0,J=(0,H.createContext)(null),Ve=e=>(0,U.jsx)(Pe,{...e}),Y=(e,t)=>e===`deviation`?t+1:t+.5,He={top:16,right:6,bottom:0,left:6}})))()}function We(e){return e?e===`down`?Xe:Ye:Ze}function Ge({size:e=`s`,action:t,headerSelect:n,title:r,unit:i,year:a,currentMonth:o,rows:s,plot:c,empty:l,readout:f}){let[p,m]=(0,X.useState)(),[h,g]=(0,X.useState)(),_=n?.value,[v,y]=(0,X.useState)({year:a,periodId:_});(v.year!==a||v.periodId!==_)&&(y({year:a,periodId:_}),m(void 0),g(void 0));let b=Math.max(0,s.findIndex(e=>e.month===o)),S=h??p??s[b]?.month,C=s.findIndex(e=>e.month===S),w=s[C];if(!w)return null;let{value:T,status:E,detail:D,compactStatus:O=E,tone:k}=f(w);return(0,Z.jsxs)(`div`,{className:`av-card-body`,children:[c?(0,Z.jsx)(`div`,{className:`av-card-plot`,role:`slider`,tabIndex:0,"aria-label":`Месяц графика`,"aria-valuemin":1,"aria-valuemax":s.length,"aria-valuenow":w.month,"aria-valuetext":[w.fullLabel,T===null?void 0:x(T,i),E,D].filter(Boolean).join(`, `),onKeyDown:e=>{let t={ArrowLeft:C-1,ArrowRight:C+1,Home:0,End:s.length-1}[e.key];t!==void 0&&c&&(e.preventDefault(),g(void 0),m(s[Math.max(0,Math.min(s.length-1,t))]?.month))},children:(0,Z.jsx)(ze,{...c,title:r,categoryKey:`label`,height:Q[e],grid:e===`l`,currentIndex:b,selectedIndex:C,selectMissingPeriods:!0,onSelect:e=>m(s[e]?.month),onHover:e=>g(e===void 0?void 0:s[e]?.month)})}):(0,Z.jsx)(`div`,{className:`av-card-plot av-card-empty`,children:l}),(0,Z.jsxs)(`div`,{className:`av-card-readout`,children:[(0,Z.jsxs)(`span`,{className:`av-card-period`,title:`${w.fullLabel} ${a}`,children:[w.fullLabel,` `,a]}),(0,Z.jsxs)(`div`,{className:`av-card-value`,title:T===null?void 0:x(T,i),children:[(0,Z.jsx)(`span`,{children:T??`—`}),T!==null&&i&&(0,Z.jsx)(`small`,{children:x(``,i)})]}),(0,Z.jsx)(`span`,{className:`av-card-status`,title:E,children:(0,Z.jsx)(`span`,{"data-tone":k,children:E})}),(0,Z.jsxs)(`span`,{className:`av-card-status av-card-compact-status`,title:[w.fullLabel,E,D].filter(Boolean).join(`, `),children:[(0,Z.jsx)(`span`,{children:w.fullLabel}),` `,(0,Z.jsx)(`span`,{"data-tone":k,children:O})]}),D&&(0,Z.jsx)(`span`,{className:`av-card-detail`,title:D,children:D})]}),t&&(0,Z.jsx)(u,{className:`av-card-open`,type:`button`,size:`xs`,view:`accent`,square:!0,pin:`circle-circle`,"aria-label":t.label,onClick:()=>t.onClick(),contentLeft:(0,Z.jsx)(d,{size:`xs`,"aria-hidden":`true`})})]})}function Ke({data:e,wholeDeviation:t=!1,valueDigits:n,better:r,rows:i,...o}){let s=(0,X.useMemo)(()=>i.map(({label:e,gap:t})=>({label:e,gap:t})),[i]),c=We(r),l=i.some(({gap:e})=>e!==null)?{data:s,series:[{key:`gap`,label:`Отклонение от темпа`,color:c.positive}],deviation:{...c,...r&&{matched:a.dataGreen}}}:null;return(0,Z.jsx)(Ge,{...o,title:e.title,unit:y(e.unit),year:e.year,currentMonth:e.currentMonth,rows:i,plot:l,empty:`Нет данных для расчёта темпа`,readout:i=>ke(i,e,t,n,r)})}function qe({data:e,valueDigits:t,better:n,rows:r,...i}){let o=(0,X.useMemo)(()=>r.map(({label:e,actual:t,plan:n})=>({label:e,actual:t,plan:n})),[r]),s=r.some(({actual:e,plan:t})=>e!==null||t!==null)?{data:o,series:[{key:`actual`,label:`Факт`,color:a.dataBlue},{key:`plan`,label:`План`,color:Je,dash:`3 4`}],gap:{fact:`actual`,plan:`plan`,...We(n),...n&&{matched:a.dataGreen}}}:null;return(0,Z.jsx)(Ge,{...i,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:r,plot:s,empty:`Нет факта и\xA0плана`,readout:r=>Ae(r,e.unit,t,n)})}var X,Z,Q,Je,Ye,Xe,Ze,$;function Qe(){return(Qe=e((()=>{l(),k(),j(),b(),h(),m(),f(),c(),X=t(),Ee(),je(),Ne(),Ue(),Z=n(),Q={s:132,m:186,l:322},Je=a.textPrimary,Ye={positive:a.dataGreen,negative:a.dataRed},Xe={positive:a.dataRed,negative:a.dataGreen},Ze={positive:a.dataBlue,negative:a.dataBlue},$=(0,X.forwardRef)((e,t)=>{let{size:n=`s`,className:r,accent:i,headerSelect:o,periodLabel:s,data:c}=e,l=e.variant===`pace`?e.data:void 0,u=e.variant===`gap`?e.data:void 0,d=(0,X.useMemo)(()=>l?we(l):[],[l]),f=(0,X.useMemo)(()=>u?Te(u):[],[u]),m=O(e),h=c?.currentMonth,_=e.variant===`pace`?d.find(({month:e})=>e===h)?.gap:f.find(({month:e})=>e===h)?.delta,v=m?void 0:S(_,e.better),y=v&&(v===`positive`?a.dataGreen:a.dataRed),b=c?.title,x=s??(c?String(c.year):void 0),C;return C=m?(0,Z.jsx)(D,{loadState:e.loadState,onRetry:e.onRetry,children:(0,Z.jsxs)(`div`,{className:`av-card-body`,children:[(0,Z.jsx)(`div`,{className:`av-card-plot`,children:(0,Z.jsx)(ee,{"data-chart-placeholder":`plot`,width:`100%`,height:Q[n]})}),(0,Z.jsx)(`div`,{className:`av-card-readout`,"data-chart-placeholder":`summary`,children:(0,Z.jsx)(A,{width:n===`s`?`42%`:`70%`,height:n===`s`?p.x16:p.x20})})]})}):e.variant===`pace`?(0,Z.jsx)(Ke,{...e,rows:d}):(0,Z.jsx)(qe,{...e,rows:f}),(0,Z.jsxs)(Me,{ref:t,className:r,"aria-label":b,"data-slot":n,$accent:i,$comparisonColor:y,$hasPeriodSelect:o!==void 0,children:[(0,Z.jsxs)(`header`,{className:`av-card-head`,children:[b!==void 0&&(0,Z.jsx)(`div`,{className:`av-title`,children:(0,Z.jsx)(g,{variant:`BodyM`,bold:!0,lines:1,role:`heading`,"aria-level":4,tooltipText:b,children:b})}),b===void 0&&e.loadState===`loading`&&(0,Z.jsx)(A,{"aria-hidden":`true`,"data-chart-placeholder":`title`,width:`58%`,height:p.x10}),o?(0,Z.jsx)(M,{...o}):x&&(0,Z.jsx)(`span`,{className:`av-card-year`,title:x,children:x})]}),C]})}),$.displayName=`AreaPlanCard`})))()}var $e;function et(){return(et=e((()=>{$e=[`s`,`m`,`l`]})))()}export{Qe as i,et as n,$ as r,$e as t};