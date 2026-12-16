import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,i,n as a,o}from"./styled-components-BfWV8QfK.js";import{Sn as s,xn as c}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{f as l,o as u,u as d}from"./constants-hzZtYMlZ.js";import{di as f,ni as p,ri as m,ui as h}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{p as ee,y as te}from"./utils-BUb_WAUn.js";import{a as ne,o as g}from"./chartUtils-C3mC2GFU.js";import{f as _,p as v}from"./chartPresentation-D5TYeSiQ.js";import{A as y,E as b,F as x,I as S,T as re,U as ie,W as ae,X as oe,Y as se,Z as ce,b as le,d as ue,f as C,g as w,h as de,k as fe,m as pe,p as me,q as he,y as ge}from"./recharts-C2qDk7hx.js";function _e(e,t){let n=(t-e||1)/5,r=10**Math.floor(Math.log10(n)),i=[1,2,2.5,5,10].map(e=>e*r).find(e=>e>=n*.999),a=i?Math.floor(e/i+1e-9)*i:e,o=i?Math.ceil(t/i-1e-9)*i:t;if(!i||!Number.isFinite(i)||!Number.isFinite(o-a))return{domain:[e,t],ticks:[e,t]};if(a===o)return{domain:[a,a+i],ticks:[a,a+i]};let s=Array.from({length:Math.round((o-a)/i)+1},(e,t)=>Number((a+t*i).toPrecision(12)));return{domain:[a,o],ticks:s}}var ve,ye,be,T,E,xe,Se,D,O,Ce,we,Te,Ee;function k(){return(k=e((()=>{v(),s(),u(),f(),m(),ee(),ae(),r(),ve=o.div`
  position: relative;
  min-width: 0;
  height: ${({$height:e})=>typeof e==`number`?`${e}px`:e};
  color: ${()=>h.textPrimary};
  ${()=>p.textXS}
`,ye=o.div`
  height: 100%;

  ${_}
`,be=o.span`
  position: absolute;
  ${te}
`,T=i`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,E=a`
  ${({$animated:e})=>e&&a`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${T} 150ms ease-out;
      }
    `}
`,xe=o.span`
  position: absolute;
  z-index: 1;
  top: ${()=>l.x4};
  left: ${()=>l.x4};
  right: ${()=>l.x4};
  width: fit-content;
  box-sizing: border-box;
  max-width: calc(100% - 2 * ${()=>l.x4});
  padding: ${()=>l.x4} ${()=>l.x8};
  border-radius: ${()=>d.xs};
  background: ${()=>h.surfaceSolidCard};
  ${()=>p.textXSMedium}
  overflow-wrap: anywhere;
  pointer-events: none;
  ${E}
`,Se=o.div`
  position: absolute;
  inset: ${({$right:e,$left:t})=>`auto ${e}px 0 ${t}px`};
  height: ${({$height:e})=>`${e}px`};
  display: flex;
  pointer-events: none;
`,D=a`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
`,O=a`
  border-radius: ${()=>d.xxs};

  &:focus-visible {
    outline: 2px solid ${()=>h.outlineAccent};
    outline-offset: -2px;
  }
`,Ce=o.button`
  ${D}
  ${O}
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  pointer-events: auto;
`,we=o.div`
  ${D}
  ${O}
  height: 100%;
`,Te=o(c)`
  ${({$active:e})=>!e&&a`
      && {
        display: none;
      }
    `}
  ${E}
`,Ee=o(ie)`
  ${({$glow:e,$color:t})=>e>0&&a`
      filter: drop-shadow(
        0 4px 6px
          color-mix(
            in srgb,
            ${t} ${Math.min(1,e*1.4)*100}%,
            transparent
          )
      );
    `}
`})))()}function De({id:e,color:t}){return(0,M.jsxs)(`pattern`,{id:e,patternUnits:`userSpaceOnUse`,width:7,height:7,patternTransform:`rotate(45)`,children:[(0,M.jsx)(`rect`,{width:7,height:7,fill:t,fillOpacity:.04}),(0,M.jsx)(`rect`,{width:2.6,height:7,fill:t,fillOpacity:.3})]})}function A(e,t){let n=e.values[t];return typeof n==`number`&&Number.isFinite(n)?n:null}function Oe(e,t,n){let r=t.flatMap(t=>{let r=A(e,t.key);return r===null?[]:ke(e,t,n(r))});return[e.fullLabel??e.label,...r].join(` · `)}function ke(e,t,n){return`${e.isFuture?t.futureLabel??t.label:t.label} ${n}`}function Ae({data:e,offset:t,currentId:n,selectedId:r,hoveredId:i}){let a=S(),o=se();if(!a||!o||!e.length)return null;let s=a.width/e.length,c=ne(e,s,n,r,i);return(0,M.jsx)(`g`,{pointerEvents:`none`,children:c.map(({at:n,text:r,mark:i,future:c})=>{let l=i===`current`||i===`selected`,u=r.length*12*.62/2+1,d=a.x+(n+.5)*s,f=Math.min(Math.max(d,u),Math.max(u,o-u));return(0,M.jsx)(`text`,{x:f,y:a.y+a.height+t,dy:`0.71em`,textAnchor:`middle`,fontSize:12,fontWeight:i===`ordinary`?void 0:600,fill:l?h.textAccent:h.textPrimary,fillOpacity:c&&i===`ordinary`?.45:void 0,children:r},e[n]?.id)})})}function je({data:e,bottomInset:t,onSelect:n}){let r=S();if(!r||!e.length)return null;let i=r.width/e.length;return(0,M.jsx)(`g`,{fill:`transparent`,cursor:`pointer`,children:e.map(({id:e},a)=>(0,M.jsx)(`rect`,{x:r.x+a*i,y:r.y,width:i,height:r.height+t,onClick:()=>n(e)},e))})}function Me({x1:e=0,y1:t=0,x2:n=0,y2:r=0,label:i}){return(0,M.jsxs)(`g`,{fill:h.textPrimary,pointerEvents:`none`,children:[(0,M.jsx)(`line`,{x1:e,y1:t,x2:n,y2:r,stroke:h.textPrimary,strokeDasharray:`4 4`}),(0,M.jsx)(`circle`,{cx:e,cy:t,r:3}),(0,M.jsx)(`circle`,{cx:n,cy:r,r:3}),i&&(0,M.jsx)(`text`,{x:Math.min(e,n)+4,y:t-9,children:i})]})}var j,M,N,Ne,P,Pe,F,I;function L(){return(L=e((()=>{g(),f(),j=t(),le(),C(),b(),y(),ce(),he(),x(),w(),pe(),k(),M=n(),N=[h.dataBlue,h.dataArctic,h.dataOrchid,h.dataYellow],Ne=new Intl.NumberFormat(`ru-RU`).format,P=56,Pe=38,F=4,I=(0,j.forwardRef)(({data:e,series:t,className:n,ariaLabel:r=`Столбчатый график`,height:i=240,currentId:a,selectedId:o,defaultSelectedId:s,onSelect:c,onBoundaryNavigate:l,reference:u,barRadius:d=4,barWidth:f,maxBarSize:p,minPointSize:m=0,mutedOpacity:ee=.45,mutedColor:te,selectedGlow:ne=0,showValueLabels:g=!1,showGrid:_=!0,showYAxis:v=!0,showTooltip:y=!0,tooltip:b,formatValue:x=Ne,formatTooltipValue:S=x},ie)=>{let[ae,se]=(0,j.useState)(s),[ce,le]=(0,j.useState)(),[C,w]=(0,j.useState)(),[pe,he]=(0,j.useState)(),[T,E]=(0,j.useState)(),D=(0,j.useRef)(null),O=(0,j.useRef)(new Map),k=(0,j.useRef)(null),I=o!==void 0,L=I?o:ae,R=e.find(e=>e.id===L),z=I||s!==void 0||!!c,Fe=e.find(e=>e.id===a)?.id??e[0]?.id,B=z?R?.id??Fe:e.find(e=>e.id===ce)?.id??Fe,V=C?.id,H=e.find(e=>e.id===V),U=y&&b!==!1,W=b===!1?0:b?.showDelay??300,Ie=b!==!1&&(b?.animated??!0),G=Number.isFinite(W)&&W>0?W:0,K=(0,j.useMemo)(()=>U&&C?.tipRequested&&H?{datum:H,delay:G}:void 0,[H,C,G,U]),Le=K&&(K.delay===0||K===pe)?Oe(K.datum,t,S):void 0,q=u?.value,J=q!==void 0&&Number.isFinite(q),Re=(0,j.useMemo)(()=>{if(!J)return;let n=Math.min(0,q),r=Math.max(0,q);return e.forEach(e=>{t.forEach(({key:t})=>{let i=A(e,t);i!==null&&(n=Math.min(n,i),r=Math.max(r,i))})}),_e(n,r)},[e,J,q,t]),Y=J&&u?.label?`${u.label} ${x(q)}`:void 0,ze=g&&e.some(e=>t.some(({key:t})=>(A(e,t)??0)<0))?14:0,X={top:Y?18:g?22:6,bottom:ze+(J?10:0),left:4,right:J?18:6},Be=J?20:Pe,Ve=ze+(J?14:15),He=Be+(J?4:0),Ue=typeof f==`string`?Math.min(100,Math.max(0,Number.parseFloat(f))):void 0,We=typeof f==`number`?Math.min(f,p??f):void 0,Ge=(0,j.useMemo)(()=>Array.from(e),[e]),Ke=(0,j.useMemo)(()=>t.map(({key:e})=>t=>A(t,e)),[t]);(0,j.useEffect)(()=>{if(U||w(e=>e?.tipRequested?{...e,tipRequested:!1}:e),!K?.delay)return;let e=setTimeout(()=>he(K),K.delay);return()=>clearTimeout(e)},[K,U]),(0,j.useEffect)(()=>{let e=k.current;k.current=null,e&&B!==void 0&&(e===document.activeElement||!e.isConnected&&document.activeElement===document.body)&&O.current.get(B)?.focus()},[B]);let Z=e=>{I||se(e),c?.(e)},qe=e=>{O.current.get(e)?.focus(),$(),Z(e)},Q=e=>{w({id:e,tipRequested:U})},Je=(e,t)=>{z||le(t),e.currentTarget.matches(`:focus-visible`)&&Q(t)},$=()=>w(void 0),Ye=(t,n)=>{let{key:r,altKey:i,ctrlKey:a,metaKey:o,shiftKey:s}=t;if(i||a||o||s)return;let c;switch(r){case`ArrowLeft`:c=n-1;break;case`ArrowRight`:c=n+1;break;case`Home`:c=0;break;case`End`:c=e.length-1;break;default:return}t.preventDefault();let u=e[c];if(z)u?n!==c&&(Z(u.id),O.current.get(u.id)?.focus(),y&&Q(u.id)):l&&(k.current=t.currentTarget,l(c<0?-1:1));else{let t=u?.id??e[n]?.id;t!==void 0&&(O.current.get(t)?.focus(),Q(t))}};return(0,M.jsxs)(ve,{ref:ie,className:n,$height:i,role:`group`,"aria-label":r,onPointerMove:V?$:void 0,children:[J&&(0,M.jsx)(be,{children:Y??`Ориентир ${x(q)}`}),(0,M.jsx)(ye,{"aria-hidden":`true`,children:(0,M.jsx)(oe,{children:(0,M.jsxs)(ue,{data:Ge,margin:X,accessibilityLayer:!1,barGap:4,barCategoryGap:Ue===void 0?`15%`:`${(100-Ue)/2}%`,children:[_&&(0,M.jsx)(re,{vertical:!1,stroke:h.outlineSolidPrimary,strokeOpacity:.2}),(0,M.jsx)(de,{dataKey:`id`,height:Be,tick:!1,axisLine:!1,tickLine:!1}),(0,M.jsx)(me,{width:P,hide:!v,axisLine:!1,tickLine:!1,tick:{fill:h.textSecondary},tickFormatter:x,domain:Re?.domain,ticks:Re?.ticks}),z&&(0,M.jsx)(je,{data:e,bottomInset:X.bottom,onSelect:qe}),(0,M.jsx)(Ae,{data:e,offset:Ve,currentId:a,selectedId:R?.id??V,hoveredId:y?T?.id:void 0}),t.map((t,n)=>{let r=t.color??N[n%N.length]??h.dataBlue;return(0,M.jsx)(ge,{dataKey:Ke[n],name:t.label,fill:r,barSize:We,maxBarSize:p,minPointSize:m,isAnimationActive:!1,shape:n=>{let{x:i,y:a,width:o,height:s,value:c,originalDataIndex:l}=n,u=e[l];if(!u||typeof c!=`number`||o<=0)return null;let f=!!R&&u.id!==R.id,p=f?te??r:r,m=u.isFuture?{color:p,definition:De}:p,_=T?.id===u.id&&T.key===t.key,v=(0,M.jsxs)(`g`,{onPointerEnter:y?()=>E({id:u.id,key:t.key}):void 0,onPointerLeave:y?()=>{E(e=>e?.id===u.id&&e.key===t.key?void 0:e)}:void 0,children:[(0,M.jsx)(Ee,{$glow:R?.id===u.id?ne:0,$color:p,x:i,y:a,width:o,height:s,radius:d,fill:m}),y&&s===0&&(0,M.jsx)(`rect`,{x:i,y:a-F,width:o,height:F,fill:`transparent`})]});return(0,M.jsxs)(`g`,{opacity:f&&!u.isFuture?ee:1,cursor:z?`pointer`:void 0,onClick:z?()=>qe(u.id):void 0,children:[U?(0,M.jsx)(Te,{$active:_,$animated:Ie,hidden:!_,target:v,trigger:`hover`,delayOpen:G,placement:`top`,portal:D,flip:!0,shift:!0,children:`${u.fullLabel??u.label} · ${ke(u,t,S(c))}`},u.id):v,g&&(0,M.jsx)(`text`,{x:i+o/2,y:a+(c<0?13:-5),textAnchor:`middle`,fill:h.textPrimary,pointerEvents:`none`,children:x(c)})]})}},t.key)}),J&&(0,M.jsx)(fe,{y:q,ifOverflow:`extendDomain`,zIndex:400,shape:(0,M.jsx)(Me,{label:Y})})]})})}),(0,M.jsx)(`div`,{ref:D,hidden:!!K}),Le&&(0,M.jsx)(xe,{$animated:Ie,"aria-hidden":`true`,children:Le}),(0,M.jsx)(Se,{$left:X.left+(v?P:0),$right:X.right,$height:He,children:e.map((e,n)=>{let r=R?.id===e.id,i=e.id===a,o=e.id===B?0:-1,s=Oe(e,t,S),c=t=>{t?O.current.set(e.id,t):O.current.delete(e.id)};return z?(0,M.jsx)(Ce,{ref:c,"aria-current":i||void 0,"aria-label":s,"aria-pressed":r,tabIndex:o,type:`button`,onClick:t=>{t.detail>0&&$(),Z(e.id)},onFocus:y?t=>Je(t,e.id):void 0,onBlur:y?$:void 0,onKeyDown:e=>Ye(e,n)},e.id):(0,M.jsx)(we,{ref:y?c:void 0,role:`img`,"aria-current":i||void 0,"aria-label":s,tabIndex:y?o:void 0,onFocus:y?t=>Je(t,e.id):void 0,onBlur:y?$:void 0,onKeyDown:y?e=>Ye(e,n):void 0},e.id)})})]})})})))()}export{L as n,I as t};