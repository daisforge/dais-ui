import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./react-Gwvb4P4p.js";import{Fo as r,Io as i}from"./vendor-CEO3sXPb.js";import{a,o}from"./styled-components-B-XZhjbA.js";import{C as s,w as c}from"./@sddsjs/sdds_finai-CKJNr741.js";import{Aa as l,Ct as u,Lt as d,Na as f,Oi as p,On as m,Pa as h,Rn as g,Rt as _,Xt as v,Yt as ee,_n as te,bn as ne,gn as re,it as ie,ka as ae,ki as oe,kn as se,rt as ce,wt as le,xn as ue,zn as de}from"./@salutejs/sdds-finai-U-QjT7rt.js";import{GP as y,jj as fe,qB as pe,yO as me}from"./@salutejs/plasma-icons-CkPFWzZ0.js";import{n as he}from"./icons-DxP27NzB.js";import{c as ge,m as _e}from"./constants-Cjw5XkPR.js";import"./color-C4YDvKZV.js";import{o as b,s as ve}from"./Typography-BZjNVKzP.js";import{n as ye,t as be}from"./EmptyState-B_uWXI4f.js";var x,S,C,w,T,E,D;function O(){return(O=e((()=>{he(),c(),x=n(),S={LIFE_CYCLE:`LIFE_CYCLE`,HISTORY:`HISTORY`},C={DEFAULT:(0,x.jsx)(y,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,x.jsx)(fe,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,x.jsx)(y,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,x.jsx)(pe,{size:`xs`,color:s.textNegative})},w={DEFAULT:(0,x.jsx)(y,{size:`xs`,color:s.surfaceTransparentSecondary}),WAIT:(0,x.jsx)(me,{size:`xs`,color:s.textWarning}),SUCCESSFUL:(0,x.jsx)(y,{size:`xs`,color:s.surfacePositive}),FAILURE:(0,x.jsx)(pe,{size:`xs`,color:s.textNegative})},T={DEFAULT:`inactive`,WAIT:`active`,SUCCESSFUL:`completed`,FAILURE:`completed`},E={DEFAULT:`default`,WAIT:`warning`,SUCCESSFUL:`positive`,FAILURE:`negative`},D={[S.LIFE_CYCLE]:`Жизненный цикл`,[S.HISTORY]:`История изменений`}})))()}function xe(e){return e===S.LIFE_CYCLE||e===S.HISTORY}function k(e){return e!=null}function A(e){return Array.isArray(e)&&e.length>0}function Se(e){let t=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`}),n=new Intl.DateTimeFormat(`ru-RU`,{hour:`2-digit`,minute:`2-digit`,hour12:!1}),r=new Date,i=new Map;for(let a of e){let e=new Date(a.actionDate),o=e.getFullYear()===r.getFullYear()&&e.getMonth()===r.getMonth()&&e.getDate()===r.getDate()?`Сегодня`:t.format(e),s=n.format(e),c={id:a.id,status:a.status,title:a.actionTitle,time:s,actionDate:a.actionDate,content:a.content,open:a.open},l=i.get(o);l===void 0&&(l=[],i.set(o,l)),l.push(c)}return Array.from(i,([e,t])=>({date:e,actions:t}))}function Ce(e){let t=new Set;return e.map(e=>{let n=k(e.id)?`id:${e.id}`:`date:${e.actionDate??e.time}-${e.title}`,r=n;for(let e=1;t.has(r);e+=1)r=`${n}#${e}`;return t.add(r),{action:e,key:r}})}function j(){return(j=e((()=>{O()})))()}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,we;function K(){return(K=e((()=>{h(),l(),ge(),c(),a(),M=o.div`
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
`,F=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  flex: 1;
`,I=o.div`
  overflow-y: auto;
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-right: 12px;
`,L=o.div`
  display: flex;
  align-items: center;
  gap: 4px;
`,R=o.div`
  > *:not(:first-child) {
    margin-top: 8px;
  }

  > .comment:not(:first-child) {
    margin-top: 2px;
  }
`,z=o.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,B=o.div`
  display: flex;
  gap: 4px;
`,V=o.div`
  display: flex;
  gap: 16px;
`,H=o(ae)`
  margin-top: 8px;
`,U=o.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  gap: 12px;
  overflow-y: auto;
  padding-right: 12px;
`,W=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,G=o.div`
  top: 0px;
  position: sticky;
  display: flex;
  justify-content: center;
  width: 100%;
`,we=o.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,o(f)`
  flex-shrink: 0;
  white-space: nowrap;
`})))()}var q,Te;function J(){return(J=e((()=>{_(),i(),h(),oe(),c(),j(),O(),K(),q=n(),Te=e=>{let{historyByDay:t}=e;return(0,q.jsx)(U,{children:t.map(e=>(0,q.jsxs)(W,{children:[(0,q.jsx)(G,{children:(0,q.jsx)(f,{size:`m`,text:e.date,view:`light`,customColor:s.textSecondary,customBackgroundColor:s.surfaceSolidCard})}),(0,q.jsx)(we,{children:Ce(e.actions).map(({action:e,key:t})=>k(e.content)&&e.content!==!1?(0,q.jsx)(d,{size:`s`,view:`clear`,defaultActiveEventKey:e.open?[0]:[],children:(0,q.jsx)(r,{eventKey:0,contentLeft:C[e.status],title:(0,q.jsx)(p,{size:`s`,title:e.title,subtitle:e.time}),defaultIconContent:`chevron`,children:e.content})},t):(0,q.jsx)(p,{size:`s`,title:e.title,subtitle:e.time,contentLeft:C[e.status]},t))})]},e.date))})}})))()}var Y,Ee;function De(){return(De=e((()=>{_(),i(),ie(),se(),v(),ve(),le(),c(),j(),O(),K(),Y=n(),Ee=e=>{let{lifeCycle:t}=e,n=t.map(e=>({title:e.title,status:T[e.status],completedItemView:E[e.status],content:k(e.stages)?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(d,{size:`s`,view:`clear`,defaultActiveEventKey:e.stages.reduce((e,t,n)=>(t.open&&e.push(n),e),[]),children:e.stages.map((e,t)=>(0,Y.jsx)(r,{contentLeft:k(e.tooltip)?(0,Y.jsx)(u,{view:`onDark`,children:(0,Y.jsx)(ee,{maxWidth:250,offset:[2,11],target:w[e.status],trigger:`hover`,placement:`top-start`,text:e.tooltip.text})}):w[e.status],title:(0,Y.jsxs)(L,{children:[(0,Y.jsx)(b,{variant:`TextS`,children:e.title}),k(e.mark)&&(e.mark.tooltip?(0,Y.jsx)(u,{view:`onDark`,children:(0,Y.jsx)(ee,{maxWidth:250,offset:[2,11],target:e.mark.icon,trigger:`hover`,placement:`top-start`,text:e.mark.tooltip.text})}):e.mark.icon)]}),eventKey:t,children:(0,Y.jsxs)(R,{children:[A(e.assignee)&&(0,Y.jsx)(z,{children:e.assignee.map(e=>(0,Y.jsx)(b,{variant:`TextXS`,bold:!0,color:s.textPrimary,children:e},e))}),k(e.comment)&&(0,Y.jsx)(b,{variant:`TextXS`,color:s.textPrimary,children:e.comment}),A(e.buttons)&&(0,Y.jsx)(V,{children:e.buttons.map(e=>(0,Y.jsx)(ce,{contentLeft:e.contentLeft,text:e.text,size:`xxs`,onClick:e.onClick},e.text))}),k(e.actionTitle)&&(0,Y.jsx)(b,{variant:`TextXS`,color:s.textSecondary,children:e.actionTitle})]})},e.title))}),A(e.buttons)&&(0,Y.jsx)(B,{children:e.buttons.map((e,t)=>(0,Y.jsx)(H,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]}):(0,Y.jsxs)(R,{children:[(0,Y.jsx)(b,{variant:`BodyXS`,color:s.textSecondary,children:e.actionTitle}),A(e.buttons)&&(0,Y.jsx)(B,{children:e.buttons.map((e,t)=>(0,Y.jsx)(H,{text:e.text,contentLeft:e.contentLeft,view:`secondary`,size:`xs`,onClick:e.onClick},`${e.text}-${t}`))})]})}));return(0,Y.jsx)(I,{children:(0,Y.jsx)(m,{style:{paddingTop:`1px`,height:`auto`},items:n,orientation:`vertical`,size:`m`})})}})))()}var X,Z;function Oe(){return(Oe=e((()=>{ye(),de(),j(),K(),X=n(),Z=e=>{let{preview:t}=e,{button:n,loading:r}=t??{},i=k(n);return(0,X.jsx)(F,{children:r?(0,X.jsx)(g,{size:`l`,view:`default`}):(0,X.jsx)(be,{size:`m`,variant:`no-content`,buttons:i?[{props:{text:n.text,children:n.text,view:`accent`,onClick:n.onClick},type:`link`}]:void 0})})}})))()}var ke,Q,Ae;function $(){return($=e((()=>{te(),ue(),ke=t(),j(),J(),De(),Oe(),O(),K(),Q=n(),Ae=e=>{let{className:t,$css:n,preview:r,tabs:i,customTabs:a,lifeCycle:o,history:s}=e,[c,l]=(0,ke.useState)(i.active),u=e=>a?.find(t=>t.key===e),d=[...i.available,...a?.map(e=>e.key)??[]],f=d.length>1,p=d.includes(c)?c:d[0],m=k(s),h=k(r),g=m?Se(s):null,_=e=>xe(e)?i.titles?.[e]??D[e]:u(e)?.title,v=e=>{if(e===S.LIFE_CYCLE)return k(o)&&(0,Q.jsx)(Ee,{lifeCycle:o});if(e===S.HISTORY)return k(g)&&(0,Q.jsx)(Te,{historyByDay:g});let t=k(e)?u(e):void 0;return k(t)&&(0,Q.jsx)(P,{children:t.content},t.key)};return f?(0,Q.jsx)(M,{className:t,$css:n,children:h?(0,Q.jsx)(Z,{preview:r}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ne,{view:`divider`,size:`s`,orientation:`horizontal`,children:d.map(e=>(0,Q.jsx)(re,{view:`divider`,size:`s`,selected:e===p,onClick:()=>l(e),children:_(e)},e))}),(0,Q.jsx)(N,{children:v(p)})]})}):(0,Q.jsx)(M,{className:t,$css:n,children:h?(0,Q.jsx)(Z,{preview:r}):v(p)})}})))()}export{O as i,$ as n,S as r,Ae as t};