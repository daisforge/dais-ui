import{b as e,r as M}from"./react-UEdzNlUe.js";import{B as $e}from"./BarChart-BlSFxDWo.js";import{c as ye}from"./chartColors-CXVb3iud.js";import{b as $,a as Se,i as Ae,C as _e}from"./chartCardState-BbPcaZHU.js";import{C as Be}from"./chartPeriodSelect-Dz2LKgvx.js";import{e as w,c as q,w as y,d as Ce,b as K}from"./chartUtils-DSf3bq4H.js";import{a as Ie}from"./Typography-DrlNCYPs.js";import{s as i}from"./constants-Cn9HIX1x.js";import{F as _,dd as Pe,E as v,dh as pe,dJ as Fe,C as Le,A as Te,dE as Re,dl as Me,dY as qe}from"./@sddsjs/sdds_finai-Dje_i9XU.js";import{C as He}from"./chartPresentation-DXf7JrGu.js";import{q as t,A as Q}from"./styled-components-CxzYahXk.js";import{t as We,T as S,l as ae,g as Ge,f as ze,k as me}from"./@salutejs/sdds-finai-D9V7Q0dR.js";import{p as Ue}from"./@salutejs/plasma-icons-B7bnhNbY.js";function A(r){return(r==null?void 0:r.actual)!=null&&Number.isFinite(r.actual)?r.actual:void 0}function xe(r,a){const o=r.findIndex(n=>n.id===a);if(o>=0)return o;for(let n=r.length-1;n>=0;n-=1)if(A(r[n])!=null)return n;return-1}function fe(r,a,o){const n=r.findIndex(({id:u})=>u===o);return n<0?Math.max(0,a):n}const ke={positive:Te,negative:Le,neutral:v},ie=t(We)`
  flex: none;
`,Xe=t(He).attrs(({$hasAction:r})=>({$cardAccent:"var(--period-plan-accent)",$glow:r?void 0:0,$glowSpace:"oklch"}))`
  --period-plan-accent: ${({$color:r})=>r};
  width: ${({$size:r})=>r==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:r})=>r==="l"?510:250}px;
  padding: ${i.x8};
  color: ${_};
  font-variant-numeric: tabular-nums;

  & button${ie} {
    background: var(--period-plan-accent);
    box-shadow: 0 2px 12px
      color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
  }
`,Oe=t.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${i.x4};
`,Ye=t.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,Je=t.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,Ke=t(S)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${i.x2} calc(${i.x4} + ${i.x1});
  border-radius: 999px;
  background-color: ${Pe};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Qe=t.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${i.x3};
  min-height: 17px;
  margin-top: ${i.x1};
  color: ${v};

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
`,Ze=t(S)`
  color: ${_};
`,Ne=t.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:r})=>r==="l"?Q`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${i.x2};
        `:Q`
          flex: 1;
        `}
`,be=t.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${i.x8};
  margin-top: ${i.x4};
`,ge=t.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${i.x2};
  padding-top: ${i.x2};
`,we=t.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${i.x3};

  > ${ie} {
    grid-area: 1 / 2 / span 2;
    place-self: end;
    margin-inline-start: ${i.x4};
  }
`,er=t.div`
  display: flex;
  grid-area: 2 / 1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${i.x4};
`,ve=t.div`
  flex: none;
  margin-top: calc(${i.x4} + ${i.x1});
`,rr=t.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${i.x1} ${i.x4};
  color: ${v};
  overflow-wrap: anywhere;
`,ar=t.button`
  ${Q(Fe)}
  padding: 0;
  border: 0;
  background: none;
  color: ${pe};
  cursor: pointer;
`,ir=t.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:r})=>r?_:v};
`,nr=t(ae)`
  color: ${v};
`,R=t(S)`
  color: ${({$tone:r="neutral"})=>ke[r]};
`,he=t.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,sr=t.table`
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
    color: ${v};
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
`,or=t(ae)`
  color: ${({$tone:r})=>r?ke[r]:_};
`,jr=["s","m","l"],tr={labels:!1},dr=t.div`
  display: flex;
  align-items: center;
  height: ${i.x16};
  padding-inline: ${i.x3};
`;function Z({size:r="s",data:a,selectedPeriodId:o}){const n=e.jsxDEV(Ne,{$size:r,children:e.jsxDEV(Se,{"data-chart-placeholder":"plot",width:"100%",height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:26,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:25,columnNumber:5},this),u=e.jsxDEV($,{width:r==="s"?"46%":"72%",height:r==="l"?i.x24:i.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:34,columnNumber:5},this),P=!a||Number.isFinite(a.targetPerPeriod);let s=5;if(r==="l"&&a){const m=xe(a.periods,a.currentPeriodId),l=fe(a.periods,m,o);A(a.periods[l])===void 0?s=3:a.targetPerPeriod===0&&(s=4)}return e.jsxDEV(e.Fragment,{children:[r==="s"&&e.jsxDEV(e.Fragment,{children:[P&&e.jsxDEV($,{"data-chart-placeholder":"plan-legend",width:"44%",height:i.x8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:58,columnNumber:13},this),n,e.jsxDEV(we,{"data-chart-placeholder":"summary",children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:65,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:56,columnNumber:9},this),r==="m"&&e.jsxDEV(be,{children:[n,e.jsxDEV(ge,{"data-chart-placeholder":"summary",children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:73,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:71,columnNumber:9},this),r==="l"&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(ve,{"data-chart-placeholder":"summary",children:e.jsxDEV($,{width:"36%",height:i.x24},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:81,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:80,columnNumber:11},this),n,e.jsxDEV("div",{"data-chart-placeholder":"details",children:Array.from({length:s},(m,l)=>e.jsxDEV(dr,{children:e.jsxDEV($,{width:l===0?"54%":"74%",height:i.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:87,columnNumber:17},this)},l,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:86,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:84,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:79,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:54,columnNumber:5},this)}try{Z.displayName="PeriodPlanCardSkeleton",Z.__docgenInfo={description:"",displayName:"PeriodPlanCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},size:{defaultValue:{value:"s"},description:"",name:"size",required:!1,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},selectedPeriodId:{defaultValue:null,description:"",name:"selectedPeriodId",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}}}}}catch{}const ee=6,lr=[{key:"actual",label:"Факт",futureLabel:"План",color:pe}],ur={positive:Me,negative:Re};function Ee(r,a,o){return!r||!a||q(r,o)===q(0,o)?"neutral":r>0===(a==="up")?"positive":"negative"}function cr(r,a,o){const n=Math.max(0,Math.min(r-ee,a));return Math.max(Math.min(n,o),o-ee+1)}function mr({label:r,actual:a,target:o,deviation:n,completion:u,tone:P,unit:s,valueDigits:m}){const l=[{name:"Факт",value:a==null?"ещё нет":y(K(a,m),s)},{name:"План",value:y(K(o,m),s)}];return n!=null&&l.push({name:"Отклонение",value:y(q(n,m),Ce(s)),tone:P}),u!=null&&l.push({name:"Исполнение",value:`${u}%`}),e.jsxDEV(sr,{"aria-label":"Исполнение плана",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"col",children:e.jsxDEV(me,{as:"span",bold:!0,children:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:116,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:115,columnNumber:11},this),e.jsxDEV("th",{scope:"col",children:e.jsxDEV(me,{as:"span",bold:!0,children:"Значение"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:121,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:120,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:114,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:113,columnNumber:7},this),e.jsxDEV("tbody",{children:l.map(({name:x,value:N,tone:d})=>e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"row",children:e.jsxDEV(ae,{as:"span",children:x},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:131,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:130,columnNumber:13},this),e.jsxDEV("td",{children:e.jsxDEV(or,{forwardedAs:"span",$tone:d,children:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:134,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:133,columnNumber:13},this)]},x,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:129,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:127,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:112,columnNumber:5},this)}const re=M.forwardRef((r,a)=>{const{size:o="s",className:n,action:u,accent:P="blue",data:s,headerSelect:m,periodLabel:l,valueDigits:x}=r,N=Ae(r),d=s==null?void 0:s.title,h=s?xe(s.periods,s.currentPeriodId):-1,B=A(s==null?void 0:s.periods[h]),I=!N&&s&&B!=null?B-s.targetPerPeriod:void 0,E=Ee(I,s==null?void 0:s.better,x),p=E==="neutral"?ye[P]:ur[E];return e.jsxDEV(Xe,{ref:a,className:n,$size:o,$color:p,$hasAction:!!u,"aria-label":d,children:[e.jsxDEV(Oe,{children:[d!==void 0&&e.jsxDEV(Ye,{children:e.jsxDEV(Ie,{variant:"BodyM",bold:!0,lines:2,role:"heading","aria-level":4,tooltipText:d,children:w(d)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:186,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:185,columnNumber:13},void 0),d===void 0&&r.loadState==="loading"&&e.jsxDEV($,{"aria-hidden":"true","data-chart-placeholder":"title",width:"58%",height:i.x10},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:199,columnNumber:13},void 0),(m||l)&&e.jsxDEV(Je,{children:m?e.jsxDEV(Be,{...m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:209,columnNumber:17},void 0):e.jsxDEV(Ke,{forwardedAs:"span",children:l},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:211,columnNumber:17},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:207,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:183,columnNumber:9},void 0),N?e.jsxDEV(_e,{loadState:r.loadState,onRetry:r.onRetry,children:e.jsxDEV(Z,{...r,size:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:220,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:219,columnNumber:11},void 0):e.jsxDEV(hr,{...r,currentIndex:h,size:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:223,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:175,columnNumber:7},void 0)});re.displayName="PeriodPlanCard";function hr({data:r,currentIndex:a,size:o="s",headerSelect:n,action:u,valueDigits:P,appearance:{labels:s=tr.labels}={},tooltip:m,selectedPeriodId:l,onSelectedPeriodChange:x}){const{title:N,targetPerPeriod:d,periods:h,better:B}=r,I=n==null?void 0:n.value,E=l!==void 0,[p,ne]=M.useState(),H=(p==null?void 0:p.scope)===I?p==null?void 0:p.id:void 0,W=H!==void 0&&h.some(({id:C})=>C===H);M.useEffect(()=>{p&&!W&&ne(void 0)},[p,W]);const se=E?l:W?H:void 0,oe=fe(h,a,se),c=h[oe],b=h[a],g=o==="s",G=o==="l",V=g?cr(h.length,a,oe):0,te=M.useMemo(()=>(g?h.slice(V,V+ee):h).map((k,je)=>{const ue=A(k),ce=a>=0&&V+je>a&&ue==null;return{id:k.id,label:k.label,fullLabel:k.fullLabel??k.label,isFuture:ce,values:{actual:ce?d:ue}}}),[g,a,h,V,d]),z=C=>{C!==se&&(E||ne({scope:I,id:C}),x==null||x(C))},de=w((c==null?void 0:c.fullLabel)??(c==null?void 0:c.label)??""),D=w(r.unit),F=C=>K(C,P),f=A(c),L=f==null?void 0:f-d,T=L==null?void 0:w(`${y(q(L,P),Ce(D))} к плану`),U=f!=null&&d!==0?Math.round(f/d*100):void 0,X=Ee(L,B,P),Ve=F(f??d),De=G?Ge:ze,O=e.jsxDEV(rr,{children:[e.jsxDEV(S,{as:"span",children:de},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:323,columnNumber:7},this),b&&b.id!==(c==null?void 0:c.id)&&e.jsxDEV(ar,{type:"button",onClick:()=>z(b.id),children:w(G?"к текущему периоду":"к текущему")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:325,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:322,columnNumber:5},this),Y=e.jsxDEV(ir,{$hasActual:f!=null,children:[e.jsxDEV(De,{as:"span",bold:!1,children:Ve},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:338,columnNumber:7},this),e.jsxDEV(nr,{forwardedAs:"span",children:f==null?`${D}, план`:D},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:341,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:337,columnNumber:5},this),le=f==null?e.jsxDEV(R,{forwardedAs:"span",children:"факта ещё нет"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:348,columnNumber:7},this):U!=null&&e.jsxDEV(R,{forwardedAs:"span",medium:!0,$tone:X,children:w(`${U}% плана`)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:351,columnNumber:9},this),j=u&&e.jsxDEV(ie,{"aria-label":u.label,contentLeft:e.jsxDEV(Ue,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:359,columnNumber:20},this),onClick:()=>u.onClick(),pin:"circle-circle",size:"xs",square:!0,type:"button",view:"accent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:357,columnNumber:5},this),J=e.jsxDEV(Ne,{$size:o,children:e.jsxDEV($e,{ariaLabel:N,data:te,series:lr,height:"100%",currentId:b==null?void 0:b.id,selectedId:(c==null?void 0:c.id)??null,onSelect:z,onBoundaryNavigate:g?C=>{const k=h[V+(C<0?-1:te.length)];k&&z(k.id)}:void 0,reference:{value:d,label:g?void 0:"План"},barRadius:8,barWidth:"64%",maxBarSize:32,minPointSize:4,mutedColor:qe,selectedGlow:.35,mutedOpacity:.28,showValueLabels:s,showGrid:!1,showYAxis:!1,tooltip:m,formatValue:F,formatTooltipValue:C=>y(F(C),D)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:370,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:369,columnNumber:5},this);return e.jsxDEV(e.Fragment,{children:[g&&e.jsxDEV(e.Fragment,{children:[Number.isFinite(d)&&e.jsxDEV(Qe,{children:e.jsxDEV(S,{as:"span",children:["План ",e.jsxDEV(Ze,{forwardedAs:"span",bold:!0,children:F(d)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:416,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:414,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:413,columnNumber:13},this),J,e.jsxDEV(we,{children:[Y,j,e.jsxDEV(er,{children:[O,T&&d===0?e.jsxDEV(R,{forwardedAs:"span",medium:!0,$tone:X,children:T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:429,columnNumber:17},this):le]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:426,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:423,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:411,columnNumber:9},this),G&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(ve,{children:[O,Y]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:441,columnNumber:11},this),J,e.jsxDEV(mr,{label:de,actual:f,target:d,deviation:L,completion:U,tone:X,unit:D,valueDigits:P},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:446,columnNumber:11},this),j&&e.jsxDEV(he,{children:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:457,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:440,columnNumber:9},this),o==="m"&&e.jsxDEV(be,{children:[J,e.jsxDEV(ge,{children:[O,Y,e.jsxDEV("div",{children:[le,T&&e.jsxDEV(R,{children:T},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:470,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:467,columnNumber:13},this),j&&e.jsxDEV(he,{children:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:474,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:464,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:462,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:409,columnNumber:5},this)}try{re.displayName="PeriodPlanCard",re.__docgenInfo={description:"Карточка показателя со столбчатым графиком факта и линией плана.",displayName:"PeriodPlanCard",props:{}}}catch{}export{re as P,tr as i,jr as p};
