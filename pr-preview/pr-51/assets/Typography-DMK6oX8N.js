import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{n,t as r}from"./react-Gwvb4P4p.js";import{a as i,o as a}from"./styled-components-W_8AvQl9.js";import{$r as o,Jr as s,Kr as c,Qr as l,Xr as u,Xt as d,Yr as f,Yt as p,Zr as m,ci as h,ei as g,ii as _,li as v,ni as y,oi as b,qr as x,ri as S,si as C,ti as w,ui as T}from"./@salutejs/sdds-finai-DxdsaSKe.js";import{p as E,x as D}from"./utils-CNs_ZVLg.js";function O({variant:e,children:t,refTypography:n,...r}){let i=A[e];return(0,k.jsx)(i,{...r,ref:n,children:t})}var k,A;function j(){return(j=e((()=>{T(),n(),k=r(),A={BodyL:c,BodyM:x,BodyS:s,BodyXS:f,BodyXXS:u,DsplL:m,DsplM:l,DsplS:o,H1:g,H2:w,H3:y,H4:S,H5:_,TextL:b,TextM:C,TextS:h,TextXS:v},O.displayName=`Typography`})))()}function M(){if(typeof document>`u`)return;let e=document.getElementById(R);e&&e.querySelectorAll(`[id^='plasma-popover-root']:empty`).forEach(e=>e.remove())}function N(){z||(z=!0,B=setTimeout(()=>{z=!1,B=null,M()},0))}function P(){B&&=(clearTimeout(B),null),z=!1}function F(){B&&=(clearTimeout(B),null),z=!1,M()}function I(){if(typeof document<`u`){if(V+=1,V===1){let e=document.createElement(`div`);e.id=R,document.body.appendChild(e)}return()=>{if(--V,V===0){let e=document.getElementById(R);e&&(e.querySelectorAll(`[id^='plasma-popover-root']`).length>0||e.remove())}}}}function L(){return{schedule:N,flush:F,cancel:P,getContainerId:()=>R,createContainer:I}}var R,z,B,V;function H(){return(H=e((()=>{R=`typography-with-auto-tooltip-root`,z=!1,B=null,V=0})))()}var U,W;function G(){return(G=e((()=>{i(),d(),U=a(p)`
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
`})))()}function K(e,t=1,n=!1){if(t>1||n)return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth;try{let t=document.createRange();t.selectNodeContents(e);let n=t.getBoundingClientRect().width,r=e.getBoundingClientRect().width;t.detach();let i=window.devicePixelRatio||1;return(n-r)*i>q}catch{return!1}}var q;function J(){return(J=e((()=>{q=1})))()}var Y,X,Z;function Q(){return(Q=e((()=>{E(),Y=t(n(),1),H(),j(),G(),J(),X=r(),Z=({tooltipText:e,tooltipProps:t,lines:n=1,className:r,children:i,...a})=>{let{mouseEnterDelay:o=500,mouseLeaveDelay:s=0,...c}=t||{},l=(0,Y.useRef)(null),[u,d]=(0,Y.useState)(!1),f=(0,Y.useRef)(),{schedule:p,getContainerId:m,createContainer:h}=L(),g=(0,Y.useCallback)(()=>l.current?K(l.current,n):!1,[n]),_=(0,Y.useCallback)(()=>{g()&&(f.current=setTimeout(()=>{d(!0)},o))},[g,o]),v=(0,Y.useCallback)(()=>{clearTimeout(f.current),setTimeout(()=>{d(!1),p()},s)},[s,p]),{variant:y,bold:b,size:x,...S}=a,C={variant:y,...b!==void 0&&{bold:b},...x!==void 0&&{size:x},...S,refTypography:l,onMouseEnter:e=>{S.onMouseEnter?.(e)},onMouseLeave:e=>{S.onMouseLeave?.(e)},style:{...D({lines:n}),...S.style||{}},children:i},w=(0,X.jsx)(O,{...C,children:i});return(0,Y.useEffect)(()=>h(),[h]),(0,Y.useEffect)(()=>()=>{clearTimeout(f.current),p()},[p]),(0,X.jsx)(W,{className:r,onMouseEnter:_,onMouseLeave:v,children:u?(0,X.jsx)(U,{opened:u,text:e??``,target:w,frame:m(),...c}):w})}})))()}export{H as a,j as c,K as i,Q as n,L as o,J as r,O as s,Z as t};