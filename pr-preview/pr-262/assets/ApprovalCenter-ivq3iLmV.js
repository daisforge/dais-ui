import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Ho as r,Vo as i}from"./vendor-BrRotSVu.js";import{a,o}from"./styled-components-DXVvWkw3.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-fVx-tUR3.js";import{Aa as l,Ct as u,Lt as d,Na as f,Oi as p,On as ee,Pa as m,Rn as h,Rt as g,Xt as _,Yt as te,_n as ne,bn as re,gn as ie,it as ae,ka as oe,ki as se,kn as ce,rt as le,wt as ue,xn as de,zn as fe}from"./@salutejs/sdds-finai-BsdYmiZS.js";import{Gk as pe,TH as v,rN as me,xI as y}from"./@salutejs/plasma-icons-QXXZqtNP.js";import{n as he}from"./icons-D54c2MmD.js";import{c as ge,m as _e}from"./constants-BusYoNOt.js";import"./color-C4YDvKZV.js";import{o as b,s as ve}from"./Typography-aub0pzTY.js";import{n as ye,t as be}from"./EmptyState-DKKEfIec.js";var x,S,C,w,T,E,D;function O(){return(O=e((()=>{he(),c(),x=n(),S={LIFE_CYCLE:`LIFE_CYCLE`,HISTORY:`HISTORY`},C={DEFAULT:(0,x.jsx)(y,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,x.jsx)(me,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,x.jsx)(y,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,x.jsx)(v,{size:`xs`,color:s.textNegative})},w={DEFAULT:(0,x.jsx)(y,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,x.jsx)(pe,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,x.jsx)(y,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,x.jsx)(v,{size:`xs`,color:s.textNegative})},T={DEFAULT:`inactive`,WAIT:`active`,SUCCESSFUL:`completed`,FAILURE:`completed`},E={DEFAULT:`default`,WAIT:`warning`,SUCCESSFUL:`positive`,FAILURE:`negative`},D={[S.LIFE_CYCLE]:`Жизненный цикл`,[S.HISTORY]:`История изменений`}})))()}function xe(e){return e===S.LIFE_CYCLE||e===S.HISTORY}function k(e){return e!=null}function A(e){return Array.isArray(e)&&e.length>0}function Se(e){let t=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`}),n=new Intl.DateTimeFormat(`ru-RU`,{hour:`2-digit`,minute:`2-digit`,hour12:!1}),r=new Date,i=new Map;for(let a of e){let e=new Date(a.actionDate),o=e.getFullYear()===r.getFullYear()&&e.getMonth()===r.getMonth()&&e.getDate()===r.getDate()?`Сегодня`:t.format(e),s=n.format(e),c={id:a.id,status:a.status,title:a.actionTitle,time:s,actionDate:a.actionDate,content:a.content,open:a.open},l=i.get(o);l===void 0&&(l=[],i.set(o,l)),l.push(c)}return Array.from(i,([e,t])=>({date:e,actions:t}))}function Ce(e){let t=new Set;return e.map(e=>{let n=k(e.id)?`id:${e.id}`:`date:${e.actionDate??e.time}-${e.title}`,r=n;for(let e=1;t.has(r);e+=1)r=`${n}#${e}`;return t.add(r),{action:e,key:r}})}function j(){return(j=e((()=>{O()})))()}var M,N,P,we,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{m(),l(),ge(),c(),a(),M=o.div`
  min-width: 360px;
  min-height: 600px;
  width: 100%;
  height: 100%;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 12px 4px 12px 16px;
  background: ${()=>s.surfaceSolidCard};
  ${({$css:e})=>e}
`,N=o.div`
  margin-top: 20px;
  min-height: 0;
  flex-direction: column;
  display: flex;
  flex: 1;
`,P=o.div`
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: ${_e.x6};
`,we=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  flex: 1;
`,F=o.div`
  overflow-y: auto;
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: 12px;
`,I=o.div`
  display: flex;
  align-items: center;
  gap: 4px;
`,L=o.div`
  > *:not(:first-child) {
    margin-top: 8px;
  }

  > .comment:not(:first-child) {
    margin-top: 2px;
  }
`,R=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,z=o.div`
  display: flex;
  gap: 4px;
`,B=o.div`
  display: flex;
  gap: 16px;
`,V=o(oe)`
  margin-top: 8px;
`,H=o.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  gap: 12px;
  overflow-y: auto;
  padding-right: 12px;
`,U=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,W=o.div`
  top: 0px;
  position: sticky;
  display: flex;
  justify-content: center;
  width: 100%;
`,G=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,o(f)`
  flex-shrink: 0;
  white-space: nowrap;
`})))()}var q,Te;function J(){return(J=e((()=>{g(),r(),m(),se(),c(),j(),O(),K(),q=n(),Te=e=>{let{historyByDay:t}=e;return(0,q.jsx)(H,{children:t.map(e=>(0,q.jsxs)(U,{children:[(0,q.jsx)(W,{children:(0,q.jsx)(f,{size:`m`,text:e.date,view:`light`,customColor:s.textSecondary,customBackgroundColor:s.surfaceSolidCard})}),(0,q.jsx)(G,{children:Ce(e.actions).map(({action:e,key:t})=>k(e.content)&&e.content!==!1?(0,q.jsx)(d,{size:`s`,view:`clear`,defaultActiveEventKey:e.open?[0]:[],children:(0,q.jsx)(i,{eventKey:0,contentLeft:C[e.status],title:(0,q.jsx)(p,{size:`s`,title:e.title,subtitle:e.time}),defaultIconContent:`chevron`,children:e.content})},t):(0,q.jsx)(p,{size:`s`,title:e.title,subtitle:e.time,contentLeft:C[e.status]},t))})]},e.date))})}})))()}var Y,Ee;function De(){return(De=e((()=>{g(),r(),ae(),ce(),_(),ve(),ue(),c(),j(),O(),K(),Y=n(),Ee=e=>{let{lifeCycle:t}=e,n=t.map(e=>({title:e.title,status:T[e.status],completedItemView:E[e.status],content:k(e.stages)?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(d,{size:`s`,view:`clear`,defaultActiveEventKey:e.stages.reduce((e,t,n)=>(t.open&&e.push(n),e),[]),children:e.stages.map((e,t)=>(0,Y.jsx)(i,{contentLeft:k(e.tooltip)?(0,Y.jsx)(u,{view:`onDark`,children:(0,Y.jsx)(te,{maxWidth:250,offset:[2,11],target:w[e.status],trigger:`hover`,placement:`top-start`,text:e.tooltip.text})}):w[e.status],title:(0,Y.jsxs)(I,{children:[(0,Y.jsx)(b,{variant:`TextS`,children:e.title}),k(e.mark)&&(e.mark.tooltip?(0,Y.jsx)(u,{view:`onDark`,children:(0,Y.jsx)(te,{maxWidth:250,offset:[2,11],target:e.mark.icon,trigger:`hover`,placement:`top-start`,text:e.mark.tooltip.text})}):e.mark.icon)]}),eventKey:t,children:(0,Y.jsxs)(L,{children:[A(e.assignee)&&(0,Y.jsx)(R,{children:e.assignee.map(e=>(0,Y.jsx)(b,{variant:`TextXS`,bold:!0,color:s.textPrimary,children:e},e))}),k(e.comment)&&(0,Y.jsx)(b,{variant:`TextXS`,color:s.textPrimary,children:e.comment}),A(e.buttons)&&(0,Y.jsx)(B,{children:e.buttons.map(e=>(0,Y.jsx)(le,{contentLeft:e.contentLeft,text:e.text,size:`xxs`,onClick:e.onClick},e.text))}),k(e.actionTitle)&&(0,Y.jsx)(b,{variant:`TextXS`,color:s.textSecondary,children:e.actionTitle})]})},e.title))}),A(e.buttons)&&(0,Y.jsx)(z,{children:e.buttons.map((e,t)=>(0,Y.jsx)(V,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]}):(0,Y.jsxs)(L,{children:[(0,Y.jsx)(b,{variant:`BodyXS`,color:s.textSecondary,children:e.actionTitle}),A(e.buttons)&&(0,Y.jsx)(z,{children:e.buttons.map((e,t)=>(0,Y.jsx)(V,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]})}));return(0,Y.jsx)(F,{children:(0,Y.jsx)(ee,{style:{paddingTop:`1px`,height:`auto`},items:n,orientation:`vertical`,size:`m`})})}})))()}var X,Z;function Oe(){return(Oe=e((()=>{ye(),fe(),j(),K(),X=n(),Z=e=>{let{preview:t}=e,{button:n,loading:r}=t??{},i=k(n);return(0,X.jsx)(we,{children:r?(0,X.jsx)(h,{size:`l`,view:`default`}):(0,X.jsx)(be,{size:`m`,variant:`no-content`,buttons:i?[{props:{text:n.text,children:n.text,view:`accent`,onClick:n.onClick},type:`link`}]:void 0})})}})))()}var ke,Q,Ae;function $(){return($=e((()=>{ne(),de(),ke=t(),j(),J(),De(),Oe(),O(),K(),Q=n(),Ae=e=>{let{className:t,$css:n,preview:r,tabs:i,customTabs:a,lifeCycle:o,history:s}=e,[c,l]=(0,ke.useState)(i.active),u=e=>a?.find(t=>t.key===e),d=[...i.available,...a?.map(e=>e.key)??[]],f=d.length>1,p=d.includes(c)?c:d[0],ee=k(s),m=k(r),h=ee?Se(s):null,g=e=>xe(e)?i.titles?.[e]??D[e]:u(e)?.title,_=e=>{if(e===S.LIFE_CYCLE)return k(o)&&(0,Q.jsx)(Ee,{lifeCycle:o});if(e===S.HISTORY)return k(h)&&(0,Q.jsx)(Te,{historyByDay:h});let t=k(e)?u(e):void 0;return k(t)&&(0,Q.jsx)(P,{children:t.content},t.key)};return f?(0,Q.jsx)(M,{className:t,$css:n,children:m?(0,Q.jsx)(Z,{preview:r}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(re,{view:`divider`,size:`s`,orientation:`horizontal`,children:d.map(e=>(0,Q.jsx)(ie,{view:`divider`,size:`s`,selected:e===p,onClick:()=>l(e),children:g(e)},e))}),(0,Q.jsx)(N,{children:_(p)})]})}):(0,Q.jsx)(M,{className:t,$css:n,children:m?(0,Q.jsx)(Z,{preview:r}):_(p)})}})))()}export{O as i,$ as n,S as r,Ae as t};