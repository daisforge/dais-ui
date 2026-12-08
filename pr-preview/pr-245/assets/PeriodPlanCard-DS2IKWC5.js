import{b as e,r as q}from"./react-UEdzNlUe.js";import{B as $e}from"./BarChart-CO8cZdkg.js";import{c as ye}from"./chartColors-CIuw3P3n.js";import{e as v,a as H,g as Se,w as S,d as Ce,f as Q}from"./chartUtils-CRArHKaZ.js";import{b as y,a as Ae,i as _e,C as Be}from"./chartCardState-6MC6HqQ0.js";import{C as Fe}from"./chartPeriodSelect-CUCO9xUF.js";import{a as Ie}from"./Typography-Dz2Du1kX.js";import{s as r}from"./constants-l3qHCBZY.js";import{F as B,dd as Pe,E as V,dp as pe,dT as Le,C as Te,A as Re,dD as Me,dF as qe,dV as He}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{C as We}from"./chartPresentation-JMqdQqBd.js";import{q as t,A as Z}from"./styled-components-BPgNlLKU.js";import{t as Ge,T as A,l as ie,g as ze,f as Ue,k as me}from"./@salutejs/sdds-finai-DcpuUoX7.js";import{p as Xe}from"./@salutejs/plasma-icons-gMxe_GlC.js";function _(a){return(a==null?void 0:a.actual)!=null&&Number.isFinite(a.actual)?a.actual:void 0}function xe(a,o){const i=a.findIndex(n=>n.id===o);if(i>=0)return i;for(let n=a.length-1;n>=0;n-=1)if(_(a[n])!=null)return n;return-1}function fe(a,o,i){const n=a.findIndex(({id:u})=>u===i);return n<0?Math.max(0,o):n}const ke={positive:Re,negative:Te,neutral:V},ne=t(Ge)`
  flex: none;
`,Oe=t(We).attrs(({$hasAction:a})=>({$cardAccent:"var(--period-plan-accent)",$glow:a?void 0:0,$glowSpace:"oklch"}))`
  --period-plan-accent: ${({$color:a})=>a};
  width: ${({$size:a})=>a==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:a})=>a==="l"?510:250}px;
  padding: ${r.x8};
  color: ${B};
  font-variant-numeric: tabular-nums;

  & button${ne} {
    background: var(--period-plan-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
  }
`,Ye=t.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${r.x4};
`,Je=t.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,Ke=t.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,Qe=t(A)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${r.x2} calc(${r.x4} + ${r.x1});
  border-radius: 999px;
  background-color: ${Pe};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ze=t.div`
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
      ${B} 0 4px,
      transparent 4px 7px
    );
  }
`,ea=t(A)`
  color: ${B};
`,Ne=t.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:a})=>a==="l"?Z`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${r.x2};
        `:Z`
          flex: 1;
        `}
`,be=t.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${r.x8};
  margin-top: ${r.x4};
`,ge=t.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${r.x2};
  padding-top: ${r.x2};
`,we=t.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${r.x3};

  > ${ne} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${r.x4};
  }
`,aa=t.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${r.x4};
`,ve=t.div`
  flex: none;
  margin-top: calc(${r.x4} + ${r.x1});
`,ra=t.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${r.x1} ${r.x4};
  color: ${V};
  overflow-wrap: anywhere;
`,ia=t.button`
  ${Z(Le)}
  padding: 0;
  border: 0;
  background: none;
  color: ${pe};
  cursor: pointer;
`,na=t.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:a})=>a?B:V};
`,sa=t(ie)`
  color: ${V};
`,M=t(A)`
  color: ${({$tone:a="neutral"})=>ke[a]};
`,he=t.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,oa=t.table`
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
    background-color: ${Pe};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,ta=t(ie)`
  color: ${({$tone:a})=>a?ke[a]:B};
`,$a=["s","m","l"],da={labels:!1},la=t.div`
  display: flex;
  align-items: center;
  height: ${r.x16};
  padding-inline: ${r.x3};
`;function ee({size:a="s",data:o,selectedPeriodId:i}){const n=e.jsxDEV(Ne,{$size:a,children:e.jsxDEV(Ae,{"data-chart-placeholder":"plot",width:"100%",height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:26,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:25,columnNumber:5},this),u=e.jsxDEV(y,{width:a==="s"?"46%":"72%",height:a==="l"?r.x24:r.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:34,columnNumber:5},this),p=!o||Number.isFinite(o.targetPerPeriod);let s=5;if(a==="l"&&o){const P=xe(o.periods,o.currentPeriodId),l=fe(o.periods,P,i);_(o.periods[l])===void 0?s=3:o.targetPerPeriod===0&&(s=4)}return e.jsxDEV(e.Fragment,{children:[a==="s"&&e.jsxDEV(e.Fragment,{children:[p&&e.jsxDEV(y,{"data-chart-placeholder":"plan-legend",width:"44%",height:r.x8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:58,columnNumber:13},this),n,e.jsxDEV(we,{"data-chart-placeholder":"summary",children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:65,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:56,columnNumber:9},this),a==="m"&&e.jsxDEV(be,{children:[n,e.jsxDEV(ge,{"data-chart-placeholder":"summary",children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:73,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:71,columnNumber:9},this),a==="l"&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(ve,{"data-chart-placeholder":"summary",children:e.jsxDEV(y,{width:"36%",height:r.x24},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:81,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:80,columnNumber:11},this),n,e.jsxDEV("div",{"data-chart-placeholder":"details",children:Array.from({length:s},(P,l)=>e.jsxDEV(la,{children:e.jsxDEV(y,{width:l===0?"54%":"74%",height:r.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:87,columnNumber:17},this)},l,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:86,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:84,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:79,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:54,columnNumber:5},this)}try{ee.displayName="PeriodPlanCardSkeleton",ee.__docgenInfo={description:"",displayName:"PeriodPlanCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},selectedPeriodId:{defaultValue:null,description:"",name:"selectedPeriodId",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}}}}}catch{}const ae=6,ua=[{key:"actual",label:"Факт",futureLabel:"План",color:pe}],ca={positive:qe,negative:Me};function Ve(a,o,i){return a&&H(a,i)===H(0,i)?"neutral":Se(a,o)??"neutral"}function ma(a,o,i){const n=Math.max(0,Math.min(a-ae,o));return Math.max(Math.min(n,i),i-ae+1)}function ha({label:a,actual:o,target:i,deviation:n,completion:u,tone:p,unit:s,valueDigits:P}){const l=[{name:"Факт",value:o==null?"ещё нет":S(Q(o,P),s)},{name:"План",value:S(Q(i,P),s)}];return n!=null&&l.push({name:"Отклонение",value:S(H(n,P),Ce(s)),tone:p}),u!=null&&l.push({name:"Исполнение",value:`${u}%`}),e.jsxDEV(oa,{"aria-label":"Исполнение плана",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"col",children:e.jsxDEV(me,{as:"span",bold:!0,children:a},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:115,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:114,columnNumber:11},this),e.jsxDEV("th",{scope:"col",children:e.jsxDEV(me,{as:"span",bold:!0,children:"Значение"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:120,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:119,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:113,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:112,columnNumber:7},this),e.jsxDEV("tbody",{children:l.map(({name:x,value:N,tone:b})=>e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"row",children:e.jsxDEV(ie,{as:"span",children:x},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:130,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:129,columnNumber:13},this),e.jsxDEV("td",{children:e.jsxDEV(ta,{forwardedAs:"span",$tone:b,children:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:133,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:132,columnNumber:13},this)]},x,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:128,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:126,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:111,columnNumber:5},this)}const re=q.forwardRef((a,o)=>{const{size:i="s",className:n,action:u,accent:p="blue",data:s,better:P,headerSelect:l,periodLabel:x,valueDigits:N}=a,b=_e(a),d=s==null?void 0:s.title,m=s?xe(s.periods,s.currentPeriodId):-1,E=_(s==null?void 0:s.periods[m]),F=!b&&s&&E!=null?E-s.targetPerPeriod:void 0,C=Ve(F,P,N),I=C==="neutral"?ye[p]:ca[C];return e.jsxDEV(Oe,{ref:o,className:n,$size:i,$color:I,$hasAction:!!u,"aria-label":d,children:[e.jsxDEV(Ye,{children:[d!==void 0&&e.jsxDEV(Je,{children:e.jsxDEV(Ie,{variant:"BodyM",bold:!0,lines:2,role:"heading","aria-level":4,tooltipText:d,children:v(d)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:186,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:185,columnNumber:13},void 0),d===void 0&&a.loadState==="loading"&&e.jsxDEV(y,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:r.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:199,columnNumber:13},void 0),(l||x)&&e.jsxDEV(Ke,{children:l?e.jsxDEV(Fe,{...l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:209,columnNumber:17},void 0):e.jsxDEV(Qe,{forwardedAs:"span",children:x},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:211,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:207,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:183,columnNumber:9},void 0),b?e.jsxDEV(Be,{loadState:a.loadState,onRetry:a.onRetry,children:e.jsxDEV(ee,{...a,size:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:220,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:219,columnNumber:11},void 0):e.jsxDEV(Ca,{...a,currentIndex:m,size:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:223,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:175,columnNumber:7},void 0)});re.displayName="PeriodPlanCard";function Ca({data:a,better:o,currentIndex:i,size:n="s",headerSelect:u,action:p,valueDigits:s,appearance:{labels:P=da.labels}={},tooltip:l,selectedPeriodId:x,onSelectedPeriodChange:N}){const{title:b,targetPerPeriod:d,periods:m}=a,E=u==null?void 0:u.value,F=x!==void 0,[C,I]=q.useState(),W=(C==null?void 0:C.scope)===E?C==null?void 0:C.id:void 0,G=W!==void 0&&m.some(({id:h})=>h===W);q.useEffect(()=>{C&&!G&&I(void 0)},[C,G]);const se=F?x:G?W:void 0,oe=fe(m,i,se),c=m[oe],g=m[i],w=n==="s",z=n==="l",D=w?ma(m.length,i,oe):0,te=q.useMemo(()=>(w?m.slice(D,D+ae):m).map((k,je)=>{const ue=_(k),ce=i>=0&&D+je>i&&ue==null;return{id:k.id,label:k.label,fullLabel:k.fullLabel??k.label,isFuture:ce,values:{actual:ce?d:ue}}}),[w,i,m,D,d]),U=h=>{h!==se&&(F||I({scope:E,id:h}),N==null||N(h))},de=v((c==null?void 0:c.fullLabel)??(c==null?void 0:c.label)??""),j=v(a.unit),L=h=>Q(h,s),f=_(c),T=f==null?void 0:f-d,R=T==null?void 0:v(`${S(H(T,s),Ce(j))} к плану`),X=f!=null&&d!==0?Math.round(f/d*100):void 0,O=Ve(T,o,s),Ee=L(f??d),De=z?ze:Ue,Y=e.jsxDEV(ra,{children:[e.jsxDEV(A,{as:"span",children:de},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:324,columnNumber:7},this),g&&g.id!==(c==null?void 0:c.id)&&e.jsxDEV(ia,{type:"button",onClick:()=>U(g.id),children:v(z?"к текущему периоду":"к текущему")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:326,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:323,columnNumber:5},this),J=e.jsxDEV(na,{$hasActual:f!=null,children:[e.jsxDEV(De,{as:"span",bold:!1,children:Ee},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:339,columnNumber:7},this),e.jsxDEV(sa,{forwardedAs:"span",children:f==null?`${j}, план`:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:342,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:338,columnNumber:5},this),le=f==null?e.jsxDEV(M,{forwardedAs:"span",children:"факта ещё нет"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:349,columnNumber:7},this):X!=null&&e.jsxDEV(M,{forwardedAs:"span",medium:!0,$tone:O,children:v(`${X}% плана`)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:352,columnNumber:9},this),$=p&&e.jsxDEV(ne,{"aria-label":p.label,contentLeft:e.jsxDEV(Xe,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:360,columnNumber:20},this),onClick:()=>p.onClick(),pin:"circle-circle",size:"xs",square:!0,type:"button",view:"accent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:358,columnNumber:5},this),K=e.jsxDEV(Ne,{$size:n,children:e.jsxDEV($e,{ariaLabel:b,data:te,series:ua,height:"100%",currentId:g==null?void 0:g.id,selectedId:(c==null?void 0:c.id)??null,onSelect:U,onBoundaryNavigate:w?h=>{const k=m[D+(h<0?-1:te.length)];k&&U(k.id)}:void 0,reference:{value:d,label:w?void 0:"План"},barRadius:8,barWidth:"64%",maxBarSize:32,minPointSize:4,mutedColor:He,selectedGlow:.35,mutedOpacity:.28,showValueLabels:P,showGrid:!1,showYAxis:!1,tooltip:l,formatValue:L,formatTooltipValue:h=>S(L(h),j)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:371,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:370,columnNumber:5},this);return e.jsxDEV(e.Fragment,{children:[w&&e.jsxDEV(e.Fragment,{children:[Number.isFinite(d)&&e.jsxDEV(Ze,{children:e.jsxDEV(A,{as:"span",children:["План ",e.jsxDEV(ea,{forwardedAs:"span",bold:!0,children:L(d)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:417,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:415,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:414,columnNumber:13},this),K,e.jsxDEV(we,{children:[J,$,e.jsxDEV(aa,{children:[Y,R&&d===0?e.jsxDEV(M,{forwardedAs:"span",medium:!0,$tone:O,children:R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:430,columnNumber:17},this):le]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:427,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:424,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:412,columnNumber:9},this),z&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(ve,{children:[Y,J]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:442,columnNumber:11},this),K,e.jsxDEV(ha,{label:de,actual:f,target:d,deviation:T,completion:X,tone:O,unit:j,valueDigits:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:447,columnNumber:11},this),$&&e.jsxDEV(he,{children:$},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:458,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:441,columnNumber:9},this),n==="m"&&e.jsxDEV(be,{children:[K,e.jsxDEV(ge,{children:[Y,J,e.jsxDEV("div",{children:[le,R&&e.jsxDEV(M,{children:R},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:471,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:468,columnNumber:13},this),$&&e.jsxDEV(he,{children:$},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:475,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:465,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:463,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:410,columnNumber:5},this)}try{re.displayName="PeriodPlanCard",re.__docgenInfo={description:"Карточка показателя со столбчатым графиком факта и линией плана.",displayName:"PeriodPlanCard",props:{}}}catch{}export{re as P,da as i,$a as p};
