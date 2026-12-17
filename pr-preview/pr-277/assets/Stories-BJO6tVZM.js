import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./preload-helper-BElaLaIQ.js";import{n as i,t as a}from"./react-Gwvb4P4p.js";import{bp as o}from"./vendor-BkL9tTI9.js";import{a as s,i as c,n as l,o as u,t as d}from"./styled-components-Ld94tcEN.js";import{fi as f,ir as p,pi as m,rr as h}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{YB as g,_I as _,xI as v}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as y}from"./icons-CTBMd2U2.js";import{di as b,oi as x,si as S,ui as C}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{B as w,K as ee,V as T,q as E,z as D}from"./utils-_JiChZG3.js";import{r as O,t as k}from"./Typography-sDFwsu4y.js";import{n as te,t as A}from"./EmptyState-DhOsUanx.js";var j,M,ne,N;function P(){return(P=e((()=>{j=i(),M=(0,j.createContext)(null),ne=M.Provider,N=()=>{let e=(0,j.useContext)(M);if(!e)throw Error(`Компоненты Stories должны использоваться внутри <Stories>.`);return e}})))()}var re,F;function I(){return(I=e((()=>{re=i(),F=e=>(0,re.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot)})))()}var L,ie,ae,R,z,B,oe;function V(){return(V=e((()=>{L={root:`df-stories`,preview:`df-stories-preview`,previewRing:`df-stories-preview__ring`,previewGap:`df-stories-preview__gap`,previewBody:`df-stories-preview__body`,previewTitle:`df-stories-preview__title`,viewer:`df-stories-viewer`,overlay:`df-stories-viewer__overlay`,stage:`df-stories-viewer__stage`,banner:`df-stories-banner`,progress:`df-stories-progress`,progressItem:`df-stories-progress__item`,content:`df-stories-content`,action:`df-stories-banner__action`,arrowPrev:`df-stories-viewer__arrow-prev`,arrowNext:`df-stories-viewer__arrow-next`,close:`df-stories-viewer__close`},ie=`linear-gradient(135deg, #08c6c9 0%, #99b0fe 100%)`,ae=`#ecf6fc`,R=`df-stories-banner`,z={duration:5e3,pauseHoldDelay:200,tapPrevZone:1/3,overlayColor:`#060a0c47`,zIndex:9e3},B={circle:98,ring:2,titleGap:6,rectRadiusOuter:12,rectRadiusGap:10,rectRadiusBody:8,bannerMaxWidth:430,bannerMaxHeight:900,bannerRadius:16,bannerPadding:28,stageWidth:558,progressHeight:4,progressRadius:2,progressFillRadius:6,progressGap:4},oe=`StoriesPreview`})))()}var se,H,ce,le,ue,de,fe;function pe(){return(pe=e((()=>{b(),S(),s(),V(),se={ring:()=>ie,fallback:()=>ae,boxShadow:()=>x.shadowDownSoftL},H=(e,t)=>e===`circle`?`50%`:`${{outer:B.rectRadiusOuter,body:B.rectRadiusBody}[t]}px`,ce=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: ${({$width:e})=>e}px;
`,le=u.button`
  position: relative;
  display: block;
  box-sizing: border-box;
  width: ${({$width:e})=>e}px;
  height: ${({$height:e})=>e}px;
  padding: 0;
  margin: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  border-radius: ${({$shape:e})=>H(e,`outer`)};
  outline: none;

  &:focus-visible {
    outline: 2px solid ${C.textAccent};
    outline-offset: 2px;
  }
`,ue=u.div`
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  padding: ${B.ring}px;
  background: ${se.ring};
  border-radius: ${({$shape:e})=>H(e,`outer`)};
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
`,de=u.div`
  position: absolute;
  inset: ${({$viewed:e})=>e?0:B.ring*2}px;
  box-sizing: border-box;
  box-shadow: ${se.boxShadow};
  background-color: ${se.fallback};
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  ${({$image:e})=>e&&l`
      /* Кавычки обязательны: без них data-URI и URL со спецсимволами
         (%, запятые, скобки) ломают парсинг url() и превью не отрисовывается. */
      background-image: url('${e}');
    `}
  border-radius: ${({$shape:e,$viewed:t})=>H(e,t?`outer`:`body`)};
`,fe=u.div`
  margin-top: ${B.titleGap}px;
  width: 100%;
  text-align: ${({$align:e})=>e};

  /* Текстовый блок на всю ширину — иначе text-align (влево/вправо) не имеет пространства. */
  & > * {
    width: 100%;
  }
`})))()}var U,W;function me(){return(me=e((()=>{O(),b(),D(),P(),I(),V(),pe(),U=a(),W=e=>{let{slides:t,shape:n=`circle`,title:r,titleProps:i,image:a,viewed:o=!1,size:s=B.circle,width:c,height:l,renderTrigger:u,className:d,__index:f=0}=e,{store:p,controller:m,preloadOnHover:h}=N(),g=F(p),_=g.isOpen&&g.groupIndex===f,v=n===`rect`?c??s:s,y=n===`rect`?l??s:s,b=()=>m.open(f),x=()=>{h&&t[0]&&w(t[0].src)},S=()=>u?u({index:f,viewed:o,isActive:_}):(0,U.jsxs)(U.Fragment,{children:[o?null:(0,U.jsx)(ue,{className:L.previewRing,$shape:n}),(0,U.jsx)(de,{className:L.previewBody,$shape:n,$viewed:o,$image:a})]}),ee={variant:`BodyXXS`,bold:!0,lines:2,tooltipText:r,color:C.textPrimary,...i,children:r},T=i?.style?.textAlign??`center`;return(0,U.jsxs)(ce,{className:[L.preview,d].filter(Boolean).join(` `),"data-component":oe,$width:v,children:[(0,U.jsx)(le,{type:`button`,"aria-label":r,$width:v,$height:y,$shape:n,onClick:b,onMouseEnter:x,children:S()}),r?(0,U.jsx)(fe,{className:L.previewTitle,style:{maxWidth:v},$align:T,children:(0,U.jsx)(k,{...ee})}):null]})}})))()}var he,ge;function _e(){return(_e=e((()=>{he=i(),n(),ge=(0,he.lazy)(()=>r(()=>Promise.resolve().then(()=>(jt(),Ot)).then(e=>({default:e.StoriesViewer})),void 0))})))()}var ve,ye;function be(){return(be=e((()=>{D(),ve=i(),ye=e=>{let t=(0,ve.useRef)(e);return t.current=e,(0,ve.useCallback)(e=>{let n=t.current[e];if(!n)return;n.slides.forEach(e=>w(e.src));let r=t.current[e+1];r?.slides[0]&&w(r.slides[0].src)},[])}})))()}var xe,Se;function Ce(){return(Ce=e((()=>{xe={isOpen:!1,groupIndex:0,slideIndex:0,isPlaying:!0,direction:`next`},Se=e=>{let t={...xe,...e},n=new Set;return{getSnapshot:()=>t,subscribe:e=>(n.add(e),()=>{n.delete(e)}),setState:e=>{Object.keys(e).some(n=>t[n]!==e[n])&&(t={...t,...e},n.forEach(e=>e()))}}}})))()}var we,Te,Ee;function De(){return(De=e((()=>{we=o(),Te=()=>typeof document<`u`&&typeof document.startViewTransition==`function`,Ee=(e,t)=>{let{direction:n=`next`,enabled:r=!0}=t??{};if(!r||!Te()){e();return}let i=document;i.documentElement.dataset.dfStoriesDir=n,i.startViewTransition(()=>(0,we.flushSync)(e)).finished.finally(()=>{delete i.documentElement.dataset.dfStoriesDir})}})))()}var Oe;function ke(){return(ke=e((()=>{s(),Oe=u.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
`})))()}var G,K,Ae,je,Me,Ne,Pe,q;function Fe(){return(Fe=e((()=>{G=i(),me(),_e(),be(),Ce(),P(),I(),De(),V(),ke(),K=a(),Ae=e=>(0,G.isValidElement)(e)&&e.type===W,je=e=>{let t=[];return G.Children.forEach(e,e=>{Ae(e)?t.push(e):(0,G.isValidElement)(e)&&e.props?.children&&t.push(...je(e.props.children))}),t},Me=(e,t)=>G.Children.map(e,e=>{if(Ae(e)){let n=t.value;return t.value+=1,(0,G.cloneElement)(e,{__index:n})}return(0,G.isValidElement)(e)&&e.props?.children?(0,G.cloneElement)(e,void 0,Me(e.props.children,t)):e}),Ne=()=>{let{store:e}=N(),{isOpen:t}=F(e),[n,r]=(0,G.useState)(t);return(0,G.useEffect)(()=>{t&&r(!0)},[t]),n?(0,K.jsx)(G.Suspense,{fallback:null,children:(0,K.jsx)(ge,{})}):null},Pe=(e,t)=>{let{children:n,defaultDuration:r=z.duration,open:i,defaultOpen:a,activeGroupIndex:o,activeSlideIndex:s,onOpenChange:c,onGroupChange:l,onSlideChange:u,onComplete:d,onGroupComplete:f,onClose:p,onError:m,renderError:h,overlay:g=!0,overlayColor:_=z.overlayColor,zIndex:v=z.zIndex,preloadOnHover:y=!0,loadingDelay:b=0,pauseHoldDelay:x=z.pauseHoldDelay,groupTransition:S=`slide`,arrows:C=`auto`,hideDisabledArrows:w=!0,mode:ee,className:T}=e,E=je(n).map(e=>({slides:e.props.slides??[],defaultDuration:e.props.defaultDuration})),D=(0,G.useRef)();D.current||=Se({isOpen:a??!1});let O=D.current,k=(0,G.useRef)(E);k.current=E;let te=(0,G.useRef)({groupTransition:S});te.current={groupTransition:S};let A=(0,G.useRef)({onOpenChange:c,onGroupChange:l,onSlideChange:u,onComplete:d,onGroupComplete:f,onClose:p});A.current={onOpenChange:c,onGroupChange:l,onSlideChange:u,onComplete:d,onGroupComplete:f,onClose:p};let j=(0,G.useRef)();if(!j.current){let e=(e,t)=>O.setState({slideIndex:e,direction:t,isPlaying:!0}),t=(e,t,n)=>Ee(()=>O.setState({groupIndex:e,slideIndex:t,direction:n,isPlaying:!0}),{direction:n,enabled:te.current.groupTransition!==`none`}),n=()=>{A.current.onComplete?.(),O.setState({isOpen:!1,isPlaying:!1})};j.current={open:(e,t)=>{let n=O.getSnapshot();O.setState({isOpen:!0,groupIndex:e??n.groupIndex,slideIndex:t??0,isPlaying:!0,direction:`next`})},close:()=>O.setState({isOpen:!1,isPlaying:!1}),next:()=>{let r=O.getSnapshot(),i=k.current[r.groupIndex]?.slides.length??0;r.slideIndex+1<i?e(r.slideIndex+1,`next`):r.groupIndex+1<k.current.length?(A.current.onGroupComplete?.(r.groupIndex),t(r.groupIndex+1,0,`next`)):(A.current.onGroupComplete?.(r.groupIndex),n())},prev:()=>{let n=O.getSnapshot();n.slideIndex>0?e(n.slideIndex-1,`prev`):n.groupIndex>0&&t(n.groupIndex-1,0,`prev`)},nextGroup:()=>{let e=O.getSnapshot();e.groupIndex+1<k.current.length&&t(e.groupIndex+1,0,`next`)},prevGroup:()=>{let e=O.getSnapshot();e.groupIndex>0&&t(e.groupIndex-1,0,`prev`)},goTo:(n,r)=>{let i=O.getSnapshot(),a=n<i.groupIndex?`prev`:`next`;n===i.groupIndex?e(r??0,a):t(n,r??0,a)},pause:()=>O.setState({isPlaying:!1}),resume:()=>O.setState({isPlaying:!0})}}let M=j.current,N=ye(E),P=(0,G.useRef)(O.getSnapshot());(0,G.useEffect)(()=>O.subscribe(()=>{let e=P.current,t=O.getSnapshot();P.current=t;let n=A.current;e.isOpen===t.isOpen?t.isOpen&&(e.groupIndex!==t.groupIndex&&n.onGroupChange?.(t.groupIndex),(e.groupIndex!==t.groupIndex||e.slideIndex!==t.slideIndex)&&n.onSlideChange?.(t.groupIndex,t.slideIndex)):(n.onOpenChange?.(t.isOpen,{groupIndex:t.groupIndex}),t.isOpen?(n.onGroupChange?.(t.groupIndex),n.onSlideChange?.(t.groupIndex,t.slideIndex)):n.onClose?.())}),[O]),(0,G.useEffect)(()=>{i!==void 0&&O.setState({isOpen:i})},[i,O]),(0,G.useEffect)(()=>{o!==void 0&&O.setState({groupIndex:o})},[o,O]),(0,G.useEffect)(()=>{s!==void 0&&O.setState({slideIndex:s})},[s,O]),(0,G.useImperativeHandle)(t,()=>({...M,getState:()=>{let e=O.getSnapshot();return{isOpen:e.isOpen,groupIndex:e.groupIndex,slideIndex:e.slideIndex,isPlaying:e.isPlaying}}}),[M,O]);let re={store:O,controller:M,groups:E,defaultDuration:r,pauseHoldDelay:x,tapPrevZone:z.tapPrevZone,preloadGroup:N,preloadOnHover:y,loadingDelay:b,overlay:g,overlayColor:_,zIndex:v,groupTransition:S,arrows:C,hideDisabledArrows:w,mode:ee,onError:m,renderError:h};return(0,K.jsxs)(ne,{value:re,children:[(0,K.jsx)(Oe,{className:[L.root,T].filter(Boolean).join(` `),children:Me(n,{value:0})}),(0,K.jsx)(Ne,{})]})},q=(0,G.forwardRef)(Pe),q.Preview=W,q.displayName=`Stories`})))()}var J,Ie;function Le(){return(Le=e((()=>{J=i(),Ie=({controller:e,pauseHoldDelay:t,tapPrevZone:n,isOpen:r})=>{let i=(0,J.useRef)(),a=(0,J.useRef)(!1),o=(0,J.useRef)(`next`),s=()=>{i.current&&=(clearTimeout(i.current),void 0)},c=r=>{let c=r.currentTarget.getBoundingClientRect(),l=c.width>0?(r.clientX-c.left)/c.width:1;o.current=l<n?`prev`:`next`,a.current=!1,s(),i.current=setTimeout(()=>{a.current=!0,e.pause()},t)},l=()=>{s(),a.current?(a.current=!1,e.resume()):o.current===`prev`?e.prev():e.next()},u=()=>{s(),a.current&&(a.current=!1,e.resume())};return(0,J.useEffect)(()=>{if(!r)return;let t=t=>{t.key===`ArrowLeft`?(t.preventDefault(),e.prev()):t.key===`ArrowRight`?(t.preventDefault(),e.next()):t.key===`Escape`&&(t.preventDefault(),e.close())};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[r,e]),{onPointerDown:c,onPointerUp:l,onPointerLeave:u,onPointerCancel:u}}})))()}var Re,ze,Be,Ve;function He(){return(He=e((()=>{b(),s(),V(),Re=u.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: ${C.surfaceSolidCard};
`,ze=u.img`
  width: 100%;
  height: 100%;
  object-fit: ${({$objectFit:e})=>e};
  opacity: ${({$loaded:e})=>+!!e};
  transition: opacity 0.2s ease;
  user-select: none;
`,Be=u.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
`,Ve=u.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${B.bannerPadding}px;
`})))()}var Y,Ue;function We(){return(We=e((()=>{p(),V(),He(),Y=a(),Ue=({slide:e,status:t,errorNode:n})=>{let r=e.objectFit??`cover`,i=t===`loaded`;return t===`error`?(0,Y.jsx)(Re,{className:L.content,children:(0,Y.jsx)(Ve,{children:n})}):(0,Y.jsxs)(Re,{className:L.content,children:[(0,Y.jsx)(ze,{src:e.src,alt:``,draggable:!1,$objectFit:r,$loaded:i}),t===`loading`?(0,Y.jsx)(Be,{children:(0,Y.jsx)(h,{view:`default`,size:`l`})}):null]})}})))()}var X,Ge,Ke;function qe(){return(qe=e((()=>{X=i(),Ge=(e,t)=>{e&&(e.style.transform=`scaleX(${t})`)},Ke=({fillRef:e,active:t,duration:n,isPlaying:r,isReady:i,resetKey:a,onComplete:o})=>{let s=(0,X.useRef)(0),c=(0,X.useRef)(o);c.current=o,(0,X.useEffect)(()=>{s.current=0,Ge(e.current,0)},[a,e]),(0,X.useEffect)(()=>{if(!t||!r||!i||n<=0)return;let a=0,o=performance.now(),l=t=>{s.current+=t-o,o=t;let r=Math.min(1,s.current/n);Ge(e.current,r),r>=1?c.current():a=requestAnimationFrame(l)};return a=requestAnimationFrame(l),()=>cancelAnimationFrame(a)},[t,r,i,n,a,e])}})))()}var Je,Ye,Xe;function Ze(){return(Ze=e((()=>{s(),V(),Je=u.div`
  display: flex;
  gap: ${B.progressGap}px;
  width: 100%;
`,Ye=u.div`
  position: relative;
  flex: 1 1 0;
  height: ${B.progressHeight}px;
  border-radius: ${B.progressRadius}px;
  overflow: hidden;
  background: ${({$bg:e})=>e};
`,Xe=u.span`
  position: absolute;
  inset: 0;
  border-radius: ${B.progressFillRadius}px;
  background: ${({$color:e})=>e};
  transform: scaleX(0);
  transform-origin: left center;
  will-change: transform;
`})))()}var Qe,$e,et;function tt(){return(tt=e((()=>{b(),ee(),Qe=i(),qe(),P(),I(),V(),Ze(),$e=a(),et=({isReady:e})=>{let{store:t,controller:n,groups:r,defaultDuration:i,mode:a}=N(),{groupIndex:o,slideIndex:s,isPlaying:c,isOpen:l}=F(t),u=E(),d=(a??u)===`dark`,f=d?C.onLightSurfaceTransparentTertiary:C.onDarkSurfaceTransparentTertiary,p=d?C.onLightSurfaceTransparentDeep:C.onDarkSurfaceTransparentDeep,m=r[o],h=m?.slides??[],g=(0,Qe.useRef)(null),_=h[s]?.duration??m?.defaultDuration??i;return Ke({fillRef:g,active:l,duration:_,isPlaying:c,isReady:e,resetKey:`${o}-${s}`,onComplete:n.next}),(0,$e.jsx)(Je,{className:L.progress,children:h.map((e,t)=>{let n=e.id??`${o}-${t}`,r=t<s,i=t===s;return(0,$e.jsx)(Ye,{className:L.progressItem,$bg:r?p:f,children:i?(0,$e.jsx)(Xe,{ref:g,$color:p}):null},n)})})}})))()}var nt,rt,it,at,ot,st,ct;function lt(){return(lt=e((()=>{s(),V(),nt=c`
  from {
    opacity: 0;
    transform: scale(0.92) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
`,rt=c`
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.96) translateY(6px);
  }
`,it=u.div`
  position: relative;
  /* Высота ведущая (ограничена вьюпортом в StyledStage), ширина следует за ней
     по фиксированной пропорции — компонент ужимается пропорционально при
     уменьшении высоты вьюпорта. */
  height: 100%;
  width: auto;
  aspect-ratio: ${B.bannerMaxWidth} /
    ${B.bannerMaxHeight};
  max-width: calc(
    100vw - ${B.stageWidth-B.bannerMaxWidth}px
  );
  border-radius: ${B.bannerRadius}px;
  overflow: hidden;
  view-transition-name: ${R};
  animation: ${({$closing:e})=>e?rt:nt}
    ${({$closing:e})=>e?`0.2s`:`0.24s`} ease forwards;
`,at=u.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  touch-action: none;
`,ot=u.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  padding: ${B.bannerPadding}px;
  pointer-events: none;
`,st=u.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 2;
  padding: ${B.bannerPadding}px;
  pointer-events: none;
`,ct=u.div`
  pointer-events: auto;
`})))()}var ut,Z,dt;function ft(){return(ft=e((()=>{te(),D(),ut=i(),Le(),P(),I(),V(),We(),tt(),lt(),Z=a(),dt=({closing:e,onAnimationEnd:t})=>{let{store:n,controller:r,groups:i,pauseHoldDelay:a,tapPrevZone:o,loadingDelay:s,onError:c,renderError:l}=N(),{groupIndex:u,slideIndex:d,isOpen:f}=F(n),p=i[u]?.slides[d],{status:m,reload:h}=T(p?.src,s),g=Ie({controller:r,pauseHoldDelay:a,tapPrevZone:o,isOpen:f}),_=(0,ut.useRef)();(0,ut.useEffect)(()=>{if(m!==`error`||!p)return;let e=`${u}-${d}`;_.current!==e&&(_.current=e,c?.({groupIndex:u,slideIndex:d,slide:p,retry:h}))},[m,u,d,p,c,h]);let v=e=>e.stopPropagation(),y=e=>{e.target===e.currentTarget&&t()};if(!p)return null;let{footer:b}=p,x=l?l({groupIndex:u,slideIndex:d,slide:p,retry:h}):(0,Z.jsx)(A,{size:`s`,variant:`loading`,title:`Не удалось загрузить`,centered:!0,buttons:[{type:`link`,props:{text:`Обновить`,view:`accent`,onClick:h}}]});return(0,Z.jsxs)(it,{className:L.banner,$closing:e,onClick:v,onAnimationEnd:y,children:[(0,Z.jsx)(Ue,{slide:p,status:m,errorNode:x}),m===`error`?null:(0,Z.jsx)(at,{...g}),(0,Z.jsx)(ot,{children:(0,Z.jsx)(et,{isReady:m===`loaded`})}),b?(0,Z.jsx)(st,{children:(0,Z.jsx)(ct,{className:L.action,children:b})}):null]})}})))()}var pt,mt,ht,gt,_t,vt,yt,bt;function xt(){return(xt=e((()=>{s(),V(),pt=c`
  from { opacity: 0; }
  to { opacity: 1; }
`,mt=c`
  from { opacity: 1; }
  to { opacity: 0; }
`,ht=e=>l`
  animation: ${e?mt:pt} ${e?`0.2s`:`0.24s`} ease
    forwards;
`,gt=u.div`
  position: fixed;
  inset: 0;
  z-index: ${({$zIndex:e})=>e};
  display: flex;
  align-items: center;
  justify-content: center;
`,_t=u.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  opacity: ${({$closing:e})=>+!e};
  transition: opacity 0.24s ease;
`,vt=u.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  /* Ширина подстраивается под баннер (он ведётся высотой), чтобы стрелки
     оставались вплотную к нему при уменьшении вьюпорта. По бокам — просветы
     под стрелки: (stageWidth - bannerMaxWidth) / 2. */
  width: fit-content;
  max-width: min(${B.stageWidth}px, 100vw);
  height: min(${B.bannerMaxHeight}px, calc(100vh - 32px));
  padding: 0 ${(B.stageWidth-B.bannerMaxWidth)/2}px;
  outline: none;
`,yt=u.div`
  position: absolute;
  top: 50%;
  ${({$side:e})=>e===`prev`?`left: 0;`:`right: 0;`}
  z-index: 3;
  transform: translateY(-50%);
  ${({$closing:e})=>ht(e)}
`,bt=u.div`
  position: absolute;
  top: 0;
  right: 0;
  z-index: 3;
  ${({$closing:e})=>ht(e)}
`})))()}var St,Ct,wt,Tt,Et;function Dt(){return(Dt=e((()=>{s(),V(),St=c`
  from { transform: translateX(24px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`,Ct=c`
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(-24px); opacity: 0; }
`,wt=c`
  from { transform: translateX(-24px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`,Tt=c`
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(24px); opacity: 0; }
`,Et=d`
  ::view-transition-old(${R}),
  ::view-transition-new(${R}) {
    animation-duration: 0.3s;
    animation-timing-function: ease;
  }
  html[data-df-stories-dir='next']::view-transition-new(${R}) {
    animation-name: ${St};
  }
  html[data-df-stories-dir='next']::view-transition-old(${R}) {
    animation-name: ${Ct};
  }
  html[data-df-stories-dir='prev']::view-transition-new(${R}) {
    animation-name: ${wt};
  }
  html[data-df-stories-dir='prev']::view-transition-old(${R}) {
    animation-name: ${Tt};
  }
`})))()}var Ot=t({StoriesViewer:()=>At}),Q,kt,$,At;function jt(){return(jt=e((()=>{m(),y(),Q=i(),kt=o(),P(),I(),V(),ft(),xt(),Dt(),$=a(),At=()=>{let{store:e,controller:t,groups:n,overlay:r,overlayColor:i,zIndex:a,groupTransition:o,arrows:s,hideDisabledArrows:c,preloadGroup:l}=N(),{isOpen:u,groupIndex:d,slideIndex:p}=F(e),[m,h]=(0,Q.useState)(u),y=(0,Q.useRef)(null);(0,Q.useEffect)(()=>{u&&h(!0)},[u]),(0,Q.useEffect)(()=>{u&&y.current?.focus()},[u]),(0,Q.useEffect)(()=>{u&&l(d)},[u,d,l]);let b=m&&!u,x=(0,Q.useCallback)(()=>{b&&h(!1)},[b]);if(!m||typeof document>`u`)return null;let S=n[d]?.slides.length??0,C=d>0||p>0,w=p+1<S||d+1<n.length,ee=n.reduce((e,t)=>e+t.slides.length,0),T=s===`always`||s===`auto`&&ee>1,E=T&&(C||!c),D=T&&(w||!c),O=e=>e.stopPropagation(),k=(0,$.jsxs)(gt,{className:L.viewer,$zIndex:a,onClick:()=>t.close(),children:[r?(0,$.jsx)(_t,{className:L.overlay,$color:i,$closing:b}):null,o===`slide`?(0,$.jsx)(Et,{}):null,(0,$.jsxs)(vt,{ref:y,tabIndex:-1,className:L.stage,children:[E?(0,$.jsx)(yt,{className:L.arrowPrev,$side:`prev`,$closing:b,onClick:O,children:(0,$.jsx)(f,{size:`s`,view:`white`,pin:`circle-circle`,"aria-label":`Назад`,disabled:!C,onClick:()=>t.prev(),children:(0,$.jsx)(v,{size:`s`})})}):null,(0,$.jsx)(dt,{closing:b,onAnimationEnd:x}),D?(0,$.jsx)(yt,{className:L.arrowNext,$side:`next`,$closing:b,onClick:O,children:(0,$.jsx)(f,{size:`s`,view:`white`,pin:`circle-circle`,"aria-label":`Вперёд`,disabled:!w,onClick:()=>t.next(),children:(0,$.jsx)(_,{size:`s`})})}):null,(0,$.jsx)(bt,{className:L.close,$closing:b,onClick:O,children:(0,$.jsx)(f,{size:`s`,view:`white`,pin:`circle-circle`,"aria-label":`Закрыть`,onClick:()=>t.close(),children:(0,$.jsx)(g,{size:`s`})})})]})]});return(0,kt.createPortal)(k,document.body)}})))()}export{V as a,me as i,Fe as n,L as o,W as r,q as t};