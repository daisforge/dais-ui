import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-BwcBhU0M.js";import{Cn as o,Dn as s,En as c,On as l,Sn as u,Tn as d,_n as f,at as p,bn as m,fn as h,gn as g,hn as _,kn as v,mn as y,ot as b,pn as x,vn as S,wn as C,xn as w,yn as T}from"./@salutejs/sdds-finai-VcG-K-xy.js";import{p as E,x as D}from"./utils-Cr_D5dtp.js";function O({variant:e,children:t,refTypography:n,...r}){let i=A[e];return(0,k.jsx)(i,{...r,ref:n,children:t})}var k,A;function j(){return(j=e((()=>{v(),n(),k=r(),A={BodyL:h,BodyM:x,BodyS:y,BodyXS:_,BodyXXS:g,DsplL:f,DsplM:S,DsplS:T,H1:m,H2:w,H3:u,H4:o,H5:C,TextL:d,TextM:c,TextS:s,TextXS:l},O.displayName=`Typography`})))()}function M(){if(typeof document>`u`)return;let e=document.getElementById(R);e&&e.querySelectorAll(`[id^='plasma-popover-root']:empty`).forEach(e=>e.remove())}function N(){z||(z=!0,B=setTimeout(()=>{z=!1,B=null,M()},0))}function P(){B&&=(clearTimeout(B),null),z=!1}function F(){B&&=(clearTimeout(B),null),z=!1,M()}function I(){if(typeof document<`u`){if(V+=1,V===1){let e=document.createElement(`div`);e.id=R,document.body.appendChild(e)}return()=>{if(--V,V===0){let e=document.getElementById(R);e&&(e.querySelectorAll(`[id^='plasma-popover-root']`).length>0||e.remove())}}}}function L(){return{schedule:N,flush:F,cancel:P,getContainerId:()=>R,createContainer:I}}var R,z,B,V;function H(){return(H=e((()=>{R=`typography-with-auto-tooltip-root`,z=!1,B=null,V=0})))()}var U,W;function G(){return(G=e((()=>{i(),b(),U=a(p)`
  &.popover-target {
    width: 100%;
  }
`,W=a.div`
  display: flex;
  align-items: center;
  min-width: 0;

  & .popover-target {
    width: 100%;
  }

  & .popover-wrapper {
    overflow: hidden;
    width: 100%;
    display: flex;
  }
`})))()}var K,q,J,Y;function X(){return(X=e((()=>{E(),K=t(n(),1),H(),j(),G(),q=r(),J=1,Y=({tooltipText:e,tooltipProps:t,lines:n=1,className:r,children:i,...a})=>{let{mouseEnterDelay:o=500,mouseLeaveDelay:s=0,...c}=t||{},l=(0,K.useRef)(null),[u,d]=(0,K.useState)(!1),f=(0,K.useRef)(),{schedule:p,getContainerId:m,createContainer:h}=L(),g=(0,K.useCallback)(()=>{if(!l.current)return!1;let e=l.current;if(n>1)return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth;try{let t=document.createRange();t.selectNodeContents(e);let n=t.getBoundingClientRect().width,r=e.getBoundingClientRect().width;t.detach();let i=window.devicePixelRatio||1;return(n-r)*i>J}catch{return!1}},[n]),_=(0,K.useCallback)(()=>{g()&&(f.current=setTimeout(()=>{d(!0)},o))},[g,o]),v=(0,K.useCallback)(()=>{clearTimeout(f.current),setTimeout(()=>{d(!1),p()},s)},[s,p]),{variant:y,bold:b,size:x,...S}=a,C={variant:y,...b!==void 0&&{bold:b},...x!==void 0&&{size:x},...S,refTypography:l,onMouseEnter:e=>{S.onMouseEnter?.(e)},onMouseLeave:e=>{S.onMouseLeave?.(e)},style:{...D({lines:n}),...S.style||{}},children:i},w=(0,q.jsx)(O,{...C,children:i});return(0,K.useEffect)(()=>h(),[h]),(0,K.useEffect)(()=>()=>{clearTimeout(f.current),p()},[p]),(0,q.jsx)(W,{className:r,onMouseEnter:_,onMouseLeave:v,children:u?(0,q.jsx)(U,{opened:u,text:e??``,target:w,frame:m(),...c}):w})}})))()}export{j as i,X as n,O as r,Y as t};