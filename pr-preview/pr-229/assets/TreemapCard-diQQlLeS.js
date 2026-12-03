import{r as C,b as e}from"./react-UEdzNlUe.js";import{s as h,c as Y}from"./constants-D5C7AFMA.js";import{F as oe,d_ as ne,dh as te,dk as de,dj as me,di as ue}from"./@sddsjs/sdds_finai-Cbyj5MhD.js";import{c as q,i as ce}from"./chartCardState-C6b9zRV0.js";import{w as M,o as le,n as pe,j as L}from"./utils-tG4u-YB2.js";import{w as G,c as H,p as Ce,e as he,C as fe,k as I,T as K,b as ke,u as Ne,d as be,E as xe,l as v,V as Te,f as S,N as ge,i as we,v as ve,h as je,m as Ee,g as Ve}from"./compositionChart-CuPtlE0L.js";import{q as f,A as De}from"./styled-components-CxzYahXk.js";import{n as ye}from"./recharts-vTQzgzgJ.js";const O={root:"treemap-card"},U=f.div`
  flex: 0 0 ${G}px;
  height: ${H}px;
`,$e=f.button`
  ${Ce}
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${h.x3} ${h.x4};
  overflow: hidden;
  border-radius: ${Y.xs};
  font-size: 12px;
  line-height: 18px;
  --treemap-tile-color: ${({$color:r})=>r};
  background-color: var(--treemap-tile-color);
  color: ${oe};
  transition: background-color 160ms ease-out;

  ${({$muted:r})=>!r&&De`
      background-color: color(from var(--treemap-tile-color) srgb r g b / 1);
      color: ${ne};

      /* Y в XYZ D65 — относительная яркость. Порог 0.179 даёт больший
         контраст чёрного или белого текста с цветом категории. */
      --treemap-ink: clamp(0, (0.17913 - y) * 10000, 1);
      color: color(
        from var(--treemap-tile-color) xyz-d65 calc(var(--treemap-ink) * 0.9505)
          var(--treemap-ink) calc(var(--treemap-ink) * 1.089)
      );
    `}

  span {
    ${he}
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
`,j=f(q)`
  grid-area: ${({$area:r})=>r};
  border-radius: ${Y.xs};
`,Be=[te,de,me,ue],W=3,E=C.forwardRef((r,u)=>{if(ce(r)){const{className:o,data:c,headerSelect:n,periodLabel:m,cardRadius:k,accent:N,cardGlow:b,loadState:x,onRetry:T}=r;return e.jsxDEV(fe,{className:[O.root,o].filter(Boolean).join(" "),size:"m",cardRadius:k,accent:N,cardGlow:b,hasPeriod:!!(n||(m??(c==null?void 0:c.period))),loadState:x,onRetry:T,ref:u,children:e.jsxDEV(I,{children:[e.jsxDEV(_e,{"data-chart-placeholder":"treemap",children:[e.jsxDEV(j,{width:"100%",height:"100%",$area:"a"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:84,columnNumber:13},void 0),e.jsxDEV(j,{width:"100%",height:"100%",$area:"b"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:85,columnNumber:13},void 0),e.jsxDEV(j,{width:"100%",height:"100%",$area:"c"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:86,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:83,columnNumber:11},void 0),e.jsxDEV(K,{"data-chart-placeholder":"total",children:e.jsxDEV(q,{width:"72%",height:h.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:89,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:88,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:82,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:71,columnNumber:7},void 0)}return e.jsxDEV(Pe,{...r,ref:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:96,columnNumber:10},void 0)});E.displayName="TreemapCard";const Pe=C.forwardRef(({data:r,periodLabel:u,headerSelect:o,action:c,digits:n=0,valueDigits:m,maxParts:k,initialSelection:N,cardRadius:b,accent:x,cardGlow:T,className:X},Z)=>{var P;const V=ve(k),t=C.useMemo(()=>ke(r.items,Be,V,n),[r.items,n,V]),J=C.useMemo(()=>t.map(({fraction:d})=>({fraction:d})),[t]),D=Ne(t,N),{active:i,pinnedKey:Q}=D,g=t.reduce((d,w)=>d+w.value,0),{unit:s,previousTotal:y,comparisonLabel:ee}=r,re=(P=o==null?void 0:o.options.find(({value:d})=>d===o.value))==null?void 0:P.label,$=u??re??r.period,_=y===void 0?NaN:g-y,B=Number.isFinite(_)&&t.length>0?[M(pe(_,m),le(s)),ee].filter(Boolean).join(" "):null,ae=({depth:d,index:w,x:ie,y:se,width:R,height:z})=>{var F;const a=t[w];if(d!==1||!a)return e.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:150,columnNumber:40},void 0);const l=Math.max(1,R-W),p=Math.max(1,z-W),A=i!==void 0&&i.key!==a.key;return e.jsxDEV("foreignObject",{x:ie+(R-l)/2,y:se+(z-p)/2,width:l,height:p,children:e.jsxDEV($e,{type:"button",title:((F=a.members)==null?void 0:F.join(", "))??a.name,"aria-label":Ve(a,n,s,m),"aria-pressed":Q===a.key,$color:A?Ee(a.color):a.color,$muted:A||a.members!==void 0,...je(D,a.key),children:[l>=48&&p>=42&&e.jsxDEV("span",{children:a.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:170,columnNumber:53},void 0),l>=38&&p>=22&&e.jsxDEV("b",{children:S(a.share,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:172,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:161,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:155,columnNumber:9},void 0)};return e.jsxDEV(be,{ref:Z,className:[O.root,X].filter(Boolean).join(" "),title:r.title,size:"m",cardRadius:b,accent:x,cardGlow:T,period:u??r.period,headerSelect:o,children:[e.jsxDEV(I,{children:[e.jsxDEV(U,{children:t.length>0?e.jsxDEV(ye,{width:G,height:H,data:J,dataKey:"fraction",aspectRatio:1.2,content:ae,isAnimationActive:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:194,columnNumber:15},void 0):e.jsxDEV(xe,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:204,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:192,columnNumber:11},void 0),e.jsxDEV(K,{children:[e.jsxDEV(v,{children:(i==null?void 0:i.name)??($?`Всего ${$}`:"Всего")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:208,columnNumber:13},void 0),e.jsxDEV(Te,{$wide:!0,$percent:!!(s!=null&&s.startsWith("%")),children:[L((i==null?void 0:i.value)??g,m),s&&e.jsxDEV("small",{children:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:213,columnNumber:24},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:211,columnNumber:13},void 0),i?e.jsxDEV(e.Fragment,{children:[e.jsxDEV(v,{children:[e.jsxDEV("b",{children:S(i.share,n)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:218,columnNumber:19},void 0)," от итога"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:217,columnNumber:17},void 0),e.jsxDEV(ge,{children:["из ",M(L(g,m),s??"")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:220,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:216,columnNumber:15},void 0):B&&e.jsxDEV(v,{children:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:225,columnNumber:29},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:207,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:191,columnNumber:9},void 0),e.jsxDEV(we,{action:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:229,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:180,columnNumber:7},void 0)});try{E.displayName="TreemapCard",E.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{E as T};
