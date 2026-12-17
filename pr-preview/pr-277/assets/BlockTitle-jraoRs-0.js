import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Gwvb4P4p.js";import{a as n,o as r}from"./styled-components-Ld94tcEN.js";import{fi as i,pi as a}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{_V as o}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as s}from"./icons-CTBMd2U2.js";import{ai as c,di as l,ii as u,ui as d}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./spacing-DWL0eP9v.js";import"./color-C4YDvKZV.js";import{Bt as f,f as p}from"./utils-_JiChZG3.js";import{n as m,t as h}from"./Box-DcxK8lxb.js";import{o as g,r as _,s as v,t as y}from"./Typography-Dr_zPwpR.js";import{n as b,t as x}from"./UsefulKnowledgeButton-QeN8iNEk.js";var S;function C(){return(C=e((()=>{S={backButton:`block-title__back-button`,container:`block-title__container`,contentLeft:`block-title__content-left`,description:`block-title__description`,topBlock:`block-title__top-block`,rightBlock:`block-title__right-block`,title:`block-title__title`,titleBlock:`block-title__title-block`}})))()}var w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{v(),l(),c(),n(),w=r.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: ${()=>u.spacing12x};
`,T=r.div`
  display: flex;
  align-items: center;
  gap: ${()=>u.spacing2x};
  margin-bottom: ${()=>u.spacing2x};
`,E=r.div`
  width: 100%;
  margin-bottom: ${()=>u.spacing2x};
`,D=r(g)`
  color: ${()=>d.textSecondary};
  padding-left: ${({$hasLeftSlot:e})=>e?`28px`:`0`};
`,O=r.div`
  display: flex;
  min-height: 100%;
  flex-direction: column;
  justify-content: end;
`,k=r.div`
  display: flex;
  min-height: 100%;
  align-items: end;
`,A=r.div`
  display: flex;
  align-items: flex-start;
  gap: ${()=>u.spacing8x};
  flex: 1;
  min-width: 0;
`,j=r.div`
  margin-top: 3px;
`})))()}var N,P,F,I,L;function R(){return(R=e((()=>{N={titleBadgeSize:`m`,titleIconSize:`s`},P=e=>e===`H4`||e===`H5`?{titleBadgeSize:`s`,titleIconSize:`xs`}:N,F=(e,t)=>{let n=t?P(e):N,r=t?`xs`:`s`,i=t?`xs`:`s`;return{...n,buttonSize:r,actionIconSize:i}},I=e=>e?`xxs`:`xs`,L=(e,t)=>typeof e==`function`?e(t):e})))()}var z,B,V;function H(){return(H=e((()=>{m(),a(),_(),b(),s(),p(),C(),M(),R(),z=t(),B=({title:e,titleSize:t=`H2`,titleTooltipProps:n,titleLeftSlot:r,titleRightSlot:a,description:s,topSlot:c,rightSlot:l,disableMediaAdaptive:u=!1,containerProps:d,onBackButtonClick:p})=>{let{down:m}=f(),g=!u&&m(`xl`),_=F(t,g);return(0,z.jsxs)(h,{...d,className:`${S.container} ${d?.className??``}`,children:[(0,z.jsx)(E,{className:S.topBlock,children:L(c,_)}),(0,z.jsxs)(w,{children:[(0,z.jsxs)(A,{className:S.contentLeft,children:[p&&(0,z.jsx)(j,{className:S.backButton,children:(0,z.jsx)(i,{size:I(g),view:`secondary`,pin:`circle-circle`,onClick:p,children:(0,z.jsx)(o,{size:`xs`,color:`inherit`})})}),(0,z.jsxs)(O,{children:[(0,z.jsxs)(T,{className:S.titleBlock,children:[L(r,_),(0,z.jsx)(y,{tooltipText:typeof e==`string`?e:void 0,variant:t,className:S.title,lines:2,tooltipProps:n,children:e}),L(a,_)]}),s&&(0,z.jsx)(D,{variant:`BodyS`,className:S.description,$hasLeftSlot:!!r,children:s})]})]}),(0,z.jsx)(k,{className:S.rightBlock,children:L(l,_)})]})]})},V=Object.assign(B,{UsefulKnowledgeButton:x})})))()}export{C as i,H as n,S as r,V as t};