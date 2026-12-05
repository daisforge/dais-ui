import{j as u,r as L}from"./react-DYHuXpTF.js";import{b as ve,a as Ge,d as cu,i as tt,C as nt}from"./chartCardState-ChIObNNM.js";import{a as at,c as rt,C as lt,P as st,u as it}from"./chartPresentation-CnnlFK5C.js";import{r as pu,a as ee,g as ot,w as dt,f as Y,h as Z,d as be}from"./chartUtils-CRArHKaZ.js";import{dF as ct,dD as pt,E as Q,dS as mt,dd as _e,A as Au,C as qu,F as ie,dp as ne,y as mu,z as we}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{s as I}from"./constants-l3qHCBZY.js";import{q as w,A as Mu}from"./styled-components-ESRxc3qb.js";import{c as ft,t as ht}from"./chartColors-CIuw3P3n.js";import{C as xt}from"./chartPeriodSelect-Da40COWo.js";import{u as Ae,b as fu,k as Bu,R as yt,C as gt,X as vt,Y as Et,h as ju,A as bt,L as Xe,Z as Ze,D as jt,n as Dt}from"./recharts-72uke3Hx.js";const Nu=12;function Du(e){return e!==void 0&&Number.isInteger(e)&&e>=1&&e<=Nu}function Lu(e,t){const n=new Map;for(const{month:o,value:c}of e)Du(o)&&n.set(o,Number.isFinite(c)?c:null);const a=Du(t)?t:Math.max(0,...n.keys());return{rows:Array.from({length:Nu},(o,c)=>{const s=c+1;return{month:s,value:s<=a?n.get(s)??null:null}}),currentIndex:a-1}}function he(e,t){if(e===null||t===null)return null;const n=e-t;return Number.isFinite(n)?n:null}function Ft(e,t){const{rows:n,currentIndex:a}=Lu(e,t);return n.slice(0,a+1)}function Ct(e,t){const n=he(e,t);return n===null||t===null?{delta:null,percent:null}:{delta:n,percent:pu(n,t)}}const Tu=12,_t=6;function Se(e){return typeof e=="number"&&Number.isFinite(e)?e:null}function wt(e,t){var x;const n=((x=e[t-1])==null?void 0:x.fact)??null;if(n===null||t===Tu)return;const a=e.slice(Math.max(0,t-_t),t).flatMap(({month:f,fact:F})=>F===null?[]:[{month:f,fact:F}]);if(a.length<2)return;const i=a.reduce((f,{month:F})=>f+F,0)/a.length,o=a.reduce((f,{fact:F})=>f+F,0)/a.length,c=a.reduce((f,{month:F})=>f+(F-i)**2,0),r=a.reduce((f,{month:F,fact:p})=>f+(F-i)*(p-o),0)/c,g=a.every(({fact:f})=>Number.isInteger(f));for(const f of e.slice(t)){const F=n+r*(f.month-t);f.fc=Se(g?Math.round(F):F)}}function Iu(e){const t=new Map(e.periods.map(a=>[a.month,a])),n=Array.from({length:Tu},(a,i)=>{const o=i+1,c=t.get(o),s=o<=e.currentMonth?Se(c==null?void 0:c.actual):null,r=Se(c==null?void 0:c.plan),g=e.forecastMode==="provided"&&o>e.currentMonth?Se(c==null?void 0:c.forecast):null;return{month:o,fact:s,plan:r,fc:o===e.currentMonth?s:g}});return e.forecastMode!=="provided"&&wt(n,e.currentMonth),n}function Su(e,t){const n=e[e.length-1];return n&&n.month>t?n.fc:null}function hu(e,t,n=!1,a){return n?e&&ee(e,a)===ee(0,a)?void 0:ot(e,t):!t||!e||!Number.isFinite(e)?void 0:e>0===(t==="up")?"positive":"negative"}function Ve(e,t,n=!1,a){const i=hu(e,t,n,a);if(i!==void 0)return i==="positive"?ct:pt}const Vt=w(lt).attrs({$cardAccent:"var(--trend-accent)"})`
  --trend-accent: ${({$accent:e,$comparisonColor:t})=>t??(e?ft[e]:ne)};
  flex: none;
  width: ${({$size:e})=>e==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:e})=>e==="l"?510:250}px;
  padding: ${I.x8};
  color: ${ie};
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
  overflow: ${({$hasPeriodSelect:e})=>e?"visible":"hidden"};

  .recharts-wrapper,
  .recharts-surface {
    overflow: visible;
  }

  ${rt}
`,De=Mu`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,$t=w.header`
  display: flex;
  flex: none;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${I.x4};
`,kt=w.h4`
  ${De}
  margin: 0;
  font-size: 16px;
  line-height: 20px;
  font-weight: 600;
`,At=w.span`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  max-width: 46%;
  padding: ${I.x2} calc(${I.x4} + ${I.x1});
  border-radius: 999px;
  background: ${_e};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;

  > span {
    ${De}
  }
`,xu=w(at)`
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: ${mt};
  background: var(--trend-accent);
  box-shadow: 0 2px 12px
    color-mix(in oklab, var(--trend-accent) 45%, transparent);
`,qt=w.div`
  margin-top: ${I.x4};
`,Mt=w.div`
  flex: 1;
  min-height: ${I.x4};
`,Bt=w.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${I.x4};
`,Nt=w.div`
  min-width: 0;
`,Lt=w.div`
  flex: none;
  margin-top: ${I.x4};
`,Tt=w.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${I.x8};
  margin-top: auto;
  padding-top: ${I.x8};
`,It=w.div`
  display: flex;
  gap: ${I.x8};
  flex: 1;
  min-height: 0;
  margin-top: ${I.x4};
`,St=w.div`
  flex: 1;
  min-width: 0;
`,Pt=w.div`
  position: relative;
  display: flex;
  flex: 0 0 min(150px, 42%);
  flex-direction: column;
  justify-content: center;
  min-width: 0;

  > ${xu} {
    position: absolute;
    inset: auto 0 0 auto;
  }
`,Fu=w.div`
  display: flex;
  flex-direction: column;
  gap: ${I.x1};
  min-width: 0;
`,oe=w.div`
  font-size: 14px;
  line-height: 18px;
  color: ${Q};
`,zt=w(oe)`
  ${De}
`,Fe=w.div`
  font-size: 12px;
  line-height: 16px;
  color: ${Q};
`,Rt=w(Fe)`
  margin-top: ${I.x3};
`,Ut=w(Fe)`
  ${De}
`,Wt=w.div`
  font-size: ${({$size:e})=>e}px;
  line-height: ${({$size:e})=>e+2}px;
  letter-spacing: -0.02em;
  white-space: nowrap;

  > span {
    margin-left: calc(${I.x2} + 1px);
    font-size: 14px;
    line-height: 1;
    letter-spacing: 0;
    color: ${Q};
  }
`,Yt=w.span`
  ${({$positive:e})=>e!==void 0&&Mu`
      color: ${e?Au:qu};
      font-weight: 600;
    `}
`,Re=w.div`
  width: 100%;
  min-width: 0;
  height: ${({$height:e})=>e}px;

  .trend-series-hit {
    cursor: pointer;
  }

  .trend-colored-tail .recharts-line-curve {
    clip-path: ${({$clipId:e})=>e?`url(#${e})`:"none"};
  }
`,Pu=w(Re)`
  display: grid;
  place-items: center;
  color: ${Q};
`,Kt=w.g`
  cursor: pointer;
`,Ot=w.text`
  cursor: ${({$selectable:e})=>e?"pointer":"inherit"};
`,Cu=w.g`
  cursor: pointer;
`,Gt=w.div`
  display: flex;
  gap: ${I.x2};
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
`,Xt=w.span`
  ${De}
  color: ${({$dim:e})=>e?"inherit":ie};
  font-weight: 600;
`,Zt=w.span`
  ${De}
  flex: 1 1 0;
  color: ${({$dim:e})=>e?"inherit":Q};
`,Jt=w.span`
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({$color:e})=>e};
`,Qt=w(Vt)`
  &[data-variant='pair'][data-slot='l'] {
    padding: ${I.x10};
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
    color: ${Q};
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
    color: ${ie};
    font-size: 24px;
    line-height: 26px;
    letter-spacing: -0.02em;
  }

  .trend-pair-value > small {
    max-width: 46%;
    color: ${Q};
    font-size: 12px;
    line-height: 1;
    letter-spacing: 0;
  }

  .trend-pair-readout [data-tone='positive'] {
    color: ${Au};
  }

  .trend-pair-readout [data-tone='negative'] {
    color: ${qu};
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
    border-top: 1px solid ${_e};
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
    color: ${ie};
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
    border-left: 1px solid ${_e};
  }

  &[data-slot='l'] .trend-pair-value {
    margin: 2px 0;
    font-size: 36px;
    line-height: 40px;
  }

  &[data-slot='l'] .trend-pair-value > small {
    font-size: 13px;
  }
`,Ht=new Intl.NumberFormat("ru-RU",{notation:"compact",maximumFractionDigits:1});function en(e){return typeof e!="number"||!Number.isFinite(e)?e==null?"":String(e):Math.abs(e)>=1e6?Ht.format(e):Y(e)}function W(e,t){return dt(e,t??"")}const yu=["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя","дек"],zu=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];function Ue(e){return yu[e-1]??""}function un(e){const t=String(e??"").trim().toLowerCase().split(/\s+/).pop()??"";return yu.indexOf(t.replace(/\.$/,""))}function gu(e){const t=un(e);return t>=0?zu[t]:String(e??"")}function tn(e){const t=yu.indexOf(e);return t>=0?zu[t]:e}const xe={s:124,m:190,l:310},Je={s:112,m:190,l:300},re=" ",$e=e=>`${Y(Math.round(e))}%`;function fe({value:e,better:t,target:n,valueDigits:a,children:i}){const o=hu(e,t,n,a);return u.jsx(Yt,{"data-tone":o,$positive:o&&o==="positive",children:i})}function ye({value:e,unit:t,size:n}){return u.jsxs(Wt,{$size:n,children:[e,t&&u.jsx("span",{children:t})]})}function Qe({title:e,fullTitle:t=e,period:n,headerSelect:a,loading:i}){return e===void 0&&!a&&n===void 0&&!i?null:u.jsxs($t,{children:[e!==void 0&&u.jsx(kt,{title:t,children:e}),e===void 0&&i&&u.jsx(ve,{"data-chart-placeholder":"header-title",width:"55%",height:I.x10}),e===void 0&&!i&&u.jsx("span",{}),a?u.jsx(xt,{...a}):n!==void 0&&n!==""&&u.jsx(At,{title:String(n),children:u.jsx("span",{children:n})})]})}function je({size:e,action:t,chart:n,num:a,unit:i,cap:o,side:c}){return u.jsx(Pe,{size:e,chart:n,compactSummary:u.jsxs(u.Fragment,{children:[u.jsx(ye,{value:a,unit:i,size:32}),u.jsx(Ut,{children:o})]}),side:c,corner:u.jsx(xu,{action:t})})}function Pe({size:e,chart:t,compactSummary:n,side:a,corner:i}){return u.jsxs(u.Fragment,{children:[e==="s"&&u.jsxs(u.Fragment,{children:[u.jsx(qt,{children:t}),u.jsx(Mt,{}),u.jsxs(Bt,{children:[u.jsx(Nt,{children:n}),i]})]}),e==="m"&&u.jsxs(It,{children:[u.jsx(St,{children:t}),u.jsxs(Pt,{children:[u.jsx(Fu,{children:a}),i]})]}),e==="l"&&u.jsxs(u.Fragment,{children:[u.jsx(Lt,{children:t}),u.jsxs(Tt,{children:[u.jsx(Fu,{children:a}),i]})]})]})}function ke(e,t,n){const[a,i]=L.useState({scope:n}),o=r=>r!==void 0&&r>=0&&r<=t?r:void 0,c=a.scope===n?o(a.hovered):void 0,s=a.scope===n?o(a.pinned):void 0;return(a.scope!==n||a.hovered!==c||a.pinned!==s)&&i({scope:n,hovered:c,pinned:s}),{selectedIndex:c??s??e,onHover:r=>i(g=>({...g,hovered:o(r)})),onSelect:r=>i(g=>({...g,pinned:o(r)}))}}try{fe.displayName="Tone",fe.__docgenInfo={description:"",displayName:"Tone",props:{value:{defaultValue:null,description:"",name:"value",required:!0,type:{name:"number"}},better:{defaultValue:null,description:"",name:"better",required:!0,type:{name:"enum",value:[{value:'"up"'},{value:'"down"'}]}},target:{defaultValue:null,description:"",name:"target",required:!1,type:{name:"boolean"}},valueDigits:{defaultValue:null,description:"Точность показанного отклонения от плана, см. getTrendTone.",name:"valueDigits",required:!1,type:{name:"number"}}}}}catch{}try{ye.displayName="Big",ye.__docgenInfo={description:"",displayName:"Big",props:{value:{defaultValue:null,description:"",name:"value",required:!0,type:{name:"ReactNode"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"number"}}}}}catch{}try{Qe.displayName="CardHeading",Qe.__docgenInfo={description:"",displayName:"CardHeading",props:{title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},fullTitle:{defaultValue:null,description:"",name:"fullTitle",required:!1,type:{name:"string"}},period:{defaultValue:null,description:"",name:"period",required:!1,type:{name:"string | number"}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!1,type:{name:"ChartPeriodSelectProps"}},loading:{defaultValue:null,description:"",name:"loading",required:!1,type:{name:"boolean"}}}}}catch{}try{je.displayName="Layout",je.__docgenInfo={description:"",displayName:"Layout",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},action:{defaultValue:null,description:"",name:"action",required:!1,type:{name:"ChartCardAction"}},chart:{defaultValue:null,description:"",name:"chart",required:!0,type:{name:"ReactNode"}},num:{defaultValue:null,description:"",name:"num",required:!0,type:{name:"string"}},unit:{defaultValue:null,description:"",name:"unit",required:!1,type:{name:"string"}},cap:{defaultValue:null,description:"",name:"cap",required:!0,type:{name:"ReactNode"}},side:{defaultValue:null,description:"",name:"side",required:!0,type:{name:"ReactNode"}}}}}catch{}try{Pe.displayName="CardLayoutBody",Pe.__docgenInfo={description:"",displayName:"CardLayoutBody",props:{size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},chart:{defaultValue:null,description:"",name:"chart",required:!0,type:{name:"ReactNode"}},compactSummary:{defaultValue:null,description:"",name:"compactSummary",required:!0,type:{name:"ReactNode"}},side:{defaultValue:null,description:"",name:"side",required:!0,type:{name:"ReactNode"}},corner:{defaultValue:null,description:"",name:"corner",required:!0,type:{name:"ReactNode"}}}}}catch{}try{ke.displayName="usePick",ke.__docgenInfo={description:"Наведение показывает период, щелчок его закрепляет.",displayName:"usePick",props:{}}}catch{}try{$e.displayName="pctText",$e.__docgenInfo={description:"",displayName:"pctText",props:{}}}catch{}const Ee=(e,t=12)=>e.length*t*.58,nn=12,Ce=16,He=21,Ru=4;function ze(e){return Math.max(0,Math.floor(e/Ce))}function an(e,t,n,a){const i=e.map(s=>({...s,labelY:Math.min(n,Math.max(t,s.y))}));let o=t-a;for(const s of i)s.labelY=Math.max(s.labelY,o+a),o=s.labelY;let c=n+a;for(const s of[...i].reverse())s.labelY=Math.min(s.labelY,c-a),c=s.labelY;return i}function eu({items:e,mode:t,count:n,valueDigits:a,highlight:i,onEnter:o,onClick:c,onLeave:s}){const r=Ae(),g=fu(),x=Bu();if(!r||!g||!x||n===0||!e.length)return null;const f=Ce/2,F=r.y+f,p=r.y+r.height-f,b=r.x+r.width,C=Math.max(0,x-b-He-Ru),j=e.map(l=>{const v=Y(l.value,a);return{...l,x:r.x+(l.at+.5)*r.width/n,y:Number(g(l.value)),formattedValue:v,title:[l.name,v,l.period].filter(Boolean).join(" · ")}}).sort((l,v)=>l.y-v.y),h=C>0?ze(r.height):0;let y=j;if(h===0)y=[];else if(j.length>h){const l=Array.from({length:h},(E,B)=>h===1?0:Math.round(B*(j.length-1)/(h-1))),v=j.findIndex(E=>E.key===i);if(v>=0&&!l.includes(v)){const E=l.reduce((B,q,V)=>Math.abs(q-v)<Math.abs((l[B]??0)-v)?V:B,0);l[E]=v}y=l.flatMap(E=>j.slice(E,E+1))}const d=an(y,F,p,Ce);t==="even"&&d.length>1&&d.forEach((l,v)=>{l.labelY=F+v*(p-F)/(d.length-1)});const _=new Set(d.map(l=>l.key)),D=l=>i==null||i===l.key?l.color:we,P=(l,v)=>({role:"button","aria-label":v,onMouseEnter:o&&(()=>o(l.key)),onMouseLeave:s,onFocus:o&&(()=>o(l.key)),onBlur:s,onClick:c&&(()=>c(l.key)),onKeyDown:c&&(E=>{E.key!=="Enter"&&E.key!==" "||(E.preventDefault(),c(l.key))})});return u.jsxs("g",{children:[j.map(l=>u.jsxs(Cu,{className:"series-end-point",...P(l,l.title),"aria-hidden":_.has(l.key)||void 0,tabIndex:c&&!_.has(l.key)?0:void 0,children:[u.jsx("title",{children:l.title}),c&&u.jsx("circle",{cx:l.x,cy:l.y,r:6,fill:"transparent"}),u.jsx("circle",{cx:l.x,cy:l.y,r:3.5,fill:D(l)})]},l.key)),d.map(l=>{const v=i!=null&&i!==l.key,E=a===void 0&&Ee(l.formattedValue)>C-12?en(l.value):l.formattedValue;return u.jsxs(Cu,{className:"series-end-label",...P(l,l.title),tabIndex:c?0:void 0,children:[u.jsx("title",{children:l.title}),u.jsx("rect",{x:b+6,y:l.labelY-f,width:x-b-6,height:Ce,fill:"transparent"}),u.jsx("circle",{cx:b+13,cy:l.labelY,r:3,fill:D(l)}),u.jsx("foreignObject",{x:b+He,y:l.labelY-f,width:C,height:Ce,color:we,pointerEvents:"none",children:u.jsxs(Gt,{children:[u.jsx(Xt,{$dim:v,children:E}),u.jsx(Zt,{$dim:v,children:l.name})]})})]},l.key)})]})}function uu({count:e,selected:t,compare:n,ink:a,paper:i,accent:o,valueDigits:c,baseRing:s}){const r=Ae(),g=fu();if(!r||!g||e===0)return null;const x=r.width/e,f=C=>r.x+(C+.5)*x,F=C=>Number(g(C)),p=r.x+r.width,b=[];if(n){const C=e-1,j=F(n.forecast),h=F(n.plan),y=j<=h;b.push(u.jsx("circle",{cx:f(C),cy:h,r:3,fill:a},"pd")),t!==C&&b.push(u.jsx("circle",{cx:f(C),cy:j,r:4.5,fill:i,stroke:o,strokeWidth:2},"fr")),b.push(u.jsxs("text",{x:p,y:y?j-10:j+18,textAnchor:"end",fontSize:12,fontWeight:600,fill:mu,children:["≈ ",Y(n.forecast,c)]},"ft"),u.jsx("text",{x:p,y:y?h+18:h-10,textAnchor:"end",fontSize:12,fontWeight:600,fill:a,children:Y(n.plan,c)},"pt"))}return s&&t!==0&&b.push(u.jsx("circle",{cx:f(0),cy:F(s.value),r:3.5,fill:i,stroke:s.color,strokeWidth:2},"br")),u.jsx("g",{children:b})}try{ze.displayName="getEndLabelCapacity",ze.__docgenInfo={description:"",displayName:"getEndLabelCapacity",props:{}}}catch{}try{eu.displayName="EndLabelsLayer",eu.__docgenInfo={description:"",displayName:"EndLabelsLayer",props:{items:{defaultValue:null,description:"",name:"items",required:!0,type:{name:"SeriesEnd[]"}},mode:{defaultValue:null,description:"",name:"mode",required:!0,type:{name:"enum",value:[{value:'"even"'},{value:'"spread"'}]}},count:{defaultValue:null,description:"",name:"count",required:!0,type:{name:"number"}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},highlight:{defaultValue:null,description:"",name:"highlight",required:!1,type:{name:"string"}},onEnter:{defaultValue:null,description:"",name:"onEnter",required:!1,type:{name:"(key: string) => void"}},onClick:{defaultValue:null,description:"",name:"onClick",required:!1,type:{name:"(key: string) => void"}},onLeave:{defaultValue:null,description:"",name:"onLeave",required:!1,type:{name:"() => void"}}}}}catch{}try{uu.displayName="TopLayer",uu.__docgenInfo={description:"",displayName:"TopLayer",props:{count:{defaultValue:null,description:"",name:"count",required:!0,type:{name:"number"}},selected:{defaultValue:null,description:"",name:"selected",required:!1,type:{name:"number"}},ink:{defaultValue:null,description:"",name:"ink",required:!0,type:{name:"string"}},paper:{defaultValue:null,description:"",name:"paper",required:!0,type:{name:"string"}},accent:{defaultValue:null,description:"",name:"accent",required:!0,type:{name:"string"}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},compare:{defaultValue:null,description:"",name:"compare",required:!1,type:{name:"{ forecast: number; plan: number; }"}},baseRing:{defaultValue:null,description:"",name:"baseRing",required:!1,type:{name:"{ value: number; color: string; }"}}}}}catch{}const Uu=L.createContext(null);function _u(e,t){return e?we:t?mu:Q}function rn({x:e,y:t,payload:n}){const a=L.useContext(Uu),i=Ae(),o=Bu();if(!a)return null;const{current:c,selected:s,longest:r,every:g,lastSelectable:x,labels:f,endSeries:F,onTickHover:p,onTickSelect:b,quarters:C,count:j}=a,h=Number(e??0),y=Number(t??0),d=Number((n==null?void 0:n.value)??0),_=2*Number((n==null?void 0:n.offset)??0),D=12,P=g?r*D*.58+14:Math.max(30,r*D*.58+6);let l=_>0?Math.max(1,Math.ceil(P/_)):1;g&&(l=Math.ceil(l/g)*g);const v=(i==null?void 0:i.x)??0,E=(o??v+((i==null?void 0:i.width)??0))-2,B=R=>h+(R-d)*_,q=s!=null?Ee(f[s]??"",D)*1.08/2+2:0,V=s!=null?Math.min(E-q,Math.max(v+q,B(s))):0,$=c,z=y+13,S=x==null||d<=x,k=(R,se,U,H,J,O)=>u.jsxs(Ot,{$selectable:S&&!!b,x:se,y:z,dy:"0.35em",textAnchor:U,fontSize:D,fill:H,fontWeight:J?600:void 0,pointerEvents:S&&(p||b)?"bounding-box":void 0,onMouseEnter:S&&p?()=>p==null?void 0:p(d):void 0,onMouseLeave:S&&x!=null&&p?()=>p==null?void 0:p(void 0):void 0,onClick:S&&b?()=>b==null?void 0:b(d):void 0,children:[O&&u.jsx("title",{children:O}),R]}),T=f[d]??"",le=F?Math.max(1,Math.floor((E-v)/(D*.67))):1/0,de=Array.from(T),ce=de.length>le?`${de.slice(0,le-1).join("")}…`:T,ue=T!==ce?T:void 0;if(s!=null&&d===s)return k(ce,V,"middle",mu,!0,ue);if(C&&!g&&l>1){const R=Math.floor(d/3);if(d%3!==0||s!=null&&Math.floor(s/3)===R)return u.jsx("g",{});let se=-1/0,U;for(let G=0;G<j&&!(s!=null&&Math.floor(s/3)===G/3&&(G+=3,G>=j));G+=3){const pe=Ee(`${G/3+1} кв.`,D)-6;let X=B(G)-_/2+2;s!=null&&V<X+pe&&V+q+6>X&&(X=V+q+6);const qe=!(s!=null&&X<V+q+5&&X+pe>V-q-5)&&X>=se+4&&X+pe<=E;qe&&(se=X+pe),G===d&&(U=qe?X:void 0)}if(U==null)return u.jsx("g",{});const H=Math.min(d+2,j-1),J=$!=null&&$>=d&&$<=H,O=$!=null&&d>$;return k(`${R+1} кв.`,U,"start",_u(O,J),J)}const te=$!=null&&d===$,A=F&&$!=null&&s!==$;if(d%l!==0&&!(A&&te))return u.jsx("g",{});const M=Ee(ce,D)*(A&&te?1.08:1)/2,K=Math.min(E-M,Math.max(v+M,h));if(s!=null&&Math.abs(K-V)<q+M+4)return u.jsx("g",{});if(A&&!te){const R=Math.min((E-v)/2,Ee(f[$]??"",D)*1.08/2),se=Math.min(E-R,Math.max(v+R,B($)));if(Math.abs(K-se)<R+M+4)return u.jsx("g",{})}const ae=$!=null&&d>$;return k(ce,K,"middle",_u(ae,te),te,ue)}const tu=e=>u.jsx(rn,{...e});try{tu.displayName="renderFocusTick",tu.__docgenInfo={description:"",displayName:"renderFocusTick",props:{x:{defaultValue:null,description:"",name:"x",required:!1,type:{name:"string | number"}},y:{defaultValue:null,description:"",name:"y",required:!1,type:{name:"string | number"}},payload:{defaultValue:null,description:"",name:"payload",required:!1,type:{name:"{ value?: unknown; offset?: number; }"}}}}}catch{}const Wu=Symbol("bandIndex"),ln=e=>e[Wu];function sn(e,t){let n=1/0,a=-1/0;for(const i of e)for(const o of t){const c=Z(i[o.key]);c!==null&&(n=Math.min(n,c),a=Math.max(a,c))}return Number.isFinite(n)?{low:n,high:a}:void 0}function on({count:e,onHover:t,onSelect:n,lastSelectable:a}){const i=Ae(),o=Dt();if(!i||!o||e===0)return null;const c=i.width/e;return u.jsx(Kt,{onMouseLeave:()=>t==null?void 0:t(),children:Array.from({length:(a??e-1)+1},(s,r)=>u.jsx("rect",{x:i.x+r*c,y:i.y,width:c,height:o-i.y,fill:"transparent",onMouseEnter:()=>t==null?void 0:t(r),onClick:()=>n==null?void 0:n(r)},r))})}function dn({count:e,selected:t,tail:n,uid:a,value:i,color:o,planStart:c,baseline:s}){const r=Ae(),g=fu();if(!r||!g||!e)return null;const x=r.width/e,f=t===void 0?r.x+r.width:r.x+(t+.5)*x,F=i===null?r.y:Number(g(i))+6,p=s?Number(g(s.value)):0,b=r.x+x/2;return u.jsxs("g",{pointerEvents:"none",children:[n&&u.jsx("clipPath",{id:`${a}-past`,children:u.jsx("rect",{x:r.x-40,y:r.y-40,width:f-r.x+40,height:r.height+80})}),t!==void 0&&u.jsx("line",{x1:f,x2:f,y1:n?r.y:F,y2:r.y+r.height,stroke:n?ie:o,strokeDasharray:"2 3",strokeOpacity:n?.4:.6}),c!==null&&u.jsx("text",{x:r.x,y:Number(g(c))-9,fontSize:12,fill:Q,children:"План"}),s&&u.jsxs(u.Fragment,{children:[u.jsxs("defs",{children:[u.jsxs("linearGradient",{id:`${a}-baseline-line`,gradientUnits:"userSpaceOnUse",x1:0,x2:0,y1:p-.5,y2:p+.5,children:[u.jsx("stop",{offset:0,stopColor:s.up}),u.jsx("stop",{offset:.5,stopColor:s.up}),u.jsx("stop",{offset:.5,stopColor:s.down}),u.jsx("stop",{offset:1,stopColor:s.down})]}),u.jsx("linearGradient",{id:`${a}-baseline-fill`,href:`#${a}-baseline-line`})]}),u.jsx("line",{x1:b,x2:r.x+r.width,y1:p,y2:p,stroke:we}),u.jsx("text",{x:b-4,y:p+16,fontSize:12,fill:Q,children:s.label})]})]})}function wu(e,t,n){return t===e.value?n:t>e.value?e.up:e.down}function Vu(e,t,n){return({viewBox:a})=>u.jsx("text",{x:(a==null?void 0:a.x)??0,y:((a==null?void 0:a.y)??0)+t,fontSize:12,fill:Q,pointerEvents:"none",children:Y(e,n)})}const Yu=18,Ie="var(--chart-card-point-ring)",Ku=10,Ou=30;function nu(e){return e-Yu-Ku-Ou}function cn(e,t,n){return t.flatMap(({key:a,color:i,label:o})=>{var c;for(let s=e.length-1;s>=0;s-=1){const r=Z((c=e[s])==null?void 0:c[a]);if(r!==null)return[{at:s,color:i,key:a,name:o,period:n[s],value:r}]}return[]})}function ge({data:e,categoryKey:t,series:n,valueDigits:a,title:i,height:o,selectedColor:c,lineWidth:s=2.5,fill:r=.1,selectedIndex:g,selectionText:x,currentIndex:f,tickEvery:F,tail:p=!1,isolatedDots:b=!1,valuePad:C=[.08,.08],planStartLabel:j,endCompare:h,highlight:y,onHighlight:d,seriesLabels:_,baseline:D,rangeLines:P,lastSelectable:l,onHover:v,onSelect:E}){const B=L.useId().replace(/:/g,""),q=L.useMemo(()=>e.map((m,N)=>({...m,[Wu]:N})),[e]),V=L.useMemo(()=>e.map(m=>String(m[t]??"")),[e,t]),$=L.useMemo(()=>sn(e,n),[e,n]),z=L.useMemo(()=>_?cn(e,n,V):[],[e,V,n,_]),S=g!==void 0&&g>=0&&g<e.length?g:void 0,k=E?Math.min(l??e.length-1,e.length-1):-1,T=!p&&(!_||V.length<=12&&V.every((m,N)=>m===Ue(N+1))),le=L.useMemo(()=>({selected:S,current:f,count:e.length,labels:V,longest:V.reduce((m,N)=>Math.max(m,N.length),1),every:F,quarters:T,endSeries:!!_,lastSelectable:l,onTickHover:T?void 0:v,onTickSelect:T?void 0:E}),[f,e.length,V,l,v,E,T,S,_,F]),de=z.reduce((m,N)=>Math.max(m,Ee(`${Y(N.value,a)} ${N.name}`,nn)),0),ce=de===0?0:Math.min(_==="even"?124:170,Math.max(92,Math.ceil(de)+He+Ru)),[ue,te]=C,A=($==null?void 0:$.low)??0,M=($==null?void 0:$.high)??1,K=M-A||Math.abs(M)||1;if(!Number.isFinite(K))return u.jsx(Pu,{$height:o,children:"Диапазон значений слишком велик для шкалы"});const ae=Math.max(-Number.MAX_VALUE,A-K*ue),R=Math.min(Number.MAX_VALUE,M+K*te),se=Number.isFinite(R-ae)?[ae,R]:[A,M],U=n[0],H=n.find(m=>m.dash&&!m.forecast),J=n.find(m=>m.forecast),O=(m,N)=>{var me;return m===void 0||N===void 0?null:Z((me=e[m])==null?void 0:me[N])},G=(U==null?void 0:U.color)??ne,pe=O(S,U==null?void 0:U.key),X=pe??O(S,J==null?void 0:J.key),We=D&&X!==null?wu(D,X,G):c??G,qe=j?O(0,H==null?void 0:H.key):null,vu=O(e.length-1,H==null?void 0:H.key),Eu=O(e.length-1,J==null?void 0:J.key),Me=h&&vu!==null&&Eu!==null?{plan:vu,forecast:Eu}:void 0,Be=p?"linear":"monotone",Gu=D?`${B}-baseline-fill`:`${B}-fill`,Ye={isAnimationActive:"auto",animationDuration:700,animationEasing:"ease-out"},Xu=p?`${B}-past`:void 0,Ne=Math.max(0,Math.min(k,S??f??0));function Zu(m){switch(m.key){case"ArrowDown":case"ArrowLeft":E==null||E(Math.max(0,Ne-1));break;case"ArrowUp":case"ArrowRight":E==null||E(Math.min(k,Ne+1));break;case"Home":E==null||E(0);break;case"End":E==null||E(k);break;default:return}m.preventDefault(),v==null||v()}function bu(m){return y!==void 0&&y!==m.key?we:m.color}function Ju(m,{index:N,cx:me,cy:Le}){if(me==null||Le==null||N==null)return u.jsx("g",{},N);const Ke=O(N,m.key);if(Ke===null)return u.jsx("g",{},N);if(N===S){if(m.forecast&&pe!==null)return u.jsx("g",{},N);if(m.dash&&!m.forecast)return Me?u.jsx("g",{},N):u.jsx("circle",{cx:me,cy:Le,r:3.5,fill:Ie,stroke:m.color,strokeWidth:2},N);const Te=m===U||m.forecast?We:m.color;return u.jsx(st,{cx:me,cy:Le,color:Te,ring:Ie},N)}const Qu=b&&O(N-1,m.key)===null&&O(N+1,m.key)===null,Hu=z.some(Te=>Te.key===m.key&&Te.at===N),et=m.forecast&&Ke===O(N,U==null?void 0:U.key),ut=Me&&N===e.length-1&&(m===H||m===J);if(!Qu||Hu||et||ut)return u.jsx("g",{},N);let Oe=bu(m);return m===U&&D&&(Oe=wu(D,Ke,Oe)),u.jsx("circle",{cx:me,cy:Le,r:3,fill:m.forecast?Ie:Oe,stroke:m.forecast?m.color:void 0,strokeWidth:m.forecast?1.5:void 0,pointerEvents:d?void 0:"none",className:d?"trend-series-hit":void 0,onMouseEnter:d&&(()=>d(m.key)),onMouseLeave:d&&(()=>d()),onClick:d&&(()=>d(m.key,!0))},N)}return u.jsx(Re,{$height:o,$clipId:Xu,role:k>=0?"slider":"group","aria-valuemin":k>=0?1:void 0,"aria-valuemax":k>=0?k+1:void 0,"aria-valuenow":k>=0?Ne+1:void 0,"aria-valuetext":k>=0?x??V[Ne]:void 0,"aria-label":i,tabIndex:k>=0?0:void 0,onKeyDown:k>=0?Zu:void 0,children:u.jsx(Uu.Provider,{value:le,children:u.jsx(yt,{width:"100%",height:"100%",children:u.jsxs(gt,{data:q,accessibilityLayer:!1,margin:{top:Yu,right:ce,bottom:Ku,left:0},onMouseLeave:()=>{v==null||v(),d==null||d()},children:[u.jsx("defs",{children:u.jsxs("linearGradient",{id:`${B}-fill`,x1:"0",y1:"0",x2:"0",y2:"1",children:[u.jsx("stop",{offset:"0",stopColor:G,stopOpacity:r}),u.jsx("stop",{offset:"1",stopColor:G,stopOpacity:0})]})}),u.jsx(vt,{height:Ou,axisLine:!1,tickLine:!1,tickMargin:9,dataKey:ln,scale:"band",tick:tu,interval:0}),u.jsx(Et,{type:"number",domain:se,hide:!0}),u.jsx(dn,{count:e.length,selected:S,tail:p,uid:B,value:X,color:We,planStart:qe,baseline:D}),P&&$&&u.jsxs(u.Fragment,{children:[u.jsx(ju,{y:M,stroke:_e,strokeWidth:1,label:Vu(M,-5,a)}),A!==M&&u.jsx(ju,{y:A,stroke:_e,strokeWidth:1,label:Vu(A,15,a)})]}),r>0&&U&&u.jsx(bt,{dataKey:U.key,type:Be,stroke:"none",baseValue:D==null?void 0:D.value,fill:`url(#${Gu})`,fillOpacity:D?r:1,activeDot:!1,dot:!1,...Ye}),p&&n.map(m=>u.jsx(Xe,{dataKey:m.key,type:Be,stroke:ie,strokeOpacity:.28,strokeWidth:s,activeDot:!1,dot:!1,...Ye},`${m.key}-rest`)),n.map(m=>u.jsx(Xe,{dataKey:m.key,type:Be,name:m.label,stroke:m===U&&D?`url(#${B}-baseline-line)`:bu(m),strokeWidth:m.dash&&!m.forecast?1.25:s*(y===m.key?1.3:1),strokeDasharray:m.dash,strokeLinecap:m.forecast?"round":void 0,legendType:"line",className:p?"trend-colored-tail":void 0,activeDot:!1,dot:S!==void 0||b?N=>Ju(m,N):!1,...Ye},m.key)),d&&n.map(m=>u.jsx(Xe,{className:"trend-series-hit",dataKey:m.key,type:Be,stroke:"transparent",strokeWidth:14,dot:!1,activeDot:!1,isAnimationActive:!1,onMouseEnter:()=>d(m.key),onMouseLeave:()=>d(),onClick:()=>d(m.key,!0)},`${m.key}-hit`)),(Me||D)&&u.jsx(Ze,{zIndex:1300,children:u.jsx(uu,{count:e.length,selected:S,ink:ie,paper:Ie,accent:G,valueDigits:a,compare:Me,baseRing:D&&{value:D.value,color:Q}})}),_&&!!z.length&&u.jsx(Ze,{zIndex:1300,children:u.jsx(eu,{items:z,mode:_,count:e.length,valueDigits:a,highlight:y,onEnter:d&&(m=>d(m)),onClick:d&&(m=>d(m,!0)),onLeave:d&&(()=>d())})}),k>=0&&u.jsx(Ze,{zIndex:jt.label+(T?1:-1),children:u.jsx(on,{count:e.length,lastSelectable:k,onHover:v,onSelect:E})})]})})})})}try{nu.displayName="getTrendPlotHeight",nu.__docgenInfo={description:"",displayName:"getTrendPlotHeight",props:{}}}catch{}try{ge.displayName="TrendLineChart",ge.__docgenInfo={description:"",displayName:"TrendLineChart",props:{selectionText:{defaultValue:null,description:"",name:"selectionText",required:!1,type:{name:"string"}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"Row[]"}},categoryKey:{defaultValue:null,description:"",name:"categoryKey",required:!0,type:{name:"string"}},series:{defaultValue:null,description:"",name:"series",required:!0,type:{name:"LineSeries[]"}},valueDigits:{defaultValue:null,description:"",name:"valueDigits",required:!1,type:{name:"number"}},title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string"}},height:{defaultValue:null,description:"",name:"height",required:!0,type:{name:"number"}},selectedColor:{defaultValue:null,description:"",name:"selectedColor",required:!1,type:{name:"string"}},lineWidth:{defaultValue:{value:"2.5"},description:"",name:"lineWidth",required:!1,type:{name:"number"}},fill:{defaultValue:{value:"0.1"},description:"",name:"fill",required:!1,type:{name:"number"}},selectedIndex:{defaultValue:null,description:"",name:"selectedIndex",required:!1,type:{name:"number"}},currentIndex:{defaultValue:null,description:"",name:"currentIndex",required:!1,type:{name:"number"}},tickEvery:{defaultValue:null,description:"",name:"tickEvery",required:!1,type:{name:"number"}},tail:{defaultValue:{value:"false"},description:"",name:"tail",required:!1,type:{name:"boolean"}},isolatedDots:{defaultValue:{value:"false"},description:"",name:"isolatedDots",required:!1,type:{name:"boolean"}},valuePad:{defaultValue:{value:"[0.08, 0.08]"},description:"",name:"valuePad",required:!1,type:{name:"readonly [number, number]"}},planStartLabel:{defaultValue:null,description:"",name:"planStartLabel",required:!1,type:{name:"boolean"}},endCompare:{defaultValue:null,description:"",name:"endCompare",required:!1,type:{name:"boolean"}},highlight:{defaultValue:null,description:"",name:"highlight",required:!1,type:{name:"string"}},onHighlight:{defaultValue:null,description:"",name:"onHighlight",required:!1,type:{name:"(key?: string, click?: boolean) => void"}},seriesLabels:{defaultValue:null,description:"",name:"seriesLabels",required:!1,type:{name:"enum",value:[{value:'"even"'},{value:'"spread"'}]}},baseline:{defaultValue:null,description:"",name:"baseline",required:!1,type:{name:"Baseline"}},rangeLines:{defaultValue:null,description:"",name:"rangeLines",required:!1,type:{name:"boolean"}},onHover:{defaultValue:null,description:"",name:"onHover",required:!1,type:{name:"(index?: number) => void"}},onSelect:{defaultValue:null,description:"",name:"onSelect",required:!1,type:{name:"(index: number) => void"}},lastSelectable:{defaultValue:null,description:"",name:"lastSelectable",required:!1,type:{name:"number"}}}}}catch{}const pn=w(cu)`
  width: 154px;
  max-width: 100%;
`,mn=w(cu)`
  width: 220px;
  max-width: 100%;
`,fn=w.div`
  display: flex;
  align-items: center;
  gap: ${I.x4};
`,hn=w(cu)`
  flex: 1;
  gap: ${I.x4};
`;function au(e){const{size:t="s",variant:n,data:a}=e,i=n??"pair";if(i==="pair")return u.jsxs("div",{className:"trend-pair-body",children:[u.jsx("div",{className:"trend-pair-plot",children:u.jsx(Ge,{"data-chart-placeholder":"plot",width:"100%",height:Je[t]})}),u.jsx("div",{className:"trend-pair-readout","data-chart-placeholder":"summary",children:u.jsx("div",{className:"trend-pair-series-list","data-chart-placeholder":"series",children:[0,1].map(p=>u.jsx(ve,{width:"86%",height:t==="s"?I.x12:I.x16},p))})})]});const o=xe[t],c=n==="ends"?a:void 0,s=c==null?void 0:c.series.filter(({values:p})=>p.some((b,C)=>C<c.periods.length&&Z(b)!==null)),r=Math.min((s==null?void 0:s.length)??3,ze(nu(o))),g=i==="ends"&&r>0,x=n==="forecast"?a:void 0,f=i==="forecast"&&t!=="s"&&(!x||x.currentMonth>=1&&Su(Iu(x),x.currentMonth)!==null),F=g?u.jsxs(fn,{children:[u.jsx(Ge,{"data-chart-placeholder":"plot",width:"75%",height:o}),u.jsx(hn,{"data-chart-placeholder":"end-labels",children:Array.from({length:r},(p,b)=>u.jsx(ve,{width:b%2===0?"100%":"70%",height:I.x6},b))})]}):u.jsx(Ge,{"data-chart-placeholder":"plot",width:"100%",height:o});return u.jsx(Pe,{size:t,chart:F,compactSummary:u.jsx(pn,{"data-chart-placeholder":"summary",children:u.jsx(ve,{width:"64%",height:I.x16})}),side:u.jsxs(mn,{"data-chart-placeholder":"summary",children:[u.jsx(ve,{width:"70%",height:i==="scale"?I.x16:I.x20}),f&&u.jsx(ve,{"data-chart-placeholder":"forecast-detail",width:"87%",height:I.x8})]}),corner:null})}try{au.displayName="TrendCardSkeleton",au.__docgenInfo={description:"",displayName:"TrendCardSkeleton",props:{}}}catch{}function ru({data:e,size:t="s",action:n,valueDigits:a,rows:i,better:o}){var S;const{year:c,title:s,unit:r,label:g}=e,x=L.useMemo(()=>i.map(({month:k,value:T})=>({month:Ue(k),value:T})),[i]),f=L.useMemo(()=>[{key:"value",label:g,color:ne}],[g]),F=x.length-1,{selectedIndex:p,onHover:b,onSelect:C}=ke(F,F,c),j=x[p],h=((S=x[0])==null?void 0:S.value)??null,y=(j==null?void 0:j.value)??null,d=x.some(k=>k.value!==null),_=d&&j?gu(j.month):void 0,D=y===null?"—":Y(y,a),P=y===null?void 0:r,{delta:l,percent:v}=Ct(y,h),E=r.trim()==="%",B=be(r);let q="Сравнение недоступно";d?y===null?q="Нет значения":h===null&&(q="Нет данных за январь"):q="Нет данных";const V=(k,T)=>W(ee(k,a),T||E?B:""),$=(k,T)=>u.jsxs(fe,{value:k,better:o,children:[V(k,T)," к",re,"январю"]});let z;return l===0?z="без изменений":l!==null&&v!==null&&(z=`${l>0?"рост":"спад"}${re}${$e(Math.abs(v))}`),u.jsx(je,{size:t,action:n,chart:d?u.jsx(ge,{title:s,data:x,categoryKey:"month",series:f,height:xe[t],currentIndex:F,selectedIndex:p,selectionText:[_,y===null?void 0:W(D,r),l===null?q:`${V(l,!0)} к январю`].filter(Boolean).join(", "),onHover:b,onSelect:C,isolatedDots:!0,valuePad:[.35,.08],baseline:h===null?void 0:{value:h,label:`Уровень января, ${W(Y(h,a),E?r:"")}`,up:Ve(1,o)??ne,down:Ve(-1,o)??ne}}):u.jsx(Re,{$height:xe[t]}),num:D,unit:P,cap:u.jsxs(u.Fragment,{children:[_&&`${_} · `,l===null?q:$(l,!1)]}),side:u.jsxs(u.Fragment,{children:[_&&u.jsxs(oe,{children:[_," ",c]}),u.jsx(ye,{value:D,unit:P,size:40}),u.jsx(oe,{children:l===null?q:$(l,!0)}),l!==null&&h!==null&&u.jsxs(Fe,{children:["в",re,"январе"," ",W(Y(h,a),E?r:""),z&&`, ${z}`]})]})})}try{ru.displayName="BaselineChangeCard",ru.__docgenInfo={description:"",displayName:"BaselineChangeCard",props:{size:{defaultValue:{value:"s"},description:"Компоновка карточки.",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},periodLabel:{defaultValue:null,description:"Статичная подпись периода. По умолчанию у календарных вариантов показывается год.",name:"periodLabel",required:!1,type:{name:"string"}},accent:{defaultValue:null,description:"Цвет кнопки и фонового свечения без оценки. По умолчанию синий.",name:"accent",required:!1,type:{name:'ChartCardBaseProps<"s" | "m" | "l">'}},variant:{defaultValue:null,description:"",name:"variant",required:!0,type:{name:'"change"'}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"TrendCalendarData"}},better:{defaultValue:null,description:"Благоприятное направление изменения относительно января. Без него оценка нейтральная.",name:"better",required:!1,type:{name:"enum",value:[{value:'"up"'},{value:'"down"'}]}},currentMonth:{defaultValue:null,description:"Конец отчётного окна от 1 до 12. По умолчанию последний месяц из данных.",name:"currentMonth",required:!1,type:{name:"number"}},rows:{defaultValue:null,description:"",name:"rows",required:!0,type:{name:"readonly TrendCalendarMonth[]"}}}}}catch{}function xn(e){return`series_${e.replace(/[^A-Za-z0-9]/gu,t=>{var n;return`_${(n=t.codePointAt(0))==null?void 0:n.toString(16)}_`})}`}function $u(e){if(!e.length)return null;let t=0;for(const n of e){if(n===null)return null;t+=n}return Z(t)}function lu({data:e,size:t="s",action:n,valueDigits:a,better:i,colors:o}){var te;const[c,s]=L.useState(),[r,g]=L.useState(),x=L.useMemo(()=>e.series.map(({id:A,label:M})=>({id:A,key:xn(A),label:M,color:o.get(A)??ne})),[o,e.series]),f=L.useMemo(()=>e.periods.map((A,M)=>({period:A,...Object.fromEntries(x.map(({key:K},ae)=>{var R;return[K,Z((R=e.series[ae])==null?void 0:R.values[M])]}))})),[e.periods,e.series,x]);L.useEffect(()=>{const A=new Set(x.map(({id:M})=>M));s(M=>M!==void 0&&A.has(M)?M:void 0),g(M=>M!==void 0&&A.has(M)?M:void 0)},[x]);const F=L.useCallback((A,M)=>{var ae;const K=A===void 0||(ae=x.find(R=>R.key===A))==null?void 0:ae.id;M?K!==void 0&&g(R=>R===K?void 0:K):s(K)},[x]),p=x.find(({id:A})=>A===c)??x.find(({id:A})=>A===r),b=f.length-1,C=f[b],j=x.map(({key:A})=>Z(C==null?void 0:C[A])),h=$u(j),y=p?Z(C==null?void 0:C[p.key]):h,d=p?Z((te=f[0])==null?void 0:te[p.key]):$u(x.map(({key:A})=>{var M;return Z((M=f[0])==null?void 0:M[A])})),_=y!==null&&d!==null?Z(y-d):null,D=_!==null&&d!==null?pu(_,d):null,P=p&&y!==null&&h!==null&&h>0&&j.every(A=>A!==null&&A>=0)?y/h*100:null,l=f.some(A=>x.some(({key:M})=>A[M]!==null)),v=e.periods[b],E=tn(v??""),B=(p==null?void 0:p.label)??e.totalLabel??"Итого",q=E?`${E}, ${B}`:B,V=y===null?"—":Y(y,a),$=y===null?void 0:e.unit,z=(e.comparisonLabel??"с начала периода").replace(/^с /,`с${re}`),S=be(e.unit),k=_!==null&&(D===null||e.unit.trim()==="%")?W(ee(_,a),S):void 0,le=[D===null?void 0:`${ee(Math.round(D))}%`,k].filter(Boolean).join(" · "),de=_===null?void 0:u.jsxs(u.Fragment,{children:[u.jsx(fe,{value:_,better:i,children:le}),z&&` ${z}`]}),ue=y===null?l?"Нет значения":"Нет данных":de;return u.jsx(je,{size:t,action:n,chart:l?u.jsx(ge,{title:e.title,data:f,categoryKey:"period",series:x,valueDigits:a,height:xe[t],lineWidth:2.5*.85,fill:0,currentIndex:b,valuePad:[.08,.06],isolatedDots:!0,highlight:p==null?void 0:p.key,onHighlight:F,seriesLabels:t==="s"?"even":"spread"}):u.jsx(Re,{$height:xe[t]}),num:V,unit:$,cap:l?u.jsxs(u.Fragment,{children:[B,ue&&u.jsxs(u.Fragment,{children:[" · ",ue]})]}):ue,side:u.jsxs(u.Fragment,{children:[l&&u.jsx(zt,{title:q,children:q}),u.jsx(ye,{value:V,unit:$,size:40}),ue&&u.jsx(oe,{children:ue}),P!==null&&u.jsxs(Fe,{children:[$e(P)," ",e.shareLabel??"от суммы"]})]})})}try{lu.displayName="EndLabelsCard",lu.__docgenInfo={description:"",displayName:"EndLabelsCard",props:{size:{defaultValue:{value:"s"},description:"Компоновка карточки.",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},periodLabel:{defaultValue:null,description:"Статичная подпись периода. По умолчанию у календарных вариантов показывается год.",name:"periodLabel",required:!1,type:{name:"string"}},accent:{defaultValue:null,description:"Цвет кнопки и фонового свечения без оценки. По умолчанию синий.",name:"accent",required:!1,type:{name:'ChartCardBaseProps<"s" | "m" | "l">'}},variant:{defaultValue:null,description:"",name:"variant",required:!0,type:{name:'"ends"'}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"TrendEndLabelsData"}},better:{defaultValue:null,description:"Благоприятное направление изменения относительно начала периода. Без него оценка нейтральная.",name:"better",required:!1,type:{name:"enum",value:[{value:'"up"'},{value:'"down"'}]}},colors:{defaultValue:null,description:"",name:"colors",required:!0,type:{name:"ReadonlyMap<string, string>"}}}}}catch{}function yn(e,t,n){if(e===null)return n?"Нет прогноза":"Нет факта";if(t===null)return"Нет плана";if(t===0)return"Нулевой план";const a=e/t*100;return Number.isFinite(a)?`${$e(a)} плана`:"Процент недоступен"}function su({data:e,size:t="s",action:n,valueDigits:a,better:i,rows:o}){var S,k;const c=L.useMemo(()=>o.map(T=>({...T,label:Ue(T.month)})),[o]),s=o.some(({month:T,fc:le})=>T>e.currentMonth&&le!==null),r=L.useMemo(()=>{const T=[{key:"fact",label:e.actualLabel??"Факт",color:ne},{key:"plan",label:"План",color:ie,dash:"3 4"}];return s&&T.push({key:"fc",label:"Прогноз",color:ne,dash:"1 6",forecast:!0}),T},[e.actualLabel,s]),g=o.findIndex(({month:T})=>T===e.currentMonth),{selectedIndex:x,onHover:f,onSelect:F}=ke(Math.max(0,g),o.length-1,e.year),p=o[x],b=(p==null?void 0:p.plan)??null,C=p!==void 0&&p.month>e.currentMonth,j=(C?p==null?void 0:p.fc:p==null?void 0:p.fact)??null,h=C&&j!==null,y=gu((S=c[x])==null?void 0:S.label),d=j===null?"—":`${h?`≈${re}`:""}${Y(j,a)}`,_=j===null?void 0:e.unit,D=he(j,b),P=yn(j,b,C),l=D===null||b===0?P:u.jsx(fe,{value:D,better:i,target:!0,valueDigits:a,children:P}),v=be(e.unit),E=D===null?void 0:u.jsxs(fe,{value:D,better:i,target:!0,valueDigits:a,children:[W(ee(D,a),v)," к",re,"плану"]}),B=e.unit.trim()==="%"?e.unit:"",q=o[o.length-1],V=(q==null?void 0:q.plan)??null,$=Su(o,e.currentMonth),z=he($,V);return u.jsx(je,{size:t,action:n,chart:u.jsx(ge,{title:e.title,data:c,categoryKey:"label",series:r,valueDigits:a,height:xe[t],selectedColor:Ve(D,i,!0,a),currentIndex:g,selectedIndex:x,selectionText:[y,j===null?void 0:W(d,_),h?"прогноз":void 0,P].filter(Boolean).join(", "),onHover:f,onSelect:F,isolatedDots:!0,valuePad:[.25,.08],planStartLabel:((k=o[0])==null?void 0:k.plan)!=null,endCompare:$!==null&&V!==null}),num:d,unit:_,cap:u.jsxs(u.Fragment,{children:[h?"прогноз":y," · ",l,b===0&&E&&u.jsxs(u.Fragment,{children:[" · ",E]})]}),side:u.jsxs(u.Fragment,{children:[u.jsx(oe,{children:h?`${y}, прогноз`:`${y} ${e.year}`}),u.jsx(ye,{value:d,unit:_,size:40}),u.jsx(oe,{children:l}),E&&u.jsx(Fe,{children:E}),!C&&$!==null&&u.jsxs(Rt,{children:["В",re,"декабре прогноз"," ",W(Y($,a),B),V!==null&&`, план ${W(Y(V,a),B)}`,z!==null&&u.jsxs(u.Fragment,{children:[", ",u.jsx(fe,{value:z,better:i,target:!0,valueDigits:a,children:W(ee(z,a),be(B))})]})]})]})})}try{su.displayName="ForecastCard",su.__docgenInfo={description:"",displayName:"ForecastCard",props:{size:{defaultValue:{value:"s"},description:"Компоновка карточки.",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},periodLabel:{defaultValue:null,description:"Статичная подпись периода. По умолчанию у календарных вариантов показывается год.",name:"periodLabel",required:!1,type:{name:"string"}},accent:{defaultValue:null,description:"Цвет кнопки и фонового свечения без оценки. По умолчанию синий.",name:"accent",required:!1,type:{name:'ChartCardBaseProps<"s" | "m" | "l">'}},variant:{defaultValue:null,description:"",name:"variant",required:!0,type:{name:'"forecast"'}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"TrendForecastData"}},better:{defaultValue:null,description:"Благоприятное направление отклонения от плана. Без него оценка нейтральная.",name:"better",required:!1,type:{name:"enum",value:[{value:'"up"'},{value:'"down"'}]}},rows:{defaultValue:null,description:"",name:"rows",required:!0,type:{name:"ForecastRow[]"}}}}}catch{}function iu({data:e,size:t="s",action:n,valueDigits:a,currentMonth:i}){var $,z;const{title:o,year:c,label:s,unit:r,months:g}=e,{rows:x,currentIndex:f,hasValues:F}=L.useMemo(()=>{const S=Lu(g,i);return{currentIndex:S.currentIndex,hasValues:S.rows.some(({value:k})=>k!==null),rows:S.rows.map(({month:k,value:T})=>({month:Ue(k),value:T}))}},[g,i]),p=L.useMemo(()=>[{key:"value",label:s,color:ne}],[s]),{selectedIndex:b,onHover:C,onSelect:j}=ke(f,f,c),h=x[b],y=h?gu(h.month):void 0,d=(h==null?void 0:h.value)??null,_=(($=x[b-1])==null?void 0:$.value)??null,D=((z=x[0])==null?void 0:z.value)??null,P=he(d,_),l=he(d,D),v=d===null?"—":Y(d,a),E=d===null?void 0:r,B=r.trim()==="%"?be(r):"";let q="Изменение за месяц недоступно";F?d===null?q="Нет значения":b===0?q="Нет данных за декабрь":_===null?q="Нет данных за прошлый месяц":P!==null&&(q=`${W(ee(P,a),B)} за${re}месяц`):q="Нет данных";let V;return d!==null&&(V=D===null?"Нет данных за январь":"Изменение с января недоступно",l!==null&&(V=`${W(ee(l,a),B)} с${re}января`)),u.jsx(je,{size:t,action:n,chart:u.jsx(ge,{title:o,data:x,categoryKey:"month",series:p,valueDigits:a,height:xe[t],currentIndex:f,selectedIndex:b,selectionText:[y,d===null?void 0:W(v,r),q,V].filter(Boolean).join(", "),lastSelectable:f,onHover:C,onSelect:j,isolatedDots:!0,valuePad:[.45,.1],rangeLines:!0}),num:v,unit:E,cap:u.jsxs(u.Fragment,{children:[y&&`${y} · `,q]}),side:u.jsxs(u.Fragment,{children:[y&&u.jsxs(oe,{children:[y," ",c]}),u.jsx(ye,{value:v,unit:E,size:32}),u.jsx(oe,{children:q}),V&&u.jsx(Fe,{children:V})]})})}try{iu.displayName="RangeScaleCard",iu.__docgenInfo={description:"",displayName:"RangeScaleCard",props:{size:{defaultValue:{value:"s"},description:"Компоновка карточки.",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},periodLabel:{defaultValue:null,description:"Статичная подпись периода. По умолчанию у календарных вариантов показывается год.",name:"periodLabel",required:!1,type:{name:"string"}},accent:{defaultValue:null,description:"Цвет кнопки и фонового свечения без оценки. По умолчанию синий.",name:"accent",required:!1,type:{name:'ChartCardBaseProps<"s" | "m" | "l">'}},variant:{defaultValue:null,description:"",name:"variant",required:!0,type:{name:'"scale"'}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"TrendCalendarData"}},better:{defaultValue:null,description:"",name:"better",required:!1,type:{name:"never"}},currentMonth:{defaultValue:null,description:"Конец отчётного окна от 1 до 12. По умолчанию последний месяц из данных.",name:"currentMonth",required:!1,type:{name:"number"}}}}}catch{}function ku(e){return Math.abs(e)<=Number.MAX_VALUE/10?Math.round(e*10)/10:e}function gn(e,t,n,a,i,o,c){if(e===null)return{primary:"—",status:"Нет значения"};const s=Y(e,o);if(t===null)return{primary:s,primaryUnit:a,status:"Нет базы"};const r=e-t;if(!Number.isFinite(r))return{primary:s,primaryUnit:a,status:"Разница недоступна"};const g=ee(o===void 0?ku(r):r,o),x=be(a),f=W(g,x),F=pu(r,t),p=F===null?null:`${ee(ku(F))}%`,b=hu(r,c),C=t===0?"Нулевая база":"Процент недоступен";if(i==="l")return{primary:s,primaryUnit:a,status:p===null?f:`${p} · ${f}`,context:p===null?` · ${C}`:"",detailTone:b};const j=n?` с ${n}`:"";return p===null?{primary:g,primaryUnit:x,status:C,title:f+j,primaryTone:b}:{primary:p,status:f,context:j,detailTone:b}}const vn=[{key:"first",at:0},{key:"second",at:1}];function ou({data:e,size:t="s",action:n,valueDigits:a,better:i}){const[o,c]=L.useState(),[s,r]=L.useState(),{rows:g,indexById:x}=L.useMemo(()=>{const h=new Map;return{rows:e.points.map((d,_)=>(h.set(d.id,_),{pointId:d.id,dateLabel:d.label,first:Z(d.values[0]),second:Z(d.values[1])})),indexById:h}},[e.points]);L.useEffect(()=>{c(h=>h!==void 0&&x.has(h)?h:void 0),r(h=>h!==void 0&&x.has(h)?h:void 0)},[x]);const f=L.useMemo(()=>vn.map(({key:h,at:y})=>({key:h,label:e.series[y].name,color:ht[y]??ne})),[e.series]),F=o===void 0?void 0:x.get(o),p=s===void 0?void 0:x.get(s),b=F??p??g.length-1,C=g[b],j=g[0];return u.jsxs("div",{className:"trend-pair-body",children:[u.jsx("div",{className:"trend-pair-plot",children:C?u.jsx(ge,{title:e.title,data:g,categoryKey:"dateLabel",series:f,height:Je[t],lineWidth:2,fill:0,tickEvery:g.length>5?Math.ceil(g.length/5):void 0,selectedIndex:b,selectionText:[C.dateLabel,...f.map(({key:h,label:y})=>{const d=C[h];return`${y}, ${d===null?"нет значения":W(Y(d,a),e.unit)}`})].join(", "),onHover:h=>{var y;return c(h===void 0||(y=g[h])==null?void 0:y.pointId)},onSelect:h=>{var y;return r((y=g[h])==null?void 0:y.pointId)},tail:!0}):u.jsx(Pu,{$height:Je[t],children:"Нет данных"})}),u.jsxs("div",{className:"trend-pair-readout",children:[C&&u.jsxs("div",{className:"trend-pair-readout-head",children:[u.jsx("div",{className:"trend-pair-period",title:C.dateLabel,children:C.dateLabel}),t==="l"&&(j==null?void 0:j.dateLabel)&&u.jsxs("div",{className:"trend-pair-baseline",title:`Изменение с ${j.dateLabel}`,children:["Изменение с ",j.dateLabel]})]}),u.jsx("div",{className:"trend-pair-series-list",children:f.map(({key:h,label:y,color:d})=>{const{primary:_,primaryUnit:D,primaryTone:P,status:l,title:v,context:E="",detailTone:B}=gn((C==null?void 0:C[h])??null,(j==null?void 0:j[h])??null,(j==null?void 0:j.dateLabel)??"",e.unit,t,a,i);return u.jsxs("div",{className:"trend-pair-series",children:[u.jsxs("div",{className:"trend-pair-series-name",title:y,children:[u.jsx(Jt,{"aria-hidden":"true",$color:d}),u.jsx("span",{children:y})]}),u.jsxs("div",{className:"trend-pair-value","data-tone":P,title:v??W(_,D),children:[u.jsx("span",{children:_}),D&&u.jsx("small",{children:W("",D)})]}),u.jsxs("div",{className:"trend-pair-detail",title:l+E,children:[u.jsx("span",{"data-tone":B,children:l}),t!=="s"&&E]})]},h)})})]}),u.jsx("div",{className:"trend-pair-open",children:u.jsx(xu,{action:n})})]})}try{ou.displayName="TrendPairCard",ou.__docgenInfo={description:"",displayName:"TrendPairCard",props:{size:{defaultValue:{value:"s"},description:"Компоновка карточки.",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},periodLabel:{defaultValue:null,description:"Статичная подпись периода. По умолчанию у календарных вариантов показывается год.",name:"periodLabel",required:!1,type:{name:"string"}},accent:{defaultValue:null,description:"Цвет кнопки и фонового свечения без оценки. По умолчанию синий.",name:"accent",required:!1,type:{name:'ChartCardBaseProps<"s" | "m" | "l">'}},variant:{defaultValue:null,description:"",name:"variant",required:!0,type:{name:'"pair"'}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"TrendPairData"}},better:{defaultValue:null,description:"Благоприятное направление изменения относительно первого периода. Без него оценка нейтральная.",name:"better",required:!1,type:{name:"enum",value:[{value:'"up"'},{value:'"down"'}]}}}}}catch{}const En=[],du=L.forwardRef((e,t)=>{var D,P,l;const{size:n="s",variant:a="pair",accent:i,className:o,headerSelect:c,periodLabel:s,data:r}=e,g=e.variant==="change"?e.data:void 0,x=e.variant==="forecast"?e.data:void 0,f=e.variant==="ends"?(D=e.data)==null?void 0:D.series:void 0,F=e.variant==="change"&&"currentMonth"in e?e.currentMonth:void 0,p=L.useMemo(()=>g?Ft(g.months,F):[],[g,F]),b=L.useMemo(()=>x?Iu(x):[],[x]),C=L.useMemo(()=>(f==null?void 0:f.map(({id:v})=>v))??En,[f]),j=it(C);let h,y;if(tt(e))y=u.jsx(nt,{loadState:e.loadState,onRetry:e.onRetry,compact:n==="s",children:u.jsx(au,{...e})});else switch(e.variant){case"pair":y=u.jsx(ou,{...e});break;case"ends":y=u.jsx(lu,{...e,colors:j});break;case"forecast":{const v=b[e.data.currentMonth-1],E=he((v==null?void 0:v.fact)??null,(v==null?void 0:v.plan)??null);h=Ve(E,e.better,!0,e.valueDigits),y=u.jsx(su,{...e,rows:b});break}case"change":{const v=he(((P=p[p.length-1])==null?void 0:P.value)??null,((l=p[0])==null?void 0:l.value)??null);h=Ve(v,e.better),y=u.jsx(ru,{...e,rows:p});break}case"scale":y=u.jsx(iu,{...e});break}const d=r&&"shortTitle"in r?r.shortTitle:void 0,_=s??(r&&"year"in r?r.year:void 0);return u.jsxs(Qt,{ref:t,className:o,"aria-label":r==null?void 0:r.title,$size:n,$accent:i,$comparisonColor:h,$solid:a!=="pair",$hasPeriodSelect:c!==void 0,"data-slot":n,"data-variant":a,children:[u.jsx(Qe,{title:n==="s"?d??(r==null?void 0:r.title):r==null?void 0:r.title,fullTitle:r==null?void 0:r.title,period:_,headerSelect:c,loading:e.loadState==="loading"}),y]})});du.displayName="TrendCard";try{du.displayName="TrendCard",du.__docgenInfo={description:"",displayName:"TrendCard",props:{size:{defaultValue:{value:"'s'"},description:"Компоновка карточки.",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},periodLabel:{defaultValue:null,description:"Статичная подпись периода. По умолчанию у календарных вариантов показывается год.",name:"periodLabel",required:!1,type:{name:"string"}},accent:{defaultValue:null,description:"Цвет кнопки и фонового свечения без оценки. По умолчанию синий.",name:"accent",required:!1,type:{name:'ChartCardBaseProps<"s" | "m" | "l">'}},variant:{defaultValue:null,description:"",name:"variant",required:!0,type:{name:"enum",value:[{value:'"scale"'},{value:'"pair"'},{value:'"ends"'},{value:'"forecast"'},{value:'"change"'}]}},data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:"TrendPairData | TrendEndLabelsData | TrendForecastData | TrendCalendarData"}},better:{defaultValue:null,description:`Благоприятное направление изменения относительно первого периода. Без него оценка нейтральная.
Благоприятное направление изменения относительно начала периода. Без него оценка нейтральная.
Благоприятное направление отклонения от плана. Без него оценка нейтральная.
Благоприятное направление изменения относительно января. Без него оценка нейтральная.`,name:"better",required:!1,type:{name:"enum",value:[{value:'"up"'},{value:'"down"'}]}},currentMonth:{defaultValue:null,description:"Конец отчётного окна от 1 до 12. По умолчанию последний месяц из данных.",name:"currentMonth",required:!1,type:{name:"number"}}}}}catch{}const An=["s","m","l"];export{du as T,An as t};
