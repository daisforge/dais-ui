import{r as C,b as e}from"./react-UEdzNlUe.js";import{w as Y,c as q,p as oe,e as ne,C as te,k as G,T as H,b as de,u as me,d as ue,E as ce,l as v,V as le,f as M,N as pe,i as Ce,v as he,h as fe,m as ke,g as Ne}from"./compositionChart-n5Y_96Mf.js";import{c as I,i as be}from"./chartCardState-TgyntpDb.js";import{w as L,d as xe,c as Te,b as S}from"./chartUtils-BBp4vsx5.js";import{s as h,c as K}from"./constants-BFl4eytV.js";import{F as ge,d_ as we,dh as ve,dk as je,dj as Ee,di as Ve}from"./@sddsjs/sdds_finai-CVC5YMFI.js";import{q as f,A as De}from"./styled-components-CxzYahXk.js";import{n as ye}from"./recharts-vTQzgzgJ.js";const O={root:"treemap-card"},U=f.div`
  flex: 0 0 ${Y}px;
  height: ${q}px;
`,$e=f.button`
  ${oe}
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${h.x3} ${h.x4};
  overflow: hidden;
  border-radius: ${K.xs};
  font-size: 12px;
  line-height: 18px;
  --treemap-tile-color: ${({$color:r})=>r};
  background-color: var(--treemap-tile-color);
  color: ${ge};
  transition: background-color 160ms ease-out;

  ${({$muted:r})=>!r&&De`
      background-color: color(from var(--treemap-tile-color) srgb r g b / 1);
      color: ${we};

      /* Y в XYZ D65 — относительная яркость. Порог 0.179 даёт больший
         контраст чёрного или белого текста с цветом категории. */
      --treemap-ink: clamp(0, (0.17913 - y) * 10000, 1);
      color: color(
        from var(--treemap-tile-color) xyz-d65 calc(var(--treemap-ink) * 0.9505)
          var(--treemap-ink) calc(var(--treemap-ink) * 1.089)
      );
    `}

  span {
    ${ne}
  }

  b {
    font-size: 14px;
    font-weight: 600;
  }
`,_e=f(U)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${h.x2};
`,j=f(I)`
  grid-area: ${({$area:r})=>r};
  border-radius: ${K.xs};
`,Be=[ve,je,Ee,Ve],W=3,E=C.forwardRef((r,u)=>{if(be(r)){const{className:o,data:c,headerSelect:n,periodLabel:m,cardRadius:k,accent:N,cardGlow:b,loadState:x,onRetry:T}=r;return e.jsxDEV(te,{className:[O.root,o].filter(Boolean).join(" "),size:"m",cardRadius:k,accent:N,cardGlow:b,hasPeriod:!!(n||(m??(c==null?void 0:c.period))),loadState:x,onRetry:T,ref:u,children:e.jsxDEV(G,{children:[e.jsxDEV(_e,{"data-chart-placeholder":"treemap",children:[e.jsxDEV(j,{width:"100%",height:"100%",$area:"a"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:82,columnNumber:13},void 0),e.jsxDEV(j,{width:"100%",height:"100%",$area:"b"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:83,columnNumber:13},void 0),e.jsxDEV(j,{width:"100%",height:"100%",$area:"c"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:84,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:81,columnNumber:11},void 0),e.jsxDEV(H,{"data-chart-placeholder":"total",children:e.jsxDEV(I,{width:"72%",height:h.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:87,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:86,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:80,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:69,columnNumber:7},void 0)}return e.jsxDEV(Pe,{...r,ref:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:94,columnNumber:10},void 0)});E.displayName="TreemapCard";const Pe=C.forwardRef(({data:r,periodLabel:u,headerSelect:o,action:c,digits:n=0,valueDigits:m,maxParts:k,initialSelection:N,cardRadius:b,accent:x,cardGlow:T,className:X},Z)=>{var P;const V=he(k),t=C.useMemo(()=>de(r.items,Be,V,n),[r.items,n,V]),J=C.useMemo(()=>t.map(({fraction:d})=>({fraction:d})),[t]),D=me(t,N),{active:i,pinnedKey:Q}=D,g=t.reduce((d,w)=>d+w.value,0),{unit:s,previousTotal:y,comparisonLabel:ee}=r,re=(P=o==null?void 0:o.options.find(({value:d})=>d===o.value))==null?void 0:P.label,$=u??re??r.period,_=y===void 0?NaN:g-y,B=Number.isFinite(_)&&t.length>0?[L(Te(_,m),xe(s)),ee].filter(Boolean).join(" "):null,ae=({depth:d,index:w,x:ie,y:se,width:R,height:z})=>{var F;const a=t[w];if(d!==1||!a)return e.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:148,columnNumber:40},void 0);const l=Math.max(1,R-W),p=Math.max(1,z-W),A=i!==void 0&&i.key!==a.key;return e.jsxDEV("foreignObject",{x:ie+(R-l)/2,y:se+(z-p)/2,width:l,height:p,children:e.jsxDEV($e,{type:"button",title:((F=a.members)==null?void 0:F.join(", "))??a.name,"aria-label":Ne(a,n,s,m),"aria-pressed":Q===a.key,$color:A?ke(a.color):a.color,$muted:A||a.members!==void 0,...fe(D,a.key),children:[l>=48&&p>=42&&e.jsxDEV("span",{children:a.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:168,columnNumber:53},void 0),l>=38&&p>=22&&e.jsxDEV("b",{children:M(a.share,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:170,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:159,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:153,columnNumber:9},void 0)};return e.jsxDEV(ue,{ref:Z,className:[O.root,X].filter(Boolean).join(" "),title:r.title,size:"m",cardRadius:b,accent:x,cardGlow:T,period:u??r.period,headerSelect:o,children:[e.jsxDEV(G,{children:[e.jsxDEV(U,{children:t.length>0?e.jsxDEV(ye,{width:Y,height:q,data:J,dataKey:"fraction",aspectRatio:1.2,content:ae,isAnimationActive:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:192,columnNumber:15},void 0):e.jsxDEV(ce,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:202,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:190,columnNumber:11},void 0),e.jsxDEV(H,{children:[e.jsxDEV(v,{children:(i==null?void 0:i.name)??($?`Всего ${$}`:"Всего")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:206,columnNumber:13},void 0),e.jsxDEV(le,{$wide:!0,$percent:!!(s!=null&&s.startsWith("%")),children:[S((i==null?void 0:i.value)??g,m),s&&e.jsxDEV("small",{children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:211,columnNumber:24},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:209,columnNumber:13},void 0),i?e.jsxDEV(e.Fragment,{children:[e.jsxDEV(v,{children:[e.jsxDEV("b",{children:M(i.share,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:216,columnNumber:19},void 0)," от итога"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:215,columnNumber:17},void 0),e.jsxDEV(pe,{children:["из ",L(S(g,m),s??"")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:218,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:214,columnNumber:15},void 0):B&&e.jsxDEV(v,{children:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:223,columnNumber:29},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:205,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:189,columnNumber:9},void 0),e.jsxDEV(Ce,{action:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:227,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:178,columnNumber:7},void 0)});try{E.displayName="TreemapCard",E.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{E as T};
