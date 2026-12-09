import{j as e,r as D}from"./react-DYHuXpTF.js";import{B as Be}from"./BarChart-5vMLxx30.js";import{c as ke}from"./chartColors-CIuw3P3n.js";import{e as P,a as H,g as Fe,w as F,d as pe,f as Q}from"./chartUtils-CRArHKaZ.js";import{b as k,a as Ie,i as Le,C as Te}from"./chartCardState-CqowChjz.js";import{C as Ne}from"./chartPeriodSelect-Da40COWo.js";import{a as Re}from"./Typography-BfoY_wo1.js";import{s as a}from"./constants-l3qHCBZY.js";import{F as T,dd as me,E as C,dp as fe,dT as Ve,C as Ee,A as Me,dD as qe,dF as De,dV as He}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{C as We}from"./chartPresentation-CnnlFK5C.js";import{q as l,A as Z}from"./styled-components-ESRxc3qb.js";import{t as Ge,T as I,l as ne,g as ze,f as Ue,k as he}from"./@salutejs/sdds-finai-Iq9PsQYe.js";import{p as Xe}from"./@salutejs/plasma-icons-C_P_v-eY.js";function L(t){return(t==null?void 0:t.actual)!=null&&Number.isFinite(t.actual)?t.actual:void 0}function ge(t,i){const n=t.findIndex(r=>r.id===i);if(n>=0)return n;for(let r=t.length-1;r>=0;r-=1)if(L(t[r])!=null)return r;return-1}function je(t,i,n){const r=t.findIndex(({id:c})=>c===n);return r<0?Math.max(0,i):r}const be={positive:Me,negative:Ee,neutral:C},re=l(Ge)`
  flex: none;
`,Oe=l(We).attrs(({$hasAction:t})=>({$cardAccent:"var(--period-plan-accent)",$glow:t?void 0:0,$glowSpace:"oklch"}))`
  --period-plan-accent: ${({$color:t})=>t};
  width: ${({$size:t})=>t==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:t})=>t==="l"?510:250}px;
  padding: ${a.x8};
  color: ${T};
  font-variant-numeric: tabular-nums;

  & button${re} {
    background: var(--period-plan-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
  }
`,Ye=l.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${a.x4};
`,Je=l.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,Ke=l.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,Qe=l(I)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${a.x2} calc(${a.x4} + ${a.x1});
  border-radius: 999px;
  background-color: ${me};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ze=l.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${a.x3};
  min-height: 17px;
  margin-top: ${a.x1};
  color: ${C};

  &::before {
    content: '';
    width: 16px;
    height: 1px;
    background: repeating-linear-gradient(
      to right,
      ${T} 0 4px,
      transparent 4px 7px
    );
  }
`,et=l(I)`
  color: ${T};
`,we=l.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:t})=>t==="l"?Z`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${a.x2};
        `:Z`
          flex: 1;
        `}
`,$e=l.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${a.x8};
  margin-top: ${a.x4};
`,ve=l.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${a.x2};
  padding-top: ${a.x2};
`,ye=l.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${a.x3};

  > ${re} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${a.x4};
  }
`,tt=l.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${a.x4};
`,Pe=l.div`
  flex: none;
  margin-top: calc(${a.x4} + ${a.x1});
`,at=l.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${a.x1} ${a.x4};
  color: ${C};
  overflow-wrap: anywhere;
`,nt=l.button`
  ${Z(Ve)}
  padding: 0;
  border: 0;
  background: none;
  color: ${fe};
  cursor: pointer;
`,rt=l.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:t})=>t?T:C};
`,ot=l(ne)`
  color: ${C};
`,q=l(I)`
  color: ${({$tone:t="neutral"})=>be[t]};
`,xe=l.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,it=l.table`
  flex: none;
  width: 100%;
  border-collapse: collapse;
  margin-top: ${a.x2};

  th,
  td {
    padding: 0 ${a.x3};
    text-align: left;
  }

  thead th {
    height: 33px;
    color: ${C};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  tbody tr:hover {
    background-color: ${me};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,lt=l(ne)`
  color: ${({$tone:t})=>t?be[t]:T};
`,Bt=["s","m","l"],st={labels:!1},dt=l.div`
  display: flex;
  align-items: center;
  height: ${a.x16};
  padding-inline: ${a.x3};
`;function ee({size:t="s",data:i,selectedPeriodId:n}){const r=e.jsx(we,{$size:t,children:e.jsx(Ie,{"data-chart-placeholder":"plot",width:"100%",height:"100%"})}),c=e.jsx(k,{width:t==="s"?"46%":"72%",height:t==="l"?a.x24:a.x16}),f=!i||Number.isFinite(i.targetPerPeriod);let o=5;if(t==="l"&&i){const m=ge(i.periods,i.currentPeriodId),d=je(i.periods,m,n);L(i.periods[d])===void 0?o=3:i.targetPerPeriod===0&&(o=4)}return e.jsxs(e.Fragment,{children:[t==="s"&&e.jsxs(e.Fragment,{children:[f&&e.jsx(k,{"data-chart-placeholder":"plan-legend",width:"44%",height:a.x8}),r,e.jsx(ye,{"data-chart-placeholder":"summary",children:c})]}),t==="m"&&e.jsxs($e,{children:[r,e.jsx(ve,{"data-chart-placeholder":"summary",children:c})]}),t==="l"&&e.jsxs(e.Fragment,{children:[e.jsx(Pe,{"data-chart-placeholder":"summary",children:e.jsx(k,{width:"36%",height:a.x24})}),r,e.jsx("div",{"data-chart-placeholder":"details",children:Array.from({length:o},(m,d)=>e.jsx(dt,{children:e.jsx(k,{width:d===0?"54%":"74%",height:a.x6})},d))})]})]})}try{ee.displayName="PeriodPlanCardSkeleton",ee.__docgenInfo={description:"",displayName:"PeriodPlanCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},selectedPeriodId:{defaultValue:null,description:"",name:"selectedPeriodId",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}}}}}catch{}const te=6,ct=[{key:"actual",label:"Факт",futureLabel:"План",color:fe}],ut={positive:De,negative:qe};function Ce(t,i,n){return t&&H(t,n)===H(0,n)?"neutral":Fe(t,i)??"neutral"}function ht(t,i,n){const r=Math.max(0,Math.min(t-te,i));return Math.max(Math.min(r,n),n-te+1)}function xt({label:t,actual:i,target:n,deviation:r,completion:c,tone:f,unit:o,valueDigits:m}){const d=[{name:"Факт",value:i==null?"ещё нет":F(Q(i,m),o)},{name:"План",value:F(Q(n,m),o)}];return r!=null&&d.push({name:"Отклонение",value:F(H(r,m),pe(o)),tone:f}),c!=null&&d.push({name:"Исполнение",value:`${c}%`}),e.jsxs(it,{"aria-label":"Исполнение плана",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:e.jsx(he,{as:"span",bold:!0,children:t})}),e.jsx("th",{scope:"col",children:e.jsx(he,{as:"span",bold:!0,children:"Значение"})})]})}),e.jsx("tbody",{children:d.map(({name:g,value:w,tone:$})=>e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:e.jsx(ne,{as:"span",children:g})}),e.jsx("td",{children:e.jsx(lt,{forwardedAs:"span",$tone:$,children:w})})]},g))})]})}const ae=D.forwardRef((t,i)=>{const{size:n="s",className:r,action:c,accent:f="blue",data:o,better:m,headerSelect:d,periodLabel:g,valueDigits:w}=t,$=Le(t),s=o==null?void 0:o.title,h=o?ge(o.periods,o.currentPeriodId):-1,S=L(o==null?void 0:o.periods[h]),N=!$&&o&&S!=null?S-o.targetPerPeriod:void 0,p=Ce(N,m,w),R=p==="neutral"?ke[f]:ut[p];return e.jsxs(Oe,{ref:i,className:r,$size:n,$color:R,$hasAction:!!c,"aria-label":s,children:[e.jsxs(Ye,{children:[s!==void 0&&e.jsx(Je,{children:e.jsx(Re,{variant:"BodyM",bold:!0,lines:2,role:"heading","aria-level":4,tooltipText:s,children:P(s)})}),s===void 0&&t.loadState==="loading"&&e.jsx(k,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:a.x10}),(d||g)&&e.jsx(Ke,{children:d?e.jsx(Ne,{...d}):e.jsx(Qe,{forwardedAs:"span",children:g})})]}),$?e.jsx(Te,{loadState:t.loadState,onRetry:t.onRetry,children:e.jsx(ee,{...t,size:n})}):e.jsx(pt,{...t,currentIndex:h,size:n})]})});ae.displayName="PeriodPlanCard";function pt({data:t,better:i,currentIndex:n,size:r="s",headerSelect:c,action:f,valueDigits:o,appearance:{labels:m=st.labels}={},tooltip:d,selectedPeriodId:g,onSelectedPeriodChange:w}){const{title:$,targetPerPeriod:s,periods:h}=t,S=c==null?void 0:c.value,N=g!==void 0,[p,R]=D.useState(),W=(p==null?void 0:p.scope)===S?p==null?void 0:p.id:void 0,G=W!==void 0&&h.some(({id:x})=>x===W);D.useEffect(()=>{p&&!G&&R(void 0)},[p,G]);const oe=N?g:G?W:void 0,ie=je(h,n,oe),u=h[ie],v=h[n],y=r==="s",z=r==="l",A=y?ht(h.length,n,ie):0,le=D.useMemo(()=>(y?h.slice(A,A+te):h).map((b,_e)=>{const ce=L(b),ue=n>=0&&A+_e>n&&ce==null;return{id:b.id,label:b.label,fullLabel:b.fullLabel??b.label,isFuture:ue,values:{actual:ue?s:ce}}}),[y,n,h,A,s]),U=x=>{x!==oe&&(N||R({scope:S,id:x}),w==null||w(x))},se=P((u==null?void 0:u.fullLabel)??(u==null?void 0:u.label)??""),_=P(t.unit),V=x=>Q(x,o),j=L(u),E=j==null?void 0:j-s,M=E==null?void 0:P(`${F(H(E,o),pe(_))} к плану`),X=j!=null&&s!==0?Math.round(j/s*100):void 0,O=Ce(E,i,o),Se=V(j??s),Ae=z?ze:Ue,Y=e.jsxs(at,{children:[e.jsx(I,{as:"span",children:se}),v&&v.id!==(u==null?void 0:u.id)&&e.jsx(nt,{type:"button",onClick:()=>U(v.id),children:P(z?"к текущему периоду":"к текущему")})]}),J=e.jsxs(rt,{$hasActual:j!=null,children:[e.jsx(Ae,{as:"span",bold:!1,children:Se}),e.jsx(ot,{forwardedAs:"span",children:j==null?`${_}, план`:_})]}),de=j==null?e.jsx(q,{forwardedAs:"span",children:"факта ещё нет"}):X!=null&&e.jsx(q,{forwardedAs:"span",medium:!0,$tone:O,children:P(`${X}% плана`)}),B=f&&e.jsx(re,{"aria-label":f.label,contentLeft:e.jsx(Xe,{size:"xs","aria-hidden":"true"}),onClick:()=>f.onClick(),pin:"circle-circle",size:"xs",square:!0,type:"button",view:"accent"}),K=e.jsx(we,{$size:r,children:e.jsx(Be,{ariaLabel:$,data:le,series:ct,height:"100%",currentId:v==null?void 0:v.id,selectedId:(u==null?void 0:u.id)??null,onSelect:U,onBoundaryNavigate:y?x=>{const b=h[A+(x<0?-1:le.length)];b&&U(b.id)}:void 0,reference:{value:s,label:y?void 0:"План"},barRadius:8,barWidth:"64%",maxBarSize:32,minPointSize:4,mutedColor:He,selectedGlow:.35,mutedOpacity:.28,showValueLabels:m,showGrid:!1,showYAxis:!1,tooltip:d,formatValue:V,formatTooltipValue:x=>F(V(x),_)})});return e.jsxs(e.Fragment,{children:[y&&e.jsxs(e.Fragment,{children:[Number.isFinite(s)&&e.jsx(Ze,{children:e.jsxs(I,{as:"span",children:["План ",e.jsx(et,{forwardedAs:"span",bold:!0,children:V(s)})]})}),K,e.jsxs(ye,{children:[J,B,e.jsxs(tt,{children:[Y,M&&s===0?e.jsx(q,{forwardedAs:"span",medium:!0,$tone:O,children:M}):de]})]})]}),z&&e.jsxs(e.Fragment,{children:[e.jsxs(Pe,{children:[Y,J]}),K,e.jsx(xt,{label:se,actual:j,target:s,deviation:E,completion:X,tone:O,unit:_,valueDigits:o}),B&&e.jsx(xe,{children:B})]}),r==="m"&&e.jsxs($e,{children:[K,e.jsxs(ve,{children:[Y,J,e.jsxs("div",{children:[de,M&&e.jsx(q,{children:M})]}),B&&e.jsx(xe,{children:B})]})]})]})}try{ae.displayName="PeriodPlanCard",ae.__docgenInfo={description:"Карточка показателя со столбчатым графиком факта и линией плана.",displayName:"PeriodPlanCard",props:{}}}catch{}export{ae as P,st as i,Bt as p};
