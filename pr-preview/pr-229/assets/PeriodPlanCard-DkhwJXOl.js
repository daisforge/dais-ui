import{b as e,r as Q}from"./react-UEdzNlUe.js";import{B as Me}from"./BarChart-D-hSSbl8.js";import{a as Re}from"./Typography-xcypsUuO.js";import{C as He}from"./chartPeriodSelect-BgqUS2Eh.js";import{dG as We,F as _,E as V,S as fe,dB as Ge,C as ze,A as Ue,dr as Ne,dK as Xe}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{d as Oe,a as Ke,c as T,b as Ye,i as Je,C as Qe}from"./chartCardState-bTpF9b6K.js";import{y as v,w as $,o as be,n as Ce,j as Z}from"./utils-MTCRjxJY.js";import{e as Ze,s as a,c as ei}from"./constants-C6GWE--G.js";import{A as y,q as o}from"./styled-components-IKYyaUSI.js";import{t as ii,T as S,l as re,g as ri,f as ai,k as he}from"./@salutejs/sdds-finai-0eFQVzMO.js";import{p as ni}from"./@salutejs/plasma-icons-C-jbBKBg.js";function R(i){return(i==null?void 0:i.actual)!=null&&Number.isFinite(i.actual)?i.actual:void 0}function ge(i,r){const s=i.findIndex(n=>n.id===r);if(s>=0)return s;for(let n=i.length-1;n>=0;n-=1)if(R(i[n])!=null)return n;return-1}function we(i,r,s){const n=i.findIndex(({id:d})=>d===s);return n<0?Math.max(0,r):n}const ve={positive:Ue,negative:ze,neutral:V},Ve=o(ii)`
  flex: none;
`,Ee=o.article`
  --period-plan-accent: ${({$accent:i="blue"})=>Ze[i]};
  --chart-card-glow: ${({$glow:i,$hasAction:r})=>Oe(i??(r?void 0:0))}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: ${({$size:i})=>i==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:i})=>i==="l"?510:250}px;
  padding: ${a.x8};
  border-radius: ${({$radius:i})=>i==null?ei.l:`${i}px`};
  background-color: ${We};
  color: ${_};
  font-variant-numeric: tabular-nums;

  ${({$glow:i,$hasAction:r})=>(i!==void 0||r)&&y`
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

  ${({$accent:i})=>i!==void 0&&y`
      & button${Ve} {
        background: var(--period-plan-accent);
        box-shadow: 0 2px 12px
          color-mix(in oklab, var(--period-plan-accent) 45%, transparent);
      }
    `}
`,De=o.header`
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: ${a.x4};
`,oi=o.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,si=o.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,di=o(S)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${a.x2} calc(${a.x4} + ${a.x1});
  border-radius: 999px;
  background-color: ${Ne};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ti=o.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${a.x3};
  min-height: 17px;
  margin-top: ${a.x1};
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
`,li=o(S)`
  color: ${_};
`,je=o.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:i})=>i==="l"?y`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${a.x2};
        `:y`
          flex: 1;
        `}
`,$e=o.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${a.x8};
  margin-top: ${a.x4};
`,ye=o.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${a.x2};
  padding-top: ${a.x2};
`,Se=o.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: ${a.x4};
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${a.x3};
`,ui=o.div`
  display: flex;
  grid-area: 2 / 1 / auto / -1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${a.x4};
`,_e=o.div`
  flex: none;
  margin-top: calc(${a.x4} + ${a.x1});
`,ci=o.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${a.x1} ${a.x4};
  color: ${V};
  overflow-wrap: anywhere;
`,mi=o.button`
  ${y(Ge)}
  padding: 0;
  border: 0;
  background: none;
  color: ${fe};
  cursor: pointer;
`,Pi=o.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:i})=>i?_:V};
`,pi=o(re)`
  color: ${V};
`,q=o(S)`
  color: ${({$tone:i="neutral"})=>ve[i]};
`,xe=o.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,hi=o.table`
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
    color: ${V};
  }

  tbody th,
  tbody td {
    height: 32px;
  }

  tbody tr:hover {
    background-color: ${Ne};
  }

  tr > :last-child {
    text-align: right;
    white-space: nowrap;
  }
`,xi=o(re)`
  color: ${({$tone:i})=>i?ve[i]:_};
`,ki=o(De)`
  justify-content: space-between;
`,fi=o.div`
  display: flex;
  align-items: center;
  height: ${a.x16};
  padding-inline: ${a.x3};
`;function ee({size:i,data:r,headerSelect:s,periodLabel:n,selectedPeriodId:d}){const p=e.jsxDEV(je,{$size:i,children:e.jsxDEV(Ye,{"data-chart-placeholder":"plot",width:"100%",height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:36,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:35,columnNumber:5},this),m=e.jsxDEV(T,{width:i==="s"?"46%":"72%",height:i==="l"?a.x24:a.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:44,columnNumber:5},this),h=!r||Number.isFinite(r.targetPerPeriod);let u=5;if(i==="l"&&r){const b=ge(r.periods,r.currentPeriodId),k=we(r.periods,b,d);R(r.periods[k])===void 0?u=3:r.targetPerPeriod===0&&(u=4)}return e.jsxDEV(e.Fragment,{children:[e.jsxDEV(ki,{children:e.jsxDEV(Ke,{period:!!(s||(n??(r==null?void 0:r.periodLabel)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:66,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:65,columnNumber:7},this),i==="s"&&e.jsxDEV(e.Fragment,{children:[h&&e.jsxDEV(T,{"data-chart-placeholder":"plan-legend",width:"44%",height:a.x8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:73,columnNumber:13},this),p,e.jsxDEV(Se,{"data-chart-placeholder":"summary",children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:80,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:71,columnNumber:9},this),i==="m"&&e.jsxDEV($e,{children:[p,e.jsxDEV(ye,{"data-chart-placeholder":"summary",children:m},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:88,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:86,columnNumber:9},this),i==="l"&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(_e,{"data-chart-placeholder":"summary",children:e.jsxDEV(T,{width:"36%",height:a.x24},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:96,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:95,columnNumber:11},this),p,e.jsxDEV("div",{"data-chart-placeholder":"details",children:Array.from({length:u},(b,k)=>e.jsxDEV(fi,{children:e.jsxDEV(T,{width:k===0?"54%":"74%",height:a.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:102,columnNumber:17},this)},k,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:101,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:99,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:94,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:64,columnNumber:5},this)}try{ee.displayName="PeriodPlanCardSkeleton",ee.__docgenInfo={description:"",displayName:"PeriodPlanCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},periodLabel:{defaultValue:null,description:"",name:"periodLabel",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},selectedPeriodId:{defaultValue:null,description:"",name:"selectedPeriodId",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}}}}}catch{}const Li=["s","m","l"],M={bandFill:64,radius:8,muted:.28,labels:!1},ie=6,Ni=[{key:"actual",label:"Факт",futureLabel:"План",color:fe}];function bi(i,r){return!i||!r?"neutral":i>0===(r==="up")?"positive":"negative"}function Ci(i,r,s){const n=Math.max(0,Math.min(i-ie,r));return Math.max(Math.min(n,s),s-ie+1)}function gi({label:i,actual:r,target:s,deviation:n,completion:d,tone:p,unit:m,valueDigits:h}){const u=[{name:"Факт",value:r==null?"ещё нет":$(Z(r,h),m)},{name:"План",value:$(Z(s,h),m)}];return n!=null&&u.push({name:"Отклонение",value:$(Ce(n,h),be(m)),tone:p}),d!=null&&u.push({name:"Исполнение",value:`${d}%`}),e.jsxDEV(hi,{"aria-label":"Исполнение плана",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"col",children:e.jsxDEV(he,{as:"span",bold:!0,children:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:101,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:100,columnNumber:11},this),e.jsxDEV("th",{scope:"col",children:e.jsxDEV(he,{as:"span",bold:!0,children:"Значение"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:106,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:105,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:99,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:98,columnNumber:7},this),e.jsxDEV("tbody",{children:u.map(({name:b,value:k,tone:A})=>e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"row",children:e.jsxDEV(re,{as:"span",children:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:116,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:115,columnNumber:13},this),e.jsxDEV("td",{children:e.jsxDEV(xi,{forwardedAs:"span",$tone:A,children:k},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:119,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:118,columnNumber:13},this)]},b,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:114,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:112,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:97,columnNumber:5},this)}function ke(i){if(Je(i)){const{action:r,size:s,cardRadius:n,accent:d,cardGlow:p,loadState:m,onRetry:h}=i;return e.jsxDEV(Ee,{$size:s,$radius:n,$accent:d,$glow:p,$hasAction:!!r,children:e.jsxDEV(Qe,{loadState:m,onRetry:h,children:e.jsxDEV(ee,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:144,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:143,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:136,columnNumber:7},this)}return e.jsxDEV(wi,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:150,columnNumber:10},this)}function wi({data:i,size:r,periodLabel:s,headerSelect:n,action:d,cardRadius:p,accent:m,cardGlow:h,valueDigits:u,appearance:{bandFill:b=M.bandFill,radius:k=M.radius,muted:A=M.muted,labels:Ae=M.labels}={},tooltip:Be,selectedPeriodId:ae,onSelectedPeriodChange:H}){const{title:B,targetPerPeriod:c,currentPeriodId:Ie,periods:P,better:Le}=i,ne=s??i.periodLabel,oe=n==null?void 0:n.value,se=ae!==void 0,[f,de]=Q.useState(),W=(f==null?void 0:f.scope)===oe?f==null?void 0:f.id:void 0,G=W!==void 0&&P.some(({id:l})=>l===W);Q.useEffect(()=>{f&&!G&&de(void 0)},[f,G]);const C=ge(P,Ie),te=se?ae:G?W:void 0,le=we(P,C,te),t=P[le],g=P[C],w=r==="s",z=r==="l",E=w?Ci(P.length,C,le):0,ue=Q.useMemo(()=>(w?P.slice(E,E+ie):P).map((N,qe)=>{const Pe=R(N),pe=C>=0&&E+qe>C&&Pe==null;return{id:N.id,label:N.label,fullLabel:N.fullLabel??N.label,isFuture:pe,values:{actual:pe?c:Pe}}}),[w,C,P,E,c]),U=l=>{l!==te&&(se||de({scope:oe,id:l}),H==null||H(l))},ce=v((t==null?void 0:t.fullLabel)??(t==null?void 0:t.label)??""),D=v(i.unit),I=l=>Z(l,u),x=R(t),L=x==null?void 0:x-c,F=L==null?void 0:v(`${$(Ce(L,u),be(D))} к плану`),X=x!=null&&c!==0?Math.round(x/c*100):void 0,O=bi(L,Le),Fe=I(x??c),Te=z?ri:ai,K=e.jsxDEV(ci,{children:[e.jsxDEV(S,{as:"span",children:ce},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:250,columnNumber:7},this),g&&g.id!==(t==null?void 0:t.id)&&e.jsxDEV(mi,{type:"button",onClick:()=>U(g.id),children:v(z?"к текущему периоду":"к текущему")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:252,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:249,columnNumber:5},this),Y=e.jsxDEV(Pi,{$hasActual:x!=null,children:[e.jsxDEV(Te,{as:"span",bold:!1,children:Fe},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:265,columnNumber:7},this),e.jsxDEV(pi,{forwardedAs:"span",children:x==null?`${D}, план`:D},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:268,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:264,columnNumber:5},this),me=x==null?e.jsxDEV(q,{forwardedAs:"span",children:"факта ещё нет"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:275,columnNumber:7},this):X!=null&&e.jsxDEV(q,{forwardedAs:"span",medium:!0,$tone:O,children:v(`${X}% плана`)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:278,columnNumber:9},this),j=d&&e.jsxDEV(Ve,{"aria-label":d.label,contentLeft:e.jsxDEV(ni,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:286,columnNumber:20},this),onClick:()=>d.onClick(),pin:"circle-circle",size:"xs",square:!0,type:"button",view:"accent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:284,columnNumber:5},this),J=e.jsxDEV(je,{$size:r,children:e.jsxDEV(Me,{ariaLabel:B,data:ue,series:Ni,height:"100%",currentId:g==null?void 0:g.id,selectedId:(t==null?void 0:t.id)??null,onSelect:U,onBoundaryNavigate:w?l=>{const N=P[E+(l<0?-1:ue.length)];N&&U(N.id)}:void 0,reference:{value:c,label:w?void 0:"План"},barRadius:k,barWidth:`${b}%`,minPointSize:4,mutedColor:Xe,selectedGlow:.35,mutedOpacity:A,showValueLabels:Ae,showGrid:!1,showYAxis:!1,tooltip:Be,formatValue:I,formatTooltipValue:l=>$(I(l),D)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:297,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:296,columnNumber:5},this);return e.jsxDEV(Ee,{$size:r,$radius:p,$accent:m,$glow:h,$hasAction:!!d,"aria-label":B,children:[e.jsxDEV(De,{children:[e.jsxDEV(oi,{children:e.jsxDEV(Re,{variant:"BodyM",bold:!0,lines:2,role:"heading","aria-level":4,tooltipText:B,children:v(B)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:345,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:344,columnNumber:9},this),(n||ne)&&e.jsxDEV(si,{children:n?e.jsxDEV(He,{...n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:359,columnNumber:15},this):e.jsxDEV(di,{forwardedAs:"span",children:ne},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:361,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:357,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:343,columnNumber:7},this),w&&e.jsxDEV(e.Fragment,{children:[Number.isFinite(c)&&e.jsxDEV(ti,{children:e.jsxDEV(S,{as:"span",children:["План ",e.jsxDEV(li,{forwardedAs:"span",bold:!0,children:I(c)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:374,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:372,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:371,columnNumber:13},this),J,e.jsxDEV(Se,{children:[Y,j,e.jsxDEV(ui,{children:[K,F&&c===0?e.jsxDEV(q,{forwardedAs:"span",medium:!0,$tone:O,children:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:387,columnNumber:17},this):me]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:384,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:381,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:369,columnNumber:9},this),z&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(_e,{children:[K,Y]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:399,columnNumber:11},this),J,e.jsxDEV(gi,{label:ce,actual:x,target:c,deviation:L,completion:X,tone:O,unit:D,valueDigits:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:404,columnNumber:11},this),j&&e.jsxDEV(xe,{children:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:415,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:398,columnNumber:9},this),r==="m"&&e.jsxDEV($e,{children:[J,e.jsxDEV(ye,{children:[K,Y,e.jsxDEV("div",{children:[me,F&&e.jsxDEV(q,{children:F},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:428,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:425,columnNumber:13},this),j&&e.jsxDEV(xe,{children:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:432,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:422,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:420,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:335,columnNumber:5},this)}try{ke.displayName="PeriodPlanCard",ke.__docgenInfo={description:"Карточка показателя со столбчатым графиком факта и линией плана.",displayName:"PeriodPlanCard",props:{}}}catch{}export{ke as P,M as i,Li as p};
