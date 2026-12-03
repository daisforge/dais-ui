import{b as e,r as Q}from"./react-UEdzNlUe.js";import{B as Me}from"./BarChart-DrqvjzVZ.js";import{a as Re,c as T,b as He,i as We,C as Ge}from"./chartCardState-TgyntpDb.js";import{C as ze}from"./chartPeriodSelect-BkbemqD_.js";import{e as v,w as $,d as ke,c as fe,b as Z}from"./chartUtils-BBp4vsx5.js";import{a as Ue}from"./Typography-DqkXzZ7t.js";import{dA as Xe,F as A,E as V,dh as Ne,dy as Oe,C as Ye,A as Je,dd as be,dn as Ke}from"./@sddsjs/sdds_finai-CVC5YMFI.js";import{c as Qe}from"./chartCardAccents-CuZ1Mz6r.js";import{a as Ze}from"./chartPresentation-UIPhQMNq.js";import{s as i,c as er}from"./constants-BFl4eytV.js";import{A as y,q as s}from"./styled-components-CxzYahXk.js";import{t as rr,T as S,l as ae,g as ar,f as ir,k as Pe}from"./@salutejs/sdds-finai-HKFhQZBE.js";import{p as nr}from"./@salutejs/plasma-icons-B7bnhNbY.js";function R(r){return(r==null?void 0:r.actual)!=null&&Number.isFinite(r.actual)?r.actual:void 0}function ge(r,a){const o=r.findIndex(n=>n.id===a);if(o>=0)return o;for(let n=r.length-1;n>=0;n-=1)if(R(r[n])!=null)return n;return-1}function we(r,a,o){const n=r.findIndex(({id:t})=>t===o);return n<0?Math.max(0,a):n}const ve={positive:Je,negative:Ye,neutral:V},Ve=s(rr)`
  flex: none;
`,Ee=s.article`
  --period-plan-accent: ${({$accent:r="blue"})=>Qe[r]};
  --chart-card-glow: ${({$glow:r,$hasAction:a})=>Ze(r??(a?void 0:0))}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: ${({$size:r})=>r==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:r})=>r==="l"?510:250}px;
  padding: ${i.x8};
  border-radius: ${({$radius:r})=>r==null?er.l:`${r}px`};
  background-color: ${Xe};
  color: ${A};
  font-variant-numeric: tabular-nums;

  ${({$glow:r,$hasAction:a})=>(r!==void 0||a)&&y`
      background-image: radial-gradient(
        120% 90% at 100% 100%,
        color-mix(
          in oklch,
          var(--period-plan-accent) var(--chart-card-glow),
          transparent
        ),
        transparent 62%
      );
    `}

  ${({$accent:r})=>r!==void 0&&y`
      & button${Ve} {
        background: var(--period-plan-accent);
        box-shadow: 0 2px 12px
          color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
      }
    `}
`,De=s.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${i.x4};
`,sr=s.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,or=s.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,tr=s(S)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${i.x2} calc(${i.x4} + ${i.x1});
  border-radius: 999px;
  background-color: ${be};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,dr=s.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${i.x3};
  min-height: 17px;
  margin-top: ${i.x1};
  color: ${V};

  &::before {
    content: '';
    width: 16px;
    height: 1px;
    background: repeating-linear-gradient(
      to right,
      ${A} 0 4px,
      transparent 4px 7px
    );
  }
`,lr=s(S)`
  color: ${A};
`,je=s.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:r})=>r==="l"?y`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${i.x2};
        `:y`
          flex: 1;
        `}
`,$e=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${i.x8};
  margin-top: ${i.x4};
`,ye=s.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${i.x2};
  padding-top: ${i.x2};
`,Se=s.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: ${i.x4};
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${i.x3};
`,ur=s.div`
  display: flex;
  grid-area: 2 / 1 / auto / -1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${i.x4};
`,Ae=s.div`
  flex: none;
  margin-top: calc(${i.x4} + ${i.x1});
`,cr=s.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${i.x1} ${i.x4};
  color: ${V};
  overflow-wrap: anywhere;
`,mr=s.button`
  ${y(Oe)}
  padding: 0;
  border: 0;
  background: none;
  color: ${Ne};
  cursor: pointer;
`,hr=s.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:r})=>r?A:V};
`,Cr=s(ae)`
  color: ${V};
`,q=s(S)`
  color: ${({$tone:r="neutral"})=>ve[r]};
`,pe=s.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,Pr=s.table`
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
    color: ${V};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  tbody tr:hover {
    background-color: ${be};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,pr=s(ae)`
  color: ${({$tone:r})=>r?ve[r]:A};
`,Tr=["s","m","l"],M={bandFill:64,radius:8,muted:.28,labels:!1},xr=s(De)`
  justify-content: space-between;
`,kr=s.div`
  display: flex;
  align-items: center;
  height: ${i.x16};
  padding-inline: ${i.x3};
`;function ee({size:r,data:a,headerSelect:o,periodLabel:n,selectedPeriodId:t}){const C=e.jsxDEV(je,{$size:r,children:e.jsxDEV(He,{"data-chart-placeholder":"plot",width:"100%",height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:36,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:35,columnNumber:5},this),m=e.jsxDEV(T,{width:r==="s"?"46%":"72%",height:r==="l"?i.x24:i.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:44,columnNumber:5},this),P=!a||Number.isFinite(a.targetPerPeriod);let u=5;if(r==="l"&&a){const N=ge(a.periods,a.currentPeriodId),x=we(a.periods,N,t);R(a.periods[x])===void 0?u=3:a.targetPerPeriod===0&&(u=4)}return e.jsxDEV(e.Fragment,{children:[e.jsxDEV(xr,{children:e.jsxDEV(Re,{period:!!(o||(n??(a==null?void 0:a.periodLabel)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:66,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:65,columnNumber:7},this),r==="s"&&e.jsxDEV(e.Fragment,{children:[P&&e.jsxDEV(T,{"data-chart-placeholder":"plan-legend",width:"44%",height:i.x8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:73,columnNumber:13},this),C,e.jsxDEV(Se,{"data-chart-placeholder":"summary",children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:80,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:71,columnNumber:9},this),r==="m"&&e.jsxDEV($e,{children:[C,e.jsxDEV(ye,{"data-chart-placeholder":"summary",children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:88,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:86,columnNumber:9},this),r==="l"&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(Ae,{"data-chart-placeholder":"summary",children:e.jsxDEV(T,{width:"36%",height:i.x24},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:96,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:95,columnNumber:11},this),C,e.jsxDEV("div",{"data-chart-placeholder":"details",children:Array.from({length:u},(N,x)=>e.jsxDEV(kr,{children:e.jsxDEV(T,{width:x===0?"54%":"74%",height:i.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:102,columnNumber:17},this)},x,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:101,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:99,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:94,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/ui/PeriodPlanCardSkeleton.tsx",lineNumber:64,columnNumber:5},this)}try{ee.displayName="PeriodPlanCardSkeleton",ee.__docgenInfo={description:"",displayName:"PeriodPlanCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},periodLabel:{defaultValue:null,description:"",name:"periodLabel",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},selectedPeriodId:{defaultValue:null,description:"",name:"selectedPeriodId",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}}}}}catch{}const re=6,fr=[{key:"actual",label:"Факт",futureLabel:"План",color:Ne}];function Nr(r,a){return!r||!a?"neutral":r>0===(a==="up")?"positive":"negative"}function br(r,a,o){const n=Math.max(0,Math.min(r-re,a));return Math.max(Math.min(n,o),o-re+1)}function gr({label:r,actual:a,target:o,deviation:n,completion:t,tone:C,unit:m,valueDigits:P}){const u=[{name:"Факт",value:a==null?"ещё нет":$(Z(a,P),m)},{name:"План",value:$(Z(o,P),m)}];return n!=null&&u.push({name:"Отклонение",value:$(fe(n,P),ke(m)),tone:C}),t!=null&&u.push({name:"Исполнение",value:`${t}%`}),e.jsxDEV(Pr,{"aria-label":"Исполнение плана",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"col",children:e.jsxDEV(Pe,{as:"span",bold:!0,children:r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:102,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:101,columnNumber:11},this),e.jsxDEV("th",{scope:"col",children:e.jsxDEV(Pe,{as:"span",bold:!0,children:"Значение"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:107,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:106,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:100,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:99,columnNumber:7},this),e.jsxDEV("tbody",{children:u.map(({name:N,value:x,tone:_})=>e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"row",children:e.jsxDEV(ae,{as:"span",children:N},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:117,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:116,columnNumber:13},this),e.jsxDEV("td",{children:e.jsxDEV(pr,{forwardedAs:"span",$tone:_,children:x},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:120,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:119,columnNumber:13},this)]},N,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:115,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:113,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:98,columnNumber:5},this)}function xe(r){if(We(r)){const{action:a,size:o,cardRadius:n,accent:t,cardGlow:C,loadState:m,onRetry:P}=r;return e.jsxDEV(Ee,{$size:o,$radius:n,$accent:t,$glow:C,$hasAction:!!a,children:e.jsxDEV(Ge,{loadState:m,onRetry:P,children:e.jsxDEV(ee,{...r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:145,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:144,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:137,columnNumber:7},this)}return e.jsxDEV(wr,{...r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:151,columnNumber:10},this)}function wr({data:r,size:a,periodLabel:o,headerSelect:n,action:t,cardRadius:C,accent:m,cardGlow:P,valueDigits:u,appearance:{bandFill:N=M.bandFill,radius:x=M.radius,muted:_=M.muted,labels:_e=M.labels}={},tooltip:Be,selectedPeriodId:ie,onSelectedPeriodChange:H}){const{title:B,targetPerPeriod:c,currentPeriodId:Ie,periods:h,better:Le}=r,ne=o??r.periodLabel,se=n==null?void 0:n.value,oe=ie!==void 0,[k,te]=Q.useState(),W=(k==null?void 0:k.scope)===se?k==null?void 0:k.id:void 0,G=W!==void 0&&h.some(({id:l})=>l===W);Q.useEffect(()=>{k&&!G&&te(void 0)},[k,G]);const b=ge(h,Ie),de=oe?ie:G?W:void 0,le=we(h,b,de),d=h[le],g=h[b],w=a==="s",z=a==="l",E=w?br(h.length,b,le):0,ue=Q.useMemo(()=>(w?h.slice(E,E+re):h).map((f,qe)=>{const he=R(f),Ce=b>=0&&E+qe>b&&he==null;return{id:f.id,label:f.label,fullLabel:f.fullLabel??f.label,isFuture:Ce,values:{actual:Ce?c:he}}}),[w,b,h,E,c]),U=l=>{l!==de&&(oe||te({scope:se,id:l}),H==null||H(l))},ce=v((d==null?void 0:d.fullLabel)??(d==null?void 0:d.label)??""),D=v(r.unit),I=l=>Z(l,u),p=R(d),L=p==null?void 0:p-c,F=L==null?void 0:v(`${$(fe(L,u),ke(D))} к плану`),X=p!=null&&c!==0?Math.round(p/c*100):void 0,O=Nr(L,Le),Fe=I(p??c),Te=z?ar:ir,Y=e.jsxDEV(cr,{children:[e.jsxDEV(S,{as:"span",children:ce},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:251,columnNumber:7},this),g&&g.id!==(d==null?void 0:d.id)&&e.jsxDEV(mr,{type:"button",onClick:()=>U(g.id),children:v(z?"к текущему периоду":"к текущему")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:253,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:250,columnNumber:5},this),J=e.jsxDEV(hr,{$hasActual:p!=null,children:[e.jsxDEV(Te,{as:"span",bold:!1,children:Fe},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:266,columnNumber:7},this),e.jsxDEV(Cr,{forwardedAs:"span",children:p==null?`${D}, план`:D},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:269,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:265,columnNumber:5},this),me=p==null?e.jsxDEV(q,{forwardedAs:"span",children:"факта ещё нет"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:276,columnNumber:7},this):X!=null&&e.jsxDEV(q,{forwardedAs:"span",medium:!0,$tone:O,children:v(`${X}% плана`)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:279,columnNumber:9},this),j=t&&e.jsxDEV(Ve,{"aria-label":t.label,contentLeft:e.jsxDEV(nr,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:287,columnNumber:20},this),onClick:()=>t.onClick(),pin:"circle-circle",size:"xs",square:!0,type:"button",view:"accent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:285,columnNumber:5},this),K=e.jsxDEV(je,{$size:a,children:e.jsxDEV(Me,{ariaLabel:B,data:ue,series:fr,height:"100%",currentId:g==null?void 0:g.id,selectedId:(d==null?void 0:d.id)??null,onSelect:U,onBoundaryNavigate:w?l=>{const f=h[E+(l<0?-1:ue.length)];f&&U(f.id)}:void 0,reference:{value:c,label:w?void 0:"План"},barRadius:x,barWidth:`${N}%`,minPointSize:4,mutedColor:Ke,selectedGlow:.35,mutedOpacity:_,showValueLabels:_e,showGrid:!1,showYAxis:!1,tooltip:Be,formatValue:I,formatTooltipValue:l=>$(I(l),D)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:298,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:297,columnNumber:5},this);return e.jsxDEV(Ee,{$size:a,$radius:C,$accent:m,$glow:P,$hasAction:!!t,"aria-label":B,children:[e.jsxDEV(De,{children:[e.jsxDEV(sr,{children:e.jsxDEV(Ue,{variant:"BodyM",bold:!0,lines:2,role:"heading","aria-level":4,tooltipText:B,children:v(B)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:346,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:345,columnNumber:9},this),(n||ne)&&e.jsxDEV(or,{children:n?e.jsxDEV(ze,{...n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:360,columnNumber:15},this):e.jsxDEV(tr,{forwardedAs:"span",children:ne},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:362,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:358,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:344,columnNumber:7},this),w&&e.jsxDEV(e.Fragment,{children:[Number.isFinite(c)&&e.jsxDEV(dr,{children:e.jsxDEV(S,{as:"span",children:["План ",e.jsxDEV(lr,{forwardedAs:"span",bold:!0,children:I(c)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:375,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:373,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:372,columnNumber:13},this),K,e.jsxDEV(Se,{children:[J,j,e.jsxDEV(ur,{children:[Y,F&&c===0?e.jsxDEV(q,{forwardedAs:"span",medium:!0,$tone:O,children:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:388,columnNumber:17},this):me]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:385,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:382,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:370,columnNumber:9},this),z&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(Ae,{children:[Y,J]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:400,columnNumber:11},this),K,e.jsxDEV(gr,{label:ce,actual:p,target:c,deviation:L,completion:X,tone:O,unit:D,valueDigits:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:405,columnNumber:11},this),j&&e.jsxDEV(pe,{children:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:416,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:399,columnNumber:9},this),a==="m"&&e.jsxDEV($e,{children:[K,e.jsxDEV(ye,{children:[Y,J,e.jsxDEV("div",{children:[me,F&&e.jsxDEV(q,{children:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:429,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:426,columnNumber:13},this),j&&e.jsxDEV(pe,{children:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:433,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:423,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:421,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:336,columnNumber:5},this)}try{xe.displayName="PeriodPlanCard",xe.__docgenInfo={description:"Карточка показателя со столбчатым графиком факта и линией плана.",displayName:"PeriodPlanCard",props:{}}}catch{}export{xe as P,M as i,Tr as p};
