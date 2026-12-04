import{r as T,b as e}from"./react-UEdzNlUe.js";import{w as F,c as M,p as Q,e as ee,C as re,j as L,T as W,b as ae,u as ie,E as se,k as b,V as te,f as B,N as oe,h as ne,v as me,g as de,m as ue,d as ce}from"./compositionChart-CUm8AJbE.js";import{b as q,i as le,C as pe}from"./chartCardState-D_uhvw8t.js";import{w as S,d as he,c as Ce,b as R}from"./chartUtils-DSf3bq4H.js";import{s as p,c as H}from"./constants-Cmpxmn6w.js";import{F as ke,dO as fe}from"./@sddsjs/sdds_finai-InENm507.js";import{q as h,A as Ne}from"./styled-components-CxzYahXk.js";import{p as be}from"./recharts-l9JGuUYh.js";const xe={root:"treemap-card"},I=h.div`
  flex: 0 0 ${F}px;
  height: ${M}px;
`,Te=h.button`
  ${Q}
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
  color: ${ke};
  transition: background-color 160ms ease-out;

  ${({$muted:r})=>!r&&Ne`
      color: ${fe};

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
    ${ee}
  }

  b {
    font-size: 14px;
    font-weight: 600;
  }
`,ge=h(I)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${p.x2};
`,x=h(q)`
  grid-area: ${({$area:r})=>r};
  border-radius: ${H.xs};
`,A=3,g=T.forwardRef((r,C)=>{const{className:d,data:s,headerSelect:o,periodLabel:u,accent:k}=r;return e.jsxDEV(re,{ref:C,className:[xe.root,d].filter(Boolean).join(" "),size:"m",title:s==null?void 0:s.title,period:u??(s==null?void 0:s.period),headerSelect:o,accent:k,loadState:r.loadState,children:le(r)?e.jsxDEV(pe,{loadState:r.loadState,onRetry:r.onRetry,children:e.jsxDEV(L,{children:[e.jsxDEV(ge,{"data-chart-placeholder":"treemap",children:[e.jsxDEV(x,{width:"100%",height:"100%",$area:"a"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:71,columnNumber:15},void 0),e.jsxDEV(x,{width:"100%",height:"100%",$area:"b"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:72,columnNumber:15},void 0),e.jsxDEV(x,{width:"100%",height:"100%",$area:"c"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:73,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:70,columnNumber:13},void 0),e.jsxDEV(W,{"data-chart-placeholder":"total",children:e.jsxDEV(q,{width:"72%",height:p.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:76,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:75,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:69,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:68,columnNumber:9},void 0):e.jsxDEV(we,{...r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:81,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:57,columnNumber:5},void 0)});g.displayName="TreemapCard";function we({data:r,periodLabel:C,headerSelect:d,action:s,shareDigits:o=0,valueDigits:u,maxParts:k,initialSelection:K}){var y;const w=me(k),n=T.useMemo(()=>ae(r.items,w,o),[r.items,o,w]),O=T.useMemo(()=>n.map(({fraction:m})=>({fraction:m})),[n]),v=ie(n,K),{active:i,pinnedKey:U}=v,f=n.reduce((m,N)=>m+N.value,0),{unit:t,previousTotal:j,comparisonLabel:Y}=r,G=(y=d==null?void 0:d.options.find(({value:m})=>m===d.value))==null?void 0:y.label,E=C??G??r.period,V=j===void 0?NaN:f-j,D=Number.isFinite(V)&&n.length>0?[S(Ce(V,u),he(t)),Y].filter(Boolean).join(" "):null,X=({depth:m,index:N,x:Z,y:J,width:$,height:_})=>{var z;const a=n[N];if(m!==1||!a)return e.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:130,columnNumber:38},this);const c=Math.max(1,$-A),l=Math.max(1,_-A),P=i!==void 0&&i.key!==a.key;return e.jsxDEV("foreignObject",{x:Z+($-c)/2,y:J+(_-l)/2,width:c,height:l,children:e.jsxDEV(Te,{type:"button",title:((z=a.members)==null?void 0:z.join(", "))??a.name,"aria-label":ce(a,o,t,u),"aria-pressed":U===a.key,$color:P?ue(a.color):a.color,$muted:P||a.members!==void 0,...de(v,a.key),children:[c>=48&&l>=42&&e.jsxDEV("span",{children:a.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:150,columnNumber:51},this),c>=38&&l>=22&&e.jsxDEV("b",{children:B(a.share,o)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:152,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:141,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:135,columnNumber:7},this)};return e.jsxDEV(e.Fragment,{children:[e.jsxDEV(L,{children:[e.jsxDEV(I,{children:n.length>0?e.jsxDEV(be,{width:F,height:M,data:O,dataKey:"fraction",aspectRatio:1.2,content:X,isAnimationActive:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:164,columnNumber:13},this):e.jsxDEV(se,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:174,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:162,columnNumber:9},this),e.jsxDEV(W,{children:[e.jsxDEV(b,{children:(i==null?void 0:i.name)??(E?`Всего ${E}`:"Всего")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:178,columnNumber:11},this),e.jsxDEV(te,{$wide:!0,$percent:!!(t!=null&&t.startsWith("%")),children:[R((i==null?void 0:i.value)??f,u),t&&e.jsxDEV("small",{children:t},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:183,columnNumber:22},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:181,columnNumber:11},this),i?e.jsxDEV(e.Fragment,{children:[e.jsxDEV(b,{children:[e.jsxDEV("b",{children:B(i.share,o)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:188,columnNumber:17},this)," от итога"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:187,columnNumber:15},this),e.jsxDEV(oe,{children:["из ",S(R(f,u),t??"")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:190,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:186,columnNumber:13},this):D&&e.jsxDEV(b,{children:D},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:195,columnNumber:27},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:177,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:161,columnNumber:7},this),e.jsxDEV(ne,{action:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:199,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:160,columnNumber:5},this)}try{g.displayName="TreemapCard",g.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{g as T};
