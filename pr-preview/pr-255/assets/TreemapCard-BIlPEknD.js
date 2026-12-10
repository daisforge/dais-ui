import{r as R,b as e}from"./react-UEdzNlUe.js";import{w as A,c as F,p as X,e as J,u as Q,v as ee,C as re,j as M,T as W,b as ae,E as ie,k as x,V as se,f as z,N as te,h as oe,g as ne,m as me,d as de}from"./compositionChart-DsAhVsWb.js";import{b as q,i as ue,C as le}from"./chartCardState-BneICYqy.js";import{w as B,d as ce,a as pe,f as S}from"./chartUtils-CRArHKaZ.js";import{s as p,c as H}from"./constants-l3qHCBZY.js";import{F as he,dZ as Ce}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as h,A as ke}from"./styled-components-BPgNlLKU.js";import{T as fe}from"./recharts-C59ZLSbH.js";const Ne={root:"treemap-card"},I=h.div`
  flex: 0 0 ${A}px;
  height: ${F}px;
  max-height: 100%;

  .recharts-wrapper,
  .recharts-surface {
    max-height: 100%;
  }
`,be=h.button`
  ${X}
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${p.x3} ${p.x4};
  overflow: hidden;
  border-radius: ${H.xs};
  font-size: 12px;
  line-height: 18px;
  --treemap-tile-color: ${({$color:r})=>r};
  background-color: var(--treemap-tile-color);
  color: ${he};
  transition: background-color 160ms ease-out;

  ${({$muted:r})=>!r&&ke`
      color: ${Ce};

      @supports (color: color(from red xyz-d65 x y z)) {
        background-color: color(from var(--treemap-tile-color) srgb r g b / 1);
        /* Y в XYZ D65 — относительная яркость. Порог 0.179 даёт больший
           контраст чёрного или белого текста с цветом категории. */
        --treemap-ink: clamp(0, (0.17913 - y) * 10000, 1);
        color: color(
          from var(--treemap-tile-color) xyz-d65
            calc(var(--treemap-ink) * 0.9505) var(--treemap-ink)
            calc(var(--treemap-ink) * 1.089)
        );
      }
    `}

  span {
    ${J}
  }

  b {
    font-size: 14px;
    font-weight: 600;
  }
`,xe=h(I)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${p.x2};
`,T=h(q)`
  grid-area: ${({$area:r})=>r};
  border-radius: ${H.xs};
`,L=3,g=R.forwardRef((r,C)=>{const{className:m,data:t,headerSelect:u,periodLabel:d,accent:k}=r,i=ue(r),f=Q(i?void 0:r.data.items,ee(r.maxParts),r.shareDigits??0);return e.jsxDEV(re,{ref:C,className:[Ne.root,m].filter(Boolean).join(" "),size:"m",title:t==null?void 0:t.title,titleLines:r.titleLines,titleTooltipProps:r.titleTooltipProps,period:d??(t==null?void 0:t.period),headerSelect:u,accent:k,loadState:r.loadState,children:i?e.jsxDEV(le,{loadState:r.loadState,onRetry:r.onRetry,children:e.jsxDEV(M,{children:[e.jsxDEV(xe,{"data-chart-placeholder":"treemap",children:[e.jsxDEV(T,{width:"100%",height:"100%",$area:"a"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:80,columnNumber:15},void 0),e.jsxDEV(T,{width:"100%",height:"100%",$area:"b"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:81,columnNumber:15},void 0),e.jsxDEV(T,{width:"100%",height:"100%",$area:"c"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:82,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:79,columnNumber:13},void 0),e.jsxDEV(W,{"data-chart-placeholder":"total",children:e.jsxDEV(q,{width:"72%",height:p.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:85,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:84,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:78,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:77,columnNumber:9},void 0):e.jsxDEV(Te,{...r,parts:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:90,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:64,columnNumber:5},void 0)});g.displayName="TreemapCard";function Te({data:r,periodLabel:C,headerSelect:m,action:t,shareDigits:u=0,valueDigits:d,initialSelection:k,parts:i}){var D;const f=R.useMemo(()=>i.map(({fraction:n})=>({fraction:n})),[i]),w=ae(i,k),{active:s,pinnedKey:K}=w,N=i.reduce((n,b)=>n+b.value,0),{unit:o,previousTotal:v,comparisonLabel:U}=r,Y=(D=m==null?void 0:m.options.find(({value:n})=>n===m.value))==null?void 0:D.label,j=C??Y??r.period,E=v===void 0?NaN:N-v,V=Number.isFinite(E)&&i.length>0?[B(pe(E,d),ce(o)),U].filter(Boolean).join(" "):null,Z=({depth:n,index:b,x:G,y:O,width:y,height:$})=>{var _;const a=i[b];if(n!==1||!a)return e.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:134,columnNumber:38},this);const l=Math.max(1,y-L),c=Math.max(1,$-L),P=s!==void 0&&s.key!==a.key;return e.jsxDEV("foreignObject",{x:G+(y-l)/2,y:O+($-c)/2,width:l,height:c,children:e.jsxDEV(be,{type:"button",title:((_=a.members)==null?void 0:_.join(", "))??a.name,"aria-label":de(a,u,o,d),"aria-pressed":K===a.key,$color:P?me(a.color):a.color,$muted:P||a.members!==void 0,...ne(w,a.key),children:[l>=48&&c>=42&&e.jsxDEV("span",{children:a.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:154,columnNumber:51},this),l>=38&&c>=22&&e.jsxDEV("b",{children:z(a.share,u)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:156,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:145,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:139,columnNumber:7},this)};return e.jsxDEV(e.Fragment,{children:[e.jsxDEV(M,{children:[e.jsxDEV(I,{children:i.length>0?e.jsxDEV(fe,{width:A,height:F,data:f,dataKey:"fraction",aspectRatio:1.2,content:Z,isAnimationActive:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:168,columnNumber:13},this):e.jsxDEV(ie,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:178,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:166,columnNumber:9},this),e.jsxDEV(W,{children:[e.jsxDEV(x,{children:(s==null?void 0:s.name)??(j?`Всего ${j}`:"Всего")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:182,columnNumber:11},this),e.jsxDEV(se,{$wide:!0,$percent:!!(o!=null&&o.startsWith("%")),children:[S((s==null?void 0:s.value)??N,d),o&&e.jsxDEV("small",{children:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:187,columnNumber:22},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:185,columnNumber:11},this),s?e.jsxDEV(e.Fragment,{children:[e.jsxDEV(x,{children:[e.jsxDEV("b",{children:z(s.share,u)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:192,columnNumber:17},this)," от итога"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:191,columnNumber:15},this),e.jsxDEV(te,{children:["из ",B(S(N,d),o??"")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:194,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:190,columnNumber:13},this):V&&e.jsxDEV(x,{children:V},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:199,columnNumber:27},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:181,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:165,columnNumber:7},this),e.jsxDEV(oe,{action:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:203,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:164,columnNumber:5},this)}try{g.displayName="TreemapCard",g.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{g as T};
