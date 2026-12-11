import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-COPvLerv.js";import{C as o,g as s,h as c,w as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{_r as u,gr as d}from"./@salutejs/sdds-finai-BUIUzlRP.js";import{GQ as f}from"./@salutejs/plasma-icons-D0bUz09f.js";import{n as p}from"./icons-4xYq98Jx.js";import{f as m,o as h}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{i as g,r as _}from"./chartColors-C2kIPOEj.js";import{a as v,c as y,h as b,i as x,l as S,m as C,o as w,r as T,s as E,u as D}from"./chartUtils-C3mC2GFU.js";import{a as O,c as k,o as A,r as ee,t as j}from"./chartCardState-D-Lo09W-.js";import{n as M,t as te}from"./chartPeriodSelect-CryZkMNS.js";import{a as N,i as P,n as ne,o as F,r as re,t as ie}from"./chartCardText-Cvcvp-A2.js";import{d as I,f as L,h as ae,l as oe,m as se,p as ce}from"./chartPresentation-Da7wnNJi.js";import{B as le,C as ue,E as de,F as fe,G as pe,I as R,K as me,L as he,N as ge,P as _e,R as z,S as ve,T as ye,X as be,Z as xe,g as Se,h as Ce,m as we,n as Te,p as Ee,t as De,w as Oe,x as B,z as ke}from"./recharts-Cds3FqSx.js";function V(e){return typeof e==`number`&&Number.isFinite(e)?e:null}function Ae(e){let t=new Map(e.periods.map(e=>[e.month,e])),n=V(e.annualPlan),r=0;return H.map(i=>{let{month:a}=i,o=a<=e.currentMonth?V(t.get(a)?.actual):null;r=r===null||o===null?null:V(r+o);let s=n===null?null:n*(a/H.length),c=r===null||s===null?null:V(r-s);return{...i,actual:o,cumulative:r,gap:c}})}function je(e){let t=new Map(e.periods.map(e=>[e.month,e]));return H.map(n=>{let{month:r}=n,i=t.get(r),a=r<=e.currentMonth?V(i?.actual):null,o=V(i?.plan),s=a===null||o===null?null:V(a-o),c=a===null||o===null||o===0?null:V(a/o*100);return{...n,actual:a,plan:o,delta:s,percent:c}})}var H;function Me(){return(Me=e((()=>{H=[`Январь`,`Февраль`,`Март`,`Апрель`,`Май`,`Июнь`,`Июль`,`Август`,`Сентябрь`,`Октябрь`,`Ноябрь`,`Декабрь`].map((e,t)=>({month:t+1,label:e.slice(0,3).toLowerCase(),fullLabel:e}))})))()}function Ne(e){return e===`0`||e.startsWith(`0,`)}function Pe(e,t,n){if(n)return e!==0&&Ne(t)?`accent`:b(e,n)}function Fe({actual:e,cumulative:t,gap:n},r,i,a,o){let s=r.unit.trim()===`%`?r.unit:``;if(t===null)return{value:null,status:e===null?`Нет факта`:`Нет накопленного факта`,compactStatus:e===null?void 0:`Нет накопления`,detail:e===null?void 0:`Факт за месяц есть, накопление недоступно`};if(n===null)return{value:null,status:Number.isFinite(r.annualPlan)?`Отклонение недоступно`:`Нет годового плана`,detail:`накоплено ${C(y(t,a),r.unit)}`};let c=i?S(Math.round(n)):S(n,a),l=Pe(n,c,o),u=`идём по\xA0плану`;return Ne(c)||(u=n>0?o===`up`?`опережаем план`:`выше планового темпа`:o===`up`?`отстаём от\xA0плана`:`ниже планового темпа`),{value:c,status:u,tone:l,detail:`накоплено ${C(y(t,a),s)} из\u00a0${C(y(r.annualPlan,a),s)}`}}function Ie({actual:e,plan:t,delta:n,percent:r},i,a,o){if(e===null){let e=t===null?void 0:`план ${C(y(t,a),i)}`;return{value:null,status:`Нет факта`,compactStatus:e,detail:e}}let s=y(e,a);if(n===null)return{value:s,status:t===null?`Нет плана`:`Разница недоступна`};let c=S(n,a),l=`${C(c,E(i))} к\u00a0плану`,u=Pe(n,c,o);return r===null?{value:s,status:l,tone:u}:{value:s,status:`${y(Math.round(r)||0)}% плана`,detail:l,tone:u}}function Le(){return(Le=e((()=>{D()})))()}var Re,ze;function Be(){return(Be=e((()=>{g(),P(),ae(),ce(),h(),l(),s(),r(),Re=a.h4`
  ${i(c.bodyMBold)}
  ${re}
  letter-spacing: normal;
`,ze=a(se).attrs({$cardAccent:`var(--area-accent)`})`
  & {
    --area-accent: ${({$accent:e=`blue`,$comparisonColor:t})=>t??_[e]};
    flex: none;
    width: 250px;
    max-width: 100%;
    --chart-card-height: 250px;
    height: 250px;
    padding: 16px;
    color: ${o.textPrimary};
    ${c.bodyS}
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
    --chart-card-height: 510px;
    height: 510px;
  }

  & .av-card-head {
    display: flex;
    flex: none;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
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
    color: ${o.textSecondary};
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
    color: ${o.textSecondary};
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

  /* Статус целиком, до двух строк: «выше планового темпа» шире колонки M */
  & .av-card-status:not(.av-card-compact-status) {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    white-space: normal;
  }

  & :is(.av-card-status[data-tone], .av-card-status [data-tone]) {
    font-weight: 600;
  }

  &
    :is(
      .av-card-status[data-tone='positive'],
      .av-card-status [data-tone='positive']
    ) {
    color: ${o.textPositive};
  }
  &
    :is(
      .av-card-status[data-tone='negative'],
      .av-card-status [data-tone='negative']
    ) {
    color: ${o.textNegative};
  }
  &
    :is(
      .av-card-status[data-tone='accent'],
      .av-card-status [data-tone='accent']
    ) {
    color: ${o.textAccent};
  }

  & .av-card-value {
    display: flex;
    align-items: baseline;
    color: ${o.textPrimary};
    font-size: 40px;
    line-height: 46px;
    letter-spacing: -0.02em;
  }

  & .av-card-value > small {
    flex: 0 1 auto;
    max-width: 42%;
    color: ${o.textSecondary};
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
    /* Подписи оси дальше от крупного числа, чем от графика: это подписи графика */
    row-gap: ${m.x4};
  }

  &[data-slot='s'] .av-card-plot > * {
    max-height: 100%;
  }

  &[data-slot='s'] .av-card-readout {
    gap: 0;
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
    overflow-wrap: break-word;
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

  ${L}
`})))()}function Ve({payload:e,x:t,y:n}){let r=(0,U.useContext)(X),i=R();if(!r||!i)return null;let{labels:a,current:s,selected:c,ink:l}=r,u=Math.floor(Number(e?.value??0)),d=v(a,i.width/Math.max(1,a.length),a[s??-1]?.id,a[c??-1]?.id,void 0).find(e=>e.at===u);if(!d)return(0,W.jsx)(`g`,{});let f=d.text.length*12*.62/2,p=Math.min(i.x+i.width-f,Math.max(i.x+f,Number(t??0))),m=Number(n??0),h=d.mark===`selected`||d.mark===`current`,g=d.future?.45:.62,_={fill:h?o.textAccent:l,fontWeight:h?600:400,fillOpacity:h?1:g};return(0,W.jsx)(`text`,{x:p,y:m+11,textAnchor:`middle`,fontSize:12,..._,children:d.text})}function He({positive:e,negative:t,uid:n,values:r}){let i=R(),a=z();if(!i||!a)return null;let o=e=>Math.min(1,Math.max(0,(Number(a(0))+e-i.y)/i.height)),s=Math.sign(r.find(e=>e!=null&&e!==0)??0),c=(n,r,a,s=o(0))=>(0,W.jsxs)(`linearGradient`,{id:n,gradientUnits:`userSpaceOnUse`,x1:0,x2:0,y1:i.y,y2:i.y+i.height,children:[(0,W.jsx)(`stop`,{offset:0,stopColor:e,stopOpacity:r}),(0,W.jsx)(`stop`,{offset:s,stopColor:e,stopOpacity:r}),(0,W.jsx)(`stop`,{offset:s,stopColor:t,stopOpacity:a}),(0,W.jsx)(`stop`,{offset:1,stopColor:t,stopOpacity:a})]});return(0,W.jsxs)(`defs`,{children:[c(`${n}-fill`,.24,.2),c(`${n}-stroke`,1,1,o(s*q/2))]})}function Ue({uid:e,values:t,plans:n}){let r=R(),i=he(),a=z();if(!r||!i||!a)return null;let o=e=>(0,W.jsx)(pe,{type:K,layout:`horizontal`,points:e.map((e,t)=>({x:i(Z(t))??null,y:e==null?null:a(e)??null})),baseLine:r.y});return(0,W.jsxs)(`defs`,{children:[(0,W.jsx)(`clipPath`,{id:`${e}-above-fact`,children:o(t)}),(0,W.jsx)(`clipPath`,{id:`${e}-above-plan`,children:o(n)})]})}function We({ink:e,mode:t,values:n,label:r,plans:i}){let a=R(),o=he(),s=z();if(!a||!o||!s||t===`gap`&&i[0]==null)return null;let c={fontSize:J,fill:e,fillOpacity:.62},l=e=>e.map((e,t)=>({x:Number(o(Z(t))),y:e==null?null:Number(s(e))})),u=Number(s(0)),d=t===`deviation`?[[{x:a.x,y:u},{x:a.x+a.width,y:u}],[{x:Number(o(0)),y:u},...l(n)]]:[l(i),l(n)],f=x({lines:d,anchor:0,left:a.x,width:r.length*J*.62+2,top:1,bottom:a.y+a.height});return(0,W.jsxs)(`g`,{pointerEvents:`none`,children:[t===`deviation`&&(0,W.jsx)(`line`,{x1:a.x,x2:a.x+a.width,y1:u,y2:u,stroke:e,strokeWidth:1.4,strokeDasharray:`3 4`}),(0,W.jsx)(`text`,{x:a.x,y:f,...c,children:r})]})}function Ge({labels:e,values:t,plans:n,selected:r,mode:i,accent:a,positive:o,negative:s,matched:c,interactive:l,hover:u,selectMissingPeriods:d,select:f,grid:p}){let m=R(),h=z();if(!m||!h)return null;let g=t.length,_=m.width/g,v=r==null?void 0:t[r],y=null;if(v!=null&&r!=null){let e=m.x+Z(r)*_,t=Number(h(v)),l=n[r],u=v;i===`gap`&&(u=l===void 0?null:v-l);let d=a;u!==null&&Number.isFinite(u)&&(d=u>0?o:u<0?s:c??a),y=(0,W.jsxs)(`g`,{pointerEvents:`none`,children:[i===`deviation`?(0,W.jsx)(`line`,{x1:e,x2:e,y1:t,y2:Number(h(0)),stroke:d,strokeWidth:2}):(0,W.jsx)(`line`,{x1:e,x2:e,y1:t,y2:m.y+m.height+(p?0:Ye),stroke:d,strokeDasharray:`2 3`}),(0,W.jsx)(oe,{cx:e,cy:t,color:d,ring:Je})]})}return(0,W.jsxs)(W.Fragment,{children:[y,l&&(0,W.jsx)(`g`,{onMouseLeave:()=>u(void 0),children:t.map((t,n)=>t==null&&!d?null:(0,W.jsx)(`rect`,{className:`area-focus-hit`,x:m.x+n*_,y:m.y,width:_,height:m.height+24,fill:`transparent`,style:{cursor:`pointer`},onMouseEnter:()=>u(n),onClick:()=>f(n)},e[n]?.label))})]})}function Ke(e,t){return({index:n,cx:r,cy:i})=>n!==void 0&&e[n]!=null&&e[n-1]==null&&e[n+1]==null&&r!=null&&i!=null?(0,W.jsx)(`circle`,{cx:r,cy:i,r:3,fill:t},n):(0,W.jsx)(`g`,{},n)}function qe({data:e,categoryKey:t,series:n,title:r,height:i,motion:a=!0,grid:s=!1,compact:c=!1,deviation:l,gap:u,selectedIndex:d,onSelect:f,onHover:p,currentIndex:m,selectMissingPeriods:h=!1}){let g=(0,U.useId)().replace(/:/g,``),_=l?`deviation`:`gap`,v=u?.fact??n[0]?.key??``,y=u?.plan,b=o.textPrimary,x=n.find(e=>e.key===v),S=x?.strokeColor??x?.color??b,{positive:C,negative:w,matched:T}=l??u??{positive:o.dataBlue,negative:o.dataBlue},E=e.length,D=(0,U.useMemo)(()=>_===`deviation`?[{[G]:0,[v]:0},...e.map((e,t)=>({...e,[G]:Z(t)}))]:e.map((e,t)=>({...e,[G]:Z(t)})),[e,_,v]),O=(0,U.useMemo)(()=>e.map(e=>Y(e[v])),[e,v]),k=(0,U.useMemo)(()=>e.map(e=>Y(e[y??``])),[e,y]),A=(0,U.useMemo)(()=>e.map((e,n)=>({id:String(n),label:String(e[t]??``),isFuture:m!==void 0&&n>m})),[e,t,m]),ee=(0,U.useMemo)(()=>[0,E],[E]),j=(0,U.useMemo)(()=>Array.from({length:E},(e,t)=>t+.5),[E]),M=(0,U.useMemo)(()=>{let e=(_===`deviation`?O:[...O,...k]).filter(e=>e!=null);if(!e.length)return[0,1];if(_===`deviation`){let t=Math.min(0,...e),n=Math.max(0,...e),r=(n-t)*.18||1;return[t-r*(c?.35:1),n+r]}let t=Math.min(...e),n=Math.max(...e),r=(n-t)*.2||Math.abs(t)*.2||1;return[t-r*(c?.3:1.6),n+r]},[c,_,O,k]),te=(0,U.useMemo)(()=>Array.from({length:5},(e,t)=>M[0]+(M[1]-M[0])*t/Qe),[M]),N=d!=null&&d>=0&&d<E&&(h||O[d]!=null)?d:void 0,P=m!=null&&m>=0&&m<E?m:void 0,ne=(0,U.useMemo)(()=>({labels:A,selected:N,current:P,ink:b}),[A,N,P,b]),F=(0,U.useRef)({onSelect:f,onHover:p});F.current={onSelect:f,onHover:p};let re=(0,U.useCallback)(e=>F.current.onHover?.(e),[]),ie=(0,U.useCallback)(e=>F.current.onSelect?.(e),[]),I={labels:A,mode:_,values:O,plans:k,selected:N,positive:C,negative:w,matched:T,accent:S,ink:b,uid:g,label:(l?l.zeroLabel:u?.planLabel)??`План`,hover:re,select:ie,interactive:!!(f||p),selectMissingPeriods:h},L={isAnimationActive:a?`auto`:!1,animationDuration:700};return(0,W.jsx)(X.Provider,{value:ne,children:(0,W.jsx)(`div`,{style:{height:i,width:`100%`},children:(0,W.jsx)(be,{width:`100%`,height:`100%`,children:(0,W.jsxs)(De,{accessibilityLayer:!1,data:D,margin:Ze,"aria-label":r,children:[(0,W.jsx)(Ce,{type:`number`,dataKey:G,domain:ee,ticks:j,interval:0,axisLine:!1,tickLine:!1,tickMargin:4,height:24,tick:Xe}),(0,W.jsx)(Ee,{hide:!0,domain:M}),s&&(0,W.jsx)(ye,{stroke:o.outlineSolidPrimary,strokeOpacity:.3,verticalValues:[3,6,9],horizontalValues:te}),_===`deviation`?(0,W.jsx)(He,{...I}):(0,W.jsx)(Ue,{...I}),(0,W.jsx)(We,{...I}),_===`deviation`?(0,W.jsx)(B,{dataKey:v,name:x?.label??v,type:K,baseValue:0,fill:`url(#${g}-fill)`,fillOpacity:1,stroke:`url(#${g}-stroke)`,strokeWidth:q,strokeLinecap:`round`,strokeLinejoin:`round`,dot:!1,activeDot:!1,legendType:`none`,...L}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(B,{dataKey:v,type:K,baseValue:M[0],clipPath:`url(#${g}-above-plan)`,fill:u?.fills?.positive??C,fillOpacity:u?.fills?1:.3,stroke:`none`,dot:!1,activeDot:!1,legendType:`none`,tooltipType:`none`,...L}),(0,W.jsx)(B,{dataKey:y,type:K,baseValue:M[0],clipPath:`url(#${g}-above-fact)`,fill:u?.fills?.negative??w,fillOpacity:u?.fills?1:.26,stroke:`none`,dot:!1,activeDot:!1,legendType:`none`,tooltipType:`none`,...L}),(0,W.jsx)(ue,{dataKey:y,name:`План`,type:K,stroke:b,strokeWidth:1.4,strokeDasharray:`3 4`,dot:Ke(k,b),activeDot:!1,legendType:`none`,...L}),(0,W.jsx)(ue,{dataKey:v,name:x?.label??v,type:K,stroke:S,strokeWidth:q,strokeLinecap:`round`,strokeLinejoin:`round`,dot:Ke(O,S),activeDot:!1,legendType:`none`,...L})]}),(0,W.jsx)(ge,{zIndex:ke.label+1,children:(0,W.jsx)(Ge,{...I,grid:s})})]})})})})}var U,W,G,K,Je,q,Ye,J,Y,X,Xe,Z,Ze,Qe;function $e(){return($e=e((()=>{I(),w(),T(),l(),U=t(),ve(),de(),Te(),me(),le(),Oe(),xe(),fe(),Se(),we(),_e(),W=n(),G=`__x`,K=`monotone`,Je=`var(--chart-card-point-ring)`,q=2,Ye=5,J=12,Y=e=>typeof e==`number`&&Number.isFinite(e)?e:void 0,X=(0,U.createContext)(null),Xe=e=>(0,W.jsx)(Ve,{...e}),Z=e=>e+.5,Ze={top:16,right:6,bottom:0,left:6},Qe=4})))()}function et(e){return e?e===`down`?ct:st:lt}function tt(e){return e?e===`down`?dt:ut:ft}function nt({size:e=`s`,action:t,headerSelect:n,title:r,unit:i,year:a,currentMonth:o,rows:s,plot:c,empty:l,readout:u}){let[p,m]=(0,Q.useState)(),[h,g]=(0,Q.useState)(),_=n?.value,[v,y]=(0,Q.useState)({year:a,periodId:_});(v.year!==a||v.periodId!==_)&&(y({year:a,periodId:_}),m(void 0),g(void 0));let b=Math.max(0,s.findIndex(e=>e.month===o)),x=h??p??s[b]?.month,S=s.findIndex(e=>e.month===x),w=s[S];if(!w)return null;let T=e===`s`,{value:E,status:D,detail:O,compactStatus:k=D,tone:A}=u(w);return(0,$.jsxs)(`div`,{className:`av-card-body`,children:[c?(0,$.jsx)(`div`,{className:`av-card-plot`,role:`slider`,tabIndex:0,"aria-label":`Месяц графика`,"aria-valuemin":1,"aria-valuemax":s.length,"aria-valuenow":w.month,"aria-valuetext":[w.fullLabel,E===null?void 0:C(E,i),D,O].filter(Boolean).join(`, `),onKeyDown:e=>{let t={ArrowLeft:S-1,ArrowRight:S+1,Home:0,End:s.length-1}[e.key];t!==void 0&&c&&(e.preventDefault(),g(void 0),m(s[Math.max(0,Math.min(s.length-1,t))]?.month))},children:(0,$.jsx)(qe,{...c,title:r,categoryKey:`label`,height:at[e],grid:e===`l`,compact:T,currentIndex:b,selectedIndex:S,selectMissingPeriods:!0,onSelect:e=>m(s[e]?.month),onHover:e=>g(e===void 0?void 0:s[e]?.month)})}):(0,$.jsx)(`div`,{className:`av-card-plot av-card-empty`,children:l}),(0,$.jsxs)(`div`,{className:`av-card-readout`,children:[!T&&(0,$.jsx)(N,{className:`av-card-period`,text:`${w.fullLabel} ${a}`}),(0,$.jsxs)(`div`,{className:`av-card-value`,children:[(0,$.jsx)(N,{text:E??`—`,tooltip:E===null?`—`:C(E,i)}),E!==null&&i&&(0,$.jsx)(N,{as:`small`,text:C(``,i)})]}),T?(0,$.jsxs)(`span`,{className:`av-card-status av-card-compact-status`,children:[(0,$.jsx)(`span`,{children:w.fullLabel}),` `,(0,$.jsx)(`span`,{"data-tone":A,children:k})]}):(0,$.jsx)(N,{className:`av-card-status`,"data-tone":A,text:D,lines:2}),!T&&O&&(0,$.jsx)(N,{className:`av-card-detail`,text:O})]}),t&&(0,$.jsx)(d,{className:`av-card-open`,type:`button`,size:`xs`,view:`accent`,square:!0,pin:`circle-circle`,"aria-label":t.label,onClick:()=>t.onClick(),contentLeft:(0,$.jsx)(f,{size:`xs`,"aria-hidden":`true`})})]})}function rt({data:e,wholeDeviation:t=!1,valueDigits:n,better:r,rows:i,...a}){let s=(0,Q.useMemo)(()=>i.map(({label:e,gap:t})=>({label:e,gap:t})),[i]),c=et(r),l=i.some(({gap:e})=>e!==null)?{data:s,series:[{key:`gap`,label:`Отклонение от темпа`,color:c.positive}],deviation:{...c,...r&&{matched:o.dataGreen}}}:null;return(0,$.jsx)(nt,{...a,title:e.title,unit:E(e.unit),year:e.year,currentMonth:e.currentMonth,rows:i,plot:l,empty:`Нет данных`,readout:i=>Fe(i,e,t,n,r)})}function it({data:e,valueDigits:t,better:n,rows:r,...i}){let a=(0,Q.useMemo)(()=>r.map(({label:e,actual:t,plan:n})=>({label:e,actual:t,plan:n})),[r]),s=r.some(({actual:e,plan:t})=>e!==null||t!==null)?{data:a,series:[{key:`actual`,label:`Факт`,color:o.dataBlue},{key:`plan`,label:`План`,color:ot,dash:`3 4`}],gap:{fact:`actual`,plan:`plan`,...et(n),...n&&{matched:o.dataGreen},fills:tt(n)}}:null;return(0,$.jsx)(nt,{...i,title:e.title,unit:e.unit,year:e.year,currentMonth:e.currentMonth,rows:r,plot:s,empty:`Нет данных`,readout:r=>Ie(r,e.unit,t,n)})}var Q,$,at,ot,st,ct,lt,ut,dt,ft,pt;function mt(){return(mt=e((()=>{u(),A(),M(),P(),F(),D(),h(),p(),l(),Q=t(),Me(),Le(),Be(),$e(),$=n(),at={s:132,m:186,l:322},ot=o.textPrimary,st={positive:o.dataGreen,negative:o.dataRed},ct={positive:o.dataRed,negative:o.dataGreen},lt={positive:o.dataBlue,negative:o.dataBlue},ut={positive:o.dataGreenTransparentHover,negative:o.dataRedTransparentHover},dt={positive:o.dataRedTransparentHover,negative:o.dataGreenTransparentHover},ft={positive:o.dataBlueTransparentHover,negative:o.dataBlueTransparentHover},pt=(0,Q.forwardRef)((e,t)=>{let{size:n=`s`,className:r,accent:i,headerSelect:a,periodLabel:s,data:c,stretch:l}=e,u=e.variant===`pace`?e.data:void 0,d=e.variant===`gap`?e.data:void 0,f=(0,Q.useMemo)(()=>u?Ae(u):[],[u]),p=(0,Q.useMemo)(()=>d?je(d):[],[d]),h=k(e),g=c?.currentMonth,_=e.variant===`pace`?f.find(({month:e})=>e===g)?.gap:p.find(({month:e})=>e===g)?.delta,v=h?void 0:b(_,e.better),y=v&&(v===`positive`?o.dataGreen:o.dataRed),x=c?.title,S=s??(c?String(c.year):void 0),C;return C=h?(0,$.jsx)(O,{loadState:e.loadState,onRetry:e.onRetry,children:(0,$.jsxs)(`div`,{className:`av-card-body`,children:[(0,$.jsx)(`div`,{className:`av-card-plot`,children:(0,$.jsx)(ee,{"data-chart-placeholder":`plot`,width:`100%`,height:at[n]})}),(0,$.jsx)(`div`,{className:`av-card-readout`,"data-chart-placeholder":`summary`,children:(0,$.jsx)(j,{width:n===`s`?`42%`:`70%`,height:n===`s`?m.x16:m.x20})})]})}):e.variant===`pace`?(0,$.jsx)(rt,{...e,rows:f}):(0,$.jsx)(it,{...e,rows:p}),(0,$.jsxs)(ze,{ref:t,className:r,"aria-label":x,"data-slot":n,$accent:i,$comparisonColor:y,$hasPeriodSelect:a!==void 0,$stretch:l,children:[(0,$.jsxs)(`header`,{className:`av-card-head`,children:[x!==void 0&&(0,$.jsx)(ie,{as:Re,text:n===`s`?c?.shortTitle??x:x,fullText:x,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps}),x===void 0&&e.loadState===`loading`&&(0,$.jsx)(j,{"aria-hidden":`true`,"data-chart-placeholder":`title`,width:`58%`,height:m.x10}),a?(0,$.jsx)(te,{...a}):S&&(0,$.jsx)(ne,{period:S})]}),C]})}),pt.displayName=`AreaPlanCard`})))()}var ht;function gt(){return(gt=e((()=>{ht=[`s`,`m`,`l`]})))()}export{mt as i,gt as n,pt as r,ht as t};