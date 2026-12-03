import{b as e,r as J}from"./react-UEdzNlUe.js";import{B as Te}from"./BarChart-DIdJ2rMD.js";import{a as qe}from"./Typography-qFCSOSfm.js";import{C as Me}from"./chartPeriodSelect-BgqUS2Eh.js";import{dG as Re,F as A,E as D,S as ke,dB as He,C as We,A as Ge,dr as fe,dK as ze}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{d as Ue,a as Xe,c as F,b as Oe,i as Ke,C as Ye}from"./chartCardState-BLe_Ylj-.js";import{y as v,w as y,o as Ne,n as be,j as V}from"./utils-DLOB_mnJ.js";import{e as Je,s as a,c as Qe}from"./constants-C6GWE--G.js";import{A as S,q as o}from"./styled-components-IKYyaUSI.js";import{t as Ze,T as _,l as ee,g as ei,f as ii,k as pe}from"./@salutejs/sdds-finai-0eFQVzMO.js";import{p as ri}from"./@salutejs/plasma-icons-C-jbBKBg.js";function M(i){return(i==null?void 0:i.actual)!=null&&Number.isFinite(i.actual)?i.actual:void 0}function Ce(i,r){const s=i.findIndex(n=>n.id===r);if(s>=0)return s;for(let n=i.length-1;n>=0;n-=1)if(M(i[n])!=null)return n;return-1}function ge(i,r,s){const n=i.findIndex(({id:d})=>d===s);return n<0?Math.max(0,r):n}const we={positive:Ge,negative:We,neutral:D},ve=o(Ze)`
  flex: none;
`,Ve=o.article`
  --period-plan-accent: ${({$accent:i="blue"})=>Je[i]};
  --chart-card-glow: ${({$glow:i,$hasAction:r})=>Ue(i??(r?void 0:0))}%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: ${({$size:i})=>i==="s"?250:510}px;
  max-width: 100%;
  height: ${({$size:i})=>i==="l"?510:250}px;
  padding: ${a.x8};
  border-radius: ${({$radius:i})=>i==null?Qe.l:`${i}px`};
  background-color: ${Re};
  color: ${A};
  font-variant-numeric: tabular-nums;

  ${({$glow:i,$hasAction:r})=>(i!==void 0||r)&&S`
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

  ${({$accent:i})=>i!==void 0&&S`
      & button${ve} {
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
`,ai=o.div`
  flex: 1 1 0;
  min-width: 0;
  overflow-wrap: anywhere;

  [role='heading'] {
    width: 100%;
  }
`,ni=o.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);
  margin-left: auto;
`,oi=o(_)`
  display: inline-block;
  box-sizing: border-box;
  max-width: 100%;
  padding: ${a.x2} calc(${a.x4} + ${a.x1});
  border-radius: 999px;
  background-color: ${fe};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,si=o.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: ${a.x3};
  min-height: 17px;
  margin-top: ${a.x1};
  color: ${D};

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
`,di=o(_)`
  color: ${A};
`,Ee=o.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
  ${({$size:i})=>i==="l"?S`
          /* При двух строках заголовка график уступает место подвалу. */
          flex: 0 1 auto;
          height: 172px;
          margin-top: ${a.x2};
        `:S`
          flex: 1;
        `}
`,je=o.div`
  display: flex;
  flex: 1;
  min-height: 0;
  gap: ${a.x8};
  margin-top: ${a.x4};
`,$e=o.div`
  display: flex;
  flex: 0 0 min(140px, 42%);
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: ${a.x2};
  padding-top: ${a.x2};
`,ye=o.div`
  display: grid;
  flex: none;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: ${a.x4};
  min-height: calc(4 * var(--plasma-typo-text-xs-line-height) + 2px);
  margin-top: ${a.x3};
`,ti=o.div`
  display: flex;
  grid-area: 2 / 1 / auto / -1;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${a.x4};
`,Se=o.div`
  flex: none;
  margin-top: calc(${a.x4} + ${a.x1});
`,li=o.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${a.x1} ${a.x4};
  color: ${D};
  overflow-wrap: anywhere;
`,ui=o.button`
  ${S(He)}
  padding: 0;
  border: 0;
  background: none;
  color: ${ke};
  cursor: pointer;
`,ci=o.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 5px;
  white-space: nowrap;
  color: ${({$hasActual:i})=>i?A:D};
`,mi=o(ee)`
  color: ${D};
`,T=o(_)`
  color: ${({$tone:i="neutral"})=>we[i]};
`,he=o.footer`
  display: flex;
  flex: none;
  justify-content: flex-end;
  margin-top: auto;
  align-self: stretch;
`,Pi=o.table`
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
    color: ${D};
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
`,pi=o(ee)`
  color: ${({$tone:i})=>i?we[i]:A};
`,hi=o(De)`
  justify-content: space-between;
`,xi=o.div`
  display: flex;
  align-items: center;
  height: ${a.x16};
  padding-inline: ${a.x3};
`;function Q({size:i,data:r,headerSelect:s,periodLabel:n,selectedPeriodId:d}){const P=e.jsxDEV(Ee,{$size:i,children:e.jsxDEV(Oe,{"data-chart-placeholder":"plot",width:"100%",height:"100%"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:36,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:35,columnNumber:5},this),u=e.jsxDEV(F,{width:i==="s"?"46%":"72%",height:i==="l"?a.x24:a.x16},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:44,columnNumber:5},this),p=!r||Number.isFinite(r.targetPerPeriod);let x=5;if(i==="l"&&r){const b=Ce(r.periods,r.currentPeriodId),k=ge(r.periods,b,d);M(r.periods[k])===void 0?x=3:r.targetPerPeriod===0&&(x=4)}return e.jsxDEV(e.Fragment,{children:[e.jsxDEV(hi,{children:e.jsxDEV(Xe,{period:!!(s||(n??(r==null?void 0:r.periodLabel)))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:66,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:65,columnNumber:7},this),i==="s"&&e.jsxDEV(e.Fragment,{children:[p&&e.jsxDEV(F,{"data-chart-placeholder":"plan-legend",width:"44%",height:a.x8},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:73,columnNumber:13},this),P,e.jsxDEV(ye,{"data-chart-placeholder":"summary",children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:80,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:71,columnNumber:9},this),i==="m"&&e.jsxDEV(je,{children:[P,e.jsxDEV($e,{"data-chart-placeholder":"summary",children:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:88,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:86,columnNumber:9},this),i==="l"&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(Se,{"data-chart-placeholder":"summary",children:e.jsxDEV(F,{width:"36%",height:a.x24},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:96,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:95,columnNumber:11},this),P,e.jsxDEV("div",{"data-chart-placeholder":"details",children:Array.from({length:x},(b,k)=>e.jsxDEV(xi,{children:e.jsxDEV(F,{width:k===0?"54%":"74%",height:a.x6},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:102,columnNumber:17},this)},k,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:101,columnNumber:15},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:99,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:94,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCardSkeleton.tsx",lineNumber:64,columnNumber:5},this)}try{Q.displayName="PeriodPlanCardSkeleton",Q.__docgenInfo={description:"",displayName:"PeriodPlanCardSkeleton",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},size:{defaultValue:null,description:"",name:"size",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},headerSelect:{defaultValue:null,description:"",name:"headerSelect",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},periodLabel:{defaultValue:null,description:"",name:"periodLabel",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}},selectedPeriodId:{defaultValue:null,description:"",name:"selectedPeriodId",required:!0,type:{name:'ChartCardPropsWithLoadState<PeriodPlanCardProps, "data">'}}}}}catch{}const Bi=["s","m","l"],q={bandFill:64,radius:8,muted:.28,labels:!1},Z=6,ki=[{key:"actual",label:"Факт",futureLabel:"План",color:ke}];function fi(i,r){return!i||!r?"neutral":i>0===(r==="up")?"positive":"negative"}function Ni(i,r,s){const n=Math.max(0,Math.min(i-Z,r));return Math.max(Math.min(n,s),s-Z+1)}function bi({label:i,actual:r,target:s,deviation:n,completion:d,tone:P,unit:u}){const p=[{name:"Факт",value:r==null?"ещё нет":y(V(r),u)},{name:"План",value:y(V(s),u)}];return n!=null&&p.push({name:"Отклонение",value:y(be(n),Ne(u)),tone:P}),d!=null&&p.push({name:"Исполнение",value:`${d}%`}),e.jsxDEV(Pi,{"aria-label":"Исполнение плана",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"col",children:e.jsxDEV(pe,{as:"span",bold:!0,children:i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:93,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:92,columnNumber:11},this),e.jsxDEV("th",{scope:"col",children:e.jsxDEV(pe,{as:"span",bold:!0,children:"Значение"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:98,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:97,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:91,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:90,columnNumber:7},this),e.jsxDEV("tbody",{children:p.map(({name:x,value:b,tone:k})=>e.jsxDEV("tr",{children:[e.jsxDEV("th",{scope:"row",children:e.jsxDEV(ee,{as:"span",children:x},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:108,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:107,columnNumber:13},this),e.jsxDEV("td",{children:e.jsxDEV(pi,{forwardedAs:"span",$tone:k,children:b},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:111,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:110,columnNumber:13},this)]},x,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:106,columnNumber:11},this))},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:104,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:89,columnNumber:5},this)}function xe(i){if(Ke(i)){const{action:r,size:s,cardRadius:n,accent:d,cardGlow:P,loadState:u,onRetry:p}=i;return e.jsxDEV(Ve,{$size:s,$radius:n,$accent:d,$glow:P,$hasAction:!!r,children:e.jsxDEV(Ye,{loadState:u,onRetry:p,children:e.jsxDEV(Q,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:136,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:135,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:128,columnNumber:7},this)}return e.jsxDEV(Ci,{...i},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:142,columnNumber:10},this)}function Ci({data:i,size:r,periodLabel:s,headerSelect:n,action:d,cardRadius:P,accent:u,cardGlow:p,appearance:{bandFill:x=q.bandFill,radius:b=q.radius,muted:k=q.muted,labels:ie=q.labels}={},tooltip:_e,selectedPeriodId:re,onSelectedPeriodChange:R}){const{title:B,targetPerPeriod:l,currentPeriodId:Ae,periods:c,better:Be}=i,ae=s??i.periodLabel,ne=n==null?void 0:n.value,oe=re!==void 0,[f,se]=J.useState(),H=(f==null?void 0:f.scope)===ne?f==null?void 0:f.id:void 0,W=H!==void 0&&c.some(({id:m})=>m===H);J.useEffect(()=>{f&&!W&&se(void 0)},[f,W]);const C=Ce(c,Ae),de=oe?re:W?H:void 0,te=ge(c,C,de),t=c[te],g=c[C],w=r==="s",G=r==="l",E=w?Ni(c.length,C,te):0,le=J.useMemo(()=>(w?c.slice(E,E+Z):c).map((N,Fe)=>{const me=M(N),Pe=C>=0&&E+Fe>C&&me==null;return{id:N.id,label:N.label,fullLabel:N.fullLabel??N.label,isFuture:Pe,values:{actual:Pe?l:me}}}),[w,C,c,E,l]),z=m=>{m!==de&&(oe||se({scope:ne,id:m}),R==null||R(m))},ue=v((t==null?void 0:t.fullLabel)??(t==null?void 0:t.label)??""),j=v(i.unit),h=M(t),I=h==null?void 0:h-l,L=I==null?void 0:v(`${y(be(I),Ne(j))} к плану`),U=h!=null&&l!==0?Math.round(h/l*100):void 0,X=fi(I,Be),Ie=V(h??l),Le=G?ei:ii,O=e.jsxDEV(li,{children:[e.jsxDEV(_,{as:"span",children:ue},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:237,columnNumber:7},this),g&&g.id!==(t==null?void 0:t.id)&&e.jsxDEV(ui,{type:"button",onClick:()=>z(g.id),children:v(G?"к текущему периоду":"к текущему")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:239,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:236,columnNumber:5},this),K=e.jsxDEV(ci,{$hasActual:h!=null,children:[e.jsxDEV(Le,{as:"span",bold:!1,children:Ie},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:252,columnNumber:7},this),e.jsxDEV(mi,{forwardedAs:"span",children:h==null?`${j}, план`:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:255,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:251,columnNumber:5},this),ce=h==null?e.jsxDEV(T,{forwardedAs:"span",children:"факта ещё нет"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:262,columnNumber:7},this):U!=null&&e.jsxDEV(T,{forwardedAs:"span",medium:!0,$tone:X,children:v(`${U}% плана`)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:265,columnNumber:9},this),$=d&&e.jsxDEV(ve,{"aria-label":d.label,contentLeft:e.jsxDEV(ri,{size:"xs","aria-hidden":"true"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:273,columnNumber:20},this),onClick:()=>d.onClick(),pin:"circle-circle",size:"xs",square:!0,type:"button",view:"accent"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:271,columnNumber:5},this),Y=e.jsxDEV(Ee,{$size:r,children:e.jsxDEV(Te,{ariaLabel:B,data:le,series:ki,height:"100%",currentId:g==null?void 0:g.id,selectedId:(t==null?void 0:t.id)??null,onSelect:z,onBoundaryNavigate:w?m=>{const N=c[E+(m<0?-1:le.length)];N&&z(N.id)}:void 0,reference:{value:l,label:w?void 0:"План"},barRadius:b,barWidth:`${x}%`,minPointSize:4,mutedColor:ze,selectedGlow:.35,mutedOpacity:k,showValueLabels:ie,showGrid:!1,showYAxis:!1,tooltip:_e,formatValue:V,formatTooltipValue:m=>y(V(m),j)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:284,columnNumber:7},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:283,columnNumber:5},this);return e.jsxDEV(Ve,{$size:r,$radius:P,$accent:u,$glow:p,$hasAction:!!d,"aria-label":B,children:[e.jsxDEV(De,{children:[e.jsxDEV(ai,{children:e.jsxDEV(qe,{variant:"BodyM",bold:!0,lines:2,role:"heading","aria-level":4,tooltipText:B,children:v(B)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:332,columnNumber:11},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:331,columnNumber:9},this),(n||ae)&&e.jsxDEV(ni,{children:n?e.jsxDEV(Me,{...n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:346,columnNumber:15},this):e.jsxDEV(oi,{forwardedAs:"span",children:ae},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:348,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:344,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:330,columnNumber:7},this),w&&e.jsxDEV(e.Fragment,{children:[Number.isFinite(l)&&e.jsxDEV(si,{children:e.jsxDEV(_,{as:"span",children:["План ",e.jsxDEV(di,{forwardedAs:"span",bold:!0,children:V(l)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:361,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:359,columnNumber:15},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:358,columnNumber:13},this),Y,e.jsxDEV(ye,{children:[K,$,e.jsxDEV(ti,{children:[O,L&&l===0?e.jsxDEV(T,{forwardedAs:"span",medium:!0,$tone:X,children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:374,columnNumber:17},this):ce]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:371,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:368,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:356,columnNumber:9},this),G&&e.jsxDEV(e.Fragment,{children:[e.jsxDEV(Se,{children:[O,K]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:386,columnNumber:11},this),Y,e.jsxDEV(bi,{label:ue,actual:h,target:l,deviation:I,completion:U,tone:X,unit:j},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:391,columnNumber:11},this),$&&e.jsxDEV(he,{children:$},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:401,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:385,columnNumber:9},this),r==="m"&&e.jsxDEV(je,{children:[Y,e.jsxDEV($e,{children:[O,K,e.jsxDEV("div",{children:[ce,L&&e.jsxDEV(T,{children:L},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:414,columnNumber:17},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:411,columnNumber:13},this),$&&e.jsxDEV(he,{children:$},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:418,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:408,columnNumber:11},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:406,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/PeriodPlanCard/PeriodPlanCard.tsx",lineNumber:322,columnNumber:5},this)}try{xe.displayName="PeriodPlanCard",xe.__docgenInfo={description:"Карточка показателя со столбчатым графиком факта и линией плана.",displayName:"PeriodPlanCard",props:{}}}catch{}export{xe as P,q as i,Bi as p};
