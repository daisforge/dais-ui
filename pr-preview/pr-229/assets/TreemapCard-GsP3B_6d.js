import{r as A,b as e}from"./react-UEdzNlUe.js";import{w as F,c as L,p as Z,e as J,u as Q,v as ee,C as re,j as M,T as W,b as ae,E as ie,k as x,V as se,f as z,N as te,h as oe,g as ne,m as me,d as de}from"./compositionChart-LZ9TTCep.js";import{b as q,i as ue,C as ce}from"./chartCardState-CJ_4bfUX.js";import{w as B,d as le,c as pe,b as S}from"./chartUtils-D6CK-kAG.js";import{s as p,c as H}from"./constants-Cn9HIX1x.js";import{F as he,d_ as Ce}from"./@sddsjs/sdds_finai-Dje_i9XU.js";import{q as h,A as ke}from"./styled-components-CxzYahXk.js";import{p as fe}from"./recharts-l9JGuUYh.js";const Ne={root:"treemap-card"},I=h.div`
  flex: 0 0 ${F}px;
  height: ${L}px;
`,be=h.button`
  ${Z}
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
`,R=3,g=A.forwardRef((r,C)=>{const{className:m,data:t,headerSelect:u,periodLabel:d,accent:k}=r,i=ue(r),f=Q(i?void 0:r.data.items,ee(r.maxParts),r.shareDigits??0);return e.jsxDEV(re,{ref:C,className:[Ne.root,m].filter(Boolean).join(" "),size:"m",title:t==null?void 0:t.title,period:d??(t==null?void 0:t.period),headerSelect:u,accent:k,loadState:r.loadState,children:i?e.jsxDEV(ce,{loadState:r.loadState,onRetry:r.onRetry,children:e.jsxDEV(M,{children:[e.jsxDEV(xe,{"data-chart-placeholder":"treemap",children:[e.jsxDEV(T,{width:"100%",height:"100%",$area:"a"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:78,columnNumber:15},void 0),e.jsxDEV(T,{width:"100%",height:"100%",$area:"b"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:79,columnNumber:15},void 0),e.jsxDEV(T,{width:"100%",height:"100%",$area:"c"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:80,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:77,columnNumber:13},void 0),e.jsxDEV(W,{"data-chart-placeholder":"total",children:e.jsxDEV(q,{width:"72%",height:p.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:83,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:82,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:76,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:75,columnNumber:9},void 0):e.jsxDEV(Te,{...r,parts:f},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:88,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:64,columnNumber:5},void 0)});g.displayName="TreemapCard";function Te({data:r,periodLabel:C,headerSelect:m,action:t,shareDigits:u=0,valueDigits:d,initialSelection:k,parts:i}){var D;const f=A.useMemo(()=>i.map(({fraction:n})=>({fraction:n})),[i]),w=ae(i,k),{active:s,pinnedKey:K}=w,N=i.reduce((n,b)=>n+b.value,0),{unit:o,previousTotal:v,comparisonLabel:U}=r,Y=(D=m==null?void 0:m.options.find(({value:n})=>n===m.value))==null?void 0:D.label,j=C??Y??r.period,E=v===void 0?NaN:N-v,V=Number.isFinite(E)&&i.length>0?[B(pe(E,d),le(o)),U].filter(Boolean).join(" "):null,G=({depth:n,index:b,x:O,y:X,width:y,height:$})=>{var P;const a=i[b];if(n!==1||!a)return e.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:132,columnNumber:38},this);const c=Math.max(1,y-R),l=Math.max(1,$-R),_=s!==void 0&&s.key!==a.key;return e.jsxDEV("foreignObject",{x:O+(y-c)/2,y:X+($-l)/2,width:c,height:l,children:e.jsxDEV(be,{type:"button",title:((P=a.members)==null?void 0:P.join(", "))??a.name,"aria-label":de(a,u,o,d),"aria-pressed":K===a.key,$color:_?me(a.color):a.color,$muted:_||a.members!==void 0,...ne(w,a.key),children:[c>=48&&l>=42&&e.jsxDEV("span",{children:a.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:152,columnNumber:51},this),c>=38&&l>=22&&e.jsxDEV("b",{children:z(a.share,u)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:154,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:143,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:137,columnNumber:7},this)};return e.jsxDEV(e.Fragment,{children:[e.jsxDEV(M,{children:[e.jsxDEV(I,{children:i.length>0?e.jsxDEV(fe,{width:F,height:L,data:f,dataKey:"fraction",aspectRatio:1.2,content:G,isAnimationActive:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:166,columnNumber:13},this):e.jsxDEV(ie,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:176,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:164,columnNumber:9},this),e.jsxDEV(W,{children:[e.jsxDEV(x,{children:(s==null?void 0:s.name)??(j?`Всего ${j}`:"Всего")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:180,columnNumber:11},this),e.jsxDEV(se,{$wide:!0,$percent:!!(o!=null&&o.startsWith("%")),children:[S((s==null?void 0:s.value)??N,d),o&&e.jsxDEV("small",{children:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:185,columnNumber:22},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:183,columnNumber:11},this),s?e.jsxDEV(e.Fragment,{children:[e.jsxDEV(x,{children:[e.jsxDEV("b",{children:z(s.share,u)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:190,columnNumber:17},this)," от итога"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:189,columnNumber:15},this),e.jsxDEV(te,{children:["из ",B(S(N,d),o??"")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:192,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:188,columnNumber:13},this):V&&e.jsxDEV(x,{children:V},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:197,columnNumber:27},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:179,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:163,columnNumber:7},this),e.jsxDEV(oe,{action:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:201,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:162,columnNumber:5},this)}try{g.displayName="TreemapCard",g.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{g as T};
