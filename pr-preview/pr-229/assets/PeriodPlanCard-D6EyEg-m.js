import{b as e,r as M}from"./react-UEdzNlUe.js";import{B as Ie}from"./BarChart-wLcfsvKo.js";import{b as A,a as Be,i as Fe,C as Le}from"./chartCardState-CHtmOade.js";import{C as Re}from"./chartPeriodSelect-DCxKNPQ-.js";import{e as D,w as _,d as xe,c as q,b as Z}from"./chartUtils-DSf3bq4H.js";import{a as Te}from"./Typography-DrFrIBqH.js";import{s as i}from"./constants-21JrdrBx.js";import{F as B,dd as fe,E as j,dh as ke,dy as Me,C as qe,A as He,dn as We}from"./@sddsjs/sdds_finai-DP4jjeRt.js";import{c as Ge}from"./chartColors-B3g9mDlh.js";import{C as Ue}from"./chartPresentation-BuuHZSek.js";import{A as H,q as s}from"./styled-components-CxzYahXk.js";import{t as Xe,T as I,l as ie,g as ze,f as Oe,k as Pe}from"./@salutejs/sdds-finai-CNBf-rgQ.js";import{p as Ye}from"./@salutejs/plasma-icons-B7bnhNbY.js";function W(a){return(a==null?void 0:a.actual)!=null&&Number.isFinite(a.actual)?a.actual:void 0}function Ne(a,r){const o=a.findIndex(n=>n.id===r);if(o>=0)return o;for(let n=a.length-1;n>=0;n-=1)if(W(a[n])!=null)return n;return-1}function be(a,r,o){const n=a.findIndex(({id:t})=>t===o);return n<0?Math.max(0,r):n}const ge={positive:He,negative:qe,neutral:j},ne=s(Xe)`
  flex: none;
`,Je=s(Ue).attrs(({$glow:a,$hasAction:r})=>({$cardAccent:"var(--period-plan-accent)",$glow:a??(r?void 0:0),$glowSpace:"oklch"}))`
  --period-plan-accent: ${({$accent:a="blue"})=>Ge[a]};
  width: ${({$size:a})=>a==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:a})=>a==="l"?510:250}px;
  padding: ${i.x8};
  color: ${B};
  font-variant-numeric: tabular-nums;

  ${({$accent:a})=>a!==void 0&&H`
      & button${ne} {
        background: var(--period-plan-accent);
        box-shadow: 0 2px 12px
          color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
      }
    `}
`,Ke=s.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${i.x4};
`,Qe=s.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,Ze=s.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,ea=s(I)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${i.x2} calc(${i.x4} + ${i.x1});
  border-radius: 999px;
  background-color: ${fe};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,aa=s.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${i.x3};
  min-height: 17px;
  margin-top: ${i.x1};
  color: ${j};

  &::before {
    content: '';
    width: 16px;
    height: 1px;
    background: repeating-linear-gradient(
      to right,
      ${B} 0 4px,
      transparent 4px 7px
    );
  }
`,ra=s(I)`
  color: ${B};
`,we=s.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:a})=>a==="l"?H`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${i.x2};
        `:H`
          flex: 1;
        `}
`,ve=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${i.x8};
  margin-top: ${i.x4};
`,Ee=s.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${i.x2};
  padding-top: ${i.x2};
`,Ve=s.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${i.x3};

  > ${ne} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${i.x4};
  }
`,ia=s.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${i.x4};
`,De=s.div`
  flex: none;
  margin-top: calc(${i.x4} + ${i.x1});
`,na=s.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${i.x1} ${i.x4};
  color: ${j};
  overflow-wrap: anywhere;
`,sa=s.button`
  ${H(Me)}
  padding: 0;
  border: 0;
  background: none;
  color: ${ke};
  cursor: pointer;
`,oa=s.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:a})=>a?B:j};
`,ta=s(ie)`
  color: ${j};
`,R=s(I)`
  color: ${({$tone:a="neutral"})=>ge[a]};
`,pe=s.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,da=s.table`
  flex: none;
  width: 100%;
  border-collapse: collapse;
  margin-top: ${i.x2};

  th,
  td {
    padding: 0 ${i.x3};
    text-align: left;
  }

  thead th {
    height: 33px;
    color: ${j};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  tbody tr:hover {
    background-color: ${fe};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,la=s(ie)`
  color: ${({$tone:a})=>a?ge[a]:B};
`,ya=["s","m","l"],T={bandFill:64,radius:8,muted:.28,labels:!1},ua=s.div`
  display: flex;
  align-items: center;
  height: ${i.x16};
  padding-inline: ${i.x3};
`;function ee({size:a="s",data:r,selectedPeriodId:o}){const n=e.jsxDEV(we,{$size:a,children:e.jsxDEV(Be,{"data-chart-placeholder":"plot",width:"100%",height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:26,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:25,columnNumber:5},this),t=e.jsxDEV(A,{width:a==="s"?"46%":"72%",height:a==="l"?i.x24:i.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:34,columnNumber:5},this),k=!r||Number.isFinite(r.targetPerPeriod);let c=5;if(a==="l"&&r){const h=Ne(r.periods,r.currentPeriodId),d=be(r.periods,h,o);W(r.periods[d])===void 0?c=3:r.targetPerPeriod===0&&(c=4)}return e.jsxDEV(e.Fragment,{children:[a==="s"&&e.jsxDEV(e.Fragment,{children:[k&&e.jsxDEV(A,{"data-chart-placeholder":"plan-legend",width:"44%",height:i.x8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:58,columnNumber:13},this),n,e.jsxDEV(Ve,{"data-chart-placeholder":"summary",children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:65,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:56,columnNumber:9},this),a==="m"&&e.jsxDEV(ve,{children:[n,e.jsxDEV(Ee,{"data-chart-placeholder":"summary",children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:73,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:71,columnNumber:9},this),a==="l"&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(De,{"data-chart-placeholder":"summary",children:e.jsxDEV(A,{width:"36%",height:i.x24},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:81,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:80,columnNumber:11},this),n,e.jsxDEV("div",{"data-chart-placeholder":"details",children:Array.from({length:c},(h,d)=>e.jsxDEV(ua,{children:e.jsxDEV(A,{width:d===0?"54%":"74%",height:i.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:87,columnNumber:17},this)},d,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:86,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:84,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:79,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:54,columnNumber:5},this)}try{ee.displayName="PeriodPlanCardSkeleton",ee.__docgenInfo={description:"",displayName:"PeriodPlanCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},selectedPeriodId:{defaultValue:null,description:"",name:"selectedPeriodId",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}}}}}catch{}const ae=6,ca=[{key:"actual",label:"Факт",futureLabel:"План",color:ke}];function ma(a,r){return!a||!r?"neutral":a>0===(r==="up")?"positive":"negative"}function ha(a,r,o){const n=Math.max(0,Math.min(a-ae,r));return Math.max(Math.min(n,o),o-ae+1)}function Ca({label:a,actual:r,target:o,deviation:n,completion:t,tone:k,unit:c,valueDigits:h}){const d=[{name:"Факт",value:r==null?"ещё нет":_(Z(r,h),c)},{name:"План",value:_(Z(o,h),c)}];return n!=null&&d.push({name:"Отклонение",value:_(q(n,h),xe(c)),tone:k}),t!=null&&d.push({name:"Исполнение",value:`${t}%`}),e.jsxDEV(da,{"aria-label":"Исполнение плана",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"col",children:e.jsxDEV(Pe,{as:"span",bold:!0,children:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:106,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:105,columnNumber:11},this),e.jsxDEV("th",{scope:"col",children:e.jsxDEV(Pe,{as:"span",bold:!0,children:"Значение"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:111,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:110,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:104,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:103,columnNumber:7},this),e.jsxDEV("tbody",{children:d.map(({name:P,value:N,tone:b})=>e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"row",children:e.jsxDEV(ie,{as:"span",children:P},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:121,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:120,columnNumber:13},this),e.jsxDEV("td",{children:e.jsxDEV(la,{forwardedAs:"span",$tone:b,children:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:124,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:123,columnNumber:13},this)]},P,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:119,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:117,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:102,columnNumber:5},this)}const re=M.forwardRef((a,r)=>{const{size:o="s",className:n,action:t,cardRadius:k,accent:c,cardGlow:h,data:d,headerSelect:P,periodLabel:N}=a,b=Fe(a),g=d==null?void 0:d.title;return e.jsxDEV(Je,{ref:r,className:n,$size:o,$radius:k,$accent:c,$glow:h,$hasAction:!!t,"aria-label":g,children:[e.jsxDEV(Ke,{children:[g!==void 0&&e.jsxDEV(Qe,{children:e.jsxDEV(Te,{variant:"BodyM",bold:!0,lines:2,role:"heading","aria-level":4,tooltipText:g,children:D(g)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:165,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:164,columnNumber:13},void 0),g===void 0&&a.loadState==="loading"&&e.jsxDEV(A,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:i.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:178,columnNumber:13},void 0),(P||N)&&e.jsxDEV(Ze,{children:P?e.jsxDEV(Re,{...P},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:188,columnNumber:17},void 0):e.jsxDEV(ea,{forwardedAs:"span",children:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:190,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:186,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:162,columnNumber:9},void 0),b?e.jsxDEV(Le,{loadState:a.loadState,onRetry:a.onRetry,children:e.jsxDEV(ee,{...a,size:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:199,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:198,columnNumber:11},void 0):e.jsxDEV(Pa,{...a,size:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:202,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:152,columnNumber:7},void 0)});re.displayName="PeriodPlanCard";function Pa({data:a,size:r="s",headerSelect:o,action:n,valueDigits:t,appearance:{bandFill:k=T.bandFill,radius:c=T.radius,muted:h=T.muted,labels:d=T.labels}={},tooltip:P,selectedPeriodId:N,onSelectedPeriodChange:b}){const{title:g,targetPerPeriod:m,currentPeriodId:je,periods:C,better:$e}=a,se=o==null?void 0:o.value,oe=N!==void 0,[x,te]=M.useState(),G=(x==null?void 0:x.scope)===se?x==null?void 0:x.id:void 0,U=G!==void 0&&C.some(({id:u})=>u===G);M.useEffect(()=>{x&&!U&&te(void 0)},[x,U]);const w=Ne(C,je),de=oe?N:U?G:void 0,le=be(C,w,de),l=C[le],v=C[w],E=r==="s",X=r==="l",$=E?ha(C.length,w,le):0,ue=M.useMemo(()=>(E?C.slice($,$+ae):C).map((f,_e)=>{const he=W(f),Ce=w>=0&&$+_e>w&&he==null;return{id:f.id,label:f.label,fullLabel:f.fullLabel??f.label,isFuture:Ce,values:{actual:Ce?m:he}}}),[E,w,C,$,m]),z=u=>{u!==de&&(oe||te({scope:se,id:u}),b==null||b(u))},ce=D((l==null?void 0:l.fullLabel)??(l==null?void 0:l.label)??""),y=D(a.unit),F=u=>Z(u,t),p=W(l),V=p==null?void 0:p-m,L=V==null?void 0:D(`${_(q(V,t),xe(y))} к плану`),O=p!=null&&m!==0?Math.round(p/m*100):void 0,ye=V==null||q(V,t)===q(0,t)?void 0:V,Y=ma(ye,$e),Se=F(p??m),Ae=X?ze:Oe,J=e.jsxDEV(na,{children:[e.jsxDEV(I,{as:"span",children:ce},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:308,columnNumber:7},this),v&&v.id!==(l==null?void 0:l.id)&&e.jsxDEV(sa,{type:"button",onClick:()=>z(v.id),children:D(X?"к текущему периоду":"к текущему")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:310,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:307,columnNumber:5},this),K=e.jsxDEV(oa,{$hasActual:p!=null,children:[e.jsxDEV(Ae,{as:"span",bold:!1,children:Se},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:323,columnNumber:7},this),e.jsxDEV(ta,{forwardedAs:"span",children:p==null?`${y}, план`:y},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:326,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:322,columnNumber:5},this),me=p==null?e.jsxDEV(R,{forwardedAs:"span",children:"факта ещё нет"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:333,columnNumber:7},this):O!=null&&e.jsxDEV(R,{forwardedAs:"span",medium:!0,$tone:Y,children:D(`${O}% плана`)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:336,columnNumber:9},this),S=n&&e.jsxDEV(ne,{"aria-label":n.label,contentLeft:e.jsxDEV(Ye,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:344,columnNumber:20},this),onClick:()=>n.onClick(),pin:"circle-circle",size:"xs",square:!0,type:"button",view:"accent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:342,columnNumber:5},this),Q=e.jsxDEV(we,{$size:r,children:e.jsxDEV(Ie,{ariaLabel:g,data:ue,series:ca,height:"100%",currentId:v==null?void 0:v.id,selectedId:(l==null?void 0:l.id)??null,onSelect:z,onBoundaryNavigate:E?u=>{const f=C[$+(u<0?-1:ue.length)];f&&z(f.id)}:void 0,reference:{value:m,label:E?void 0:"План"},barRadius:c,barWidth:`${k}%`,minPointSize:4,mutedColor:We,selectedGlow:.35,mutedOpacity:h,showValueLabels:d,showGrid:!1,showYAxis:!1,tooltip:P,formatValue:F,formatTooltipValue:u=>_(F(u),y)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:355,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:354,columnNumber:5},this);return e.jsxDEV(e.Fragment,{children:[E&&e.jsxDEV(e.Fragment,{children:[Number.isFinite(m)&&e.jsxDEV(aa,{children:e.jsxDEV(I,{as:"span",children:["План ",e.jsxDEV(ra,{forwardedAs:"span",bold:!0,children:F(m)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:400,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:398,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:397,columnNumber:13},this),Q,e.jsxDEV(Ve,{children:[K,S,e.jsxDEV(ia,{children:[J,L&&m===0?e.jsxDEV(R,{forwardedAs:"span",medium:!0,$tone:Y,children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:413,columnNumber:17},this):me]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:410,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:407,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:395,columnNumber:9},this),X&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(De,{children:[J,K]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:425,columnNumber:11},this),Q,e.jsxDEV(Ca,{label:ce,actual:p,target:m,deviation:V,completion:O,tone:Y,unit:y,valueDigits:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:430,columnNumber:11},this),S&&e.jsxDEV(pe,{children:S},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:441,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:424,columnNumber:9},this),r==="m"&&e.jsxDEV(ve,{children:[Q,e.jsxDEV(Ee,{children:[J,K,e.jsxDEV("div",{children:[me,L&&e.jsxDEV(R,{children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:454,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:451,columnNumber:13},this),S&&e.jsxDEV(pe,{children:S},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:458,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:448,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:446,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:393,columnNumber:5},this)}try{re.displayName="PeriodPlanCard",re.__docgenInfo={description:"Карточка показателя со столбчатым графиком факта и линией плана.",displayName:"PeriodPlanCard",props:{}}}catch{}export{re as P,T as i,ya as p};
