import{r as w,b as e}from"./react-UEdzNlUe.js";import{w as M,c as L,p as Q,e as ee,C as re,j as W,T as q,b as ae,u as ie,E as se,k as T,V as oe,f as R,N as te,h as ne,v as me,g as de,m as ue,d as ce}from"./compositionChart-Bmr-UAXr.js";import{b as G,i as le,C as pe}from"./chartCardState-D4Aui0jh.js";import{w as S,d as he,c as Ce,b as A}from"./chartUtils-DSf3bq4H.js";import{s as h,c as H}from"./constants-Cmpxmn6w.js";import{F as ke,dO as fe}from"./@sddsjs/sdds_finai-InENm507.js";import{q as C,A as Ne}from"./styled-components-CxzYahXk.js";import{p as be}from"./recharts-l9JGuUYh.js";const xe={root:"treemap-card"},I=C.div`
  flex: 0 0 ${M}px;
  height: ${L}px;
`,Te=C.button`
  ${Q}
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${h.x3} ${h.x4};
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
`,ge=C(I)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${h.x2};
`,g=C(G)`
  grid-area: ${({$area:r})=>r};
  border-radius: ${H.xs};
`,F=3,v=w.forwardRef((r,k)=>{const{className:d,data:s,headerSelect:t,periodLabel:u,cardRadius:f,accent:N,cardGlow:c}=r;return e.jsxDEV(re,{ref:k,className:[xe.root,d].filter(Boolean).join(" "),size:"m",title:s==null?void 0:s.title,period:u??(s==null?void 0:s.period),headerSelect:t,cardRadius:f,accent:N,cardGlow:c,loadState:r.loadState,children:le(r)?e.jsxDEV(pe,{loadState:r.loadState,onRetry:r.onRetry,children:e.jsxDEV(W,{children:[e.jsxDEV(ge,{"data-chart-placeholder":"treemap",children:[e.jsxDEV(g,{width:"100%",height:"100%",$area:"a"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:81,columnNumber:15},void 0),e.jsxDEV(g,{width:"100%",height:"100%",$area:"b"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:82,columnNumber:15},void 0),e.jsxDEV(g,{width:"100%",height:"100%",$area:"c"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:83,columnNumber:15},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:80,columnNumber:13},void 0),e.jsxDEV(q,{"data-chart-placeholder":"total",children:e.jsxDEV(G,{width:"72%",height:h.x20},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:86,columnNumber:15},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:85,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:79,columnNumber:11},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:78,columnNumber:9},void 0):e.jsxDEV(we,{...r},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:91,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:65,columnNumber:5},void 0)});v.displayName="TreemapCard";function we({data:r,periodLabel:k,headerSelect:d,action:s,shareDigits:t=0,valueDigits:u,maxParts:f,initialSelection:N}){var $;const c=me(f),n=w.useMemo(()=>ae(r.items,c,t),[r.items,t,c]),K=w.useMemo(()=>n.map(({fraction:m})=>({fraction:m})),[n]),j=ie(n,N),{active:i,pinnedKey:O}=j,b=n.reduce((m,x)=>m+x.value,0),{unit:o,previousTotal:E,comparisonLabel:U}=r,Y=($=d==null?void 0:d.options.find(({value:m})=>m===d.value))==null?void 0:$.label,V=k??Y??r.period,D=E===void 0?NaN:b-E,y=Number.isFinite(D)&&n.length>0?[S(Ce(D,u),he(o)),U].filter(Boolean).join(" "):null,X=({depth:m,index:x,x:Z,y:J,width:_,height:P})=>{var B;const a=n[x];if(m!==1||!a)return e.jsxDEV("g",{},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:140,columnNumber:38},this);const l=Math.max(1,_-F),p=Math.max(1,P-F),z=i!==void 0&&i.key!==a.key;return e.jsxDEV("foreignObject",{x:Z+(_-l)/2,y:J+(P-p)/2,width:l,height:p,children:e.jsxDEV(Te,{type:"button",title:((B=a.members)==null?void 0:B.join(", "))??a.name,"aria-label":ce(a,t,o,u),"aria-pressed":O===a.key,$color:z?ue(a.color):a.color,$muted:z||a.members!==void 0,...de(j,a.key),children:[l>=48&&p>=42&&e.jsxDEV("span",{children:a.name},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:160,columnNumber:51},this),l>=38&&p>=22&&e.jsxDEV("b",{children:R(a.share,t)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:162,columnNumber:13},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:151,columnNumber:9},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:145,columnNumber:7},this)};return e.jsxDEV(e.Fragment,{children:[e.jsxDEV(W,{children:[e.jsxDEV(I,{children:n.length>0?e.jsxDEV(be,{width:M,height:L,data:K,dataKey:"fraction",aspectRatio:1.2,content:X,isAnimationActive:!1},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:174,columnNumber:13},this):e.jsxDEV(se,{role:"status",children:"Нет данных"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:184,columnNumber:13},this)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:172,columnNumber:9},this),e.jsxDEV(q,{children:[e.jsxDEV(T,{children:(i==null?void 0:i.name)??(V?`Всего ${V}`:"Всего")},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:188,columnNumber:11},this),e.jsxDEV(oe,{$wide:!0,$percent:!!(o!=null&&o.startsWith("%")),children:[A((i==null?void 0:i.value)??b,u),o&&e.jsxDEV("small",{children:o},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:193,columnNumber:22},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:191,columnNumber:11},this),i?e.jsxDEV(e.Fragment,{children:[e.jsxDEV(T,{children:[e.jsxDEV("b",{children:R(i.share,t)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:198,columnNumber:17},this)," от итога"]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:197,columnNumber:15},this),e.jsxDEV(te,{children:["из ",S(A(b,u),o??"")]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:200,columnNumber:15},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:196,columnNumber:13},this):y&&e.jsxDEV(T,{children:y},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:205,columnNumber:27},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:187,columnNumber:9},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:171,columnNumber:7},this),e.jsxDEV(ne,{action:s},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:209,columnNumber:7},this)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/ui-kit/src/components/Charts/ChartCards/TreemapCard/TreemapCard.tsx",lineNumber:170,columnNumber:5},this)}try{v.displayName="TreemapCard",v.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{v as T};
