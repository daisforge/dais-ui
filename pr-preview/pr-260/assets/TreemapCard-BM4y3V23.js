import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-CqYSRDYb.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as c,o as l,u}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{a as d,c as f,d as p,o as m,s as h}from"./chartUtils-BIAOtGDp.js";import{a as g,c as _,o as v,t as y}from"./chartCardState-Dpc0-Md0.js";import{c as b,s as ee}from"./recharts-BzlW2OJc.js";import{C as x,E as S,S as C,a as w,b as T,c as te,d as ne,f as re,h as E,i as D,l as O,m as k,n as A,o as j,p as M,r as N,s as P,t as F,u as I,v as L,w as R,x as z,y as B}from"./compositionChart-BBXqxRul.js";var V;function H(){return(H=e((()=>{V={root:`treemap-card`}})))()}var U,W,G,K;function q(){return(q=e((()=>{v(),B(),j(),l(),s(),r(),U=a.div`
  flex: 0 0 ${298}px;
  height: ${186}px;
`,W=a.button`
  ${T}
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${c.x3} ${c.x4};
  overflow: hidden;
  border-radius: ${u.xs};
  font-size: 12px;
  line-height: 18px;
  --treemap-tile-color: ${({$color:e})=>e};
  background-color: var(--treemap-tile-color);
  color: ${o.textPrimary};
  transition: background-color 160ms ease-out;

  ${({$muted:e})=>!e&&i`
      color: ${o.onLightTextPrimary};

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
    ${L}
  }

  b {
    font-size: 14px;
    font-weight: 600;
  }
`,G=a(U)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${c.x2};
`,K=a(y)`
  grid-area: ${({$area:e})=>e};
  border-radius: ${u.xs};
`})))()}function J({data:e,periodLabel:t,headerSelect:n,action:r,shareDigits:i=0,valueDigits:a,initialSelection:o,parts:s}){let c=(0,Y.useMemo)(()=>s.map(({fraction:e})=>({fraction:e})),[s]),l=te(s,o),{active:u,pinnedKey:f}=l,g=s.reduce((e,t)=>e+t.value,0),{unit:_,previousTotal:v,comparisonLabel:y}=e,b=n?.options.find(({value:e})=>e===n.value)?.label,S=t??b??e.period,C=v===void 0?NaN:g-v,T=Number.isFinite(C)&&s.length>0?[p(h(C,a),d(_)),y].filter(Boolean).join(` `):null;return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(A,{children:[(0,X.jsx)(U,{children:s.length>0?(0,X.jsx)(ee,{width:298,height:186,data:c,dataKey:`fraction`,aspectRatio:1.2,content:({depth:e,index:t,x:n,y:r,width:o,height:c})=>{let d=s[t];if(e!==1||!d)return(0,X.jsx)(`g`,{});let p=Math.max(1,o-Z),m=Math.max(1,c-Z),h=u!==void 0&&u.key!==d.key;return(0,X.jsx)(`foreignObject`,{x:n+(o-p)/2,y:r+(c-m)/2,width:p,height:m,children:(0,X.jsxs)(W,{type:`button`,title:d.members?.join(`, `)??d.name,"aria-label":R(d,i,_,a),"aria-pressed":f===d.key,$color:h?x(d.color):d.color,$muted:h||d.members!==void 0,...M(l,d.key),children:[p>=48&&m>=42&&(0,X.jsx)(`span`,{children:d.name}),p>=38&&m>=22&&(0,X.jsx)(`b`,{children:z(d.share,i)})]})})},isAnimationActive:!1}):(0,X.jsx)(E,{role:`status`,children:`Нет данных`})}),(0,X.jsxs)(D,{children:[(0,X.jsx)(F,{children:u?.name??(S?`Всего ${S}`:`Всего`)}),(0,X.jsxs)(w,{$wide:!0,$percent:!!_?.startsWith(`%`),children:[m(u?.value??g,a),_&&(0,X.jsx)(`small`,{children:_})]}),u?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(F,{children:[(0,X.jsx)(`b`,{children:z(u.share,i)}),` от итога`]}),(0,X.jsxs)(N,{children:[`из `,p(m(g,a),_??``)]})]}):T&&(0,X.jsx)(F,{children:T})]})]}),(0,X.jsx)(k,{action:r})]})}var Y,X,Z,Q;function $(){return($=e((()=>{C(),v(),re(),B(),j(),O(),P(),f(),l(),Y=t(),b(),H(),q(),X=n(),Z=3,Q=(0,Y.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o}=e,s=_(e),l=I(s?void 0:e.data.items,S(e.maxParts),e.shareDigits??0);return(0,X.jsx)(ne,{ref:t,className:[V.root,n].filter(Boolean).join(` `),size:`m`,title:r?.title,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,children:s?(0,X.jsx)(g,{loadState:e.loadState,onRetry:e.onRetry,children:(0,X.jsxs)(A,{children:[(0,X.jsxs)(G,{"data-chart-placeholder":`treemap`,children:[(0,X.jsx)(K,{width:`100%`,height:`100%`,$area:`a`}),(0,X.jsx)(K,{width:`100%`,height:`100%`,$area:`b`}),(0,X.jsx)(K,{width:`100%`,height:`100%`,$area:`c`})]}),(0,X.jsx)(D,{"data-chart-placeholder":`total`,children:(0,X.jsx)(y,{width:`72%`,height:c.x20})})]})}):(0,X.jsx)(J,{...e,parts:l})})}),Q.displayName=`TreemapCard`})))()}export{$ as n,Q as t};