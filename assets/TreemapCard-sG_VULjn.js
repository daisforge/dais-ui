import{r as L,j as e}from"./react-DYHuXpTF.js";import{w as M,c as W,p as D,e as J,u as Q,v as ee,C as re,j as q,T as H,b as te,E as oe,k as y,V as ae,f as R,N as se,h as ie,g as ne,m as le,d as ce}from"./compositionChart-B2qZhidV.js";import{b as I,i as de,C as me}from"./chartCardState-htkKJopz.js";import{w as A,d as he,a as pe,f as F}from"./chartUtils-CRArHKaZ.js";import{s as p,c as K}from"./constants-l3qHCBZY.js";import{F as xe,dZ as fe}from"./@sddsjs/sdds_finai-CaCVKY6f.js";import{q as x,A as je}from"./styled-components-CLO3DtMU.js";import{T as ge}from"./recharts-BhHDnKfo.js";const ue={root:"treemap-card"},U=x.div`
  flex: 0 0 ${M}px;
  height: ${W}px;
`,be=x.button`
  ${D}
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${p.x3} ${p.x4};
  overflow: hidden;
  border-radius: ${K.xs};
  font-size: 12px;
  line-height: 18px;
  --treemap-tile-color: ${({$color:r})=>r};
  background-color: var(--treemap-tile-color);
  color: ${xe};
  transition: background-color 160ms ease-out;

  ${({$muted:r})=>!r&&je`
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
    ${J}
  }

  b {
    font-size: 14px;
    font-weight: 600;
  }
`,ye=x(U)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${p.x2};
`,$=x(I)`
  grid-area: ${({$area:r})=>r};
  border-radius: ${K.xs};
`,E=3,C=L.forwardRef((r,f)=>{const{className:l,data:s,headerSelect:d,periodLabel:c,accent:j}=r,o=de(r),g=Q(o?void 0:r.data.items,ee(r.maxParts),r.shareDigits??0);return e.jsx(re,{ref:f,className:[ue.root,l].filter(Boolean).join(" "),size:"m",title:s==null?void 0:s.title,period:c??(s==null?void 0:s.period),headerSelect:d,accent:j,loadState:r.loadState,children:o?e.jsx(me,{loadState:r.loadState,onRetry:r.onRetry,children:e.jsxs(q,{children:[e.jsxs(ye,{"data-chart-placeholder":"treemap",children:[e.jsx($,{width:"100%",height:"100%",$area:"a"}),e.jsx($,{width:"100%",height:"100%",$area:"b"}),e.jsx($,{width:"100%",height:"100%",$area:"c"})]}),e.jsx(H,{"data-chart-placeholder":"total",children:e.jsx(I,{width:"72%",height:p.x20})})]})}):e.jsx($e,{...r,parts:g})})});C.displayName="TreemapCard";function $e({data:r,periodLabel:f,headerSelect:l,action:s,shareDigits:d=0,valueDigits:c,initialSelection:j,parts:o}){var P;const g=L.useMemo(()=>o.map(({fraction:n})=>({fraction:n})),[o]),k=te(o,j),{active:a,pinnedKey:V}=k,u=o.reduce((n,b)=>n+b.value,0),{unit:i,previousTotal:w,comparisonLabel:Y}=r,Z=(P=l==null?void 0:l.options.find(({value:n})=>n===l.value))==null?void 0:P.label,T=f??Z??r.period,v=w===void 0?NaN:u-w,N=Number.isFinite(v)&&o.length>0?[A(pe(v,c),he(i)),Y].filter(Boolean).join(" "):null,G=({depth:n,index:b,x:O,y:X,width:_,height:z})=>{var S;const t=o[b];if(n!==1||!t)return e.jsx("g",{});const m=Math.max(1,_-E),h=Math.max(1,z-E),B=a!==void 0&&a.key!==t.key;return e.jsx("foreignObject",{x:O+(_-m)/2,y:X+(z-h)/2,width:m,height:h,children:e.jsxs(be,{type:"button",title:((S=t.members)==null?void 0:S.join(", "))??t.name,"aria-label":ce(t,d,i,c),"aria-pressed":V===t.key,$color:B?le(t.color):t.color,$muted:B||t.members!==void 0,...ne(k,t.key),children:[m>=48&&h>=42&&e.jsx("span",{children:t.name}),m>=38&&h>=22&&e.jsx("b",{children:R(t.share,d)})]})})};return e.jsxs(e.Fragment,{children:[e.jsxs(q,{children:[e.jsx(U,{children:o.length>0?e.jsx(ge,{width:M,height:W,data:g,dataKey:"fraction",aspectRatio:1.2,content:G,isAnimationActive:!1}):e.jsx(oe,{role:"status",children:"Нет данных"})}),e.jsxs(H,{children:[e.jsx(y,{children:(a==null?void 0:a.name)??(T?`Всего ${T}`:"Всего")}),e.jsxs(ae,{$wide:!0,$percent:!!(i!=null&&i.startsWith("%")),children:[F((a==null?void 0:a.value)??u,c),i&&e.jsx("small",{children:i})]}),a?e.jsxs(e.Fragment,{children:[e.jsxs(y,{children:[e.jsx("b",{children:R(a.share,d)})," от итога"]}),e.jsxs(se,{children:["из ",A(F(u,c),i??"")]})]}):N&&e.jsx(y,{children:N})]})]}),e.jsx(ie,{action:s})]})}try{C.displayName="TreemapCard",C.__docgenInfo={description:"",displayName:"TreemapCard",props:{}}}catch{}export{C as T};
