import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-BR8uPNJ7.js";import{C as o,b as s,w as c,y as l}from"./@sddsjs/sdds_finai-C-suIYZJ.js";import{Xt as u,Zt as d,dn as f,un as p}from"./@salutejs/sdds-finai-BZskZV40.js";import{kg as m,xE as h}from"./@salutejs/plasma-icons-CvSA_VLT.js";import{n as g}from"./icons-nOzPg8V5.js";import{f as _,l as v,o as y}from"./constants-CxkdQyal.js";import"./color-C4YDvKZV.js";import"./shadow-C4YDvKZV.js";import{c as b,f as x,gt as S}from"./utils-Db6_Gs5X.js";var C,w;function T(){return(T=e((()=>{C={popoverContentContainer:`ai-agent-popover-content-container`,popoverIconTrigger:`ai-agent-popover-icon-trigger`},w={root:`popover-root`,arrow:`popover-arrow`}})))()}var E,D,O;function k(){return(k=e((()=>{E={purple:`#b559f3`,blue:`#7496fd`},D={x:window.innerWidth-100,y:window.innerHeight-100},O=`ai-agent-popover-position`})))()}var A,j,ee,te;function M(){return(M=e((()=>{f(),d(),y(),c(),s(),i(),T(),k(),A=`${w.arrow}:before`,j={spaceX4:()=>_.x4,spaceX3:()=>_.x3,brS:()=>v.s},ee=a(u)`
  --ai-agent-popover-content-container-pd: ${j.spaceX4} ${j.spaceX3}
    ${j.spaceX3} ${j.spaceX3};
  --ai-agent-popover-border-radius: ${j.brS};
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

  & :is(.${w.root}, .${C.popoverContentContainer}) {
    border-radius: var(--ai-agent-popover-border-radius);
  }

  & .${C.popoverContentContainer} {
    padding: var(--ai-agent-popover-content-container-pd);
    background: ${()=>o.surfaceSolidCard};
    height: 100%;
  }

  & .${A} {
    background: ${()=>o.surfaceSolidCard};
  }
`,te=a(p)`
  && {
    width: 72px !important;
    height: 72px !important;
    border-radius: 100% !important;
    box-shadow: ${()=>l.shadowDownSoftM} !important;
    background: linear-gradient(
      to right,
      ${E.purple} 0%,
      ${E.blue} 100%
    ) !important;
    transition: transform 0.3s ease !important;

    &.${C.popoverIconTrigger} svg {
      transition: transform 0.3s ease-in-out !important;
      transform-origin: center center !important;
      will-change: transform !important;
    }

    &:hover {
      transform: scale(1.02) !important;
      &.${C.popoverIconTrigger} svg {
        transform: scaleX(-1) !important;
      }
      background: linear-gradient(
        to right,
        ${E.purple} 0%,
        ${E.blue} 100%
      ) !important;
    }
  }
`})))()}var N,ne,re,ie,ae,P,F,I,L;function R(){return(R=e((()=>{k(),N=e=>e?typeof e==`string`&&[`top-right`,`top-left`,`bottom-right`,`bottom-left`].includes(e):!1,ne=e=>N(e)?e.split(`-`)[0]:e,re=({position:e,size:t={width:0,height:0},boundary:n={},enableLogs:r=!1})=>{let{innerWidth:i,innerHeight:a}=window,{left:o=0,right:s=0,top:c=0,bottom:l=0}=n,u=i-o-s,d=a-c-l,f=u/3,p=d/2,m=e.x-o,h=e.y-c;if(t.width===0||t.height===0)return h<p?m<f?1:m<2*f?2:3:m<f?4:m<2*f?5:6;let g={1:0,2:0,3:0,4:0,5:0,6:0};for(let e=1;e<=6;e+=1){let n=(e-1)%3*f,r=e<=3?0:p,i=n+f,a=r+p,o=m+t.width,s=h+t.height,c=Math.max(0,Math.min(o,i)-Math.max(m,n))*Math.max(0,Math.min(s,a)-Math.max(h,r));g[e]=c}r&&(console.group(`getCurrentSector (advanced)`),console.log(`Sector coverage:`,g),console.groupEnd());let _=1,v=g[1];for(let e=1;e<=6;e+=1){let t=e;g[t]>v&&(v=g[t],_=t)}return _},ie=e=>{switch(e){case 1:return`bottom-right`;case 2:return`bottom`;case 3:return`bottom-left`;case 4:return`top-right`;case 5:return`top`;case 6:return`top-left`;default:return`auto`}},ae=(e,t,n={width:0,height:0})=>{let r=window.innerWidth,i=window.innerHeight,{top:a=0,right:o=0,bottom:s=0,left:c=0}=t||{},{width:l,height:u}=n,d=(e,t)=>e>t?e:t,f=d(c,56),p=d(o,56),m=d(a,56),h=d(s,56),g={top:m,right:r-p,bottom:i-h,left:f};switch(e){case`top-left`:return{x:Math.min(g.left,r-l-p),y:Math.min(g.top,i-u-h)};case`top-right`:return{x:Math.max(g.right-l,f),y:Math.min(g.top,i-u-h)};case`bottom-left`:return{x:Math.min(g.left,r-l-p),y:Math.max(g.bottom-u,m)};case`bottom-right`:return{x:Math.max(g.right-l,f),y:Math.max(g.bottom-u,m)};default:return D}},P=e=>{if(!e||typeof e!=`string`)return`bottom-right`;switch(e){case`top-left`:return`top-left`;case`top-right`:return`top-right`;case`bottom-left`:return`bottom-left`;case`bottom-right`:return`bottom-right`;case`top`:return`top-right`;default:return`bottom-right`}},F=(e,t)=>e[0]===t[0]&&e[1]===t[1],I=e=>typeof e==`string`&&[`top`,`bottom`,`top-left`,`top-right`,`bottom-left`,`bottom-right`].includes(e),L=(e,t={width:0,height:0},n={top:0,right:0,bottom:0,left:0})=>{let{innerWidth:r,innerHeight:i}=window;return{x:Math.max(n.left,Math.min(e.x,r-t.width-n.right)),y:Math.max(n.top,Math.min(e.y,i-t.height-n.bottom))}}})))()}var z,B;function V(){return(V=e((()=>{z=n(),k(),B=(e,t,n,r,i)=>{let[a,o]=e,[s,c]=(0,z.useState)(!1),l=(0,z.useRef)({x:0,y:0}),u=(0,z.useRef)({x:0,y:0}),d=(0,z.useRef)(!1),f=(0,z.useRef)(a),p=(0,z.useCallback)((e,n)=>{if(!t?.current)return;d.current=!1,u.current={x:e,y:n},f.current=a;let r=t.current.getBoundingClientRect();l.current={x:e-r.left,y:n-r.top},c(!0)},[t,a]),m=(0,z.useCallback)(e=>{e.preventDefault(),e.stopPropagation(),p(e.clientX,e.clientY)},[p]),h=(0,z.useCallback)(e=>{let t=e.touches[0];t&&p(t.clientX,t.clientY)},[p]),g=(0,z.useCallback)((e,a)=>{if(!s||!t?.current)return;let c=Math.abs(e-u.current.x),f=Math.abs(a-u.current.y);if(!d.current&&c<5&&f<5)return;d.current=!0;let{offsetWidth:p,offsetHeight:m}=t.current,{innerWidth:h,innerHeight:g}=window,{top:_=0,right:v=0,bottom:y=0,left:b=0}=n||{},x={x:Math.max(b,Math.min(e-l.current.x,h-p-v)),y:Math.max(_,Math.min(a-l.current.y,g-m-y))};o(x),r?.(x),i?.()},[s,t,n,o,r,i]),_=(0,z.useCallback)(e=>{g(e.clientX,e.clientY)},[g]),v=(0,z.useCallback)(e=>{let t=e.touches[0];t&&g(t.clientX,t.clientY)},[g]),y=(0,z.useCallback)(()=>{c(!1)},[]);return(0,z.useEffect)(()=>(s&&(document.addEventListener(`mousemove`,_),document.addEventListener(`mouseup`,y)),()=>{document.removeEventListener(`mousemove`,_),document.removeEventListener(`mouseup`,y)}),[s,_,v,y]),{position:a,handleMouseDown:m,isDragging:s,wasDragged:d.current,touchHandlers:{onTouchStart:h,onTouchMove:v,onTouchEnd:y}}}})))()}var H,oe;function U(){return(U=e((()=>{H=n(),k(),R(),oe=(e,t,n,r={top:0,bottom:0,left:0,right:0})=>{let i=(0,H.useCallback)(()=>{if(!e)return null;let t=typeof e==`string`?e:O;try{let e=localStorage.getItem(t);if(!e)return null;let i=JSON.parse(e);return L(i,n,{top:r.top??0,right:r.right??0,bottom:r.bottom??0,left:r.left??0})}catch(e){return console.error(`Failed to load position:`,e),null}},[r,n,e]),a=(0,H.useCallback)(t=>{if(!e)return;let n=typeof e==`string`?e:O;try{localStorage.setItem(n,JSON.stringify(t))}catch(e){console.error(`Failed to save position:`,e)}},[e]);return{savedPosition:(0,H.useMemo)(()=>i(),[i])||t,savePosition:a}}})))()}var W,G,K;function q(){return(q=e((()=>{g(),c(),b(),W=t(n(),1),T(),k(),M(),R(),V(),U(),G=r(),K=({opened:e,onToggle:t,children:n,target:r,offset:i=[0,14],placement:a=`auto`,trigger:s=`click`,contentContainerClassNames:c,dragBoundary:l,draggable:u=!1,positionState:d,ignoreToggleOnDrag:f=!0,defaultPosition:p=`bottom-right`,onPositionChange:g,calculateOffset:_=!0,calculatePlacement:v=!0,useStorage:y=!1,resizable:b,onResizeStart:w,onResizeEnd:T,targetDataAttributes:E,...D})=>{let O=(0,W.useRef)(null),k=(0,W.useRef)(null),A=(0,W.useRef)(a),[j,M]=(0,W.useState)({width:0,height:0}),[L,R]=(0,W.useState)(!1),z=e===void 0?L:e,[V,H]=(0,W.useState)(a);(0,W.useEffect)(()=>{A.current=a,H(a)},[a]);let U=(0,W.useMemo)(()=>typeof p==`string`?ae(p,l,j):p,[p,l,j]),{savedPosition:K,savePosition:q}=oe(y,U,j,l),[se,J]=(0,W.useState)(K),[Y,X]=d||[se,J];(0,W.useEffect)(()=>{!d&&y&&q(Y)},[Y,d,y,q]),(0,W.useEffect)(()=>{d&&J(d[0])},[d]),(0,W.useEffect)(()=>{d||J(K)},[K,d]);let[ce,Z]=(0,W.useState)(i),le=(0,W.useCallback)(e=>{if(!O.current)return!1;let{height:t}=O.current.getBoundingClientRect(),{y:n}=Y,r,i;switch(e){case`top`:case`top-left`:case`top-right`:r=n-t,i=n;break;case`bottom`:case`bottom-left`:case`bottom-right`:r=n,i=n+t;break;default:return!0}return r>=10&&i<=window.innerHeight-10},[Y]),ue=(0,W.useCallback)(()=>{if(!O.current||!v||!z)return;let e=k.current?.getBoundingClientRect(),t=re({position:Y,size:{width:e?.width??0,height:e?.height??0},boundary:l}),n=ie(t),r=t===2||t===5?t===2?`bottom`:`top`:n;I(r)&&!le(r)?(A.current=`auto`,H(`auto`)):A.current!==r&&r&&(A.current=r,H(r))},[v,z,Y,l,le]),Q=(0,W.useCallback)(()=>{if(!O.current||!z||!_)return;let e=O.current.offsetWidth,t=A.current;if(t===`top`||t===`bottom`)Z(e=>F(e,i)?e:i);else if(N(t)){let n=[(t.includes(`left`)?1:-1)*(-e/2+26),i[1]];Z(e=>{let t=[n[0],n[1]];return F(e,t)?e:t})}else Z(e=>F(e,i)?e:i)},[_,z,i]);(0,W.useEffect)(()=>{let e=x(()=>{X(e=>({x:Math.max(l?.left||0,Math.min(e.x,window.innerWidth-j.width-(l?.right||0))),y:Math.max(l?.top||0,Math.min(e.y,window.innerHeight-j.height-(l?.bottom||0)))}))},200);return window.addEventListener(`resize`,e),()=>{e.cancel(),window.removeEventListener(`resize`,e)}},[j,l,X]),(0,W.useLayoutEffect)(()=>{z&&(ue(),Q())},[z,Y]),(0,W.useLayoutEffect)(()=>{if(!k.current)return;let e=()=>{let e=k.current?.getBoundingClientRect();e&&M({width:e.width,height:e.height})};e();let t=S(e);return k.current&&t.observe(k.current),()=>t.disconnect()},[]),(0,W.useLayoutEffect)(()=>{if(!O.current||!z)return;let e=S(()=>{Q()});return e.observe(O.current),Q(),()=>e.disconnect()},[z]);let{handleMouseDown:de,wasDragged:fe,touchHandlers:pe}=B([Y,X],k,l,g,ue),$=(0,W.useCallback)((n,r)=>{e===void 0&&R(n),t?.(n,r)},[e,t]),me=(0,W.useCallback)(e=>{u&&fe&&f?(e.preventDefault(),e.stopPropagation()):$(!z,e)},[u,fe,z,$,f]),he=(0,W.useMemo)(()=>({position:`fixed`,left:`${Y.x}px`,top:`${Y.y}px`,zIndex:9999,transform:`none`}),[Y]),ge=(0,W.useMemo)(()=>{if(!b)return;let e=P(V),t=[`top-left`,`top-right`,`bottom-left`,`bottom-right`],n={};e.includes(`left`)&&(n.transform=`scaleX(-1)`),e.includes(`top`)&&(n.transform=n.transform?`scale(-1, -1)`:`scaleY(-1)`);let r=(0,G.jsx)(m,{color:o.textTertiary,style:n}),i={icons:{topLeft:e===`top-left`?r:null,topRight:e===`top-right`?r:null,bottomLeft:e===`bottom-left`?r:null,bottomRight:e===`bottom-right`?r:null},hiddenIcons:t.filter(t=>t!==e),minHeight:135,minWidth:235};if(typeof b==`function`){let e=b(V);return{...i,...e,icons:{...i.icons,...e?.icons},hiddenIcons:e?.hiddenIcons??i.hiddenIcons}}return i},[b,V]);return(0,G.jsx)(`div`,{ref:k,style:he,...pe,children:(0,G.jsx)(ee,{opened:z,onToggle:$,role:`presentation`,target:(0,G.jsx)(te,{size:`s`,className:C.popoverIconTrigger,onMouseDown:u?de:void 0,onClick:me,style:{cursor:`pointer`},...E,children:(0,G.jsx)(h,{size:`m`})}),offset:ce,placement:ne(A.current),trigger:s,hasArrow:!0,closeOnOverlayClick:!0,closeOnEsc:!0,isFocusTrapped:!0,animated:!0,view:`default`,resizable:ge,onResizeStart:w,onResizeEnd:T,$draggable:u,$position:typeof p==`string`?p:void 0,...D,children:(0,G.jsx)(`div`,{ref:O,className:`${C.popoverContentContainer} ${c??``}`,children:n})})})}})))()}export{q as n,K as t};