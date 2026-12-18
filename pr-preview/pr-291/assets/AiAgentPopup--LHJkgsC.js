import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Gl as r,Kl as i}from"./vendor-CZkz-WQo.js";import{a,n as o,o as s}from"./styled-components-D6dtfd6S.js";import{C as c,S as l,b as u,w as d,x as f,y as p}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Br as m,Vr as h,ma as g,pa as _,vr as v,yr as y}from"./@salutejs/sdds-finai-C9oX88W1.js";import{l$ as b}from"./@salutejs/plasma-icons-vWbb3KAy.js";import{n as x}from"./icons-CG--WEgm.js";import{c as S,f as C}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import"./gradient-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{_ as w,p as T,yt as ee}from"./utils-_IBu9Xme.js";import{o as te,s as ne}from"./Typography-BlTjZLJ9.js";import{n as E,t as re}from"./TextArea-CDmEEwg8.js";import{n as ie,t as ae}from"./sharedUtilsResizable-BggMiXZe.js";var oe,D,O,k,A;function j(){return(j=e((()=>{oe={width:400,height:540},D=`ai-agent-popup-state`,O=`ai-agent-popup-dragging`,k=`button, a, input, textarea, select, [contenteditable="true"], [data-no-drag]`,A=.93})))()}var M,se,ce,le,N,ue,P,de,fe,pe,me,he,ge,_e,ve,F,ye,be,xe,Se,Ce,we,Te;function I(){return(I=e((()=>{y(),i(),S(),x(),d(),l(),a(),j(),M={bg:()=>c.surfaceSolidCard,outline:()=>f.outlineAccentGradient,radius:()=>C.m,padding:()=>`16px`},se=s(v)`
  && .${r.root} {
    padding: 0;
  }

  /* Курсор-кулак только во время самого перетаскивания, в покое курсор
     обычный (решение дизайнера) */
  &.${O} {
    cursor: grabbing;
    user-select: none;
  }
`,ce=s.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  border-radius: ${M.radius};
  /* Иначе на тач-устройствах перетаскивание окна конкурирует со скроллом
     страницы (touchmove пассивный, preventDefault не поможет). Скроллу
     ленты сообщений не мешает: у неё свой скролл-контейнер, и жесты
     по ней считаются до него */
  touch-action: none;

  /* Свечение отдаём прозрачному слою размером с внешний край рамки: тень,
     повешенная на саму карточку, первые 4px пряталась бы под кольцом */
  &::after {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: calc(${M.radius} + 4px);
    box-shadow: ${({$shadow:e})=>e};
    pointer-events: none;
  }

  /* Рамка: сплошной градиентный слой на 4px больше контейнера. Середину
     вырезать не нужно, её накрывает непрозрачная карточка (она поверх),
     снаружи остаётся только кант рамки. Заодно исключается субпиксельный
     шов между рамкой и карточкой при дробной позиции окна */
  &::before {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: calc(${M.radius} + 4px);
    background: ${M.outline};
    pointer-events: none;
  }
`,le=s.div`
  position: relative;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 4px;
  border-radius: calc(${M.radius} + 4px);
  background: ${M.outline};
  box-shadow: ${({$shadow:e})=>e};
`,N=s.div`
  position: relative;
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  padding: ${M.padding};
  border-radius: ${M.radius};
  background: ${M.bg};
  overflow: hidden;
`,ue=s.div`
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
`,P=s.div`
  position: relative;
`,de=`linear-gradient(
  268.89deg,
  rgba(157, 179, 255, 1) 6.881%,
  rgba(0, 224, 255, 1) 50.076%,
  rgba(157, 179, 255, 1) 99.883%
)`,fe=`linear-gradient(
  268.89deg,
  rgba(111, 144, 255, 0.7) 6.881%,
  rgba(11, 226, 255, 0.8) 50.076%,
  rgba(111, 144, 255, 0.7) 99.883%
)`,pe=s.div`
  position: absolute;
  top: ${-25}px;
  height: ${79}px;
  left: 50%;
  transform: translateX(-50%);
  width: ${A*100}%;
  z-index: 1;
  border-radius: 50%;
  background: ${({$isDark:e})=>e?fe:de};
  filter: blur(40px);
  opacity: ${({$visible:e,$isDark:t})=>e?t?1:.56:0};
  transition: opacity 0.3s ease;
  pointer-events: none;
`,me=s.div`
  background: ${M.bg};
  border-radius: 0.625rem;
  /* Само поле лежит над свечением: подсвечивается контент вокруг,
     а не текст, который набирает пользователь */
  position: relative;
  z-index: 2;

  textarea {
    max-height: ${({$maxHeight:e})=>e-23}px;
  }
`,he=s.div`
  display: flex;
  align-items: stretch;
  flex: none;
  height: 100%;
`,ge=s.div`
  position: relative;
  flex: none;
  height: 100%;
  overflow: hidden;
  width: ${({$open:e})=>e?300:48}px;
  transition: width 0.3s ease;
`,_e=o`
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  height: 100%;
  padding-right: ${8}px;
  opacity: ${({$active:e})=>+!!e};
  pointer-events: ${({$active:e})=>e?`auto`:`none`};
  transition: opacity 0.3s ease;
`,ve=s.div`
  ${_e};
  width: ${48}px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`,F=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  ${({$bottom:e})=>e&&`margin-top: auto;`}
`,ye=s.div`
  ${_e};
  width: ${300}px;
  display: flex;
  flex-direction: column;
`,be=s.div`
  flex: none;
  height: ${40}px;
  display: flex;
  align-items: center;
  gap: ${2}px;
`,xe=s(b)`
  transform: rotate(-90deg);
`,Se=s.div`
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${40}px;
  height: ${40}px;
`,Ce=s.div`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,we=s.div`
  flex: 1 1 auto;
  min-height: 0;
`,Te=s.div`
  flex: none;
  display: flex;
  width: ${1}px;
  margin-right: ${12}px;

  & > * {
    width: 100%;
    height: 100%;
  }

  & > *::before {
    border-radius: ${2}px;
  }
`})))()}var L,R,z;function B(){return(B=e((()=>{L=t(),R=()=>!!document.documentElement.getAttribute(`data-theme`)?.toLowerCase().includes(`dark`),z=()=>{let[e,t]=(0,L.useState)(R);return(0,L.useEffect)(()=>{t(R());let e=new MutationObserver(()=>t(R()));return e.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]}),()=>e.disconnect()},[]),e}})))()}var Ee,V,H;function De(){return(De=e((()=>{E(),Ee=t(),j(),I(),B(),V=n(),H=(0,Ee.forwardRef)(({glow:e=!1,rightSlot:t,maxHeight:n=220,className:r,style:i,...a},o)=>{let s=z(),c={size:`s`,rows:1,autoResize:!0,...a,contentRight:t};return(0,V.jsxs)(P,{ref:o,className:r,style:i,children:[(0,V.jsx)(pe,{$visible:e,$isDark:s,"aria-hidden":!0}),(0,V.jsx)(me,{$maxHeight:n,children:(0,V.jsx)(re,{...c})})]})}),H.displayName=`AiAgentInput`})))()}var U,W,Oe,ke,Ae,je,Me,Ne,Pe,Fe,G;function K(){return(K=e((()=>{ie(),j(),U=e=>!e||e===`document`?null:typeof e==`string`?document.getElementById(e):e.current??null,W=e=>{let t=U(e);if(!t)return{left:0,top:0,width:window.innerWidth,height:window.innerHeight};let n=t.getBoundingClientRect();return{left:n.left+t.clientLeft-t.scrollLeft,top:n.top+t.clientTop-t.scrollTop,width:t.scrollWidth,height:t.scrollHeight}},Oe=()=>({left:0,top:0,width:window.innerWidth,height:window.innerHeight}),ke=(e,t={width:0,height:0},n={},r)=>{let{width:i,height:a}=r??Oe(),{top:o=0,right:s=0,bottom:c=0,left:l=0}=n;return{x:Math.max(l,Math.min(e.x,i-t.width-s)),y:Math.max(o,Math.min(e.y,a-t.height-c))}},Ae=(e,t)=>({top:(e?.top??0)+t,right:(e?.right??0)+t,bottom:(e?.bottom??0)+t,left:(e?.left??0)+t}),je=(e,t,n)=>{let r=e.getBoundingClientRect(),{left:i,top:a}=n??Oe(),o=typeof t==`number`?t:t.x??0,s=typeof t==`number`?0:t.y??0;return{x:r.right+o-i,y:r.top+s-a}},Me=()=>({x:56,y:56}),Ne=(e,t,n={},r)=>{let{width:i,height:a}=r??{width:window.innerWidth,height:window.innerHeight},{left:o=0,right:s=0,top:c=0,bottom:l=0}=n,u=(i-o-s)/3,d=(a-c-l)/2,f=e.x-o,p=e.y-c,m=1,h=-1;for(let e=1;e<=6;e+=1){let n=(e-1)%3*u,r=e<=3?0:d,i=Math.max(0,Math.min(f+t.width,n+u)-Math.max(f,n))*Math.max(0,Math.min(p+t.height,r+d)-Math.max(p,r));i>h&&(h=i,m=e)}return m},Pe=e=>{switch(e){case 1:case 2:return`bottom-right`;case 3:return`bottom-left`;case 4:case 5:return`top-right`;case 6:return`top-left`;default:return`bottom-right`}},Fe=(e,t=`bottom-right`)=>ae(e,{corner:t,minWidth:360,minHeight:360}),G=e=>e.content!==void 0})))()}var Ie,q,Le;function Re(){return(Re=e((()=>{g(),h(),ne(),Ie=t(),I(),K(),q=n(),Le=({items:e,activeKey:t,defaultActiveKey:n=null,onActiveKeyChange:r})=>{let i=t!==void 0,[a,o]=(0,Ie.useState)(n),s=i?t:a,c=e=>{i||o(e),r?.(e)},l=e.filter(G).find(e=>e.key===s)??null,u=!!l,d=(e,t)=>{e.onClick?.(t),G(e)&&c(e.key)},f=e=>(0,q.jsx)(m,{size:`s`,view:`clear`,disabled:e.disabled,onClick:t=>d(e,t),children:e.icon},e.key),p=e.filter(e=>e.placement===`bottom`),h=e.filter(e=>e.placement!==`bottom`),g=(0,Ie.useRef)(l);l&&(g.current=l);let v=g.current;return(0,q.jsxs)(he,{children:[(0,q.jsxs)(ge,{$open:u,children:[(0,q.jsxs)(ve,{$active:!u,"aria-hidden":u,children:[(0,q.jsx)(F,{children:h.map(f)}),p.length>0&&(0,q.jsx)(F,{$bottom:!0,children:p.map(f)})]}),(0,q.jsx)(ye,{$active:u,"aria-hidden":!u,children:v&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(be,{children:[(0,q.jsx)(Se,{children:v.titleIcon??v.icon}),(0,q.jsx)(Ce,{children:(0,q.jsx)(te,{variant:`BodyM`,bold:!0,children:v.title})}),(0,q.jsx)(m,{size:`s`,view:`clear`,"aria-label":`Закрыть раздел`,onClick:()=>c(null),children:(0,q.jsx)(xe,{size:`s`})})]}),(0,q.jsx)(we,{children:v.content})]})})]}),(0,q.jsx)(Te,{children:(0,q.jsx)(_,{orientation:`vertical`})})]})},Le.displayName=`AiAgentLeftPanel`})))()}var ze,J,Be;function Ve(){return(Ve=e((()=>{u(),ze=t(),Re(),I(),B(),J=n(),Be=(0,ze.forwardRef)(({variant:e=`embedded`,leftPanel:t,children:n,...r},i)=>{let a=z()?p.shadowGradientDark:p.shadowGradientLight;return(0,J.jsx)(e===`floating`?ce:le,{...r,ref:i,$shadow:a,children:(0,J.jsxs)(N,{children:[t&&(0,J.jsx)(Le,{...t}),(0,J.jsx)(ue,{children:n})]})})}),Be.displayName=`AiAgentSurface`})))()}var Y,He;function Ue(){return(Ue=e((()=>{Y=t(),j(),K(),He=({elementRef:e,setPosition:t,dragBoundary:n,onPositionChange:r,ignoreSelector:i,frame:a})=>{let[o,s]=(0,Y.useState)(!1),[c,l]=(0,Y.useState)(!1),u=(0,Y.useRef)({x:0,y:0}),d=(0,Y.useRef)({x:0,y:0}),f=(0,Y.useRef)(!1),p=(0,Y.useRef)(null),m=(0,Y.useMemo)(()=>i?`${k}, ${i}`:k,[i]),h=(0,Y.useCallback)((t,n)=>{if(!e.current)return;f.current=!1,d.current={x:t,y:n},p.current=W(a);let r=e.current.getBoundingClientRect();u.current={x:t-r.left,y:n-r.top},s(!0)},[e,a]),g=(0,Y.useCallback)(e=>{e.button===0&&(e.target.closest(m)||h(e.clientX,e.clientY))},[h,m]),_=(0,Y.useCallback)(e=>{if(e.target.closest(m))return;let t=e.touches[0];t&&h(t.clientX,t.clientY)},[h,m]),v=(0,Y.useCallback)((i,s)=>{if(!o||!e.current)return;let c=Math.abs(i-d.current.x),m=Math.abs(s-d.current.y);if(!f.current&&c<5&&m<5)return;f.current||(f.current=!0,l(!0),window.getSelection()?.removeAllRanges());let{offsetWidth:h,offsetHeight:g}=e.current,_=p.current??W(a),{top:v=0,right:y=0,bottom:b=0,left:x=0}=n||{},S={x:Math.max(x,Math.min(i-u.current.x-_.left,_.width-h-y)),y:Math.max(v,Math.min(s-u.current.y-_.top,_.height-g-b))};t(S),r?.(S)},[o,e,n,t,r,a]),y=(0,Y.useCallback)(e=>{v(e.clientX,e.clientY)},[v]),b=(0,Y.useCallback)(e=>{let t=e.touches[0];t&&v(t.clientX,t.clientY)},[v]),x=(0,Y.useCallback)(()=>{s(!1),l(!1)},[]);return(0,Y.useEffect)(()=>(o&&(document.addEventListener(`mousemove`,y),document.addEventListener(`mouseup`,x),document.addEventListener(`touchmove`,b),document.addEventListener(`touchend`,x),document.addEventListener(`touchcancel`,x)),()=>{document.removeEventListener(`mousemove`,y),document.removeEventListener(`mouseup`,x),document.removeEventListener(`touchmove`,b),document.removeEventListener(`touchend`,x),document.removeEventListener(`touchcancel`,x)}),[o,y,b,x]),{dragActive:c,dragHandlers:{onMouseDown:g,onTouchStart:_}}}})))()}var X,We;function Ge(){return(Ge=e((()=>{T(),X=t(),j(),K(),We=({opened:e,targetRef:t,targetGap:n,defaultPosition:r,savedPosition:i,externalPositionState:a,dragBoundary:o,frame:s})=>{let c=(0,X.useRef)(null),[l,u]=(0,X.useState)(null),d=(0,X.useCallback)(e=>{c.current=e,u(e)},[]),[f,p]=(0,X.useState)(()=>i??r??null),m=a?a[0]:f,h=(0,X.useCallback)(e=>{a?a[1](e):p(e)},[a?.[1]]);(0,X.useLayoutEffect)(()=>{if(!e)return;let r=l;if(!r)return;let i={width:r.offsetWidth,height:r.offsetHeight},a=W(s),c=m??(t?.current?je(t.current,n,a):Me()),u=ke(c,i,o,a);m&&u.x===m.x&&u.y===m.y||h(u)},[e,l,m,t,n,o,s,h]);let g=(0,X.useRef)(m);return(0,X.useEffect)(()=>{g.current=m},[m]),(0,X.useEffect)(()=>{if(!e)return;let t=w(()=>{let e=c.current,t=g.current;if(!e||!t)return;let n=ke(t,{width:e.offsetWidth,height:e.offsetHeight},o,W(s));(n.x!==t.x||n.y!==t.y)&&h(n)},100);window.addEventListener(`resize`,t);let n=U(s),r;return n&&(r=new ResizeObserver(t),r.observe(n)),()=>{window.removeEventListener(`resize`,t),r?.disconnect(),t.cancel()}},[e,o,s,h]),{popupPosition:m,setPopupPosition:h,positionForStorage:a?void 0:f??void 0,containerRef:c,setContainerRef:d}}})))()}var Z,Ke;function qe(){return(qe=e((()=>{Z=t(),j(),K(),Ke=({resizable:e,defaultSize:t,savedSize:n,dragBoundary:r,containerRef:i,onSizeChange:a,popupPosition:o,setPopupPosition:s,frame:c,isSectionOpen:l=!1})=>{let[u,d]=(0,Z.useState)(()=>n??t),[f,p]=(0,Z.useState)({}),[m,h]=(0,Z.useState)(null),g=(0,Z.useMemo)(()=>{if(!o)return`bottom-right`;let e=i.current,t={width:e?.offsetWidth??0,height:e?.offsetHeight??0};return Pe(Ne(o,t,r,W(c)))},[o,r,i,c]),_=m??g,v=(0,Z.useRef)(null),y=(0,Z.useRef)(null);(0,Z.useEffect)(()=>()=>{y.current?.disconnect()},[]);let b=(0,Z.useMemo)(()=>Fe(e,_),[e,_]);return{popupSize:u,resizableConfig:(0,Z.useMemo)(()=>{if(!b)return;let e=e=>{let t=i.current;if(t){let e=W(c),n=t.getBoundingClientRect(),a={left:n.left-e.left,top:n.top-e.top,right:n.right-e.left,bottom:n.bottom-e.top},o=_;h(o);let{top:l=0,right:u=0,bottom:d=0,left:f=0}=r??{},m=Math.min(800,o.includes(`left`)?a.right-f:e.width-a.left-u),g=Math.min(800,o.includes(`top`)?a.bottom-l:e.height-a.top-d);if(p({maxWidth:b.maxWidth?Math.min(b.maxWidth,m):m,maxHeight:b.maxHeight?Math.min(b.maxHeight,g):g}),o.includes(`top`)||o.includes(`left`)){let e={left:a.left,top:a.top,right:a.right,bottom:a.bottom,corner:o};v.current=e,y.current?.disconnect(),y.current=new ResizeObserver(()=>{let t=i.current;t&&s({x:o.includes(`left`)?e.right-t.offsetWidth:e.left,y:o.includes(`top`)?e.bottom-t.offsetHeight:e.top})}),y.current.observe(t)}}b.onResizeStart?.(e)},t=e=>{y.current?.disconnect(),y.current=null,h(null);let t=e?.current?.resizable??i.current;if(t){let e={width:t.offsetWidth,height:t.offsetHeight},n=v.current;n&&s({x:n.corner.includes(`left`)?n.right-e.width:n.left,y:n.corner.includes(`top`)?n.bottom-e.height:n.top}),d(e),a?.(e)}v.current=null,b.onResizeEnd?.(e)},n=l?615:b.minWidth,o=Math.min(800,f.maxWidth??800),m=Math.min(800,f.maxHeight??800);return{...b,defaultSize:u??b.defaultSize,minWidth:n,maxWidth:o,maxHeight:m,onResizeStart:e,onResizeEnd:t}},[b,_,r,u,f,a,i,s,c,l])}}})))()}var Q,Je,Ye,Xe;function Ze(){return(Ze=e((()=>{Q=t(),j(),Je=e=>!!e&&typeof e.x==`number`&&typeof e.y==`number`,Ye=e=>!!e&&typeof e.width==`number`&&typeof e.height==`number`,Xe=e=>{let t=typeof e==`string`?e:D,n=(0,Q.useCallback)(()=>{if(!e)return null;try{let e=localStorage.getItem(t);if(!e)return null;let n=JSON.parse(e);return!n||typeof n!=`object`?null:{position:Je(n.position)?n.position:void 0,size:Ye(n.size)?n.size:void 0}}catch(e){return console.error(`AiAgentPopup: failed to load state:`,e),null}},[e,t]),r=(0,Q.useCallback)(n=>{if(e)try{let e=localStorage.getItem(t),r=e?JSON.parse(e):{},i={position:n.position??r.position,size:n.size??r.size};localStorage.setItem(t,JSON.stringify(i))}catch(e){console.error(`AiAgentPopup: failed to save state:`,e)}},[e,t]),i=(0,Q.useRef)(void 0);return i.current===void 0&&(i.current=n()),{savedState:i.current,saveState:r}}})))()}var $,Qe,$e;function et(){return(et=e((()=>{T(),$=t(),j(),I(),K(),Ve(),Ue(),Ge(),qe(),Ze(),Qe=n(),$e=(0,$.forwardRef)((e,t)=>{let{children:n,leftPanel:r,opened:i,targetRef:a,targetGap:o=12,defaultPosition:s,positionState:c,onPositionChange:l,draggable:u=!0,dragBoundary:d,dragIgnoreSelector:f,useStorage:p=!1,resizable:m=!0,defaultSize:h=oe,onSizeChange:g,frame:_=`document`,style:v,className:y,...b}=e,{savedState:x,saveState:S}=Xe(p),C=(0,$.useMemo)(()=>Ae(d,4),[d]),w=r?.activeKey,T=w!==void 0,[te,ne]=(0,$.useState)(r?.defaultActiveKey??null),E=T?w:te,re=!!(r&&E!=null&&r.items.some(e=>G(e)&&e.key===E)),ie=(0,$.useCallback)(e=>{T||ne(e),r?.onActiveKeyChange?.(e)},[T,r?.onActiveKeyChange]),ae=(0,$.useMemo)(()=>r?{...r,activeKey:E,onActiveKeyChange:ie}:void 0,[r,E,ie]),{popupPosition:D,setPopupPosition:k,positionForStorage:A,containerRef:j,setContainerRef:M}=We({opened:i,targetRef:a,targetGap:o,defaultPosition:s,savedPosition:x?.position,externalPositionState:c,dragBoundary:C,frame:_}),{dragActive:ce,dragHandlers:le}=He({elementRef:j,setPosition:k,dragBoundary:C,onPositionChange:l,ignoreSelector:f,frame:_}),{popupSize:N,resizableConfig:ue}=Ke({resizable:m,defaultSize:h,savedSize:x?.size,dragBoundary:C,containerRef:j,onSizeChange:g,popupPosition:D,setPopupPosition:k,frame:_,isSectionOpen:re}),P=(0,$.useMemo)(()=>ee(S,300),[S]);(0,$.useEffect)(()=>{p&&P({position:A,size:N})},[p,A,N,P]);let de=(0,$.useMemo)(()=>({left:D?`${D.x}px`:0,top:D?`${D.y}px`:0,...D?null:{visibility:`hidden`},...v}),[D,v]);return(0,Qe.jsx)(se,{...b,ref:t,opened:i,frame:_,placement:`top-left`,resizable:ue,style:de,className:ce?`${y??``} ${O}`.trim():y,children:(0,Qe.jsx)(Be,{variant:`floating`,leftPanel:ae,ref:M,...u?le:null,children:n})})}),$e.displayName=`AiAgentPopup`})))()}export{De as i,et as n,H as r,$e as t};