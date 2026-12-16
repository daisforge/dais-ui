import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-BfWV8QfK.js";import{Ar as o,fi as s,kr as c,pi as l}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{kg as u,xE as d}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as f}from"./icons-Wyrb_c0k.js";import{f as p,l as m,o as h}from"./constants-hzZtYMlZ.js";import{di as g,oi as _,si as v,ui as y}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{bt as b,f as x,g as ee}from"./utils-DkTLrY_M.js";var S,C;function w(){return(w=e((()=>{S={popoverContentContainer:`ai-agent-popover-content-container`,popoverIconTrigger:`ai-agent-popover-icon-trigger`},C={root:`popover-root`,arrow:`popover-arrow`}})))()}var T,E,D;function O(){return(O=e((()=>{T={purple:`#b559f3`,blue:`#7496fd`},E={x:window.innerWidth-100,y:window.innerHeight-100},D=`ai-agent-popover-position`})))()}var k,A,j,te;function M(){return(M=e((()=>{l(),o(),h(),g(),v(),i(),w(),O(),k=`${C.arrow}:before`,A={spaceX4:()=>p.x4,spaceX3:()=>p.x3,brS:()=>m.s},j=a(c)`
  --ai-agent-popover-content-container-pd: ${A.spaceX4} ${A.spaceX3}
    ${A.spaceX3} ${A.spaceX3};
  --ai-agent-popover-border-radius: ${A.brS};
  ${({$draggable:e,$position:t})=>{if(e)return``;if(typeof t==`string`)switch(t){case`top-left`:return`
            position: fixed;
            left: 56px;
            top: 56px;
          `;case`top-right`:return`
            position: fixed;
            right: 56px;
            top: 56px;
          `;case`bottom-left`:return`
            position: fixed;
            left: 56px;
            bottom: 56px;
          `;case`bottom-right`:return`
            position: fixed;
            right: 56px;
            bottom: 56px;
          `;default:return`
          position: fixed;
          right: 56px;
          bottom: 56px;`}return``}}

  & :is(.${C.root}, .${S.popoverContentContainer}) {
    border-radius: var(--ai-agent-popover-border-radius);
  }

  & .${S.popoverContentContainer} {
    padding: var(--ai-agent-popover-content-container-pd);
    background: ${()=>y.surfaceSolidCard};
    height: 100%;
  }

  & .${k} {
    background: ${()=>y.surfaceSolidCard};
  }
`,te=a(s)`
  && {
    width: 72px !important;
    height: 72px !important;
    border-radius: 100% !important;
    box-shadow: ${()=>_.shadowDownSoftM} !important;
    background: linear-gradient(
      to right,
      ${T.purple} 0%,
      ${T.blue} 100%
    ) !important;
    transition: transform 0.3s ease !important;

    &.${S.popoverIconTrigger} svg {
      transition: transform 0.3s ease-in-out !important;
      transform-origin: center center !important;
      will-change: transform !important;
    }

    &:hover {
      transform: scale(1.02) !important;
      &.${S.popoverIconTrigger} svg {
        transform: scaleX(-1) !important;
      }
      background: linear-gradient(
        to right,
        ${T.purple} 0%,
        ${T.blue} 100%
      ) !important;
    }
  }
`})))()}var N,ne,re,ie,ae,P,F,I,L;function R(){return(R=e((()=>{O(),N=e=>e?typeof e==`string`&&[`top-right`,`top-left`,`bottom-right`,`bottom-left`].includes(e):!1,ne=e=>N(e)?e.split(`-`)[0]:e,re=({position:e,size:t={width:0,height:0},boundary:n={},enableLogs:r=!1})=>{let{innerWidth:i,innerHeight:a}=window,{left:o=0,right:s=0,top:c=0,bottom:l=0}=n,u=i-o-s,d=a-c-l,f=u/3,p=d/2,m=e.x-o,h=e.y-c;if(t.width===0||t.height===0)return h<p?m<f?1:m<2*f?2:3:m<f?4:m<2*f?5:6;let g={1:0,2:0,3:0,4:0,5:0,6:0};for(let e=1;e<=6;e+=1){let n=(e-1)%3*f,r=e<=3?0:p,i=n+f,a=r+p,o=m+t.width,s=h+t.height,c=Math.max(0,Math.min(o,i)-Math.max(m,n))*Math.max(0,Math.min(s,a)-Math.max(h,r));g[e]=c}r&&(console.group(`getCurrentSector (advanced)`),console.log(`Sector coverage:`,g),console.groupEnd());let _=1,v=g[1];for(let e=1;e<=6;e+=1){let t=e;g[t]>v&&(v=g[t],_=t)}return _},ie=e=>{switch(e){case 1:return`bottom-right`;case 2:return`bottom`;case 3:return`bottom-left`;case 4:return`top-right`;case 5:return`top`;case 6:return`top-left`;default:return`auto`}},ae=(e,t,n={width:0,height:0})=>{let r=window.innerWidth,i=window.innerHeight,{top:a=0,right:o=0,bottom:s=0,left:c=0}=t||{},{width:l,height:u}=n,d=(e,t)=>e>t?e:t,f=d(c,56),p=d(o,56),m=d(a,56),h=d(s,56),g={top:m,right:r-p,bottom:i-h,left:f};switch(e){case`top-left`:return{x:Math.min(g.left,r-l-p),y:Math.min(g.top,i-u-h)};case`top-right`:return{x:Math.max(g.right-l,f),y:Math.min(g.top,i-u-h)};case`bottom-left`:return{x:Math.min(g.left,r-l-p),y:Math.max(g.bottom-u,m)};case`bottom-right`:return{x:Math.max(g.right-l,f),y:Math.max(g.bottom-u,m)};default:return E}},P=e=>{if(!e||typeof e!=`string`)return`bottom-right`;switch(e){case`top-left`:return`top-left`;case`top-right`:return`top-right`;case`bottom-left`:return`bottom-left`;case`bottom-right`:return`bottom-right`;case`top`:return`top-right`;default:return`bottom-right`}},F=(e,t)=>e[0]===t[0]&&e[1]===t[1],I=e=>typeof e==`string`&&[`top`,`bottom`,`top-left`,`top-right`,`bottom-left`,`bottom-right`].includes(e),L=(e,t={width:0,height:0},n={top:0,right:0,bottom:0,left:0})=>{let{innerWidth:r,innerHeight:i}=window;return{x:Math.max(n.left,Math.min(e.x,r-t.width-n.right)),y:Math.max(n.top,Math.min(e.y,i-t.height-n.bottom))}}})))()}var z,B;function V(){return(V=e((()=>{z=n(),O(),B=(e,t,n,r,i)=>{let[a,o]=e,[s,c]=(0,z.useState)(!1),l=(0,z.useRef)({x:0,y:0}),u=(0,z.useRef)({x:0,y:0}),d=(0,z.useRef)(!1),f=(0,z.useRef)(a),p=(0,z.useCallback)((e,n)=>{if(!t?.current)return;d.current=!1,u.current={x:e,y:n},f.current=a;let r=t.current.getBoundingClientRect();l.current={x:e-r.left,y:n-r.top},c(!0)},[t,a]),m=(0,z.useCallback)(e=>{e.preventDefault(),e.stopPropagation(),p(e.clientX,e.clientY)},[p]),h=(0,z.useCallback)(e=>{let t=e.touches[0];t&&p(t.clientX,t.clientY)},[p]),g=(0,z.useCallback)((e,a)=>{if(!s||!t?.current)return;let c=Math.abs(e-u.current.x),f=Math.abs(a-u.current.y);if(!d.current&&c<5&&f<5)return;d.current=!0;let{offsetWidth:p,offsetHeight:m}=t.current,{innerWidth:h,innerHeight:g}=window,{top:_=0,right:v=0,bottom:y=0,left:b=0}=n||{},x={x:Math.max(b,Math.min(e-l.current.x,h-p-v)),y:Math.max(_,Math.min(a-l.current.y,g-m-y))};o(x),r?.(x),i?.()},[s,t,n,o,r,i]),_=(0,z.useCallback)(e=>{g(e.clientX,e.clientY)},[g]),v=(0,z.useCallback)(e=>{let t=e.touches[0];t&&g(t.clientX,t.clientY)},[g]),y=(0,z.useCallback)(()=>{c(!1)},[]);return(0,z.useEffect)(()=>(s&&(document.addEventListener(`mousemove`,_),document.addEventListener(`mouseup`,y)),()=>{document.removeEventListener(`mousemove`,_),document.removeEventListener(`mouseup`,y)}),[s,_,v,y]),{position:a,handleMouseDown:m,isDragging:s,wasDragged:d.current,touchHandlers:{onTouchStart:h,onTouchMove:v,onTouchEnd:y}}}})))()}var H,oe;function U(){return(U=e((()=>{H=n(),O(),R(),oe=(e,t,n,r={top:0,bottom:0,left:0,right:0})=>{let i=(0,H.useCallback)(()=>{if(!e)return null;let t=typeof e==`string`?e:D;try{let e=localStorage.getItem(t);if(!e)return null;let i=JSON.parse(e);return L(i,n,{top:r.top??0,right:r.right??0,bottom:r.bottom??0,left:r.left??0})}catch(e){return console.error(`Failed to load position:`,e),null}},[r,n,e]),a=(0,H.useCallback)(t=>{if(!e)return;let n=typeof e==`string`?e:D;try{localStorage.setItem(n,JSON.stringify(t))}catch(e){console.error(`Failed to save position:`,e)}},[e]);return{savedPosition:(0,H.useMemo)(()=>i(),[i])||t,savePosition:a}}})))()}var W,G,K;function q(){return(q=e((()=>{f(),g(),x(),W=t(n(),1),w(),O(),M(),R(),V(),U(),G=r(),K=({opened:e,onToggle:t,children:n,target:r,offset:i=[0,14],placement:a=`auto`,trigger:o=`click`,contentContainerClassNames:s,dragBoundary:c,draggable:l=!1,positionState:f,ignoreToggleOnDrag:p=!0,defaultPosition:m=`bottom-right`,onPositionChange:h,calculateOffset:g=!0,calculatePlacement:_=!0,useStorage:v=!1,resizable:x,onResizeStart:C,onResizeEnd:w,targetDataAttributes:T,...E})=>{let D=(0,W.useRef)(null),O=(0,W.useRef)(null),k=(0,W.useRef)(a),[A,M]=(0,W.useState)({width:0,height:0}),[L,R]=(0,W.useState)(!1),z=e===void 0?L:e,[V,H]=(0,W.useState)(a);(0,W.useEffect)(()=>{k.current=a,H(a)},[a]);let U=(0,W.useMemo)(()=>typeof m==`string`?ae(m,c,A):m,[m,c,A]),{savedPosition:K,savePosition:q}=oe(v,U,A,c),[se,J]=(0,W.useState)(K),[Y,X]=f||[se,J];(0,W.useEffect)(()=>{!f&&v&&q(Y)},[Y,f,v,q]),(0,W.useEffect)(()=>{f&&J(f[0])},[f]),(0,W.useEffect)(()=>{f||J(K)},[K,f]);let[ce,Z]=(0,W.useState)(i),le=(0,W.useCallback)(e=>{if(!D.current)return!1;let{height:t}=D.current.getBoundingClientRect(),{y:n}=Y,r,i;switch(e){case`top`:case`top-left`:case`top-right`:r=n-t,i=n;break;case`bottom`:case`bottom-left`:case`bottom-right`:r=n,i=n+t;break;default:return!0}return r>=10&&i<=window.innerHeight-10},[Y]),ue=(0,W.useCallback)(()=>{if(!D.current||!_||!z)return;let e=O.current?.getBoundingClientRect(),t=re({position:Y,size:{width:e?.width??0,height:e?.height??0},boundary:c}),n=ie(t),r=t===2||t===5?t===2?`bottom`:`top`:n;I(r)&&!le(r)?(k.current=`auto`,H(`auto`)):k.current!==r&&r&&(k.current=r,H(r))},[_,z,Y,c,le]),Q=(0,W.useCallback)(()=>{if(!D.current||!z||!g)return;let e=D.current.offsetWidth,t=k.current;if(t===`top`||t===`bottom`)Z(e=>F(e,i)?e:i);else if(N(t)){let n=[(t.includes(`left`)?1:-1)*(-e/2+26),i[1]];Z(e=>{let t=[n[0],n[1]];return F(e,t)?e:t})}else Z(e=>F(e,i)?e:i)},[g,z,i]);(0,W.useEffect)(()=>{let e=ee(()=>{X(e=>({x:Math.max(c?.left||0,Math.min(e.x,window.innerWidth-A.width-(c?.right||0))),y:Math.max(c?.top||0,Math.min(e.y,window.innerHeight-A.height-(c?.bottom||0)))}))},200);return window.addEventListener(`resize`,e),()=>{e.cancel(),window.removeEventListener(`resize`,e)}},[A,c,X]),(0,W.useLayoutEffect)(()=>{z&&(ue(),Q())},[z,Y]),(0,W.useLayoutEffect)(()=>{if(!O.current)return;let e=()=>{let e=O.current?.getBoundingClientRect();e&&M({width:e.width,height:e.height})};e();let t=b(e);return O.current&&t.observe(O.current),()=>t.disconnect()},[]),(0,W.useLayoutEffect)(()=>{if(!D.current||!z)return;let e=b(()=>{Q()});return e.observe(D.current),Q(),()=>e.disconnect()},[z]);let{handleMouseDown:de,wasDragged:fe,touchHandlers:pe}=B([Y,X],O,c,h,ue),$=(0,W.useCallback)((n,r)=>{e===void 0&&R(n),t?.(n,r)},[e,t]),me=(0,W.useCallback)(e=>{l&&fe&&p?(e.preventDefault(),e.stopPropagation()):$(!z,e)},[l,fe,z,$,p]),he=(0,W.useMemo)(()=>({position:`fixed`,left:`${Y.x}px`,top:`${Y.y}px`,zIndex:9999,transform:`none`}),[Y]),ge=(0,W.useMemo)(()=>{if(!x)return;let e=P(V),t=[`top-left`,`top-right`,`bottom-left`,`bottom-right`],n={};e.includes(`left`)&&(n.transform=`scaleX(-1)`),e.includes(`top`)&&(n.transform=n.transform?`scale(-1, -1)`:`scaleY(-1)`);let r=(0,G.jsx)(u,{color:y.textTertiary,style:n}),i={icons:{topLeft:e===`top-left`?r:null,topRight:e===`top-right`?r:null,bottomLeft:e===`bottom-left`?r:null,bottomRight:e===`bottom-right`?r:null},hiddenIcons:t.filter(t=>t!==e),minHeight:135,minWidth:235};if(typeof x==`function`){let e=x(V);return{...i,...e,icons:{...i.icons,...e?.icons},hiddenIcons:e?.hiddenIcons??i.hiddenIcons}}return i},[x,V]);return(0,G.jsx)(`div`,{ref:O,style:he,...pe,children:(0,G.jsx)(j,{opened:z,onToggle:$,role:`presentation`,target:(0,G.jsx)(te,{size:`s`,className:S.popoverIconTrigger,onMouseDown:l?de:void 0,onClick:me,style:{cursor:`pointer`},...T,children:(0,G.jsx)(d,{size:`m`})}),offset:ce,placement:ne(k.current),trigger:o,hasArrow:!0,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,animated:!0,view:`default`,resizable:ge,onResizeStart:C,onResizeEnd:w,$draggable:l,$position:typeof m==`string`?m:void 0,...E,children:(0,G.jsx)(`div`,{ref:D,className:`${S.popoverContentContainer} ${s??``}`,children:n})})})}})))()}export{q as n,K as t};