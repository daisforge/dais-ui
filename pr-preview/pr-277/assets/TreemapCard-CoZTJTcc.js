import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,n as i,o as a}from"./styled-components-BfWV8QfK.js";import{f as o,o as s,u as c}from"./constants-hzZtYMlZ.js";import{di as l,ui as u}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{c as d,l as f,m as p,p as m,s as h,u as g}from"./chartUtils-C3mC2GFU.js";import{a as _,c as v,o as y,t as b}from"./chartCardState-BmkKngJ-.js";import{c as x,s as S}from"./chartCardText-DU0-Bdkc.js";import{n as C,t as w}from"./chartPresentation-D5TYeSiQ.js";import{c as T,s as ee}from"./recharts-C2qDk7hx.js";import{C as E,D as te,E as ne,O as re,S as ie,T as D,_ as ae,a as oe,c as se,d as ce,f as le,g as ue,h as de,i as O,j as fe,k as pe,l as me,m as he,n as k,o as A,p as ge,r as _e,t as j,u as ve,v as M,w as N,y as P}from"./compositionChart-C9zrxWSu.js";var F;function I(){return(I=e((()=>{F={root:`treemap-card`}})))()}var L,R,z,B,V,H;function U(){return(U=e((()=>{y(),E(),A(),s(),l(),r(),L=a.div`
  flex: 0 0 ${({$width:e=298})=>e}px;
  height: ${({$height:e=186})=>e}px;
`,R=a.button`
  ${N}
  position: relative;
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: ${o.x3} ${o.x4};
  overflow: hidden;
  border-radius: ${c.xs};
  font-size: 12px;
  line-height: 18px;
  --treemap-tile-color: ${({$color:e})=>e};
  background-color: var(--treemap-tile-color);
  /* Текст один на все плитки и берётся из темы: тёмный в светлой, светлый
     в тёмной. Раньше цвет текста выбирала яркость плитки, и в тёмной теме на
     части плиток он был чёрным, на остальных белым. */
  color: ${u.textPrimary};
  transition: background-color 160ms ease-out;

  @supports (color: color(from red xyz-d65 x y z)) {
    /* Светлая дымка overlaySoft поверх цвета категории держит контраст
       тёмного текста. В тёмной теме overlaySoft тёмный, а плитке дымка не
       нужна: прозрачность обнуляется по яркости самого токена (Y в XYZ D65),
       так что тему узнавать не нужно. */
    --treemap-veil: color(
      from ${u.overlaySoft} xyz-d65 x y z /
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
`,z=a.span`
  /* Подсказка ДС кладёт в название слой на всю его площадь. */
  position: relative;
  ${({$lines:e})=>e>1?i`
          display: -webkit-box;
          min-width: 0;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: ${e};
        `:ie}
`,B=a.span`
  display: flex;
  align-items: baseline;
  min-width: 0;
  gap: ${o.x3};
`,V=a(L)`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas: 'a b' 'a c';
  gap: ${o.x2};
`,H=a(b)`
  grid-area: ${({$area:e})=>e};
  border-radius: ${c.xs};
`})))()}function ye(e,t){let n=m(e).split(` `).flatMap(e=>t(e)?[e]:e.split(`\xA0`));return n.every(t)?n.join(` `):void 0}function be({text:e,lines:t,tooltip:n}){let r=x(n,{lines:t});return(0,q.jsxs)(z,{ref:r.ref,$lines:t,onMouseEnter:r.onMouseEnter,onMouseLeave:r.onMouseLeave,children:[e,r.tooltip]})}function xe({tooltip:e,children:t,onMouseEnter:n,onMouseLeave:r,onFocus:i,onBlur:a,...o}){let s=x(e,{always:!0});return(0,q.jsxs)(R,{...o,ref:s.ref,onMouseEnter:e=>{n?.(e),s.onMouseEnter()},onMouseLeave:e=>{r?.(e),s.onMouseLeave()},onFocus:e=>{i?.(e),s.onMouseEnter()},onBlur:e=>{a?.(e),s.onMouseLeave()},children:[t,s.tooltip]})}function W(){return Math.max(1,ae()-se)}function G(){let e=W();return(0,q.jsxs)(V,{"data-chart-placeholder":`treemap`,$width:e,children:[(0,q.jsx)(H,{width:`100%`,height:`100%`,$area:`a`}),(0,q.jsx)(H,{width:`100%`,height:`100%`,$area:`b`}),(0,q.jsx)(H,{width:`100%`,height:`100%`,$area:`c`})]})}function Se({data:e,action:t,shareDigits:n=0,valueDigits:r,initialSelection:i,parts:a}){let o=(0,K.useMemo)(()=>a.map(({fraction:e})=>({fraction:e})),[a]),s=ve(a,i),c=W(),l=ue(),{ref:u,measure:g}=C(),{active:_,pinnedKey:v}=s,y=a.reduce((e,t)=>e+t.value,0),{unit:b,previousTotal:x,comparisonLabel:S}=e,w=x===void 0?NaN:y-x,T=Number.isFinite(w)&&a.length>0?m([p(f(w,r),h(b)),S].filter(Boolean).join(` `)):null;return a.length===0?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(P,{role:`status`,children:`Нет данных`}),(0,q.jsx)(M,{action:t})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(k,{children:[(0,q.jsx)(L,{ref:u,$width:c,$height:l,children:(0,q.jsx)(ee,{width:c,height:l,data:o,dataKey:`fraction`,aspectRatio:1.2,content:({depth:e,index:t,x:i,y:o,width:c,height:l})=>{let u=a[t];if(e!==1||!u)return(0,q.jsx)(`g`,{});let d=Math.max(1,c-J),f=Math.max(1,l-J),p=_!==void 0&&_.key!==u.key,h=d>=38&&f>=22&&(0,q.jsx)(`b`,{children:D(u.share,n)}),y=f-12,x=Math.floor((y-(h?Y:0))/Y),S=ye(u.name,e=>g(e)<=d-16),C=e=>{let t=S&&e>1?S:m(u.name);return u.members?(0,q.jsx)(z,{$lines:e,children:t}):(0,q.jsx)(be,{text:t,lines:e,tooltip:u.name})},w=h;d>=X&&x>=1?w=(0,q.jsxs)(q.Fragment,{children:[C(S?x:1),h]}):d>=Z&&y>=Y&&(w=(0,q.jsxs)(B,{children:[C(1),h]}));let T={type:`button`,"aria-label":re(u,n,b,r),"aria-pressed":v===u.key,$color:p?te(u.color):u.color,$muted:p||u.members!==void 0,...de(s,u.key,{hover:!0})};return(0,q.jsx)(`foreignObject`,{x:i+(c-d)/2,y:o+(l-f)/2,width:d,height:f,children:u.members?(0,q.jsx)(xe,{...T,tooltip:pe(u),children:w}):(0,q.jsx)(R,{...T,children:w})})},isAnimationActive:!1})}),(0,q.jsxs)(O,{children:[(0,q.jsx)(j,{children:_?.name??`Всего`}),(0,q.jsxs)(oe,{$wide:!0,$percent:!!b?.startsWith(`%`),children:[d(_?.value??y,r),b&&(0,q.jsx)(`small`,{children:b})]}),_?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(j,{children:[(0,q.jsx)(`b`,{children:D(_.share,n)}),` от`,`\xA0`,`итога`]}),(0,q.jsxs)(_e,{children:[`из`,`\xA0`,p(d(y,r),b??``)]})]}):T&&(0,q.jsx)(j,{children:T})]})]}),(0,q.jsx)(M,{action:t})]})}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),y(),S(),he(),E(),A(),ce(),me(),w(),g(),s(),K=t(),T(),I(),U(),q=n(),J=3,Y=18,X=48,Z=88,Q=(0,K.forwardRef)((e,t)=>{let{className:n,data:r,headerSelect:i,periodLabel:a,accent:s,stretch:c}=e,l=v(e),u=le(l?void 0:e.data.items,fe(e.maxParts),e.shareDigits??0);return(0,q.jsx)(ge,{ref:t,className:[F.root,n].filter(Boolean).join(` `),size:`m`,title:r?.title,titleLines:e.titleLines,titleTooltipProps:e.titleTooltipProps,period:a??r?.period,headerSelect:i,accent:s,loadState:e.loadState,stretch:c,children:l?(0,q.jsx)(_,{loadState:e.loadState,onRetry:e.onRetry,children:(0,q.jsxs)(k,{children:[(0,q.jsx)(G,{}),(0,q.jsx)(O,{"data-chart-placeholder":`total`,children:(0,q.jsx)(b,{width:`72%`,height:o.x20})})]})}):(0,q.jsx)(Se,{...e,parts:u})})}),Q.displayName=`TreemapCard`})))()}export{$ as n,Q as t};