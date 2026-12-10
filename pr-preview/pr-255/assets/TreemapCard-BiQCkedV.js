import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-COPvLerv.js";import{C as o,w as s}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{f as c,o as l,u}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import{c as d,l as f,m as p,p as m,s as h,u as g}from"./chartUtils-C3mC2GFU.js";import{a as _,c as v,o as y,t as b}from"./chartCardState-CWK_3dl1.js";import{c as x,s as S}from"./chartCardText-BUuBc711.js";import{n as C,t as w}from"./chartPresentation-D_v0YukO.js";import{c as T,s as ee}from"./recharts-Cds3FqSx.js";import{A as te,C as ne,D as re,E as ie,O as ae,S as E,T as D,_ as O,a as oe,c as se,d as ce,f as le,g as k,h as ue,i as A,l as de,m as fe,n as j,o as M,p as pe,r as me,s as N,t as P,u as he,v as ge,w as F,x as I}from"./compositionChart-DI0zvW0B.js";var L;function R(){return(R=e((()=>{L={root:`treemap-card`}})))()}var z,B,V,H,U,W;function G(){return(G=e((()=>{y(),E(),M(),l(),s(),r(),z=a.div`
  flex: 0 0 ${({$width:e=298})=>e}px;
  height: ${({$height:e=186})=>e}px;
`,B=a.button`
  ${ne}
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
  /* Текст один на все плитки и берётся из темы: тёмный в светлой, светлый
     в тёмной. Раньше цвет текста выбирала яркость плитки, и в тёмной теме на
     части плиток он был чёрным, на остальных белым. */
  color: ${o.textPrimary};
  transition: background-color 160ms ease-out;

  @supports (color: color(from red xyz-d65 x y z)) {
    /* Светлая дымка overlaySoft поверх цвета категории держит контраст
       тёмного текста. В тёмной теме overlaySoft тёмный, а плитке дымка не
       нужна: прозрачность обнуляется по яркости самого токена (Y в XYZ D65),
       так что тему узнавать не нужно. */
    --treemap-veil: color(
      from ${o.overlaySoft} xyz-d65 x y z /
        calc(alpha * clamp(0, (y - 0.5) * 1000, 1))
    );
    background-image: linear-gradient(var(--treemap-veil), var(--treemap-veil));
  }

  ${({$muted:e})=>!e&&i`
      @supports (color: color(from red xyz-d65 x y z)) {
        background-color: color(from var(--treemap-tile-color) srgb r g b / 1);
      }
    `}

  b {
    flex: none;
    font-size: 14px;
    font-weight: 600;
  }
`,V=a.span`
  /* Подсказка ДС кладёт в название слой на всю его площадь. */
  position: relative;
  ${({$lines:e})=>e>1?i`
          display: -webkit-box;
          min-width: 0;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: ${e};
        `:I}
`,H=a.span`
  display: flex;
  align-items: baseline;
  min-width: 0;
  gap: ${c.x3};
`,U=a(z)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${c.x2};
`,W=a(b)`
  grid-area: ${({$area:e})=>e};
  border-radius: ${u.xs};
`})))()}function _e(e,t){let n=m(e).split(` `).flatMap(e=>t(e)?[e]:e.split(`\xA0`));return n.every(t)?n.join(` `):void 0}function ve({text:e,lines:t,tooltip:n,always:r}){let i=x(n,{lines:t,always:r});return(0,q.jsxs)(V,{ref:i.ref,$lines:t,onMouseEnter:i.onMouseEnter,onMouseLeave:i.onMouseLeave,children:[e,i.tooltip]})}function ye(){let e=N(k());return(0,q.jsxs)(U,{"data-chart-placeholder":`treemap`,$width:e,children:[(0,q.jsx)(W,{width:`100%`,height:`100%`,$area:`a`}),(0,q.jsx)(W,{width:`100%`,height:`100%`,$area:`b`}),(0,q.jsx)(W,{width:`100%`,height:`100%`,$area:`c`})]})}function be({data:e,action:t,shareDigits:n=0,valueDigits:r,initialSelection:i,parts:a}){let o=(0,K.useMemo)(()=>a.map(({fraction:e})=>({fraction:e})),[a]),s=de(a,i),c=N(k()),l=ue(),u=(0,K.useRef)(null),g=C(u),{active:_,pinnedKey:v}=s,y=a.reduce((e,t)=>e+t.value,0),{unit:b,previousTotal:x,comparisonLabel:S}=e,w=x===void 0?NaN:y-x,T=Number.isFinite(w)&&a.length>0?m([p(f(w,r),h(b)),S].filter(Boolean).join(` `)):null;return a.length===0?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ge,{role:`status`,children:`Нет данных`}),(0,q.jsx)(O,{action:t})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(j,{children:[(0,q.jsx)(z,{ref:u,$width:c,$height:l,children:(0,q.jsx)(ee,{width:c,height:l,data:o,dataKey:`fraction`,aspectRatio:1.2,content:({depth:e,index:t,x:i,y:o,width:c,height:l})=>{let u=a[t];if(e!==1||!u)return(0,q.jsx)(`g`,{});let d=Math.max(1,c-J),f=Math.max(1,l-J),p=_!==void 0&&_.key!==u.key,h=d>=38&&f>=22&&(0,q.jsx)(`b`,{children:F(u.share,n)}),y=f-12,x=Math.floor((y-(h?Y:0))/Y),S=_e(u.name,e=>g(e)<=d-16),C=e=>(0,q.jsx)(ve,{text:S&&e>1?S:m(u.name),lines:e,tooltip:ae(u),always:!!u.members}),w=h;return d>=X&&x>=1?w=(0,q.jsxs)(q.Fragment,{children:[C(S?x:1),h]}):d>=Z&&y>=Y&&(w=(0,q.jsxs)(H,{children:[C(1),h]})),(0,q.jsx)(`foreignObject`,{x:i+(c-d)/2,y:o+(l-f)/2,width:d,height:f,children:(0,q.jsx)(B,{type:`button`,"aria-label":re(u,n,b,r),"aria-pressed":v===u.key,$color:p?ie(u.color):u.color,$muted:p||u.members!==void 0,...fe(s,u.key,{hover:!0}),children:w})})},isAnimationActive:!1})}),(0,q.jsxs)(A,{children:[(0,q.jsx)(P,{children:_?.name??`Всего`}),(0,q.jsxs)(oe,{$wide:!0,$percent:!!b?.startsWith(`%`),children:[d(_?.value??y,r),b&&(0,q.jsx)(`small`,{children:b})]}),_?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(P,{children:[(0,q.jsx)(`b`,{children:F(_.share,n)}),` от`,`\xA0`,`итога`]}),(0,q.jsxs)(me,{children:[`из`,`\xA0`,p(d(y,r),b??``)]})]}):T&&(0,q.jsx)(P,{children:T})]})]}),(0,q.jsx)(O,{action:t})]})}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{D(),y(),S(),pe(),E(),M(),he(),se(),w(),g(),l(),K=t(),T(),R(),G(),q=n(),J=3,Y=18,X=48,Z=88,Q=(0,K.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:o,stretch:s}=e,l=v(e),u=ce(l?void 0:e.data.items,te(e.maxParts),e.shareDigits??0);return(0,q.jsx)(le,{ref:t,className:[L.root,n].filter(Boolean).join(` `),size:`m`,title:r?.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:a??r?.period,headerSelect:i,accent:o,loadState:e.loadState,stretch:s,children:l?(0,q.jsx)(_,{loadState:e.loadState,onRetry:e.onRetry,children:(0,q.jsxs)(j,{children:[(0,q.jsx)(ye,{}),(0,q.jsx)(A,{"data-chart-placeholder":`total`,children:(0,q.jsx)(b,{width:`72%`,height:c.x20})})]})}):(0,q.jsx)(be,{...e,parts:u})})}),Q.displayName=`TreemapCard`})))()}export{$ as n,Q as t};