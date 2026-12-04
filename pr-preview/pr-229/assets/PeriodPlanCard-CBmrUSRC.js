import{b as e,r as L}from"./react-UEdzNlUe.js";import{B as Ae}from"./BarChart-B2mxooKe.js";import{b as y,a as _e,i as Ie,C as Be}from"./chartCardState-D_uhvw8t.js";import{C as Fe}from"./chartPeriodSelect-DrXciXpz.js";import{e as E,w as S,d as Pe,c as T,b as J}from"./chartUtils-DSf3bq4H.js";import{a as Le}from"./Typography-Cet-BQdv.js";import{s as r}from"./constants-Cmpxmn6w.js";import{F as _,dd as pe,E as V,dh as xe,dy as Te,C as Re,A as Me,dn as qe}from"./@sddsjs/sdds_finai-InENm507.js";import{c as He}from"./chartColors-GQhmEMJK.js";import{C as We}from"./chartPresentation-CMx3rqHi.js";import{A as R,q as s}from"./styled-components-CxzYahXk.js";import{t as Ge,T as A,l as ee,g as Ue,f as Xe,k as me}from"./@salutejs/sdds-finai-C1wcwZ11.js";import{p as ze}from"./@salutejs/plasma-icons-B7bnhNbY.js";function M(a){return(a==null?void 0:a.actual)!=null&&Number.isFinite(a.actual)?a.actual:void 0}function fe(a,i){const o=a.findIndex(n=>n.id===i);if(o>=0)return o;for(let n=a.length-1;n>=0;n-=1)if(M(a[n])!=null)return n;return-1}function ke(a,i,o){const n=a.findIndex(({id:t})=>t===o);return n<0?Math.max(0,i):n}const Ne={positive:Me,negative:Re,neutral:V},ae=s(Ge)`
  flex: none;
`,Oe=s(We).attrs(({$hasAction:a})=>({$cardAccent:"var(--period-plan-accent)",$glow:a?void 0:0,$glowSpace:"oklch"}))`
  --period-plan-accent: ${({$accent:a="blue"})=>He[a]};
  width: ${({$size:a})=>a==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:a})=>a==="l"?510:250}px;
  padding: ${r.x8};
  color: ${_};
  font-variant-numeric: tabular-nums;

  ${({$accent:a})=>a!==void 0&&R`
      & button${ae} {
        background: var(--period-plan-accent);
        box-shadow: 0 2px 12px
          color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
      }
    `}
`,Ye=s.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${r.x4};
`,Je=s.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,Ke=s.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,Qe=s(A)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${r.x2} calc(${r.x4} + ${r.x1});
  border-radius: 999px;
  background-color: ${pe};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ze=s.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${r.x3};
  min-height: 17px;
  margin-top: ${r.x1};
  color: ${V};

  &::before {
    content: '';
    width: 16px;
    height: 1px;
    background: repeating-linear-gradient(
      to right,
      ${_} 0 4px,
      transparent 4px 7px
    );
  }
`,ea=s(A)`
  color: ${_};
`,be=s.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:a})=>a==="l"?R`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${r.x2};
        `:R`
          flex: 1;
        `}
`,ge=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${r.x8};
  margin-top: ${r.x4};
`,we=s.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${r.x2};
  padding-top: ${r.x2};
`,ve=s.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${r.x3};

  > ${ae} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${r.x4};
  }
`,aa=s.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${r.x4};
`,Ee=s.div`
  flex: none;
  margin-top: calc(${r.x4} + ${r.x1});
`,ra=s.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${r.x1} ${r.x4};
  color: ${V};
  overflow-wrap: anywhere;
`,ia=s.button`
  ${R(Te)}
  padding: 0;
  border: 0;
  background: none;
  color: ${xe};
  cursor: pointer;
`,na=s.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:a})=>a?_:V};
`,sa=s(ee)`
  color: ${V};
`,F=s(A)`
  color: ${({$tone:a="neutral"})=>Ne[a]};
`,he=s.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,oa=s.table`
  flex: none;
  width: 100%;
  border-collapse: collapse;
  margin-top: ${r.x2};

  th,
  td {
    padding: 0 ${r.x3};
    text-align: left;
  }

  thead th {
    height: 33px;
    color: ${V};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  tbody tr:hover {
    background-color: ${pe};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,ta=s(ee)`
  color: ${({$tone:a})=>a?Ne[a]:_};
`,ja=["s","m","l"],Ce={bandFill:64,labels:!1},da=s.div`
  display: flex;
  align-items: center;
  height: ${r.x16};
  padding-inline: ${r.x3};
`;function K({size:a="s",data:i,selectedPeriodId:o}){const n=e.jsxDEV(be,{$size:a,children:e.jsxDEV(_e,{"data-chart-placeholder":"plot",width:"100%",height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:26,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:25,columnNumber:5},this),t=e.jsxDEV(y,{width:a==="s"?"46%":"72%",height:a==="l"?r.x24:r.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:34,columnNumber:5},this),N=!i||Number.isFinite(i.targetPerPeriod);let l=5;if(a==="l"&&i){const m=fe(i.periods,i.currentPeriodId),d=ke(i.periods,m,o);M(i.periods[d])===void 0?l=3:i.targetPerPeriod===0&&(l=4)}return e.jsxDEV(e.Fragment,{children:[a==="s"&&e.jsxDEV(e.Fragment,{children:[N&&e.jsxDEV(y,{"data-chart-placeholder":"plan-legend",width:"44%",height:r.x8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:58,columnNumber:13},this),n,e.jsxDEV(ve,{"data-chart-placeholder":"summary",children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:65,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:56,columnNumber:9},this),a==="m"&&e.jsxDEV(ge,{children:[n,e.jsxDEV(we,{"data-chart-placeholder":"summary",children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:73,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:71,columnNumber:9},this),a==="l"&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(Ee,{"data-chart-placeholder":"summary",children:e.jsxDEV(y,{width:"36%",height:r.x24},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:81,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:80,columnNumber:11},this),n,e.jsxDEV("div",{"data-chart-placeholder":"details",children:Array.from({length:l},(m,d)=>e.jsxDEV(da,{children:e.jsxDEV(y,{width:d===0?"54%":"74%",height:r.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:87,columnNumber:17},this)},d,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:86,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:84,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:79,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:54,columnNumber:5},this)}try{K.displayName="PeriodPlanCardSkeleton",K.__docgenInfo={description:"",displayName:"PeriodPlanCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},selectedPeriodId:{defaultValue:null,description:"",name:"selectedPeriodId",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}}}}}catch{}const Q=6,la=[{key:"actual",label:"Факт",futureLabel:"План",color:xe}];function ua(a,i){return!a||!i?"neutral":a>0===(i==="up")?"positive":"negative"}function ca(a,i,o){const n=Math.max(0,Math.min(a-Q,i));return Math.max(Math.min(n,o),o-Q+1)}function ma({label:a,actual:i,target:o,deviation:n,completion:t,tone:N,unit:l,valueDigits:m}){const d=[{name:"Факт",value:i==null?"ещё нет":S(J(i,m),l)},{name:"План",value:S(J(o,m),l)}];return n!=null&&d.push({name:"Отклонение",value:S(T(n,m),Pe(l)),tone:N}),t!=null&&d.push({name:"Исполнение",value:`${t}%`}),e.jsxDEV(oa,{"aria-label":"Исполнение плана",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"col",children:e.jsxDEV(me,{as:"span",bold:!0,children:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:106,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:105,columnNumber:11},this),e.jsxDEV("th",{scope:"col",children:e.jsxDEV(me,{as:"span",bold:!0,children:"Значение"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:111,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:110,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:104,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:103,columnNumber:7},this),e.jsxDEV("tbody",{children:d.map(({name:P,value:p,tone:u})=>e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"row",children:e.jsxDEV(ee,{as:"span",children:P},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:121,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:120,columnNumber:13},this),e.jsxDEV("td",{children:e.jsxDEV(ta,{forwardedAs:"span",$tone:u,children:p},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:124,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:123,columnNumber:13},this)]},P,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:119,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:117,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:102,columnNumber:5},this)}const Z=L.forwardRef((a,i)=>{const{size:o="s",className:n,action:t,accent:N,data:l,headerSelect:m,periodLabel:d}=a,P=Ie(a),p=l==null?void 0:l.title;return e.jsxDEV(Oe,{ref:i,className:n,$size:o,$accent:N,$hasAction:!!t,"aria-label":p,children:[e.jsxDEV(Ye,{children:[p!==void 0&&e.jsxDEV(Je,{children:e.jsxDEV(Le,{variant:"BodyM",bold:!0,lines:2,role:"heading","aria-level":4,tooltipText:p,children:E(p)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:161,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:160,columnNumber:13},void 0),p===void 0&&a.loadState==="loading"&&e.jsxDEV(y,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:r.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:174,columnNumber:13},void 0),(m||d)&&e.jsxDEV(Ke,{children:m?e.jsxDEV(Fe,{...m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:184,columnNumber:17},void 0):e.jsxDEV(Qe,{forwardedAs:"span",children:d},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:186,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:182,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:158,columnNumber:9},void 0),P?e.jsxDEV(Be,{loadState:a.loadState,onRetry:a.onRetry,children:e.jsxDEV(K,{...a,size:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:195,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:194,columnNumber:11},void 0):e.jsxDEV(ha,{...a,size:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:198,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:150,columnNumber:7},void 0)});Z.displayName="PeriodPlanCard";function ha({data:a,size:i="s",headerSelect:o,action:n,valueDigits:t,appearance:{bandFill:N=Ce.bandFill,labels:l=Ce.labels}={},tooltip:m,selectedPeriodId:d,onSelectedPeriodChange:P}){const{title:p,targetPerPeriod:u,currentPeriodId:Ve,periods:C,better:De}=a,re=o==null?void 0:o.value,ie=d!==void 0,[f,ne]=L.useState(),q=(f==null?void 0:f.scope)===re?f==null?void 0:f.id:void 0,H=q!==void 0&&C.some(({id:h})=>h===q);L.useEffect(()=>{f&&!H&&ne(void 0)},[f,H]);const b=fe(C,Ve),se=ie?d:H?q:void 0,oe=ke(C,b,se),c=C[oe],g=C[b],w=i==="s",W=i==="l",D=w?ca(C.length,b,oe):0,te=L.useMemo(()=>(w?C.slice(D,D+Q):C).map((k,Se)=>{const ue=M(k),ce=b>=0&&D+Se>b&&ue==null;return{id:k.id,label:k.label,fullLabel:k.fullLabel??k.label,isFuture:ce,values:{actual:ce?u:ue}}}),[w,b,C,D,u]),G=h=>{h!==se&&(ie||ne({scope:re,id:h}),P==null||P(h))},de=E((c==null?void 0:c.fullLabel)??(c==null?void 0:c.label)??""),j=E(a.unit),I=h=>J(h,t),x=M(c),v=x==null?void 0:x-u,B=v==null?void 0:E(`${S(T(v,t),Pe(j))} к плану`),U=x!=null&&u!==0?Math.round(x/u*100):void 0,je=v==null||T(v,t)===T(0,t)?void 0:v,X=ua(je,De),$e=I(x??u),ye=W?Ue:Xe,z=e.jsxDEV(ra,{children:[e.jsxDEV(A,{as:"span",children:de},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:302,columnNumber:7},this),g&&g.id!==(c==null?void 0:c.id)&&e.jsxDEV(ia,{type:"button",onClick:()=>G(g.id),children:E(W?"к текущему периоду":"к текущему")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:304,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:301,columnNumber:5},this),O=e.jsxDEV(na,{$hasActual:x!=null,children:[e.jsxDEV(ye,{as:"span",bold:!1,children:$e},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:317,columnNumber:7},this),e.jsxDEV(sa,{forwardedAs:"span",children:x==null?`${j}, план`:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:320,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:316,columnNumber:5},this),le=x==null?e.jsxDEV(F,{forwardedAs:"span",children:"факта ещё нет"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:327,columnNumber:7},this):U!=null&&e.jsxDEV(F,{forwardedAs:"span",medium:!0,$tone:X,children:E(`${U}% плана`)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:330,columnNumber:9},this),$=n&&e.jsxDEV(ae,{"aria-label":n.label,contentLeft:e.jsxDEV(ze,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:338,columnNumber:20},this),onClick:()=>n.onClick(),pin:"circle-circle",size:"xs",square:!0,type:"button",view:"accent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:336,columnNumber:5},this),Y=e.jsxDEV(be,{$size:i,children:e.jsxDEV(Ae,{ariaLabel:p,data:te,series:la,height:"100%",currentId:g==null?void 0:g.id,selectedId:(c==null?void 0:c.id)??null,onSelect:G,onBoundaryNavigate:w?h=>{const k=C[D+(h<0?-1:te.length)];k&&G(k.id)}:void 0,reference:{value:u,label:w?void 0:"План"},barRadius:8,barWidth:`${N}%`,minPointSize:4,mutedColor:qe,selectedGlow:.35,mutedOpacity:.28,showValueLabels:l,showGrid:!1,showYAxis:!1,tooltip:m,formatValue:I,formatTooltipValue:h=>S(I(h),j)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:349,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:348,columnNumber:5},this);return e.jsxDEV(e.Fragment,{children:[w&&e.jsxDEV(e.Fragment,{children:[Number.isFinite(u)&&e.jsxDEV(Ze,{children:e.jsxDEV(A,{as:"span",children:["План ",e.jsxDEV(ea,{forwardedAs:"span",bold:!0,children:I(u)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:394,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:392,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:391,columnNumber:13},this),Y,e.jsxDEV(ve,{children:[O,$,e.jsxDEV(aa,{children:[z,B&&u===0?e.jsxDEV(F,{forwardedAs:"span",medium:!0,$tone:X,children:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:407,columnNumber:17},this):le]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:404,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:401,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:389,columnNumber:9},this),W&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(Ee,{children:[z,O]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:419,columnNumber:11},this),Y,e.jsxDEV(ma,{label:de,actual:x,target:u,deviation:v,completion:U,tone:X,unit:j,valueDigits:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:424,columnNumber:11},this),$&&e.jsxDEV(he,{children:$},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:435,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:418,columnNumber:9},this),i==="m"&&e.jsxDEV(ge,{children:[Y,e.jsxDEV(we,{children:[z,O,e.jsxDEV("div",{children:[le,B&&e.jsxDEV(F,{children:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:448,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:445,columnNumber:13},this),$&&e.jsxDEV(he,{children:$},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:452,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:442,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:440,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:387,columnNumber:5},this)}try{Z.displayName="PeriodPlanCard",Z.__docgenInfo={description:"Карточка показателя со столбчатым графиком факта и линией плана.",displayName:"PeriodPlanCard",props:{}}}catch{}export{Z as P,Ce as i,ja as p};
