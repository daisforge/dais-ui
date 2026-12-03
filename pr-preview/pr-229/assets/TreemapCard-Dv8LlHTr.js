import{r as p,b as e}from"./react-UEdzNlUe.js";import{s as f,c as Y}from"./constants-C6GWE--G.js";import{F as oe,et as ne,S as se,dx as me,dw as de,dv as te}from"./@sddsjs/sdds_finai-CTcnfA4b.js";import{c as q,i as ue}from"./chartCardState-BLe_Ylj-.js";import{w as M,o as le,n as ce,j as S}from"./utils-DLOB_mnJ.js";import{w as G,c as H,p as pe,e as fe,C as ke,k as I,T as K,b as Ne,u as he,d as be,E as xe,l as v,V as Ce,f as L,N as Te,i as ge,v as we,h as ve,m as je,g as Ee}from"./compositionChart-CJCSxpGG.js";import{q as k,A as De}from"./styled-components-IKYyaUSI.js";import{t as Ve}from"./recharts-DQPS5PjI.js";const O={root:"treemap-card"},U=k.div`
  flex: 0 0 ${G}px;
  height: ${H}px;
`,ye=k.button`
  ${pe}
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${f.x3} ${f.x4};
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
    ${fe}
  }

  b {
    font-size: 14px;
    font-weight: 600;
  }
`,$e=k(U)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${f.x2};
`,j=k(q)`
  grid-area: ${({$area:r})=>r};
  border-radius: ${Y.xs};
`,_e=[se,me,de,te],W=3,E=p.forwardRef((r,t)=>{if(ue(r)){const{className:n,data:u,headerSelect:s,periodLabel:N,cardRadius:h,accent:b,cardGlow:x,loadState:C,onRetry:T}=r;return e.jsxDEV(ke,{className:[O.root,n].filter(Boolean).join(" "),size:"m",cardRadius:h,accent:b,cardGlow:x,hasPeriod:!!(s||(N??(u==null?void 0:u.period))),loadState:C,onRetry:T,ref:t,children:e.jsxDEV(I,{children:[e.jsxDEV($e,{"data-chart-placeholder":"treemap",children:[e.jsxDEV(j,{width:"100%",height:"100%",$area:"a"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:84,columnNumber:13},void 0),e.jsxDEV(j,{width:"100%",height:"100%",$area:"b"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:85,columnNumber:13},void 0),e.jsxDEV(j,{width:"100%",height:"100%",$area:"c"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:86,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:83,columnNumber:11},void 0),e.jsxDEV(K,{"data-chart-placeholder":"total",children:e.jsxDEV(q,{width:"72%",height:f.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:89,columnNumber:13},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:88,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:82,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:71,columnNumber:7},void 0)}return e.jsxDEV(Be,{...r,ref:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:96,columnNumber:10},void 0)});E.displayName="TreemapCard";const Be=p.forwardRef(({data:r,periodLabel:t,headerSelect:n,action:u,digits:s=0,maxParts:N,initialSelection:h,cardRadius:b,accent:x,cardGlow:C,className:T},X)=>{var P;const D=we(N),m=p.useMemo(()=>Ne(r.items,_e,D,s),[r.items,s,D]),Z=p.useMemo(()=>m.map(({fraction:d})=>({fraction:d})),[m]),V=he(m,h),{active:i,pinnedKey:J}=V,g=m.reduce((d,w)=>d+w.value,0),{unit:o,previousTotal:y,comparisonLabel:Q}=r,ee=(P=n==null?void 0:n.options.find(({value:d})=>d===n.value))==null?void 0:P.label,$=t??ee??r.period,_=y===void 0?NaN:g-y,B=Number.isFinite(_)&&m.length>0?[M(ce(_),le(o)),Q].filter(Boolean).join(" "):null,re=({depth:d,index:w,x:ae,y:ie,width:R,height:z})=>{var F;const a=m[w];if(d!==1||!a)return e.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:146,columnNumber:40},void 0);const l=Math.max(1,R-W),c=Math.max(1,z-W),A=i!==void 0&&i.key!==a.key;return e.jsxDEV("foreignObject",{x:ae+(R-l)/2,y:ie+(z-c)/2,width:l,height:c,children:e.jsxDEV(ye,{type:"button",title:((F=a.members)==null?void 0:F.join(", "))??a.name,"aria-label":Ee(a,s,o),"aria-pressed":J===a.key,$color:A?je(a.color):a.color,$muted:A||a.members!==void 0,...ve(V,a.key),children:[l>=48&&c>=42&&e.jsxDEV("span",{children:a.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:166,columnNumber:53},void 0),l>=38&&c>=22&&e.jsxDEV("b",{children:L(a.share,s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:168,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:157,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:151,columnNumber:9},void 0)};return e.jsxDEV(be,{ref:X,className:[O.root,T].filter(Boolean).join(" "),title:r.title,size:"m",cardRadius:b,accent:x,cardGlow:C,period:t??r.period,headerSelect:n,children:[e.jsxDEV(I,{children:[e.jsxDEV(U,{children:m.length>0?e.jsxDEV(Ve,{width:G,height:H,data:Z,dataKey:"fraction",aspectRatio:1.2,content:re,isAnimationActive:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:190,columnNumber:15},void 0):e.jsxDEV(xe,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:200,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:188,columnNumber:11},void 0),e.jsxDEV(K,{children:[e.jsxDEV(v,{children:(i==null?void 0:i.name)??($?`Всего ${$}`:"Всего")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:204,columnNumber:13},void 0),e.jsxDEV(Ce,{$wide:!0,$percent:!!(o!=null&&o.startsWith("%")),children:[S((i==null?void 0:i.value)??g),o&&e.jsxDEV("small",{children:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:209,columnNumber:24},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:207,columnNumber:13},void 0),i?e.jsxDEV(e.Fragment,{children:[e.jsxDEV(v,{children:[e.jsxDEV("b",{children:L(i.share,s)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:214,columnNumber:19},void 0)," от итога"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:213,columnNumber:17},void 0),e.jsxDEV(Te,{children:["из ",M(S(g),o??"")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:216,columnNumber:17},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:212,columnNumber:15},void 0):B&&e.jsxDEV(v,{children:B},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:219,columnNumber:29},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:203,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:187,columnNumber:9},void 0),e.jsxDEV(ge,{action:u},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:223,columnNumber:9},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/TreemapCard/TreemapCard.tsx",lineNumber:176,columnNumber:7},void 0)});try{E.displayName="TreemapCard",E.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{E as T};
