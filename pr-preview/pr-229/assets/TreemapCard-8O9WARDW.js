import{r as f,b as e}from"./react-UEdzNlUe.js";import{s as k,c as Y}from"./constants-C6GWE--G.js";import{F as ne,et as se,S as me,dx as de,dw as te,dv as ue}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{c as q,i as ce}from"./chartCardState-Bo247B1I.js";import{w as M,o as le,n as pe,j as S}from"./utils-DxN9DEGO.js";import{w as G,c as H,p as fe,e as ke,C as Ne,k as I,T as K,b as he,u as be,d as xe,E as Ce,l as v,V as Te,f as L,N as ge,i as we,v as ve,h as je,m as Ee,g as Ve}from"./compositionChart-Dt1GiCY6.js";import{q as N,A as De}from"./styled-components-IKYyaUSI.js";import{t as ye}from"./recharts-DQPS5PjI.js";const O={root:"treemap-card"},U=N.div`
  flex: 0 0 ${G}px;
  height: ${H}px;
`,$e=N.button`
  ${fe}
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${k.x3} ${k.x4};
  overflow: hidden;
  border-radius: ${Y.xs};
  font-size: 12px;
  line-height: 18px;
  --treemap-tile-color: ${({$color:r})=>r};
  background-color: var(--treemap-tile-color);
  color: ${ne};
  transition: background-color 160ms ease-out;

  ${({$muted:r})=>!r&&De`
      background-color: color(from var(--treemap-tile-color) srgb r g b / 1);
      color: ${se};

      /* Y в XYZ D65 — относительная яркость. Порог 0.179 даёт больший
         контраст чёрного или белого текста с цветом категории. */
      --treemap-ink: clamp(0, (0.17913 - y) * 10000, 1);
      color: color(
        from var(--treemap-tile-color) xyz-d65 calc(var(--treemap-ink) * 0.9505)
          var(--treemap-ink) calc(var(--treemap-ink) * 1.089)
      );
    `}

  span {
    ${ke}
  }

  b {
    font-size: 14px;
    font-weight: 600;
  }
`,_e=N(U)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${k.x2};
`,j=N(q)`
  grid-area: ${({$area:r})=>r};
  border-radius: ${Y.xs};
`,Be=[me,de,te,ue],W=3,E=f.forwardRef((r,u)=>{if(ce(r)){const{className:n,data:c,headerSelect:s,periodLabel:t,cardRadius:h,accent:b,cardGlow:x,loadState:C,onRetry:T}=r;return e.jsxDEV(Ne,{className:[O.root,n].filter(Boolean).join(" "),size:"m",cardRadius:h,accent:b,cardGlow:x,hasPeriod:!!(s||(t??(c==null?void 0:c.period))),loadState:C,onRetry:T,ref:u,children:e.jsxDEV(I,{children:[e.jsxDEV(_e,{"data-chart-placeholder":"treemap",children:[e.jsxDEV(j,{width:"100%",height:"100%",$area:"a"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:84,columnNumber:13},void 0),e.jsxDEV(j,{width:"100%",height:"100%",$area:"b"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:85,columnNumber:13},void 0),e.jsxDEV(j,{width:"100%",height:"100%",$area:"c"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:86,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:83,columnNumber:11},void 0),e.jsxDEV(K,{"data-chart-placeholder":"total",children:e.jsxDEV(q,{width:"72%",height:k.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:89,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:88,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:82,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:71,columnNumber:7},void 0)}return e.jsxDEV(Pe,{...r,ref:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:96,columnNumber:10},void 0)});E.displayName="TreemapCard";const Pe=f.forwardRef(({data:r,periodLabel:u,headerSelect:n,action:c,digits:s=0,valueDigits:t,maxParts:h,initialSelection:b,cardRadius:x,accent:C,cardGlow:T,className:X},Z)=>{var P;const V=ve(h),m=f.useMemo(()=>he(r.items,Be,V,s),[r.items,s,V]),J=f.useMemo(()=>m.map(({fraction:d})=>({fraction:d})),[m]),D=be(m,b),{active:i,pinnedKey:Q}=D,g=m.reduce((d,w)=>d+w.value,0),{unit:o,previousTotal:y,comparisonLabel:ee}=r,re=(P=n==null?void 0:n.options.find(({value:d})=>d===n.value))==null?void 0:P.label,$=u??re??r.period,_=y===void 0?NaN:g-y,B=Number.isFinite(_)&&m.length>0?[M(pe(_,t),le(o)),ee].filter(Boolean).join(" "):null,ae=({depth:d,index:w,x:ie,y:oe,width:R,height:z})=>{var F;const a=m[w];if(d!==1||!a)return e.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:150,columnNumber:40},void 0);const l=Math.max(1,R-W),p=Math.max(1,z-W),A=i!==void 0&&i.key!==a.key;return e.jsxDEV("foreignObject",{x:ie+(R-l)/2,y:oe+(z-p)/2,width:l,height:p,children:e.jsxDEV($e,{type:"button",title:((F=a.members)==null?void 0:F.join(", "))??a.name,"aria-label":Ve(a,s,o,t),"aria-pressed":Q===a.key,$color:A?Ee(a.color):a.color,$muted:A||a.members!==void 0,...je(D,a.key),children:[l>=48&&p>=42&&e.jsxDEV("span",{children:a.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:170,columnNumber:53},void 0),l>=38&&p>=22&&e.jsxDEV("b",{children:L(a.share,s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:172,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:161,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:155,columnNumber:9},void 0)};return e.jsxDEV(xe,{ref:Z,className:[O.root,X].filter(Boolean).join(" "),title:r.title,size:"m",cardRadius:x,accent:C,cardGlow:T,period:u??r.period,headerSelect:n,children:[e.jsxDEV(I,{children:[e.jsxDEV(U,{children:m.length>0?e.jsxDEV(ye,{width:G,height:H,data:J,dataKey:"fraction",aspectRatio:1.2,content:ae,isAnimationActive:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:194,columnNumber:15},void 0):e.jsxDEV(Ce,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:204,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:192,columnNumber:11},void 0),e.jsxDEV(K,{children:[e.jsxDEV(v,{children:(i==null?void 0:i.name)??($?`Всего ${$}`:"Всего")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:208,columnNumber:13},void 0),e.jsxDEV(Te,{$wide:!0,$percent:!!(o!=null&&o.startsWith("%")),children:[S((i==null?void 0:i.value)??g,t),o&&e.jsxDEV("small",{children:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:213,columnNumber:24},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:211,columnNumber:13},void 0),i?e.jsxDEV(e.Fragment,{children:[e.jsxDEV(v,{children:[e.jsxDEV("b",{children:L(i.share,s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:218,columnNumber:19},void 0)," от итога"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:217,columnNumber:17},void 0),e.jsxDEV(ge,{children:["из ",M(S(g,t),o??"")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:220,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:216,columnNumber:15},void 0):B&&e.jsxDEV(v,{children:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:225,columnNumber:29},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:207,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:191,columnNumber:9},void 0),e.jsxDEV(we,{action:c},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:229,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:180,columnNumber:7},void 0)});try{E.displayName="TreemapCard",E.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{E as T};
