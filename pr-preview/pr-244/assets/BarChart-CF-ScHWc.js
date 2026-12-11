import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{a as r,i,n as a,o}from"./styled-components-CKLGds2-.js";import{C as s,g as c,h as l,w as u}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{n as d,t as f}from"./@salutejs/sdds-finai-PdMQDohg.js";import{f as p,o as m,u as h}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./typography-C4YDvKZV.js";import{c as ee,m as te}from"./utils-Dc_wR8zD.js";import{i as ne,r as g}from"./chartUtils-BIAOtGDp.js";import{c as _,s as v}from"./chartPresentation-DoJ8fxLb.js";import{A as y,E as b,F as x,I as S,T as re,U as ie,W as ae,X as oe,Y as se,Z as ce,b as le,d as ue,f as C,g as w,h as de,k as fe,m as pe,p as me,q as he,y as ge}from"./recharts-DLJGwReV.js";function _e(e,t){let n=(t-e||1)/5,r=10**Math.floor(Math.log10(n)),i=[1,2,2.5,5,10].map(e=>e*r).find(e=>e>=n*.999),a=i?Math.floor(e/i+1e-9)*i:e,o=i?Math.ceil(t/i-1e-9)*i:t;if(!i||!Number.isFinite(i)||!Number.isFinite(o-a))return{domain:[e,t],ticks:[e,t]};if(a===o)return{domain:[a,a+i],ticks:[a,a+i]};let s=Array.from({length:Math.round((o-a)/i)+1},(e,t)=>Number((a+t*i).toPrecision(12)));return{domain:[a,o],ticks:s}}var ve,ye,be,T,E,xe,Se,D,O,Ce,we,Te,Ee;function k(){return(k=e((()=>{_(),d(),m(),u(),c(),ee(),ae(),r(),ve=o.div`
  position: relative;
  min-width: 0;
  height: ${({$height:e})=>typeof e==`number`?`${e}px`:e};
  color: ${()=>s.textPrimary};
  ${()=>l.textXS}
`,ye=o.div`
  height: 100%;

  ${v}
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
  top: ${()=>p.x4};
  left: ${()=>p.x4};
  right: ${()=>p.x4};
  width: fit-content;
  box-sizing: border-box;
  max-width: calc(100% - 2 * ${()=>p.x4});
  padding: ${()=>p.x4} ${()=>p.x8};
  border-radius: ${()=>h.xs};
  background: ${()=>s.surfaceSolidCard};
  ${()=>l.textXSMedium}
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
  border-radius: ${()=>h.xxs};

  &:focus-visible {
    outline: 2px solid ${()=>s.outlineAccent};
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
`,Te=o(f)`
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
`})))()}function De({id:e,color:t}){return(0,M.jsxs)(`pattern`,{id:e,patternUnits:`userSpaceOnUse`,width:7,height:7,patternTransform:`rotate(45)`,children:[(0,M.jsx)(`rect`,{width:7,height:7,fill:t,fillOpacity:.04}),(0,M.jsx)(`rect`,{width:2.6,height:7,fill:t,fillOpacity:.3})]})}function A(e,t){let n=e.values[t];return typeof n==`number`&&Number.isFinite(n)?n:null}function Oe(e,t,n){let r=t.flatMap(t=>{let r=A(e,t.key);return r===null?[]:ke(e,t,n(r))});return[e.fullLabel??e.label,...r].join(` · `)}function ke(e,t,n){return`${e.isFuture?t.futureLabel??t.label:t.label} ${n}`}function Ae({data:e,bottomInset:t,currentId:n,selectedId:r,hoveredId:i}){let a=S(),o=se();if(!a||!o||!e.length)return null;let c=a.width/e.length,l=g(e,c,n,r,i);return(0,M.jsx)(`g`,{pointerEvents:`none`,children:l.map(({at:n,text:r,mark:i,future:l})=>{let u=i===`current`||i===`selected`,d=r.length*12*.62/2+1,f=a.x+(n+.5)*c,p=Math.min(Math.max(f,d),Math.max(d,o-d));return(0,M.jsx)(`text`,{x:p,y:a.y+a.height+t+15,dy:`0.71em`,textAnchor:`middle`,fontSize:12,fontWeight:i===`ordinary`?void 0:600,fill:u?s.textAccent:s.textPrimary,fillOpacity:l&&i===`ordinary`?.45:void 0,children:r},e[n]?.id)})})}function je({data:e,bottomInset:t,onSelect:n}){let r=S();if(!r||!e.length)return null;let i=r.width/e.length;return(0,M.jsx)(`g`,{fill:`transparent`,cursor:`pointer`,children:e.map(({id:e},a)=>(0,M.jsx)(`rect`,{x:r.x+a*i,y:r.y,width:i,height:r.height+t,onClick:()=>n(e)},e))})}function Me({x1:e=0,y1:t=0,x2:n=0,y2:r=0,label:i}){return(0,M.jsxs)(`g`,{fill:s.textPrimary,pointerEvents:`none`,children:[(0,M.jsx)(`line`,{x1:e,y1:t,x2:n,y2:r,stroke:s.textPrimary,strokeDasharray:`4 4`}),(0,M.jsx)(`circle`,{cx:e,cy:t,r:3}),(0,M.jsx)(`circle`,{cx:n,cy:r,r:3}),i&&(0,M.jsx)(`text`,{x:Math.min(e,n)+4,y:t-9,children:i})]})}var j,M,N,Ne,P,Pe,F,I;function L(){return(L=e((()=>{ne(),u(),j=t(),le(),C(),b(),y(),ce(),he(),x(),w(),pe(),k(),M=n(),N=[s.dataBlue,s.dataArctic,s.dataOrchid,s.dataYellow],Ne=new Intl.NumberFormat(`ru-RU`).format,P=56,Pe=38,F=4,I=(0,j.forwardRef)(({data:e,series:t,className:n,ariaLabel:r=`Столбчатый график`,height:i=240,currentId:a,selectedId:o,defaultSelectedId:c,onSelect:l,onBoundaryNavigate:u,reference:d,barRadius:f=4,barWidth:p,maxBarSize:m,minPointSize:h=0,mutedOpacity:ee=.45,mutedColor:te,selectedGlow:ne=0,showValueLabels:g=!1,showGrid:_=!0,showYAxis:v=!0,showTooltip:y=!0,tooltip:b,formatValue:x=Ne,formatTooltipValue:S=x},ie)=>{let[ae,se]=(0,j.useState)(c),[ce,le]=(0,j.useState)(),[C,w]=(0,j.useState)(),[pe,he]=(0,j.useState)(),[T,E]=(0,j.useState)(),D=(0,j.useRef)(null),O=(0,j.useRef)(new Map),k=(0,j.useRef)(null),I=o!==void 0,L=I?o:ae,R=e.find(e=>e.id===L),z=I||c!==void 0||!!l,Fe=e.find(e=>e.id===a)?.id??e[0]?.id,B=z?R?.id??Fe:e.find(e=>e.id===ce)?.id??Fe,V=C?.id,H=e.find(e=>e.id===V),U=y&&b!==!1,W=b===!1?0:b?.showDelay??300,Ie=b!==!1&&(b?.animated??!0),G=Number.isFinite(W)&&W>0?W:0,K=(0,j.useMemo)(()=>U&&C?.tipRequested&&H?{datum:H,delay:G}:void 0,[H,C,G,U]),Le=K&&(K.delay===0||K===pe)?Oe(K.datum,t,S):void 0,q=d?.value,J=q!==void 0&&Number.isFinite(q),Y=(0,j.useMemo)(()=>{if(!J)return;let n=Math.min(0,q),r=Math.max(0,q);return e.forEach(e=>{t.forEach(({key:t})=>{let i=A(e,t);i!==null&&(n=Math.min(n,i),r=Math.max(r,i))})}),_e(n,r)},[e,J,q,t]),Re=J&&d?.label?`${d.label} ${x(q)}`:void 0,ze=g&&e.some(e=>t.some(({key:t})=>(A(e,t)??0)<0))?14:0,X={top:J?18:g?22:6,bottom:ze+(J?10:0),left:4,right:J?18:6},Be=J?30:Pe,Ve=typeof p==`string`?Math.min(100,Math.max(0,Number.parseFloat(p))):void 0,He=typeof p==`number`?Math.min(p,m??p):void 0,Ue=(0,j.useMemo)(()=>Array.from(e),[e]),We=(0,j.useMemo)(()=>t.map(({key:e})=>t=>A(t,e)),[t]);(0,j.useEffect)(()=>{if(U||w(e=>e?.tipRequested?{...e,tipRequested:!1}:e),!K?.delay)return;let e=setTimeout(()=>he(K),K.delay);return()=>clearTimeout(e)},[K,U]),(0,j.useEffect)(()=>{let e=k.current;k.current=null,e&&B!==void 0&&(e===document.activeElement||!e.isConnected&&document.activeElement===document.body)&&O.current.get(B)?.focus()},[B]);let Z=e=>{I||se(e),l?.(e)},Ge=e=>{O.current.get(e)?.focus(),$(),Z(e)},Q=e=>{w({id:e,tipRequested:U})},Ke=(e,t)=>{z||le(t),e.currentTarget.matches(`:focus-visible`)&&Q(t)},$=()=>w(void 0),qe=(t,n)=>{let{key:r,altKey:i,ctrlKey:a,metaKey:o,shiftKey:s}=t;if(i||a||o||s)return;let c;switch(r){case`ArrowLeft`:c=n-1;break;case`ArrowRight`:c=n+1;break;case`Home`:c=0;break;case`End`:c=e.length-1;break;default:return}t.preventDefault();let l=e[c];if(z)l?n!==c&&(Z(l.id),O.current.get(l.id)?.focus(),y&&Q(l.id)):u&&(k.current=t.currentTarget,u(c<0?-1:1));else{let t=l?.id??e[n]?.id;t!==void 0&&(O.current.get(t)?.focus(),Q(t))}};return(0,M.jsxs)(ve,{ref:ie,className:n,$height:i,role:`group`,"aria-label":r,onPointerMove:V?$:void 0,children:[J&&(0,M.jsx)(be,{children:Re??`Ориентир ${x(q)}`}),(0,M.jsx)(ye,{"aria-hidden":`true`,children:(0,M.jsx)(oe,{children:(0,M.jsxs)(ue,{data:Ue,margin:X,accessibilityLayer:!1,barGap:4,barCategoryGap:Ve===void 0?`15%`:`${(100-Ve)/2}%`,children:[_&&(0,M.jsx)(re,{vertical:!1,stroke:s.outlineSolidPrimary,strokeOpacity:.2}),(0,M.jsx)(de,{dataKey:`id`,height:Be,tick:!1,axisLine:!1,tickLine:!1}),(0,M.jsx)(me,{width:P,hide:!v,axisLine:!1,tickLine:!1,tick:{fill:s.textSecondary},tickFormatter:x,domain:Y?.domain,ticks:Y?.ticks,allowDataOverflow:!!Y}),z&&(0,M.jsx)(je,{data:e,bottomInset:X.bottom,onSelect:Ge}),(0,M.jsx)(Ae,{data:e,bottomInset:ze+(J?7:0),currentId:a,selectedId:R?.id??V,hoveredId:y?T?.id:void 0}),t.map((t,n)=>{let r=t.color??N[n%N.length]??s.dataBlue;return(0,M.jsx)(ge,{dataKey:We[n],name:t.label,fill:r,barSize:He,maxBarSize:m,minPointSize:h,isAnimationActive:!1,shape:n=>{let{x:i,y:a,width:o,height:c,value:l,originalDataIndex:u}=n,d=e[u];if(!d||typeof l!=`number`||o<=0)return null;let p=!!R&&d.id!==R.id,m=p?te??r:r,h=d.isFuture?{color:m,definition:De}:m,_=T?.id===d.id&&T.key===t.key,v=(0,M.jsxs)(`g`,{onPointerEnter:y?()=>E({id:d.id,key:t.key}):void 0,onPointerLeave:y?()=>{E(e=>e?.id===d.id&&e.key===t.key?void 0:e)}:void 0,children:[(0,M.jsx)(Ee,{$glow:R?.id===d.id?ne:0,$color:m,x:i,y:a,width:o,height:c,radius:f,fill:h}),y&&c===0&&(0,M.jsx)(`rect`,{x:i,y:a-F,width:o,height:F,fill:`transparent`})]});return(0,M.jsxs)(`g`,{opacity:p&&!d.isFuture?ee:1,cursor:z?`pointer`:void 0,onClick:z?()=>Ge(d.id):void 0,children:[U?(0,M.jsx)(Te,{$active:_,$animated:Ie,hidden:!_,target:v,trigger:`hover`,delayOpen:G,placement:`top`,portal:D,flip:!0,shift:!0,children:`${d.fullLabel??d.label} · ${ke(d,t,S(l))}`},d.id):v,g&&(0,M.jsx)(`text`,{x:i+o/2,y:a+(l<0?13:-5),textAnchor:`middle`,fill:s.textPrimary,pointerEvents:`none`,children:x(l)})]})}},t.key)}),J&&(0,M.jsx)(fe,{y:q,ifOverflow:`extendDomain`,zIndex:400,shape:(0,M.jsx)(Me,{label:Re})})]})})}),(0,M.jsx)(`div`,{ref:D,hidden:!!K}),Le&&(0,M.jsx)(xe,{$animated:Ie,"aria-hidden":`true`,children:Le}),(0,M.jsx)(Se,{$left:X.left+(v?P:0),$right:X.right,$height:Be,children:e.map((e,n)=>{let r=R?.id===e.id,i=e.id===a,o=e.id===B?0:-1,s=Oe(e,t,S),c=t=>{t?O.current.set(e.id,t):O.current.delete(e.id)};return z?(0,M.jsx)(Ce,{ref:c,"aria-current":i||void 0,"aria-label":s,"aria-pressed":r,tabIndex:o,type:`button`,onClick:t=>{t.detail>0&&$(),Z(e.id)},onFocus:y?t=>Ke(t,e.id):void 0,onBlur:y?$:void 0,onKeyDown:e=>qe(e,n)},e.id):(0,M.jsx)(we,{ref:y?c:void 0,role:`img`,"aria-current":i||void 0,"aria-label":s,tabIndex:y?o:void 0,onFocus:y?t=>Ke(t,e.id):void 0,onBlur:y?$:void 0,onKeyDown:y?e=>qe(e,n):void 0},e.id)})})]})})})))()}export{L as n,I as t};